import { chromium } from '/home/dsh/workspace/swarm/hives/4-learn/bubble-wall/node_modules/playwright/index.mjs';
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:1400},storageState:'/tmp/site-state.json'});const p=await ctx.newPage();
await p.goto('https://4-learn.4impact.cc',{waitUntil:'networkidle',timeout:60000}).catch(()=>{}); await p.waitForTimeout(2500); let n=0;
for(let k=0;k<60;k++){
  const t=await p.evaluate(()=>{for(const r of document.querySelectorAll('[data-row-key*="session"]')){const s=r.innerText.split('\n');if(/分鐘|小時|剛剛/.test(s[s.length-1])&&s[0]!=='新對話'){const bb=r.getBoundingClientRect();return {y:bb.top+bb.height/2};}}return null;});
  if(!t) break; await p.mouse.move(150,t.y); await p.waitForTimeout(300);
  let hit=null; for(const c of await p.locator('button[aria-label="歸檔對話"]').all()){const cb=await c.boundingBox(); if(cb&&Math.abs(cb.y+cb.height/2-t.y)<18){hit=c;break;}}
  if(!hit) break; await hit.click(); n++; await p.waitForTimeout(600);
}
console.log('archived',n); await b.close();
