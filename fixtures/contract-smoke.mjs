function runOfflineContractChecks(){
  // Pure synthetic, no filesystem, network, credentials or production imports.
  const results=[];
  function check(name,fn){try{if(fn()!==true)throw Error("assertion failed");results.push({name,status:"PASS"})}catch(e){results.push({name,status:"FAIL",message:String(e)})}}
  function service(){let doc={revision:1,text:"BEGIN\nSYNTHETIC\nEND",receipts:[]};let used=0,writes=0;return {
    get used(){return used},get writes(){return writes},
    read(){used++;return JSON.parse(JSON.stringify(doc))},
    update({revision,id,value,approved=true,uncertain=false}){
      used++;if(!approved)return {http:200,isError:true,kind:"denied"};
      if(revision!==doc.revision)return {http:200,isError:true,kind:"conflict"};
      doc.text=doc.text.replace("SYNTHETIC",value);doc.receipts.push({id,value});doc.revision++;writes++;
      if(uncertain)return {http:503,isError:true,kind:"unknown"};
      return {http:200,isError:false,revision:doc.revision};
    }
  }}
  function receiptState(doc,id,value){const hits=doc.receipts.filter(r=>r.id===id);return hits.length===0?"absent":hits.length===1&&hits[0].value===value?"matched":"conflict"}
  function classify(reply){if(!reply||reply.http!==200||reply.isError!==false)return reply?.kind??"unknown";return "ok"}
  function admission(x){if(x.revoked||!x.authorized)return "BLOCK_AUTH";if(x.approval==="denied")return "BLOCK_DENIED";if(x.approval==="required")return "WAIT_APPROVAL";if(!x.modelAllowed||!Number.isFinite(x.used)||!Number.isFinite(x.cost)||x.cost<0||x.used<0)return "BLOCK_PREFLIGHT";if(x.used+x.cost>4000)return "BLOCK_RESERVE";return "ALLOW"}
  const a={authorized:true,revoked:false,approval:"not_required",modelAllowed:true,used:3998,cost:2};
  function terminal(r){return r.exit===0&&r.status==="completed"&&r.receipt===true&&r.accepted===true}
  check("F01 authorized narrow update and readback",()=>{let s=service(),d=s.read();return classify(s.update({revision:d.revision,id:"mock-1",value:"UPDATED"}))==="ok"&&s.read().text==="BEGIN\nUPDATED\nEND"});
  check("F02 stale revision rejects without side effects",()=>{let s=service(),r=s.read().revision;s.update({revision:r,id:"mock-1",value:"FIRST"});let q=s.update({revision:r,id:"mock-2",value:"SECOND"});return classify(q)==="conflict"&&s.writes===1&&receiptState(s.read(),"mock-2","SECOND")==="absent"});
  check("F03 uncertain commit reconciles by matching receipt",()=>{let s=service(),r=s.read().revision;let q=s.update({revision:r,id:"mock-1",value:"FIRST",uncertain:true});return classify(q)==="unknown"&&receiptState(s.read(),"mock-1","FIRST")==="matched"&&s.writes===1});
  check("F04 mismatched receipt blocks duplicate/replay",()=>receiptState({receipts:[{id:"r",value:"old"}]},"r","new")==="conflict");
  check("F05 duplicate receipts rejected",()=>receiptState({receipts:[{id:"r",value:"new"},{id:"r",value:"new"}]},"r","new")==="conflict");
  check("F06 HTTP 200 tool error not success",()=>classify({http:200,isError:true,kind:"denied"})==="denied");
  check("F07 missing structured result not success",()=>classify({http:200})==="unknown");
  check("F08 denied approval leaves document unchanged",()=>{let s=service(),d=s.read();let r=s.update({revision:d.revision,id:"r",value:"NEW",approved:false});return classify(r)==="denied"&&s.read().text===d.text&&s.writes===0});
  check("F09 waiting on genuine approval",()=>admission({...a,approval:"required"})==="WAIT_APPROVAL");
  check("F10 revocation and authorization missing fail closed",()=>admission({...a,revoked:true})==="BLOCK_AUTH"&&admission({...a,authorized:false})==="BLOCK_AUTH");
  check("F11 reserve boundary",()=>admission(a)==="ALLOW"&&admission({...a,cost:3})==="BLOCK_RESERVE");
  check("F12 unknown budget and wrong model block",()=>admission({...a,used:NaN})==="BLOCK_PREFLIGHT"&&admission({...a,modelAllowed:false})==="BLOCK_PREFLIGHT");
  check("F13 failed attempt consumes synthetic quota",()=>{let s=service();s.update({revision:1,id:"r",value:"X",approved:false});return s.used===1&&s.writes===0});
  check("F14 exit zero without verified acceptance rejected",()=>!terminal({exit:0,status:"error",receipt:false,accepted:false})&&!terminal({exit:0,status:"completed",receipt:true,accepted:false})&&terminal({exit:0,status:"completed",receipt:true,accepted:true}));
  check("F15 UTF-16 indices not code-point indices",()=>{const t="A😀B";return t.length===4&&Array.from(t).length===3&&t.slice(3)==="B"});
  check("F16 one and two continuous streams arithmetic",()=>86400/5===17280&&86400/30===2880&&2*86400/30===5760&&2*86400/4000===43.2);
  check("F17 denied approval preflight blocks",()=>admission({...a,approval:"denied"})==="BLOCK_DENIED");
  check("F18 negative budget input rejected",()=>admission({...a,cost:-1})==="BLOCK_PREFLIGHT");
  return results;
}
const results=runOfflineContractChecks();
console.log(JSON.stringify(results,null,2));
if(results.some(r=>r.status!=="PASS"))process.exitCode=1;
