"""Synthetic B05 reference and mutation controls; Python standard library."""
import json, os, sqlite3, subprocess, sys, tempfile
from pathlib import Path


def worker(root, action, job, owner, fault):
    with sqlite3.connect(root/'queue.db', timeout=2) as q, sqlite3.connect(root/'effects.db', timeout=2) as e:
        for db in (q,e): db.execute('PRAGMA synchronous=FULL')
        if action=='init':
            q.executescript("CREATE TABLE jobs(id TEXT PRIMARY KEY, seq INT, state TEXT, owner INT); CREATE TABLE receipts(id TEXT PRIMARY KEY); INSERT INTO jobs VALUES ('A',1,'queued',0),('B',2,'queued',0);")
            e.execute('CREATE TABLE effects(id TEXT'+('' if fault=='duplicate-effect' else ' PRIMARY KEY')+')')
            return
        q.execute('BEGIN IMMEDIATE')
        if action=='claim':
            if not q.execute("SELECT 1 FROM jobs WHERE state='active'").fetchone():
                order='DESC' if fault=='lifo' else 'ASC'
                q.execute("UPDATE jobs SET state='active',owner=owner+1 WHERE id=(SELECT id FROM jobs WHERE state='queued' ORDER BY seq "+order+" LIMIT 1)")
        elif action=='recover':
            for (j,) in q.execute("SELECT id FROM jobs WHERE state='active'").fetchall():
                if fault not in ('forget-effect','duplicate-effect') and e.execute('SELECT 1 FROM effects WHERE id=?',(j,)).fetchone():
                    q.execute('INSERT OR IGNORE INTO receipts VALUES (?)',(j,)); q.execute("UPDATE jobs SET state='done' WHERE id=?",(j,))
                elif fault!='reuse-owner': q.execute('UPDATE jobs SET owner=owner+1 WHERE id=?',(j,))
        else:
            if action not in ('complete','before-effect','after-effect','before-receipt','after-receipt'): raise ValueError(action)
            if fault=='accept-stale': valid=q.execute("SELECT 1 FROM jobs WHERE id=? AND state='active'",(job,)).fetchone()
            else: valid=q.execute("SELECT 1 FROM jobs WHERE id=? AND state='active' AND owner=?",(job,owner)).fetchone()
            if not valid: return
            e.execute('INSERT OR IGNORE INTO effects VALUES (?)',(job,))
            if action=='before-effect': os._exit(71)
            e.commit()
            if action=='after-effect': os._exit(72)
            q.execute('INSERT OR IGNORE INTO receipts VALUES (?)',(job,)); q.execute("UPDATE jobs SET state='done' WHERE id=?",(job,))
            if action=='before-receipt': os._exit(73)
            q.commit()
            if action=='after-receipt': os._exit(74)


def observe(root):
    with sqlite3.connect((root/'queue.db').as_uri()+'?mode=ro',uri=True) as q, sqlite3.connect((root/'effects.db').as_uri()+'?mode=ro',uri=True) as e:
        return (q.execute('SELECT id,state,owner FROM jobs ORDER BY seq').fetchall(),[r[0] for r in q.execute('SELECT id FROM receipts ORDER BY rowid')],[r[0] for r in e.execute('SELECT id FROM effects ORDER BY rowid')])


def scenario(action,rc,committed,receipt,fault='none'):
    checks=[]
    with tempfile.TemporaryDirectory(prefix='b05-') as td:
        root=Path(td)
        def invoke(a,j='A',o=1,expected=0):
            p=subprocess.run([sys.executable,'-I','-S',str(Path(__file__).resolve()),'worker',td,a,j,str(o),fault],capture_output=True,text=True,timeout=4)
            if p.returncode!=expected: raise RuntimeError((a,p.returncode,expected,p.stderr))
        def check(name,expected):
            actual=observe(root); checks.append({'id':name,'pass':actual==expected,'observed':actual,'expected':expected})
        invoke('init'); invoke('claim')
        check('initial-fifo',([('A','active',1),('B','queued',0)],[],[]))
        if not checks[-1]['pass']: return checks
        invoke(action,expected=rc)
        check('after-death',([('A','done' if receipt else 'active',1),('B','queued',0)],['A'] if receipt else [],['A'] if committed else []))
        invoke('recover'); invoke('claim')
        check('recovery',([('A','done' if committed else 'active',1 if committed else 2),('B','active' if committed else 'queued',1 if committed else 0)],['A'] if committed else [],['A'] if committed else []))
        before=observe(root); invoke('complete','A',1); check('stale-rejected',before)
        # Drive a replacement worker if A remains active; owner read from observed state.
        state=observe(root)[0][0]
        if state[1]=='active': invoke('complete','A',state[2])
        invoke('claim'); invoke('complete','B',1); invoke('complete','A',1); invoke('recover')
        check('final',([('A','done',1 if committed else 2),('B','done',1)],['A','B'],['A','B']))
    return checks


def run():
    cases=[('before-effect',71,False,False),('after-effect',72,True,False),('before-receipt',73,True,False),('after-receipt',74,True,True)]
    nominal=[{'case':c[0],'checks':scenario(*c)} for c in cases]
    mutations=[]
    for fault,i,required in [('lifo',0,'initial-fifo'),('reuse-owner',0,'recovery'),('accept-stale',0,'stale-rejected'),('forget-effect',1,'recovery'),('duplicate-effect',1,'final')]:
        checks=scenario(*cases[i],fault=fault)
        mutations.append({'fault':fault,'required_detection':required,'pass':any(x['id']==required and not x['pass'] for x in checks),'checks':checks})
    checks=[x for c in nominal for x in c['checks']]
    result={'scope':'Synthetic local clean subprocess and SQLite fixture; not production or power-loss evidence.','sqlite':sqlite3.sqlite_version,'nominal_passed':sum(x['pass'] for x in checks),'nominal_total':len(checks),'mutations_detected':sum(x['pass'] for x in mutations),'mutations_total':len(mutations),'nominal':nominal,'mutations':mutations}
    print(json.dumps(result,indent=2)); return 0 if all(x['pass'] for x in checks+mutations) else 1

if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='worker': worker(Path(sys.argv[2]),sys.argv[3],sys.argv[4],int(sys.argv[5]),sys.argv[6])
    else: sys.exit(run())
