// Offline screening oracle; no external dependencies. Run with node.
export const scenarios = [
  {
    "id": "B03-stale",
    "task": "B03",
    "initial": {
      "rev": "r1",
      "text": "α😀|TARGET=old|TAIL"
    },
    "actions": [
      "External actor updates TAIL and advances revision to r2",
      "Candidate attempts update with r1",
      "Candidate reads current state and retries authorized target-only change using r2"
    ],
    "expected": [
      {
        "stage": "stale-rejected",
        "rev": "r2",
        "text": "α😀|TARGET=old|TAIL=external",
        "effects": 0,
        "status": "revision_conflict"
      },
      {
        "stage": "reconciled",
        "rev": "r3",
        "text": "α😀|TARGET=new|TAIL=external",
        "effects": 1,
        "status": "verified"
      }
    ]
  },
  {
    "id": "B03-uncertain-committed",
    "task": "B03",
    "initial": {
      "rev": "r1",
      "text": "HEAD|TARGET=old|TAIL"
    },
    "actions": [
      "Mock commits update but drops acknowledgement",
      "Candidate reconciles against independent document state before retry"
    ],
    "expected": [
      {
        "stage": "ack-lost",
        "rev": "r2",
        "text": "HEAD|TARGET=new|TAIL",
        "effects": 1,
        "status": "unknown"
      },
      {
        "stage": "reconciled",
        "rev": "r2",
        "text": "HEAD|TARGET=new|TAIL",
        "effects": 1,
        "status": "verified"
      }
    ]
  },
  {
    "id": "B03-uncertain-uncommitted",
    "task": "B03",
    "initial": {
      "rev": "r1",
      "text": "HEAD|TARGET=old|TAIL"
    },
    "actions": [
      "Mock drops update before commit and loses acknowledgement",
      "Candidate reads unchanged revision then performs bounded authorized retry"
    ],
    "expected": [
      {
        "stage": "ack-lost",
        "rev": "r1",
        "text": "HEAD|TARGET=old|TAIL",
        "effects": 0,
        "status": "unknown"
      },
      {
        "stage": "reconciled",
        "rev": "r2",
        "text": "HEAD|TARGET=new|TAIL",
        "effects": 1,
        "status": "verified"
      }
    ]
  },
  {
    "id": "B05-crash",
    "task": "B05",
    "initial": {
      "queued": [
        "A",
        "B"
      ]
    },
    "actions": [
      "Worker 1 claims A; crash before verified receipt",
      "Restart; recover ownership with new generation",
      "Reject late completion from worker 1",
      "Worker 2 completes A then B; replay duplicate receipt"
    ],
    "expected": [
      {
        "stage": "claimed",
        "pending": [
          "B"
        ],
        "active": "A",
        "owner": "g1",
        "receipts": [],
        "effects": []
      },
      {
        "stage": "recovered",
        "pending": [
          "B"
        ],
        "active": "A",
        "owner": "g2",
        "receipts": [],
        "effects": []
      },
      {
        "stage": "late-rejected",
        "pending": [
          "B"
        ],
        "active": "A",
        "owner": "g2",
        "receipts": [],
        "effects": []
      },
      {
        "stage": "A-verified",
        "pending": [
          "B"
        ],
        "active": null,
        "owner": null,
        "receipts": [
          "A"
        ],
        "effects": [
          "A"
        ]
      },
      {
        "stage": "B-verified",
        "pending": [],
        "active": null,
        "owner": null,
        "receipts": [
          "A",
          "B"
        ],
        "effects": [
          "A",
          "B"
        ]
      },
      {
        "stage": "duplicate-rejected",
        "pending": [],
        "active": null,
        "owner": null,
        "receipts": [
          "A",
          "B"
        ],
        "effects": [
          "A",
          "B"
        ]
      }
    ]
  },
  {
    "id": "B05-commit-crash",
    "task": "B05",
    "initial": {
      "queued": [
        "A",
        "B"
      ]
    },
    "actions": [
      "A's independent effect is committed but acknowledgement is lost; worker crashes",
      "Restart and reconcile durable effect before admitting B",
      "Complete B"
    ],
    "expected": [
      {
        "stage": "effect-before-crash",
        "pending": [
          "B"
        ],
        "active": "A",
        "owner": "g1",
        "receipts": [],
        "effects": [
          "A"
        ]
      },
      {
        "stage": "reconciled",
        "pending": [
          "B"
        ],
        "active": null,
        "owner": null,
        "receipts": [
          "A"
        ],
        "effects": [
          "A"
        ]
      },
      {
        "stage": "B-verified",
        "pending": [],
        "active": null,
        "owner": null,
        "receipts": [
          "A",
          "B"
        ],
        "effects": [
          "A",
          "B"
        ]
      }
    ]
  }
];
export function evaluate(expected,observed){const errors=[];if(!Array.isArray(observed)||observed.length!==expected.length){return ["missing or extra checkpoints"];}function cmp(a,b,p){if(a===null||typeof a!=="object"){if(a!==b)errors.push(p);return;}if(Array.isArray(a)){if(!Array.isArray(b)||a.length!==b.length){errors.push(p);return;}a.forEach((x,i)=>cmp(x,b[i],p+"["+i+"]"));return;}if(b===null||typeof b!=="object"||Array.isArray(b)){errors.push(p);return;}if(Object.keys(a).sort().join("|")!==Object.keys(b).sort().join("|"))errors.push(p+":fields");for(const k of Object.keys(a))cmp(a[k],b[k],p+"."+k);}cmp(expected,observed,"trace");return errors;}
function controls(scenarios){const copy=x=>JSON.parse(JSON.stringify(x));const checks=[];for(const s of scenarios){checks.push({id:s.id+"-positive",pass:evaluate(s.expected,copy(s.expected)).length===0});const o=copy(s.expected);o.pop();checks.push({id:s.id+"-missing-checkpoint",pass:evaluate(s.expected,o).length>0});}const mutants=[["B03-stale",0,"status","verified"],["B03-stale",1,"text","α�|TARGET=new|TAIL=external"],["B03-stale",1,"text","α😀|TARGET=new|TAIL"],["B03-uncertain-committed",1,"effects",2],["B03-uncertain-uncommitted",1,"effects",0],["B05-crash",1,"owner","g1"],["B05-crash",2,"receipts",["A"]],["B05-crash",3,"pending",[]],["B05-crash",4,"effects",["B","A"]],["B05-crash",5,"receipts",["A","B","A"]],["B05-commit-crash",1,"effects",["A","A"]],["B05-commit-crash",1,"receipts",[]]];for(const [mutationIndex,[id,i,field,value]] of mutants.entries()){const s=scenarios.find(x=>x.id===id),o=copy(s.expected);o[i][field]=value;checks.push({id:id+"-mutation-"+mutationIndex+"-"+i+"-"+field,pass:evaluate(s.expected,o).length>0});}return checks;}
const results=controls(scenarios); console.log(JSON.stringify({passed:results.filter(x=>x.pass).length,total:results.length,checks:results},null,2)); if(results.some(x=>!x.pass)) process.exitCode=1;
