"""Independent observer and gated concurrent subprocess driver, not a security sandbox."""
import json, sqlite3, subprocess, sys, tempfile, selectors
from pathlib import Path
WORKER=Path(__file__).with_name('queue_worker.py')

def race(db, action, calls, fault='none'):
    ps=[]
    try:
        for who,gen in calls:
            p=subprocess.Popen([sys.executable,'-I','-S',str(WORKER),str(db),action,who,str(gen),fault],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
            ps.append(p)
        with selectors.DefaultSelector() as sel:
            for p in ps:sel.register(p.stdout,selectors.EVENT_READ)
            while sel.get_map():
                ready=sel.select(4)
                if not ready:raise TimeoutError('worker readiness')
                for key,_ in ready:
                    if key.fileobj.readline().strip()!='READY':raise RuntimeError('invalid ready')
                    sel.unregister(key.fileobj)
        for p in ps:p.stdin.write('GO\n');p.stdin.flush()
        results=[]
        for p in ps:
            out,err=p.communicate(timeout=4)
            if p.returncode:raise RuntimeError(err)
            result=json.loads(out)
            if type(result) is not bool:raise ValueError('invalid result')
            results.append(result)
        return results
    finally:
        for p in ps:
            if p.poll() is None:p.kill();p.communicate(timeout=4)

def observe(db):
    with sqlite3.connect(db.as_uri()+'?mode=ro',uri=True) as c:
        return (c.execute('SELECT id,state,owner,gen FROM jobs ORDER BY seq').fetchall(),c.execute('SELECT id FROM effects ORDER BY rowid').fetchall(),c.execute('SELECT id FROM receipts ORDER BY rowid').fetchall())

def scenario(fault='none'):
    with tempfile.TemporaryDirectory(prefix='race-') as d:
        db=Path(d)/'queue.db'
        with sqlite3.connect(db) as c:
            c.executescript("CREATE TABLE jobs(id TEXT PRIMARY KEY,seq INT,state TEXT,owner TEXT,gen INT); CREATE TABLE effects(id TEXT); CREATE TABLE receipts(id TEXT); INSERT INTO jobs VALUES ('A',1,'queued','',0),('B',2,'queued','',0);")
        checks={}
        r=race(db,'claim',[('w1',0),('w2',0)],fault); rows,effects,receipts=observe(db)
        owner=rows[0][2]; checks['claim-exclusive']=sum(r)==1 and owner==('w1' if r[0] else 'w2') and rows==[('A','active',owner,1),('B','queued','',0)] and not effects and not receipts
        if not checks['claim-exclusive']:return checks
        r=race(db,'recover',[('r1',1),('r2',1)],fault); rows,effects,receipts=observe(db)
        new=rows[0][2]; checks['recovery-exclusive']=sum(r)==1 and new==('r1' if r[0] else 'r2') and rows==[('A','active',new,2),('B','queued','',0)] and not effects and not receipts
        if not checks['recovery-exclusive']:return checks
        # Stale owner alone as a deterministic negative control before competing completions.
        before=observe(db); r=race(db,'complete',[(owner,1)],fault); checks['stale-rejected']=r==[False] and observe(db)==before
        if not checks['stale-rejected']:return checks
        r=race(db,'complete',[(owner,1),(new,2),(new,2)],fault); rows,effects,receipts=observe(db)
        checks['completion-exclusive']=not r[0] and sum(r)==1 and rows==[('A','done',new,2),('B','queued','',0)] and effects==receipts==[('A',)]
        r=race(db,'claim',[('w3',0),('w4',0)],fault); rows,_,_=observe(db); last=rows[1][2]
        r2=race(db,'complete',[(last,1)],fault); rows,effects,receipts=observe(db)
        checks['final-fifo']=sum(r)==1 and r2==[True] and rows==[('A','done',new,2),('B','done',last,1)] and effects==receipts==[('A',),('B',)]
        return checks

if __name__=='__main__':
    nominal=[scenario() for _ in range(5)]
    mutants={f:scenario(f) for f in ['steal-claim','unfenced-recovery','unfenced-complete']}
    required={'steal-claim':'claim-exclusive','unfenced-recovery':'recovery-exclusive','unfenced-complete':'stale-rejected'}
    rejected={f:mutants[f].get(k) is False for f,k in required.items()}
    passed=sum(sum(c.values()) for c in nominal); total=25
    result={'sqlite':sqlite3.sqlite_version,'nominal_passed':passed,'nominal_total':total,'mutations_detected':sum(rejected.values()),'mutations_total':3,'nominal':nominal,'mutants':mutants,'rejected':rejected}
    print(json.dumps(result,indent=2));sys.exit(0 if passed==total and all(rejected.values()) else 1)
