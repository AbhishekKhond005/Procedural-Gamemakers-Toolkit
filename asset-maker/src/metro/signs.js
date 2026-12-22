import * as T from '../../../gable/node_modules/three/build/three.module.js'

// Small bitmap lettering works identically in headless generation, browsers
// without Japanese fonts and exported GLBs. Each row is five bits wide.
const glyphs={
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],
 D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
 G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],
 J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
 M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],
 P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],
 S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
 V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],
 Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],
 3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],
 6:[14,16,16,30,17,17,14],7:[31,1,1,2,4,4,4],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14]
}
export const stops=['Nakayama','Kawaguchi','Yamaguchi','Nakagawa']
const names=['中山','川口','山口','中川']
export function signs(r){
 const width=512,height=256,bytes=new Uint8Array(width*height*4),areas={}
 const ink=0x122435,white=0xfffcee,accent=parseInt(r.color.slice(1),16),amber=0xffb23c
 const stop=stops.indexOf(r.stop),number=String(10+stop),name=r.stop.toUpperCase()
 function rect(x,y,w,h,c){
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
   const p=(i+(height-j-1)*width)*4
   bytes[p]=c>>16;bytes[p+1]=c>>8;bytes[p+2]=c;bytes[p+3]=255
  }
 }
 function tile(id,x,y,w,h,c){
  areas[id]=[(x+1)/width,(height-y-h+1)/height,(w-2)/width,(h-2)/height]
  rect(x,y,w,h,c)
 }
 function text(str,x,y,s,c){
  x-=Math.floor((6*str.length-1)*s/2)
  for(const k of str){
   glyphs[k]?.forEach((row,j)=>{
    for(let i=0;i<5;i++)if(row&(16>>i))rect(x+i*s,y+j*s,s,s,c)
   })
   x+=s*6
  }
 }
 function kanji(x,y,s,c){
  for(const k of names[stop]){
   const line=(u,v,w,h)=>rect(x+u*s,y+v*s,w*s,h*s,c)
   if(k==='川'){
    line(2,0,2,11);line(1,10,2,3);line(0,13,2,2);line(7,1,2,12);line(13,0,2,15)
   }else if(k==='山'){
    line(0,4,2,11);line(7,0,2,14);line(14,4,2,11);line(0,12,16,2)
   }else{
    const t=k==='中'?3:1,b=k==='中'?9:12
    line(0,t,16,2);line(0,t,2,b-t+3);line(14,t,2,b-t+3);line(0,b,16,2)
    if(k==='中')line(7,0,2,16)
   }
   x+=22*s
  }
 }
 tile('board',0,0,256,96,white)
 kanji(90,6,2,ink);text(name,128,43,2,ink)
 rect(0,63,256,27,accent);rect(8,8,39,39,accent);rect(11,11,33,33,ink)
 text(number,27,17,3,white)
 rect(16,75,220,3,white)
 for(let j=0;j<9;j++)rect(229+j,68+j,3,18-2*j,white)
 tile('led',260,0,250,66,0x07151b)
 rect(266,6,72,54,0x1b6e81);text('LOCAL',302,26,2,white)
 kanji(365,6,2,amber);text(name,423,44,2,amber)
 tile('serial',262,70,112,25,ink)
 text(String(1000+r.seed%9000),318,72,3,white)
 tile('route',380,70,126,25,ink)
 text('M'+number,443,72,3,amber)
 tile('drinks',0,100,132,149,0xd4eff3)
 for(let j=0;j<4;j++){
  for(let i=0;i<8;i++){
   const x=6+i*15,y=106+j*35,c=[0x116ca7,0xf54630,0xffba27,0x298063,0x383e56,0xffffff][(i+j*4+r.seed)%6]
   rect(x+3,y,5,4,ink);rect(x,y+4,11,17,c);rect(x+1,y+8,9,4,white)
   rect(x,y+22,11,3,0x6087a8);rect(x+2,y+27,7,3,ink)
  }
 }
 tile('schedule',138,100,132,149,white)
 rect(138,100,132,20,ink);text('TIMETABLE',204,104,2,white)
 for(let j=0;j<15;j++){
  rect(144,126+j*8,13,6,j%2?accent:ink)
  for(let i=0;i<10;i++)rect(161+10*i,126+j*8,6,4,(i+j)%4?ink:0xd34323)
 }
 tile('ad',276,100,112,149,0x559ecc)
 rect(276,188,112,61,0x164669)
 for(let j=0;j<52;j++){
  const w=Math.round(Math.sqrt(26**2-(j-26)**2))
  rect(353-w,116+j,w*2,1,0xf67557)
 }
 for(let j=0;j<55;j++)rect(316-Math.floor(j*.72),133+j,15+j*2,1,j<14?white:0x253c57)
 text('EXPLORE',332,204,2,white);text('JAPAN',332,224,2,white)
 tile('grille',396,100,112,75,0x4a555c)
 for(let i=0;i<11;i++)rect(400,104+i*6,104,4,0x19232a)
 tile('caution',396,179,112,31,0xffc13b)
 for(let i=0;i<11;i++)rect(396+i*10,180,5,5,ink)
 text('STAND CLEAR',452,191,1,ink)
 tile('access',396,214,38,38,0x126899)
 for(let j=0;j<32;j++)for(let i=0;i<32;i++){
  const ring=Math.hypot(i-12,j-21)
  if((ring>7&&ring<11&&(i<11||j>20))||Math.hypot(i-12,j-4)<4)rect(399+i,217+j,1,1,white)
 }
 rect(410,225,4,12,white);rect(411,228,10,3,white)
 rect(412,234,11,4,white)
 for(let i=0;i<10;i++)rect(420+(i>>1),234+i,4,1,white)
 tile('local',438,214,70,38,white)
 rect(442,218,62,30,accent)
 text('LOCAL',473,226,2,white)
 const texture=new T.DataTexture(bytes,width,height)
 texture.colorSpace=T.SRGBColorSpace
 texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter
 texture.generateMipmaps=texture.needsUpdate=true
 texture.anisotropy=4
 return {texture,areas}
}
