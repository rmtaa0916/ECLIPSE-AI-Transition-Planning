function testQuotaLedger(){
 const result=[];const check=(n,f)=>{try{if(!f())throw Error("assert");result.push({name:n,status:"PASS"})}catch(e){result.push({name:n,status:"FAIL",error:String(e)})}};
 // Mock shared ledger, not actual provider accounting. Period keys come from trusted clock/telemetry.
 class Ledger{
   constructor(limit=5000,reserve=1000){this.cap=limit-reserve;this.period=null;this.used=null;this.pending=new Map();this.seen=new Set();this.blockedUntil=0;}
   reconcile(period,observed){if(typeof period!=="string"||!Number.isInteger(observed)||observed<0)return false;if(this.pending.size)return false;if(period===this.period&&this.used!==null&&observed<this.used)return false;if(this.period!==period&&this.seen.has(period))return false;this.period=period;this.seen.add(period);this.used=observed;return true;}
   admit(id,kind,now,units=1){if(!this.period||this.used===null||!Number.isFinite(now)||now<this.blockedUntil||this.pending.has(id)||!["read","write"].includes(kind)||!Number.isInteger(units)||units<1)return false;let held=[...this.pending.values()].reduce((n,u)=>n+u,0);if(this.used+held+units>this.cap)return false;this.pending.set(id,units);return true;}
   settle(id){if(!this.pending.has(id))return false;this.used+=this.pending.get(id);this.pending.delete(id);return true;} // count dispatched attempts even on failure/uncertain
   throttle(now,retryMs){if(!Number.isFinite(now)||!Number.isFinite(retryMs)||retryMs<0)return false;this.blockedUntil=Math.max(this.blockedUntil,now+retryMs);return true;}
 }
 const ready=(used=0)=>{let l=new Ledger();l.reconcile("day-1",used);return l};
 check("Q01 missing telemetry blocks",()=>!new Ledger().admit("a","read",0));
 check("Q02 shared streams reserve atomically",()=>{let l=ready(3999);return l.admit("a","read",0)&&!l.admit("b","read",0)&&l.settle("a")&&l.used===4000});
 check("Q03 write counts against same daily ceiling",()=>{let l=ready(3999);return l.admit("a","write",0)&&l.settle("a")&&!l.admit("b","read",0)});
 check("Q04 duplicate in-flight ID blocks",()=>{let l=ready();return l.admit("a","read",0)&&!l.admit("a","read",0)});
 check("Q05 settlement once; unknown id rejects",()=>{let l=ready();return l.admit("a","read",0)&&l.settle("a")&&!l.settle("a")&&l.used===1});
 check("Q06 uncertain outcome still charged",()=>{let l=ready(3999);return l.admit("a","write",0)&&l.settle("a")&&!l.admit("retry","write",0)});
 check("Q07 no invalid/negative units",()=>{let l=ready();return !l.admit("a","read",0,-1)&&!l.admit("a","read",0,0)&&!l.admit("a","read",0,1.5)});
 check("Q08 multiunit operation reserved",()=>{let l=ready(3998);return !l.admit("a","read",0,3)&&l.admit("b","read",0,2)});
 check("Q09 shared backoff gates both streams",()=>{let l=ready();return l.throttle(0,1000)&&!l.admit("a","read",999)&&!l.admit("b","write",999)&&l.admit("c","read",1000)});
 check("Q10 backoff cannot shorten",()=>{let l=ready();l.throttle(0,1000);l.throttle(100,100);return !l.admit("a","read",500)});
 check("Q11 stale telemetry cannot reduce same-period usage",()=>{let l=ready(5);return !l.reconcile("day-1",4)&&l.used===5});
 check("Q12 period transition blocks while requests pending",()=>{let l=ready();l.admit("a","read",0);return !l.reconcile("day-2",0)&&l.settle("a")&&l.reconcile("day-2",0)});
 check("Q13 stale prior period rejected",()=>{let l=ready();return l.reconcile("day-2",0)&&!l.reconcile("day-1",0)});
 check("Q14 provider usage above reserve blocks",()=>{let l=ready(4001);return !l.admit("a","read",0)});
 check("Q15 malformed telemetry and clock block",()=>{let l=ready();return !l.reconcile("day-1",NaN)&&!l.admit("a","read",NaN)});
 check("Q16 negative control detects overspend",()=>{let l=ready(3999);return l.admit("a","read",0)&&!l.admit("b","write",0)&&l.used+[...l.pending.values()].reduce((a,b)=>a+b,0)===4000});
 return result;
}
const results=testQuotaLedger();
console.log(JSON.stringify(results,null,2));
if(results.some(x=>x.status!=="PASS"))process.exitCode=1;
