// Executed in the review page. Bake deterministic world-space motion to local glTF tracks.
import * as T from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

window.bake=async function(){
 const {limbs,animate,set,pose,spine,neck,lumbar,thorax,loot,head,door,pick,dial}=window;
 pose(0);
 const nodes=[];
 for(const l of limbs){
  const side=l.s===1?'Right':'Left';
  for(const key of ['foot','hand','thumb','upper','lower','thigh','shin','elbow','knee','ankle','wrist','shoulder','socket']){
   l[key].name=side+'_'+key;
  }
  l.fingers.forEach(([base,tip],j)=>{base.name=side+'_digit_'+j;tip.name=base.name+'_tip'});
 }
 [spine,neck,lumbar,thorax,...loot].forEach((o,i)=>o.name=['Spine','Neck','LowerBack','UpperBack','Cash_A','Cash_B'][i]);
 head.children[1].name='Eye_L';head.children[2].name='Eye_R';
 set.traverse(node=>{if(node.name)nodes.push(node)});
 const times=Array.from({length:553},(_,i)=>i/30);
 const fields=nodes.flatMap(node=>['position','quaternion','scale'].map(key=>({node,key,data:[]})));
 for(const t of times){
  animate(t);
  for(const {node,key,data} of fields){
   const a=node[key].toArray();
   if(key==='quaternion'&&data.length&&a.reduce((sum,v,i)=>sum+v*data[data.length-4+i],0)<0){
    for(let i=0;i<4;i++)a[i]*=-1;
   }
   data.push(...a)
  }
 }
 const tracks=[];
 for(const {node,key,data} of fields){
  const size=key==='quaternion'?4:3;
  if(!data.some((v,i)=>Math.abs(v-data[i%size])>1e-7))continue;
  const Track=size===4?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
  tracks.push(new Track(node.name+'.'+key,times,data).optimize());
 }
 animate(0);
 const clip=new T.AnimationClip('Safe_Heist',18.4,tracks);
 const buffer=await new GLTFExporter().parseAsync(set,{binary:true,animations:[clip],trs:true});
 const imported=await new GLTFLoader().parseAsync(buffer,'');
 const anim=imported.animations[0],mixer=new T.AnimationMixer(imported.scene);
 mixer.clipAction(anim).setLoop(T.LoopOnce,1).play().clampWhenFinished=true;
 if(anim.tracks.length!==tracks.length)throw new Error('Missing tracks');
 let error=0;
 for(const n of [0,17,53,77,104,157,231,259,278,320,374,410,457,505,551]){
  mixer.setTime(n/30); animate(n/30);
  for(const o of [...limbs.flatMap(l=>[l.hand,l.knee,l.elbow,l.foot]),head,door,pick,dial,...loot]){
   const b=imported.scene.getObjectByName(o.name);
   error=Math.max(error,b.position.distanceTo(o.position),b.scale.distanceTo(o.scale),1-Math.abs(b.quaternion.dot(o.quaternion)));
  }
 }
 if(error>.0001||!Number.isFinite(error))throw new Error('Export mismatch '+error);
 console.log('Round trip OK. Tracks '+tracks.length+' duration '+anim.duration+' max delta '+error);
 const reader=new FileReader();
 return new Promise((resolve,reject)=>{
  reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;
  reader.readAsDataURL(new Blob([buffer]));
 });
};
