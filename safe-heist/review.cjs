const {chromium}=require('../gable/node_modules/playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader','--no-first-run']});
 try{
 const page=await browser.newPage({viewport:{width:860,height:640}});
 page.on('console',m=>console.log(m.text().slice(0,200)));page.on('pageerror',console.error);
 await page.goto(pathToFileURL(path.resolve(__dirname,'Safe Heist.html')).href+'#review');
 await page.waitForFunction(()=>window.pose!==undefined,null,{timeout:8000});
 console.log(await page.evaluate(()=>{
 const ranges=[[],[]];let rows=[],prev={},speeds={};
 for(let n=0;n<=552;n++){
  const t=n/30;animate(t);
  limbs.forEach((l,i)=>{
   const thigh=l.socket.position.distanceTo(l.knee.position),shin=l.knee.position.distanceTo(l.ankle.position),arm=l.elbow.position.distanceTo(l.wrist.position);
   for(const key of ['knee','elbow','wrist','shoulder','ankle','socket']){
    const k=i+key, pos=l[key].position, speed=prev[k]?pos.distanceTo(prev[k])*30:0;prev[k]=pos.clone();
    if(speed>(speeds[k]?.[0]||0))speeds[k]=[speed,t]
   }
   let clearance=1;
   for(let j=0;j<=10;j++){
    const p=l.elbow.position.clone().lerp(l.wrist.position,j/10),edge=l.knee.position.clone().sub(l.socket.position);
    let u=Math.min(1,Math.max(0,p.clone().sub(l.socket.position).dot(edge)/edge.lengthSq()));
    clearance=Math.min(clearance,p.distanceTo(l.socket.position.clone().lerp(l.knee.position,u)));
   }
   const vals=[l.knee.position.y,thigh,shin,arm,l.elbow.position.y,l.wrist.position.distanceTo(l.shoulder.position),clearance];
   vals.forEach((v,j)=>{let r=ranges[i][j]??=[99,0,-99,0];if(v<r[0])r.splice(0,2,v,t);if(v>r[2])r.splice(2,2,v,t)});
   if(n%5===0&&(arm>.296||l.knee.position.y<.05||shin>.455))rows.push([i,t,...vals.slice(0,4)]);
  });
 }
 return JSON.stringify({ranges,rows,speeds},(k,v)=>typeof v==='number'?+v.toFixed(3):v)
 }));
 if(process.env.MOBILE)await page.setViewportSize({width:375,height:812});
 if(process.env.WIDE)await page.setViewportSize({width:1420,height:840});
 if(process.env.BAKE){
  const js=require('../gable/node_modules/esbuild').buildSync({absWorkingDir:__dirname,entryPoints:['bake.js'],bundle:true,write:false,nodePaths:[path.join(__dirname,'../gable/node_modules')]}).outputFiles[0].text;
  await page.addScriptTag({content:js});
  const data=await page.evaluate(()=>window.bake());
  fs.writeFileSync(path.join(__dirname,'Safe Heist.glb'),Buffer.from(data,'base64'));
 }
 const frames=process.argv.slice(2).map(Number);
 await page.evaluate(()=>{
  const $=id=>document.getElementById(id), clips=document.querySelectorAll('.clips button');
  clips.forEach((b,i)=>{
   b.click();
   if(b.getAttribute('aria-pressed')!=='true'||Math.abs(Number($('seek').max)-[18.4,2.6,4.8,2.4,5.5,3.1][i])>.001)throw Error('Clip '+i);
  });
  clips[0].click();$('play').click();$('seek').value='8.3';$('seek').dispatchEvent(new Event('input'));
  if($('now').textContent!=='0:08.3'||$('play').getAttribute('aria-label')!=='Play')throw Error('Seek');
  $('director').click(); $('reset').click();
  if($('director').getAttribute('aria-pressed')!=='true')throw Error('Reset');
  if(document.body.scrollWidth>innerWidth||document.querySelector('footer').scrollWidth>innerWidth)throw Error('Layout');
 });
 await page.keyboard.press('ArrowRight');
 if(Math.abs(Number(await page.locator('#seek').inputValue())-8.333)>.001)throw Error('Frame step');
 await page.mouse.move(180,300);await page.mouse.down();await page.mouse.move(248,330);await page.mouse.up();
 if(await page.locator('#director').getAttribute('aria-pressed')!=='false')throw Error('Orbit');
 await page.locator('#reset').click();console.log('Player controls OK');
 for(let t of frames.length?frames:[0,1.6,3.6,5.8,8.8,10.65,11.9,14,16.4]){
  await page.evaluate(t=>pose(t),t);
  await page.screenshot({path:path.join(__dirname,'frames',t+'.jpg'),quality:90});
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e); process.exitCode=1})
