import * as T from 'three'
import {unzlibSync} from 'three/addons/libs/fflate.module.js'
import {tiles} from './suburban-tiles.js'
import {shingle} from './finishes.js'
import {localCavities} from './surfaces.js'

// Values are tile spans in scene units, albedo midpoint and contrast,
// bump amplitude and roughness multiplier. The house palette supplies hue.
const options={
 roof:[2.75,13*shingle,218,25,.006,1],
 brick:[1.7,1.44,219,20,.0075,1],
 stone:[2.8,2.02,221,17,.005,1],
 metal:[1.4,1.4,241,7,.00035,.56],
 gold:[.7,.7,248,5,.00015,.42],
 panel:[2,2,239,6,.00032,.69],
 glass:[1,1,183,19,0,.11],
 frost:[1,1,230,6,0,.66],
 plaster:[3,3,233,5,.00055,.97],
 drive:[4.1,4.1,224,12,.0016,1],
 floor:[3.3,3.3,223,9,.0013,.93],
 plot:[3,3,201,10,.002,1],
 path:[3.6,3.6,232,17,.005,1],
 membrane:[2.2,2.2,223,10,.001,1],
 fabric:[1.35,1.35,232,11,.001,1],
 soil:[1.6,1.6,206,20,.003,1]
}
const cache=new Map()
function maps(kind,id){
 const key=kind+'/'+id
 if(cache.has(key))return cache.get(key)
 const [size,encoded]=tiles[id]
 const raw=unzlibSync(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)))
 const [width,height,mid,contrast,bumpScale,roughness]=options[kind]
 const count=size*size
 const color=new Uint8ClampedArray(count*4),relief=new Uint8ClampedArray(count*4)
 for(let i=0;i<count;i++){
   const a=raw[i],b=raw[i+count],grain=((a>>3)-16)/4,level=((b>>3)-16)/4
   const u=i%size/size,v=Math.floor(i/size)/size
   let tone=mid+contrast*grain,red=1,green=1,blue=1
   let cavity=(b&7)*10
   if(kind==='brick'){
     // Keep the clay warm and let pale mortar show through the tint.
     const clay=Math.max(0,Math.min(1,.82+level*.28))
     red=1+.04*clay;green=1-.29*clay;blue=1-.4*clay;tone-=clay*22
   }else if(kind==='path'){
     cavity+=Math.max(0,-level)*20
   }else if(kind==='stone'){
     cavity+=Math.max(0,-level)*16
   }else if(kind==='glass'){
     const border=Math.min(1,Math.min(u,v,1-u,1-v)*22)
     const curtain=Math.max(0,Math.min(1,(.16-Math.min(u,1-u))*32))
     tone=(tone+34*(v-.5)+curtain*(42+16*Math.sin(u*165)))*(.5+.5*border)
     red=.89;blue=1.13
   }else if(kind==='roof'){
     // Put the narrow contact shadow on the actual modeled lap.
     const t=(v*13)%1
     cavity+=Math.max(0,(t-.8)*5)**2*58
     cavity+=Math.max(0,-level)*21
     tone+=Math.min(0,level)*6
   }
   const j=i*4
   color[j]=tone*red; color[j+1]=tone*green; color[j+2]=tone*blue
   relief[j]=128+level*32; relief[j+1]=191+(a&7)*7; relief[j+2]=255-cavity
   color[j+3]=relief[j+3]=255
 }
 function texture(bytes){
   const map=new T.DataTexture(new Uint8Array(bytes.buffer),size,size)
   map.name=id
   map.wrapS=map.wrapT=kind==='glass'||kind==='frost'?T.ClampToEdgeWrapping:T.RepeatWrapping
   map.repeat.set(1/width,1/height)
   map.magFilter=T.LinearFilter
   map.minFilter=T.LinearMipmapLinearFilter
   map.generateMipmaps=true
   map.anisotropy=4
   map.needsUpdate=true
   return map
 }
 const map=texture(color),packed=texture(relief)
 map.colorSpace=T.SRGBColorSpace
 const result={map,bumpMap:bumpScale?packed:null,bumpScale,roughnessMap:packed,roughness}
 if(kind==='glass')Object.assign(result,{emissiveMap:map,envMapIntensity:1.65})
 // Flat profile faces wind downwards. Let the soffit cast the roof shadow
 // from above so the top surface doesn't shadow itself at shallow angles.
 if(kind==='membrane')result.shadowSide=T.FrontSide
 cache.set(key,result)
 return result
}

// Stable per-house selection independent of plan generation and part order.
export function suburbanFinishes(seed){
 function pick(salt,...ids){
   let n=(seed^salt)>>>0
   n=Math.imul(n^(n>>>16),0x7feb352d)
   n=Math.imul(n^(n>>>15),0x846ca68b)
   return ids[((n^(n>>>16))>>>0)%ids.length]
 }
 const roof=pick(102,'RoofingTiles013A','RoofingTiles015A')
 const masonry=pick(104,'Bricks060','Bricks066')
 const concrete=pick(105,'Concrete020','Concrete044C','Concrete044D')
 const finish={
   // Siding, timber and painted wood use Gable's original surface() recipes.
   roof:['roof',roof],membrane:['membrane','Rubber004'],panel:['panel','Metal055A'],
   zinc:['metal','Metal055A'],iron:['metal',pick(106,'Metal055A','Metal055B')],gold:['gold','Metal055A'],
   glass:['glass','Facade001'],frost:['frost','Facade001'],clearGlass:['glass','Facade001'],
   plaster:['plaster','PaintedPlaster006'],stucco:['plaster','PaintedPlaster006'],
   brick:['brick',masonry],stone:['stone','Bricks066'],
   plot:['plot','Gravel041'],drive:['drive',concrete],floor:['floor','Concrete047A'],
   joint:['drive',concrete],line:['panel','Plastic006'],light:['plaster','PaintedPlaster006'],
   path:['path',['Bricks066','Tiles141','Concrete047A','PavingStones138'][seed&3]]
 }
 return key=>finish[key]?maps(...finish[key]):undefined
}

// These meshes share palette controls with painted timber, but need their
// own surface response. Sharing the Color also keeps live recoloring intact.
const cloth=new Set(['Canopy','Valance','Canvas stripe','Valance stripe','Striped awning'])
export function suburbanDetails(root,mats){
 function assign(m,key,kind,id){
   if(!mats[key]){
     const mat=m.material.clone()
     mat.name=key
     mat.color=m.material.color
     Object.assign(mat,maps(kind,id))
     mat.onBeforeCompile=localCavities
     mats[key]=mat
   }
   m.material=mats[key]
 }
 root.traverse(m=>{
   if(!m.isMesh)return
   if(cloth.has(m.name))assign(m,'fabric-'+m.material.name,'fabric','Fabric030')
   if(m.name==='Box liner')assign(m,'soil','soil','Ground108')
   if(m.name==='Stack'||m.name==='Corbel'||m.name==='Flue')
     m.userData.courseOrigin=[0,m.position.y-m.scale.y/2]
 })
}
