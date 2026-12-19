// 用法：node site-chat.mjs "訊息1" "訊息2" ...   （同一個新對話，依序送出）  IMG=路徑 附在第一則
import { chromium } from '/home/dsh/workspace/swarm/hives/4-learn/bubble-wall/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:2000},storageState:'/tmp/site-state.json'});const p=await ctx.newPage();
await p.goto('https://4-learn.4impact.cc',{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
await p.waitForTimeout(1500); await p.getByText('新對話').first().click(); await p.waitForTimeout(1800);
let first=true;
for(const q of process.argv.slice(2)){
  if(first && process.env.IMG){const f={name:'x.jpg',b64:readFileSync(process.env.IMG).toString('base64')};
    await p.evaluate(async(f)=>{const dt=new DataTransfer();const bin=Uint8Array.from(atob(f.b64),c=>c.charCodeAt(0));dt.items.add(new File([bin],f.name,{type:'image/jpeg'}));const el=document.querySelector('textarea, [contenteditable=true]');el.focus();el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));},f); await p.waitForTimeout(2500);}
  first=false;
  const before=await p.getByText(/已完成，用時/).count();
  await p.locator('textarea:visible, [contenteditable=true]:visible').first().click();
  await p.keyboard.insertText(q); await p.waitForTimeout(300); await p.keyboard.press('Enter');
  for(let i=0;i<120;i++){await p.waitForTimeout(2000); if(await p.getByText(/已完成，用時/).count()>before) break;}
  await p.waitForTimeout(1500);
  const t=await p.evaluate(()=>document.body.innerText); const k=t.lastIndexOf('已完成，用時');
  console.log('>>> '+q+'\n'+t.slice(k,t.indexOf('用量',k)).replace(/已完成，用時 \d+秒\n*/,'').slice(0,900)+'\n');
}
await p.getByText('軌跡',{exact:true}).first().click().catch(()=>{}); await p.waitForTimeout(2000);
const tr=await p.evaluate(()=>document.body.innerText);
console.log('CMDS:', [...tr.matchAll(/huwei\.mjs ([^"\n]{0,60})/g)].map(m=>m[1]).join(' | '));
await b.close();
