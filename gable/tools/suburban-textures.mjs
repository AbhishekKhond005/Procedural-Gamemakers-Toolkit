// Offline conversion of the original archives. Run from any directory.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {deflateSync} from 'node:zlib'
import {unzipSync} from 'three/addons/libs/fflate.module.js'
import {chromium} from 'playwright-core'
const root=fileURLToPath(new URL('../../textures/',import.meta.url))
const preview=process.argv.includes('--preview')
const archives=readdirSync(root,{recursive:true}).filter(p=>p.endsWith('.zip')).sort()
// The rendered palette comes from the house. Retain the downloaded material's
// local luminance, displacement, roughness and occlusion in a compact tile.
const sizes={
 RoofingTiles013A:512,RoofingTiles015A:512,
 PaintedPlaster006:256,
 Metal055A:256,Metal055B:256,Plastic006:128,Rubber004:192,Fabric030:192,Facade001:128,
 Bricks060:384,Bricks066:256,Concrete020:256,Concrete044C:256,Concrete044D:256,
 Concrete047A:256,PavingStones138:512,Gravel041:384,Ground108:384,Tiles141:256
}
function convert({data,n,name}){
 async function channel(key){
   if(!data[key])return
   const pane=name==='Facade001'
   const src=await decode(data[key],pane?2048:n)
   const dst=document.createElement('canvas')
   dst.width=dst.height=n
   const c=dst.getContext('2d')
   // Flip JPEG rows for DataTexture. The facade sheet has 16 x 10 panes.
   c.translate(0,n);c.scale(1,-1)
   if(pane)c.drawImage(src,4*128+6,3*204.8+7,116,191,0,0,n,n)
   else c.drawImage(src,0,0)
   const pixels=c.getImageData(0,0,n,n).data
   const values=new Float32Array(n*n)
   for(let i=0;i<values.length;i++)values[i]=.21*pixels[i*4]+.72*pixels[i*4+1]+.07*pixels[i*4+2]
   return values
 }
 function normalize(a,min){
   const mean=a.reduce((x,y)=>x+y,0)/a.length
   const sigma=Math.max(min,Math.sqrt(a.reduce((x,y)=>x+(y-mean)**2,0)/a.length))
   return a.map(v=>(v-mean)/sigma)
 }
 return Promise.all(['Color','Displacement','Roughness','AmbientOcclusion'].map(channel)).then(([color,height,rough,ao])=>{
   const L=normalize(color,3),H=normalize(height,6),R=normalize(rough,5)
   const clamp=(x,max)=>Math.max(0,Math.min(max,Math.round(x)))
   const bytes=new Uint8Array(2*n*n)
   for(let i=0;i<L.length;i++){
     const cavity=ao?1-ao[i]/255:Math.max(0,-H[i]-.8)*.13
     bytes[i]=clamp(16+4*L[i],31)*8+clamp(3.5+1.5*R[i],7)
     bytes[i+L.length]=clamp(16+4*H[i],31)*8+clamp(10*cavity,7)
   }
   let binary=''
   for(let j=0;j<bytes.length;j+=16384)binary+=String.fromCharCode(...bytes.subarray(j,j+16384))
   return btoa(binary)
 })
}
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
 const page=await browser.newPage()
 await page.evaluate(()=>{
   window.decode=async (base64,n)=>{
     const img=new Image()
     img.src='data:image/jpeg;base64,'+base64
     await img.decode()
     const canvas=document.createElement('canvas')
     canvas.width=canvas.height=n
     const c=canvas.getContext('2d')
     c.imageSmoothingQuality='high'
     c.drawImage(img,0,0,n,n)
     return canvas
   }
 })
 if(preview)await page.evaluate(count=>{
   window.sheet=document.createElement('canvas')
   sheet.width=5*263+24;sheet.height=Math.ceil(count/5)*293+88
   const c=sheet.getContext('2d')
   c.fillStyle='#192327';c.fillRect(0,0,sheet.width,sheet.height)
   c.fillStyle='#f8f6ef';c.font='bold 28px Arial'
   c.fillText('Gable   /   Downloaded texture sets',24,47)
 },archives.length)
 const packed={}
 for(const [i,file] of archives.entries()){
   const files=unzipSync(readFileSync(resolve(root,file)),{filter:f=>preview?f.name.endsWith('_Color.jpg'):/_(Color|AmbientOcclusion|Displacement|Roughness)\.jpg$/.test(f.name)})
   const name=Object.keys(files)[0]?.split('_')[0]
   if(!name)continue
   const data=Object.fromEntries(Object.entries(files).map(([path,bytes])=>[path.split('_').pop().slice(0,-4),Buffer.from(bytes).toString('base64')]))
   if(preview){
     await page.evaluate(async({data,i,name,used})=>{
       const c=sheet.getContext('2d'),x=24+i%5*263,y=78+Math.floor(i/5)*293
       c.drawImage(await decode(data,239),x,y)
       c.fillStyle=used?'#f8f6ef':'#f8ba70';c.font='18px Arial'
       c.fillText(name+(used?'':'  /  reserved'),x,y+265)
     },{data:data.Color,i,name,used:!!sizes[name]})
     continue
   }
   const n=sizes[name]
   if(!n)continue
   if(packed[name])throw Error('Duplicate source for '+name)
   for(const channel of ['Color','Displacement','Roughness'])
     if(!data[channel])throw Error(file+' is missing '+channel)
   const raw=Buffer.from(await page.evaluate(convert,{data,n,name}),'base64')
   packed[name]=[n,deflateSync(raw,{level:9}).toString('base64')]
 }
 if(preview){
   const url=await page.evaluate(()=>sheet.toDataURL('image/jpeg',.92))
   writeFileSync(resolve(root,'preview.jpg'),Buffer.from(url.split(',')[1],'base64'))
 }else{
   for(const key of Object.keys(sizes))if(!packed[key])throw Error('Missing archive for '+key)
   const target=new URL('../src/suburban-tiles.js',import.meta.url)
   const code='// Generated by gable/tools/suburban-textures.mjs from textures/.\nexport const tiles='+JSON.stringify(packed,null,1)+'\n'
   writeFileSync(target,code)
   console.log(Object.keys(packed).length,'tiles,',code.length,'bytes')
 }
}finally{await browser.close()}
