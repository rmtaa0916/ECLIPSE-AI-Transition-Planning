"""Synthetic queue worker. No evaluator imports or external services."""
import json, sqlite3, sys

def run(db, action, who, expected, fault):
    with sqlite3.connect(db, timeout=2) as c:
        c.execute('PRAGMA synchronous=FULL')
        c.execute('BEGIN IMMEDIATE')
        row=c.execute("SELECT id,owner,gen FROM jobs WHERE state='active'").fetchone()
        if action=='claim':
            if row:
                if fault=='steal-claim':
                    c.execute('UPDATE jobs SET owner=? WHERE id=?',(who,row[0]))
                    return True
                return False
            j=c.execute("SELECT id FROM jobs WHERE state='queued' ORDER BY seq LIMIT 1").fetchone()
            if not j:return False
            c.execute("UPDATE jobs SET state='active',owner=?,gen=gen+1 WHERE id=?",(who,j[0]))
            return True
        if not row:return False
        job, owner, gen=row
        if action=='recover':
            if gen!=expected and fault!='unfenced-recovery':return False
            c.execute('UPDATE jobs SET owner=?,gen=gen+1 WHERE id=?',(who,job))
            return True
        if action=='complete':
            if (owner!=who or gen!=expected) and fault!='unfenced-complete':return False
            c.execute('INSERT INTO effects VALUES (?)',(job,))
            c.execute('INSERT INTO receipts VALUES (?)',(job,))
            c.execute("UPDATE jobs SET state='done' WHERE id=?",(job,))
            return True
        raise ValueError(action)

if __name__=='__main__':
    db,action,who,expected,fault=sys.argv[1:]
    print('READY',flush=True)
    if sys.stdin.readline()!='GO\n':sys.exit(2)
    print(json.dumps(run(db,action,who,int(expected),fault)),flush=True)
