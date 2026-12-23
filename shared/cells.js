// @ts-check
import {sceneUnits} from './units.js'
/** @typedef {{x:number,z:number,right:number,end:number}} Bounds Scene units */
/** @template T */
export class Cells {
 /** @param {number} metres cell edge */
 constructor(metres=64){
   if(!Number.isFinite(metres)||metres<=0)throw RangeError('Invalid cell size')
   this.edge=sceneUnits(metres)
   /** @type {Map<string,T[]>} */
   this.cells=new Map()
   /** @type {Map<T,number>} */
   this.order=new Map()
   this.sequence=0
   /** @type {T[]} */
   this.large=[]
 }
 /** @param {Bounds} b */
 keys(b){
   const [x,z,r,e]=[b.x,b.z,b.right,b.end].map(v=>Math.floor(v/this.edge))
   if(![x,z,r,e].every(Number.isSafeInteger)||(r-x+1)*(e-z+1)>4096)return null
   const keys=[]
   for(let i=x;i<=r;i++)for(let j=z;j<=e;j++)keys.push(i+','+j)
   return keys
 }
 /** @param {T} item @param {Bounds} bounds */
 add(item,bounds){
   this.order.set(item,this.sequence++)
   const keys=this.keys(bounds)
   if(!keys){this.large.push(item);return}
   for(const key of keys){
     const list=this.cells.get(key)||[]
     list.push(item);this.cells.set(key,list)
   }
 }
 /** @param {T} item @param {Bounds} bounds */
 remove(item,bounds){
   const keys=this.keys(bounds)
   for(const key of keys??['']){
     const list=keys?this.cells.get(key):this.large
     if(!list)continue
     const i=list.indexOf(item)
     if(i!==-1)list.splice(i,1)
     if(!list.length)this.cells.delete(key)
   }
   this.order.delete(item)
 }
 /** @param {Bounds} bounds */
 query(bounds){
   const keys=this.keys(bounds)
   if(!keys)return [...this.order.keys()]
   const found=new Set(this.large)
   for(const key of keys)for(const item of this.cells.get(key)||[])found.add(item)
   return [...found].sort((a,b)=>Number(this.order.get(a))-Number(this.order.get(b)))
 }
}
