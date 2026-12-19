import { chromium } from '/home/dsh/workspace/swarm/hives/4-learn/bubble-wall/node_modules/playwright/index.mjs';
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:1400}});const p=await ctx.newPage();
await p.goto('https://4-learn.4impact.cc/auth/login?next=%2F',{waitUntil:'networkidle',timeout:60000});
const ins=p.locator('input:visible'); await ins.nth(0).fill('admin'); await ins.nth(1).fill('2ulidgoo');
await p.getByRole('button',{name:/登入/}).click(); await p.waitForTimeout(4000);
await ctx.storageState({path:'/tmp/site-state.json'}); console.log(p.url()); await b.close();
