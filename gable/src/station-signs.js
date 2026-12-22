import {CanvasTexture,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace} from 'three'

// One shared sheet per brand. Transparent logos let the enamel behind them be recolored.
const sheets=new Map()
const regions={
 logo:[0,0,1024,248],prices:[0,256,600,540],market:[0,808,704,150],counter:[0,959,680,65],
 wc:[710,808,300,150],screen:[620,256,396,260],
 in:[620,684,116,100],out:[740,684,148,100],air:[892,684,130,100],
 ...Object.fromEntries([1,2,3,4].map(i=>[i,[620+(i-1)*100,540,96,128]]))
}
function sheet(brand,stripe){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const ctx=canvas.getContext('2d')
 function text(str,x,y,size,color='#ffffff',font='900',align='center'){
   ctx.font=font+' '+size+'px Arial, sans-serif'
   ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle'
   ctx.fillText(str,x,y)
 }
 function oval(x,y,a,b,angle,color,outline=false){
   ctx.beginPath();ctx.ellipse(x,y,a,b,angle,0,2*Math.PI)
   if(outline){ctx.strokeStyle=color;ctx.lineWidth=13;ctx.stroke()}
   else{ctx.fillStyle=color;ctx.fill()}
 }
 if(brand==='Rush'){
   for(let i=0;i<3;i++){
     const x=22+i*60
     ctx.fillStyle=i===2?'white':stripe
     ctx.beginPath();ctx.moveTo(x,201);ctx.lineTo(x+76,43)
     ctx.lineTo(x+124,43);ctx.lineTo(x+48,201);ctx.fill()
   }
   text('RUSH',620,139,240,'white','italic 900')
 }else if(brand==='Orbit'){
   oval(145,124,80,80,0,'white')
   oval(145,124,136,36,-.52,stripe,true)
   oval(237,48,19,19,0,'white')
   text('ORBIT',638,137,216)
 }else{
   oval(85,141,82,41,.72,stripe)
   oval(183,106,97,48,-.91,'white')
   text('GROVE',640,137,188)
 }
 ctx.fillStyle='#132331';ctx.fillRect(...regions.prices)
 for(const [i,[grade,price]] of [['REG','92.9'],['PLUS','97.9'],['DIESEL','89.9']].entries()){
   const y=346+i*180
   ctx.fillStyle='#283745';ctx.fillRect(14,y-77,572,154)
   text(grade,29,y,53,'white','bold','left')
   text(price,567,y+6,126,i===2?'#a2ffba':'#ffdc79','bold','right')
 }
 text('M A R K E T',352,892,111)
 text('PAY  •  SNACKS',340,995,64)
 text('WC',860,893,127)
 text('IN',678,738,74)
 text('OUT',814,738,60)
 text('AIR',957,738,68)
 ctx.fillStyle='#0e202c';ctx.fillRect(...regions.screen)
 text('00.00',817,337,95,'#a0f7d1','bold')
 text('LITRES',817,452,46)
 for(let i=1;i<=4;i++)text(i,668+(i-1)*100,610,116)
 const tex=new CanvasTexture(canvas)
 tex.colorSpace=SRGBColorSpace;tex.anisotropy=8
 return tex
}
export function signage(p,{mats,mesh}){
 const {brand}=p.station
 if(!sheets.has(brand))sheets.set(brand,sheet(brand,p.palette.stripe))
 mats.sign=new MeshBasicMaterial({map:sheets.get(brand),alphaTest:.4})
 mats.sign.name='sign'
 return (id,x,y,z,w,h,angle=0)=>{
   const [u,v,a,b]=regions[id],geo=new PlaneGeometry(w,h)
   const uv=geo.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,(u+a*uv.getX(i))/1024,1-(v+b*(1-uv.getY(i)))/1024)
   const m=mesh('Sign '+id,geo,'sign')
   m.position.set(x,y,z);m.rotation.y=angle
   m.castShadow=false;m.userData.landscape=true
   return m
 }
}
