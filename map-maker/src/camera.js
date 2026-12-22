import {rad,rotate,add,sub,dist} from './math.js'
import {metres,sceneUnits} from '../../shared/units.js'
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export class Camera{
 center=[0,0];scale=4;yaw=0;tilt=0
 resize(w,h){this.width=w;this.height=h;this.focal=Math.max(w,h)*1.32}
 project(point){
   const [x,z]=rotate(sub(point,this.center),this.yaw),a=rad(this.tilt)
   const factor=this.scale/Math.max(.025,1-z*this.scale*Math.sin(a)/this.focal)
   return [this.width/2+x*factor,this.height/2+z*Math.cos(a)*factor]
 }
 ground([u,v]){
   const x=u-this.width/2,y=v-this.height/2,a=rad(this.tilt)
   const k=Math.cos(a)+y*Math.sin(a)/this.focal
   return add(this.center,rotate([x*Math.cos(a)/(this.scale*k),y/(this.scale*k)],-this.yaw))
 }
 pin(anchor,cursor){this.center=add(this.center,sub(anchor,this.ground(cursor)))}
 zoom(cursor,factor){
   const anchor=this.ground(cursor)
   this.scale=clamp(this.scale*factor,.09,140);this.pin(anchor,cursor)
 }
 orbit(yaw,tilt){this.yaw=(yaw%360+360)%360;this.tilt=clamp(tilt,0,60)}
 fit(points,left=0){
   this.orbit(0,0)
   if(!points.length){this.scale=4;this.center=[0,0];return}
   const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
   const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...zs),d=Math.max(...zs)
   this.scale=clamp(Math.min((this.width-left-105)/(b-a||1),(this.height-210)/(d-c||1)),.09,140)
   this.center=[(a+b)/2-left/2/this.scale,(c+d)/2]
 }
 ruler(point,px=110){
   const size=dist(this.ground(point),this.ground([point[0]+px,point[1]]))
   const length=metres(size),order=10**Math.floor(Math.log10(length)),meters=sceneUnits(order*([5,2,1].find(n=>order*n<=length)||1))
   return {meters,pixels:meters*px/size}
 }
 grid(ctx){
   const {width:w,height:h}=this
   const bounds=[[0,0],[w,0],[w,h],[0,h]].map(p=>this.ground(p))
   const step=this.ruler([w/2,h/2],43).meters
   const ranges=[0,1].map(i=>[Math.floor(Math.min(...bounds.map(p=>p[i]))/step),Math.ceil(Math.max(...bounds.map(p=>p[i]))/step)])
   for(const major of [false,true]){
     ctx.beginPath()
     for(let i=0;i<2;i++)for(let j=ranges[i][0];j<=ranges[i][1];j++){
       if((j%5===0)!==major)continue
       const ends=ranges[1-i].map(k=>this.project(i?[k*step,j*step]:[j*step,k*step]))
       ctx.moveTo(...ends[0]);ctx.lineTo(...ends[1])
     }
     ctx.lineWidth=major?1.05:.75
     ctx.strokeStyle=major?'#c8eaff42':'#c8eaff22';ctx.stroke()
   }
 }
}
