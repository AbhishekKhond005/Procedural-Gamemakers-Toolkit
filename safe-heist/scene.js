import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const $=id=>document.getElementById(id), V=(...p)=>new T.Vector3(...p), Y=V(0,1,0), X=V(1,0,0);
const {sin,cos,PI,max,min,sqrt}=Math, rad=PI/180, clamp=x=>max(0,min(1,x)), mix=(a,b,x)=>a+(b-a)*x;
function ease(a,b,t){let x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
function pulse(t,a,b,c,d){return ease(a,b,t)*(1-ease(c,d,t))}
// Shape-preserving cubic interpolation. Extrema are holds, through poses keep their velocity.
function curve(t,keys){
  let i=0; while(i<keys.length-1&&keys[i+1][0]<=t)i++;
  const p=keys[i],q=keys[i+1]; if(!q||t<=p[0])return p.slice(1);
  const span=q[0]-p[0],u=(t-p[0])/span;
  function tangent(j,k){
    if(!j||j===keys.length-1)return 0;
    const a=keys[j-1],b=keys[j],c=keys[j+1],l=(b[k]-a[k])/(b[0]-a[0]),r=(c[k]-b[k])/(c[0]-b[0]);
    return l*r>0?2*l*r/(l+r):0;
  }
  return p.slice(1).map((v,k)=>mix(v,q[k+1],u*u*(3-2*u))+span*u*(1-u)*((1-u)*tangent(i,k+1)-u*tangent(i+1,k+1)));
}
const value=(t,a)=>curve(t,a)[0], point=(t,a)=>V(...curve(t,a));
const scene=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.02,60);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
$('stage').append(renderer.domElement);
const orbit=new OrbitControls(cam,renderer.domElement);
orbit.maxPolarAngle=1.53;orbit.minDistance=.6;orbit.maxDistance=28;orbit.enablePan=false;
const group=(parent,name,x=0,y=0,z=0)=>{
 const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g
};
const set=group(scene,'SafeHeist'),hero=group(set,'Thief');
const mat=(color,roughness=.6,metalness=.03,extras={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extras});
const ink=mat(0x1c2735),soft=mat(0x354353),black=mat(0x101923),orange=mat(0xff762e,.36,.18),cream=mat(0xfff8dc),steel=mat(0x9daeb4,.32,.52),brass=mat(0xf7b95d,.33,.48),blue=mat(0x395766,.38,.23),navy=mat(0x233a49,.48,.12),rim=mat(0x547582,.41,.29),wood=mat(0x915338),wood2=mat(0xb67a52),paper=mat(0xc1d8ae),green=mat(0x438571),gold=mat(0xfdb139,.31,.47);
const ballGeo=new T.SphereGeometry(1,28,20),cube=new T.BoxGeometry(),cylGeo=new T.CylinderGeometry(1,1,1,40);
function mesh(g,m,p,x=0,y=0,z=0){
 const o=new T.Mesh(g,m);if(p!==scene)m.fog=false;o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;
}
function box(p,m,x,y,z,w,h,d,r=0){
 const o=mesh(r?new RoundedBoxGeometry(w,h,d,2,r):cube,m,p,x,y,z);
 if(!r)o.scale.set(w,h,d);return o
}
function orb(p,m,x,y,z,w,h=w,d=w){
 const o=mesh(ballGeo,m,p,x,y,z);o.scale.set(w,h,d);return o
}
function cylinder(p,m,x,y,z,r,h,axis='y'){
 const o=mesh(cylGeo,m,p,x,y,z);o.scale.set(r,h,r);
 if(axis==='x')o.rotation.z=PI/2;if(axis==='z')o.rotation.x=PI/2;return o
}
function pipe(p,m,r,...a){
 return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(a.map(v=>V(...v))),24,r,8),m,p)
}
function beam(p,m,r1,r2){
 return mesh(new T.CylinderGeometry(r2,r1,1,24),m,p)
}
function span(o,a,b){
 const dir=b.clone().sub(a);o.position.copy(a).lerp(b,.5);o.scale.y=dir.length();
 o.quaternion.setFromUnitVectors(Y,dir.normalize())
}
scene.background=new T.Color(0xe3e8e9);scene.fog=new T.FogExp2(0xe1e7e9,.071);
scene.add(new T.HemisphereLight(0xfffaff,0xb4c5de,1.62));
const key=new T.DirectionalLight(0xffedd3,2.48);key.position.set(-2.5,5,3.5);key.castShadow=true;
key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-1.85,right:1.85,top:2.0,bottom:-1.65,near:1,far:11});
key.shadow.bias=-.00022;key.shadow.normalBias=.002;scene.add(key);
const back=new T.DirectionalLight(0xe1f5ff,2.1);back.position.set(2,3,-4);scene.add(back);
const floor=mesh(new T.PlaneGeometry(100,100),mat(0xb5c0c5,.96),scene,0,-.002);floor.rotation.x=-PI/2;floor.castShadow=false;
const grid=new T.GridHelper(14,56,0x798b99,0x798b99);grid.material.transparent=true;grid.material.opacity=.14;grid.position.y=-.001;scene.add(grid);
const sheet=document.createElement('canvas');sheet.width=sheet.height=128;
const ctx=sheet.getContext('2d'),fade=ctx.createRadialGradient(64,64,0,64,64,64);
fade.addColorStop(0,'#192132ff');fade.addColorStop(.52,'#19213266');fade.addColorStop(1,'#19213200');ctx.fillStyle=fade;ctx.fillRect(0,0,128,128);
const tex=new T.CanvasTexture(sheet);
function shadow(x,z,w,h,opacity){
 const m=new T.MeshBasicMaterial({map:tex,transparent:true,opacity,depthWrite:false});
 const o=mesh(new T.PlaneGeometry(w,h),m,scene,x,.0002,z);o.rotation.x=-PI/2;o.castShadow=false;return o
}
shadow(.71,0,1.46,1.65,.39);shadow(.68,0,.98,1.15,.58);shadow(-.25,0,1.5,1.4,.16);
const vault=group(set,'Vault');
box(vault,black,.73,.035,0,.485,.07,.68,.02);
box(vault,wood,.73,.245,0,.536,.405,.734,.022);
for(let i=-10;i<=10;i++)box(vault,wood2,.46,.247,i*.033,.022,.365,.025,.006);
for(let i=-7;i<=7;i++)box(vault,wood2,.73+i*.033,.247,.368,.025,.365,.019,.005);
box(vault,wood2,.73,.459,0,.574,.06,.76,.013);
box(vault,ink,.746,.501,0,.5,.028,.657,.012);
const center=.81;
box(vault,navy,.978,center,0,.04,.594,.692,.019);
for(let s of [-1,1]){
 box(vault,blue,.734,center,s*.319,.5,.6,.062,.019);
 box(vault,blue,.734,center+s*.268,0,.50,.064,.63,.011);
 box(vault,rim,.484,center,s*.293,.022,.498,.022,.006);
 box(vault,rim,.484,center+s*.24,0,.022,.017,.573,.004);
 for(let h of [-1,1]) cylinder(vault,steel,.483,center+.197*h,s*.319,.009,.006,'x');
}
box(vault,black,.751,.728,0,.403,.03,.58,.005);
box(vault,brass,.548,.731,0,.01,.018,.575,.003);
for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(vault,gold,.695,.609+.054*j,-.174+i*.166,.213,.052,.135,.012);
for(let i=0;i<3;i++)box(vault,gold,.75,.77+.055*i,-.175,.24,.052,.15,.01);
const glow=mat(0xffda88,.5,0,{emissive:0xffb35b,emissiveIntensity:2});
box(vault,glow,.598,1.038,0,.06,.008,.51,.004);
const lamp=new T.PointLight(0xffca78,.23,.72,2);lamp.position.set(.625,.947,0);scene.add(lamp);
const door=group(vault,'Door',.435,center,-.296);
box(door,blue,0,0,.296,.082,.494,.594,.02);
box(door,navy,-.042,0,.296,.014,.437,.54,.012);
box(door,rim,-.051,0,.296,.009,.41,.516,.007);
box(door,blue,-.056,0,.296,.009,.395,.50,.006);
box(door,ink,.055,0,.296,.056,.426,.524,.017);
box(door,soft,.085,0,.296,.014,.387,.48,.008);
for(let s of [-1,1]){
 cylinder(door,navy,0,s*.163,0,.034,.135);
 cylinder(door,brass,0,s*.163,0,.035,.017);
 for(let z of [.085,.509])cylinder(door,steel,-.063,s*.168,z,.009,.008,'x');
 for(let z of [.12,.46])cylinder(door,steel,.095,s*.155,z,.014,.01,'x');
 cylinder(door,steel,.052,s*.118,.568,.03,.052,'z');
 cylinder(door,brass,-.088,s*.082,.497,.023,.064,'x');
}
cylinder(door,brass,-.12,0,.497,.018,.196);
const dial=group(door,'Dial',-.065,.014,.267);
cylinder(dial,navy,0,0,0,.119,.02,'x');cylinder(dial,brass,-.012,0,0,.105,.02,'x');
cylinder(dial,black,-.025,0,0,.095,.012,'x');
for(let i=0;i<40;i++){
 const a=i*PI/20;box(dial,i%5?steel:cream,-.032,.082*cos(a),.082*sin(a),.003,i%5?.009:.018,.004).rotation.x=a
}
cylinder(dial,steel,-.04,0,0,.061,.042,'x');
cylinder(dial,navy,-.064,0,0,.053,.013,'x');
cylinder(dial,brass,-.075,0,0,.027,.013,'x');
box(dial,black,-.083,0,0,.005,.031,.009,.002);
const led=mat(0xff6139,.4,0,{emissive:0xff3300});
cylinder(door,led,-.066,.15,.267,.012,.01,'x');
function bundle(){
 const g=group(set,'Banknotes');
 box(g,paper,0,0,0,.177,.047,.104,.005);
 for(let s of [-1,1]){
  box(g,green,0,s*.023,0,.178,.003,.104);
  box(g,paper,0,s*.025,0,.158,.002,.087);
  box(g,green,0,s*.026,0,.151,.001,.081);
  cylinder(g,paper,.049,s*.027,0,.016,.001);
 }
 box(g,cream,0,0,0,.041,.056,.106,.002);box(g,orange,0,0,0,.012,.057,.107);
 return g;
}
const loot=[bundle(),bundle()];
const bag=group(set,'Holdall',-.016,0,.548);
shadow(-.016,.55,.92,.55,.58);
box(bag,black,0,.044,0,.484,.078,.265,.037);
for(let s of [-1,1]){
 box(bag,ink,0,.119,.118*s,.478,.19,.052,.025);
 box(bag,soft,.222*s,.117,0,.059,.19,.263,.028);
 box(bag,orange,0,.205,.095*s,.412,.012,.009,.004);
 for(let i of [-1,1])box(bag,black,i*.131,.116,.144*s,.036,.185,.012,.006);
 pipe(bag,black,.013,[-.13,.176,.143*s],[-.1,.25,.165*s],[0,.266,.179*s],[.1,.25,.165*s],[.13,.176,.143*s]);
}
box(bag,orange,0,.124,.147,.083,.032,.004,.002);
box(bag,black,0,.124,.15,.056,.008,.002);
const hip=group(hero,'Pelvis'),rib=group(hero,'Chest'),head=group(hero,'Head');
orb(hip,ink,0,0,0,.087,.073,.145);
orb(rib,ink,0,-.065,0,.087,.132,.149);
orb(rib,ink,0,-.006,0,.075,.063,.18);
const lumbar=beam(hero,ink,.057,.051),thorax=beam(hero,ink,.051,.08),neck=beam(hero,ink,.039,.047);
const joint=(p,x,y,z,r)=>orb(p,orange,x,y,z,r);
const spine=joint(hero,0,0,0,.057);
orb(head,black,.008,.099,0,.116,.136,.114);
for(let s of [-1,1]){
 const eye=orb(head,cream,.11,.096,.056*s,.012,.026,.015);
 eye.rotation.y=-s*.42;
}
orb(head,soft,-.013,.181,0,.123,.095,.121);
cylinder(head,ink,-.006,.161,0,.134,.054);
cylinder(head,soft,-.006,.138,0,.135,.012);
box(head,orange,.018,.16,.128,.036,.039,.006,.002);
const limbs=[-1,1].map(s=>{
 const foot=group(hero,'Shoe'),hand=group(hero,'Glove'),fingers=[];
 orb(foot,ink,.048,-.023,0,.139,.054,.059);
 box(foot,black,.048,-.069,0,.254,.03,.116,.014);
 box(foot,soft,.048,-.055,0,.256,.014,.117,.007);
 box(foot,orange,-.059,-.029,0,.044,.021,.117,.006);
 orb(hand,ink,0,0,0,.063,.027,.042);
 orb(hand,soft,-.026,.004,0,.037,.026,.042);
 for(let j=0;j<4;j++){
  const digit=group(hand,'Finger',.036,0,(j-1.5)*.019*s);
  const d=[.037,.04,.037,.03][j];
  box(digit,ink,d/2,0,0,d+.014,.02,.019,.008);
  const tip=group(digit,'Tip',d,0,0);
  box(tip,black,.015,0,0,.044,.019,.018,.008); fingers.push([digit,tip]);
 }
 const thumb=group(hand,'Thumb',-.005,0,-s*.03);
 orb(thumb,black,.03,0,0,.045,.018,.017);
 return {s,foot,hand,thumb,fingers,shade:shadow(0,0,.5,.235,.51),kshade:shadow(0,0,.29,.26,.45),
   upper:beam(hero,ink,.046,.032),lower:beam(hero,ink,.04,.028),thigh:beam(hero,ink,.059,.044),shin:beam(hero,ink,.049,.031),
   elbow:joint(hero,0,0,0,.044),knee:joint(hero,0,0,0,.056),ankle:joint(hero,0,0,0,.038),
   wrist:joint(hero,0,0,0,.034),shoulder:joint(hero,0,0,0,.055),socket:joint(hero,0,0,0,.06)};
});
const pick=group(set,'Pick');
cylinder(pick,steel,-.081,0,0,.006,.162,'x');
cylinder(pick,orange,-.187,0,0,.014,.09,'x');
cylinder(pick,ink,-.233,0,0,.016,.018,'x');
// Analytic two-link inverse kinematics, with separate knee and elbow bend planes.
function solve(start,end,pole,a,b){
 const axis=end.clone().sub(start),len=axis.length();axis.normalize();
 const u=min(a+b-.0001,max(Math.abs(a-b)+.0001,len)),along=(a*a-b*b+u*u)/(2*u);
 pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 return start.clone().addScaledVector(axis,along).addScaledVector(pole,sqrt(max(0,a*a-along*along)));
}
function leg(l,t,root){
 const near=l.s>0;
 let x,y,z,tilt;
 if(near){
  [x,y,z,tilt]=curve(t,[[0,-.236,0,.136,0],[.48,-.236,0,.136,0],[.73,-.056,.07,.168,7],[1,.155,0,.21,0],[16.58,.155,0,.21,0],[16.95,-.048,.066,.167,-9],[17.39,-.236,0,.136,0]]);
 }else{
  [x,y,z,tilt]=curve(t,[[0,-.413,0,-.136,0],[1.07,-.413,0,-.136,0],[1.39,-.55,.041,-.169,-25],[1.75,-.792,0,-.189,-51],[2.38,-.792,0,-.189,-68],[15.42,-.792,0,-.189,-68],[16.02,-.792,0,-.189,-44],[16.34,-.512,.041,-.156,-18],[16.66,-.413,0,-.136,0]]);
 }
 const angle=tilt*rad;
 // Roll about the toe when the rear heel lifts.
 const toe=near?0:.169;
 const ankle=V(x+toe*(1-cos(angle))-.084*sin(angle),y+.084*cos(angle)-toe*sin(angle)+max(0,.08*sin(angle)),z);
 if(!near)ankle.lerp(V(-.19-sqrt(.446**2-(ankle.y-.056)**2),ankle.y,-.189),pulse(t,1.75,2.15,15.32,15.73));
 const foot=l.foot;foot.position.copy(ankle);foot.rotation.z=angle;
 const pole=V(1,.15,near?.2:-.1);
 if(!near)pole.lerp(V(-.19,.056,-.189).sub(root),pulse(t,1.48,2.12,15.36,16.04));
 const knee=solve(root,ankle,pole,.444,.446);
 l.socket.position.copy(root);l.ankle.position.copy(ankle);l.knee.position.copy(knee);
 span(l.thigh,root,knee);span(l.shin,knee,ankle);
 l.shade.position.set(ankle.x+.057+.11*clamp(-angle)-.15*clamp(-angle)**2,.001,z);l.shade.material.opacity=.59-y*5;l.shade.scale.x=1-.46*clamp(-angle);
 l.kshade.position.set(knee.x,.001,knee.z);l.kshade.material.opacity=.55*clamp(1-(knee.y-.05)*6);
}
function arm(l,shoulder,palm,pitch,yaw,roll,curl){
 const h=l.hand,s=l.s;
 h.position.copy(palm);h.rotation.set(roll*rad,-yaw*rad,pitch*rad,'YZX');
 const wrist=V(-.057,0,0).applyQuaternion(h.quaternion).add(palm);
 const elbow=solve(shoulder,wrist,V(-1,-.28-.72*ease(-.12,.17,wrist.x-shoulder.x),s*.79),.323,.29);
 l.shoulder.position.copy(shoulder);l.elbow.position.copy(elbow);l.wrist.position.copy(wrist);
 span(l.upper,shoulder,elbow);span(l.lower,elbow,wrist);
 l.fingers.forEach(([base,tip],i)=>{base.rotation.z=-.1-curl*(.92+i*.09);tip.rotation.z=-.19-curl*1.1});
 l.thumb.rotation.set(0,s*(.67-.8*curl),-.31-curl*.53);
}
// Each beat drives the pelvis first, spine and head follow with different timing.
const poses=[
 // time, pelvis x/y/z, forward lean, twist, gaze pitch, gaze yaw
 [0,-.319,.955,0,5,0,-15,0],[.35,-.366,.928,-.066,9,6,-6,32],
 [.65,-.352,.931,-.083,12,10,-8,48],[1,-.254,.852,.005,18,0,-27,-4],
 [1.6,-.214,.678,.06,29,-7,-29,-9],[2.13,-.3,.482,.011,24,-5,-18,-7],
 [2.39,-.31,.493,0,18,-2,-14,-3],[2.75,-.293,.49,0,22,-6,-19,-6],
 [3.38,-.267,.492,-.017,30,-8,-27,-12],[4.1,-.286,.49,-.023,27,-4,-23,-7],
 [4.86,-.263,.493,-.025,32,-3,-29,-3],[5.25,-.277,.49,-.019,28,-3,-23,-3],
 [5.68,-.305,.497,.005,17,6,-3,74],[6,-.302,.497,.013,18,8,-5,82],
 [6.46,-.263,.49,-.007,31,-6,-26,-9],[7,-.275,.493,-.014,27,-8,-22,-8],
 [7.26,-.288,.491,0,23,-4,-21,1],[7.65,-.299,.49,.003,18,8,-20,13],
 [8.05,-.27,.49,.023,24,14,-20,18],[8.31,-.275,.491,.025,23,16,-19,14],
 [8.92,-.355,.503,0,5,0,-23,-25],[9.42,-.338,.494,-.012,10,-20,-16,-32],
 [9.8,-.289,.49,.008,22,-11,-21,5],
 [15.3,-.31,.492,0,16,2,-18,3],[15.68,-.262,.542,.043,29,-6,-25,-5],
 [16.03,-.193,.709,.068,33,-9,-16,0],[16.63,-.241,.846,.015,16,-3,-5,13],
 [17.08,-.342,.927,-.061,9,4,-3,47],[17.43,-.337,.946,-.019,5,6,-5,60],
 [17.89,-.319,.955,0,3,1,-9,25],[18.4,-.319,.955,0,5,0,-15,0]
];
const grabs=[9.8,12.55];
for(let i=0;i<2;i++){
 const d=grabs[i],k=i?.026:0;
 for(let [a,...v] of [
  [.44,-.25,.496,.024,34,-7,-28,7],[.81,-.245,.5,.037,36,-6,-30,11],
  [1.04,-.24,.5,.041,36,-6,-27,15],[1.46,-.297,.494,.065,23,12,-32,50],
  [1.84,-.32,.49,.089,29,39,-48,63],[2.12,-.313,.493,.089,33,46,-53,66],
  [2.37,-.311,.49,.08,29,33,-44,45],[2.75,-.289,.49,.008,22,-11,-21,5]
 ]){if(i&&a===2.75)continue;v[2]+=k*pulse(a,0,.5,1,1.6);poses.push([d+a,...v])}
}
poses.sort((a,b)=>a[0]-b[0]);
const lock=V(.29,.824,-.029);
function animate(t){
 // A quicker second reach, then a hesitant beat before the release.
 if(t>12.55&&t<15.3)t+=.144*sin((t-12.55)*PI/2.75)**2+.06*sin((t-12.55)*PI*2/2.75);
 const [x,y,z,bend,twist,nod,look]=curve(t,poses);
 const breath=sin(t*3.5-.8)*.004+sin(t*5.03)*.0013;
 const low=pulse(t,1,2.3,15.3,16.7),busy=pulse(t,3,3.4,7.04,7.47);
 const work=pulse(t,2.36,3.1,7.37,8.08);
 const pelvis=V(x-.055*work,y+breath*.27,z),lean=(bend-9*work)*rad+breath,turn=(twist+9*work)*rad;
 const plant=pulse(t,1.82,2.15,15.32,15.72);
 const leftHip=V(0,0,-.105).applyAxisAngle(Y,-turn*.29).add(pelvis);
 pelvis.y=mix(pelvis.y,.056+sqrt(.444**2-(leftHip.x+.19)**2-(leftHip.z+.189)**2),plant);
 hip.position.copy(pelvis);hip.rotation.y=-turn*.29;
 const waist=V(.205*sin(lean*.73),.205*cos(lean*.73),0).applyAxisAngle(Y,-turn*.62).add(pelvis);
 const chest=V(.29*sin(lean*1.19),.29*cos(lean*1.19)+breath,0).applyAxisAngle(Y,-turn).add(waist);
 rib.position.copy(chest);rib.rotation.set(.06*sin(t*2)*low,-turn,-lean*1.14,'YZX');
 spine.position.copy(waist);span(lumbar,pelvis,waist);span(thorax,waist,chest);
 const cranium=V(.033+.072*sin(lean),.098*cos(lean),0).applyAxisAngle(Y,-turn).add(chest);
 head.position.copy(cranium);span(neck,chest,cranium);
 head.rotation.set(.085*sin(2.4*t)*low,-(look+26*pulse(t,13.52,13.82,14.1,14.57))*rad+breath*3,(nod+21*pulse(t,13.52,13.9,14.1,14.52))*rad+breath*2+.013*sin(10*t)*busy,'YZX');
 const blink=[.33,2.1,4.63,5.52,6.14,8.98,11.24,13.68,15.37,17.55].reduce((v,a)=>v+pulse(t,a,a+.065,a+.077,a+.16),0);
 head.children[1].scale.y=head.children[2].scale.y=.026-.024*blink;
 const angle=value(t,[[0,0],[8.18,0],[8.42,-.051],[8.79,-.68],[9.19,-1.627],[9.49,-1.985],[9.72,-1.91],[10.01,-1.933]]);
 door.rotation.y=angle;
 const unlocked=t>7.07;led.color.setHex(unlocked?0x7bffbe:0xff6139);led.emissive.setHex(unlocked?0x24ed86:0xff3300);
 lamp.intensity=.23*ease(8.26,9.21,t);
 const twitch=busy*(.038*sin(t*22)+.022*sin(t*32+.72))*(1-pulse(t,5.25,5.49,6.05,6.31));
 const rake=value(t,[[0,.06],[3.3,.06],[3.59,-.14],[3.92,.05],[4.26,.18],[4.4,-.03],[4.8,.09],[5.15,-.18],[5.46,.02],[6,.02],[6.41,.19],[6.76,-.14],[6.92,.05],[7.11,-.36],[7.5,-.32]])+twitch;
 dial.rotation.x=rake*busy-.49*ease(7,7.15,t);
 const tip=point(t,[[0,-.24,.94,.173],[2.35,-.081,.697,.182],[2.52,-.07,.78,.208],[2.88,.123,.882,.135],[3.16,.263,.829,-.019],[3.32,...lock.toArray()],[7.24,...lock.toArray()],[7.47,.171,.821,.074],[7.75,.031,.736,.214],[8.26,-.059,.635,.218]]);
 pick.position.copy(tip);
 pick.rotation.set(0,.46+.09*sin(7.6*t)*busy,.29+rake*.87);
 pick.scale.setScalar(max(.0001,pulse(t,2.34,2.58,7.7,8.22)));
 const handle=V(-.129,0,.497).applyAxisAngle(Y,angle).add(door.position);
 const grip=V(-.184,0,0).applyQuaternion(pick.quaternion).add(tip).add(V(-.015,-.009,.029));
 const loop=t>=grabs[1]?1:0,dt=t-grabs[loop],dz=loop?.212:.077;
 for(const l of limbs){
  const s=l.s,near=s>0;
  const root=V(0,0,s*.105).applyQuaternion(hip.quaternion).add(pelvis);
  leg(l,t,root);
  const shoulder=V(0,0,.164*s).applyQuaternion(rib.quaternion).add(chest);
  let palm=point(t,[[0,-.235,.851,.236*s],[.47,-.328,.829,.24*s-.071],[1.1,near?-.358:-.014,.835,.245*s],[1.72,near?-.094:.108,.727,.29*s],[2.36,near?-.221:.024,near?.577:.718,.241*s],[15.3,near?.067:-.121,near?.58:.567,near?.223:-.217],[15.91,near?.083:-.054,.679,.253*s],[16.53,near?-.247:-.065,.806,.229*s],[17.19,near?-.116:-.335,.84,.231*s-.038],[17.67,-.265,.867,.228*s],[18.4,-.235,.851,.236*s]]);
  let pitch=-69+low*51,yaw=4*s,roll=67*s*(1-low),curl=.33;
  function reach(w,target,p=0,a=0,r=0,c=.48){
   palm.lerp(target,w);pitch=mix(pitch,p,w);yaw=mix(yaw,a,w);roll=mix(roll,r,w);curl=mix(curl,c,w)
  }
  if(near){
   reach(pulse(t,2.28,2.55,8.21,8.63),grip,31+rake*29,-24,-60+rake*29,.71);
   reach(pulse(t,8.26,8.72,9.56,10.02),V(-.135,.623,.285),-19,28,-31,.32);
   const take=point(dt,[[0,.026,.666,.22],[.34,.365,.837,.161],[.68,.59,.85,dz],[.85,.616,.803,dz],[.98,.616,.803,dz],[1.16,.563,.876,dz],[1.41,.334,.863,.236],[1.68,.105,.714,.425],[2.03,.004,.359,.548],[2.17,-.005,.339,.548],[2.4,-.002,.54,.431],[2.75,.026,.666,.22]]);
   const [p,a,r,c]=curve(dt,[[0,-8,9,-12,.34],[.48,7,0,0,.16],[.82,0,0,0,.17],[.98,0,0,0,.88],[1.27,4,1,-3,.91],[1.62,-17,28,6,.91],[1.98,-11,9,2,.84],[2.08,-4,0,0,.82],[2.18,1,0,0,.13],[2.46,4,14,-18,.17],[2.75,-8,9,-12,.34]]);
   reach(pulse(t,9.5,9.8,15,15.3),take,p,a,r,c)
  }else{
   reach(pulse(t,2,2.84,7.46,8),V(.30,.871,-.106),12,14,39, .56);
   reach(pulse(t,7.39,8.04,9.05,9.55),handle.add(V(-.024,0,-.014)),3,27+angle*48,73,.89);
   reach(pulse(t,9.13,9.76,14.97,15.49),V(-.164,.397,-.18),-52,-7,-37,.33);
  }
  arm(l,shoulder,palm,pitch,yaw,roll,curl);
 }
 const hand=limbs[1].hand;
 loot.forEach((g,i)=>{
  const u=t-grabs[i];g.quaternion.identity();
  if(u<.98)g.position.set(.636,.772,i?.212:.077);
  else if(u<2.1){
   g.quaternion.copy(hand.quaternion);
   g.position.copy(V(.02,-.031,0).applyQuaternion(g.quaternion).add(hand.position))
  }else{
   const fall=clamp((u-2.1)/.204);
   g.position.set(.017,mix(.31,.109+.058*i,fall*fall),.548);
   g.rotation.y=(i?.075:-.04)*fall;g.rotation.z=-.055*(1-fall);
  }
 });
}
const cuts=[0,2.6,7.4,9.8,15.3,18.4],names=['Full sequence','Crouch','Pick lock','Open safe','Loot','Stand up'];
let dirty=true,playing=true,repeat=true,follow=true,from=0,to=cuts[5],t=0,scrub=false;
const buttons=names.map((name,i)=>{
 const b=document.createElement('button');b.innerHTML=(i?'<b>0'+i+'</b>':'')+name;
 b.onclick=()=>select(i);document.querySelector('.clips').append(b);return b;
});
function select(i){
 from=i?cuts[i-1]:0;to=i?cuts[i]:cuts[5];t=from;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('seek').max=to-from;$('line').innerHTML=i?'':cuts.slice(1,-1).map(c=>'<i style="left:'+100*c/to+'%"></i>').join('');
 play(true);display()
}
function play(v){
 playing=v;if(t>=to&&v)t=from;
 $('play').setAttribute('aria-label',v?'Pause':'Play');
 $('play').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(v?'M5 4h5v16H5zm9 0h5v16h-5z':'M6 3v18l15-9z')+'"/></svg>'
}
function tracking(v){dirty=true;follow=v;$('director').setAttribute('aria-pressed',v)}
$('play').onclick=()=>play(!playing);
$('loop').onclick=()=>$('loop').setAttribute('aria-pressed',repeat=!repeat);
$('seek').oninput=()=>{t=from+Number($('seek').value);display()};
$('seek').onpointerdown=()=>scrub=true;
window.addEventListener('pointerup',()=>scrub=false);window.addEventListener('pointercancel',()=>scrub=false);
$('director').onclick=()=>tracking(!follow);
$('reset').onclick=()=>{tracking(true);frame()};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
orbit.addEventListener('start',()=>tracking(false));
window.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT')return;
 if(e.code==='Space'){e.preventDefault();play(!playing)}
 if(e.code==='KeyR')$('reset').click();
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();play(false);t=min(to,max(from,t+(e.code==='ArrowLeft'?-1:1)/30));display()}
});
function display(){
 dirty=true;
 const clock=n=>'0:'+n.toFixed(1).padStart(4,'0');
 $('now').textContent=clock(t-from);$('end').textContent=clock(to-from);
 $('seek').value=t-from;$('line').style.setProperty('--pos',(t-from)/(to-from)*100+'%')
}
let usable;
function resize(){
 const w=innerWidth,h=innerHeight,top=document.querySelector('header').getBoundingClientRect().bottom,bottom=document.querySelector('footer').getBoundingClientRect().top;
 renderer.setPixelRatio(min(devicePixelRatio,2,2200/w));renderer.setSize(w,h);
 usable=max(.25,(bottom-top)/h);dirty=true;
 cam.aspect=w/h;cam.setViewOffset(w,h,0,(h-top-bottom)/2,w,h);cam.updateProjectionMatrix()
}
function frame(){
 const low=pulse(t,.94,2.68,15.41,16.83),close=pulse(t,2.63,4.28,7.57,9.6);
 const target=orbit.target.set(.086+.044*low+.064*close,.807-.271*low+.014*close,.064+.072*low);
 const spanY=max((2.14-.46*low-.034*close)/(usable+.006),2.18/cam.aspect);
 const az=(-23-9*low+17*close-11*pulse(t,8.35,10.4,14.66,16.97)+2*sin(t*.68))*rad,el=(11+2*low+6*pulse(t,9.4,11,14.68,16))*rad;
 cam.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el)).multiplyScalar(spanY/(2*Math.tan(cam.fov*rad/2))).add(target);
 cam.lookAt(target)
}
window.addEventListener('resize',resize);resize();select(0);
orbit.addEventListener('change',()=>dirty=true);
function draw(){animate(t);if(follow)frame();orbit.update();renderer.render(scene,cam);dirty=false}
let last=performance.now();
renderer.setAnimationLoop(()=>{
 const n=performance.now(),dt=min((n-last)/1000,.12);last=n;
 if(playing&&!scrub){
  t+=dt*Number($('speed').value);
  if(t>=to){if(repeat)t=from+(t-to);else{t=to;play(false)}}
  display()
 }
 if(dirty)draw()
});
if(location.hash==='#review')Object.assign(window,{pose:n=>{play(false);t=n;draw();display()},limbs,hero,animate,head,cam,set,loot,frame,draw,door,dial,pick,spine,neck,thorax,lumbar});

