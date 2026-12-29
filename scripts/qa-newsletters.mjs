import assert from "node:assert/strict";
import fs from "node:fs";
import {createRequire} from "node:module";
import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.QA_PLAYWRIGHT_MODULE||"playwright");
const base="http://127.0.0.1:3022";
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","3022"],{stdio:"inherit"});
let browser;
try{
 let ready=false;for(let i=0;i<100;i++){try{ready=(await fetch(base)).ok;}catch{}if(ready)break;await delay(300);}assert.ok(ready);
 browser=await chromium.launch();
 const viewer='[aria-label^="Newsletter completo"]';
 const names=fs.readdirSync(".next/server/app/portfolio").filter(x=>x.endsWith(".html")&&fs.readFileSync(".next/server/app/portfolio/"+x,"utf8").includes('aria-label="Newsletter completo'));
 assert.ok(names.length>0);
 for(const name of names){
  for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:"reduce"});
   assert.equal((await page.goto(base+"/portfolio/"+name.replace(".html",""),{waitUntil:"domcontentloaded"})).status(),200);
   await page.locator(viewer).first().waitFor({state:"attached"});
   await page.evaluate(()=>document.fonts.ready);
   const widths=await page.locator(viewer).evaluateAll(nodes=>nodes.filter(n=>!n.closest("details:not([open])")).map(n=>({width:n.getBoundingClientRect().width,article:n.closest("article").getBoundingClientRect().width})));
   assert.ok(widths.length>0&&widths.every(f=>f.width>=Math.min(f.article-4,250)&&f.width<=f.article+1),name+" readable viewer width");
   const first=page.locator(viewer).first();
   await first.scrollIntoViewIfNeeded();
   await first.locator("img").evaluate(i=>i.decode());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" overflow");
   console.log(name,width,widths.length+" newsletter viewers PASS");
   await page.close();
  }
 }
 const page=await browser.newPage({viewport:{width:390,height:900}});
 assert.equal((await page.goto(base+"/campaigns/rge-services/index.html",{waitUntil:"networkidle"})).status(),200);
 assert.equal(await page.locator("article").count(),3);
 assert.ok(await page.locator("img").evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth===1080&&i.naturalHeight===1350)));
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 for(const name of ["01-brand-web","02-apps-systems","03-content-growth"]){
  for(const format of ["feed","story"]){assert.equal((await fetch(base+"/campaigns/rge-services/"+name+"-"+format+".png")).status,200);}
 }
 console.log("Campaign kit, six PNG downloads and mobile layout PASS");
 await page.goto(base+"/portfolio/microbeau",{waitUntil:"domcontentloaded"});
 await page.setViewportSize({width:1440,height:1100});
 await page.locator('[aria-label^="Newsletter completo"]').first().scrollIntoViewIfNeeded();
 await page.getByRole("button",{name:/^Expandir newsletter/}).first().click();
 await page.getByRole("dialog").waitFor();
 await page.keyboard.press("Escape");
 await page.getByRole("dialog").waitFor({state:"detached"});
 await page.screenshot({path:process.env.QA_SCREENSHOT||"newsletter-qa.png"});
 await page.close();
}finally{await browser?.close();server.kill();}
