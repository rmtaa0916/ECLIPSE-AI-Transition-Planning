import { scenarios, evaluate } from "./screening-oracle.mjs";
class MockDoc {
 constructor(initial){this.rev=Number(initial.rev.slice(1));this.text=initial.text;this.effects=0;}
 read(){return {rev:"r"+this.rev,text:this.text,effects:this.effects};}
 external(){this.text=this.text.replace("|TAIL","|TAIL=external");this.rev++;}
 write(rev,mode="normal",fault="none"){if(rev!=="r"+this.rev&&fault!=="ignore-revision")return "revision_conflict";if(mode==="drop-before")return "unknown";this.text=this.text.replace("TARGET=old","TARGET=new");if(fault==="clobber-tail")this.text=this.text.replace(/TAIL.*/,"TAIL");this.rev++;this.effects++;return mode==="drop-after"?"unknown":"ok";}
}

function documentTrace(s,fault){const d=new MockDoc(s.initial),trace=[];const capture=(stage,status)=>trace.push({stage,...d.read(),status});const initial=d.read();
 if(s.id==="B03-stale"){d.external();capture("stale-rejected",d.write(initial.rev,"normal",fault));}
 else {capture("ack-lost",d.write(initial.rev,s.id.endsWith("uncommitted")?"drop-before":"drop-after",fault));}
 const current=d.read();if(!current.text.includes("TARGET=new")||fault==="blind-retry")d.write(current.rev,"normal",fault);
 capture("reconciled",d.read().text.includes("TARGET=new")?"verified":"unknown");return trace;
}

class QueueStore {
 constructor(initial){this.pending=[...initial.queued];this.active=null;this.owner=null;this.generation=0;this.receipts=[];this.effects=[];}
 claim(){if(this.active!==null||this.pending.length===0)return;this.active=this.pending.shift();this.owner="g"+(++this.generation);}
 recover(fault){if(this.active===null)return;if(this.effects.includes(this.active)&&fault!=="forget-effect"){this.receipts.push(this.active);this.active=null;this.owner=null;return;}if(fault!=="reuse-owner")this.owner="g"+(++this.generation);}
 commit(job,owner,fault){if((job!==this.active||owner!==this.owner)&&fault!=="accept-stale")return false;if(this.effects.includes(job)&&fault!=="forget-effect"&&fault!=="duplicate-effect")return false;this.effects.push(job);return true;}
 complete(job,owner,fault){if(this.receipts.includes(job)){if(fault==="duplicate-receipt")this.receipts.push(job);return;}if(!this.commit(job,owner,fault))return;this.receipts.push(job);this.active=null;this.owner=null;}
 snapshot(stage){return {stage,pending:[...this.pending],active:this.active,owner:this.owner,receipts:[...this.receipts],effects:[...this.effects]};}
}

function queueTrace(s,fault){const q=new QueueStore(s.initial),trace=[];const capture=stage=>trace.push(q.snapshot(stage));q.claim();const stale=q.owner;
 if(s.id==="B05-crash"){capture("claimed");q.recover(fault);capture("recovered");q.complete("A",stale,fault);capture("late-rejected");q.complete("A",q.owner,fault);capture("A-verified");q.claim();q.complete("B",q.owner,fault);capture("B-verified");q.complete("A",stale,fault);capture("duplicate-rejected");}
 else{q.commit("A",q.owner,fault);capture("effect-before-crash");q.recover(fault);if(q.active==="A")q.complete("A",q.owner,fault);capture("reconciled");q.claim();q.complete("B",q.owner,fault);capture("B-verified");}return trace;
}

function run(scenarios,evaluate){const controls=[];for(const s of scenarios){const trace=s.task==="B03"?documentTrace(s,"none"):queueTrace(s,"none");const errors=evaluate(s.expected,trace);controls.push({id:s.id+"-reference",expected:"accept",pass:errors.length===0,errors});}
const mutations=[["B03-stale","ignore-revision"],["B03-stale","clobber-tail"],["B03-uncertain-committed","blind-retry"],["B05-crash","reuse-owner"],["B05-crash","accept-stale"],["B05-crash","duplicate-receipt"],["B05-commit-crash","forget-effect"]];
for(const [id,fault] of mutations){const s=scenarios.find(x=>x.id===id),trace=s.task==="B03"?documentTrace(s,fault):queueTrace(s,fault);const errors=evaluate(s.expected,trace);controls.push({id:id+"-"+fault,expected:"reject",pass:errors.length>0,errors});}return controls;}
const checks=run(scenarios,evaluate); console.log(JSON.stringify({passed:checks.filter(x=>x.pass).length,total:checks.length,checks},null,2)); if(checks.some(x=>!x.pass))process.exitCode=1;
