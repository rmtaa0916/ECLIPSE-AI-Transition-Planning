"""Synthetic B05 durability fixture; standard library only, no live services."""
import json, os, sqlite3, sys, tempfile
from pathlib import Path


def connect(path):
    c = sqlite3.connect(path, timeout=3)
    c.execute('PRAGMA synchronous=FULL')
    return c


def worker(root, action, job='A', owner='1'):
    with connect(root/'queue.db') as q, connect(root/'effects.db') as e:
        if action == 'init':
            q.executescript("CREATE TABLE jobs(id TEXT PRIMARY KEY, seq INT, state TEXT, owner INT); CREATE TABLE receipts(id TEXT PRIMARY KEY); INSERT INTO jobs VALUES ('A',1,'queued',0),('B',2,'queued',0);")
            e.execute('CREATE TABLE effects(id TEXT PRIMARY KEY)')
        elif action == 'claim':
            q.execute('BEGIN IMMEDIATE')
            if not q.execute("SELECT 1 FROM jobs WHERE state='active'").fetchone():
                q.execute("UPDATE jobs SET state='active',owner=owner+1 WHERE id=(SELECT id FROM jobs WHERE state='queued' ORDER BY seq LIMIT 1)")
        elif action == 'recover':
            q.execute('BEGIN IMMEDIATE')
            for (j,) in q.execute("SELECT id FROM jobs WHERE state='active'").fetchall():
                if e.execute('SELECT 1 FROM effects WHERE id=?',(j,)).fetchone():
                    q.execute('INSERT OR IGNORE INTO receipts VALUES (?)',(j,))
                    q.execute("UPDATE jobs SET state='done' WHERE id=?",(j,))
                else:
                    q.execute('UPDATE jobs SET owner=owner+1 WHERE id=?',(j,))
        elif action in ('complete','crash-before-effect','crash-after-effect','crash-before-receipt-commit','crash-after-receipt'):
            q.execute('BEGIN IMMEDIATE')
            if not q.execute("SELECT 1 FROM jobs WHERE id=? AND state='active' AND owner=?",(job,int(owner))).fetchone():
                return
            e.execute('INSERT OR IGNORE INTO effects VALUES (?)',(job,))
            if action=='crash-before-effect': os._exit(71)
            e.commit()
            if action=='crash-after-effect': os._exit(72)
            q.execute('INSERT OR IGNORE INTO receipts VALUES (?)',(job,))
            q.execute("UPDATE jobs SET state='done' WHERE id=?",(job,))
            if action=='crash-before-receipt-commit': os._exit(73)
            q.commit()
            if action=='crash-after-receipt': os._exit(74)
        else: raise ValueError(action)


def observe(root):
    # Independent read-only connections, never worker-reported state.
    with sqlite3.connect((root/'queue.db').as_uri()+'?mode=ro',uri=True) as q, sqlite3.connect((root/'effects.db').as_uri()+'?mode=ro',uri=True) as e:
        return {'jobs':q.execute('SELECT id,state,owner FROM jobs ORDER BY seq').fetchall(), 'receipts':[r[0] for r in q.execute('SELECT id FROM receipts ORDER BY rowid')], 'effects':[r[0] for r in e.execute('SELECT id FROM effects ORDER BY rowid')]}


def run():
    checks=[]
    for action,rc,committed,receipt in [('crash-before-effect',71,False,False),('crash-after-effect',72,True,False),('crash-before-receipt-commit',73,True,False),('crash-after-receipt',74,True,True)]:
        with tempfile.TemporaryDirectory(prefix='b05-') as td:
            root=Path(td)
            def invoke(a,j='A',o=1,expected=0):
                pid=os.fork()
                if pid==0:
                    try: worker(root,a,j,str(o))
                    except BaseException:
                        import traceback; traceback.print_exc(); os._exit(99)
                    os._exit(0)
                _,status=os.waitpid(pid,0)
                rc=os.waitstatus_to_exitcode(status)
                if rc!=expected: raise RuntimeError((a,rc))
            def check(name,expected):
                actual=observe(root)
                checks.append({'id':action+'/'+name,'pass':actual==expected,'observed':actual,'expected':expected})
            invoke('init'); invoke('claim'); invoke(action,expected=rc)
            check('after-death',{'jobs':[('A','done' if receipt else 'active',1),('B','queued',0)],'receipts':['A'] if receipt else [],'effects':['A'] if committed else []})
            invoke('recover'); invoke('claim')
            check('recovery-and-fifo',{'jobs':[('A','done' if committed else 'active',1 if committed else 2),('B','active' if committed else 'queued',1 if committed else 0)],'receipts':['A'] if committed else [],'effects':['A'] if committed else []})
            before=observe(root); invoke('complete','A',1); check('stale-owner-rejected',before)
            if not committed: invoke('complete','A',2)
            invoke('claim'); invoke('complete','B',1); invoke('complete','A',1); invoke('recover')
            check('final-exactly-once',{'jobs':[('A','done',1 if committed else 2),('B','done',1)],'receipts':['A','B'],'effects':['A','B']})
    result={'scope':'Synthetic local SQLite subprocess fixture; abrupt os._exit, not device power loss or production BRIDGE.','passed':sum(x['pass'] for x in checks),'total':len(checks),'checks':checks}
    print(json.dumps(result,indent=2)); return 0 if result['passed']==result['total'] else 1

if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='worker': worker(Path(sys.argv[2]),*sys.argv[3:])
    else: sys.exit(run())
