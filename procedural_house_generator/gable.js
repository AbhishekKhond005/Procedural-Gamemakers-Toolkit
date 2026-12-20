(()=>{var bf=Object.create;var Bc=Object.defineProperty;var Sf=Object.getOwnPropertyDescriptor;var wf=Object.getOwnPropertyNames;var Ef=Object.getPrototypeOf,Tf=Object.prototype.hasOwnProperty;var Af=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var Cf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of wf(t))!Tf.call(i,s)&&s!==e&&Bc(i,s,{get:()=>t[s],enumerable:!(n=Sf(t,s))||n.enumerable});return i};var Rf=(i,t,e)=>(e=i!=null?bf(Ef(i)):{},Cf(t||!i||!i.__esModule?Bc(e,"default",{value:i,enumerable:!0}):e,i));var Ku=Af((Rc,Pc)=>{(function(i,t){typeof Rc=="object"&&typeof Pc<"u"?Pc.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(Rc,(function(){"use strict";function i(W,y){var M={label:0,sent:function(){if(U[0]&1)throw U[1];return U[1]},trys:[],ops:[]},P,k,U,et;return et={next:ot(0),throw:ot(1),return:ot(2)},typeof Symbol=="function"&&(et[Symbol.iterator]=function(){return this}),et;function ot(tt){return function(yt){return O([tt,yt])}}function O(tt){if(P)throw new TypeError("Generator is already executing.");for(;M;)try{if(P=1,k&&(U=tt[0]&2?k.return:tt[0]?k.throw||((U=k.return)&&U.call(k),0):k.next)&&!(U=U.call(k,tt[1])).done)return U;switch(k=0,U&&(tt=[tt[0]&2,U.value]),tt[0]){case 0:case 1:U=tt;break;case 4:return M.label++,{value:tt[1],done:!1};case 5:M.label++,k=tt[1],tt=[0];continue;case 7:tt=M.ops.pop(),M.trys.pop();continue;default:if(U=M.trys,!(U=U.length>0&&U[U.length-1])&&(tt[0]===6||tt[0]===2)){M=0;continue}if(tt[0]===3&&(!U||tt[1]>U[0]&&tt[1]<U[3])){M.label=tt[1];break}if(tt[0]===6&&M.label<U[1]){M.label=U[1],U=tt;break}if(U&&M.label<U[2]){M.label=U[2],M.ops.push(tt);break}U[2]&&M.ops.pop(),M.trys.pop();continue}tt=y.call(W,M)}catch(yt){tt=[6,yt],k=0}finally{P=U=0}if(tt[0]&5)throw tt[1];return{value:tt[0]?tt[1]:void 0,done:!0}}}var t=(function(){function W(y,M){this.next=null,this.key=y,this.data=M,this.left=null,this.right=null}return W})();function e(W,y){return W>y?1:W<y?-1:0}function n(W,y,M){for(var P=new t(null,null),k=P,U=P;;){var et=M(W,y.key);if(et<0){if(y.left===null)break;if(M(W,y.left.key)<0){var ot=y.left;if(y.left=ot.right,ot.right=y,y=ot,y.left===null)break}U.left=y,U=y,y=y.left}else if(et>0){if(y.right===null)break;if(M(W,y.right.key)>0){var ot=y.right;if(y.right=ot.left,ot.left=y,y=ot,y.right===null)break}k.right=y,k=y,y=y.right}else break}return k.right=y.left,U.left=y.right,y.left=P.right,y.right=P.left,y}function s(W,y,M,P){var k=new t(W,y);if(M===null)return k.left=k.right=null,k;M=n(W,M,P);var U=P(W,M.key);return U<0?(k.left=M.left,k.right=M,M.left=null):U>=0&&(k.right=M.right,k.left=M,M.right=null),k}function r(W,y,M){var P=null,k=null;if(y){y=n(W,y,M);var U=M(y.key,W);U===0?(P=y.left,k=y.right):U<0?(k=y.right,y.right=null,P=y):(P=y.left,y.left=null,k=y)}return{left:P,right:k}}function o(W,y,M){return y===null?W:(W===null||(y=n(W.key,y,M),y.left=W),y)}function a(W,y,M,P,k){if(W){P(""+y+(M?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+k(W)+`
`);var U=y+(M?"    ":"\u2502   ");W.left&&a(W.left,U,!1,P,k),W.right&&a(W.right,U,!0,P,k)}}var l=(function(){function W(y){y===void 0&&(y=e),this._root=null,this._size=0,this._comparator=y}return W.prototype.insert=function(y,M){return this._size++,this._root=s(y,M,this._root,this._comparator)},W.prototype.add=function(y,M){var P=new t(y,M);this._root===null&&(P.left=P.right=null,this._size++,this._root=P);var k=this._comparator,U=n(y,this._root,k),et=k(y,U.key);return et===0?this._root=U:(et<0?(P.left=U.left,P.right=U,U.left=null):et>0&&(P.right=U.right,P.left=U,U.right=null),this._size++,this._root=P),this._root},W.prototype.remove=function(y){this._root=this._remove(y,this._root,this._comparator)},W.prototype._remove=function(y,M,P){var k;if(M===null)return null;M=n(y,M,P);var U=P(y,M.key);return U===0?(M.left===null?k=M.right:(k=n(y,M.left,P),k.right=M.right),this._size--,k):M},W.prototype.pop=function(){var y=this._root;if(y){for(;y.left;)y=y.left;return this._root=n(y.key,this._root,this._comparator),this._root=this._remove(y.key,this._root,this._comparator),{key:y.key,data:y.data}}return null},W.prototype.findStatic=function(y){for(var M=this._root,P=this._comparator;M;){var k=P(y,M.key);if(k===0)return M;k<0?M=M.left:M=M.right}return null},W.prototype.find=function(y){return this._root&&(this._root=n(y,this._root,this._comparator),this._comparator(y,this._root.key)!==0)?null:this._root},W.prototype.contains=function(y){for(var M=this._root,P=this._comparator;M;){var k=P(y,M.key);if(k===0)return!0;k<0?M=M.left:M=M.right}return!1},W.prototype.forEach=function(y,M){for(var P=this._root,k=[],U=!1;!U;)P!==null?(k.push(P),P=P.left):k.length!==0?(P=k.pop(),y.call(M,P),P=P.right):U=!0;return this},W.prototype.range=function(y,M,P,k){for(var U=[],et=this._comparator,ot=this._root,O;U.length!==0||ot;)if(ot)U.push(ot),ot=ot.left;else{if(ot=U.pop(),O=et(ot.key,M),O>0)break;if(et(ot.key,y)>=0&&P.call(k,ot))return this;ot=ot.right}return this},W.prototype.keys=function(){var y=[];return this.forEach(function(M){var P=M.key;return y.push(P)}),y},W.prototype.values=function(){var y=[];return this.forEach(function(M){var P=M.data;return y.push(P)}),y},W.prototype.min=function(){return this._root?this.minNode(this._root).key:null},W.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},W.prototype.minNode=function(y){if(y===void 0&&(y=this._root),y)for(;y.left;)y=y.left;return y},W.prototype.maxNode=function(y){if(y===void 0&&(y=this._root),y)for(;y.right;)y=y.right;return y},W.prototype.at=function(y){for(var M=this._root,P=!1,k=0,U=[];!P;)if(M)U.push(M),M=M.left;else if(U.length>0){if(M=U.pop(),k===y)return M;k++,M=M.right}else P=!0;return null},W.prototype.next=function(y){var M=this._root,P=null;if(y.right){for(P=y.right;P.left;)P=P.left;return P}for(var k=this._comparator;M;){var U=k(y.key,M.key);if(U===0)break;U<0?(P=M,M=M.left):M=M.right}return P},W.prototype.prev=function(y){var M=this._root,P=null;if(y.left!==null){for(P=y.left;P.right;)P=P.right;return P}for(var k=this._comparator;M;){var U=k(y.key,M.key);if(U===0)break;U<0?M=M.left:(P=M,M=M.right)}return P},W.prototype.clear=function(){return this._root=null,this._size=0,this},W.prototype.toList=function(){return h(this._root)},W.prototype.load=function(y,M,P){M===void 0&&(M=[]),P===void 0&&(P=!1);var k=y.length,U=this._comparator;if(P&&g(y,M,0,k-1,U),this._root===null)this._root=c(y,M,0,k),this._size=k;else{var et=p(this.toList(),u(y,M),U);k=this._size+k,this._root=f({head:et},0,k)}return this},W.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(W.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(W.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),W.prototype.toString=function(y){y===void 0&&(y=function(P){return String(P.key)});var M=[];return a(this._root,"",!0,function(P){return M.push(P)},y),M.join("")},W.prototype.update=function(y,M,P){var k=this._comparator,U=r(y,this._root,k),et=U.left,ot=U.right;k(y,M)<0?ot=s(M,P,ot,k):et=s(M,P,et,k),this._root=o(et,ot,k)},W.prototype.split=function(y){return r(y,this._root,this._comparator)},W.prototype[Symbol.iterator]=function(){var y,M,P;return i(this,function(k){switch(k.label){case 0:y=this._root,M=[],P=!1,k.label=1;case 1:return P?[3,6]:y===null?[3,2]:(M.push(y),y=y.left,[3,5]);case 2:return M.length===0?[3,4]:(y=M.pop(),[4,y]);case 3:return k.sent(),y=y.right,[3,5];case 4:P=!0,k.label=5;case 5:return[3,1];case 6:return[2]}})},W})();function c(W,y,M,P){var k=P-M;if(k>0){var U=M+Math.floor(k/2),et=W[U],ot=y[U],O=new t(et,ot);return O.left=c(W,y,M,U),O.right=c(W,y,U+1,P),O}return null}function u(W,y){for(var M=new t(null,null),P=M,k=0;k<W.length;k++)P=P.next=new t(W[k],y[k]);return P.next=null,M.next}function h(W){for(var y=W,M=[],P=!1,k=new t(null,null),U=k;!P;)y?(M.push(y),y=y.left):M.length>0?(y=U=U.next=M.pop(),y=y.right):P=!0;return U.next=null,k.next}function f(W,y,M){var P=M-y;if(P>0){var k=y+Math.floor(P/2),U=f(W,y,k),et=W.head;return et.left=U,W.head=W.head.next,et.right=f(W,k+1,M),et}return null}function p(W,y,M){for(var P=new t(null,null),k=P,U=W,et=y;U!==null&&et!==null;)M(U.key,et.key)<0?(k.next=U,U=U.next):(k.next=et,et=et.next),k=k.next;return U!==null?k.next=U:et!==null&&(k.next=et),P.next}function g(W,y,M,P,k){if(!(M>=P)){for(var U=W[M+P>>1],et=M-1,ot=P+1;;){do et++;while(k(W[et],U)<0);do ot--;while(k(W[ot],U)>0);if(et>=ot)break;var O=W[et];W[et]=W[ot],W[ot]=O,O=y[et],y[et]=y[ot],y[ot]=O}g(W,y,M,ot,k),g(W,y,ot+1,P,k)}}let x=(W,y)=>W.ll.x<=y.x&&y.x<=W.ur.x&&W.ll.y<=y.y&&y.y<=W.ur.y,m=(W,y)=>{if(y.ur.x<W.ll.x||W.ur.x<y.ll.x||y.ur.y<W.ll.y||W.ur.y<y.ll.y)return null;let M=W.ll.x<y.ll.x?y.ll.x:W.ll.x,P=W.ur.x<y.ur.x?W.ur.x:y.ur.x,k=W.ll.y<y.ll.y?y.ll.y:W.ll.y,U=W.ur.y<y.ur.y?W.ur.y:y.ur.y;return{ll:{x:M,y:k},ur:{x:P,y:U}}},d=Number.EPSILON;d===void 0&&(d=Math.pow(2,-52));let S=d*d,_=(W,y)=>{if(-d<W&&W<d&&-d<y&&y<d)return 0;let M=W-y;return M*M<S*W*y?0:W<y?-1:1};class v{constructor(){this.reset()}reset(){this.xRounder=new A,this.yRounder=new A}round(y,M){return{x:this.xRounder.round(y),y:this.yRounder.round(M)}}}class A{constructor(){this.tree=new l,this.round(0)}round(y){let M=this.tree.add(y),P=this.tree.prev(M);if(P!==null&&_(M.key,P.key)===0)return this.tree.remove(y),P.key;let k=this.tree.next(M);return k!==null&&_(M.key,k.key)===0?(this.tree.remove(y),k.key):y}}let T=new v,R=11102230246251565e-32,I=134217729,b=(3+8*R)*R;function w(W,y,M,P,k){let U,et,ot,O,tt=y[0],yt=P[0],K=0,st=0;yt>tt==yt>-tt?(U=tt,tt=y[++K]):(U=yt,yt=P[++st]);let at=0;if(K<W&&st<M)for(yt>tt==yt>-tt?(et=tt+U,ot=U-(et-tt),tt=y[++K]):(et=yt+U,ot=U-(et-yt),yt=P[++st]),U=et,ot!==0&&(k[at++]=ot);K<W&&st<M;)yt>tt==yt>-tt?(et=U+tt,O=et-U,ot=U-(et-O)+(tt-O),tt=y[++K]):(et=U+yt,O=et-U,ot=U-(et-O)+(yt-O),yt=P[++st]),U=et,ot!==0&&(k[at++]=ot);for(;K<W;)et=U+tt,O=et-U,ot=U-(et-O)+(tt-O),tt=y[++K],U=et,ot!==0&&(k[at++]=ot);for(;st<M;)et=U+yt,O=et-U,ot=U-(et-O)+(yt-O),yt=P[++st],U=et,ot!==0&&(k[at++]=ot);return(U!==0||at===0)&&(k[at++]=U),at}function N(W,y){let M=y[0];for(let P=1;P<W;P++)M+=y[P];return M}function G(W){return new Float64Array(W)}let V=(3+16*R)*R,j=(2+12*R)*R,J=(9+64*R)*R*R,X=G(4),ct=G(8),H=G(12),ft=G(16),Z=G(4);function Y(W,y,M,P,k,U,et){let ot,O,tt,yt,K,st,at,Pt,Dt,Ht,kt,te,ce,pe,de,ve,Oe,Se,Ie=W-k,He=M-k,De=y-U,We=P-U;pe=Ie*We,st=I*Ie,at=st-(st-Ie),Pt=Ie-at,st=I*We,Dt=st-(st-We),Ht=We-Dt,de=Pt*Ht-(pe-at*Dt-Pt*Dt-at*Ht),ve=De*He,st=I*De,at=st-(st-De),Pt=De-at,st=I*He,Dt=st-(st-He),Ht=He-Dt,Oe=Pt*Ht-(ve-at*Dt-Pt*Dt-at*Ht),kt=de-Oe,K=de-kt,X[0]=de-(kt+K)+(K-Oe),te=pe+kt,K=te-pe,ce=pe-(te-K)+(kt-K),kt=ce-ve,K=ce-kt,X[1]=ce-(kt+K)+(K-ve),Se=te+kt,K=Se-te,X[2]=te-(Se-K)+(kt-K),X[3]=Se;let ln=N(4,X),mi=j*et;if(ln>=mi||-ln>=mi||(K=W-Ie,ot=W-(Ie+K)+(K-k),K=M-He,tt=M-(He+K)+(K-k),K=y-De,O=y-(De+K)+(K-U),K=P-We,yt=P-(We+K)+(K-U),ot===0&&O===0&&tt===0&&yt===0)||(mi=J*et+b*Math.abs(ln),ln+=Ie*yt+We*ot-(De*tt+He*O),ln>=mi||-ln>=mi))return ln;pe=ot*We,st=I*ot,at=st-(st-ot),Pt=ot-at,st=I*We,Dt=st-(st-We),Ht=We-Dt,de=Pt*Ht-(pe-at*Dt-Pt*Dt-at*Ht),ve=O*He,st=I*O,at=st-(st-O),Pt=O-at,st=I*He,Dt=st-(st-He),Ht=He-Dt,Oe=Pt*Ht-(ve-at*Dt-Pt*Dt-at*Ht),kt=de-Oe,K=de-kt,Z[0]=de-(kt+K)+(K-Oe),te=pe+kt,K=te-pe,ce=pe-(te-K)+(kt-K),kt=ce-ve,K=ce-kt,Z[1]=ce-(kt+K)+(K-ve),Se=te+kt,K=Se-te,Z[2]=te-(Se-K)+(kt-K),Z[3]=Se;let Xa=w(4,X,4,Z,ct);pe=Ie*yt,st=I*Ie,at=st-(st-Ie),Pt=Ie-at,st=I*yt,Dt=st-(st-yt),Ht=yt-Dt,de=Pt*Ht-(pe-at*Dt-Pt*Dt-at*Ht),ve=De*tt,st=I*De,at=st-(st-De),Pt=De-at,st=I*tt,Dt=st-(st-tt),Ht=tt-Dt,Oe=Pt*Ht-(ve-at*Dt-Pt*Dt-at*Ht),kt=de-Oe,K=de-kt,Z[0]=de-(kt+K)+(K-Oe),te=pe+kt,K=te-pe,ce=pe-(te-K)+(kt-K),kt=ce-ve,K=ce-kt,Z[1]=ce-(kt+K)+(K-ve),Se=te+kt,K=Se-te,Z[2]=te-(Se-K)+(kt-K),Z[3]=Se;let qa=w(Xa,ct,4,Z,H);pe=ot*yt,st=I*ot,at=st-(st-ot),Pt=ot-at,st=I*yt,Dt=st-(st-yt),Ht=yt-Dt,de=Pt*Ht-(pe-at*Dt-Pt*Dt-at*Ht),ve=O*tt,st=I*O,at=st-(st-O),Pt=O-at,st=I*tt,Dt=st-(st-tt),Ht=tt-Dt,Oe=Pt*Ht-(ve-at*Dt-Pt*Dt-at*Ht),kt=de-Oe,K=de-kt,Z[0]=de-(kt+K)+(K-Oe),te=pe+kt,K=te-pe,ce=pe-(te-K)+(kt-K),kt=ce-ve,K=ce-kt,Z[1]=ce-(kt+K)+(K-ve),Se=te+kt,K=Se-te,Z[2]=te-(Se-K)+(kt-K),Z[3]=Se;let Ya=w(qa,H,4,Z,ft);return ft[Ya-1]}function it(W,y,M,P,k,U){let et=(y-U)*(M-k),ot=(W-k)*(P-U),O=et-ot,tt=Math.abs(et+ot);return Math.abs(O)>=V*tt?O:-Y(W,y,M,P,k,U,tt)}let xt=(W,y)=>W.x*y.y-W.y*y.x,At=(W,y)=>W.x*y.x+W.y*y.y,_t=(W,y,M)=>{let P=it(W.x,W.y,y.x,y.y,M.x,M.y);return P>0?-1:P<0?1:0},E=W=>Math.sqrt(At(W,W)),z=(W,y,M)=>{let P={x:y.x-W.x,y:y.y-W.y},k={x:M.x-W.x,y:M.y-W.y};return xt(k,P)/E(k)/E(P)},nt=(W,y,M)=>{let P={x:y.x-W.x,y:y.y-W.y},k={x:M.x-W.x,y:M.y-W.y};return At(k,P)/E(k)/E(P)},mt=(W,y,M)=>y.y===0?null:{x:W.x+y.x/y.y*(M-W.y),y:M},B=(W,y,M)=>y.x===0?null:{x:M,y:W.y+y.y/y.x*(M-W.x)},ut=(W,y,M,P)=>{if(y.x===0)return B(M,P,W.x);if(P.x===0)return B(W,y,M.x);if(y.y===0)return mt(M,P,W.y);if(P.y===0)return mt(W,y,M.y);let k=xt(y,P);if(k==0)return null;let U={x:M.x-W.x,y:M.y-W.y},et=xt(U,y)/k,ot=xt(U,P)/k,O=W.x+ot*y.x,tt=M.x+et*P.x,yt=W.y+ot*y.y,K=M.y+et*P.y,st=(O+tt)/2,at=(yt+K)/2;return{x:st,y:at}};class wt{static compare(y,M){let P=wt.comparePoints(y.point,M.point);return P!==0?P:(y.point!==M.point&&y.link(M),y.isLeft!==M.isLeft?y.isLeft?1:-1:ht.compare(y.segment,M.segment))}static comparePoints(y,M){return y.x<M.x?-1:y.x>M.x?1:y.y<M.y?-1:y.y>M.y?1:0}constructor(y,M){y.events===void 0?y.events=[this]:y.events.push(this),this.point=y,this.isLeft=M}link(y){if(y.point===this.point)throw new Error("Tried to link already linked events");let M=y.point.events;for(let P=0,k=M.length;P<k;P++){let U=M[P];this.point.events.push(U),U.point=this.point}this.checkForConsuming()}checkForConsuming(){let y=this.point.events.length;for(let M=0;M<y;M++){let P=this.point.events[M];if(P.segment.consumedBy===void 0)for(let k=M+1;k<y;k++){let U=this.point.events[k];U.consumedBy===void 0&&P.otherSE.point.events===U.otherSE.point.events&&P.segment.consume(U.segment)}}}getAvailableLinkedEvents(){let y=[];for(let M=0,P=this.point.events.length;M<P;M++){let k=this.point.events[M];k!==this&&!k.segment.ringOut&&k.segment.isInResult()&&y.push(k)}return y}getLeftmostComparator(y){let M=new Map,P=k=>{let U=k.otherSE;M.set(k,{sine:z(this.point,y.point,U.point),cosine:nt(this.point,y.point,U.point)})};return(k,U)=>{M.has(k)||P(k),M.has(U)||P(U);let{sine:et,cosine:ot}=M.get(k),{sine:O,cosine:tt}=M.get(U);return et>=0&&O>=0?ot<tt?1:ot>tt?-1:0:et<0&&O<0?ot<tt?-1:ot>tt?1:0:O<et?-1:O>et?1:0}}}let D=0;class ht{static compare(y,M){let P=y.leftSE.point.x,k=M.leftSE.point.x,U=y.rightSE.point.x,et=M.rightSE.point.x;if(et<P)return 1;if(U<k)return-1;let ot=y.leftSE.point.y,O=M.leftSE.point.y,tt=y.rightSE.point.y,yt=M.rightSE.point.y;if(P<k){if(O<ot&&O<tt)return 1;if(O>ot&&O>tt)return-1;let K=y.comparePoint(M.leftSE.point);if(K<0)return 1;if(K>0)return-1;let st=M.comparePoint(y.rightSE.point);return st!==0?st:-1}if(P>k){if(ot<O&&ot<yt)return-1;if(ot>O&&ot>yt)return 1;let K=M.comparePoint(y.leftSE.point);if(K!==0)return K;let st=y.comparePoint(M.rightSE.point);return st<0?1:st>0?-1:1}if(ot<O)return-1;if(ot>O)return 1;if(U<et){let K=M.comparePoint(y.rightSE.point);if(K!==0)return K}if(U>et){let K=y.comparePoint(M.rightSE.point);if(K<0)return 1;if(K>0)return-1}if(U!==et){let K=tt-ot,st=U-P,at=yt-O,Pt=et-k;if(K>st&&at<Pt)return 1;if(K<st&&at>Pt)return-1}return U>et?1:U<et||tt<yt?-1:tt>yt?1:y.id<M.id?-1:y.id>M.id?1:0}constructor(y,M,P,k){this.id=++D,this.leftSE=y,y.segment=this,y.otherSE=M,this.rightSE=M,M.segment=this,M.otherSE=y,this.rings=P,this.windings=k}static fromRing(y,M,P){let k,U,et,ot=wt.comparePoints(y,M);if(ot<0)k=y,U=M,et=1;else if(ot>0)k=M,U=y,et=-1;else throw new Error(`Tried to create degenerate segment at [${y.x}, ${y.y}]`);let O=new wt(k,!0),tt=new wt(U,!1);return new ht(O,tt,[P],[et])}replaceRightSE(y){this.rightSE=y,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let y=this.leftSE.point.y,M=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:y<M?y:M},ur:{x:this.rightSE.point.x,y:y>M?y:M}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(y){return y.x===this.leftSE.point.x&&y.y===this.leftSE.point.y||y.x===this.rightSE.point.x&&y.y===this.rightSE.point.y}comparePoint(y){if(this.isAnEndpoint(y))return 0;let M=this.leftSE.point,P=this.rightSE.point,k=this.vector();if(M.x===P.x)return y.x===M.x?0:y.x<M.x?1:-1;let U=(y.y-M.y)/k.y,et=M.x+U*k.x;if(y.x===et)return 0;let ot=(y.x-M.x)/k.x,O=M.y+ot*k.y;return y.y===O?0:y.y<O?-1:1}getIntersection(y){let M=this.bbox(),P=y.bbox(),k=m(M,P);if(k===null)return null;let U=this.leftSE.point,et=this.rightSE.point,ot=y.leftSE.point,O=y.rightSE.point,tt=x(M,ot)&&this.comparePoint(ot)===0,yt=x(P,U)&&y.comparePoint(U)===0,K=x(M,O)&&this.comparePoint(O)===0,st=x(P,et)&&y.comparePoint(et)===0;if(yt&&tt)return st&&!K?et:!st&&K?O:null;if(yt)return K&&U.x===O.x&&U.y===O.y?null:U;if(tt)return st&&et.x===ot.x&&et.y===ot.y?null:ot;if(st&&K)return null;if(st)return et;if(K)return O;let at=ut(U,this.vector(),ot,y.vector());return at===null||!x(k,at)?null:T.round(at.x,at.y)}split(y){let M=[],P=y.events!==void 0,k=new wt(y,!0),U=new wt(y,!1),et=this.rightSE;this.replaceRightSE(U),M.push(U),M.push(k);let ot=new ht(k,et,this.rings.slice(),this.windings.slice());return wt.comparePoints(ot.leftSE.point,ot.rightSE.point)>0&&ot.swapEvents(),wt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),P&&(k.checkForConsuming(),U.checkForConsuming()),M}swapEvents(){let y=this.rightSE;this.rightSE=this.leftSE,this.leftSE=y,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let M=0,P=this.windings.length;M<P;M++)this.windings[M]*=-1}consume(y){let M=this,P=y;for(;M.consumedBy;)M=M.consumedBy;for(;P.consumedBy;)P=P.consumedBy;let k=ht.compare(M,P);if(k!==0){if(k>0){let U=M;M=P,P=U}if(M.prev===P){let U=M;M=P,P=U}for(let U=0,et=P.rings.length;U<et;U++){let ot=P.rings[U],O=P.windings[U],tt=M.rings.indexOf(ot);tt===-1?(M.rings.push(ot),M.windings.push(O)):M.windings[tt]+=O}P.rings=null,P.windings=null,P.consumedBy=M,P.leftSE.consumedBy=M.leftSE,P.rightSE.consumedBy=M.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let y=this.prev.consumedBy||this.prev;this._beforeState=y.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let y=this.beforeState();this._afterState={rings:y.rings.slice(0),windings:y.windings.slice(0),multiPolys:[]};let M=this._afterState.rings,P=this._afterState.windings,k=this._afterState.multiPolys;for(let ot=0,O=this.rings.length;ot<O;ot++){let tt=this.rings[ot],yt=this.windings[ot],K=M.indexOf(tt);K===-1?(M.push(tt),P.push(yt)):P[K]+=yt}let U=[],et=[];for(let ot=0,O=M.length;ot<O;ot++){if(P[ot]===0)continue;let tt=M[ot],yt=tt.poly;if(et.indexOf(yt)===-1)if(tt.isExterior)U.push(yt);else{et.indexOf(yt)===-1&&et.push(yt);let K=U.indexOf(tt.poly);K!==-1&&U.splice(K,1)}}for(let ot=0,O=U.length;ot<O;ot++){let tt=U[ot].multiPoly;k.indexOf(tt)===-1&&k.push(tt)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let y=this.beforeState().multiPolys,M=this.afterState().multiPolys;switch(rt.type){case"union":{let P=y.length===0,k=M.length===0;this._isInResult=P!==k;break}case"intersection":{let P,k;y.length<M.length?(P=y.length,k=M.length):(P=M.length,k=y.length),this._isInResult=k===rt.numMultiPolys&&P<k;break}case"xor":{let P=Math.abs(y.length-M.length);this._isInResult=P%2===1;break}case"difference":{let P=k=>k.length===1&&k[0].isSubject;this._isInResult=P(y)!==P(M);break}default:throw new Error(`Unrecognized operation type found ${rt.type}`)}return this._isInResult}}class Q{constructor(y,M,P){if(!Array.isArray(y)||y.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=M,this.isExterior=P,this.segments=[],typeof y[0][0]!="number"||typeof y[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let k=T.round(y[0][0],y[0][1]);this.bbox={ll:{x:k.x,y:k.y},ur:{x:k.x,y:k.y}};let U=k;for(let et=1,ot=y.length;et<ot;et++){if(typeof y[et][0]!="number"||typeof y[et][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let O=T.round(y[et][0],y[et][1]);O.x===U.x&&O.y===U.y||(this.segments.push(ht.fromRing(U,O,this)),O.x<this.bbox.ll.x&&(this.bbox.ll.x=O.x),O.y<this.bbox.ll.y&&(this.bbox.ll.y=O.y),O.x>this.bbox.ur.x&&(this.bbox.ur.x=O.x),O.y>this.bbox.ur.y&&(this.bbox.ur.y=O.y),U=O)}(k.x!==U.x||k.y!==U.y)&&this.segments.push(ht.fromRing(U,k,this))}getSweepEvents(){let y=[];for(let M=0,P=this.segments.length;M<P;M++){let k=this.segments[M];y.push(k.leftSE),y.push(k.rightSE)}return y}}class ${constructor(y,M){if(!Array.isArray(y))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new Q(y[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let P=1,k=y.length;P<k;P++){let U=new Q(y[P],this,!1);U.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=U.bbox.ll.x),U.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=U.bbox.ll.y),U.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=U.bbox.ur.x),U.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=U.bbox.ur.y),this.interiorRings.push(U)}this.multiPoly=M}getSweepEvents(){let y=this.exteriorRing.getSweepEvents();for(let M=0,P=this.interiorRings.length;M<P;M++){let k=this.interiorRings[M].getSweepEvents();for(let U=0,et=k.length;U<et;U++)y.push(k[U])}return y}}class lt{constructor(y,M){if(!Array.isArray(y))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof y[0][0][0]=="number"&&(y=[y])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let P=0,k=y.length;P<k;P++){let U=new $(y[P],this);U.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=U.bbox.ll.x),U.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=U.bbox.ll.y),U.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=U.bbox.ur.x),U.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=U.bbox.ur.y),this.polys.push(U)}this.isSubject=M}getSweepEvents(){let y=[];for(let M=0,P=this.polys.length;M<P;M++){let k=this.polys[M].getSweepEvents();for(let U=0,et=k.length;U<et;U++)y.push(k[U])}return y}}class gt{static factory(y){let M=[];for(let P=0,k=y.length;P<k;P++){let U=y[P];if(!U.isInResult()||U.ringOut)continue;let et=null,ot=U.leftSE,O=U.rightSE,tt=[ot],yt=ot.point,K=[];for(;et=ot,ot=O,tt.push(ot),ot.point!==yt;)for(;;){let st=ot.getAvailableLinkedEvents();if(st.length===0){let Dt=tt[0].point,Ht=tt[tt.length-1].point;throw new Error(`Unable to complete output ring starting at [${Dt.x}, ${Dt.y}]. Last matching segment found ends at [${Ht.x}, ${Ht.y}].`)}if(st.length===1){O=st[0].otherSE;break}let at=null;for(let Dt=0,Ht=K.length;Dt<Ht;Dt++)if(K[Dt].point===ot.point){at=Dt;break}if(at!==null){let Dt=K.splice(at)[0],Ht=tt.splice(Dt.index);Ht.unshift(Ht[0].otherSE),M.push(new gt(Ht.reverse()));continue}K.push({index:tt.length,point:ot.point});let Pt=ot.getLeftmostComparator(et);O=st.sort(Pt)[0].otherSE;break}M.push(new gt(tt))}return M}constructor(y){this.events=y;for(let M=0,P=y.length;M<P;M++)y[M].segment.ringOut=this;this.poly=null}getGeom(){let y=this.events[0].point,M=[y];for(let tt=1,yt=this.events.length-1;tt<yt;tt++){let K=this.events[tt].point,st=this.events[tt+1].point;_t(K,y,st)!==0&&(M.push(K),y=K)}if(M.length===1)return null;let P=M[0],k=M[1];_t(P,y,k)===0&&M.shift(),M.push(M[0]);let U=this.isExteriorRing()?1:-1,et=this.isExteriorRing()?0:M.length-1,ot=this.isExteriorRing()?M.length:-1,O=[];for(let tt=et;tt!=ot;tt+=U)O.push([M[tt].x,M[tt].y]);return O}isExteriorRing(){if(this._isExteriorRing===void 0){let y=this.enclosingRing();this._isExteriorRing=y?!y.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let y=this.events[0];for(let k=1,U=this.events.length;k<U;k++){let et=this.events[k];wt.compare(y,et)>0&&(y=et)}let M=y.segment.prevInResult(),P=M?M.prevInResult():null;for(;;){if(!M)return null;if(!P)return M.ringOut;if(P.ringOut!==M.ringOut)return P.ringOut.enclosingRing()!==M.ringOut?M.ringOut:M.ringOut.enclosingRing();M=P.prevInResult(),P=M?M.prevInResult():null}}}class vt{constructor(y){this.exteriorRing=y,y.poly=this,this.interiorRings=[]}addInterior(y){this.interiorRings.push(y),y.poly=this}getGeom(){let y=[this.exteriorRing.getGeom()];if(y[0]===null)return null;for(let M=0,P=this.interiorRings.length;M<P;M++){let k=this.interiorRings[M].getGeom();k!==null&&y.push(k)}return y}}class Tt{constructor(y){this.rings=y,this.polys=this._composePolys(y)}getGeom(){let y=[];for(let M=0,P=this.polys.length;M<P;M++){let k=this.polys[M].getGeom();k!==null&&y.push(k)}return y}_composePolys(y){let M=[];for(let P=0,k=y.length;P<k;P++){let U=y[P];if(!U.poly)if(U.isExteriorRing())M.push(new vt(U));else{let et=U.enclosingRing();et.poly||M.push(new vt(et)),et.poly.addInterior(U)}}return M}}class Rt{constructor(y){let M=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ht.compare;this.queue=y,this.tree=new l(M),this.segments=[]}process(y){let M=y.segment,P=[];if(y.consumedBy)return y.isLeft?this.queue.remove(y.otherSE):this.tree.remove(M),P;let k=y.isLeft?this.tree.add(M):this.tree.find(M);if(!k)throw new Error(`Unable to find segment #${M.id} [${M.leftSE.point.x}, ${M.leftSE.point.y}] -> [${M.rightSE.point.x}, ${M.rightSE.point.y}] in SweepLine tree.`);let U=k,et=k,ot,O;for(;ot===void 0;)U=this.tree.prev(U),U===null?ot=null:U.key.consumedBy===void 0&&(ot=U.key);for(;O===void 0;)et=this.tree.next(et),et===null?O=null:et.key.consumedBy===void 0&&(O=et.key);if(y.isLeft){let tt=null;if(ot){let K=ot.getIntersection(M);if(K!==null&&(M.isAnEndpoint(K)||(tt=K),!ot.isAnEndpoint(K))){let st=this._splitSafely(ot,K);for(let at=0,Pt=st.length;at<Pt;at++)P.push(st[at])}}let yt=null;if(O){let K=O.getIntersection(M);if(K!==null&&(M.isAnEndpoint(K)||(yt=K),!O.isAnEndpoint(K))){let st=this._splitSafely(O,K);for(let at=0,Pt=st.length;at<Pt;at++)P.push(st[at])}}if(tt!==null||yt!==null){let K=null;tt===null?K=yt:yt===null?K=tt:K=wt.comparePoints(tt,yt)<=0?tt:yt,this.queue.remove(M.rightSE),P.push(M.rightSE);let st=M.split(K);for(let at=0,Pt=st.length;at<Pt;at++)P.push(st[at])}P.length>0?(this.tree.remove(M),P.push(y)):(this.segments.push(M),M.prev=ot)}else{if(ot&&O){let tt=ot.getIntersection(O);if(tt!==null){if(!ot.isAnEndpoint(tt)){let yt=this._splitSafely(ot,tt);for(let K=0,st=yt.length;K<st;K++)P.push(yt[K])}if(!O.isAnEndpoint(tt)){let yt=this._splitSafely(O,tt);for(let K=0,st=yt.length;K<st;K++)P.push(yt[K])}}}this.tree.remove(M)}return P}_splitSafely(y,M){this.tree.remove(y);let P=y.rightSE;this.queue.remove(P);let k=y.split(M);return k.push(P),y.consumedBy===void 0&&this.tree.add(y),k}}let Nt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,F=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class C{run(y,M,P){rt.type=y,T.reset();let k=[new lt(M,!0)];for(let K=0,st=P.length;K<st;K++)k.push(new lt(P[K],!1));if(rt.numMultiPolys=k.length,rt.type==="difference"){let K=k[0],st=1;for(;st<k.length;)m(k[st].bbox,K.bbox)!==null?st++:k.splice(st,1)}if(rt.type==="intersection")for(let K=0,st=k.length;K<st;K++){let at=k[K];for(let Pt=K+1,Dt=k.length;Pt<Dt;Pt++)if(m(at.bbox,k[Pt].bbox)===null)return[]}let U=new l(wt.compare);for(let K=0,st=k.length;K<st;K++){let at=k[K].getSweepEvents();for(let Pt=0,Dt=at.length;Pt<Dt;Pt++)if(U.insert(at[Pt]),U.size>Nt)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let et=new Rt(U),ot=U.size,O=U.pop();for(;O;){let K=O.key;if(U.size===ot){let at=K.segment;throw new Error(`Unable to pop() ${K.isLeft?"left":"right"} SweepEvent [${K.point.x}, ${K.point.y}] from segment #${at.id} [${at.leftSE.point.x}, ${at.leftSE.point.y}] -> [${at.rightSE.point.x}, ${at.rightSE.point.y}] from queue.`)}if(U.size>Nt)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(et.segments.length>F)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let st=et.process(K);for(let at=0,Pt=st.length;at<Pt;at++){let Dt=st[at];Dt.consumedBy===void 0&&U.insert(Dt)}ot=U.size,O=U.pop()}T.reset();let tt=gt.factory(et.segments);return new Tt(tt).getGeom()}}let rt=new C;var It={union:function(W){for(var y=arguments.length,M=new Array(y>1?y-1:0),P=1;P<y;P++)M[P-1]=arguments[P];return rt.run("union",W,M)},intersection:function(W){for(var y=arguments.length,M=new Array(y>1?y-1:0),P=1;P<y;P++)M[P-1]=arguments[P];return rt.run("intersection",W,M)},xor:function(W){for(var y=arguments.length,M=new Array(y>1?y-1:0),P=1;P<y;P++)M[P-1]=arguments[P];return rt.run("xor",W,M)},difference:function(W){for(var y=arguments.length,M=new Array(y>1?y-1:0),P=1;P<y;P++)M[P-1]=arguments[P];return rt.run("difference",W,M)}};return It}))});function kc(i,t,e,n){i.save(),e==="slide-left"&&i.scale(-1,1),i.fillStyle=n,i.fillRect(-t/2,-.16,t,.052),i.beginPath(),i.moveTo(-t*.32,.18),i.lineTo(t*.32,.18),i.moveTo(t*.18,.08),i.lineTo(t*.32,.18),i.lineTo(t*.18,.28),i.strokeStyle=n,i.lineWidth=.035,i.stroke(),i.restore()}function zc(i,t=0){if(i.floorPlans?.length)return Pf(i,i.floorPlans[t]);let e=document.createElement("canvas"),n=e.getContext("2d"),{w:s,d:r,x:o,z:a,entry:l,apartments:{units:c,core:u,floors:h}}=i,f="#254941",p="#f7f5ee",g=o+l,x=a-r/2,m=a+r/2;e.width=1800,e.height=Math.ceil(1800*(r+3.2)/(s+1.6));let d=e.width/(s+1.6);n.scale(d,d),n.translate(s/2+.8-o,1.7-x),n.textAlign="center",n.textBaseline="middle";function S(T,R,I,b=.32,w=f){n.fillStyle=w,n.font="600 "+b*100+"px Segoe UI, sans-serif",n.save(),n.translate(R,I),n.scale(.01,.01),n.fillText(T,0,0),n.restore()}function _(T,R,I,b,w,N=0){n.fillStyle=w,n.fillRect(T,R,I,b),N&&(n.strokeStyle=f,n.lineWidth=N,n.strokeRect(T,R,I,b))}function v(T,R,I,b=!1,w){if(n.save(),n.translate(T,R),b&&n.rotate(b*Math.PI/2),_(-I/2,-.14,I,.28,p),w==="slide-left"||w==="slide-right"){kc(n,I,w,f),n.restore();return}_(-I/2,-I,.045,I,f),n.strokeStyle="#79938b",n.lineWidth=.023,n.beginPath(),n.arc(-I/2,0,I,-Math.PI/2,0),n.stroke(),n.restore()}let A={bedroom:"#d8e5da",hall:"#f4dfbf",kitchen:"#eed0b7",bathroom:"#c8dfe8",passage:p};_(g-u/2,x,u,r,"#e1e3dc",.1);for(let{rooms:T,dir:R}of c){let I=0;for(let[N,[G,V,j,J]]of Object.entries(T))I+=(j-G)*(J-V),_(G,V,j-G,J-V,A[N],.085),S(N[0].toUpperCase()+N.slice(1),(G+j)/2,(V+J)/2-.12,N==="passage"?.26:.34),N!=="passage"&&S((j-G).toFixed(1)+" \xD7 "+(J-V).toFixed(1)+" m",(G+j)/2,(V+J)/2+.32,.235,"#506860");let b=g+R*u/2,w=o+R*s/2;S("Flat "+(R<0?"A":"B")+"   \xB7   "+Math.round(I)+" m\xB2",(b+w)/2,x-.8,.43),v(b+R*1.46,x+3.5,.84),v(b+R*3.42,x+3.5,.88),_(b+R*1.5-.71,x+4.67,1.42,.16,p),_(w-R*2.7-.09,x+5.25,.18,1.17,p),v(b,x+5.43,1.05,R)}_(g-1.4,x+.23,2.8,3.97,"#f6f4eb",.06);for(let T=0;T<=9;T++)_(g-1.4,x+1.5+T*.3,2.8,.032,"#81918b");_(g-.035,x+1.5,.07,2.7,f),S("Stairs",g,x+.87),S("Lobby",g,m-2.34,.38);for(let T of i.holes.filter(R=>R.block===i.blocks[0].name)){if(T.kind==="door"){v(g,m,T.w,!1,T.motion);continue}let R=["left","right"].includes(T.face),I=["back","right"].includes(T.face),b=T.u*(I?-1:1),w=R?o+(T.face==="left"?-1:1)*s/2:o+b,N=R?a+b:T.face==="front"?m:x;n.save(),n.translate(w,N),R&&n.rotate(R*Math.PI/2),_(-T.w/2,-.09,T.w,.18,T.room==="bathroom"?"#67b4bc":"#ffffff",.04),n.restore()}return S("Ground floor   \xB7   "+h*2+" flats in total   \xB7   Street side",o,m+.78,.36),e}function Pf(i,t){let e=i.blocks.filter(_=>(_.base||0)===t.base),n=t.rooms,s=Math.min(...n.map(_=>_.rect[0]),...e.map(_=>_.x-_.w/2)),r=Math.min(...n.map(_=>_.rect[1]),...e.map(_=>_.z-_.d/2)),o=Math.max(...n.map(_=>_.rect[2]),...e.map(_=>_.x+_.w/2)),a=Math.max(...n.map(_=>_.rect[3]),...e.map(_=>_.z+_.d/2)),l=document.createElement("canvas"),c=l.getContext("2d"),u=o-s,h=a-r,f=2e3/Math.max(u+1.6,h+2.8);l.width=Math.ceil((u+1.6)*f),l.height=Math.ceil((h+2.8)*f),l.setAttribute("aria-label",t.name+" \xB7 "+n.map(_=>_.name).join(", ")),c.scale(f,f),c.translate(.8-s,1.55-r);let p="#213f3c",g="#f7f5ee",x={public:"#f8dda7",private:"#d0e6d6",work:"#f0bfa5",service:"#badfe5",circulation:"#f5f1de",outdoor:"#c3dfb0",storage:"#ded4eb"};function m(_,v,A,T,R,I=0){c.fillStyle=R,c.fillRect(_,v,A,T),I&&(c.strokeStyle=p,c.lineWidth=I,c.strokeRect(_,v,A,T))}function d(_,v,A,T,R,I=p){c.save(),c.translate(v,A),c.scale(.01,.01),c.fillStyle=I,c.font="600 "+T*100+"px Segoe UI, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(_,0,0,100*R),c.restore()}for(let{rect:[_,v,A,T],use:R}of n)m(_,v,A-_,T-v,x[R]||g,.085);for(let{rect:[_,v,A,T],kind:R,name:I}of t.fixtures||[]){let b=A-_,w=T-v;if(m(_,v,b,w,R==="counter"?"#bf8867":"#fffaf0",.035),R==="stairs"||R==="shelf"){let N=b>w,G=R==="stairs"?10:4;for(let V=1;V<G;V++)N?m(_+V*b/G,v,.025,w,"#778c86"):m(_,v+V*w/G,b,.025,"#778c86")}I&&(c.save(),c.translate((_+A)/2,(v+T)/2),w>b&&c.rotate(-Math.PI/2),d(I,0,0,Math.min(.23,b*.6,w*.6),Math.max(b,w)*.91),c.restore())}for(let{name:_,rect:[v,A,T,R],label:I}of n){let[b,w]=I||[(v+T)/2,(A+R)/2],N=Math.min(b-v,T-b)*1.85,G=R-A>1.25&&N>1.6;d(_,b,w-(G?.16:0),.34,N),G&&d((T-v).toFixed(1)+" \xD7 "+(R-A).toFixed(1)+" m",b,w+.22,.225,N,"#475f5b")}function S({x:_,z:v,face:A,w:T,open:R,kind:I,room:b,motion:w}){c.save(),c.translate(_,v),c.rotate({front:0,left:1,back:2,right:-1}[A]*Math.PI/2),m(-T/2,-.068,T,.136,g),I==="window"||I==="garage"?m(-T/2,-.065,T,.13,I==="garage"?"#819a95":b==="bathroom"?"#65b9cc":"#fff",.03):w==="slide-left"||w==="slide-right"?kc(c,T,w,p):R||(m(-T/2,-T,.04,T,p),c.beginPath(),c.arc(-T/2,0,T,-Math.PI/2,0),c.strokeStyle="#607873",c.lineWidth=.025,c.stroke()),c.restore()}for(let _ of t.doors||[])S(_);for(let _ of e)for(let v of i.holes.filter(A=>A.block===_.name)){let A=_.x+{left:-_.w/2,right:_.w/2,front:v.u,back:-v.u}[v.face],T=_.z+{left:v.u,right:-v.u,front:_.d/2,back:-_.d/2}[v.face];S({...v,x:A,z:T})}return d(t.name,(s+o)/2,r-.8,.48,u),d("Street side   \xB7   Dimensions in metres",(s+o)/2,a+.72,.3,u),l}function $a({start:i,end:t,center:e,radius:n}){return e?Math.abs(t-i)*n:Math.hypot(t[0]-i[0],t[1]-i[1])}function Vc(i){return i.reduce((t,e)=>t+$a(e),0)}function Ja({start:i,end:t,center:e,radius:n,side:s},r){if(e){let l=i+(t-i)*r;return{angle:l,x:e[0]-s*n*Math.cos(l),z:e[1]-s*n*Math.sin(l)}}let o=t[0]-i[0],a=t[1]-i[1];return{angle:Math.atan2(o,-a),x:i[0]+r*o,z:i[1]+r*a}}function Hi(i,t,e=0){let n=Math.max(0,t);for(let s of i){let r=$a(s);if(n<=r||s===i.at(-1)){let{x:o,z:a,angle:l}=Ja(s,Math.min(1,n/r));return{x:o+e*Math.sin(l),z:a-e*Math.cos(l),angle:l}}n-=r}}function Us(i,t){let e=[],n=0;for(let s of i){let r=$a(s),o=Math.ceil(r/t);for(let a=0;a<o;a++)e.push({...Ja(s,a/o),distance:n+r*a/o});n+=r}return e.push({...Ja(i.at(-1),1),distance:n}),e}function Gc(i,{width:t,depth:e,layers:n},s){let{flow:r,pumps:o,bays:a,sign:l,side:c}=i.station,u=document.createElement("canvas"),h=u.getContext("2d"),f=s?32:48,p=s?4.1:1.55;u.width=Math.ceil((t+p*2)*f),u.height=Math.ceil((e+p*2)*f),h.translate(u.width/2,u.height/2),h.scale(f,f);function g(b,w){h.fillStyle=w;for(let N of n[b]){h.beginPath();for(let G of N){h.moveTo(...G[0]);for(let V of G.slice(1))h.lineTo(...V);h.closePath()}h.fill("evenodd")}}let x="#203d42",m="#1273a0";function d(b,w,N,G,V="#ffffff"){h.fillStyle=V,h.font="bold "+G+"px Arial",h.textAlign="center",h.textBaseline="middle",h.fillText(b,w,N)}function S({x:b,z:w,angle:N},G){h.save(),h.translate(b,w),h.rotate(N),G(),h.restore()}function _(b,w,N,G,V,j=0){h.fillStyle=V,h.beginPath(),h.roundRect(b-N/2,w-G/2,N,G,j),h.fill()}g("plot","#d9dfd4"),g("driveway","#e7eaeb"),g("paths","#f4cc87"),g("footprint","#658780"),g("fence",x);for(let b of i.blocks){let w={Restrooms:"WC",Counter:"KIOSK",Market:"MARKET"}[b.name];d(w,b.x,b.z,b.name==="Counter"?.62:.9)}let v=i.z+i.d/2;_(i.x+i.entry,v,1.24,.2,x);for(let b of a){let w=v+(r.through?4.6:-1.68);_(b,w,2.6,5.08,"#c6d4d4"),d("P",b,w,.9,x)}d("SIGN",l.x,l.z,.53),o.forEach(({x:b,z:w},N)=>d(String(N+1),b,w,.78));let A=r.routes.map(b=>Us(b,.12));function T(b,w,N){h.beginPath();for(let{x:G,z:V}of b)h.lineTo(G,V);h.strokeStyle=w,h.lineWidth=N,h.stroke()}let R="#007e60";for(let b of A)T(b,"#b7dbea",2.4);for(let[b,w]of A.entries()){let N=r.lanes?.[b],G=s?s===N?R:"#738e9d":m;(!s||N===s)&&T(w,G,.13);for(let j=8;j<w.length&&!(s&&s!==N||!s&&N?.merge&&b>0&&Math.abs(w[j].angle)>=Math.PI/2);j+=20)S(w[j],()=>{h.fillStyle=G,h.beginPath(),h.moveTo(0,-.52),h.lineTo(.42,.36),h.lineTo(-.42,.36),h.fill()});if(N?.merge){let{x:j,z:J}=Hi(r.routes[b],N.yieldAt+3.95);for(let X=-3;X<=3;X++)_(j+X*.38,J,.25,.23,x)}let V=[[N?"IN "+N.pumpId:"IN",w[0]]];(!N?.merge||b===(s?.route??0))&&V.push(["OUT",w.at(-1)]);for(let[j,{x:J,z:X}]of V)_(J,X+Math.sign(X)*.75,2.7,1.1,G,.27),d(j,J,X+Math.sign(X)*.75,.7)}function I(b,w=!1){let N=b.kind==="queue";S(b,()=>{_(0,0,1.9,4.8,w?R:N?"#ffb438":"#d7e6ed",.36),_(0,-1.1,1.52,.62,x,.12),_(0,1.41,1.46,.38,x,.09);for(let V of[-1,1])_(V*.59,2.23,.49,.12,"#cc524a"),_(V*.59,-2.21,.49,.14,"#ffffff")});let G=b.pumpId?(N?"Q":"P")+b.pumpId:N?"WAIT":"FUEL";d(w?String(s.pumpId):G,b.x,b.z,w?.89:b.pumpId?.76:.54,w?"white":x)}for(let b of r.places){let w=b.kind==="queue";S(b,()=>{_(0,0,2.95,5.32,w?"#ec9829":m,.16),_(0,0,2.72,5.1,w?"#ffe2a4":"white",.09)}),(!s||b.pumpId!==s.pumpId)&&I(b)}if(d("WALK",c*(1.68-t/2),e/2+.73,.51,x),s){let b=r.routes[s.route],w=Vc(b),N=document.createElement("canvas");N.width=u.width,N.height=u.height,N.getContext("2d").drawImage(u,0,0),u.seek=G=>{let V=G*w,j=V<s.queueAt?"Approach":V<s.fuelAt?"Pull in":"Exit";for(let[J,X]of[[s.queueAt,"Queue"],[s.fuelAt,"Fuel"],[s.yieldAt,"Yield"]])J!=null&&Math.abs(V-J)<.48&&(V=J,j=X);return h.save(),h.resetTransform(),h.clearRect(0,0,u.width,u.height),h.drawImage(N,0,0),h.restore(),V>=s.fuelAt&&I(r.places[s.queue]),I(Hi(b,V,r.axleToCenter),!0),j+" \xB7 "+V.toFixed(1)+" / "+w.toFixed(1)+" m"}}return u}var Ns={asymmetry:"Asymmetry",practical:"Practical layout",mix:"Big, medium & small",scale:"Realistic proportions"};function Xn(i){let t=i>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}var If=[["#ffdb8d","#ad5232","#fff1c9","#be4032","#655049"],["#a9d4bd","#505671","#fff5dc","#e65b55","#315768"],["#ffecd2","#984835","#fff9e8","#227577","#36676c"],["#a7c3d7","#39485e","#fff5df","#e4a132","#394e65"],["#e7ac83","#555366","#fff0d1","#397066","#365857"],["#f4da9b","#925036","#fff3d5","#af3426","#655040"]],ja=i=>Math.imul(i,2246822507),Fs=21;function Ka(i){let t=i.holes.slice();for(let e of i.blocks.filter(n=>n.name==="Main"||n.base)){let n=t.filter(c=>c.block===e.name&&c.kind==="window"),s=Math.sign(i.yard.door),r=n.find(c=>c.room==="bathroom")||n.filter(c=>c.face==="back"&&c.u*s>0).sort((c,u)=>s*(u.u-c.u))[0];if(!r)continue;t[t.indexOf(r)]={...r,room:"bathroom",w:1.06,h:.8,y:1.43};let o=Math.sign(r.u),a=o>0?"left":"right",l=n.filter(c=>c.face===a);for(let c of l){let u=3+c.w/2-e.d/2;if(o*c.u>=u)continue;let h=o*u;u+c.w/2+.2<=e.d/2&&t.every(p=>p===c||p.block!==e.name||p.face!==a||Math.abs(p.u-h)>=(c.w+p.w)/2+.4)?t[t.indexOf(c)]={...c,u:h}:t.splice(t.indexOf(c),1)}}return t}function Hc(i,t,e,n=0,s=!1){let r=Xn(t+Math.imul(n,2654435761)),o=Y=>Y[Math.floor(r()*Y.length)],a=Xn(t-ja(e)),l=i.plan({random:r,pick:o,slot:e,batchRandom:a,seed:t,noFence:s});if(l.apartments||l.station)return s&&(l.fenceStyle="none"),l;let[c,u,h,f,p]=l.colors||If[o(i.palettes||[0,1,2,3,4,5])],{w:g,d:x,entry:m,entryDepth:d,bay:S,garage:_,parkingSide:v}=l,A=_||(l.parking==="none"?0:3.5),T=l.estateSheds||l.rearWing&&l.yard.shed?19:l.setback?17:15,R=[g+A+5,x+(l.roofForm?T:13)];i.exits&&Object.assign(l,i.exits(l,R));let I=-v*A/2,b=x/2,w=[],N=[];function G(Y,it,xt,At,_t,E,z="x"){let nt={name:Y,x:it,z:xt,w:At,d:_t,pitch:E,axis:z,h:3.1};return w.push(nt),nt}function V(Y,it,xt,At="window",_t=1.45){N.push({block:Y.name,face:it,u:xt,kind:At,w:_t,h:At==="window"?1.26:At==="garage"?2.4:2.12,y:At==="window"?.91:0})}let j=G("Main",I,0,g,x,l.pitch),J=G("Entry",I+m,b+d/2,3.35,d,.82,"z");V(J,"front",0,"door",1.06);let X=[[m-1.675,m+1.675]];if(S){let Y=G("Bay",I+S.x,b+S.depth/2,S.w,S.depth,.57,"z");V(Y,"front",0,"window",S.w*.58),X.push([S.x-S.w/2,S.x+S.w/2])}let ct=-g/2;for(let[Y,it]of[...X.sort((xt,At)=>xt[0]-At[0]),[g/2,g/2]]){let xt=Y-ct,At=Math.max(1,Math.round(xt/4));if(xt>2)for(let _t=0;_t<At;_t++){let E=ct+xt*(_t+.5)/At,z=_t===(m<ct?0:At-1),nt=l.pictureWindow?At===1?2.15:z?2.85:1.8:2.55;V(j,"front",E,"window",Math.min(nt,xt/At-.95))}ct=it}l.backDoor!==!1?V(j,"back",l.yard?.door??.45,"door",.96):V(j,"back",l.yard?.door??.45,"window",1.05);for(let Y of[-1,1]){if(l.yard){let xt=Y===Math.sign(l.yard.door);V(j,"back",Y*g*(xt?.355:.27),"window",xt?1.24:Math.min(3.1,g*.28)),xt&&Object.assign(N.at(-1),{h:.97,y:1.2})}else V(j,"back",Y*g*.31,"window",2.05);let it=Y===1?"right":"left";_&&Y===v||(V(j,it,-x*.29),V(j,it,x*.29),Y!==v&&l.sideDoor!==!1&&V(j,it,0,"door",.96))}let H=A?I+v*(g+A)/2:null,ft=_?b+l.garageDepth:A?b-4.6:null;if(_){let Y=G("Garage",H,ft-(x+l.garageDepth)/2,_,x+l.garageDepth,.43,"z");V(Y,"front",0,"garage",_-.8),V(Y,v===1?"right":"left",0),V(Y,"back",0)}if(l.rearWing){let{w:Y,depth:it}=l.rearWing,xt=Math.sign(l.yard.door),At=-xt*(g/2-Y/2-.15),_t=G("Rear wing",I-At,-b-it/2,Y,it,.39);for(let E=N.length-1;E>=0;E--){let z=N[E];z.block==="Main"&&z.face==="back"&&Math.abs(z.u-At)<(z.w+Y)/2+.2&&N.splice(E,1)}V(_t,"back",0,"window",Math.min(2.65,Y-.7))}if(l.upper){let Y=l.upper==="full",it=Math.sign(m),xt=G("Upper floor",I+it*(Y?0:g*.11),l.upper==="terrace"?-x*.13:x*.04,g*(Y?.93:.68),x*(Y?.87:.59),l.pitch);xt.base=3.1,xt.h=2.76;for(let At of["front","back","left","right"]){let _t=["front","back"].includes(At)?xt.w:xt.d,E=Math.floor(_t/2.8);for(let z=0;z<E;z++)V(xt,At,_t*((z+.5)/E-.5),"window",1.3)}}let Z={...l,x:I,blocks:w,holes:N,intervals:X,parkX:H,parkZ:ft,plot:R,palette:{wall:c,roof:u,trim:h,accent:f,shutter:p},details:[]};if(l.setback){let Y=Math.sign(m),it=Z.plot[1]/2,xt=-Y*(Z.plot[0]/2-2.15);Z.frontYard={shedX:xt,shedZ:it-2.45}}if(l.estateSheds){let[Y,it]=Z.plot,xt=[-Math.sign(m),Math.sign(m)];Z.sheds=l.estateSheds.map((At,_t)=>{let E=_t===0&&l.frontEstateShed;return{style:At,side:xt[_t],x:xt[_t]*(Y/2-2.5),z:(E?1:-1)*(it/2-2.6)}})}return l.yard&&(Z.holes=Ka(Z)),i.finish?.(Z,{random:r,pick:o}),s&&(Z.fenceStyle="none"),Z}var oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Ol=1,vh=2;var Bl=1,ko=2,Rn=3,On=0,Ve=1,Ge=2,kn=0,Si=1,kl=2,zl=3,Vl=4,Mh=5,ti=100,bh=101,Sh=102,wh=103,Eh=104,Th=200,Ah=201,Ch=202,Rh=203,co=204,ho=205,Ph=206,Ih=207,Dh=208,Lh=209,Uh=210,Nh=211,Fh=212,Oh=213,Bh=214,zo=0,Vo=1,Go=2,wi=3,Ho=4,Wo=5,Xo=6,qo=7,Gl=0,kh=1,zh=2,zn=0,Vh=1,Gh=2,Hh=3,Wh=4,Xh=5,qh=6,Yh=7;var Hl=300,Di=301,Li=302,Yo=303,Zo=304,Cr=306,rs=1e3,Qn=1001,uo=1002,Ze=1003,Zh=1004;var Rr=1005;var xn=1006,Jo=1007;var li=1008;var bn=1009,Wl=1010,Xl=1011,ys=1012,$o=1013,ci=1014,Sn=1015,vs=1016,jo=1017,Ko=1018,Ms=1020,ql=35902,Yl=35899,Zl=1021,Jl=1022,dn=1023,os=1026,bs=1027,Qo=1028,ta=1029,$l=1030,ea=1031;var na=1033,Pr=33776,Ir=33777,Dr=33778,Lr=33779,ia=35840,sa=35841,ra=35842,oa=35843,aa=36196,la=37492,ca=37496,ha=37808,ua=37809,fa=37810,da=37811,pa=37812,ma=37813,ga=37814,_a=37815,xa=37816,ya=37817,va=37818,Ma=37819,ba=37820,Sa=37821,wa=36492,Ea=36494,Ta=36495,Aa=36283,Ca=36284,Ra=36285,Pa=36286;var Js=2300,fo=2301,lo=2302,El=2400,Tl=2401,Al=2402;var Jh=3200,$h=3201;var jl=0,jh=1,Vn="",Re="srgb",Ei="srgb-linear",$s="linear",re="srgb";var Mi=7680;var Cl=519,Kh=512,Qh=513,tu=514,Kl=515,eu=516,nu=517,iu=518,su=519,Rl=35044;var Ql="300 es",_n=2e3,js=2001;var En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,Xs=Math.PI/180,as=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function tc(i,t){return(i%t+t)%t}function Df(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lf(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function Uf(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function Nf(i,t=1){return t-Math.abs(tc(i,t*2)-t)}function Ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kf(i,t){return i+Math.random()*(t-i)}function zf(i){return i*(.5-Math.random())}function Vf(i){i!==void 0&&(Wc=i);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gf(i){return i*Xs}function Hf(i){return i*as}function Wf(i){return(i&i-1)===0&&i!==0}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ec={DEG2RAD:Xs,RAD2DEG:as,generateUUID:Ui,clamp:Jt,euclideanModulo:tc,mapLinear:Df,inverseLerp:Lf,lerp:qs,damp:Uf,pingpong:Nf,smoothstep:Ff,smootherstep:Of,randInt:Bf,randFloat:kf,randFloatSpread:zf,seededRandom:Vf,degToRad:Gf,radToDeg:Hf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Yf,normalize:ke,denormalize:is},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*x,S=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let A=Math.sqrt(_),T=Math.atan2(A,d*S);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let v=a*S;if(l=l*m+f*v,c=c*m+p*v,u=u*m+g*v,h=h*m+x*v,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*p-c*f,t[e+1]=l*g+u*f+c*h-a*p,t[e+2]=c*g+u*p+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new q,Xc=new fn,Zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],S=s[1],_=s[4],v=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*x+a*S+l*A,r[3]=o*m+a*_+l*T,r[6]=o*d+a*v+l*R,r[1]=c*x+u*S+h*A,r[4]=c*m+u*_+h*T,r[7]=c*d+u*v+h*R,r[2]=f*x+p*S+g*A,r[5]=f*m+p*_+g*T,r[8]=f*d+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,g=e*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Zt;function nc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=Ks("canvas");return i.style.display="block",i}var qc={};function ls(i){i in qc||(qc[i]=!0,console.warn(i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var ee=Zf();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wi,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=Ks("canvas")),Wi.width=t.width,Wi.height=t.height;let s=Wi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $f=0,nl=new q,ze=class i extends En{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=xn,o=li,a=dn,l=bn,c=i.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ui(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Hl;ze.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,A=(d+1)/2,T=(u+f)/4,R=(h+x)/4,I=(g+m)/4;return _>v&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends En{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Vr.subVectors(this.max,Os),Xi.subVectors(t.a,Os),qi.subVectors(t.b,Os),Yi.subVectors(t.c,Os),qn.subVectors(qi,Xi),Yn.subVectors(Yi,qi),_i.subVectors(Xi,Yi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-_i.z,_i.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,_i.z,0,-_i.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-_i.y,_i.x,0];return!il(e,Xi,qi,Yi,Vr)||(e=[1,0,0,0,1,0,0,0,1],!il(e,Xi,qi,Yi,Vr))?!1:(Gr.crossVectors(qn,Yn),e=[Gr.x,Gr.y,Gr.z],il(e,Xi,qi,Yi,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new q,new q,new q,new q,new q,new q,new q,new q],pn=new q,zr=new An,Xi=new q,qi=new q,Yi=new q,qn=new q,Yn=new q,_i=new q,Os=new q,Vr=new q,Gr=new q,xi=new q;function il(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var jf=new An,Bs=new q,sl=new q,ei=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(sl)),this.expandByPoint(Bs.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dn=new q,rl=new q,Hr=new q,Zn=new q,ol=new q,Wr=new q,al=new q,Ti=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=Zn.dot(this.direction),l=-Zn.dot(Hr),c=Zn.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rl).addScaledVector(Hr,f),p}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){ol.subVectors(e,t),Wr.subVectors(n,t),al.crossVectors(ol,Wr);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,t);let l=a*this.direction.dot(Wr.crossVectors(Zn,Wr));if(l<0)return null;let c=a*this.direction.dot(ol.cross(Zn));if(c<0||l+c>o)return null;let u=-a*Zn.dot(al);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,Qf)}lookAt(t,e,n){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Jn.crossVectors(n,Qe),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Jn.crossVectors(n,Qe)),Jn.normalize(),Xr.crossVectors(Qe,Jn),s[0]=Jn.x,s[4]=Xr.x,s[8]=Qe.x,s[1]=Jn.y,s[5]=Xr.y,s[9]=Qe.y,s[2]=Jn.z,s[6]=Xr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],S=n[3],_=n[7],v=n[11],A=n[15],T=s[0],R=s[4],I=s[8],b=s[12],w=s[1],N=s[5],G=s[9],V=s[13],j=s[2],J=s[6],X=s[10],ct=s[14],H=s[3],ft=s[7],Z=s[11],Y=s[15];return r[0]=o*T+a*w+l*j+c*H,r[4]=o*R+a*N+l*J+c*ft,r[8]=o*I+a*G+l*X+c*Z,r[12]=o*b+a*V+l*ct+c*Y,r[1]=u*T+h*w+f*j+p*H,r[5]=u*R+h*N+f*J+p*ft,r[9]=u*I+h*G+f*X+p*Z,r[13]=u*b+h*V+f*ct+p*Y,r[2]=g*T+x*w+m*j+d*H,r[6]=g*R+x*N+m*J+d*ft,r[10]=g*I+x*G+m*X+d*Z,r[14]=g*b+x*V+m*ct+d*Y,r[3]=S*T+_*w+v*j+A*H,r[7]=S*R+_*N+v*J+A*ft,r[11]=S*I+_*G+v*X+A*Z,r[15]=S*b+_*V+v*ct+A*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+m*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+d*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],S=h*m*c-x*f*c+x*l*p-a*m*p-h*l*d+a*f*d,_=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,v=u*x*c-g*h*c+g*a*p-o*x*p-u*a*d+o*h*d,A=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,T=e*S+n*_+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=S*R,t[1]=(x*f*r-h*m*r-x*s*p+n*m*p+h*s*d-n*f*d)*R,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*R,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*p-n*l*p)*R,t[4]=_*R,t[5]=(u*m*r-g*f*r+g*s*p-e*m*p-u*s*d+e*f*d)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*p+e*l*p)*R,t[8]=v*R,t[9]=(g*h*r-u*x*r-g*n*p+e*x*p+u*n*d-e*h*d)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*R,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*p-e*a*p)*R,t[12]=A*R,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*m+e*h*m)*R,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,g=r*h,x=o*u,m=o*h,d=a*h,S=l*c,_=l*u,v=l*h,A=n.x,T=n.y,R=n.z;return s[0]=(1-(x+d))*A,s[1]=(p+v)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+d))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+_)*R,s[9]=(m-S)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let c=1/r,u=1/o,h=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_n,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===_n)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===js)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_n,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===_n)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===js)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new q,mn=new oe,Kf=new q(0,0,0),Qf=new q(1,1,1),Jn=new q,Xr=new q,Qe=new q,Jc=new oe,$c=new fn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},td=0,jc=new q,Ji=new fn,Ln=new oe,qr=new q,ks=new q,ed=new q,nd=new fn,Kc=new q(1,0,0),Qc=new q(0,1,0),th=new q(0,0,1),eh={type:"added"},id={type:"removed"},$i={type:"childadded",child:null},ll={type:"childremoved",child:null},Ne=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new yn,n=new fn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ks,qr,this.up):Ln.lookAt(qr,ks,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(id),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new q(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new q,Un=new q,cl=new q,Nn=new q,ji=new q,Ki=new q,nh=new q,hl=new q,ul=new q,fl=new q,dl=new se,pl=new se,ml=new se,Kn=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Un.subVectors(n,e),cl.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Un),l=gn.dot(cl),c=Un.dot(Un),u=Un.dot(cl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return dl.setScalar(0),pl.setScalar(0),ml.setScalar(0),dl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,n),ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dl,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Un.subVectors(t,e),gn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),gn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ji.subVectors(s,n),Ki.subVectors(r,n),hl.subVectors(t,n);let l=ji.dot(hl),c=Ki.dot(hl);if(l<=0&&c<=0)return e.copy(n);ul.subVectors(t,s);let u=ji.dot(ul),h=Ki.dot(ul);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ji,o);fl.subVectors(t,r);let p=ji.dot(fl),g=Ki.dot(fl);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ki,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return nh.subVectors(r,s),a=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(nh,a);let d=1/(m+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(ji,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=tc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gl(o,r,t+1/3),this.g=gl(o,r,t),this.b=gl(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ee.workingToColorSpace(Ue.copy(this),t),Math.round(Jt(Ue.r*255,0,255))*65536+Math.round(Jt(Ue.g*255,0,255))*256+Math.round(Jt(Ue.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Re){ee.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Yr);let n=qs($n.h,Yr.h,e),s=qs($n.s,Yr.s,e),r=qs($n.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new jt;jt.NAMES=au;var sd=0,ni=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=Si,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new q,Zr=new Lt,rd=0,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}};var tr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},od=0,un=new oe,_l=new Ne,Qi=new q,tn=new An,zs=new An,Ce=new q,we=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nc(t)?er:tr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(tn.min,zs.min),tn.expandByPoint(Ce),Ce.addVectors(tn.max,zs.max),tn.expandByPoint(Ce)):(tn.expandByPoint(zs.min),tn.expandByPoint(zs.max))}tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ce.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(t,c),Ce.add(Qi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new q,l[I]=new q;let c=new q,u=new q,h=new q,f=new Lt,p=new Lt,g=new Lt,x=new q,m=new q;function d(I,b,w){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(N),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(N),a[I].add(x),a[b].add(x),a[w].add(x),l[I].add(m),l[b].add(m),l[w].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,b=S.length;I<b;++I){let w=S[I],N=w.start,G=w.count;for(let V=N,j=N+G;V<j;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new q,v=new q,A=new q,T=new q;function R(I){A.fromBufferAttribute(s,I),T.copy(A);let b=a[I];_.copy(b),_.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(T,b);let N=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,b=S.length;I<b;++I){let w=S[I],N=w.start,G=w.count;for(let V=N,j=N+G;V<j;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new Ye(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new oe,yi=new Ti,Jr=new ei,sh=new q,$r=new q,jr=new q,Kr=new q,xl=new q,Qr=new q,rh=new q,to=new q,be=class extends Ne{constructor(t=new we,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(xl.fromBufferAttribute(h,t),o?Qr.addScaledVector(xl,u):Qr.addScaledVector(xl.sub(e),u))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Jr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Jr,sh)===null||yi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),yi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=S,A=_;v<A;v+=3){let T=a.getX(v),R=a.getX(v+1),I=a.getX(v+2);s=eo(this,d,t,n,c,u,h,T,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let S=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=eo(this,o,t,n,c,u,h,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=S,A=_;v<A;v+=3){let T=v,R=v+1,I=v+2;s=eo(this,d,t,n,c,u,h,T,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let S=m,_=m+1,v=m+2;s=eo(this,o,t,n,c,u,h,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ad(i,t,e,n,s,r,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===On,a),l===null)return null;to.copy(a),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$r),i.getVertexPosition(l,jr),i.getVertexPosition(c,Kr);let u=ad(i,t,e,n,$r,jr,Kr,rh);if(u){let h=new q;Kn.getBarycoord(rh,$r,jr,Kr,h),s&&(u.uv=Kn.getInterpolatedAttribute(s,a,l,c,h,new Lt)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,a,l,c,h,new Lt)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new q,materialIndex:0};Kn.getNormal($r,jr,Kr,f.normal),u.face=f,u.barycoord=h}return u}var Cn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(h,2));function g(x,m,d,S,_,v,A,T,R,I,b){let w=v/R,N=A/I,G=v/2,V=A/2,j=T/2,J=R+1,X=I+1,ct=0,H=0,ft=new q;for(let Z=0;Z<X;Z++){let Y=Z*N-V;for(let it=0;it<J;it++){let xt=it*w-G;ft[x]=xt*S,ft[m]=Y*_,ft[d]=j,c.push(ft.x,ft.y,ft.z),ft[x]=0,ft[m]=0,ft[d]=T>0?1:-1,u.push(ft.x,ft.y,ft.z),h.push(it/R),h.push(1-Z/I),ct+=1}}for(let Z=0;Z<I;Z++)for(let Y=0;Y<R;Y++){let it=f+Y+J*Z,xt=f+Y+J*(Z+1),At=f+(Y+1)+J*(Z+1),_t=f+(Y+1)+J*Z;l.push(it,xt,_t),l.push(xt,At,_t),H+=6}a.addGroup(p,H,b),p+=H,f+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function ld(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ic(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var lu={clone:Ni,merge:Fe},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},nr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new q,oh=new Lt,ah=new Lt,Pe=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,oh,ah),e.subVectors(ah,oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,_o=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(ts,es,t,e);s.layers=this.layers,this.add(s);let r=new Pe(ts,es,t,e);r.layers=this.layers,this.add(r);let o=new Pe(ts,es,t,e);o.layers=this.layers,this.add(o);let a=new Pe(ts,es,t,e);a.layers=this.layers,this.add(a);let l=new Pe(ts,es,t,e);l.layers=this.layers,this.add(l);let c=new Pe(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ir=class extends ze{constructor(t=[],e=Di,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xo=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cn(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:kn});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=xn),new _o(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qt=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},ud={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var sr=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yo=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,u=Ze,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new oe,lh=new oe,no=[],ch=new An,fd=new oe,Vs=new be,Gs=new ei,or=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),ch.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Gs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),lh.multiplyMatrices(n,ns),Vs.matrixWorld=lh,Vs.raycast(t,no);for(let o=0,a=no.length;o<a;o++){let l=no[o];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,Qo,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yl=new q,dd=new q,pd=new Zt,qe=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yl.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pd.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new ei,md=new Lt(.5,.5),io=new q,fs=class{constructor(t=new qe,e=new qe,n=new qe,s=new qe,r=new qe,o=new qe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],S=r[12],_=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,p-u,d-g,A-S).normalize(),s[1].setComponents(c+o,p+u,d+g,A+S).normalize(),s[2].setComponents(c+a,p+h,d+x,A+_).normalize(),s[3].setComponents(c-a,p-h,d-x,A-_).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,d-m,A-v).normalize();else if(s[4].setComponents(c-l,p-f,d-m,A-v).normalize(),e===_n)s[5].setComponents(c+l,p+f,d+m,A+v).normalize();else if(e===js)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);let e=md.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ai=class extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ar=class extends ze{constructor(t,e,n=ci,s,r,o,a=Ze,l=Ze,c,u=os,h=1){if(u!==os&&u!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lr=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mn=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,x=[],m=n/2,d=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function S(){let v=new q,A=new q,T=0,R=(e-t)/n;for(let I=0;I<=r;I++){let b=[],w=I/r,N=w*(e-t)+t;for(let G=0;G<=s;G++){let V=G/s,j=V*l+a,J=Math.sin(j),X=Math.cos(j);A.x=N*J,A.y=-w*n+m,A.z=N*X,h.push(A.x,A.y,A.z),v.set(J,R,X).normalize(),f.push(v.x,v.y,v.z),p.push(V,1-w),b.push(g++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let w=x[b][I],N=x[b+1][I],G=x[b+1][I+1],V=x[b][I+1];(t>0||b!==0)&&(u.push(w,N,V),T+=3),(e>0||b!==r-1)&&(u.push(N,G,V),T+=3)}c.addGroup(d,T,0),d+=T}function _(v){let A=g,T=new Lt,R=new q,I=0,b=v===!0?t:e,w=v===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;let N=g;for(let G=0;G<=s;G++){let j=G/s*l+a,J=Math.cos(j),X=Math.sin(j);R.x=b*X,R.y=m*w,R.z=b*J,h.push(R.x,R.y,R.z),f.push(0,w,0),T.x=J*.5+.5,T.y=X*.5*w+.5,p.push(T.x,T.y),g++}for(let G=0;G<s;G++){let V=A+G,j=N+G;v===!0?u.push(j,j+1,V):u.push(j+1,j,V),I+=3}c.addGroup(d,I,v===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vo=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let _=new q,v=new q,A=new q;for(let T=0;T<e.length;T+=3)p(e[T+0],_),p(e[T+1],v),p(e[T+2],A),l(_,v,A,S)}function l(S,_,v,A){let T=A+1,R=[];for(let I=0;I<=T;I++){R[I]=[];let b=S.clone().lerp(v,I/T),w=_.clone().lerp(v,I/T),N=T-I;for(let G=0;G<=N;G++)G===0&&I===T?R[I][G]=b:R[I][G]=b.clone().lerp(w,G/N)}for(let I=0;I<T;I++)for(let b=0;b<2*(T-I)-1;b++){let w=Math.floor(b/2);b%2===0?(f(R[I][w+1]),f(R[I+1][w]),f(R[I][w])):(f(R[I][w+1]),f(R[I+1][w+1]),f(R[I+1][w]))}}function c(S){let _=new q;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let S=new q;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let v=m(S)/2/Math.PI+.5,A=d(S)/Math.PI+.5;o.push(v,1-A)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){let _=o[S+0],v=o[S+2],A=o[S+4],T=Math.max(_,v,A),R=Math.min(_,v,A);T>.9&&R<.1&&(_<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),A<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,_){let v=S*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let S=new q,_=new q,v=new q,A=new q,T=new Lt,R=new Lt,I=new Lt;for(let b=0,w=0;b<r.length;b+=9,w+=6){S.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),A.copy(S).add(_).add(v).divideScalar(3);let N=m(A);x(T,w+0,S,N),x(R,w+2,_,N),x(I,w+4,v,N)}}function x(S,_,v,A){A<0&&S.x===1&&(o[_]=S.x-1),v.x===0&&v.z===0&&(o[_]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},cr=class i extends vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],o=[],a=new q,l=new oe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ds=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mo=class extends ds{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var so=new q,vl=new sc,Ml=new sc,bl=new sc,Ci=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),c=so);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=so),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),vl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Ml.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),bl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ml.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),bl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),bl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gd(i,t){let e=1-i;return e*e*t}function _d(i,t){return 2*(1-i)*i*t}function xd(i,t){return i*i*t}function Ys(i,t,e,n){return gd(i,t)+_d(i,e)+xd(i,n)}function yd(i,t){let e=1-i;return e*e*e*t}function vd(i,t){let e=1-i;return 3*e*e*i*t}function Md(i,t){return 3*(1-i)*i*i*t}function bd(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return yd(i,t)+vd(i,e)+Md(i,n)+bd(i,s)}var hr=class extends en{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,s.x,r.x,o.x,a.x),Zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends en{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,s.x,r.x,o.x,a.x),Zs(t,s.y,r.y,o.y,a.y),Zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ur=class extends en{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends en{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends en{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ys(t,s.x,r.x,o.x),Ys(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends en{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ys(t,s.x,r.x,o.x),Ys(t,s.y,r.y,o.y),Ys(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(hh(a,l.x,c.x,u.x,h.x),hh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},wo=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:Ci,CubicBezierCurve:hr,CubicBezierCurve3:bo,EllipseCurve:ds,LineCurve:ur,LineCurve3:So,QuadraticBezierCurve:fr,QuadraticBezierCurve3:dr,SplineCurve:pr}),Eo=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wo[s.type]().fromJSON(s))}return this}},mr=class extends Eo{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ur(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fr(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new hr(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ds(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ps=class extends mr{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mr().fromJSON(s))}return this}};function Sd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Cd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return gr(r,o,e,a,l,c,0),o}function cu(i,t,e,n,s){let r;if(s===kd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=uh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=uh(o/n|0,i[o],i[o+1],r);return r&&ms(r,r.next)&&(xr(r),r=r.next),r}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ms(e,e.next)||_e(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ld(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ed(i,n,s,r):wd(i)){t.push(l.i,i.i,c.i),xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Td(Ri(i),t),gr(i,t,e,n,s,r,2)):o===2&&Ad(i,t,e,n,s,r):gr(Ri(i),t,e,n,s,r,1);break}}}function wd(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Ws(s,a,r,l,o,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ed(i,t,e,n){let s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),d=Pl(p,g,t,e,n),S=Pl(x,m,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=d&&v&&v.z<=S;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ws(a,u,l,h,c,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ws(a,u,l,h,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ws(a,u,l,h,c,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=S;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ws(a,u,l,h,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Td(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ms(n,s)&&uu(n,e,e.next,s)&&_r(n,s)&&_r(s,n)&&(t.push(n.i,e.i,s.i),xr(e),xr(e.next),e=i=s),e=e.next}while(e!==i);return Ri(e)}function Ad(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fd(o,a)){let l=fu(o,a);o=Ri(o,o.next),l=Ri(l,l.next),gr(o,t,e,n,s,r,0),gr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nd(c))}s.sort(Rd);for(let r=0;r<s.length;r++)e=Pd(s[r],e);return e}function Rd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Pd(i,t){let e=Id(i,t);if(!e)return t;let n=fu(e,i);return Ri(n,n.next),Ri(e,e.next)}function Id(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ms(i,e))return e;do{if(ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);_r(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Dd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Dd(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Ld(i,t,e,n){let s=i;do s.z===0&&(s.z=Pl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ud(s)}function Ud(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Pl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ws(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hu(i,t,e,n,s,r,o,a)}function Fd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Od(i,t)&&(_r(i,t)&&_r(t,i)&&Bd(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||ms(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ms(i,t){return i.x===t.x&&i.y===t.y}function uu(i,t,e,n){let s=oo(_e(i,t,e)),r=oo(_e(i,t,n)),o=oo(_e(e,n,i)),a=oo(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||o===0&&ro(e,i,n)||a===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function Od(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _r(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Bd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fu(i,t){let e=Il(i.i,i.x,i.y),n=Il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uh(i,t,e,n){let s=Il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Dl=class{static triangulate(t,e,n=2){return Sd(t,e,n)}},bi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fh(t),dh(n,t);let o=t.length;e.forEach(fh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,dh(n,e[l]);let a=Dl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yr=class i extends we{constructor(t=new ps([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:zd,_,v=!1,A,T,R,I;d&&(_=d.getSpacedPoints(u),v=!0,f=!1,A=d.computeFrenetFrames(u,!1),T=new q,R=new q,I=new q),f||(m=0,p=0,g=0,x=0);let b=a.extractPoints(c),w=b.shape,N=b.holes;if(!bi.isClockWise(w)){w=w.reverse();for(let ht=0,Q=N.length;ht<Q;ht++){let $=N[ht];bi.isClockWise($)&&(N[ht]=$.reverse())}}function V(ht){let $=10000000000000001e-36,lt=ht[0];for(let gt=1;gt<=ht.length;gt++){let vt=gt%ht.length,Tt=ht[vt],Rt=Tt.x-lt.x,Nt=Tt.y-lt.y,F=Rt*Rt+Nt*Nt,C=Math.max(Math.abs(Tt.x),Math.abs(Tt.y),Math.abs(lt.x),Math.abs(lt.y)),rt=$*C*C;if(F<=rt){ht.splice(vt,1),gt--;continue}lt=Tt}}V(w),N.forEach(V);let j=N.length,J=w;for(let ht=0;ht<j;ht++){let Q=N[ht];w=w.concat(Q)}function X(ht,Q,$){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Q,$)}let ct=w.length;function H(ht,Q,$){let lt,gt,vt,Tt=ht.x-Q.x,Rt=ht.y-Q.y,Nt=$.x-ht.x,F=$.y-ht.y,C=Tt*Tt+Rt*Rt,rt=Tt*F-Rt*Nt;if(Math.abs(rt)>Number.EPSILON){let Mt=Math.sqrt(C),Ct=Math.sqrt(Nt*Nt+F*F),Et=Q.x-Rt/Mt,zt=Q.y+Tt/Mt,It=$.x-F/Ct,W=$.y+Nt/Ct,y=((It-Et)*F-(W-zt)*Nt)/(Tt*F-Rt*Nt);lt=Et+Tt*y-ht.x,gt=zt+Rt*y-ht.y;let M=lt*lt+gt*gt;if(M<=2)return new Lt(lt,gt);vt=Math.sqrt(M/2)}else{let Mt=!1;Tt>Number.EPSILON?Nt>Number.EPSILON&&(Mt=!0):Tt<-Number.EPSILON?Nt<-Number.EPSILON&&(Mt=!0):Math.sign(Rt)===Math.sign(F)&&(Mt=!0),Mt?(lt=-Rt,gt=Tt,vt=Math.sqrt(C)):(lt=Tt,gt=Rt,vt=Math.sqrt(C/2))}return new Lt(lt/vt,gt/vt)}let ft=[];for(let ht=0,Q=J.length,$=Q-1,lt=ht+1;ht<Q;ht++,$++,lt++)$===Q&&($=0),lt===Q&&(lt=0),ft[ht]=H(J[ht],J[$],J[lt]);let Z=[],Y,it=ft.concat();for(let ht=0,Q=j;ht<Q;ht++){let $=N[ht];Y=[];for(let lt=0,gt=$.length,vt=gt-1,Tt=lt+1;lt<gt;lt++,vt++,Tt++)vt===gt&&(vt=0),Tt===gt&&(Tt=0),Y[lt]=H($[lt],$[vt],$[Tt]);Z.push(Y),it=it.concat(Y)}let xt;if(m===0)xt=bi.triangulateShape(J,N);else{let ht=[],Q=[];for(let $=0;$<m;$++){let lt=$/m,gt=p*Math.cos(lt*Math.PI/2),vt=g*Math.sin(lt*Math.PI/2)+x;for(let Tt=0,Rt=J.length;Tt<Rt;Tt++){let Nt=X(J[Tt],ft[Tt],vt);mt(Nt.x,Nt.y,-gt),lt===0&&ht.push(Nt)}for(let Tt=0,Rt=j;Tt<Rt;Tt++){let Nt=N[Tt];Y=Z[Tt];let F=[];for(let C=0,rt=Nt.length;C<rt;C++){let Mt=X(Nt[C],Y[C],vt);mt(Mt.x,Mt.y,-gt),lt===0&&F.push(Mt)}lt===0&&Q.push(F)}}xt=bi.triangulateShape(ht,Q)}let At=xt.length,_t=g+x;for(let ht=0;ht<ct;ht++){let Q=f?X(w[ht],it[ht],_t):w[ht];v?(R.copy(A.normals[0]).multiplyScalar(Q.x),T.copy(A.binormals[0]).multiplyScalar(Q.y),I.copy(_[0]).add(R).add(T),mt(I.x,I.y,I.z)):mt(Q.x,Q.y,0)}for(let ht=1;ht<=u;ht++)for(let Q=0;Q<ct;Q++){let $=f?X(w[Q],it[Q],_t):w[Q];v?(R.copy(A.normals[ht]).multiplyScalar($.x),T.copy(A.binormals[ht]).multiplyScalar($.y),I.copy(_[ht]).add(R).add(T),mt(I.x,I.y,I.z)):mt($.x,$.y,h/u*ht)}for(let ht=m-1;ht>=0;ht--){let Q=ht/m,$=p*Math.cos(Q*Math.PI/2),lt=g*Math.sin(Q*Math.PI/2)+x;for(let gt=0,vt=J.length;gt<vt;gt++){let Tt=X(J[gt],ft[gt],lt);mt(Tt.x,Tt.y,h+$)}for(let gt=0,vt=N.length;gt<vt;gt++){let Tt=N[gt];Y=Z[gt];for(let Rt=0,Nt=Tt.length;Rt<Nt;Rt++){let F=X(Tt[Rt],Y[Rt],lt);v?mt(F.x,F.y+_[u-1].y,_[u-1].x+$):mt(F.x,F.y,h+$)}}}E(),z();function E(){let ht=s.length/3;if(f){let Q=0,$=ct*Q;for(let lt=0;lt<At;lt++){let gt=xt[lt];B(gt[2]+$,gt[1]+$,gt[0]+$)}Q=u+m*2,$=ct*Q;for(let lt=0;lt<At;lt++){let gt=xt[lt];B(gt[0]+$,gt[1]+$,gt[2]+$)}}else{for(let Q=0;Q<At;Q++){let $=xt[Q];B($[2],$[1],$[0])}for(let Q=0;Q<At;Q++){let $=xt[Q];B($[0]+ct*u,$[1]+ct*u,$[2]+ct*u)}}n.addGroup(ht,s.length/3-ht,0)}function z(){let ht=s.length/3,Q=0;nt(J,Q),Q+=J.length;for(let $=0,lt=N.length;$<lt;$++){let gt=N[$];nt(gt,Q),Q+=gt.length}n.addGroup(ht,s.length/3-ht,1)}function nt(ht,Q){let $=ht.length;for(;--$>=0;){let lt=$,gt=$-1;gt<0&&(gt=ht.length-1);for(let vt=0,Tt=u+m*2;vt<Tt;vt++){let Rt=ct*vt,Nt=ct*(vt+1),F=Q+lt+Rt,C=Q+gt+Rt,rt=Q+gt+Nt,Mt=Q+lt+Nt;ut(F,C,rt,Mt)}}}function mt(ht,Q,$){l.push(ht),l.push(Q),l.push($)}function B(ht,Q,$){wt(ht),wt(Q),wt($);let lt=s.length/3,gt=S.generateTopUV(n,s,lt-3,lt-2,lt-1);D(gt[0]),D(gt[1]),D(gt[2])}function ut(ht,Q,$,lt){wt(ht),wt(Q),wt(lt),wt(Q),wt($),wt(lt);let gt=s.length/3,vt=S.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);D(vt[0]),D(vt[1]),D(vt[3]),D(vt[1]),D(vt[2]),D(vt[3])}function wt(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function D(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wo[s.type]().fromJSON(s)),new i(n,t.options)}},zd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Lt(r,o),new Lt(a,l),new Lt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-h),new Lt(f,1-g),new Lt(x,1-d)]:[new Lt(a,1-l),new Lt(u,1-h),new Lt(p,1-g),new Lt(m,1-d)]}};function Vd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pi=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let S=d*f-o;for(let _=0;_<c;_++){let v=_*h-r;g.push(v,-S,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){let _=S+c*d,v=S+c*(d+1),A=S+1+c*(d+1),T=S+1+c*d;p.push(_,v,T),p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new q,f=new q,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let S=[],_=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let T=A/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-_),S.push(c++)}u.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let _=u[d][S+1],v=u[d][S],A=u[d+1][S],T=u[d+1][S+1];(d!==0||o>0)&&p.push(_,v,T),(d!==n-1||l<Math.PI)&&p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gs=class i extends we{constructor(t=new dr(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new Lt,u=new q,h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),S(),d()}function m(_){u=t.getPointAt(_/e,u);let v=o.normals[_],A=o.binormals[_];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,I=Math.sin(R),b=-Math.cos(R);l.x=b*v.x+I*A.x,l.y=b*v.y+I*A.y,l.z=b*v.z+I*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let A=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),R=(s+1)*_+v,I=(s+1)*(_-1)+v;g.push(A,T,I),g.push(T,R,I)}}function S(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ii=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var To=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,a=2*e-n;break;case Al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:o=t,l=2*n-e;break;case Al:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+S*o[c+A]+_*o[l+A]+v*o[h+A];return r}},Ro=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Po=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Gd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=fo;var si=class extends nn{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Js;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="color";var Do=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="number";var Lo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends nn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Js;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var No=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},du=new No,Fo=class{constructor(t){this.manager=t!==void 0?t:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},br=class extends _s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new oe,ph=new q,mh=new q,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gh=new oe,Hs=new q,wl=new q,Ll=class extends Oo{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),wl.copy(n.position),wl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wl),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}},Sr=class extends _s{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},wr=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends Oo{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends _s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bo=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rc="\\[\\]\\.:\\/",Hd=new RegExp("["+rc+"]","g"),oc="[^"+rc+"]",Wd="[^"+rc.replace("\\.","")+"]",Xd=/((?:WC+[\/:])*)/.source.replace("WC",oc),qd=/(WCOD+)?/.source.replace("WCOD",Wd),Yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),Jd=new RegExp("^"+Xd+qd+Yd+Zd+"$"),$d=["material","materials","bones","map"],Nl=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(t){let e=Jd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$d.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Nl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var _h=new oe,Tr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ti(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Fl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fl(t[s],this,n,e);return n.sort(xh),n}};function xh(i,t){return i.distance-t.distance}function Fl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fl(r[o],t,e,!0)}}var xs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ar=class extends En{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ac(i,t,e,n){let s=jd(n);switch(e){case Zl:return i*t;case Qo:return i*t/s.components*s.byteLength;case ta:return i*t/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case ea:return i*t*2/s.components*s.byteLength;case Jl:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case na:return i*t*4/s.components*s.byteLength;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:case oa:return Math.max(i,16)*Math.max(t,8)/4;case ia:case ra:return Math.max(i,8)*Math.max(t,8)/2;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Ea:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(i){switch(i){case bn:case Wl:return{byteLength:1,components:1};case ys:case Xl:case vs:return{byteLength:2,components:1};case jo:case Ko:return{byteLength:2,components:4};case ci:case $o:case Sn:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ou(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qd(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,og=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ag=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:xp,color_fragment:yp,color_pars_fragment:vp,color_pars_vertex:Mp,color_vertex:bp,common:Sp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ap,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Pp,colorspace_pars_fragment:Ip,envmap_fragment:Dp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Fp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:kp,fog_pars_fragment:zp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:$p,lights_physical_fragment:jp,lights_physical_pars_fragment:Kp,lights_fragment_begin:Qp,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:fm,morphcolor_vertex:dm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:_m,normal_fragment_maps:xm,normal_pars_fragment:ym,normal_pars_vertex:vm,normal_vertex:Mm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Cm,premultiplied_alpha_fragment:Rm,project_vertex:Pm,dithering_fragment:Im,dithering_pars_fragment:Dm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:zm,skinning_vertex:Vm,skinnormal_vertex:Gm,specularmap_fragment:Hm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:jm,worldpos_vertex:Km,background_vert:Qm,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:og,distanceRGBA_vert:ag,distanceRGBA_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:_g,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:vg,meshphong_vert:Mg,meshphong_frag:bg,meshphysical_vert:Sg,meshphysical_frag:wg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Cg,shadow_vert:Rg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Dg},Ft={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Pn={basic:{uniforms:Fe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Fe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Fe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Fe([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Fe([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Fe([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Fe([Ft.points,Ft.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Fe([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Fe([Ft.common,Ft.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Fe([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Fe([Ft.sprite,Ft.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Fe([Ft.common,Ft.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Fe([Ft.lights,Ft.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Pn.physical={uniforms:Fe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ia={r:0,b:0,g:0},Fi=new yn,Lg=new oe;function Ug(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,A=g(_);A===null?d(a,l):A&&A.isColor&&(d(A,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===Cr)?(u===void 0&&(u=new be(new Cn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ni(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(Fi)),u.material.toneMapped=ee.getTransfer(A.colorSpace)!==re,(h!==A||f!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,p=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new be(new Pi(2,2),new vn({name:"BackgroundMaterial",uniforms:Ni(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(A.colorSpace)!==re,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(Ia,ic(i)),n.buffers.color.setClear(Ia.r,Ia.g,Ia.b,v,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m,dispose:S}}function Ng(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,N,G,V,j){let J=!1,X=h(V,G,N);r!==X&&(r=X,c(r.object)),J=p(w,V,G,j),J&&g(w,V,G,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(w,N,G,V),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,N,G){let V=G.wireframe===!0,j=n[w.id];j===void 0&&(j={},n[w.id]=j);let J=j[N.id];J===void 0&&(J={},j[N.id]=J);let X=J[V];return X===void 0&&(X=f(l()),J[V]=X),X}function f(w){let N=[],G=[],V=[];for(let j=0;j<e;j++)N[j]=0,G[j]=0,V[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:V,object:w,attributes:{},index:null}}function p(w,N,G,V){let j=r.attributes,J=N.attributes,X=0,ct=G.getAttributes();for(let H in ct)if(ct[H].location>=0){let Z=j[H],Y=J[H];if(Y===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),Z===void 0||Z.attribute!==Y||Y&&Z.data!==Y.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(w,N,G,V){let j={},J=N.attributes,X=0,ct=G.getAttributes();for(let H in ct)if(ct[H].location>=0){let Z=J[H];Z===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));let Y={};Y.attribute=Z,Z&&Z.data&&(Y.data=Z.data),j[H]=Y,X++}r.attributes=j,r.attributesNum=X,r.index=V}function x(){let w=r.newAttributes;for(let N=0,G=w.length;N<G;N++)w[N]=0}function m(w){d(w,0)}function d(w,N){let G=r.newAttributes,V=r.enabledAttributes,j=r.attributeDivisors;G[w]=1,V[w]===0&&(i.enableVertexAttribArray(w),V[w]=1),j[w]!==N&&(i.vertexAttribDivisor(w,N),j[w]=N)}function S(){let w=r.newAttributes,N=r.enabledAttributes;for(let G=0,V=N.length;G<V;G++)N[G]!==w[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function _(w,N,G,V,j,J,X){X===!0?i.vertexAttribIPointer(w,N,G,j,J):i.vertexAttribPointer(w,N,G,V,j,J)}function v(w,N,G,V){x();let j=V.attributes,J=G.getAttributes(),X=N.defaultAttributeValues;for(let ct in J){let H=J[ct];if(H.location>=0){let ft=j[ct];if(ft===void 0&&(ct==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),ct==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor)),ft!==void 0){let Z=ft.normalized,Y=ft.itemSize,it=t.get(ft);if(it===void 0)continue;let xt=it.buffer,At=it.type,_t=it.bytesPerElement,E=At===i.INT||At===i.UNSIGNED_INT||ft.gpuType===$o;if(ft.isInterleavedBufferAttribute){let z=ft.data,nt=z.stride,mt=ft.offset;if(z.isInstancedInterleavedBuffer){for(let B=0;B<H.locationSize;B++)d(H.location+B,z.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let B=0;B<H.locationSize;B++)m(H.location+B);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let B=0;B<H.locationSize;B++)_(H.location+B,Y/H.locationSize,At,Z,nt*_t,(mt+Y/H.locationSize*B)*_t,E)}else{if(ft.isInstancedBufferAttribute){for(let z=0;z<H.locationSize;z++)d(H.location+z,ft.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let z=0;z<H.locationSize;z++)m(H.location+z);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let z=0;z<H.locationSize;z++)_(H.location+z,Y/H.locationSize,At,Z,Y*_t,Y/H.locationSize*z*_t,E)}}else if(X!==void 0){let Z=X[ct];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(H.location,Z);break;case 3:i.vertexAttrib3fv(H.location,Z);break;case 4:i.vertexAttrib4fv(H.location,Z);break;default:i.vertexAttrib1fv(H.location,Z)}}}}S()}function A(){I();for(let w in n){let N=n[w];for(let G in N){let V=N[G];for(let j in V)u(V[j].object),delete V[j];delete N[G]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let G in N){let V=N[G];for(let j in V)u(V[j].object),delete V[j];delete N[G]}delete n[w.id]}function R(w){for(let N in n){let G=n[N];if(G[w.id]===void 0)continue;let V=G[w.id];for(let j in V)u(V[j].object),delete V[j];delete G[w.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Fg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Sn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qe,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,_=S*4,v=d.clippingState||null;l.value=v,v=u(g,f,_,p);for(let A=0;A!==_;++A)v[A]=e[A];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kg(i){let t=new WeakMap;function e(o,a){return a===Yo?o.mapping=Di:a===Zo&&(o.mapping=Li),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yo||a===Zo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ws=4,pu=[.125,.215,.35,.446,.526,.582],ki=20,lc=new wr,mu=new jt,cc=null,hc=0,uc=0,fc=!1,Bi=(1+Math.sqrt(5))/2,Ss=1/Bi,gu=[new q(-Bi,Ss,0),new q(Bi,Ss,0),new q(-Ss,0,Bi),new q(Ss,0,Bi),new q(0,Bi,-Ss),new q(0,Bi,Ss),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],zg=new q,Ua=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=zg}=r;cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cc,hc,uc),this._renderer.xr.enabled=fc,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Di||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:vs,format:dn,colorSpace:Ei,depthBuffer:!1},s=_u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Gg(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s,r){let l=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(mu),h.toneMapping=zn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Bn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new be(new Cn,x),d=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,d=!0):(x.color.copy(mu),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let A=this._cubeSize;Da(s,v*A,_>2?A:0,A,A),h.setRenderTarget(s),d&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Di||t.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gu[(s-r-1)%gu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new be(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let d=[],S=0;for(let R=0;R<ki;++R){let I=R/x,b=Math.exp(-I*I/2);d.push(b),R===0?S+=b:R<m&&(S+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],A=3*v*(s>_-ws?s-_+ws:0),T=4*(this._cubeSize-v);Da(e,A,T,3*v,2*v),l.setRenderTarget(e),l.render(h,lc)}};function Vg(i){let t=[],e=[],n=[],s=i,r=i-ws+1+pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ws?l=pu[o-i+ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,S=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,I=T>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(b,x*g*T),_.set(f,m*g*T);let w=[T,T,T,T,T,T];v.set(w,d*g*T)}let A=new we;A.setAttribute("position",new Ye(S,x)),A.setAttribute("uv",new Ye(_,m)),A.setAttribute("faceIndex",new Ye(v,d)),t.push(A),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _u(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gg(i,t,e){let n=new Float32Array(ki),s=new q(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function xu(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function yu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yo||l===Zo,u=l===Di||l===Li;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ua(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Ua(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let _=0,v=S.length;_<v;_+=3){let A=S[_+0],T=S[_+1],R=S[_+2];f.push(A,T,T,R,R,A)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,v=S.length/3-1;_<v;_+=3){let A=_+0,T=_+1,R=_+2;f.push(A,T,T,R,R,A)}}else return;let m=new(nc(f)?er:tr)(f,1);m.version=x;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function qg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function h(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*x[S];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,t,e){let n=new WeakMap,s=new se;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*A*4*h),R=new Qs(T,v,A,h);R.type=Sn,R.needsUpdate=!0;let I=_*4;for(let w=0;w<h;w++){let N=m[w],G=d[w],V=S[w],j=v*A*4*w;for(let J=0;J<N.count;J++){let X=J*I;p===!0&&(s.fromBufferAttribute(N,J),T[j+X+0]=s.x,T[j+X+1]=s.y,T[j+X+2]=s.z,T[j+X+3]=0),g===!0&&(s.fromBufferAttribute(G,J),T[j+X+4]=s.x,T[j+X+5]=s.y,T[j+X+6]=s.z,T[j+X+7]=0),x===!0&&(s.fromBufferAttribute(V,J),T[j+X+8]=s.x,T[j+X+9]=s.y,T[j+X+10]=s.z,T[j+X+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new Lt(v,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Bu=new ze,vu=new ar(1,1),ku=new Qs,zu=new go,Vu=new ir,Mu=[],bu=[],Su=new Float32Array(16),wu=new Float32Array(9),Eu=new Float32Array(4);function Ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fa(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function t0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),Te(e,n)}}function e0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;wu.set(n),i.uniformMatrix3fv(this.addr,!1,wu),Te(e,n)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),Te(e,n)}}function i0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function a0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function u0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vu.compareFunction=Kl,r=vu):r=Bu,e.setTexture2D(t||r,s)}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zu,s)}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vu,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ku,s)}function m0(i){switch(i){case 5126:return $g;case 35664:return jg;case 35665:return Kg;case 35666:return Qg;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(i,t){i.uniform1fv(this.addr,t)}function _0(i,t){let e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function x0(i,t){let e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function y0(i,t){let e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function v0(i,t){let e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M0(i,t){let e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b0(i,t){let e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S0(i,t){i.uniform1iv(this.addr,t)}function w0(i,t){i.uniform2iv(this.addr,t)}function E0(i,t){i.uniform3iv(this.addr,t)}function T0(i,t){i.uniform4iv(this.addr,t)}function A0(i,t){i.uniform1uiv(this.addr,t)}function C0(i,t){i.uniform2uiv(this.addr,t)}function R0(i,t){i.uniform3uiv(this.addr,t)}function P0(i,t){i.uniform4uiv(this.addr,t)}function I0(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bu,r[o])}function D0(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zu,r[o])}function L0(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vu,r[o])}function U0(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ku,r[o])}function N0(i){switch(i){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return y0;case 35674:return v0;case 35675:return M0;case 35676:return b0;case 5124:case 35670:return S0;case 35667:case 35671:return w0;case 35668:case 35672:return E0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return U0}}var pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}},mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,t){i.seq.push(t),i.map[t.id]=t}function F0(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tu(e,c===void 0?new pc(a,i,t):new mc(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new gc(a),Tu(e,h)),e=h}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O0=37297,B0=0;function k0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cu=new Zt;function z0(i){ee._getMatrix(Cu,ee.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k0(i.getShaderSource(t),a)}else return r}function V0(i,t){let e=z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G0(i,t){let e;switch(t){case Vh:e="Linear";break;case Gh:e="Reinhard";break;case Hh:e="Cineon";break;case Wh:e="ACESFilmic";break;case qh:e="AgX";break;case Yh:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var La=new q;function H0(){ee.getLuminanceCoefficients(La);let i=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function X0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(Y0,J0)}var Z0=new Map;function J0(i,t){let e=$t[t];if(e===void 0){let n=Z0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace($0,j0)}function j0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ko?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Q0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Di:case Li:t="ENVMAP_TYPE_CUBE";break;case Cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case zh:t="ENVMAP_BLENDING_ADD";break}return t}function n_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function i_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K0(e),c=Q0(e),u=t_(e),h=e_(e),f=n_(e),p=W0(e),g=X0(r),x=s.createProgram(),m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),d.length>0&&(d+=`
`)):(m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),d=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?$t.tonemapping_pars_fragment:"",e.toneMapping!==zn?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,V0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=_c(o),o=Pu(o,e),o=Iu(o,e),a=_c(a),a=Pu(a,e),a=Iu(a,e),o=Du(o),a=Du(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=S+m+o,v=S+d+a,A=Au(s,s.VERTEX_SHADER,_),T=Au(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(A)||"",j=s.getShaderInfoLog(T)||"",J=G.trim(),X=V.trim(),ct=j.trim(),H=!0,ft=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{let Z=Ru(s,A,"vertex"),Y=Ru(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+J+`
`+Z+`
`+Y)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(X===""||ct==="")&&(ft=!1);ft&&(N.diagnostics={runnable:H,programLog:J,vertexShader:{log:X,prefix:m},fragmentShader:{log:ct,prefix:d}})}s.deleteShader(A),s.deleteShader(T),I=new Es(s,x),b=q0(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,O0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var s_=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function r_(i,t,e,n,s,r,o){let a=new hs,l=new xc,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,N,G,V){let j=G.fog,J=V.geometry,X=b.isMeshStandardMaterial?G.environment:null,ct=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),H=ct&&ct.mapping===Cr?ct.image.height:null,ft=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Z=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Y=Z!==void 0?Z.length:0,it=0;J.morphAttributes.position!==void 0&&(it=1),J.morphAttributes.normal!==void 0&&(it=2),J.morphAttributes.color!==void 0&&(it=3);let xt,At,_t,E;if(ft){let kt=Pn[ft];xt=kt.vertexShader,At=kt.fragmentShader}else xt=b.vertexShader,At=b.fragmentShader,l.update(b),_t=l.getVertexShaderID(b),E=l.getFragmentShaderID(b);let z=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),mt=V.isInstancedMesh===!0,B=V.isBatchedMesh===!0,ut=!!b.map,wt=!!b.matcap,D=!!ct,ht=!!b.aoMap,Q=!!b.lightMap,$=!!b.bumpMap,lt=!!b.normalMap,gt=!!b.displacementMap,vt=!!b.emissiveMap,Tt=!!b.metalnessMap,Rt=!!b.roughnessMap,Nt=b.anisotropy>0,F=b.clearcoat>0,C=b.dispersion>0,rt=b.iridescence>0,Mt=b.sheen>0,Ct=b.transmission>0,Et=Nt&&!!b.anisotropyMap,zt=F&&!!b.clearcoatMap,It=F&&!!b.clearcoatNormalMap,W=F&&!!b.clearcoatRoughnessMap,y=rt&&!!b.iridescenceMap,M=rt&&!!b.iridescenceThicknessMap,P=Mt&&!!b.sheenColorMap,k=Mt&&!!b.sheenRoughnessMap,U=!!b.specularMap,et=!!b.specularColorMap,ot=!!b.specularIntensityMap,O=Ct&&!!b.transmissionMap,tt=Ct&&!!b.thicknessMap,yt=!!b.gradientMap,K=!!b.alphaMap,st=b.alphaTest>0,at=!!b.alphaHash,Pt=!!b.extensions,Dt=zn;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Ht={shaderID:ft,shaderType:b.type,shaderName:b.name,vertexShader:xt,fragmentShader:At,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:E,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:B,batchingColor:B&&V._colorsTexture!==null,instancing:mt,instancingColor:mt&&V.instanceColor!==null,instancingMorph:mt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ei,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:wt,envMap:D,envMapMode:D&&ct.mapping,envMapCubeUVHeight:H,aoMap:ht,lightMap:Q,bumpMap:$,normalMap:lt,displacementMap:f&&gt,emissiveMap:vt,normalMapObjectSpace:lt&&b.normalMapType===jh,normalMapTangentSpace:lt&&b.normalMapType===jl,metalnessMap:Tt,roughnessMap:Rt,anisotropy:Nt,anisotropyMap:Et,clearcoat:F,clearcoatMap:zt,clearcoatNormalMap:It,clearcoatRoughnessMap:W,dispersion:C,iridescence:rt,iridescenceMap:y,iridescenceThicknessMap:M,sheen:Mt,sheenColorMap:P,sheenRoughnessMap:k,specularMap:U,specularColorMap:et,specularIntensityMap:ot,transmission:Ct,transmissionMap:O,thicknessMap:tt,gradientMap:yt,opaque:b.transparent===!1&&b.blending===Si&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:st,alphaHash:at,combine:b.combine,mapUv:ut&&x(b.map.channel),aoMapUv:ht&&x(b.aoMap.channel),lightMapUv:Q&&x(b.lightMap.channel),bumpMapUv:$&&x(b.bumpMap.channel),normalMapUv:lt&&x(b.normalMap.channel),displacementMapUv:gt&&x(b.displacementMap.channel),emissiveMapUv:vt&&x(b.emissiveMap.channel),metalnessMapUv:Tt&&x(b.metalnessMap.channel),roughnessMapUv:Rt&&x(b.roughnessMap.channel),anisotropyMapUv:Et&&x(b.anisotropyMap.channel),clearcoatMapUv:zt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:It&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:y&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:M&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:k&&x(b.sheenRoughnessMap.channel),specularMapUv:U&&x(b.specularMap.channel),specularColorMapUv:et&&x(b.specularColorMap.channel),specularIntensityMapUv:ot&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:tt&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(lt||Nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(ut||K),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:nt,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ge,flipSided:b.side===Ve,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function d(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)w.push(N),w.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(S(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function S(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=g[b.type],N;if(w){let G=Pn[w];N=lu.clone(G.uniforms)}else N=b.uniforms;return N}function A(b,w){let N;for(let G=0,V=u.length;G<V;G++){let j=u[G];if(j.cacheKey===w){N=j,++N.usedTimes;break}}return N===void 0&&(N=new i_(i,w,b,r),u.push(N)),N}function T(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function R(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:I}}function o_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),t++,d}function a(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||a_),n.length>1&&n.sort(f||Uu),s.length>1&&s.sort(f||Uu)}function u(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function l_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nu,i.set(n,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new jt};break;case"SpotLight":e={position:new q,direction:new q,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var u_=0;function f_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){let t=new c_,e=h_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new oe,o=new oe;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,S=0,_=0,v=0,A=0,T=0,R=0;c.sort(f_);for(let b=0,w=c.length;b<w;b++){let N=c[b],G=N.color,V=N.intensity,j=N.distance,J=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=G.r*V,h+=G.g*V,f+=G.b*V;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],V);R++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ct=N.shadow,H=e.get(N);H.shadowIntensity=ct.intensity,H.shadowBias=ct.bias,H.shadowNormalBias=ct.normalBias,H.shadowRadius=ct.radius,H.shadowMapSize=ct.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=N.shadow.matrix,S++}n.directional[p]=X,p++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(G).multiplyScalar(V),X.distance=j,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[x]=X;let ct=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,ct.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[x]=ct.matrix,N.castShadow){let H=e.get(N);H.shadowIntensity=ct.intensity,H.shadowBias=ct.bias,H.shadowNormalBias=ct.normalBias,H.shadowRadius=ct.radius,H.shadowMapSize=ct.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=J,v++}x++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(G).multiplyScalar(V),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=X,m++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let ct=N.shadow,H=e.get(N);H.shadowIntensity=ct.intensity,H.shadowBias=ct.bias,H.shadowNormalBias=ct.normalBias,H.shadowRadius=ct.radius,H.shadowMapSize=ct.mapSize,H.shadowCameraNear=ct.camera.near,H.shadowCameraFar=ct.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=N.shadow.matrix,_++}n.point[g]=X,g++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(V),X.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=R,n.version=u_++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let _=c[d];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Fu(i){let t=new d_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function p_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fu(i),t.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function __(i,t,e){let n=new fs,s=new Lt,r=new Lt,o=new se,a=new To({depthPacking:$h}),l=new Ao,c={},u=e.maxTextureSize,h={[On]:Ve,[Ve]:On,[Ge]:Ge},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let d=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(kn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let V=d!==Rn&&this.type===Rn,j=d===Rn&&this.type!==Rn;for(let J=0,X=T.length;J<X;J++){let ct=T[J],H=ct.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ft=H.getFrameExtents();if(s.multiply(ft),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,H.mapSize.y=r.y)),H.map===null||V===!0||j===!0){let Y=this.type!==Rn?{minFilter:Ze,magFilter:Ze}:{};H.map!==null&&H.map.dispose(),H.map=new Tn(s.x,s.y,Y),H.map.texture.name=ct.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let Z=H.getViewportCount();for(let Y=0;Y<Z;Y++){let it=H.getViewport(Y);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),G.viewport(o),H.updateMatrices(ct,Y),n=H.getFrustum(),v(R,I,H.camera,ct,this.type)}H.isPointLightShadow!==!0&&this.type===Rn&&S(H,I),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,N)};function S(T,R){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,p,x,null)}function _(T,R,I,b){let w=null,N=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)w=N;else if(w=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let G=w.uuid,V=R.uuid,j=c[G];j===void 0&&(j={},c[G]=j);let J=j[V];J===void 0&&(J=w.clone(),j[V]=J,R.addEventListener("dispose",A)),w=J}if(w.visible=R.visible,w.wireframe=R.wireframe,b===Rn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let G=i.properties.get(w);G.light=I}return w}function v(T,R,I,b,w){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Rn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let V=t.update(T),j=T.material;if(Array.isArray(j)){let J=V.groups;for(let X=0,ct=J.length;X<ct;X++){let H=J[X],ft=j[H.materialIndex];if(ft&&ft.visible){let Z=_(T,ft,b,w);T.onBeforeShadow(i,T,R,I,V,Z,H),i.renderBufferDirect(I,null,V,Z,T,H),T.onAfterShadow(i,T,R,I,V,Z,H)}}}else if(j.visible){let J=_(T,j,b,w);T.onBeforeShadow(i,T,R,I,V,J,null),i.renderBufferDirect(I,null,V,J,T,null),T.onAfterShadow(i,T,R,I,V,J,null)}}let G=T.children;for(let V=0,j=G.length;V<j;V++)v(G[V],R,I,b,w)}function A(T){T.target.removeEventListener("dispose",A);for(let I in c){let b=c[I],w=T.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var x_={[zo]:Vo,[Go]:Xo,[Ho]:qo,[wi]:Wo,[Vo]:zo,[Xo]:Go,[qo]:Ho,[Wo]:wi};function y_(i,t){function e(){let O=!1,tt=new se,yt=null,K=new se(0,0,0,0);return{setMask:function(st){yt!==st&&!O&&(i.colorMask(st,st,st,st),yt=st)},setLocked:function(st){O=st},setClear:function(st,at,Pt,Dt,Ht){Ht===!0&&(st*=Dt,at*=Dt,Pt*=Dt),tt.set(st,at,Pt,Dt),K.equals(tt)===!1&&(i.clearColor(st,at,Pt,Dt),K.copy(tt))},reset:function(){O=!1,yt=null,K.set(-1,0,0,0)}}}function n(){let O=!1,tt=!1,yt=null,K=null,st=null;return{setReversed:function(at){if(tt!==at){let Pt=t.get("EXT_clip_control");at?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),tt=at;let Dt=st;st=null,this.setClear(Dt)}},getReversed:function(){return tt},setTest:function(at){at?z(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(at){yt!==at&&!O&&(i.depthMask(at),yt=at)},setFunc:function(at){if(tt&&(at=x_[at]),K!==at){switch(at){case zo:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=at}},setLocked:function(at){O=at},setClear:function(at){st!==at&&(tt&&(at=1-at),i.clearDepth(at),st=at)},reset:function(){O=!1,yt=null,K=null,st=null,tt=!1}}}function s(){let O=!1,tt=null,yt=null,K=null,st=null,at=null,Pt=null,Dt=null,Ht=null;return{setTest:function(kt){O||(kt?z(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(kt){tt!==kt&&!O&&(i.stencilMask(kt),tt=kt)},setFunc:function(kt,te,ce){(yt!==kt||K!==te||st!==ce)&&(i.stencilFunc(kt,te,ce),yt=kt,K=te,st=ce)},setOp:function(kt,te,ce){(at!==kt||Pt!==te||Dt!==ce)&&(i.stencilOp(kt,te,ce),at=kt,Pt=te,Dt=ce)},setLocked:function(kt){O=kt},setClear:function(kt){Ht!==kt&&(i.clearStencil(kt),Ht=kt)},reset:function(){O=!1,tt=null,yt=null,K=null,st=null,at=null,Pt=null,Dt=null,Ht=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,_=null,v=null,A=null,T=null,R=new jt(0,0,0),I=0,b=!1,w=null,N=null,G=null,V=null,j=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ct=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=ct>=1):H.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=ct>=2);let ft=null,Z={},Y=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),xt=new se().fromArray(Y),At=new se().fromArray(it);function _t(O,tt,yt,K){let st=new Uint8Array(4),at=i.createTexture();i.bindTexture(O,at),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<yt;Pt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(tt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return at}let E={};E[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),E[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),E[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(wi),$(!1),lt(Ol),z(i.CULL_FACE),ht(kn);function z(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function nt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function mt(O,tt){return h[O]!==tt?(i.bindFramebuffer(O,tt),h[O]=tt,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=tt),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function B(O,tt){let yt=p,K=!1;if(O){yt=f.get(tt),yt===void 0&&(yt=[],f.set(tt,yt));let st=O.textures;if(yt.length!==st.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Pt=st.length;at<Pt;at++)yt[at]=i.COLOR_ATTACHMENT0+at;yt.length=st.length,K=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,K=!0);K&&i.drawBuffers(yt)}function ut(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let wt={[ti]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};wt[wh]=i.MIN,wt[Eh]=i.MAX;let D={[Th]:i.ZERO,[Ah]:i.ONE,[Ch]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(O,tt,yt,K,st,at,Pt,Dt,Ht,kt){if(O===kn){x===!0&&(nt(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),O!==Mh){if(O!==m||kt!==b){if((d!==ti||v!==ti)&&(i.blendEquation(i.FUNC_ADD),d=ti,v=ti),kt)switch(O){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,_=null,A=null,T=null,R.set(0,0,0),I=0,m=O,b=kt}return}st=st||tt,at=at||yt,Pt=Pt||K,(tt!==d||st!==v)&&(i.blendEquationSeparate(wt[tt],wt[st]),d=tt,v=st),(yt!==S||K!==_||at!==A||Pt!==T)&&(i.blendFuncSeparate(D[yt],D[K],D[at],D[Pt]),S=yt,_=K,A=at,T=Pt),(Dt.equals(R)===!1||Ht!==I)&&(i.blendColor(Dt.r,Dt.g,Dt.b,Ht),R.copy(Dt),I=Ht),m=O,b=!1}function Q(O,tt){O.side===Ge?nt(i.CULL_FACE):z(i.CULL_FACE);let yt=O.side===Ve;tt&&(yt=!yt),$(yt),O.blending===Si&&O.transparent===!1?ht(kn):ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let K=O.stencilWrite;a.setTest(K),K&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),vt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function lt(O){O!==yh?(z(i.CULL_FACE),O!==N&&(O===Ol?i.cullFace(i.BACK):O===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),N=O}function gt(O){O!==G&&(X&&i.lineWidth(O),G=O)}function vt(O,tt,yt){O?(z(i.POLYGON_OFFSET_FILL),(V!==tt||j!==yt)&&(i.polygonOffset(tt,yt),V=tt,j=yt)):nt(i.POLYGON_OFFSET_FILL)}function Tt(O){O?z(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Rt(O){O===void 0&&(O=i.TEXTURE0+J-1),ft!==O&&(i.activeTexture(O),ft=O)}function Nt(O,tt,yt){yt===void 0&&(ft===null?yt=i.TEXTURE0+J-1:yt=ft);let K=Z[yt];K===void 0&&(K={type:void 0,texture:void 0},Z[yt]=K),(K.type!==O||K.texture!==tt)&&(ft!==yt&&(i.activeTexture(yt),ft=yt),i.bindTexture(O,tt||E[O]),K.type=O,K.texture=tt)}function F(){let O=Z[ft];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function y(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function M(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function P(O){xt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),xt.copy(O))}function k(O){At.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),At.copy(O))}function U(O,tt){let yt=c.get(tt);yt===void 0&&(yt=new WeakMap,c.set(tt,yt));let K=yt.get(O);K===void 0&&(K=i.getUniformBlockIndex(tt,O.name),yt.set(O,K))}function et(O,tt){let K=c.get(tt).get(O);l.get(tt)!==K&&(i.uniformBlockBinding(tt,K,O.__bindingPointIndex),l.set(tt,K))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,Z={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,_=null,v=null,A=null,T=null,R=new jt(0,0,0),I=0,b=!1,w=null,N=null,G=null,V=null,j=null,xt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:nt,bindFramebuffer:mt,drawBuffers:B,useProgram:ut,setBlending:ht,setMaterial:Q,setFlipSided:$,setCullFace:lt,setLineWidth:gt,setPolygonOffset:vt,setScissorTest:Tt,activeTexture:Rt,bindTexture:Nt,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:rt,texImage2D:y,texImage3D:M,updateUBOMapping:U,uniformBlockBinding:et,texStorage2D:It,texStorage3D:W,texSubImage2D:Mt,texSubImage3D:Ct,compressedTexSubImage2D:Et,compressedTexSubImage3D:zt,scissor:P,viewport:k,reset:ot}}function v_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return p?new OffscreenCanvas(F,C):Ks("canvas")}function x(F,C,rt){let Mt=1,Ct=Nt(F);if((Ct.width>rt||Ct.height>rt)&&(Mt=rt/Math.max(Ct.width,Ct.height)),Mt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Et=Math.floor(Mt*Ct.width),zt=Math.floor(Mt*Ct.height);h===void 0&&(h=g(Et,zt));let It=C?g(Et,zt):h;return It.width=Et,It.height=zt,It.getContext("2d").drawImage(F,0,0,Et,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+Et+"x"+zt+")."),It}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),F;return F}function m(F){return F.generateMipmaps}function d(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(F,C,rt,Mt,Ct=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Et=C;if(C===i.RED&&(rt===i.FLOAT&&(Et=i.R32F),rt===i.HALF_FLOAT&&(Et=i.R16F),rt===i.UNSIGNED_BYTE&&(Et=i.R8)),C===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.R8UI),rt===i.UNSIGNED_SHORT&&(Et=i.R16UI),rt===i.UNSIGNED_INT&&(Et=i.R32UI),rt===i.BYTE&&(Et=i.R8I),rt===i.SHORT&&(Et=i.R16I),rt===i.INT&&(Et=i.R32I)),C===i.RG&&(rt===i.FLOAT&&(Et=i.RG32F),rt===i.HALF_FLOAT&&(Et=i.RG16F),rt===i.UNSIGNED_BYTE&&(Et=i.RG8)),C===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.RG8UI),rt===i.UNSIGNED_SHORT&&(Et=i.RG16UI),rt===i.UNSIGNED_INT&&(Et=i.RG32UI),rt===i.BYTE&&(Et=i.RG8I),rt===i.SHORT&&(Et=i.RG16I),rt===i.INT&&(Et=i.RG32I)),C===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(Et=i.RGB16UI),rt===i.UNSIGNED_INT&&(Et=i.RGB32UI),rt===i.BYTE&&(Et=i.RGB8I),rt===i.SHORT&&(Et=i.RGB16I),rt===i.INT&&(Et=i.RGB32I)),C===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(Et=i.RGBA16UI),rt===i.UNSIGNED_INT&&(Et=i.RGBA32UI),rt===i.BYTE&&(Et=i.RGBA8I),rt===i.SHORT&&(Et=i.RGBA16I),rt===i.INT&&(Et=i.RGBA32I)),C===i.RGB&&(rt===i.UNSIGNED_INT_5_9_9_9_REV&&(Et=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Et=i.R11F_G11F_B10F)),C===i.RGBA){let zt=Ct?$s:ee.getTransfer(Mt);rt===i.FLOAT&&(Et=i.RGBA32F),rt===i.HALF_FLOAT&&(Et=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(Et=zt===re?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT_4_4_4_4&&(Et=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(Et=i.RGB5_A1)}return(Et===i.R16F||Et===i.R32F||Et===i.RG16F||Et===i.RG32F||Et===i.RGBA16F||Et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function v(F,C){let rt;return F?C===null||C===ci||C===Ms?rt=i.DEPTH24_STENCIL8:C===Sn?rt=i.DEPTH32F_STENCIL8:C===ys&&(rt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ci||C===Ms?rt=i.DEPTH_COMPONENT24:C===Sn?rt=i.DEPTH_COMPONENT32F:C===ys&&(rt=i.DEPTH_COMPONENT16),rt}function A(F,C){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ze&&F.minFilter!==xn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function T(F){let C=F.target;C.removeEventListener("dispose",T),I(C),C.isVideoTexture&&u.delete(C)}function R(F){let C=F.target;C.removeEventListener("dispose",R),w(C)}function I(F){let C=n.get(F);if(C.__webglInit===void 0)return;let rt=F.source,Mt=f.get(rt);if(Mt){let Ct=Mt[C.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&b(F),Object.keys(Mt).length===0&&f.delete(rt)}n.remove(F)}function b(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let rt=F.source,Mt=f.get(rt);delete Mt[C.__cacheKey],o.memory.textures--}function w(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(C.__webglFramebuffer[Mt]))for(let Ct=0;Ct<C.__webglFramebuffer[Mt].length;Ct++)i.deleteFramebuffer(C.__webglFramebuffer[Mt][Ct]);else i.deleteFramebuffer(C.__webglFramebuffer[Mt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Mt])}else{if(Array.isArray(C.__webglFramebuffer))for(let Mt=0;Mt<C.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(C.__webglFramebuffer[Mt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Mt=0;Mt<C.__webglColorRenderbuffer.length;Mt++)C.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Mt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let rt=F.textures;for(let Mt=0,Ct=rt.length;Mt<Ct;Mt++){let Et=n.get(rt[Mt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(rt[Mt])}n.remove(F)}let N=0;function G(){N=0}function V(){let F=N;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),N+=1,F}function j(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function J(F,C){let rt=n.get(F);if(F.isVideoTexture&&Tt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&rt.__version!==F.version){let Mt=F.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(rt,F,C);return}}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+C)}function X(F,C){let rt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){E(rt,F,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+C)}function ct(F,C){let rt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){E(rt,F,C);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+C)}function H(F,C){let rt=n.get(F);if(F.version>0&&rt.__version!==F.version){z(rt,F,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+C)}let ft={[rs]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Z={[Ze]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Y={[Kh]:i.NEVER,[su]:i.ALWAYS,[Qh]:i.LESS,[Kl]:i.LEQUAL,[tu]:i.EQUAL,[iu]:i.GEQUAL,[eu]:i.GREATER,[nu]:i.NOTEQUAL};function it(F,C){if(C.type===Sn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===xn||C.magFilter===Jo||C.magFilter===Rr||C.magFilter===li||C.minFilter===xn||C.minFilter===Jo||C.minFilter===Rr||C.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,ft[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ft[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ft[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Z[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Z[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ze||C.minFilter!==Rr&&C.minFilter!==li||C.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function xt(F,C){let rt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",T));let Mt=C.source,Ct=f.get(Mt);Ct===void 0&&(Ct={},f.set(Mt,Ct));let Et=j(C);if(Et!==F.__cacheKey){Ct[Et]===void 0&&(Ct[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),Ct[Et].usedTimes++;let zt=Ct[F.__cacheKey];zt!==void 0&&(Ct[F.__cacheKey].usedTimes--,zt.usedTimes===0&&b(C)),F.__cacheKey=Et,F.__webglTexture=Ct[Et].texture}return rt}function At(F,C,rt){return Math.floor(Math.floor(F/rt)/C)}function _t(F,C,rt,Mt){let Et=F.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,rt,Mt,C.data);else{Et.sort((M,P)=>M.start-P.start);let zt=0;for(let M=1;M<Et.length;M++){let P=Et[zt],k=Et[M],U=P.start+P.count,et=At(k.start,C.width,4),ot=At(P.start,C.width,4);k.start<=U+1&&et===ot&&At(k.start+k.count-1,C.width,4)===et?P.count=Math.max(P.count,k.start+k.count-P.start):(++zt,Et[zt]=k)}Et.length=zt+1;let It=i.getParameter(i.UNPACK_ROW_LENGTH),W=i.getParameter(i.UNPACK_SKIP_PIXELS),y=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let M=0,P=Et.length;M<P;M++){let k=Et[M],U=Math.floor(k.start/4),et=Math.ceil(k.count/4),ot=U%C.width,O=Math.floor(U/C.width),tt=et,yt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,ot,O,tt,yt,rt,Mt,C.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,It),i.pixelStorei(i.UNPACK_SKIP_PIXELS,W),i.pixelStorei(i.UNPACK_SKIP_ROWS,y)}}function E(F,C,rt){let Mt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Mt=i.TEXTURE_3D);let Ct=xt(F,C),Et=C.source;e.bindTexture(Mt,F.__webglTexture,i.TEXTURE0+rt);let zt=n.get(Et);if(Et.version!==zt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+rt);let It=ee.getPrimaries(ee.workingColorSpace),W=C.colorSpace===Vn?null:ee.getPrimaries(C.colorSpace),y=C.colorSpace===Vn||It===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,y);let M=x(C.image,!1,s.maxTextureSize);M=Rt(C,M);let P=r.convert(C.format,C.colorSpace),k=r.convert(C.type),U=_(C.internalFormat,P,k,C.colorSpace,C.isVideoTexture);it(Mt,C);let et,ot=C.mipmaps,O=C.isVideoTexture!==!0,tt=zt.__version===void 0||Ct===!0,yt=Et.dataReady,K=A(C,M);if(C.isDepthTexture)U=v(C.format===bs,C.type),tt&&(O?e.texStorage2D(i.TEXTURE_2D,1,U,M.width,M.height):e.texImage2D(i.TEXTURE_2D,0,U,M.width,M.height,0,P,k,null));else if(C.isDataTexture)if(ot.length>0){O&&tt&&e.texStorage2D(i.TEXTURE_2D,K,U,ot[0].width,ot[0].height);for(let st=0,at=ot.length;st<at;st++)et=ot[st],O?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,et.width,et.height,P,k,et.data):e.texImage2D(i.TEXTURE_2D,st,U,et.width,et.height,0,P,k,et.data);C.generateMipmaps=!1}else O?(tt&&e.texStorage2D(i.TEXTURE_2D,K,U,M.width,M.height),yt&&_t(C,M,P,k)):e.texImage2D(i.TEXTURE_2D,0,U,M.width,M.height,0,P,k,M.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){O&&tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,U,ot[0].width,ot[0].height,M.depth);for(let st=0,at=ot.length;st<at;st++)if(et=ot[st],C.format!==dn)if(P!==null)if(O){if(yt)if(C.layerUpdates.size>0){let Pt=ac(et.width,et.height,C.format,C.type);for(let Dt of C.layerUpdates){let Ht=et.data.subarray(Dt*Pt/et.data.BYTES_PER_ELEMENT,(Dt+1)*Pt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Dt,et.width,et.height,1,P,Ht)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,et.width,et.height,M.depth,P,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,U,et.width,et.height,M.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,et.width,et.height,M.depth,P,k,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,U,et.width,et.height,M.depth,0,P,k,et.data)}else{O&&tt&&e.texStorage2D(i.TEXTURE_2D,K,U,ot[0].width,ot[0].height);for(let st=0,at=ot.length;st<at;st++)et=ot[st],C.format!==dn?P!==null?O?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,et.width,et.height,P,et.data):e.compressedTexImage2D(i.TEXTURE_2D,st,U,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,et.width,et.height,P,k,et.data):e.texImage2D(i.TEXTURE_2D,st,U,et.width,et.height,0,P,k,et.data)}else if(C.isDataArrayTexture)if(O){if(tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,U,M.width,M.height,M.depth),yt)if(C.layerUpdates.size>0){let st=ac(M.width,M.height,C.format,C.type);for(let at of C.layerUpdates){let Pt=M.data.subarray(at*st/M.data.BYTES_PER_ELEMENT,(at+1)*st/M.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,M.width,M.height,1,P,k,Pt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,P,k,M.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,M.width,M.height,M.depth,0,P,k,M.data);else if(C.isData3DTexture)O?(tt&&e.texStorage3D(i.TEXTURE_3D,K,U,M.width,M.height,M.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,P,k,M.data)):e.texImage3D(i.TEXTURE_3D,0,U,M.width,M.height,M.depth,0,P,k,M.data);else if(C.isFramebufferTexture){if(tt)if(O)e.texStorage2D(i.TEXTURE_2D,K,U,M.width,M.height);else{let st=M.width,at=M.height;for(let Pt=0;Pt<K;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,U,st,at,0,P,k,null),st>>=1,at>>=1}}else if(ot.length>0){if(O&&tt){let st=Nt(ot[0]);e.texStorage2D(i.TEXTURE_2D,K,U,st.width,st.height)}for(let st=0,at=ot.length;st<at;st++)et=ot[st],O?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,P,k,et):e.texImage2D(i.TEXTURE_2D,st,U,P,k,et);C.generateMipmaps=!1}else if(O){if(tt){let st=Nt(M);e.texStorage2D(i.TEXTURE_2D,K,U,st.width,st.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,P,k,M)}else e.texImage2D(i.TEXTURE_2D,0,U,P,k,M);m(C)&&d(Mt),zt.__version=Et.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function z(F,C,rt){if(C.image.length!==6)return;let Mt=xt(F,C),Ct=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+rt);let Et=n.get(Ct);if(Ct.version!==Et.__version||Mt===!0){e.activeTexture(i.TEXTURE0+rt);let zt=ee.getPrimaries(ee.workingColorSpace),It=C.colorSpace===Vn?null:ee.getPrimaries(C.colorSpace),W=C.colorSpace===Vn||zt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let y=C.isCompressedTexture||C.image[0].isCompressedTexture,M=C.image[0]&&C.image[0].isDataTexture,P=[];for(let at=0;at<6;at++)!y&&!M?P[at]=x(C.image[at],!0,s.maxCubemapSize):P[at]=M?C.image[at].image:C.image[at],P[at]=Rt(C,P[at]);let k=P[0],U=r.convert(C.format,C.colorSpace),et=r.convert(C.type),ot=_(C.internalFormat,U,et,C.colorSpace),O=C.isVideoTexture!==!0,tt=Et.__version===void 0||Mt===!0,yt=Ct.dataReady,K=A(C,k);it(i.TEXTURE_CUBE_MAP,C);let st;if(y){O&&tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,K,ot,k.width,k.height);for(let at=0;at<6;at++){st=P[at].mipmaps;for(let Pt=0;Pt<st.length;Pt++){let Dt=st[Pt];C.format!==dn?U!==null?O?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,Dt.width,Dt.height,U,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,ot,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,Dt.width,Dt.height,U,et,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,ot,Dt.width,Dt.height,0,U,et,Dt.data)}}}else{if(st=C.mipmaps,O&&tt){st.length>0&&K++;let at=Nt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,K,ot,at.width,at.height)}for(let at=0;at<6;at++)if(M){O?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,P[at].width,P[at].height,U,et,P[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ot,P[at].width,P[at].height,0,U,et,P[at].data);for(let Pt=0;Pt<st.length;Pt++){let Ht=st[Pt].image[at].image;O?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,Ht.width,Ht.height,U,et,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,ot,Ht.width,Ht.height,0,U,et,Ht.data)}}else{O?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,U,et,P[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ot,U,et,P[at]);for(let Pt=0;Pt<st.length;Pt++){let Dt=st[Pt];O?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,U,et,Dt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,ot,U,et,Dt.image[at])}}}m(C)&&d(i.TEXTURE_CUBE_MAP),Et.__version=Ct.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function nt(F,C,rt,Mt,Ct,Et){let zt=r.convert(rt.format,rt.colorSpace),It=r.convert(rt.type),W=_(rt.internalFormat,zt,It,rt.colorSpace),y=n.get(C),M=n.get(rt);if(M.__renderTarget=C,!y.__hasExternalTextures){let P=Math.max(1,C.width>>Et),k=Math.max(1,C.height>>Et);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,Et,W,P,k,C.depth,0,zt,It,null):e.texImage2D(Ct,Et,W,P,k,0,zt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,Ct,M.__webglTexture,0,gt(C)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,Ct,M.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(F,C,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let Mt=C.depthTexture,Ct=Mt&&Mt.isDepthTexture?Mt.type:null,Et=v(C.stencilBuffer,Ct),zt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=gt(C);vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Et,C.width,C.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,F)}else{let Mt=C.textures;for(let Ct=0;Ct<Mt.length;Ct++){let Et=Mt[Ct],zt=r.convert(Et.format,Et.colorSpace),It=r.convert(Et.type),W=_(Et.internalFormat,zt,It,Et.colorSpace),y=gt(C);rt&&vt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,y,W,C.width,C.height):vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,y,W,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,W,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Mt=n.get(C.depthTexture);Mt.__renderTarget=C,(!Mt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),J(C.depthTexture,0);let Ct=Mt.__webglTexture,Et=gt(C);if(C.depthTexture.format===os)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ct,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ct,0);else if(C.depthTexture.format===bs)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ct,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function ut(F){let C=n.get(F),rt=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let Mt=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Mt){let Ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Mt.removeEventListener("dispose",Ct)};Mt.addEventListener("dispose",Ct),C.__depthDisposeCallback=Ct}C.__boundDepthTexture=Mt}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");let Mt=F.texture.mipmaps;Mt&&Mt.length>0?B(C.__webglFramebuffer[0],F):B(C.__webglFramebuffer,F)}else if(rt){C.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Mt]),C.__webglDepthbuffer[Mt]===void 0)C.__webglDepthbuffer[Mt]=i.createRenderbuffer(),mt(C.__webglDepthbuffer[Mt],F,!1);else{let Ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Et)}}else{let Mt=F.texture.mipmaps;if(Mt&&Mt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),mt(C.__webglDepthbuffer,F,!1);else{let Ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(F,C,rt){let Mt=n.get(F);C!==void 0&&nt(Mt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&ut(F)}function D(F){let C=F.texture,rt=n.get(F),Mt=n.get(C);F.addEventListener("dispose",R);let Ct=F.textures,Et=F.isWebGLCubeRenderTarget===!0,zt=Ct.length>1;if(zt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=C.version,o.memory.textures++),Et){rt.__webglFramebuffer=[];for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0){rt.__webglFramebuffer[It]=[];for(let W=0;W<C.mipmaps.length;W++)rt.__webglFramebuffer[It][W]=i.createFramebuffer()}else rt.__webglFramebuffer[It]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){rt.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)rt.__webglFramebuffer[It]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(zt)for(let It=0,W=Ct.length;It<W;It++){let y=n.get(Ct[It]);y.__webglTexture===void 0&&(y.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&vt(F)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let It=0;It<Ct.length;It++){let W=Ct[It];rt.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[It]);let y=r.convert(W.format,W.colorSpace),M=r.convert(W.type),P=_(W.internalFormat,y,M,W.colorSpace,F.isXRRenderTarget===!0),k=gt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,P,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,rt.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(rt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),it(i.TEXTURE_CUBE_MAP,C);for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0)for(let W=0;W<C.mipmaps.length;W++)nt(rt.__webglFramebuffer[It][W],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,W);else nt(rt.__webglFramebuffer[It],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);m(C)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let It=0,W=Ct.length;It<W;It++){let y=Ct[It],M=n.get(y),P=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(P=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,M.__webglTexture),it(P,y),nt(rt.__webglFramebuffer,F,y,i.COLOR_ATTACHMENT0+It,P,0),m(y)&&d(P)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(It=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,Mt.__webglTexture),it(It,C),C.mipmaps&&C.mipmaps.length>0)for(let W=0;W<C.mipmaps.length;W++)nt(rt.__webglFramebuffer[W],F,C,i.COLOR_ATTACHMENT0,It,W);else nt(rt.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,It,0);m(C)&&d(It),e.unbindTexture()}F.depthBuffer&&ut(F)}function ht(F){let C=F.textures;for(let rt=0,Mt=C.length;rt<Mt;rt++){let Ct=C[rt];if(m(Ct)){let Et=S(F),zt=n.get(Ct).__webglTexture;e.bindTexture(Et,zt),d(Et),e.unbindTexture()}}}let Q=[],$=[];function lt(F){if(F.samples>0){if(vt(F)===!1){let C=F.textures,rt=F.width,Mt=F.height,Ct=i.COLOR_BUFFER_BIT,Et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(F),It=C.length>1;if(It)for(let y=0;y<C.length;y++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+y,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+y,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let W=F.texture.mipmaps;W&&W.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let y=0;y<C.length;y++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[y]);let M=n.get(C[y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,M,0)}i.blitFramebuffer(0,0,rt,Mt,0,0,rt,Mt,Ct,i.NEAREST),l===!0&&(Q.length=0,$.length=0,Q.push(i.COLOR_ATTACHMENT0+y),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Q.push(Et),$.push(Et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let y=0;y<C.length;y++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+y,i.RENDERBUFFER,zt.__webglColorRenderbuffer[y]);let M=n.get(C[y]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+y,i.TEXTURE_2D,M,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function gt(F){return Math.min(s.maxSamples,F.samples)}function vt(F){let C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Tt(F){let C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Rt(F,C){let rt=F.colorSpace,Mt=F.format,Ct=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||rt!==Ei&&rt!==Vn&&(ee.getTransfer(rt)===re?(Mt!==dn||Ct!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),C}function Nt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=ct,this.setTextureCube=H,this.rebindTextures=wt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=vt}function M_(i,t){function e(n,s=Vn){let r,o=ee.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===dn)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===ta)return i.RED_INTEGER;if(n===$l)return i.RG;if(n===ea)return i.RG_INTEGER;if(n===na)return i.RGBA_INTEGER;if(n===Pr||n===Ir||n===Dr||n===Lr)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===aa||n===la)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===ya||n===va||n===Ma||n===ba||n===Sa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Ea||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ca||n===Ra||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends En{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new vc,d={},S=e.getContextAttributes(),_=null,v=null,A=[],T=[],R=new Lt,I=null,b=new Pe;b.viewport=new se;let w=new Pe;w.viewport=new se;let N=[b,w],G=new Bo,V=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let z=A[E];return z===void 0&&(z=new us,A[E]=z),z.getTargetRaySpace()},this.getControllerGrip=function(E){let z=A[E];return z===void 0&&(z=new us,A[E]=z),z.getGripSpace()},this.getHand=function(E){let z=A[E];return z===void 0&&(z=new us,A[E]=z),z.getHandSpace()};function J(E){let z=T.indexOf(E.inputSource);if(z===-1)return;let nt=A[z];nt!==void 0&&(nt.update(E.inputSource,E.frame,c||o),nt.dispatchEvent({type:E.type,data:E.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ct);for(let E=0;E<A.length;E++){let z=T[E];z!==null&&(T[E]=null,A[E].disconnect(z))}V=null,j=null,m.reset();for(let E in d)delete d[E];t.setRenderTarget(_),p=null,f=null,h=null,s=null,v=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ct),S.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,mt=null,B=null;S.depth&&(B=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=S.stencil?bs:os,mt=S.stencil?Ms:ci);let ut={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Tn(f.textureWidth,f.textureHeight,{format:dn,type:bn,depthTexture:new ar(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Tn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(E){for(let z=0;z<E.removed.length;z++){let nt=E.removed[z],mt=T.indexOf(nt);mt>=0&&(T[mt]=null,A[mt].disconnect(nt))}for(let z=0;z<E.added.length;z++){let nt=E.added[z],mt=T.indexOf(nt);if(mt===-1){for(let ut=0;ut<A.length;ut++)if(ut>=T.length){T.push(nt),mt=ut;break}else if(T[ut]===null){T[ut]=nt,mt=ut;break}if(mt===-1)break}let B=A[mt];B&&B.connect(nt)}}let H=new q,ft=new q;function Z(E,z,nt){H.setFromMatrixPosition(z.matrixWorld),ft.setFromMatrixPosition(nt.matrixWorld);let mt=H.distanceTo(ft),B=z.projectionMatrix.elements,ut=nt.projectionMatrix.elements,wt=B[14]/(B[10]-1),D=B[14]/(B[10]+1),ht=(B[9]+1)/B[5],Q=(B[9]-1)/B[5],$=(B[8]-1)/B[0],lt=(ut[8]+1)/ut[0],gt=wt*$,vt=wt*lt,Tt=mt/(-$+lt),Rt=Tt*-$;if(z.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Rt),E.translateZ(Tt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),B[10]===-1)E.projectionMatrix.copy(z.projectionMatrix),E.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Nt=wt+Tt,F=D+Tt,C=gt-Rt,rt=vt+(mt-Rt),Mt=ht*D/F*Nt,Ct=Q*D/F*Nt;E.projectionMatrix.makePerspective(C,rt,Mt,Ct,Nt,F),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function Y(E,z){z===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(z.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let z=E.near,nt=E.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),G.near=w.near=b.near=z,G.far=w.far=b.far=nt,(V!==G.near||j!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),V=G.near,j=G.far),G.layers.mask=E.layers.mask|6,b.layers.mask=G.layers.mask&3,w.layers.mask=G.layers.mask&5;let mt=E.parent,B=G.cameras;Y(G,mt);for(let ut=0;ut<B.length;ut++)Y(B[ut],mt);B.length===2?Z(G,b,w):G.projectionMatrix.copy(b.projectionMatrix),it(E,G,mt)};function it(E,z,nt){nt===null?E.matrix.copy(z.matrixWorld):(E.matrix.copy(nt.matrixWorld),E.matrix.invert(),E.matrix.multiply(z.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(z.projectionMatrix),E.projectionMatrixInverse.copy(z.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=as*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(E){l=E,f!==null&&(f.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(E){return d[E]};let xt=null;function At(E,z){if(u=z.getViewerPose(c||o),g=z,u!==null){let nt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let mt=!1;nt.length!==G.cameras.length&&(G.cameras.length=0,mt=!0);for(let D=0;D<nt.length;D++){let ht=nt[D],Q=null;if(p!==null)Q=p.getViewport(ht);else{let lt=h.getViewSubImage(f,ht);Q=lt.viewport,D===0&&(t.setRenderTargetTextures(v,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(v))}let $=N[D];$===void 0&&($=new Pe,$.layers.enable(D),$.viewport=new se,N[D]=$),$.matrix.fromArray(ht.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ht.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(G.matrix.copy($.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),mt===!0&&G.cameras.push($)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let D=h.getDepthInformation(nt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(B&&B.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<nt.length;D++){let ht=nt[D].camera;if(ht){let Q=d[ht];Q||(Q=new lr,d[ht]=Q);let $=h.getCameraImage(ht);Q.sourceTexture=$}}}}for(let nt=0;nt<A.length;nt++){let mt=T[nt],B=A[nt];mt!==null&&B!==void 0&&B.update(mt,z,c||o)}xt&&xt(E,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let _t=new Ou;_t.setAnimationLoop(At),this.setAnimationLoop=function(E){xt=E},this.dispose=function(){}}},Oi=new yn,w_=new oe;function E_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ic(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,S,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ve&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ve&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=t.get(d),_=S.envMap,v=S.envMapRotation;_&&(m.envMap.value=_,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(Oi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){let v=_.program;n.uniformBlockBinding(S,v)}function c(S,_){let v=s[S.id];v===void 0&&(g(S),v=u(S),s[S.id]=v,S.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(S,A);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function u(S){let _=h();S.__bindingPointIndex=_;let v=i.createBuffer(),A=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let _=s[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,R=v.length;T<R;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,w=I.length;b<w;b++){let N=I[b];if(p(N,T,b,A)===!0){let G=N.__offset,V=Array.isArray(N.value)?N.value:[N.value],j=0;for(let J=0;J<V.length;J++){let X=V[J],ct=x(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,G+j,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,j),j+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,_,v,A){let T=S.value,R=_+"_"+v;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let I=A[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(S){let _=S.uniforms,v=0,A=16;for(let R=0,I=_.length;R<I;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,N=b.length;w<N;w++){let G=b[w],V=Array.isArray(G.value)?G.value:[G.value];for(let j=0,J=V.length;j<J;j++){let X=V[j],ct=x(X),H=v%A,ft=H%ct.boundary,Z=H+ft;v+=ft,Z!==0&&A-Z<ct.storage&&(v+=A-Z),G.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=ct.storage}}}let T=v%A;return T>0&&(v+=A-T),S.__size=v,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Na=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Re;let T=0,R=0,I=null,b=-1,w=null,N=new se,G=new se,V=null,j=new jt(0),J=0,X=e.width,ct=e.height,H=1,ft=null,Z=null,Y=new se(0,0,X,ct),it=new se(0,0,X,ct),xt=!1,At=new fs,_t=!1,E=!1,z=new oe,nt=new q,mt=new se,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function wt(){return I===null?H:1}let D=n;function ht(L,dt){return e.getContext(L,dt)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){let dt="webgl2";if(D=ht(dt,L),D===null)throw ht(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Q,$,lt,gt,vt,Tt,Rt,Nt,F,C,rt,Mt,Ct,Et,zt,It,W,y,M,P,k,U,et,ot;function O(){Q=new Wg(D),Q.init(),U=new M_(D,Q),$=new Og(D,Q,t,U),lt=new y_(D,Q),$.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),gt=new Yg(D),vt=new o_,Tt=new v_(D,Q,lt,vt,$,U,gt),Rt=new kg(v),Nt=new Hg(v),F=new Qd(D),et=new Ng(D,F),C=new Xg(D,F,gt,et),rt=new Jg(D,C,F,gt),M=new Zg(D,$,Tt),It=new Bg(vt),Mt=new r_(v,Rt,Nt,Q,$,et,It),Ct=new E_(v,vt),Et=new l_,zt=new p_(Q),y=new Ug(v,Rt,Nt,lt,rt,p,l),W=new __(v,rt,$),ot=new T_(D,gt,$,lt),P=new Fg(D,Q,gt),k=new qg(D,Q,gt),gt.programs=Mt.programs,v.capabilities=$,v.extensions=Q,v.properties=vt,v.renderLists=Et,v.shadowMap=W,v.state=lt,v.info=gt}O();let tt=new Mc(v,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=Q.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Q.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(L){L!==void 0&&(H=L,this.setSize(X,ct,!1))},this.getSize=function(L){return L.set(X,ct)},this.setSize=function(L,dt,bt=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,ct=dt,e.width=Math.floor(L*H),e.height=Math.floor(dt*H),bt===!0&&(e.style.width=L+"px",e.style.height=dt+"px"),this.setViewport(0,0,L,dt)},this.getDrawingBufferSize=function(L){return L.set(X*H,ct*H).floor()},this.setDrawingBufferSize=function(L,dt,bt){X=L,ct=dt,H=bt,e.width=Math.floor(L*bt),e.height=Math.floor(dt*bt),this.setViewport(0,0,L,dt)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(Y)},this.setViewport=function(L,dt,bt,St){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,dt,bt,St),lt.viewport(N.copy(Y).multiplyScalar(H).round())},this.getScissor=function(L){return L.copy(it)},this.setScissor=function(L,dt,bt,St){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,dt,bt,St),lt.scissor(G.copy(it).multiplyScalar(H).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(L){lt.setScissorTest(xt=L)},this.setOpaqueSort=function(L){ft=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(y.getClearColor())},this.setClearColor=function(){y.setClearColor(...arguments)},this.getClearAlpha=function(){return y.getClearAlpha()},this.setClearAlpha=function(){y.setClearAlpha(...arguments)},this.clear=function(L=!0,dt=!0,bt=!0){let St=0;if(L){let pt=!1;if(I!==null){let Ut=I.texture.format;pt=Ut===na||Ut===ea||Ut===ta}if(pt){let Ut=I.texture.type,Bt=Ut===bn||Ut===ci||Ut===ys||Ut===Ms||Ut===jo||Ut===Ko,Gt=y.getClearColor(),Vt=y.getClearAlpha(),qt=Gt.r,Yt=Gt.g,Wt=Gt.b;Bt?(g[0]=qt,g[1]=Yt,g[2]=Wt,g[3]=Vt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=qt,x[1]=Yt,x[2]=Wt,x[3]=Vt,D.clearBufferiv(D.COLOR,0,x))}else St|=D.COLOR_BUFFER_BIT}dt&&(St|=D.DEPTH_BUFFER_BIT),bt&&(St|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",st,!1),y.dispose(),Et.dispose(),zt.dispose(),vt.dispose(),Rt.dispose(),Nt.dispose(),rt.dispose(),et.dispose(),ot.dispose(),Mt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ce),tt.removeEventListener("sessionend",pe),de.stop()};function yt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=gt.autoReset,dt=W.enabled,bt=W.autoUpdate,St=W.needsUpdate,pt=W.type;O(),gt.autoReset=L,W.enabled=dt,W.autoUpdate=bt,W.needsUpdate=St,W.type=pt}function st(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function at(L){let dt=L.target;dt.removeEventListener("dispose",at),Pt(dt)}function Pt(L){Dt(L),vt.remove(L)}function Dt(L){let dt=vt.get(L).programs;dt!==void 0&&(dt.forEach(function(bt){Mt.releaseProgram(bt)}),L.isShaderMaterial&&Mt.releaseShaderCache(L))}this.renderBufferDirect=function(L,dt,bt,St,pt,Ut){dt===null&&(dt=B);let Bt=pt.isMesh&&pt.matrixWorld.determinant()<0,Gt=mi(L,dt,bt,St,pt);lt.setMaterial(St,Bt);let Vt=bt.index,qt=1;if(St.wireframe===!0){if(Vt=C.getWireframeAttribute(bt),Vt===void 0)return;qt=2}let Yt=bt.drawRange,Wt=bt.attributes.position,Kt=Yt.start*qt,ae=(Yt.start+Yt.count)*qt;Ut!==null&&(Kt=Math.max(Kt,Ut.start*qt),ae=Math.min(ae,(Ut.start+Ut.count)*qt)),Vt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,Vt.count)):Wt!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,Wt.count));let xe=ae-Kt;if(xe<0||xe===1/0)return;et.setup(pt,St,Gt,bt,Vt);let ue,he=P;if(Vt!==null&&(ue=F.get(Vt),he=k,he.setIndex(ue)),pt.isMesh)St.wireframe===!0?(lt.setLineWidth(St.wireframeLinewidth*wt()),he.setMode(D.LINES)):he.setMode(D.TRIANGLES);else if(pt.isLine){let Xt=St.linewidth;Xt===void 0&&(Xt=1),lt.setLineWidth(Xt*wt()),pt.isLineSegments?he.setMode(D.LINES):pt.isLineLoop?he.setMode(D.LINE_LOOP):he.setMode(D.LINE_STRIP)}else pt.isPoints?he.setMode(D.POINTS):pt.isSprite&&he.setMode(D.TRIANGLES);if(pt.isBatchedMesh)if(pt._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount,pt._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))he.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let Xt=pt._multiDrawStarts,me=pt._multiDrawCounts,ie=pt._multiDrawCount,je=Vt?F.get(Vt).bytesPerElement:1,Gi=vt.get(St).currentProgram.getUniforms();for(let Ke=0;Ke<ie;Ke++)Gi.setValue(D,"_gl_DrawID",Ke),he.render(Xt[Ke]/je,me[Ke])}else if(pt.isInstancedMesh)he.renderInstances(Kt,xe,pt.count);else if(bt.isInstancedBufferGeometry){let Xt=bt._maxInstanceCount!==void 0?bt._maxInstanceCount:1/0,me=Math.min(bt.instanceCount,Xt);he.renderInstances(Kt,xe,me)}else he.render(Kt,xe)};function Ht(L,dt,bt){L.transparent===!0&&L.side===Ge&&L.forceSinglePass===!1?(L.side=Ve,L.needsUpdate=!0,De(L,dt,bt),L.side=On,L.needsUpdate=!0,De(L,dt,bt),L.side=Ge):De(L,dt,bt)}this.compile=function(L,dt,bt=null){bt===null&&(bt=L),d=zt.get(bt),d.init(dt),_.push(d),bt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(dt.layers)&&(d.pushLight(pt),pt.castShadow&&d.pushShadow(pt))}),L!==bt&&L.traverseVisible(function(pt){pt.isLight&&pt.layers.test(dt.layers)&&(d.pushLight(pt),pt.castShadow&&d.pushShadow(pt))}),d.setupLights();let St=new Set;return L.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Ut=pt.material;if(Ut)if(Array.isArray(Ut))for(let Bt=0;Bt<Ut.length;Bt++){let Gt=Ut[Bt];Ht(Gt,bt,pt),St.add(Gt)}else Ht(Ut,bt,pt),St.add(Ut)}),d=_.pop(),St},this.compileAsync=function(L,dt,bt=null){let St=this.compile(L,dt,bt);return new Promise(pt=>{function Ut(){if(St.forEach(function(Bt){vt.get(Bt).currentProgram.isReady()&&St.delete(Bt)}),St.size===0){pt(L);return}setTimeout(Ut,10)}Q.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let kt=null;function te(L){kt&&kt(L)}function ce(){de.stop()}function pe(){de.start()}let de=new Ou;de.setAnimationLoop(te),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(L){kt=L,tt.setAnimationLoop(L),L===null?de.stop():de.start()},tt.addEventListener("sessionstart",ce),tt.addEventListener("sessionend",pe),this.render=function(L,dt){if(dt!==void 0&&dt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(dt),dt=tt.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,dt,I),d=zt.get(L,_.length),d.init(dt),_.push(d),z.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),At.setFromProjectionMatrix(z,_n,dt.reversedDepth),E=this.localClippingEnabled,_t=It.init(this.clippingPlanes,E),m=Et.get(L,S.length),m.init(),S.push(m),tt.enabled===!0&&tt.isPresenting===!0){let Ut=v.xr.getDepthSensingMesh();Ut!==null&&ve(Ut,dt,-1/0,v.sortObjects)}ve(L,dt,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ft,Z),ut=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,ut&&y.addToRenderList(m,L),this.info.render.frame++,_t===!0&&It.beginShadows();let bt=d.state.shadowsArray;W.render(bt,L,dt),_t===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();let St=m.opaque,pt=m.transmissive;if(d.setupLights(),dt.isArrayCamera){let Ut=dt.cameras;if(pt.length>0)for(let Bt=0,Gt=Ut.length;Bt<Gt;Bt++){let Vt=Ut[Bt];Se(St,pt,L,Vt)}ut&&y.render(L);for(let Bt=0,Gt=Ut.length;Bt<Gt;Bt++){let Vt=Ut[Bt];Oe(m,L,Vt,Vt.viewport)}}else pt.length>0&&Se(St,pt,L,dt),ut&&y.render(L),Oe(m,L,dt);I!==null&&R===0&&(Tt.updateMultisampleRenderTarget(I),Tt.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(v,L,dt),et.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(d=_[_.length-1],_t===!0&&It.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ve(L,dt,bt,St){if(L.visible===!1)return;if(L.layers.test(dt.layers)){if(L.isGroup)bt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(dt);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||At.intersectsSprite(L)){St&&mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(z);let Bt=rt.update(L),Gt=L.material;Gt.visible&&m.push(L,Bt,Gt,bt,mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||At.intersectsObject(L))){let Bt=rt.update(L),Gt=L.material;if(St&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),mt.copy(L.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),mt.copy(Bt.boundingSphere.center)),mt.applyMatrix4(L.matrixWorld).applyMatrix4(z)),Array.isArray(Gt)){let Vt=Bt.groups;for(let qt=0,Yt=Vt.length;qt<Yt;qt++){let Wt=Vt[qt],Kt=Gt[Wt.materialIndex];Kt&&Kt.visible&&m.push(L,Bt,Kt,bt,mt.z,Wt)}}else Gt.visible&&m.push(L,Bt,Gt,bt,mt.z,null)}}let Ut=L.children;for(let Bt=0,Gt=Ut.length;Bt<Gt;Bt++)ve(Ut[Bt],dt,bt,St)}function Oe(L,dt,bt,St){let pt=L.opaque,Ut=L.transmissive,Bt=L.transparent;d.setupLightsView(bt),_t===!0&&It.setGlobalState(v.clippingPlanes,bt),St&&lt.viewport(N.copy(St)),pt.length>0&&Ie(pt,dt,bt),Ut.length>0&&Ie(Ut,dt,bt),Bt.length>0&&Ie(Bt,dt,bt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Se(L,dt,bt,St){if((bt.isScene===!0?bt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[St.id]===void 0&&(d.state.transmissionRenderTarget[St.id]=new Tn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?vs:bn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let Ut=d.state.transmissionRenderTarget[St.id],Bt=St.viewport||N;Ut.setSize(Bt.z*v.transmissionResolutionScale,Bt.w*v.transmissionResolutionScale);let Gt=v.getRenderTarget(),Vt=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(Ut),v.getClearColor(j),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),ut&&y.render(bt);let Yt=v.toneMapping;v.toneMapping=zn;let Wt=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),d.setupLightsView(St),_t===!0&&It.setGlobalState(v.clippingPlanes,St),Ie(L,bt,St),Tt.updateMultisampleRenderTarget(Ut),Tt.updateRenderTargetMipmap(Ut),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ae=0,xe=dt.length;ae<xe;ae++){let ue=dt[ae],he=ue.object,Xt=ue.geometry,me=ue.material,ie=ue.group;if(me.side===Ge&&he.layers.test(St.layers)){let je=me.side;me.side=Ve,me.needsUpdate=!0,He(he,bt,St,Xt,me,ie),me.side=je,me.needsUpdate=!0,Kt=!0}}Kt===!0&&(Tt.updateMultisampleRenderTarget(Ut),Tt.updateRenderTargetMipmap(Ut))}v.setRenderTarget(Gt,Vt,qt),v.setClearColor(j,J),Wt!==void 0&&(St.viewport=Wt),v.toneMapping=Yt}function Ie(L,dt,bt){let St=dt.isScene===!0?dt.overrideMaterial:null;for(let pt=0,Ut=L.length;pt<Ut;pt++){let Bt=L[pt],Gt=Bt.object,Vt=Bt.geometry,qt=Bt.group,Yt=Bt.material;Yt.allowOverride===!0&&St!==null&&(Yt=St),Gt.layers.test(bt.layers)&&He(Gt,dt,bt,Vt,Yt,qt)}}function He(L,dt,bt,St,pt,Ut){L.onBeforeRender(v,dt,bt,St,pt,Ut),L.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),pt.onBeforeRender(v,dt,bt,St,L,Ut),pt.transparent===!0&&pt.side===Ge&&pt.forceSinglePass===!1?(pt.side=Ve,pt.needsUpdate=!0,v.renderBufferDirect(bt,dt,St,pt,L,Ut),pt.side=On,pt.needsUpdate=!0,v.renderBufferDirect(bt,dt,St,pt,L,Ut),pt.side=Ge):v.renderBufferDirect(bt,dt,St,pt,L,Ut),L.onAfterRender(v,dt,bt,St,pt,Ut)}function De(L,dt,bt){dt.isScene!==!0&&(dt=B);let St=vt.get(L),pt=d.state.lights,Ut=d.state.shadowsArray,Bt=pt.state.version,Gt=Mt.getParameters(L,pt.state,Ut,dt,bt),Vt=Mt.getProgramCacheKey(Gt),qt=St.programs;St.environment=L.isMeshStandardMaterial?dt.environment:null,St.fog=dt.fog,St.envMap=(L.isMeshStandardMaterial?Nt:Rt).get(L.envMap||St.environment),St.envMapRotation=St.environment!==null&&L.envMap===null?dt.environmentRotation:L.envMapRotation,qt===void 0&&(L.addEventListener("dispose",at),qt=new Map,St.programs=qt);let Yt=qt.get(Vt);if(Yt!==void 0){if(St.currentProgram===Yt&&St.lightsStateVersion===Bt)return ln(L,Gt),Yt}else Gt.uniforms=Mt.getUniforms(L),L.onBeforeCompile(Gt,v),Yt=Mt.acquireProgram(Gt,Vt),qt.set(Vt,Yt),St.uniforms=Gt.uniforms;let Wt=St.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=It.uniform),ln(L,Gt),St.needsLights=qa(L),St.lightsStateVersion=Bt,St.needsLights&&(Wt.ambientLightColor.value=pt.state.ambient,Wt.lightProbe.value=pt.state.probe,Wt.directionalLights.value=pt.state.directional,Wt.directionalLightShadows.value=pt.state.directionalShadow,Wt.spotLights.value=pt.state.spot,Wt.spotLightShadows.value=pt.state.spotShadow,Wt.rectAreaLights.value=pt.state.rectArea,Wt.ltc_1.value=pt.state.rectAreaLTC1,Wt.ltc_2.value=pt.state.rectAreaLTC2,Wt.pointLights.value=pt.state.point,Wt.pointLightShadows.value=pt.state.pointShadow,Wt.hemisphereLights.value=pt.state.hemi,Wt.directionalShadowMap.value=pt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Wt.spotShadowMap.value=pt.state.spotShadowMap,Wt.spotLightMatrix.value=pt.state.spotLightMatrix,Wt.spotLightMap.value=pt.state.spotLightMap,Wt.pointShadowMap.value=pt.state.pointShadowMap,Wt.pointShadowMatrix.value=pt.state.pointShadowMatrix),St.currentProgram=Yt,St.uniformsList=null,Yt}function We(L){if(L.uniformsList===null){let dt=L.currentProgram.getUniforms();L.uniformsList=Es.seqWithValue(dt.seq,L.uniforms)}return L.uniformsList}function ln(L,dt){let bt=vt.get(L);bt.outputColorSpace=dt.outputColorSpace,bt.batching=dt.batching,bt.batchingColor=dt.batchingColor,bt.instancing=dt.instancing,bt.instancingColor=dt.instancingColor,bt.instancingMorph=dt.instancingMorph,bt.skinning=dt.skinning,bt.morphTargets=dt.morphTargets,bt.morphNormals=dt.morphNormals,bt.morphColors=dt.morphColors,bt.morphTargetsCount=dt.morphTargetsCount,bt.numClippingPlanes=dt.numClippingPlanes,bt.numIntersection=dt.numClipIntersection,bt.vertexAlphas=dt.vertexAlphas,bt.vertexTangents=dt.vertexTangents,bt.toneMapping=dt.toneMapping}function mi(L,dt,bt,St,pt){dt.isScene!==!0&&(dt=B),Tt.resetTextureUnits();let Ut=dt.fog,Bt=St.isMeshStandardMaterial?dt.environment:null,Gt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ei,Vt=(St.isMeshStandardMaterial?Nt:Rt).get(St.envMap||Bt),qt=St.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,Yt=!!bt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),Wt=!!bt.morphAttributes.position,Kt=!!bt.morphAttributes.normal,ae=!!bt.morphAttributes.color,xe=zn;St.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=v.toneMapping);let ue=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,he=ue!==void 0?ue.length:0,Xt=vt.get(St),me=d.state.lights;if(_t===!0&&(E===!0||L!==w)){let Be=L===w&&St.id===b;It.setState(St,L,Be)}let ie=!1;St.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==me.state.version||Xt.outputColorSpace!==Gt||pt.isBatchedMesh&&Xt.batching===!1||!pt.isBatchedMesh&&Xt.batching===!0||pt.isBatchedMesh&&Xt.batchingColor===!0&&pt.colorTexture===null||pt.isBatchedMesh&&Xt.batchingColor===!1&&pt.colorTexture!==null||pt.isInstancedMesh&&Xt.instancing===!1||!pt.isInstancedMesh&&Xt.instancing===!0||pt.isSkinnedMesh&&Xt.skinning===!1||!pt.isSkinnedMesh&&Xt.skinning===!0||pt.isInstancedMesh&&Xt.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&Xt.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&Xt.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&Xt.instancingMorph===!1&&pt.morphTexture!==null||Xt.envMap!==Vt||St.fog===!0&&Xt.fog!==Ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==It.numPlanes||Xt.numIntersection!==It.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Yt||Xt.morphTargets!==Wt||Xt.morphNormals!==Kt||Xt.morphColors!==ae||Xt.toneMapping!==xe||Xt.morphTargetsCount!==he)&&(ie=!0):(ie=!0,Xt.__version=St.version);let je=Xt.currentProgram;ie===!0&&(je=De(St,dt,pt));let Gi=!1,Ke=!1,Ls=!1,ge=je.getUniforms(),cn=Xt.uniforms;if(lt.useProgram(je.program)&&(Gi=!0,Ke=!0,Ls=!0),St.id!==b&&(b=St.id,Ke=!0),Gi||w!==L){lt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ge.setValue(D,"projectionMatrix",L.projectionMatrix),ge.setValue(D,"viewMatrix",L.matrixWorldInverse);let Xe=ge.map.cameraPosition;Xe!==void 0&&Xe.setValue(D,nt.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&ge.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,Ke=!0,Ls=!0)}if(pt.isSkinnedMesh){ge.setOptional(D,pt,"bindMatrix"),ge.setOptional(D,pt,"bindMatrixInverse");let Be=pt.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ge.setValue(D,"boneTexture",Be.boneTexture,Tt))}pt.isBatchedMesh&&(ge.setOptional(D,pt,"batchingTexture"),ge.setValue(D,"batchingTexture",pt._matricesTexture,Tt),ge.setOptional(D,pt,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",pt._indirectTexture,Tt),ge.setOptional(D,pt,"batchingColorTexture"),pt._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",pt._colorsTexture,Tt));let hn=bt.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&M.update(pt,bt,je),(Ke||Xt.receiveShadow!==pt.receiveShadow)&&(Xt.receiveShadow=pt.receiveShadow,ge.setValue(D,"receiveShadow",pt.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(cn.envMap.value=Vt,cn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&dt.environment!==null&&(cn.envMapIntensity.value=dt.environmentIntensity),Ke&&(ge.setValue(D,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Xa(cn,Ls),Ut&&St.fog===!0&&Ct.refreshFogUniforms(cn,Ut),Ct.refreshMaterialUniforms(cn,St,H,ct,d.state.transmissionRenderTarget[L.id]),Es.upload(D,We(Xt),cn,Tt)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Es.upload(D,We(Xt),cn,Tt),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&ge.setValue(D,"center",pt.center),ge.setValue(D,"modelViewMatrix",pt.modelViewMatrix),ge.setValue(D,"normalMatrix",pt.normalMatrix),ge.setValue(D,"modelMatrix",pt.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let Be=St.uniformsGroups;for(let Xe=0,Za=Be.length;Xe<Za;Xe++){let gi=Be[Xe];ot.update(gi,je),ot.bind(gi,je)}}return je}function Xa(L,dt){L.ambientLightColor.needsUpdate=dt,L.lightProbe.needsUpdate=dt,L.directionalLights.needsUpdate=dt,L.directionalLightShadows.needsUpdate=dt,L.pointLights.needsUpdate=dt,L.pointLightShadows.needsUpdate=dt,L.spotLights.needsUpdate=dt,L.spotLightShadows.needsUpdate=dt,L.rectAreaLights.needsUpdate=dt,L.hemisphereLights.needsUpdate=dt}function qa(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,dt,bt){let St=vt.get(L);St.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,St.__autoAllocateDepthBuffer===!1&&(St.__useRenderToTexture=!1),vt.get(L.texture).__webglTexture=dt,vt.get(L.depthTexture).__webglTexture=St.__autoAllocateDepthBuffer?void 0:bt,St.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,dt){let bt=vt.get(L);bt.__webglFramebuffer=dt,bt.__useDefaultFramebuffer=dt===void 0};let Ya=D.createFramebuffer();this.setRenderTarget=function(L,dt=0,bt=0){I=L,T=dt,R=bt;let St=!0,pt=null,Ut=!1,Bt=!1;if(L){let Vt=vt.get(L);if(Vt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(D.FRAMEBUFFER,null),St=!1;else if(Vt.__webglFramebuffer===void 0)Tt.setupRenderTarget(L);else if(Vt.__hasExternalTextures)Tt.rebindTextures(L,vt.get(L.texture).__webglTexture,vt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Wt=L.depthTexture;if(Vt.__boundDepthTexture!==Wt){if(Wt!==null&&vt.has(Wt)&&(L.width!==Wt.image.width||L.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(L)}}let qt=L.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Bt=!0);let Yt=vt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[dt])?pt=Yt[dt][bt]:pt=Yt[dt],Ut=!0):L.samples>0&&Tt.useMultisampledRTT(L)===!1?pt=vt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?pt=Yt[bt]:pt=Yt,N.copy(L.viewport),G.copy(L.scissor),V=L.scissorTest}else N.copy(Y).multiplyScalar(H).floor(),G.copy(it).multiplyScalar(H).floor(),V=xt;if(bt!==0&&(pt=Ya),lt.bindFramebuffer(D.FRAMEBUFFER,pt)&&St&&lt.drawBuffers(L,pt),lt.viewport(N),lt.scissor(G),lt.setScissorTest(V),Ut){let Vt=vt.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt.__webglTexture,bt)}else if(Bt){let Vt=dt;for(let qt=0;qt<L.textures.length;qt++){let Yt=vt.get(L.textures[qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,bt,Vt)}}else if(L!==null&&bt!==0){let Vt=vt.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vt.__webglTexture,bt)}b=-1},this.readRenderTargetPixels=function(L,dt,bt,St,pt,Ut,Bt,Gt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){lt.bindFramebuffer(D.FRAMEBUFFER,Vt);try{let qt=L.textures[Gt],Yt=qt.format,Wt=qt.type;if(!$.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=L.width-St&&bt>=0&&bt<=L.height-pt&&(L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Gt),D.readPixels(dt,bt,St,pt,U.convert(Yt),U.convert(Wt),Ut))}finally{let qt=I!==null?vt.get(I).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,dt,bt,St,pt,Ut,Bt,Gt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt)if(dt>=0&&dt<=L.width-St&&bt>=0&&bt<=L.height-pt){lt.bindFramebuffer(D.FRAMEBUFFER,Vt);let qt=L.textures[Gt],Yt=qt.format,Wt=qt.type;if(!$.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,Ut.byteLength,D.STREAM_READ),L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Gt),D.readPixels(dt,bt,St,pt,U.convert(Yt),U.convert(Wt),0);let ae=I!==null?vt.get(I).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,ae);let xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ou(D,xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ut),D.deleteBuffer(Kt),D.deleteSync(xe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,dt=null,bt=0){let St=Math.pow(2,-bt),pt=Math.floor(L.image.width*St),Ut=Math.floor(L.image.height*St),Bt=dt!==null?dt.x:0,Gt=dt!==null?dt.y:0;Tt.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,bt,0,0,Bt,Gt,pt,Ut),lt.unbindTexture()};let vf=D.createFramebuffer(),Mf=D.createFramebuffer();this.copyTextureToTexture=function(L,dt,bt=null,St=null,pt=0,Ut=null){Ut===null&&(pt!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ut=pt,pt=0):Ut=0);let Bt,Gt,Vt,qt,Yt,Wt,Kt,ae,xe,ue=L.isCompressedTexture?L.mipmaps[Ut]:L.image;if(bt!==null)Bt=bt.max.x-bt.min.x,Gt=bt.max.y-bt.min.y,Vt=bt.isBox3?bt.max.z-bt.min.z:1,qt=bt.min.x,Yt=bt.min.y,Wt=bt.isBox3?bt.min.z:0;else{let hn=Math.pow(2,-pt);Bt=Math.floor(ue.width*hn),Gt=Math.floor(ue.height*hn),L.isDataArrayTexture?Vt=ue.depth:L.isData3DTexture?Vt=Math.floor(ue.depth*hn):Vt=1,qt=0,Yt=0,Wt=0}St!==null?(Kt=St.x,ae=St.y,xe=St.z):(Kt=0,ae=0,xe=0);let he=U.convert(dt.format),Xt=U.convert(dt.type),me;dt.isData3DTexture?(Tt.setTexture3D(dt,0),me=D.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(Tt.setTexture2DArray(dt,0),me=D.TEXTURE_2D_ARRAY):(Tt.setTexture2D(dt,0),me=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,dt.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,dt.unpackAlignment);let ie=D.getParameter(D.UNPACK_ROW_LENGTH),je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Gi=D.getParameter(D.UNPACK_SKIP_PIXELS),Ke=D.getParameter(D.UNPACK_SKIP_ROWS),Ls=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt);let ge=L.isDataArrayTexture||L.isData3DTexture,cn=dt.isDataArrayTexture||dt.isData3DTexture;if(L.isDepthTexture){let hn=vt.get(L),Be=vt.get(dt),Xe=vt.get(hn.__renderTarget),Za=vt.get(Be.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Xe.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let gi=0;gi<Vt;gi++)ge&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(L).__webglTexture,pt,Wt+gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(dt).__webglTexture,Ut,xe+gi)),D.blitFramebuffer(qt,Yt,Bt,Gt,Kt,ae,Bt,Gt,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(pt!==0||L.isRenderTargetTexture||vt.has(L)){let hn=vt.get(L),Be=vt.get(dt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,vf),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mf);for(let Xe=0;Xe<Vt;Xe++)ge?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,pt,Wt+Xe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,pt),cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,Ut,xe+Xe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,Ut),pt!==0?D.blitFramebuffer(qt,Yt,Bt,Gt,Kt,ae,Bt,Gt,D.COLOR_BUFFER_BIT,D.NEAREST):cn?D.copyTexSubImage3D(me,Ut,Kt,ae,xe+Xe,qt,Yt,Bt,Gt):D.copyTexSubImage2D(me,Ut,Kt,ae,qt,Yt,Bt,Gt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(me,Ut,Kt,ae,xe,Bt,Gt,Vt,he,Xt,ue.data):dt.isCompressedArrayTexture?D.compressedTexSubImage3D(me,Ut,Kt,ae,xe,Bt,Gt,Vt,he,ue.data):D.texSubImage3D(me,Ut,Kt,ae,xe,Bt,Gt,Vt,he,Xt,ue):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ut,Kt,ae,Bt,Gt,he,Xt,ue.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ut,Kt,ae,ue.width,ue.height,he,ue.data):D.texSubImage2D(D.TEXTURE_2D,Ut,Kt,ae,Bt,Gt,he,Xt,ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ls),Ut===0&&dt.generateMipmaps&&D.generateMipmap(me),lt.unbindTexture()},this.initRenderTarget=function(L){vt.get(L).__webglFramebuffer===void 0&&Tt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Tt.setTextureCube(L,0):L.isData3DTexture?Tt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Tt.setTexture2DArray(L,0):Tt.setTexture2D(L,0),lt.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,lt.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Gu={type:"change"},wc={type:"start"},Wu={type:"end"},Oa=new Ti,Hu=new qe,A_=Math.cos(70*ec.DEG2RAD),Ae=new q,Je=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sc=1e-6,Ba=class extends Ar{constructor(t,e=null){super(t,e),this.state=le.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new fn,this._lastTargetPosition=new q,this._quat=new fn().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xs,this._sphericalDelta=new xs,this._scale=1,this._panOffset=new q,this._rotateStart=new Lt,this._rotateEnd=new Lt,this._rotateDelta=new Lt,this._panStart=new Lt,this._panEnd=new Lt,this._panDelta=new Lt,this._dollyStart=new Lt,this._dollyEnd=new Lt,this._dollyDelta=new Lt,this._dollyDirection=new q,this._mouse=new Lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R_.bind(this),this._onPointerDown=C_.bind(this),this._onPointerUp=P_.bind(this),this._onContextMenu=O_.bind(this),this._onMouseWheel=L_.bind(this),this._onKeyDown=U_.bind(this),this._onTouchStart=N_.bind(this),this._onTouchMove=F_.bind(this),this._onMouseDown=I_.bind(this),this._onMouseMove=D_.bind(this),this._interceptControlDown=B_.bind(this),this._interceptControlUp=k_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gu),this.update(),this.state=le.NONE}update(t=null){let e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Je:n>Math.PI&&(n-=Je),s<-Math.PI?s+=Je:s>Math.PI&&(s-=Je),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ae.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Oa.origin.copy(this.object.position),Oa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oa.direction))<A_?this.object.lookAt(this.target):(Hu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oa.intersectPlane(Hu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sc||this._lastTargetPosition.distanceToSquared(this.target)>Sc?(this.dispatchEvent(Gu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Je/60*this.autoRotateSpeed*t:Je/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ae.copy(s).sub(this.target);let r=Ae.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function C_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function R_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function P_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=le.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function I_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(wc)}function D_(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function L_(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(wc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wu))}function U_(i){this.enabled!==!1&&this._handleKeyDown(i)}function N_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(wc)}function F_(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function O_(i){this.enabled!==!1&&i.preventDefault()}function B_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zi=.4*Math.PI/2;function As(i){return i<=0?[i,-.12]:i>=zi?[.4,-.12-.4-(i-zi)]:[.4*Math.sin(i/.4),-.12-.4*(1-Math.cos(i/.4))]}function Xu(i){return[As(-i),...Array.from({length:9},(t,e)=>As(zi*e/8)),As(zi+i+.1)]}function qu(i,t){let{h:e}=i.userData,n=e/i.children.length,s=-e+(e+zi)*t;for(let r of i.children){let[o,a]=As(s);if(r.position.set(0,o,a),s+n>0&&s<zi){let u=s+n,h=u+zi;for(let f=0;f<22;f++){let p=(u+h)/2,[g,x]=As(p);Math.hypot(g-o,x-a)<n?u=p:h=p}s=(u+h)/2}else s+=n;let[l,c]=As(s);r.rotation.x=Math.atan2(c-a,l-o)}}function z_(i,t,e,n){let s=i-t/2,r=i+t/2,o=s-(n.x<i?n.x+n.width/2:-e)-.25,a=(n.x>i?n.x-n.width/2:e)-r-.25;if(Math.min(o,a)>=t/2)return[1,-1].map(h=>({dir:h,start:i-h*t/2,travel:-h*t/2,track:0}));let l=o>a?1:-1,c=Math.max(2,Math.ceil(t/Math.max(o,a))),u=t/c;return Array.from({length:c},(h,f)=>({dir:l,start:i-l*t/2+l*f*u,travel:-l*(f+1)*u,track:f}))}function V_(i,t){return i.station?"concrete":i.apartments?i.apartments.compound?"iron":"none":i.w>=13?t&1?"iron":"cedar":t&1?"rail":"picket"}function Cs(i,t,e,n,s,r){let o=i.fenceStyle??V_(i,t);if(o==="none")return{style:o,runs:[],gates:[],leaves:[]};let a=o==="iron",l=o==="cedar",c=o==="picket",u=o==="concrete",h=a||l||u,f=u?1.58:a?1.48:l?1.37:c?.87:.95,p=u?.28:a?.32:l?.18:.14,g=i.plot[0]/2-.24,x=i.plot[1]/2-.24,m=[],d=[],S=[],_=new Qt;_.name="Perimeter",n.add(_);let v=new Qt;v.position.z=x,_.add(v);let A=(X,ct,H,...ft)=>{let Z=s(ct,H,...ft,X);return Z.userData.boundary=!0,Z};function T(X,ct,H=!1){let ft=f+(H?.16:.06),Z=p+(H?.05:0);A(X,"Fence post",u?"stucco":a?"stone":l?"iron":c?"trim":"wood",ct,ft/2,0,Z,ft,Z),A(X,"Post cap",a?"trim":l?"cedar":"shutter",ct,ft+.025,0,Z+.065,.07,Z+.065),H&&(A(X,"Gate collar",h?"iron":"shutter",ct,ft-.12,0,Z+.024,.075,Z+.024),h&&(A(X,"Gate lantern","gold",ct,ft+.16,0,.13,.2,.13),A(X,"Lantern cap","iron",ct,ft+.275,0,.21,.04,.21)))}function R(X,ct,H){let ft=H-ct,Z=(ct+H)/2;if(u)A(X,"Perimeter wall","stucco",Z,.74,0,ft,1.48,.18),A(X,"Wall base","shutter",Z,.14,0,ft,.28,.2),A(X,"Wall cap","roof",Z,1.525,0,ft,.09,.23);else if(a){A(X,"Garden wall","stone",Z,.39,0,ft,.78,.22),A(X,"Wall footing","shutter",Z,.085,0,ft,.17,.25),A(X,"Coping","trim",Z,.8,0,ft,.09,.27);for(let it of[.93,1.37])A(X,"Iron rail","iron",Z,it,0,ft,.047,.065);let Y=Math.ceil(ft/.24);for(let it=0;it<Y;it++){let xt=ct+ft*(it+.5)/Y;A(X,"Baluster","iron",xt,1.165,0,.046,.66,.046)}}else if(l){for(let Y=0;Y<7;Y++)A(X,"Cedar slat",Y===0||Y===5?"wood":"cedar",Z,.16+Y*.184,0,ft,.158,.085);A(X,"Top rail","iron",Z,1.33,0,ft,.065,.12)}else if(c){for(let it of[.24,.63])A(X,"Picket rail","trim",Z,it,-.042,ft,.088,.06);let Y=Math.max(1,Math.round(ft/.235));for(let it=0;it<Y;it++){let xt=ct+ft*(it+.5)/Y,At=.78+.08*Math.cos((it+.5)*Math.PI*2/Y);A(X,"Picket","trim",xt,At/2+.035,.01,.128,At-.07,.055)}}else for(let Y of[.23,.53,.83])A(X,"Timber rail",Y===.83?"shutter":"cedar",Z,Y,0,ft,.145,.086)}function I(X,ct,H,ft,Z,Y){if(!(ft<=0))if(r){let At=function(_t,E,z){b(X+it*_t,ct+xt*_t,Math.atan2(-E[1],E[0]),z,!1,!1)},it=Math.round(Math.cos(H)),xt=-Math.round(Math.sin(H));for(let[_t,E]of r.fence([X,ct],[it,xt],ft,At))b(X+_t*it,ct+_t*xt,H,E-_t,_t>0||Z,E<ft||Y)}else b(X,ct,H,ft,Z,Y)}function b(X,ct,H,ft,Z,Y){let it=new Qt;it.position.set(X,0,ct),it.rotation.y=H,_.add(it);let xt=Math.max(1,Math.ceil(ft/(h?2.65:2.15)));for(let E=0;E<=xt;E++){let z=ft*E/xt;(E===0?Z:E!==xt||Y)&&T(it,z),E<xt&&R(it,z,ft*(E+1)/xt)}let At=Math.round(Math.cos(H))*ft,_t=-Math.round(Math.sin(H))*ft;d.push([X,ct,X+At,ct+_t,p])}function w(X,ct,H){let ft=X==="driveway",Z=ft&&!i.station,Y=Z?z_(ct,H,g,N.find(z=>z.kind==="walk")):(ft?[1,-1]:[Math.sign(i.entry)||1]).map(z=>({dir:z,start:ct-z*H/2})),it=H/Y.length,xt=.062,At=p/2+.105,_t=Z?Y.at(-1).track*xt:0,E={kind:X,x:ct,z:Z?x-At-_t/2:x,width:H,open:!1,leaves:Y.length,depth:Z?_t+.08:.11};m.push(E);for(let z of[-1,1])T(v,ct+z*(H+p+.05)/2,!0);for(let{dir:z,start:nt,travel:mt,track:B}of Y){let ut=new Qt;ut.name=X+" gate",ut.position.set(nt,0,x),ut.userData={gate:E,dir:z,w:it,h:f+.12,t:0},_.add(ut),S.push(ut);let wt=Z?.28:1,D=($,lt,gt,vt,Tt,Rt,Nt,F)=>A(ut,$,lt,z*gt,vt,Tt*wt,Rt,Nt,F*wt),ht=h?"iron":c?"shutter":"wood";if(Z){let $=-At-B*xt;ut.position.z+=$,ut.userData.slideDistance=mt,A(v,"Gate track",ht,nt+(z*it+mt)/2,.015,$,it+Math.abs(mt),.024,.042);for(let lt of[.064,it-.064])D("Gate roller",ht,lt,.059,0,.11,.064,.15)}let Q=f-.11;for(let $ of[.064,it-.064])D("Gate stile",ht,$,(Q+.16)/2,0,.074,Q,.09);for(let $ of[.19,Q])D("Gate rail",ht,it/2,$,-.015,it-.066,.083,.095);if(u){for(let $=0;$<3;$++)D("Gate bar",$===2?"accent":"zinc",it/2,.48+$*.34,0,it-.12,.13,.078);D("Reflector","line",it/2,1.16,.044,.34,.075,.014)}else if(l)for(let $=0;$<6;$++)D("Cedar gate","cedar",it/2,.32+$*.165,.018,it-.19,.137,.065);else if(a||c){let $=Math.ceil(it/(a?.21:.19));for(let lt=0;lt<$;lt++){let gt=(lt+.5)/$,vt=.11+(it-.22)*gt,Tt=Z?(nt+z*vt-ct)/H+.5:gt,Rt=Math.sin(Tt*Math.PI)*.16,Nt=f+Rt;D("Gate upright",a?"iron":"trim",vt,(Nt+.09)/2,.046,a?.05:.112,Nt-.09,.05),a&&(D("Brass detail","gold",vt,Q-.18,.047,.072,.072,.072).rotation.z=Math.PI/4)}}else{D("Gate rail","cedar",it/2,.5,0,it-.15,.12,.06);let $=it-.21,lt=Q-.19;D("Gate brace","shutter",it/2,(Q+.19)/2,.07,Math.hypot($,lt),.085,.055).rotation.z=z*Math.atan2(lt,$)}(!_t||B===Y.length-1)&&D("Latch",h?"gold":"iron",it-.105,Q-.095,.098,.12,.085,.07)}}let N=i.station?[...i.station.entrances]:[{kind:"walk",x:e.pathEdge[0],width:i.apartments?1.98:1.56}];!i.station&&e.drivewayEdge&&N.push({kind:"driveway",x:e.drivewayEdge[0],width:i.apartments?i.parking==="front"?5.6:3.98:i.garage?i.garage-.34:3.2});let G=i.station?.flow;G?.version===2&&i.station.gated&&N.push(...G.exits);let V=G?.through?G.exits:[],j=-g;for(let{x:X,width:ct}of[...V].sort((H,ft)=>H.x-ft.x))I(j,-x,0,X-ct/2-j,!0,!0),j=X+ct/2;I(j,-x,0,g-j,!0,!0);for(let X of[-g,g])I(X,-x,-Math.PI/2,2*x,!1,!0);if(i.station&&!i.station.gated)return{style:o,runs:d,gates:m,leaves:S};let J=-g;for(let{kind:X,x:ct,width:H}of N.sort((ft,Z)=>ft.x-Z.x))I(J,x,0,ct-H/2-J,!1,!1),w(X,ct,H),J=ct+H/2;return I(J,x,0,g-J,!1,!1),{style:o,runs:d,gates:m,leaves:S}}function Ec(i,t){let e=i.userData,n=e.gate?e.gate.open:e.open;if(e.t===+n)return!1;e.t=Math.min(1,Math.max(0,e.t+t*(n?1:-1)*(e.garage?.56:e.gate?1.12:1.48)));let s=e.t*e.t*(3-2*e.t);return i.quaternion.copy(e.closed),e.slideDistance?(i.position.copy(e.origin),i.translateX(e.slideDistance*s)):e.garage?qu(i,s):i.rotateY(s*Math.PI/2*(e.dir||1)),!0}function Yu(i,t,{root:e,box:n,slab:s,face:r,mesh:o,leaf:a,world:l}){let{parking:c,parkX:u,parkZ:h,plot:[f,p],x:g,z:x,w:m,d,entry:S}=i,{bays:_,side:v,premium:A}=i.apartments,T=p/2,R=x+d/2,I=x-d/2,b=g+S;t.frontDoor=[b,R],t.pathEdge=[b,T],u!==null&&(t.parkingEntrance=[u,h],t.drivewayEdge=[u,T]);let w=!1,N=Cs(i,0,t,e,n,l);function G(...j){let J=n(...j);return J.userData.landscape=!0,J.userData.underground=w,J}function V(j,J,X,ct){s("Drive","drive",j,(J+X)/2,ct,X-J,.004).userData.underground=w}if(s("Walk","path",b,(R+T)/2,1.78,T-R,.012),!l&&c!=="basement"&&s("Lawn","plot",0,0,f,p,-.02),c==="side"||c==="back"){let j=c==="back"?-v:v,J=g+j*(m/2+(c==="back"?1.04:.55)),X=R+1.61,ct=c==="back"?I-1.38:I-.15;s("Walk","path",J,(ct+X+.45)/2,.9,X+.45-ct,.012);let H=b+j*.89,ft=J-j*.45;s("Walk","path",(H+ft)/2,X,Math.abs(ft-H),.9,.012),c==="back"&&s("Walk","path",J-j*.495,I-.96,.09,.84,.012)}if(c==="front"&&V(u,h,T,5.45),c==="side"){let j=g+v*(m/2+1.05),J=u+v*2.9;V((j+J)/2,I-.6,R+.6,Math.abs(J-j)),V(u,R+.6,T,3.65)}if(c==="back"){let j=g-v*(m/2+.5),J=u+v*1.85;V((j+J)/2,I-11.9,I-.65,Math.abs(J-j)),V(u,I-.65,T,3.7)}if(c==="basement"){let H=function(_t,E,z,nt){let mt=(_t+z)/2,B=(E+nt)/2;s("Lawn","plot",mt,B,z-_t,nt-E,-.02),G("Basement soffit","drive",mt,-.13,B,z-_t,.18,nt-E)},j=T-2.5,J=h-6.35,X=2.75,ct=I+4.2,ft=v>0?-f/2:u+1.85,Z=v>0?u-1.85:f/2;H(ft,-T,b-1.4,T),H(b+1.4,-T,Z,T),H(b-1.4,-T,b+1.4,I),H(b-1.4,ct,b+1.4,T),H(Math.min(u+v*1.85,v*f/2),-T,Math.max(u+v*1.85,v*f/2),T),H(u-1.85,-T,u+1.85,J),H(u-1.85,j,u+1.85,T),G("Plot base","stone",0,-1.43,T-.07,f,2.81,.14),G("Plot base","stone",0,-1.43,-T+.07,f,2.81,.14);for(let _t of[-1,1])G("Plot base","stone",_t*(f/2-.07),-1.43,0,.14,2.81,p);w=!0,V(u,j,T,3.7);let Y=r("Ramp","drive",[[u-1.85,.004,j],[u+1.85,.004,j],[u+1.85,-X,h],[u-1.85,-X,h]]);Y.userData.projection="driveway",Y.userData.underground=!0,s("Drive","drive",u,(h+J)/2,3.7,h-J,-X).userData.underground=!0;let it=u-v*1.85,xt=g-v*m/2,At=s("Basement","drive",(it+xt)/2,(J+R)/2,Math.abs(it-xt),R-J,-X);At.userData.landscape=!0,At.userData.underground=!0;for(let _t of[-1,1]){let E=u+_t*1.92,z=_t===v?J:h;G("Retaining wall","stucco",E,-1.36,(j+z)/2,.15,2.8,j-z),G("Guard curb","stone",E,.18,(j+J)/2,.22,.36,j-J);for(let nt of[.62,1.06])G("Ramp rail","iron",E,nt,(j+J)/2,.07,.06,j-J);for(let nt=0;nt<=13;nt++)G("Guard post","iron",E,.69,j-(j-J)*nt/13,.06,.78,.06)}G("Garage end wall","stucco",(u+v*1.95+xt)/2,-1.38,J,Math.abs(u+v*1.95-xt),2.75,.16),G("Ramp barrier","stone",u,.51,J,4.01,1.05,.18),G("Garage wall","stucco",xt,-1.39,(J+R)/2,.16,2.75,R-J),G("Garage wall","stucco",(it+xt)/2,-1.39,R,Math.abs(it-xt),2.75,.16);for(let _t=0;_t<3;_t++){let E=u+v*(.9-_t*.78);for(let z of[-1,1]){let nt=G("Turn marker","line",E,-X+.018,h-3+z*.25,.61,.025,.15);nt.rotation.y=-v*z*.78}}for(let _t of[-1,1]){let E=b+_t*1.88,z=_t===v?it:xt;G("Store room","stone",(E+z)/2,-1.49,I+3.3,Math.abs(E-z),2.53,.15),G("Store return","stone",E,-1.49,I+(d+3.3)/2,.15,2.53,d-3.3),G("Store door","shutter",E-_t*.08,-1.66,R-1.8,.12,2.18,1.26),G("Garage light","gold",b+_t*4.7,-.26,I-5,.32,.065,2.4),G("Garage column","stone",b+_t*1.66,-1.46,I,.32,2.58,.32)}for(let _t=1;_t<17;_t++){let E=.004-(.004+X)*_t/17;G("Traction strip","zinc",u,E+.012,j-_t,3.56,.018,.075).rotation.x=-.16}for(let _t of[-1,1]){let E=G("Ramp arrow","line",u+_t*.22,.014,j+.85,.12,.016,.78);E.rotation.y=_t*.65}for(let _t=-5;_t<=5;_t++)G("Drain grate","iron",u+_t*.31,-X+.01,h,.265,.02,.24)}for(let j of _){let Z=function(Y,it,xt,At,_t,E,z=.016){return G(Y,it,J+(ct?At*ft:xt),H+.01+z/2,X+(ct?xt:At*ft),ct?E:_t,z,ct?_t:E)},{x:J,z:X,across:ct,y:H}=j,ft=ct?-v:c==="basement"?1:-1;for(let Y of[-1,1])Z("Parking stripe","line",Y*1.3,0,.048,5.08);Z("Wheel stop","stone",0,1.86,1.74,.17,.135)}w=!1;for(let j of[-1,1]){let J=g+j*(m/2-2.16);G("Planter","stone",J,.205,R+.66,3.16,.41,.82);for(let X=-3;X<=3;X++){let ct=o("Shrub",a,X%2?"leaf":"lime");if(ct.position.set(J+X*.412,.53,R+.66),ct.scale.set(.39,.32+.085*Math.cos(X*4),.36),A){let H=o("Bloom",a,X%2?"flower":"gold");H.position.set(J+X*.41,.81,R+.75),H.scale.setScalar(.093)}}if(T-R>4&&!(c==="front"&&j===v)){let X=J,ct=T-1.95;G("Garden tree","wood",X,1.32,ct,.17,2.64,.17);for(let[H,ft,Z]of[[0,3,1.02],[-.55,2.38,.84],[.52,2.43,.77]]){let Y=o("Shrub",a,H<0?"leaf":"lime");Y.position.set(X+H,ft,ct),Y.scale.set(Z,Z*1.23,Z)}}}return N}function Zu(i,t,e){let{box:n,wall:s,slab:r,profileRoof:o,drain:a,mesh:l,leaf:c}=e,{x:u,z:h,w:f,d:p,entry:g,roofForm:x,blocks:m}=i,{height:d,core:S,premium:_,style:v,storey:A}=i.apartments,T=h+p/2,R=h-p/2,I=u+g,b=Yu(i,t,e),w=x==="terrace",N={...m[0],h:d},G=_?"trim":"shutter";function V(Z,Y,it,xt,At,_t,E,z){let nt=n(Z,Y,it,xt,At,_t,E,z);return nt.userData.landscape=!0,nt}function j(Z,Y){let it=u+Z.u,xt=v===3?3.85:v===2?3.48:3.05,At=_?1.47:1.09,_t=T+At-.08;n("Balcony floor","trim",it,Y-.065,T+At/2,xt,.19,At),V("Balcony fascia",v===3?"shutter":"stone",it,Y-.055,_t+.084,xt,.12,.048);for(let E of[.16,1.08]){V("Handrail","iron",it,Y+E,_t,xt-.09,.06,.06);for(let z of[-1,1])V("Return rail","iron",it+z*(xt/2-.075),Y+E,(_t+T)/2,.055,.06,At-.08)}for(let E of[-1,1])for(let z=0;z<7;z++)V("Baluster","iron",it+E*(xt/2-.075),Y+.57,_t-z*(At-.1)/7,.044,1.04,.044);if(v===3){V("Privacy panel","shutter",it,Y+.56,_t,xt-.12,.87,.075);for(let E=-8;E<=8;E++)V("Screen rib","cedar",it+E*.21,Y+.56,_t+.065,.095,.84,.058)}else{let E=Math.ceil(xt/.16);for(let z=0;z<=E;z++)V("Baluster","iron",it+(z/E-.5)*(xt-.15),Y+.57,_t,.037,1.04,.037)}if(_){let E=it+Math.sign(Z.u)*.92;V("Flower box","accent",E,.83+Y,_t+.125,1.08,.23,.26);for(let z=-2;z<=2;z++){let nt=l("Shrub",c,z%2?"lime":"leaf");nt.position.set(E+z*.193,Y+1.02,_t+.16),nt.scale.set(.177,.15,.14)}}}let J=2.8,X=R+4.2;function ct(Z){if(Z===0&&i.parking!=="basement"){r("Floor","inside",u,h,f,p,0);return}let Y=Z===0?"Floor":"Upper floor",it=Z===d?"drive":"inside";for(let xt of[-1,1]){let At=u+xt*f/2,_t=I+xt*J/2;r(Y,it,(At+_t)/2,h,Math.abs(At-_t),p,Z)}r(Y,it,I,(X+T)/2,J,T-X,Z)}function H(Z,Y){for(let it=0;it<9;it++){let xt=Y/18;for(let At of[-1,1]){let _t=At===-1?it:17-it;V("Stair tread","floor",I+At*.69,Z+(_t+.5)*xt,X-(it+.5)*.3,1.34,xt,.3)}}V("Half landing","floor",I,Z+Y/2-.09,R+.75,J,.18,1.5);for(let it of[-1,1]){let xt=V("Stair rail","iron",I+it*.046,Z+Y*(it<0?.25:.75)+.93,X-1.35,.055,.055,Math.hypot(2.7,Y/2));xt.rotation.x=-it*Math.atan2(Y/2,2.7);for(let At=0;At<=4;At++)V("Newel","iron",I+it*.046,Z+Y*(it<0?At/8:1-At/8)+.46,X-At*.675,.053,.94,.053)}}for(let Z of m){for(let it of["front","back","left","right"])s(Z,it);ct(Z.base),(Z.base+A<d-.01||w)&&H(Z.base,A);for(let it of[-1,1]){let xt=I+it*S/2;for(let[At,_t]of[[R,R+4.9],[R+5.95,T]])V("Party wall","stucco",xt,Z.base+A/2,(At+_t)/2,.15,A,_t-At);V("Unit lintel","stucco",xt,Z.base+2.65,R+5.425,.15,.9,1.05),V("Flat entrance","wood",xt,Z.base+1.1,R+5.425,.08,2.2,1.05),V("Unit handle","gold",xt-it*.08,Z.base+1,R+5.75,.1,.08,.12)}let Y=Z.base;if(Y>0)for(let it of i.holes.filter(xt=>xt.block===Z.name&&xt.room==="balcony"))j(it,Y);for(let it of[-1,1]){let xt=I+it*(S/2-.18);if(v===2){let At=i.holes.find(E=>E.block===Z.name&&E.face==="front"&&E.u*it>1&&["hall","balcony"].includes(E.room)),_t=u+At.u+it*1.79;V("Balcony fin","trim",_t,Y+A/2,T+.73,.15,A,1.49),V("Fin reveal","cedar",_t,Y+A/2,T+1.49,.1,A,.035)}if(V("Portal pier",v===3?"cedar":G,xt,Y+A/2,T+.12,.33,A,.27),V("Floor course",G,u,Y+.055,h+it*p/2,f+.16,.14,.17),V("Side course",G,u+it*f/2,Y+.055,h,.17,.14,p),_){let At=u+it*(f/2-.36);V("Corner pilaster","shutter",At,Y+A/2,T+.072,.24,A,.16),V("Window shade","trim",At-it*1.03,Y+2.55,T+.27,2,.11,.6),V("Side shade","trim",u+it*(f/2+.24),Y+2.55,h+p/2-2.36,.5,.1,1.76)}}if(V("Spandrel","shutter",I,Y+2.82,T+.04,S-.5,.54,.115),v===3)for(let it=-4;it<=4;it++)V("Timber strip","cedar",I+it*.29,Y+2.82,T+.12,.098,.54,.08)}if(i.parking==="basement"){let Z=e.root.children.length;H(-2.75,2.75);for(let Y of e.root.children.slice(Z))Y.userData.underground=!0}let ft=v===0?1.07:1.68;n("Lobby canopy","shutter",I,2.59,T+ft/2,S+.12,.19,ft),V("Canopy lip","trim",I,2.59,T+ft,S+.13,.085,.048);for(let Z of[-1,1])V("Sconce","iron",I+Z*1.07,1.82,T+.08,.18,.48,.165),V("Entry light","gold",I+Z*1.07,1.82,T+.18,.135,.36,.065),_&&V("Canopy support","shutter",I+Z*1.64,1.27,T+ft-.16,.14,2.54,.14);if(!w)o(N,x),r("Ceiling","light",u,h,f,p,d-.01);else{ct(d);for(let Y of[-1,1])n("Parapet","trim",u,d+.51,h+Y*p/2,f+.18,1.02,.18),n("Parapet","trim",u+Y*f/2,d+.51,h,.18,1.02,p),V("Coping","roof",u,d+1.04,h+Y*p/2,f+.3,.095,.28),V("Coping","roof",u+Y*f/2,d+1.04,h,.28,.095,p),V("Stair enclosure","stucco",I+Y*1.65,d+1.23,R+2.85,.13,2.46,5.7),V("Stair return","stucco",I+Y*1.11,d+1.23,R+5.7,1.12,2.46,.14);V("Stair enclosure","stucco",I,d+1.23,R,3.3,2.46,.14),V("Terrace door","accent",I,d+1.08,R+5.7,1.12,2.16,.09),V("Door handle","gold",I+.42,d+1,R+5.81,.08,.09,.14),V("Headwall","stucco",I,d+2.31,R+5.7,1.12,.3,.14),V("Stair cap","roof",I,d+2.5,R+2.85,3.72,.18,6.1);let Z=u+f*.285;if(_){for(let Y of[-1,1])for(let it of[-1,1])V("Pergola post","cedar",Z+2*Y,d+1.21,h+1.73*it,.14,2.42,.14);for(let Y of[-1,1])V("Pergola beam","cedar",Z,d+2.45,h+1.73*Y,4.48,.18,.19);for(let Y=-6;Y<=6;Y++)V("Pergola slat","cedar",Z+Y*.355,d+2.61,h,.17,.14,4.16)}for(let Y of[-1,1]){V("Seat","cedar",Z,d+.44,h+Y*1.16,2.7,.11,.53);for(let it of[-1,1])V("Seat base","stone",Z+it,d+.19,h+Y*1.16,.22,.38,.44);V("Roof planter","stone",u-f*.31,d+.28,h+Y*2.23,3.4,.56,.92);for(let it=-3;it<=3;it++){let xt=l("Shrub",c,it%2?"leaf":"lime");xt.position.set(u-f*.31+it*.447,d+.69,h+Y*2.23),xt.scale.set(.49,.38,.48)}}}for(let Z of["front","back"])if(a(N,Z,-f/2,0),a(N,Z,0,f/2,0,!0),w)for(let Y of[-1,1])V("Scupper","zinc",u+Y*(f/2-.18),d+.04,h+(Z==="front"?1:-1)*(p/2+.16),.21,.17,.38);if(x==="hip")for(let Z of["left","right"])a(N,Z,-p/2,p/2);return b}var Tc=new Map,Ac={logo:[0,0,1024,248],prices:[0,256,600,540],market:[0,808,704,150],counter:[0,959,680,65],wc:[710,808,300,150],screen:[620,256,396,260],in:[620,684,116,100],out:[740,684,148,100],air:[892,684,130,100],...Object.fromEntries([1,2,3,4].map(i=>[i,[620+(i-1)*100,540,96,128]]))};function G_(i,t){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");function s(a,l,c,u,h="#ffffff",f="900",p="center"){n.font=f+" "+u+"px Arial, sans-serif",n.fillStyle=h,n.textAlign=p,n.textBaseline="middle",n.fillText(a,l,c)}function r(a,l,c,u,h,f,p=!1){n.beginPath(),n.ellipse(a,l,c,u,h,0,2*Math.PI),p?(n.strokeStyle=f,n.lineWidth=13,n.stroke()):(n.fillStyle=f,n.fill())}if(i==="Rush"){for(let a=0;a<3;a++){let l=22+a*60;n.fillStyle=a===2?"white":t,n.beginPath(),n.moveTo(l,201),n.lineTo(l+76,43),n.lineTo(l+124,43),n.lineTo(l+48,201),n.fill()}s("RUSH",620,139,240,"white","italic 900")}else i==="Orbit"?(r(145,124,80,80,0,"white"),r(145,124,136,36,-.52,t,!0),r(237,48,19,19,0,"white"),s("ORBIT",638,137,216)):(r(85,141,82,41,.72,t),r(183,106,97,48,-.91,"white"),s("GROVE",640,137,188));n.fillStyle="#132331",n.fillRect(...Ac.prices);for(let[a,[l,c]]of[["REG","92.9"],["PLUS","97.9"],["DIESEL","89.9"]].entries()){let u=346+a*180;n.fillStyle="#283745",n.fillRect(14,u-77,572,154),s(l,29,u,53,"white","bold","left"),s(c,567,u+6,126,a===2?"#a2ffba":"#ffdc79","bold","right")}s("M A R K E T",352,892,111),s("PAY  \u2022  SNACKS",340,995,64),s("WC",860,893,127),s("IN",678,738,74),s("OUT",814,738,60),s("AIR",957,738,68),n.fillStyle="#0e202c",n.fillRect(...Ac.screen),s("00.00",817,337,95,"#a0f7d1","bold"),s("LITRES",817,452,46);for(let a=1;a<=4;a++)s(a,668+(a-1)*100,610,116);let o=new Ai(e);return o.colorSpace=Re,o.anisotropy=8,o}function Ju(i,{mats:t,mesh:e}){let{brand:n}=i.station;return Tc.has(n)||Tc.set(n,G_(n,i.palette.stripe)),t.sign=new Bn({map:Tc.get(n),alphaTest:.4}),t.sign.name="sign",(s,r,o,a,l,c,u=0)=>{let[h,f,p,g]=Ac[s],x=new Pi(l,c),m=x.attributes.uv;for(let S=0;S<m.count;S++)m.setXY(S,(h+p*m.getX(S))/1024,1-(f+g*(1-m.getY(S)))/1024);let d=e("Sign "+s,x,"sign");return d.position.set(r,o,a),d.rotation.y=u,d.castShadow=!1,d.userData.landscape=!0,d}}function $u(i,{box:t,slab:e,paint:n,detail:s,face:r,mesh:o,leaf:a,label:l}){let{pumps:c,side:u,flow:h,gated:f,entrances:p,bays:g,across:x}=i.station,[m,d]=i.plot,S=d/2,_=m/2,v=H=>u*(H-_),A=i.z+i.d/2,T=p.at(-1),R=c.length===4,I=h.through?-S+.55:R?A:-S+.52,b=f?S-.5:S;if(e("Lawn","zinc",0,0,m,d,-.018),e("Drive","drive",v((m+1.18)/2),(I+b)/2,m-2.18,b-I,0),h.through)for(let H of h.exits)e("Drive","drive",H.x,-S+.275,H.width-.4,.55,0);if(f)for(let H of h.entries?[...h.entries,...h.exits]:p.slice(0,2))e("Drive","drive",H.x,S-.25,H.width-.32,.5,0);for(let H=I+4;H<b;H+=4.5)n("Concrete joint","joint",u*.6,H,m-2.2,.034,.004);for(let H=-_+4;H<_-2;H+=4.4)n("Concrete joint","joint",H,(b+I)/2,.034,b-I,.005);let w=Math.min(1.68,u*i.x+_-i.w/2-.22),N=R&&!h.through?u*g.at(-1)+_-1.36:u*i.x+_+i.w/2+(R?4.65:.22),G=1.9;e("Walk","path",T.x,(A+S)/2,1.62,S-A,.025),e("Landing","path",v((N+w)/2),A+G/2,N-w,G,.028);function V(H,ft){s("Footway bollard","shutter",H,.44,ft,.14,.88,.14),s("Reflector","safety",H,.73,ft,.15,.09,.15)}let j=f?S-2:S-.3,J=A+G+.05;if(j>J){s("Kerb","trim",v(2.5),.068,(J+j)/2,.14,.136,j-J);for(let H=J+.4;H<j;H+=2.45)V(v(2.5),H)}for(let H=2.95;H<N;H+=1.85)V(v(H),A+G-.1);s("Safety kerb","trim",v((N+2.5)/2),.07,A+G-.03,N-2.5,.14,.14);for(let H of g){let ft=h.through?A+4.6:A-1.68;h.through||e("Drive","drive",H,A-2.14,2.72,4.28,0);for(let Z of[-1,1])n("Bay stripe","line",H+Z*1.31,ft,.085,5.12);s("Wheel stop","safety",H,.08,ft-1.86,1.74,.16,.2)}function X(H,ft,Z,Y){let it=v(H);t("Floor","stucco",it,.17,ft,Z,.34,Y),s("Soil","iron",it,.34,ft,Z-.15,.04,Y-.15);let xt=Math.max(Z,Y),At=Math.floor(xt/.93);for(let _t=0;_t<At;_t++){let E=o("Shrub",a,_t%3?"leaf":"lime"),z=((_t+.5)/At-.5)*xt;E.position.set(it+(Z>Y?z:0),.62,ft+(Y>Z?z:0)),E.scale.set(Z>Y?.59:Z*.45,_t%2?.7:.54,Y>Z?.59:Y*.46)}}x?X(17.8,-S+1.16,9.4,1.22):h.through?(R||X(3.45,-S+1.17,4.55,1.2),R&&X(14.1,S-6.45,1.75,9.4)):h.lanes?X(h.exits[0].x*u+_-5.5,S-6.1,2.45,8.5):R||X(11.9,S-5,4.15,1.6);function ct({x:H,z:ft,angle:Z}){let Y=Math.sin(Z),it=-Math.cos(Z),xt=(_t,E)=>[H+E*Y-_t*it,.022,ft+E*it+_t*Y];n("Lane arrow","line",H-Y*.35,ft-it*.35,.23,1.54,.021).rotation.y=-Z;let At=r("Lane arrow","line",[xt(-.64,.4),xt(.64,.4),xt(0,1.26)]);At.castShadow=!1,At.userData.landscape=!0}for(let[H,ft]of h.routes.entries()){let Z=h.lanes?.[H],Y=Us(ft,.32);if(Z&&h.lanes.length>1){let[it,xt]=ft[0].start;if(n("Lane number","accent",it,xt-1.06,1.24,1.36,.02),l(Z.pumpId,it,.029,xt-1.06,.95,1.24).rotation.x=-Math.PI/2,ct(Hi(ft,2.98)),Z.merge){let At=Hi(ft,Z.yieldAt+3.95);for(let _t=-3;_t<=3;_t++)n("Yield line","line",At.x+_t*.38,At.z,.25,.23,.018)}}else ct(Y[5]);(!Z?.merge||H===0)&&ct(Y.at(-6));for(let it of ft)if(it.center){if(Z?.merge&&H>0&&it===ft.at(-2))continue;let xt=Us([it],.85);ct(xt[Math.floor(xt.length/2)]);for(let{x:At,z:_t,angle:E}of xt){let z=Math.cos(E)*it.side,nt=Math.sin(E)*it.side;n("Turning guide","line",At+z*1.93,_t+nt*1.93,.105,.49,.016).rotation.y=-E}}}for(let{x:H,z:ft,angle:Z,kind:Y}of h.places){let E=function(z,nt,mt,B){n(it?"Queue marking":"Fuel bay",xt,H+nt*At-z*_t,ft+nt*_t+z*At,mt,B,.016).rotation.y=-Z},it=Y==="queue",xt=it?"safety":"line",At=Math.sin(Z),_t=-Math.cos(Z);for(let z of[-1,1])for(let nt of[-1,1])E(z*1.42,nt*2.1,.105,1.05),E(z*1.1,nt*2.58,.7,.1);it&&E(0,2.58,1.6,.105)}}function ju(i,t,e){let{box:n,slab:s,mesh:r,root:o,mats:a}=e,{brand:l,pumps:c,sign:u,side:h,canopy:f,entrances:p,bays:g,gated:x,across:m}=i.station,[d,S]=i.plot.map(B=>B/2),{flow:_}=i.station,v=p[0],A=_?.exits[0]||p[1],T=p.at(-1),R=i.z+i.d/2,I=i.blocks[0].name==="Counter",b=Ju(i,e),w=l==="Rush",N=l==="Orbit",G=l==="Grove";for(let B of["stripe","accent","trim"]){let ut=a[B];ut.emissive=ut.color,ut.emissiveIntensity=B==="stripe"?.65:B==="accent"?.24:.09}function V(...B){let ut=n(...B);return ut.userData.landscape=!0,ut}if(Object.assign(t,{frontDoor:[i.x+i.entry,R],pathEdge:[T.x,S],parkingEntrance:_?[_.places[1].x,i.parkZ]:m?[f.x,i.parkZ]:[v.x,f.z],drivewayEdge:[v.x,S],exitEdge:[A.x,A.z??S]}),_){let B=["","second","third","fourth"],ut=_.entries||p.slice(0,_.exits.length);for(let wt=1;wt<ut.length;wt++)t[B[wt]+"DrivewayEdge"]=[ut[wt].x,S];for(let wt=1;wt<_.exits.length;wt++)t[B[wt]+"ExitEdge"]=[_.exits[wt].x,-S]}let j=Cs(i,0,t,o,n,e.world);if(j.gates.length)for(let{x:B,width:ut}of[_?.entries?.at(-1)||v,A]){let wt=B+(_?.entries?h*(B===A.x?-1:1):-Math.sign(B))*(ut/2+.9),D=V("Gate sign","roof",wt,1,S-.12,.9,.64,.09);D.userData.boundary=!0,b(B===A.x?"out":"in",wt,1,S-.065,.8,.56)}function J(B,ut,wt,D,ht,Q,$=.012){let lt=s(B,ut,0,0,ht,Q,$);return lt.position.set(wt,0,D),lt.userData.landscape=!0,lt}_?$u(i,{...e,paint:J,detail:V,label:b}):X();function X(){s("Lawn","zinc",0,0,2*d,2*S,-.016);let B=x?S-.48:S,ut=I?-S+.5:R;if(s("Drive","drive",h*.5,(ut+B)/2,2*d-2,B-ut,0),x)for(let Q of[v,A])s("Drive","drive",Q.x,S-.24,Q.width-.12,.48,0);s("Walk","path",T.x,(R+S)/2,1.45,S-R,.02);let wt=I?Math.min(h*i.x-i.w/2-.37,-d+1.68):-d+1.65,D=h*i.x+i.w/2+(I?.37:4.78),ht=i.station.layout==="Roadside"?1.4:1.76;s("Landing","path",h*(wt+D)/2,R+ht/2,D-wt,ht,.023);for(let Q=ut+1.9;Q<B;Q+=4.2)J("Concrete joint","joint",h*.5,Q,2*d-2,.032,.004);for(let Q=-d+4;Q<d-1;Q+=4.5)J("Concrete joint","joint",Q,(B+ut)/2,.032,B-ut,.005);for(let{x:Q,width:$}of[v,A]){if(m){let Tt=i.parkZ;J("Lane arrow","line",Q-.34,Tt,1.64,.22);let Rt=e.face("Lane arrow","line",[[Q+.48,.012,Tt-.58],[Q+.48,.012,Tt+.58],[Q+1.21,.012,Tt]]);Rt.castShadow=!1,Rt.userData.landscape=!0;continue}let lt=Q<0?-1:1,gt=S-3;J("Lane arrow","line",Q,gt-lt*.53,.36,1.96);let vt=e.face("Lane arrow","line",[[Q-.94,.012,gt+lt*.45],[Q+.94,.012,gt+lt*.45],[Q,.012,gt+lt*1.65]]);vt.castShadow=!1,vt.userData.landscape=!0;for(let Tt of[-1,1])J("Lane stripe","line",Q+Tt*($/2-.28),gt,.11,4.3)}if(I){let Q=d-1.4,$=h*(d/2-.1);n("Floor","stucco",$,.19,-S+1.08,Q,.38,1.1);for(let lt=0;lt<Math.floor(Q);lt++){let gt=r("Shrub",e.leaf,lt%3?"leaf":"lime");gt.position.set($+lt-(Math.floor(Q)-1)/2,.65,-S+1.08),gt.scale.set(.64,lt%2?.68:.51,.52)}}for(let Q of g){s("Drive","drive",Q,R-2.13,2.72,4.26,0);for(let $ of[-1,1])J("Bay stripe","line",Q+$*1.31,R-1.66,.085,5.16);V("Wheel stop","safety",Q,.08,R-3.5,1.76,.16,.2)}}for(let B of i.blocks){let ut=B.name==="Market",wt=B.z+B.d/2;if(s("Floor","floor",B.x,B.z,B.w,B.d,.006),B.name==="Counter"){H_(B,h,i.station.layout,{...e,detail:V,label:b});continue}for(let ht of["front","back","left","right"])e.wall(B,ht);n("Flat roof","roof",B.x,B.h+.14,B.z,B.w+.38,.3,B.d+.38),V("Roof inset","zinc",B.x,B.h+.3,B.z,B.w-.25,.04,B.d-.26);let D=ut?.85:.6;n("Shop awning","accent",B.x,B.h,wt+.48,B.w+.34,D,1.22),V("Awning piping","stripe",B.x,B.h-D/2+.055,wt+1.1,B.w+.34,.09,.05),b(ut?"market":"wc",ut?B.x+i.entry:B.x,B.h+.04,wt+1.104,ut?3.65:1.08,ut?.67:.46);for(let ht of[-1,1])V("Corner pier",G?"cedar":"roof",B.x+ht*(B.w/2-.11),1.52,wt+.06,.26,3.04,.26),V("Downpipe","zinc",B.x+ht*(B.w/2-.18),B.h/2,wt-B.d-.085,.12,B.h,.12);if(ut){let ht=B.x+h*B.w*.26;V("Roof plant","panel",ht,4,B.z,2,.8,1.34);for(let Q=-3;Q<=3;Q++)V("Intake grille","zinc",ht,4+Q*.09,B.z+.68,1.78,.055,.04);for(let Q of[-1,1]){let $=B.x+Q*(B.w/2-.37);V("Planter","shutter",$,.24,wt+.89,.8,.48,.8);let lt=r("Shrub",e.leaf,"leaf");lt.position.set($,.74,wt+.89),lt.scale.set(.47,.55,.47)}}}let{x:ct,z:H}=u,ft=o.children.length;n("Floor","stucco",ct,.16,H,3.7,.32,1.45),V("Planting bed","iron",ct,.32,H,3.48,.06,1.24);for(let B=-4;B<=4;B++){let ut=r("Shrub",e.leaf,B%3?"leaf":"lime");ut.position.set(ct+B*.37,.52,H+.05),ut.scale.set(.4,B%2?.39:.54,.61)}for(let B of[-1,1])V("Pylon standard",G?"cedar":"shutter",ct+B*1.17,1.88,H,.39,3.3,.44),V("Pylon band","stripe",ct+B*1.17,1.24,H,.41,.22,.46);n("Price board","roof",ct,5.48,H,3.28,4.48,.52),n("Brand board","accent",ct,8.16,H,3.62,1.62,.68),V("Pylon crown","stripe",ct,8.97,H,3.64,.1,.69),V("Pylon footer","stripe",ct,3.34,H,3.3,.12,.55);for(let B of[-1,1])b("logo",ct,8.17,H+B*.35,3.32,.94,B===1?0:Math.PI),b("prices",ct,5.4,H+B*.275,3.04,3.58,B===1?0:Math.PI);if(_&&I){let B=new Qt;B.add(...o.children.slice(ft)),B.scale.setScalar(.81),B.position.set(ct*.19,0,H*.19),o.add(B)}if(!m&&i.station.layout!=="Corner"&&(!_||c.length>1)){let B=h*(d-1.4),ut=f.z-1;n("Floor","stucco",B,.1,ut,1.6,.2,2.46),V("Air compressor","shutter",B,1,ut,.84,1.6,.77),V("Air cabinet","accent",B,1.91,ut,.97,.72,.84),b("air",B,1.92,ut+.433,.81,.56),b("air",B-h*.5,1.92,ut,.78,.56,-h*Math.PI/2);let wt=new Ci([[0,1.46],[-.51,1.26],[-.5,.49],[.48,.48],[.5,1.25],[.23,1.35]].map(([ht,Q])=>new q(B-h*.48,Q,ut+ht))),D=r("Air hose",new gs(wt,22,.04,6,!1),"safety");D.userData.landscape=!0;for(let ht of[-1,1])V("Guard post","safety",B-h*.56,.63,ut+ht*.97,.14,.86,.14)}let{w:Z,d:Y,x:it=0,z:xt,yaw:At=0}=f,_t=0,E=o.children.length,z=c.map(({x:B,z:ut})=>({x:(B-it)*Math.cos(At)-(ut-xt)*Math.sin(At),z:(B-it)*Math.sin(At)+(ut-xt)*Math.cos(At)}));function nt(B,ut,wt,D){let ht=Z/2+D,Q=Y/2+D;if(!N)return n("Canopy",B,0,ut,_t,2*ht,wt,2*Q);let $=new ps;$.moveTo(-ht+1,-Q);for(let[gt,vt]of[[ht-1,-Q],[ht,1-Q],[ht,Q-1],[ht-1,Q],[1-ht,Q],[-ht,Q-1],[-ht,1-Q]])$.lineTo(gt,vt);let lt=r("Chamfered canopy",new yr($,{depth:wt,bevelEnabled:!1}),B);lt.rotation.x=-Math.PI/2,lt.position.set(0,ut-wt/2,_t)}nt("trim",4.81,.22,-.09),nt("roof",5.02,.22,.015),nt("accent",5.57,.91,0),nt("stripe",5.14,.1,.032),nt(N?"stripe":"trim",6.04,.1,.055),nt("roof",6.115,.06,-.14);for(let B of[-1,1]){if(b("logo",0,5.61,_t+B*(Y/2+.012),3.38,.76,B===1?0:Math.PI),b("logo",B*(Z/2+.012),5.61,_t,3.38,.76,B*Math.PI/2),w)for(let ut=0;ut<3;ut++)V("Racing stripe",ut===0?"trim":"stripe",B*(Z/2-1.9+ut*.52),5.6,_t+Y/2+.022,.27,.84,.043).rotation.z=-.46;if(G)for(let ut=0;ut<Math.min(8,Math.floor((Z/2-1.8)/.26));ut++)V("Timber fin","cedar",B*(Z/2-.23-ut*.26),5.58,_t+Y/2+.06,.13,.78,.17)}if(G)for(let B=0;B<Math.floor(Y/2.4);B++){let ut=_t+(B-(Math.floor(Y/2.4)-1)/2)*2.4;V("Solar frame","zinc",0,6.18,ut,Z-1,.12,2.1);let wt=Math.floor((Z-1)/1.35);for(let D=0;D<wt;D++)V("Solar panel","shutter",(D-(wt-1)/2)*1.35,6.27,ut,1.3,.06,1.99)}else for(let B=1;B<Z-1;B++)V("Standing seam","zinc",B-Z/2,6.15,_t,.042,.04,Y-.52);for(let[B,ut]of z.entries()){let wt=o.children.length;for(let ht of[-1,1]){J("Island line","line",ht*1.08,-.32,.1,4.76);for(let Q of[-1,1])J("Island line","line",ht*.8,-.32+Q*2.38,.66,.1)}W_({x:0,z:0},B+1,{box:n,detail:V,mesh:r,label:b,grove:G,orbit:N,across:m});let D=new Qt;D.position.set(ut.x,0,ut.z),m&&(D.rotation.y=-h*Math.PI/2),D.add(...o.children.slice(wt)),o.add(D)}let mt=new Qt;return mt.position.set(it,0,xt),mt.rotation.y=At,mt.add(...o.children.slice(E)),o.add(mt),j}function H_(i,t,e,{wall:n,box:s,detail:r,label:o}){let{x:a,z:l,w:c,d:u,h}=i,f=l+u/2,p=l-u/2,g=e==="Roadside"||e==="Twin"||e==="Drive-through";if(e==="Roadside")for(let d of[p+.18,f-.18])r("Canopy support","roof",a-t*(c/2-.2),3.7,d,.27,2.03,.27);n(i,"back"),n(i,t===1?"left":"right"),g||n(i,t===1?"right":"left"),s("Counter base","accent",a,.48,f-.21,c,.96,.42),s("Service ledge","trim",a,1,f-.06,c+.15,.1,.78),r("Kick plate","shutter",a,.1,f+.01,c,.2,.04);for(let d of[-1,1])r("Counter post","roof",a+d*(c/2-.08),h/2,f-.07,.16,h,.16);if(g){let d=a+t*(c/2-.2);s("Side counter","accent",d,.48,l-.21,.4,.96,u-.42),s("Return ledge","trim",d+t*.11,1,l-.23,.72,.1,u-.46)}let x=a-t*c*.27,m=a+t*c*.17;r("Register","iron",x,1.13,f-.21,.45,.16,.4),r("Terminal","zinc",x,1.33,f-.13,.5,.32,.1),r("Receipt display","frost",x,1.33,f-.07,.42,.22,.04),r("Shelves","shutter",m,1.2,p+.18,c*.51,2.36,.34);for(let d=0;d<3;d++){let S=1+d*.44,_=Math.floor(c*2.15);r("Shelf","trim",m,S,p+.32,c*.51,.05,.39);for(let v=0;v<_;v++){let A=m+(v-(_-1)/2)*.215,T=["stripe","accent","safety","lime","trim"][(d+Math.floor(v/2))%5];r("Stock",T,A,S+.18,p+.39,.165,.31,.17)}}if(s("Kiosk roof","roof",a,h+.05,l+.23,c+.68,.23,u+.94),s("Counter fascia","accent",a,h,f+.62,c+.7,.56,.19),o("counter",a,h+.02,f+.728,Math.min(c-.4,3.35),.33),r("Serving light","light",a,h-.09,f+.12,c-.32,.08,.16),!g)for(let d=0;d<13;d++){let S=a+c*((d+.5)/13-.5);r("Striped shade",d%2?"trim":"accent",S,2.33,f+.42,c/13,.08,1.03).rotation.x=.24}}function W_({x:i,z:t},e,{box:n,detail:s,mesh:r,label:o,grove:a,orbit:l,across:c}){n("Floor","safety",i,.09,t-.32,1.62,.18,4.08),s("Island curb","drive",i,.19,t-.32,1.56,.08,4.02);let u=t-1.27;if(s("Canopy column",a?"cedar":l?"roof":"trim",i,2.46,u,.52,4.53,.52),s("Column guard","accent",i,.77,u,.6,1.1,.6),l)for(let h of[-1,1])s("Fork brace","accent",i+h*.68,4.14,u,.32,1.87,.45).rotation.z=-h*.83;else s("Capital","roof",i,4.53,u,2.36,.34,.53);for(let h of[-1,1]){s("Canopy light","light",i+h*2.36,4.68,t,.62,.065,1.64),c?(s("Number panel","accent",i+h*.28,3.31,u,.1,.86,.88),o(e,i+h*.34,3.31,u,.5,.68,h*Math.PI/2)):(s("Number panel","accent",i,3.31,u+h*.28,.88,.86,.1),o(e,i,3.31,u+h*.34,.5,.68,h>0?0:Math.PI));for(let f of[t-2,t+1.36]){let p=i+h*.54,g=r("Bollard",new Mn(.092,.092,.82,10),"safety");g.position.set(p,.64,f),g.userData.landscape=!0,s("Safety band","iron",p,.88,f,.18,.14,.18)}}s("Dispenser","accent",i,.79,t,.66,1.12,1.03),s("Pump toe","shutter",i,.34,t,.74,.23,1.12),s("Display unit","trim",i,1.67,t,.76,.86,1.09),s("Pump cap","roof",i,2.15,t,.86,.18,1.29),s("Pump trim","stripe",i,2.27,t,.88,.08,1.31),o("logo",i,.91,t+.524,.61,.2);for(let h of[-1,1]){o("screen",i+h*.389,1.79,t,.81,.46,h*Math.PI/2),s("Card slot","iron",i+h*.39,1.41,t,.03,.11,.36);for(let f of[-1,1]){let p=[[.28,2.1,.57],[.48,1.92,.81],[.54,.53,.95],[.43,.47,.72],[.32,1.25,.64]],g=new Ci(p.map(([m,d,S])=>new q(i+h*m,d,t+f*S))),x=r("Fuel hose",new gs(g,18,.032,6,!1),"iron");x.userData.landscape=!0,s("Nozzle",f===1?"lime":"safety",i+h*.32,1.35,t+f*.61,.12,.36,.14).rotation.x=-f*.41}}}var Cc=i=>Math.round(i*1e5);function X_(i,t){let e=[],n=[],s=[],r=new Map,o=new Set,a=new oe,l=new q;for(let u of i){a.multiplyMatrices(t,u.matrixWorld);let{index:h,attributes:{position:f,uv:p}}=u.geometry,g=h?h.count:f.count,x=[],m=[];for(let d=0;d<f.count;d++){l.fromBufferAttribute(f,d).applyMatrix4(a);let S=[l.x,l.y,l.z].map(Cc).join(","),_=p.getX(d),v=p.getY(d);if(u.material.map&&u.geometry.type==="BoxGeometry"){let T=u.geometry.attributes.normal,R=T.getX(d)?u.scale.z:u.scale.x,I=T.getY(d)?u.scale.z:u.scale.y;_*=R,v*=I,["trim","wood","cedar","edge","shutter","accent","panel"].includes(u.material.name)&&(I>R&&([_,v]=[v,_]),_+=u.position.x,v+=u.position.y+u.position.z)}let A=u.material.map?S+":"+Cc(_)+","+Cc(v):S;r.has(A)||(r.set(A,e.length/3),e.push(l.x,l.y,l.z),n.push(_,v)),x.push(r.get(A)),m.push(S)}for(let d=0;d<g;d+=3){if(u.geometry.type==="BoxGeometry"&&(d>=30&&["Shutter","Casing","Lintel","Mullion","Sash","Upper pane","Raised panel","Inset","Crossbar","Lantern"].includes(u.name)||d>=18&&d<24&&Math.abs(u.position.y-u.scale.y/2)<1e-5))continue;let S=[d,d+1,d+2].map(v=>h?h.getX(v):v),_=S.map(v=>m[v]).sort().join(";");o.has(_)||(o.add(_),s.push(...S.map(v=>x[v])))}}let c=new we;return c.setAttribute("position",new ne(e,3)),c.setAttribute("uv",new ne(n,2)),c.setIndex(s),c.computeVertexNormals(),c}function ka(i,t){let e=new Qt,n=new Map,s=new Map,r=new Map,o=new Set,a=0,l=0,c=0,u=0;for(let g of t)g.traverse(x=>o.add(x));function h(g,x,m){x.name=x.material.name+" / "+[...new Set(m.map(S=>S.name))].join(", "),x.userData.parts=m.map(S=>S.name),x.receiveShadow=!0,x.castShadow=m.some(S=>S.castShadow),g.add(x);let d=(x.geometry.index?.count??x.geometry.attributes.position.count)/3*(x.count||1);if(a+=d,m.every(S=>S.userData.boundary))c+=d,u++;else for(let S of m)S.userData.boundary&&(c+=S.geometry.index.count/3);l++}let f=(g,x,m)=>{g.has(x)||g.set(x,[]),g.get(x).push(m)};i.traverse(g=>{!g.isMesh||o.has(g)||(g.userData.underground?f(n,g.material,g):["Bloom","Shrub","Casing","Sash","Mullion","Baluster","Picket"].includes(g.name)?f(r,g.geometry.uuid+g.material.uuid,g):f(s,g.material,g))});for(let g of r.values()){let x=g[0];if(g.length<6){for(let d of g)f(s,d.material,d);continue}let m=new or(x.geometry,x.material,g.length);g.forEach((d,S)=>m.setMatrixAt(S,d.matrixWorld)),h(e,m,g)}function p(g,x){let m=g.matrixWorld.clone().invert();for(let[d,S]of x)h(g,new be(X_(S,m),d),S)}if(n.size){let g=new Qt;g.name="Basement",g.userData.underground=!0,e.add(g),p(g,n)}p(e,s);for(let g of t){e.attach(g);for(let x of g.userData.garage?g.children:[g]){let m=new Map;for(let d of x.children)f(m,d.material,d);x.clear(),p(x,m)}g.userData.closed=g.quaternion.clone(),g.userData.slideDistance&&(g.userData.origin=g.position.clone()),g.userData.inverse=g.matrixWorld.clone().invert()}return e.updateMatrixWorld(),{root:e,triangles:a,draws:l,fenceTriangles:c,fenceDraws:u}}var za=Rf(Ku(),1);function q_(i){let t=i.geometry.attributes.position,e=new q,n=[];for(let o=0;o<t.count;o++)e.fromBufferAttribute(t,o).applyMatrix4(i.matrixWorld),n.push([Math.round(e.x*1e4),Math.round(e.z*1e4)]);n.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);function s(o){let a=[];for(let l of o){for(;a.length>1;){let c=a.at(-2),u=a.at(-1);if((u[0]-c[0])*(l[1]-c[1])>(u[1]-c[1])*(l[0]-c[0]))break;a.pop()}a.push(l)}return a.pop(),a}let r=s(n).concat(s(n.reverse()));return r.length<3?null:[r]}function Qu(i){let t={footprint:[],house:[],paths:[],driveway:[],plot:[]};return i.traverse(e=>{if(!e.isMesh||e.userData.boundary||e.userData.landscape||["Boundary","Shrub","Bloom","Paver seam","Concrete joint"].includes(e.name))return;let n=e.userData.projection||{Lawn:"plot",Walk:"paths",Landing:"paths",Drive:"driveway",Floor:"footprint"}[e.name],s=q_(e);s&&t[n||"house"].push(s)}),t.house.push(...t.footprint),t}function Fr(i,t){let e={};for(let[c,u]of Object.entries(t.projected))e[c]=u.length?za.default.union(...u).map(h=>h.map(f=>f.map(p=>p.map(g=>g/1e4)))):[];let[n,s]=i.plan.plot,{style:r,runs:o,gates:a}=t.fence,l=(c,u,h,f)=>[[[c,u],[h,u],[h,f],[c,f],[c,u]]];if(i.plan.station&&(e.driveway=za.default.difference(e.driveway,e.footprint,e.paths)),i.plan.apartments){let{x:c,z:u,w:h,d:f}=i.plan;e.plot=[l(-n/2,-s/2,n/2,s/2)],e.footprint=[l(c-h/2,u-f/2,c+h/2,u+f/2)]}return e.fence=o.length?za.default.union(...o.map(([c,u,h,f,p])=>{let g=c===h?p/2:0,x=u===f?p/2:0;return l(c-g,u-x,h+g,f+x)})):[],e.gates=a.map(c=>l(c.x-c.width/2,c.z-c.depth/2,c.x+c.width/2,c.z+c.depth/2)),{schema:"gable.silhouette/1",id:i.id,type:i.type,units:"m",axes:["x","z"],front:[0,1],...i.plan.station?.flow?.lanes?{flow:i.plan.station.flow}:{},fenceStyle:r,gates:a.map(({kind:c,x:u,z:h,width:f,leaves:p})=>({kind:c,center:[u,h],width:f,leaves:p})),origin:"plot-center",width:n,depth:s,parking:i.plan.apartments?i.plan.parking:i.plan.garage?"garage":i.plan.parkX===null?"none":"pad",layers:e,anchors:t.anchors,raster:{width:Math.round(n*48),height:Math.round(s*48),topLeft:[-n/2,-s/2]}}}function tf(i){let t=document.createElement("canvas");t.width=i.raster.width,t.height=i.raster.height;let e=t.getContext("2d");e.scale(t.width/i.width,t.height/i.depth),e.translate(i.width/2,i.depth/2);function n(s,r,o){for(let a of i.layers[s]){e.beginPath();for(let l of a){e.moveTo(...l[0]);for(let c of l.slice(1))e.lineTo(...c);e.closePath()}r&&(e.fillStyle=r,e.fill("evenodd")),o&&(e.lineWidth=.14,e.strokeStyle=o,e.stroke())}}n("driveway","#9ba6a7"),n("paths","#d9b993"),n("house","#74978d"),n("footprint","#2c554c"),n("plot",null,"#628479"),n("fence","#725446"),n("gates","#d38730");for(let[s,[r,o]]of Object.entries(i.anchors))e.beginPath(),e.arc(r,o,.26,0,Math.PI*2),e.fillStyle=s.endsWith("Edge")?"#2797e0":"#ffb12b",e.fill(),e.lineWidth=.065,e.strokeStyle="white",e.stroke();return t}function ef(i,t){let{box:e,mesh:n,leaf:s}=t,{door:r,patio:o,shed:a}=i.yard,l=Math.sign(r),c=i.x-r,u=-i.d/2;i.backDoor!==!1&&Z_(t,c,u,l,o);let h=i.holes.find(f=>f.block==="Main"&&f.face==="back"&&f.kind==="window"&&f.u*l<0);h&&Y_(t,i.x-h.u,u);for(let f of[-1,1])e("Rear corner","trim",i.x+f*(i.w/2-.056),1.55,u,.115,3.1,.12);for(let f=0;f<4;f++){let p=n("Shrub",s,f%2?"lime":"leaf");p.position.set(i.x-l*(i.w*.355+(f-1.5)*.39),.34,u-.54),p.scale.set(.4,.43+f*.08,.43)}i.frontYard||i.sheds||J_(i,t,u,l,a)}function Y_({box:i,mesh:t,leaf:e},n,s){i("Window box","shutter",n,.67,s-.22,2.28,.3,.41);for(let r=-4;r<=4;r++){let o=t("Shrub",e,"leaf");o.position.set(n+r*.24,.88,s-.26),o.scale.set(.19,.14,.16);let a=t("Bloom",e,r%2?"flower":"accent");a.position.set(n+r*.24,.98,s-.35),a.scale.setScalar(.095)}}function Z_({box:i},t,e,n,s){let r=s==="pergola",o=s==="veranda",a=o?5.4:r?4.3:3.65,l=o?2.35:1.95,c=t+n*(a/2-1.37);for(let h=0;h<10;h++)i("Deck plank",h%3?"wood":"edge",c,.052,e-(h+.5)*l/10,a,.104,l/10-.012);if(i("Deck fascia","wood",c,.065,e-l,a,.13,.09),r||o){for(let h of[-1,1]){let f=c+h*(a/2-.14);i("Porch post","trim",f,1.31,e-l+.12,.15,2.62,.15),i("Post base","shutter",f,.32,e-l+.12,.23,.5,.23),i("Knee brace","trim",f-h*.28,2.35,e-l+.12,.12,.82,.12).rotation.z=h*.78}if(i("Porch beam","trim",c,2.57,e-l+.12,a+.28,.2,.18),r){i("Ledger","wood",c,2.59,e-.08,a,.15,.16);for(let h=-5;h<=5;h++)i("Pergola rafter","wood",c+h*a/10,2.73,e-l/2-.12,.11,.16,l+.3)}else i("Veranda roof","roof",c,2.8,e-l/2-.12,a+.32,.16,l+.3).rotation.x=-.13,i("Drip edge","trim",c,2.63,e-l-.26,a+.4,.13,.11)}else if(s==="canopy")for(let h=-4;h<=4;h++)i("Striped awning",h%2?"trim":"accent",t+h*.23,2.51,e-.61,.23,.1,1.38).rotation.x=-.31;let u=t+n*1.52;i("Garden bench","shutter",u,.54,e-1.28,1.34,.12,.52);for(let h of[-1,1])i("Bench leg","wood",u+h*.51,.3,e-1.28,.12,.43,.4);for(let h of[.78,1])i("Bench back","shutter",u,h,e-1.06,1.34,.18,.075);for(let h of[-1,1])i("Back support","wood",u+h*.54,.8,e-1.02,.08,.61,.09);i("Porch light","gold",t-n*.81,1.83,e-.13,.19,.33,.28),i("Light cap","edge",t-n*.81,2.02,e-.13,.29,.08,.34)}function J_(i,t,e,n,s){let{box:r,mesh:o,leaf:a,slab:l}=t;if(s){let c=n*(i.plot[0]/2-2.2),u=i.rearWing?-i.plot[1]/2+2.1:e-4.42;Va(s,c,u,n,t);for(let h=0;h<3;h++){let f=l("Garden stone","path",c-n*(1.55+h*.65),u+.13*h,.54,.66,.008);f.userData.projection="paths"}}else{let c=n*(i.plot[0]/2-2.25),u=e-4.15,h=r("Tree trunk","wood",c,1.01,u,.26,2.05,.26);h.userData.landscape=!0;for(let[f,p,g,x]of[[0,2.84,0,1.18],[-.68,2.1,.22,.89],[.66,2.23,-.2,.94],[0,2.04,-.57,.81]]){let m=o("Shrub",a,p>2.3?"lime":"leaf");m.position.set(c+f,p,u+g),m.scale.setScalar(x);for(let d=0;d<4;d++){let S=d*Math.PI/2+p,_=o("Bloom",a,"gold");_.scale.setScalar(.116),_.position.set(c+f+Math.cos(S)*x*.89,p-.16,u+g+Math.sin(S)*x*.89)}}for(let f=-2;f<=2;f++){let p=o("Shrub",a,f%2?"leaf":"lime");p.position.set(c+f*.41,.23,u+.48-.08*f*f),p.scale.set(.36,.36,.37)}}}function Va(i,t,e,n,{root:s,box:r,face:o,opening:a}){let l=new Qt;l.name="Garden shed",s.add(l),l.position.set(t,0,e),l.rotation.y=n===0?Math.PI:-n*Math.PI/2;let c=i==="studio",u=i==="barn",h=c?1.54:u?1.45:1.24,f=c?1.02:1.22,p=2.41,g=u?"accent":c?"shutter":"wall",x=(v,A,...T)=>r(v,A,...T,l),m=(v,A,T)=>o(v,A,T,l);m("Floor","floor",[[-h,0,f],[h,0,f],[h,0,-f],[-h,0,-f]]),x("Shed back",g,0,p/2,-f,2*h,p,.075);for(let v of[-1,1]){x("Shed side",g,v*h,p/2,0,.08,p,2*f);for(let A of[-1,1])x("Corner trim","trim",v*h,p/2,A*f,.135,p,.135);x("Shed casing","trim",v*(h+.052),1.36,0,.08,1.03,1.29),x("Garden glass","glass",v*(h+.103),1.36,0,.035,.83,1.1),x("Sash","trim",v*(h+.14),1.36,0,.05,.055,1.12),x("Mullion","trim",v*(h+.14),1.36,0,.05,.87,.055)}let d=c?-.52:0;for(let[v,A]of[[-h,d-.5],[d+.5,h]])x("Door jamb",g,(v+A)/2,p/2,f,A-v,p,.08);x("Shed header",g,d,(p+2.12)/2,f,1,p-2.12,.08);let S=new Qt;S.position.z=f,l.add(S),a({kind:"door",face:"shed",w:1,h:2.12,y:0,u:d},S);let _=c?[[-h,.11],[h,.71]]:u?[[-h,0],[-h*.62,.8],[0,1.14],[h*.62,.8],[h,0]]:[[-h,0],[0,.81],[h,0]];for(let v=1;v<_.length;v++){let[A,T]=_[v-1],[R,I]=_[v];for(let N of[-1,1]){let G=[[A,p,N*f],[R,p,N*f]];I&&G.push([R,p+I,N*f]),T&&G.push([A,p+T,N*f]),m("Shed gable",g,G)}let b=Math.atan2(I-T,R-A),w=Math.hypot(R-A,I-T)+.18;x("Shed roof","roof",(A+R)/2,p+(T+I)/2+.025,0,w,.14,2*f+.44).rotation.z=b;for(let N of[-1,1])x("Shed fascia","trim",(A+R)/2,p+(T+I)/2+.025,N*(f+.22),w,.17,.06).rotation.z=b}}var Ic=new Map,$_={roof:6.4,wall:5.4,brick:2.4,timber:2.7,grass:8,concrete:3.6,glass:2.7,pebble:2.2,paver:3.6,flagstone:3.6,cobble:2.8,foliage:1},j_={stucco:"concrete",wall:"wall",roof:"roof",brick:"brick",stone:"brick",cedar:"timber",plot:"grass",wood:"timber",edge:"timber",trim:"timber",accent:"timber",shutter:"timber",panel:"timber",floor:"concrete",drive:"concrete",inside:"timber",leaf:"foliage",lime:"foliage",glass:"glass",joint:"concrete",gold:"timber",flower:"foliage"},K_=["paver","flagstone","pebble","cobble"];function nf(i,t){let e=i==="path"?K_[t&3]:j_[i];if(!e)return{};Ic.has(e)||Ic.set(e,Q_(e));let n=Ic.get(e),s={roof:.032,wall:.011,brick:.017,concrete:.007,grass:.009,pebble:.027,paver:.022,flagstone:.026,cobble:.023}[e];return s?{map:n,bumpMap:n,bumpScale:s}:{map:n}}function Q_(i){let t=document.createElement("canvas"),e=i==="roof"||i==="wall"?1024:512;t.width=t.height=e;let n=t.getContext("2d"),s=Xn(532+i.length),r=(f,...p)=>{n.fillStyle=f,n.fillRect(...p)},o=f=>"rgba(69,42,40,"+f+")";function a(f,p,g=0){n.beginPath(),f.forEach(([x,m],d)=>d?n.lineTo(x,m):n.moveTo(x,m)),g?(n.strokeStyle=p,n.lineWidth=g,n.stroke()):(n.closePath(),n.fillStyle=p,n.fill())}function l(f,p,g,x,m,d=0){n.fillStyle=m,n.beginPath(),n.ellipse(f,p,g,x,d,0,Math.PI*2),n.fill()}function c(f,p,g,x){for(let m of[0,f<g?e:-e])for(let d of[0,p<g?e:-e])f+m>=-g&&f+m<e+g&&p+d>=-g&&p+d<e+g&&x(f+m,p+d)}if(r("#ffffff",0,0,e,e),i==="roof"){let f=e/13,p=e/18;r("#69565b",0,0,e,e);for(let g=0;g<18;g++)for(let x=0;x<13;x++){let m=(x+g%2*.5)*f,d=g*p,S=p-3-s()*4,_=o(.025+s()*.21),v=s()<.115,A=12+s()*(f-40),T=s()<.055;for(let R of m+f>e?[m,m-e]:[m]){let I=[[R+f-1,d+S],[R+A+22,d+S]];v&&I.push([R+A+13,d+S-17],[R+A+5,d+S-8]),I.push([R+A,d+S],[R+1,d+p-5]);let b=[[R+1,d],[R+f-1,d],...I];a(b,"#fffaf4"),a(b,_),r(o(.15),R+1,d,f-2,7),a(I,"#fff3d980",2),T&&a([[R+A,d+S],[R+A+6,d+28],[R+A+1,d+26],[R+A+10,d+7]],o(.8),3.1)}}}else if(i==="wall"||i==="timber"){let f=i==="wall",p=e/(f?26:12);for(let g=0;g<e-.01;g+=p){if(f){r(o(.02+s()*.105),0,g,e,p),r(o(.35),0,g,e,2.8),r(o(.11),0,g+2.8,e,4);let m=s()*e;r(o(.32),m,g,2,p);for(let d of[-1,1])l(m+7*d,g+p*.6,1.8,1.8,o(.54))}for(let m=0;m<26;m++){let d=s()*e,S=g+6+s()*(p-9),_=18+s()*170,v=.035+s()*.115;c(d,S,_,(A,T)=>a([[A,T],[A+_*.4,T+1.6],[A+_*.71,T-.6],[A+_,T]],o(v),1.4))}let x=s()*e;c(x,g+p*.55,25,(m,d)=>{l(m,d,19,4,o(.09)),l(m,d,10,2.7,o(.18)),l(m,d,4,1.8,o(.34))})}}else if(["brick","paver","cobble"].includes(i)){let f=i==="brick",p=i==="cobble",g=e/(f?9:p?11:6),x=e/(f?20:p?15:10);r(f?"#ffe5cd":"#8f8582",0,0,e,e);for(let m=0;m<Math.round(e/x);m++)for(let d=0;d<Math.round(e/g);d++){let S=(d+m%2*.5)*g,_=m*x,v=o((f?.17:.02)+s()*.23),A=p?6:3;for(let T of S+g>e?[S,S-e]:[S]){let R=[[T+A,_+1],[T+g-A,_+1],[T+g-1,_+A],[T+g-2,_+x-A],[T+g-A,_+x-2],[T+A,_+x-2],[T+1,_+x-A],[T+1,_+A]];a(R,"#fff"),a(R,v),a(R.slice(0,3),"#ffffff80",2)}}}else if(i==="pebble"){r("#b9a998",0,0,e,e);let f=["#fff5df","#ede9e4","#aba197","#dad6cf","#bcbac2","#fff","#d8c3ac"];for(let p=0;p<4700;p++){let g=(p<1400?5:2)+s()*(p<1400?11:5),x=g*(.55+s()*.38),m=s()*Math.PI,d=f[Math.floor(s()*f.length)];c(s()*e,s()*e,g+2,(S,_)=>{l(S,_+1,g+1,x+1,"#85796d",m),l(S,_,g,x,d,m),l(S-g*.18,_-x*.31,g*.42,x*.2,"#ffffff70",m)})}}else if(i==="flagstone"){let x=function(m,d){let[S,_]=g[d%7*7+m%7];return[(m+S*.59)*p,(d+_*.59)*p]},p=e/7;r("#968777",0,0,e,e);let g=Array.from({length:49},()=>[s()-.5,s()-.5]);for(let m=0;m<7;m++)for(let d=0;d<7;d++){let S=[x(m,d),x(m+1,d),x(m+1,d+1),x(m,d+1)],_=(m+.5)*p,v=(d+.5)*p,A=S.flatMap(([R,I],b)=>[S[(b+3)%4],S[(b+1)%4]].map(([w,N])=>{let G=.06+s()*.14;return[(R-_)*(1-G)+(w-_)*G,(I-v)*(1-G)+(N-v)*G]})),T=["#fff9ea","#e0d9ce","#dadce0","#fff","#c9bdb3","#ece7de"][Math.floor(s()*6)];c(_,v,p,(R,I)=>{let b=A.map(([w,N])=>[R+w*.94,I+N*.94]);a(b,T),a(b.slice(0,4),"#ffffffa0",2)})}}else if(i==="glass")for(let f of[50,94,304])for(let p of[-e,0])a([[f+p,0],[f+p+29,0],[f+p+e+29,e],[f+p+e,e]],"#4b79a944");else{let f=i==="grass",p=i==="foliage";for(let g=0;g<(f?0:240);g++){let x=s()*58+10,m=x*(.4+s()*.45),d=s()*Math.PI,S=o(p?.065:.023);c(s()*e,s()*e,x,(_,v)=>l(_,v,x,m,S,d))}for(let g=0;g<(f?2200:1200);g++){let x=s()*e,m=s()*e,d=1+s()*3;f?a([[x-d,m-d],[x,m],[x+d,m-d*1.4]],g%3?"#3b755854":"#fff8bba0",1.2):l(x,m,d,d*.53,o(.04+s()*.17))}}let u=n.getImageData(0,0,e,e);if(i==="grass")for(let f of[4,9,23,57]){let p=Array.from({length:f*f},()=>s()-.5),g=m=>m*m*(3-2*m),x=(m,d)=>p[m%f+d%f*f];for(let m=0;m<e;m++)for(let d=0;d<e;d++){let S=d*f/e,_=m*f/e,v=Math.floor(S),A=Math.floor(_),T=g(S-v),R=g(_-A),I=N=>x(v,N)*(1-T)+x(v+1,N)*T,b=(I(A)*(1-R)+I(A+1)*R)*(f<10?29:14),w=4*(d+m*e);u.data[w]+=b*1.5-5,u.data[w+1]+=b*.7-2,u.data[w+2]-=b*.5}}for(let f=0;f<u.data.length;f+=4){let p=(s()-.5)*(i==="glass"?4:i==="concrete"?34:17);for(let g=0;g<3;g++)u.data[f+g]+=p}n.putImageData(u,0,0);let h=new Ai(t);return h.colorSpace=Re,h.wrapS=h.wrapT=rs,h.repeat.setScalar(1/$_[i]),h.anisotropy=4,h}function sf(i,t,e,n,s){if(i==="glass"||i==="craftsman"){let r=i==="glass",o=r?.085:.115,a=r?.2:e*.64,l=e-o;for(let c of[o/2,t-o/2])n("Door stile","accent",c,e/2,0,o-.006,e,.09);if(n("Door head","accent",t/2,e-o/2,0,t-2*o+.006,o,.09),n("Door base","accent",t/2,a/2,0,t-2*o+.006,a,.09),n("Door glazing",s,t/2,(a+l)/2,0,t-2*o+.006,l-a,.032),r){n("Kick plate","iron",t/2,.1,.05,t-.02,.14,.015),n("Pull","iron",t-o/2,e*.5,.086,.032,e*.38,.035);for(let c of[.33,.67])n("Pull mount","iron",t-o/2,e*c,.058,.032,.036,.06);return}for(let c of[1,2])n("Door muntin","accent",o+(t-2*o)*c/3,(a+l)/2,0,.035,l-a,.068),n("Recessed panel","accent",t*c/3,a*.47,.05,t*.25,a*.74,.035);n("Door shelf","accent",t/2,a-.045,.069,t-.09,.073,.1)}else if(n("Door leaf","accent",t/2,e/2,0,t-.012,e,.09),i==="plank"){for(let r=1;r<6;r++)n("Board joint","edge",t*r/6,e/2,.046,.012,e-.03,.008);for(let r of[.19,.81])n("Strap hinge","iron",t*.21,e*r,.06,t*.42,.064,.025)}else if(i==="flush")for(let r of[.25,.5,.75])n("Door reveal","iron",t/2,e*r,.047,t-.04,.012,.01);else{n("Upper pane","glass",t/2,1.61,.052,t-.31,.58,.03),n("Crossbar","trim",t/2,1.61,.078,t-.31,.045,.03);for(let r of[.28,.72])n("Raised panel","accent",t*r,.62,.06,t*.32,.87,.045)}n("Brass handle","gold",t-.14,1.03,.115,.085,.095,.13)}function rf(i,t,e,n){if(i!=="picture"){if(i==="grid"){for(let r of[1/3,2/3])n("Sash","trim",0,e*r,.055,t,.042,.055);let s=Math.max(2,Math.round(t/.65));for(let r=1;r<s;r++)n("Mullion","trim",t*(r/s-.5),e/2,.05,.042,e,.06)}else if(i==="casement")n("Mullion","trim",0,e/2,.05,.086,e,.06),n("Casement latch","iron",.025,e*.45,.093,.024,.14,.035);else if(i==="transom")n("Transom","trim",0,e*.77,.055,t,.073,.06);else if(n("Sash","trim",0,e*.57,.055,t,.06,.06),i!=="bathroom")for(let s of t>2?[-1,1]:[0])n("Mullion","trim",t*s/4,e/2,.05,.055,e,.06)}}var Gn=q,sn=Math.PI,tx=new Cn,Rs=new cr(1,0);function ex(i,t,e,n,s,r){let o=Xn(t^154849651),a=s-n,l=Math.min(a*.73,i.porch?2.58:1.58),c=a-l,u=-Math.sign(i.entry||1),h=i.parkX===null?i.plot[0]/2-u*e-1:Math.sign(i.parkX-e)===u?Math.abs(i.parkX-e)-(i.garage||3.5)/2-1:i.plot[0]/2-u*e-1,f=u*Math.max(0,Math.min(h,c*(.54+.23*o()),2.45)),p=[[e,n],[e,n+l]];c>4.5?p.push([e+f,n+l+c*.4],[e+f,s-c*.38],[e+f*.46,s-c*.16],[e+f*.46,s]):p.push([e+f,s-Math.max(.4,c*.23)],[e+f,s]);let g=.71;for(let x=1;x<p.length;x++){let[m,d]=p[x-1],[S,_]=p[x],v=[[m-g,.002,d],[m+g,.002,d],[S+g,.002,_],[S-g,.002,_]],A=r("Walk","path",v);A.castShadow=!1,v.forEach(([T,,R],I)=>A.geometry.attributes.uv.setXY(I,T,-R))}return p.at(-1)}function of(i,t,e){i.yard&&(i={...i,holes:Ka(i)});let n=new Qt,s=[],r={},o=Xn(t^719),a=n,l=(E,z,nt)=>new jt(E).lerp(new jt(z),nt),c={...i.palette,wood:"#764534",edge:"#59383a",brick:"#ad644b",gold:"#ffb52f",frost:"#abcbd0",zinc:"#53616a",glass:"#284451",light:"#211d29",stucco:i.palette.wall,stone:l(i.palette.wall,"#f1deba",.55),cedar:l("#b87547",i.palette.wall,.13),iron:l("#252732",i.palette.shutter,.12),floor:"#615653",inside:"#352d32",path:"#ebd6b6",drive:"#bcb4a7",plot:"#93bb61",line:"#f6f3cd",joint:"#998c79",leaf:"#498557",lime:"#709f43",flower:"#ffe4a0",panel:"#ede1c6"};for(let[E,z]of Object.entries(c)){let nt=i.station&&["accent","trim","roof","shutter"].includes(E),mt={color:z,side:Ge,...nt?{}:nf(E,t)};r[E]=E==="light"?new Bn(mt):new ii({...mt,roughness:.92,flatShading:!0}),r[E].name=E}r.clearGlass=new ii({name:"clearGlass",color:"#a9dce8",side:Ge,transparent:!0,depthWrite:!1,opacity:.26,roughness:.18});function u(E,z,nt,mt=a){let B=new be(z,r[nt]);return B.name=E,B.castShadow=!0,B.receiveShadow=!0,mt.add(B),B}function h(E,z,nt,mt,B,ut,wt,D,ht){let Q=u(E,tx,z,ht);return Q.position.set(nt,mt,B),Q.scale.set(ut,wt,D),Q}function f(E,z,nt,mt=a){let B=new we,ut=[],wt=new Gn(...nt[0]),D=new Gn(...nt[1]).sub(wt).normalize(),ht=new Gn().crossVectors(D,new Gn(...nt[2]).sub(wt)).normalize().cross(D);for(let Q of nt){let $=new Gn(...Q).sub(wt);ut.push($.dot(D),$.dot(ht))}return B.setAttribute("position",new ne(nt.flat(),3)),B.setAttribute("uv",new ne(ut,2)),B.setIndex(nt.length===3?[0,1,2]:[0,1,2,0,2,3]),B.computeVertexNormals(),u(E,B,z,mt)}function p(E,z,nt,mt,B){let ut=new Gn(...mt).sub(new Gn(...nt)),wt=new Gn(...nt).addScaledVector(ut,.5);h(E,z,...wt.toArray(),B,ut.length()+.05,B).quaternion.setFromUnitVectors(new Gn(0,1,0),ut.normalize())}let{w:g,d:x,x:m,parkingSide:d,garage:S,plot:[_,v]}=i,A=v/2,T=3.1,R={};function I(E,z,nt,mt,B,ut,wt){let D=f(E,z,[[nt-B/2,wt,mt+ut/2],[nt+B/2,wt,mt+ut/2],[nt+B/2,wt,mt-ut/2],[nt-B/2,wt,mt-ut/2]]);return D.castShadow=!1,D}if(i.station){let E=ju(i,R,{root:a,box:h,slab:I,wall:j,mesh:u,leaf:Rs,mats:r,face:f,world:e});return _t(E)}if(i.apartments){let E=Zu(i,R,{root:a,box:h,slab:I,face:f,wall:j,profileRoof:ct,drain:J,mesh:u,leaf:Rs,world:e});return _t(E)}let b=m+i.entry,w=x/2+i.entryDepth,N=w-(i.setback||0);R.frontDoor=[b,N],R.pathEdge=ex(i,t,b,N,A,f),i.parkX!==null&&Object.assign(R,{parkingEntrance:[i.parkX,i.parkZ],drivewayEdge:[i.parkX,A]}),e||I("Lawn","plot",0,0,_,v,-.018);let G=Cs(i,t,R,n,h,e);if(!e&&G.style!=="none")for(let E of[-1,1])I("Boundary","line",0,E*(A-.035),_,.07,-.012),I("Boundary","line",E*(_/2-.035),0,.07,v,-.012);if(i.parkX!==null){I("Drive","drive",i.parkX,(i.parkZ+A)/2,S?S-.5:3.1,A-i.parkZ,.003);for(let E=A-2.6;E>i.parkZ;E-=2.6)I("Concrete joint","joint",i.parkX,E,S?S-.5:3.1,.027,.008);S>5&&I("Concrete joint","joint",i.parkX,(i.parkZ+A)/2,.027,A-i.parkZ,.008)}function V(E,z){let{kind:nt,w:mt,h:B,y:ut,u:wt}=E,D=nt==="window",ht=nt==="garage";function Q(Tt,Rt,Nt,F,C,rt,Mt,Ct){return h(Tt,Rt,wt+Nt,ut+F,C,rt,Mt,Ct,z)}for(let Tt of[-1,1])Q("Casing","trim",Tt*(mt/2+.052),B/2,.05,.105,B+.14,.14),D&&(E.shutters??(i.shutters&&E.face==="front"))&&Q("Shutter","shutter",Tt*(mt/2+.245),B/2,.03,.27,B+.06,.1);Q("Lintel","trim",0,B+.07,.055,mt+.29,.14,.16);let $=E.style??(D?i.windowStyle:ht?i.garageStyle:i.doorStyle),lt=E.clear?"clearGlass":"glass";if(D&&E.room!=="bathroom"&&($==="slider"||!$&&E.room==="balcony")){Q("Sliding glazing",lt,0,B/2,0,mt,B,.04),Q("Meeting rail","trim",0,B/2,.04,.075,B,.09),Q("Slider pull","iron",.12,1,.075,.04,.29,.05);return}if(D){let Tt=E.room==="bathroom";if(Q("Glazing",Tt?"frost":lt,0,B/2,0,mt,B,.035),Q("Sill","trim",0,-.055,.095,mt+.35,.12,.25),rf($??(Tt?"bathroom":"sash"),mt,B,Q),Tt){let Rt=B+.325;Q("Exhaust frame","trim",0,Rt,.055,.44,.31,.11),Q("Exhaust duct","iron",0,Rt,.12,.37,.245,.035);for(let Nt=-2;Nt<=2;Nt++)Q("Vent louver","zinc",0,Rt+Nt*.048,.16,.375,.026,.09).rotation.x=.36;Q("Rain hood","trim",0,Rt+.155,.11,.48,.04,.24).rotation.x=.18;return}if((E.awning??(i.awning&&E.face==="front"&&(E.block==="Bay"||!i.bay&&i.w<12)))&&(Q("Canopy","accent",0,B+.16,.34,mt+.38,.09,.83).rotation.x=.34,Q("Valance","accent",0,B+.01,.72,mt+.38,.14,.05),i.yard))for(let Rt of[-1,1])Q("Canvas stripe","trim",Rt*(mt/2-.05),B+.17,.34,.095,.095,.835).rotation.x=.34,Q("Valance stripe","trim",Rt*(mt/2-.05),B+.01,.726,.095,.14,.055);return}let gt=new Qt;gt.name=ht?"Garage door":E.face+" door",gt.position.set(wt-mt/2,ht?B:0,0),z.add(gt),s.push(gt),gt.userData={garage:ht,open:!1,t:0,w:mt,h:B};let vt=(Tt,Rt,Nt,F,C,rt,Mt,Ct)=>h(Tt,Rt,Nt,F,C,rt,Mt,Ct,gt);if(ht){let Rt=B/5,Nt=Math.round(mt/.86);for(let F=0;F<5;F++){let C=new Qt;if(C.position.set(0,-B+F*Rt,-.12),gt.add(C),h("Section","panel",mt/2,Rt/2,0,mt-.015,Rt-.016,.09,C),$==="slatted")for(let rt of[.25,.75])h("Garage slat","trim",mt/2,Rt*rt,.054,mt-.065,Rt*.35,.032,C);else for(let rt=0;rt<Nt;rt++)h("Inset",$==="glass"||F===4?"glass":"trim",(rt+.5)*mt/Nt,Rt/2,.054,mt/Nt-.09,.29,.034,C)}for(let F of[wt-mt/2-.04,wt+mt/2+.04]){let C=Xu(B);for(let rt=1;rt<C.length;rt++){let[Mt,Ct]=C[rt-1],[Et,zt]=C[rt];h("Door track","zinc",F,B+(Mt+Et)/2,(Ct+zt)/2,.052,Math.hypot(Et-Mt,zt-Ct)+.005,.052,z).rotation.x=Math.atan2(zt-Ct,Et-Mt)}h("Track hanger","zinc",F,(B+.4+3.1)/2,-B,.045,3.1-B-.4,.045,z)}}else(E.motion==="slide-left"||E.motion==="slide-right")&&(gt.position.z=-.2,gt.userData.slideDistance=(E.motion==="slide-left"?-1:1)*mt,Q("Door rail","iron",gt.userData.slideDistance/2,B+.06,-.2,mt*2,.08,.09)),sf($,mt,B,vt,lt)}function j(E,z){let nt=new Qt;nt.name=E.name+" "+z;let mt=["left","right"].includes(z),B=mt?E.d:E.w;nt.position.set(E.x+(z==="right"?1:z==="left"?-1:0)*E.w/2,E.base||0,E.z+(z==="front"?1:z==="back"?-1:0)*E.d/2),nt.rotation.y={front:0,back:sn,left:-sn/2,right:sn/2}[z],a.add(nt);let ut=e?.wall(E,z),wt=i.holes.filter($=>$.block===E.name&&$.face===z&&!ut?.blocked($));if(E.name==="Main"&&z==="back"&&i.rearWing){let $=i.blocks.find(lt=>lt.name==="Rear wing");wt.push({u:E.x-$.x,w:$.w,skip:!0})}if(E.name==="Main"&&z==="front")for(let[$,lt]of i.intervals)wt.push({u:($+lt)/2,w:lt-$,skip:!0});function D($,lt,gt,vt){lt-$<1e-4||vt-gt<1e-4||(ut?ut.draw($,lt,gt,vt,ht):ht($,lt,gt,vt))}function ht($,lt,gt,vt){let Tt=i.station?"stucco":i.apartments?i.apartments.style===1?"brick":i.apartments.premium?"stucco":"stone":"wall",Nt=f("Clapboard",Tt,[[$,gt,0],[lt,gt,0],[lt,vt,0],[$,vt,0]],nt).geometry.attributes.uv;for(let F=0;F<4;F++)Nt.setXY(F,Nt.getX(F)+$,Nt.getY(F)+gt);!i.apartments&&gt===0&&h("Foundation",i.station?"shutter":E.base?"trim":"wood",($+lt)/2,.11,0,lt-$,.22,.075,nt)}let Q=-B/2;for(let $ of wt.sort((lt,gt)=>lt.u-gt.u)){let lt=$.u-$.w/2,gt=$.u+$.w/2;D(Q,lt,0,E.h),Q=gt,!$.skip&&(D(lt,gt,0,$.y),D(lt,gt,$.y+$.h,E.h),V($,nt))}D(Q,B/2,0,E.h)}function J(E,z,nt,mt,B=0,ut=!1){if(mt-nt<1)return;let wt=new Qt;wt.rotation.y={front:0,back:sn,left:-sn/2,right:sn/2}[z],wt.position.set(E.x,E.base||0,E.z),a.add(wt);let D=(z==="front"||z==="back"?E.d:E.w)/2,ht=E.h+B,Q=(nt+mt)/2,$=mt-nt,lt=i.holes.filter(Rt=>Rt.block===E.name&&Rt.face===z),gt=Rt=>lt.every(Nt=>Math.abs(Rt-Nt.u)>Nt.w/2+((Nt.shutters??(i.shutters&&z==="front"))&&Nt.kind==="window"?.47:.26)),vt;for(let Rt=.18;Rt<$/2;Rt+=.08){let Nt=[nt+Rt,mt-Rt];if(vt=(ut?Nt.reverse():Nt).find(gt),vt!==void 0)break}if(vt===void 0)return;h("Gutter bed","zinc",Q,ht-.115,D+.35,$,.04,.18,wt),h("Gutter lip","zinc",Q,ht-.055,D+.43,$,.14,.035,wt);for(let Rt of[nt,mt])h("End cap","zinc",Rt,ht-.055,D+.35,.03,.14,.19,wt);function Tt(Rt,Nt,F,C){let rt=u("Downpipe",new Mn(.063,.063,Math.hypot(F-Rt,C-Nt)+.045,10),"zinc",wt);rt.position.set(vt,(Rt+F)/2,D+(Nt+C)/2),rt.rotation.x=Math.atan2(C-Nt,F-Rt)}h("Outlet","zinc",vt,ht-.17,D+.35,.155,.12,.155,wt),Tt(ht-.2,.35,ht-.46,.105),Tt(ht-.46,.105,.29,.105),Tt(.29,.105,.135,.34);for(let Rt of[.55,ht-.65])h("Pipe strap","iron",vt,Rt,D+.085,.155,.052,.18,wt);if(i.apartments)for(let Rt=3;Rt<ht-1;Rt+=3.1)h("Pipe strap","iron",vt,Rt,D+.085,.155,.052,.18,wt);E.base||h("Splash block","stone",vt,.042,D+.46,.28,.084,.55,wt)}function X(E,z){let nt=E.name==="Main",mt=E.name==="Garage";if(z==="cross"||z==="hip")for(let D of[-1,1]){if(nt&&S&&D===d||mt&&D!==d)continue;let ht=!nt&&!mt&&!E.base;J(E,D===1?"right":"left",-E.d/2,E.d/2,0,ht?D===-1:D===1)}if(z==="cross")return;let B=E.w/2;if(!nt){J(E,E.name==="Rear wing"?"back":"front",-B,B),E.base&&J(E,"back",-B,B,0,!0);return}let ut=i.blocks.find(D=>D.name==="Rear wing");if(ut){let D=E.x-ut.x;J(E,"back",-B,D-ut.w/2-.28),J(E,"back",D+ut.w/2+.28,B,0,!0)}else J(E,"back",-B,B,0,i.yard?.door>0);if(z==="shed")return;let wt=-B;for(let[D,ht]of[...i.intervals,[B+.28,B]])J(E,"front",wt,D-.28,z==="saltbox"?.37:0,wt!==-B),wt=ht+.28}function ct(E,z){i.yard&&X(E,z);let nt=z==="cross",mt=(E.base||0)+E.h,B=(nt?E.w:E.d)/2,ut=(nt?E.d:E.w)/2,wt=Math.min(2.65,B*E.pitch),D=.26,Q={flat:[[-B,0],[B,0]],shed:[[-B,0],[B,Math.min(wt,.95)]],butterfly:[[-B,0],[0,wt],[B,0]],saltbox:[[-B,0],[B*.37,wt],[B,.37]],hip:[[-B,0],[0,wt],[B,0]],gable:[[-B,0],[0,wt],[B,0]],cross:[[-B,0],[0,wt],[B,0]]}[z],$=(gt,vt,Tt)=>nt?[E.x+gt,mt+vt,E.z+Tt]:[E.x+Tt,mt+vt,E.z+gt],lt=z==="hip";for(let gt=1;gt<Q.length;gt++){let[vt,Tt]=Q[gt-1],[Rt,Nt]=Q[gt],F=vt===-B?vt-D:vt,C=Rt===B?Rt+D:Rt,rt=It=>lt&&It===0?Math.min(B*.68,ut*.6):0,Mt=$(F,Tt,-ut-D+rt(vt)),Ct=$(F,Tt,ut+D-rt(vt)),Et=$(C,Nt,ut+D-rt(Rt)),zt=$(C,Nt,-ut-D+rt(Rt));if(f("Roof profile","roof",[Mt,Ct,Et,zt]),lt||(p("Rake","edge",Mt,zt,.11),p("Rake","edge",Ct,Et,.11)),(gt===1||gt===Q.length-1)&&p("Fascia","edge",gt===1?Mt:zt,gt===1?Ct:Et,.13),!lt&&(Tt||Nt))for(let It of[-ut,ut]){let W=[$(vt,0,It),$(Rt,0,It)];Nt&&W.push($(Rt,Nt,It)),Tt&&W.push($(vt,Tt,It)),f("Roof end","wall",W)}}if(lt)for(let gt of[-1,1])f("Hip end","roof",[$(-B-D,0,gt*(ut+D)),$(B+D,0,gt*(ut+D)),$(0,wt,gt*(ut+D-Math.min(B*.68,ut*.6)))]);for(let[gt,vt]of[Q[0],Q.at(-1)])vt&&f("Eave wall","wall",[$(gt,0,-ut),$(gt,0,ut),$(gt,vt,ut),$(gt,vt,-ut)])}function H(E,z,nt,mt,B,ut,wt=.27,D=!1,ht=!1){let Q=a.children.length,$=nt+mt*B,lt=mt+wt,gt=nt-wt*B,vt=z+wt;f("Gable","wall",[[E-mt,nt,z],[E+mt,nt,z],[E,$,z]]);for(let Tt of[-1,1]){let Rt=E+Tt*lt,Nt=ut===null?x/2-($-T)/i.pitch:ut,F=ut===null?x/2-(gt-T)/i.pitch:ut;f("Cross roof","roof",[[E,$,vt],[E,$,Nt],[Rt,gt,F],[Rt,gt,vt]]),p("Bargeboard","edge",[E,$,vt],[Rt,gt,vt],.145),p("Eave","wood",[Rt,gt,F],[Rt,gt,vt],.13),D&&f("Cheek","wall",[[E+Tt*mt,nt,z],[E+Tt*mt,T+(x/2-z)*i.pitch,z],[E+Tt*mt,nt,x/2-(nt-T)/i.pitch]])}if(ut!==null&&f("Rear gable","wall",[[E-mt,nt,ut],[E+mt,nt,ut],[E,$,ut]]),ht){let Tt=new Qt;Tt.rotation.y=sn;for(let Rt of a.children.slice(Q))Tt.add(Rt);a.add(Tt)}}for(let E of i.sheds||[])Va(E.style,E.x,E.z,E.side,{root:a,box:h,face:f,opening:V});if(i.frontYard){let{shedX:E,shedZ:z}=i.frontYard,nt=Xn(t^5328074)()<.34?0:Math.sign(E);Va(i.yard.shed,E,z,nt,{root:a,box:h,face:f,opening:V}),a=new Qt,a.position.z=-i.setback,n.add(a)}for(let E of i.blocks){let z=E.name==="Garage",nt=E.name==="Main";for(let mt of["front","back","left","right"])["Entry","Bay"].includes(E.name)&&mt==="back"||E.name==="Rear wing"&&mt==="front"||nt&&S&&mt===(d===1?"right":"left")||j(E,mt);I(E.base?"Upper floor":"Floor",z?"floor":"inside",E.x,E.z,E.w,E.d,E.base||0),I("Ceiling","light",E.x,E.z,E.w,E.d,(E.base||0)+E.h-.015),i.roofForm?ct(E,nt?i.upper?"flat":i.roofForm:E.base?i.roofForm:z?"cross":E.name==="Rear wing"?"shed":i.roofForm==="flat"?"flat":"cross"):nt||H(E.x,E.z+E.d/2,T,E.w/2,E.pitch,z?E.z-E.d/2:null);for(let mt of[-1,1])h("Corner","trim",E.x+mt*(E.w/2-.053),(E.base||0)+E.h/2,E.z+E.d/2,.11,E.h,.12)}let ft=T+i.pitch*x/2,Z=x/2+.36,Y=T-.36*i.pitch,it=i.hip||0;if(!i.roofForm)for(let E of[-1,1]){let z=m+E*g/2,nt=E*Z;it?(f("Main roof","roof",[[z+E*.32,Y,-Z],[z+E*.32,Y,Z],[z+E*(.32-it),ft,0]]),h("Fascia","wood",z+E*.32,Y,0,.15,.16,Z*2)):f("Main gable","wall",[[z,T,-x/2],[z,T,x/2],[z,ft,0]]),f("Main roof","roof",[[m-g/2-.32+it,ft,0],[m+g/2+.32-it,ft,0],[m+g/2+.32,Y,nt],[m-g/2-.32,Y,nt]]),h("Fascia","wood",m,Y,nt,g+.73,.16,.15);for(let mt of[-1,1])p("Rake","edge",[z+E*(.32-it),ft,0],[z+E*.32,Y,mt*Z],.15)}i.roofForm||h("Ridge","edge",m,ft,0,g+.72-2*it,.12,.14);function xt(E,z=!1){let nt=x*.34,mt=T+(x/2-nt)*i.pitch,B=m+E;H(z?-B:B,nt,mt+1.18,1.18,.61,null,.17,!0,z),h("Dormer","wall",B,mt+.59,z?-nt:nt,2.36,1.18,.08);let ut=new Qt;a.add(ut),ut.position.set(B,mt,(z?-1:1)*(nt+.06)),z&&(ut.rotation.y=sn),V({kind:"window",face:"dormer",w:1.56,h:.78,y:.19,u:0},ut)}for(let E of i.dormers)xt(E);if(i.yard?.dormer&&xt(-Math.sign(i.entry)*g*.21,!0),i.chimney){let E=m+Math.sign(i.entry)*(g/2-.94),z=i.roofForm?T+.46:ft+.18;i.upper||(h("Stack","brick",E,z,-1,.68,2.32,.78),h("Cap","wood",E,z+1.17,-1,.82,.15,.91))}if(i.porch){h("Porch roof","roof",b,2.72,w+.57,3.3,.16,1.28).rotation.x=.19;for(let E of[-1,1])h("Column","trim",b+E*1.37,1.29,w+1,.15,2.58,.15);I("Landing","path",b,w+.6,3.2,1.2,.009)}if(i.roundWindow&&i.roofForm!=="flat"){let E=u("Round attic trim",new Mn(.34,.34,.105,16),"trim");E.rotation.x=sn/2,E.position.set(b,3.52,w+.055);let z=u("Round attic pane",new Mn(.255,.255,.045,16),"glass");z.rotation.x=sn/2,z.position.set(b,3.52,w+.108);for(let nt of[0,sn/2])h("Attic sash","trim",b,3.52,w+.14,.052,.52,.055).rotation.z=nt}else i.roofForm!=="flat"&&(h("Attic vent","shutter",b,i.roofForm?3.35:3.53,w+.04,.38,.38,.095).rotation.z=sn/4);if(i.sideDoor&&i.sheds){let E=Math.sign(i.entry),z=m+E*g/2,nt=i.sheds.find(mt=>mt.side===E&&mt.z<0);if(nt){let mt=(wt,D,ht,Q)=>{I("Service path","path",wt,D,ht,Q,.012).userData.projection="paths"};mt(z+E*.68,0,1.36,1.05);let B=-x/2-2;mt(z+E*.94,(B+.42-.525)/2,.84,-B-.42-.525);let ut=nt.x-E*1.8;mt((z+E*.94+ut)/2,B,Math.abs(ut-z-E*.94)+.84,.84),mt(ut,(B+nt.z)/2-.42,.84,B-nt.z)}}i.yard&&ef(i,{root:a,box:h,face:f,opening:V,mesh:u,leaf:Rs,slab:I});for(let E of[-1,1])h("Lantern","gold",b+E*.91,1.83,w+.14,.18,.32,.28),h("Lantern hood","edge",b+E*.91,2,w+.14,.25,.09,.32);if(S){let E=i.parkX,z=-x/2;f("Brick lining","brick",[[E-S/2,.01,z+.09],[E+S/2,.01,z+.09],[E+S/2,.85,z+.09],[E-S/2,.85,z+.09]]);let nt=E-d*(S/2-.035);f("Brick lining","brick",[[nt,.01,z],[nt,.01,i.parkZ],[nt,2.95,i.parkZ],[nt,2.95,z]]),h("Connecting door","wood",E-d*(S/2-.08),1.04,z+2,.11,2.08,1),h("Knob","gold",E-d*(S/2-.17),1,z+2.32,.1,.1,.09);for(let[mt,B]of S>5?[[d*1.3,z+.8],[-d*1.34,i.parkZ-3.2]]:[[0,z+.8]]){h("Workbench","wood",E+mt,.86,B,2,.12,.85);for(let ut of[-1,1])for(let wt of[-1,1])h("Leg","edge",E+mt+ut*.83,.4,B+wt*.31,.1,.8,.1)}}for(let E of i.holes.filter(z=>z.face==="front"&&z.kind==="window")){let z=i.blocks.find(nt=>nt.name===E.block);if(!z.base)for(let nt=-1;nt<=1;nt++){let mt=z.x+E.u+nt*E.w*.35,B=z.z+z.d/2+.62,ut=.42+o()*.21,wt=u("Shrub",Rs,nt?"leaf":"lime");wt.scale.set(ut,ut*.82,ut),wt.position.set(mt,ut*.68,B),wt.rotation.y=o()*sn;for(let D=0;D<3;D++){let ht=u("Bloom",Rs,"flower");ht.scale.setScalar(.073),ht.position.set(mt+(D-1)*.21,ut*(1+o()*.24),B+ut*.65)}}}let At=G.gates.find(E=>E.kind==="walk");for(let E of[-1,1])for(let z=0;z<3;z++){let nt=u("Shrub",Rs,z===0?"lime":"leaf");nt.position.set(b+E*(1.13+o()*.19),.23,w+(i.porch?1.4:.38)+z*.42),nt.scale.set(.29,.28+o()*.16,.32),At&&At.z-nt.position.z+(i.setback||0)<At.width+.35&&Math.abs(nt.position.x-At.x)<At.width/2+.36&&a.remove(nt)}for(let E of i.details){let z=h(E.name,E.material,...E.center,...E.size);E.rotation&&z.rotation.set(...E.rotation),z.userData.projection=E.layer||"house"}return _t(G);function _t(E){n.updateMatrixWorld();let z=e?null:Qu(n),nt=[...s,...E.leaves];return{...ka(n,nt),projected:z,anchors:R,mats:r,doors:s,moving:nt,fence:E}}}function af(i,t){let e=new Qt,n=new Cn,s=new vr(1,10,7),r=new Mn(1,1,1,16),o={tire:2171697,rim:11252927,window:2506322,body:15856370,blue:4751008,red:11684406,amber:15965987,skin:11826773,hair:3418418,tail:15415589};for(let[f,p]of Object.entries(o)){let g="sample-"+f;t[g]=new ii({color:p,flatShading:!0,side:Ge}),t[g].name=g}function a(f,p,g,x,m,d,S=1,_=1,v=1){let A=new be(p,t["sample-"+g]);return A.name="Scale reference",A.position.set(x,m,d),A.scale.set(S,_,v),A.castShadow=A.receiveShadow=!0,f.add(A),A}function l({x:f,z:p,angle:g},x){let m=new Qt;m.position.set(f,0,p),m.rotation.y=-g,e.add(m);let d=["blue","body","red","body","blue","amber","body","red"][x%8];function S(b,w,N,G,V){return[[-w+V,b,N],[w-V,b,N],[w,b,N+V],[w,b,G-V],[w-V,b,G],[-w+V,b,G],[-w,b,G-V],[-w,b,N+V]]}function _(b,w,N,G=!1){let V=new we,j=[];for(let J=0;J<8;J++){let X=(J+1)%8;j.push(J,J+8,X,X,J+8,X+8),G&&J>0&&J<7&&j.push(8,9+J,8+J)}V.setAttribute("position",new ne([...w,...N].flat(),3)),V.setAttribute("uv",new ne(new Array(32).fill(0),2)),V.setIndex(j),V.computeVertexNormals(),a(m,V,b,0,0,0)}let v=S(.2,.84,-2.26,2.25,.26),A=S(.46,.91,-2.4,2.4,.2),T=S(.88,.88,-2.28,2.3,.22),R=S(.9,.84,-1.4,1.86,.15),I=S(1.48,.68,-.62,1.18,.16);_("tire",v,A),_(d,A,T),_(d,T,R),_("window",R,I),_(d,I,S(1.54,.65,-.57,1.13,.16),!0);for(let b of[-1,1]){for(let w of[-1,1])a(m,r,"tire",b*.84,.35,w*1.4,.34,.22,.34).rotation.z=Math.PI/2,a(m,r,"rim",b*.95,.35,w*1.4,.215,.018,.215).rotation.z=Math.PI/2,a(m,r,"window",b*.962,.35,w*1.4,.108,.015,.108).rotation.z=Math.PI/2,a(m,n,"rim",b*.895,.81,.3+w*.59,.03,.036,.2);a(m,n,"tire",b*.765,1.19,.25,.06,.63,.09).rotation.z=b*.27,a(m,n,d,b*.85,1.01,-.96,.18,.105,.2),a(m,n,"body",b*.49,.68,-2.348,.42,.115,.052),a(m,n,"tail",b*.49,.71,2.35,.4,.135,.065)}a(m,n,"tire",0,.56,-2.39,.71,.18,.047),a(m,n,"body",0,.57,2.39,.48,.14,.024)}function c(f,p,g,x){let m=new Qt;m.position.set(f,.03,p),m.rotation.y=g,e.add(m);function d(S,_,v,A){let T=new q(...v).sub(new q(..._)),R=new q(..._).addScaledVector(T,.5);a(m,s,S,...R.toArray(),A,T.length()/2+.042,A).quaternion.setFromUnitVectors(new q(0,1,0),T.normalize())}a(m,s,"window",0,.91,0,.18,.16,.14),a(m,s,x,0,1.19,0,.218,.348,.152),a(m,s,"skin",0,1.58,0,.119,.159,.126),a(m,s,"hair",0,1.666,-.02,.125,.096,.128);for(let S of[-1,1])d("window",[S*.094,.9,0],[S*.11,.49,S*.05],.095),d("window",[S*.11,.49,S*.05],[S*.118,.105,S*.1],.072),a(m,s,"tire",S*.118,.065,.055+S*.1,.083,.062,.15),d(x,[S*.172,1.385,0],[S*.251,1.116,-S*.07],.074),d("skin",[S*.251,1.116,-S*.07],[S*.246,.87,.06-S*.12],.055)}i.station.flow.places.forEach(l);let u=i.z+i.d/2,h=i.station.side;return c(i.x+i.entry+h*.55,u+.82,Math.PI,"amber"),c(i.station.entrances.at(-1).x,(u+i.plot[1]/2)/2,Math.PI,"blue"),e.updateMatrixWorld(),ka(e,[]).root}var Vi=new Na({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),ui=Vi.domElement,Or=new sr,rn=new Pe(34,1,.1,400);Vi.shadowMap.enabled=!0;Vi.shadowMap.type=ko;var Hn=new Er(16773084,2.25),lf=new br(16775935,16769483,1.65);Hn.position.set(-12,21,12);Hn.castShadow=!0;Object.assign(Hn.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70});Hn.shadow.mapSize.set(2048,2048);Hn.shadow.bias=-25e-5;Hn.shadow.normalBias=.018;Or.add(Hn,lf);var $e=new Ba(rn,ui);$e.minDistance=2;$e.maxDistance=87;$e.maxPolarAngle=Math.PI*.497;var ye,hi=!0;$e.addEventListener("change",()=>hi=!0);function Lc(i){lf.intensity=i?.42:1.65,Hn.intensity=i?.49:2.25,Hn.color.set(i?10402047:16773084);let t="#ffcc77";for(let e of ye.lamps||[])e.visible=i;for(let e of["glass","frost","light","floor","inside","brick","wall","wood","gold"]){let n=ye.mats[e];e==="light"?n.color.set(i?t:"#211d29"):(n.emissive.set(t),n.emissiveIntensity=i&&{glass:1,frost:.55,gold:1,inside:.62,floor:.38,wood:.12,brick:.23,wall:.055}[e]||0,e==="glass"&&n.color.set(i?"#000000":"#284451"))}hi=!0}function cf(i,t){ye.mats[i].color.set(t),hi=!0}function hf(i){if(ye){Or.remove(ye.root);let t=new Set;ye.root.traverse(e=>{e.geometry&&t.add(e.geometry),e.isInstancedMesh&&e.dispose()}),t.forEach(e=>e.dispose()),Object.values(ye.mats).forEach(e=>e.dispose())}if(ye=of(i.plan,i.seed),i.plan.station){if(i.plan.station.flow){ye.traffic=af(i.plan,ye.mats),ye.root.add(ye.traffic);for(let t of ye.fence.leaves)t.userData.gate.open=!0,Ec(t,1)}ye.lamps=i.plan.station.pumps.map(({x:t,z:e})=>{let n=new Sr(16774365,34,8);return n.position.set(t,4,e+(i.plan.station.across?1.5:.55)),ye.root.add(n),n})}return Or.add(ye.root),Lc(!1),ye}function Dc(i,t,e,n,s=!1,r=!1){Vi.setSize(t,e,!1),rn.aspect=t/e,rn.updateProjectionMatrix();let{apartments:o,station:a,plot:l,z:c}=i.plan,u=i.plan.frontYard;$e.target.set(0,n?.9:1,s?-1:n?1.75:1.25),o&&$e.target.set(0,o.height*.43,c*.47);let h=Math.max((l[0]+6)*1.83/rn.aspect,n?30:37,l[1]*1.44),f=i.plan.yard?-.37*Math.sign(i.plan.yard.door):.33,p=o?o.side*.54:u?.35*Math.sign(i.plan.entry):-.42,g=new q(s?f:p,u&&!s?.68:n?.47:s?.61:.54,s?-1:1).normalize();if(a&&($e.target.set(0,1.2,2),g.set(-a.side*.63,s?.66:n?.35:.32,s?-1:1).normalize(),a.across&&($e.target.set(0,3,0),s||g.set(-a.side*(a.layout==="Tandem"?.12:.29),a.layout==="Roadside"?.35:.21,1).normalize()),!s&&a.layout==="Corner"&&g.set(-a.side*.79,.53,1).normalize(),!s&&a.flow)){let x=a.pumps.length<4;g.set(-a.side*(a.across?.2:x?.32:.4),a.across?.48:x?.53:.35,1).normalize(),$e.target.set(0,2,1)}if(r&&($e.target.set(0,-1.5,0),g.set(-o.side*.43,1.7,1).normalize()),o||a){let x=new q().crossVectors(rn.up,g).normalize(),m=new q().crossVectors(g,x),d=Math.tan(rn.fov*Math.PI/360)*.92;h=0;for(let S of[-1,1])for(let _ of[-1,1]){let v=[new q(S*l[0]/2,i.plan.parking==="basement"?-2.85:0,_*l[1]/2),a?new q(a.sign.x+S*1.85,9.2,a.sign.z+_*.42):r?new q(S*l[0]/2,0,_*l[1]/2):new q(i.plan.x+S*i.plan.w/2,o.height+2.5,c+_*i.plan.d/2)];a&&v.push(new q(S*l[0]/2,4.5,_*l[1]/2));for(let A of v)A.sub($e.target),h=Math.max(h,A.dot(g)+Math.max(Math.abs(A.dot(x))/rn.aspect,Math.abs(A.dot(m)))/d)}}rn.position.copy($e.target).addScaledVector(g,h),$e.maxDistance=Math.max(87,h+10),$e.update(),Vi.render(Or,rn)}function Ha(i,t){let e=hf(i);return t?(t(e),Dc(i,300,182,!0),ui.toDataURL("image/webp",.9)):(Dc(i,720,436,!0),ui.toDataURL())}function uf(i,t){let e=hf(i);t.append(ui);let n=!1,s=h=>{t.clientWidth&&Dc(i,t.clientWidth*devicePixelRatio,t.clientHeight*devicePixelRatio,!1,h,n)},r=new ResizeObserver(()=>{if(!t.clientWidth)return;let h=t.clientWidth*devicePixelRatio,f=t.clientHeight*devicePixelRatio;Vi.setSize(h,f,!1),rn.aspect=h/f,rn.updateProjectionMatrix(),hi=!0});r.observe(t),s();let o,a=performance.now();function l(h){let f=Math.min(.05,(h-a)/1e3);a=h;for(let p of e.moving)Ec(p,f)&&(hi=!0);hi&&(Vi.render(Or,rn),hi=!1),o=requestAnimationFrame(l)}l(a);function c(h){n=h;for(let f of e.root.children)f.visible=!h||!!f.userData.underground;s(!1)}function u(h){e.traffic.visible=h,hi=!0}return{obj:e,reset:s,cutaway:c,traffic:u,close(){cancelAnimationFrame(o),r.disconnect(),ui.remove()}}}var Ga;ui.addEventListener("pointerdown",i=>Ga=[i.clientX,i.clientY]);ui.addEventListener("click",i=>{if(!ye.doors[0]?.visible||!Ga||Math.hypot(Ga[0]-i.clientX,Ga[1]-i.clientY)>5)return;let t=ui.getBoundingClientRect(),e=new Tr;e.setFromCamera({x:(i.clientX-t.left)*2/t.width-1,y:1-(i.clientY-t.top)*2/t.height},rn);let n=e.intersectObject(ye.root)[0],s=n?.object;for(;s&&!ye.moving.includes(s);)s=s.parent;if(!s){let r=n?.distance??1/0;for(let o of ye.moving){let{open:a,w:l,h:c,garage:u,gate:h,dir:f=1}=o.userData;if(!a&&!h&&!(u&&o.userData.t>0))continue;let p=e.ray.clone().applyMatrix4(o.userData.inverse),g=p.intersectPlane(new qe(new q(0,0,1),0),new q);if(!g||f*g.x<0||f*g.x>l||g.y<(u?-c:0)||g.y>(u?0:c))continue;let x=g.distanceTo(p.origin);x<r&&(r=x,s=o)}}if(s){let r=s.userData.gate||s.userData;r.open=!r.open}});var nx=i=>i.blocks.reduce((t,e)=>t+e.w*e.d,0),ix=i=>i.holes.every(t=>t.kind!=="garage"||t.y===0),sx=i=>i.holes.some(t=>t.face==="front"&&t.kind==="door"&&t.y<=.16)&&i.entryDepth+i.d/2+1.3-(i.setback||0)<i.plot[1]/2&&(i.parkX===null||Math.abs(i.parkX-i.x-i.entry)>2.5),rx=i=>!i.frontYard||i.parkX===null&&Math.abs(i.frontYard.shedX-i.x-i.entry)>4&&i.d/2+i.setback+1.2<i.plot[1]/2&&i.frontYard.shedZ-1.75>i.d/2-i.setback+1.4,Uc=i=>i.holes.every((t,e)=>{let n=i.blocks.find(r=>r.name===t.block),s=["left","right"].includes(t.face)?n.d:n.w;return t.y>=0&&t.y+t.h<=n.h&&Math.abs(t.u)+t.w/2+.12<=s/2&&!i.holes.slice(e+1).some(r=>r.block===t.block&&r.face===t.face&&Math.abs(r.u-t.u)<(r.w+t.w)/2+.25&&r.y<t.y+t.h&&t.y<r.y+r.h)}),ox=i=>i.details.every(t=>t.size.every(e=>e>0)&&t.center[1]>=t.size[1]/2&&(t.center[1]===t.size[1]/2||i.blocks.some(e=>Math.abs(t.center[0]-e.x)<=(e.w+t.size[0])/2&&Math.abs(t.center[2]-e.z)<=(e.d+t.size[2])/2&&t.center[1]-t.size[1]/2<=e.h)))&&i.blocks.every(t=>t.w>0&&t.d>0&&t.h>0&&Math.abs(t.x-i.x)<=(i.w+t.w)/2+.001&&Math.abs(t.z)<=(i.d+t.d)/2+.001)&&i.intervals.every(([t,e],n)=>t>=-i.w/2&&e<=i.w/2&&(!n||i.intervals[n-1][1]+.3<t)),ax=i=>(!i.hip||i.hip>0&&i.hip<i.w/2&&i.hip*i.pitch<i.d/2)&&i.blocks.every(t=>t.pitch>0&&(t.axis==="x"||t.name==="Garage"||t.w*t.pitch<=i.d*i.pitch))&&i.dormers.every((t,e)=>Math.abs(t)+1.4<i.w/2&&i.d*.34*i.pitch>1.18+1.18*.61&&i.dormers.slice(e+1).every(n=>Math.abs(t-n)>2.8)),Nc=i=>i.holes.every(t=>t.kind==="window"?t.w>=.7&&t.h>=.8&&t.w<=3.4:t.kind==="garage"?t.w>=2.55&&t.h>=2.05&&t.h<=3:t.h>=1.95&&t.h<=2.3&&t.w>=.8&&t.w<=1.3),lx=i=>{let t=i.holes.reduce((e,n)=>e+(n.kind==="window"?n.w*n.h:0),0)/(2*(i.w+i.d+i.entryDepth+i.garage)*3.1);return t>=(i.rearWing?.065:.08)&&t<.48},ff=i=>i.blocks.every(t=>t.pitch>=.24&&t.pitch<=1.3),cx=i=>Math.abs(i.entry)/i.w>=.16,hx=i=>i.blocks.some(t=>t.w*t.d>40)&&i.blocks.some(t=>t.w*t.d>=3&&t.w*t.d<30)&&i.holes.some(t=>t.w*t.h<3),df=(i,t,e=nx)=>t.every(n=>Math.abs(e(n.plan)-e(i))/e(n.plan)>.12),ux={asymmetry:[cx],practical:[ix,sx,Uc,ox,ax,rx],mix:[hx,df],scale:[Nc,lx,ff]},fx=i=>Math.abs(i.entry)>.2,dx=i=>i.parkX===null||Math.abs(i.parkX-i.x-i.entry)>3.8,px={asymmetry:[fx],practical:[Uc,dx],mix:[df],scale:[Nc,ff]},mx=(i,t)=>t.every(e=>e.plan.station.pumps.length!==i.station.pumps.length),gx=i=>Math.abs(i.x+i.entry)>1,_x={asymmetry:[gx],practical:[Uc],mix:[mx],scale:[Nc]};function pf(i,t,e,n,s){let r;for(let o=0;o<20;o++){let a=Hc(i,t,e,o,n.noFence),l=[];if(i.viable&&!i.viable(a))continue;let c=a.station?_x:a.apartments?px:ux;for(let[u,h]of Object.entries(c))if(n[u])for(let f of h)f(a,s,i.area)||l.push(f.name);if((!r||r.failures.length>l.length)&&(r={plan:a,failures:l,attempt:o}),!l.length)break}if(!r)throw Error("No viable layout for "+i.slug+" seed "+t);return r}function Br(){return{version:1,types:{}}}function fi(i,t){let e=i.types[t.slug]??={number:t.number,high:0,rules:{...Object.fromEntries(Object.keys(Ns).map(n=>[n,!0])),...t.defaults},houses:[]};return e.issued??={},e}function Fc(i){let{palette:t,...e}=i.plan,n=2166136261;for(let s of JSON.stringify(e))n=Math.imul(n^s.charCodeAt(0),16777619);return i.seed+"-"+(n>>>0)}function kr(i,t,e){let n=fi(i,t),s=[];for(let r=0;r<t.count;r++){let o=n.high+r+1,a=t.number+"."+o,l=e+ja(r)>>>0,{plan:c,failures:u,attempt:h}=pf(t,l,r,n.rules,s);s.push({id:t.slug+"-"+a,label:a,type:t.slug,seed:l,batchSeed:e,slot:r,rules:{...n.rules},bookmarked:!1,plan:c,failures:u,attempt:h})}n.high+=s.length;for(let r of s)n.issued[r.id]=Fc(r);n.houses=[...n.houses.filter(r=>r.bookmarked),...s]}function mf(i,t){if(t?.version!==1||!t.types||typeof t.types!="object"||Array.isArray(t.types))throw Error("Expected a Gable catalogue.");for(let n of Object.keys(t.types))if(!houseTypes.has(n))throw Error("Install the missing type first: "+n);let e=Br();for(let n of houseTypes.values()){let s=fi(i,n),r=fi(t,n);if(r.number!==n.number||!Number.isSafeInteger(r.high)||r.high<0||!Array.isArray(r.houses)||!Object.keys(Ns).every(a=>typeof r.rules[a]=="boolean"))throw Error("Invalid type record");let o=new Set;for(let a of r.houses){let l=Number(a.label.split(".")[1]);if(!Number.isSafeInteger(l)||l<1||a.label!==n.number+"."+l||a.id!==n.slug+"-"+a.label||a.type!==n.slug||o.has(l)||!Number.isInteger(a.seed)||!Array.isArray(a.plan.blocks)||!Array.isArray(a.plan.holes)||!a.plan.plot?.every(Number.isFinite)||!Object.values(a.plan.palette).every(c=>/^#[0-9a-f]{6}$/i.test(c)))throw Error("Invalid house record");if(o.add(l),r.high=Math.max(r.high,l),r.issued[a.id]!==Fc(a)||s.issued[a.id]&&s.issued[a.id]!==Fc(a))throw Error("Conflicting design for "+a.id+". Import in a separate browser profile.")}for(let[a,l]of Object.entries(s.issued)){if(r.issued[a]&&r.issued[a]!==l)throw Error("Conflicting ID history for "+a+". Import in a separate browser profile.");r.issued[a]=l}r.high=Math.max(r.high,s.high),e.types[n.slug]=r}return e}function gf(i,t){let e=location.protocol==="file:"?"*":location.origin,n=new Map,s;function r(){let o=localStorage.getItem(i);if(o!==s)try{let a=o?JSON.parse(o):Br();for(let u of t){let h=a.types[u.slug];(u.starter||!o&&u===t[0])&&!h?.high&&!h?.houses?.length&&kr(a,u,Fs)}let l=new Set,c=t.map(u=>({slug:u.slug,name:u.name,number:u.number,items:(a.types[u.slug]?.houses||[]).map(h=>{l.add(h.id);let f=JSON.stringify([h.seed,h.plan]);if(n.get(h.id)?.signature!==f){let x,m=Ha(h,d=>{x=Fr(h,d)});n.set(h.id,{signature:f,image:m,planView:x})}let{image:p,planView:g}=n.get(h.id);return{image:p,planView:g,record:h}})}));for(let u of n.keys())l.has(u)||n.delete(u);parent.postMessage({channel:"gable.catalogue/1",generatorVersion:"gable/1.1.0",groups:c},e),s=o}catch(a){console.error(a),parent.postMessage({channel:"gable.catalogue/1",error:"Could not render the Gable catalogue."},e)}}window.addEventListener("storage",o=>{o.key==="gable.registry.1"&&o.newValue!==JSON.stringify(t.map(a=>[a.slug,a.number,a.name]))?location.reload():(o.key===i||!o.key)&&r()}),window.setInterval(r,1e3),r()}var Ot=i=>document.getElementById(i),Ps="gable.catalogue.1",di=new Map,Is=[...houseTypes.values()].sort((i,t)=>i.number-t.number),on=JSON.parse(localStorage.getItem(Ps)||"null")||Br(),an=houseTypes.get(location.hash.slice(1))||Is[0],Wn;function Ds(){try{localStorage.setItem(Ps,JSON.stringify(on))}catch{alert("Storage is full or unavailable. Export your catalogue now.")}}function xf(i,t){let e=document.createElement("a");e.download=i,e.href=t,e.click()}function yf(i,t){let e=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"}));xf(i+".json",e),setTimeout(()=>URL.revokeObjectURL(e),5e3)}function wn(i,t,e){let n=document.createElement(i);return t.append(n),e&&(n.textContent=e),n}function Wa(){let i=fi(on,an);Ot("rules").replaceChildren();for(let[t,e]of Object.entries({...Ns,noFence:"No fence"})){let n=wn("label",Ot("rules")),s=wn("input",n);s.type="checkbox",s.checked=!!i.rules[t],n.append(e),s.onchange=()=>{i.rules[t]=s.checked,Ds()}}}var xx={mark:"M6 3h12v18l-6-4-6 4z",remove:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"};function _f(i,t,e){let n=wn("button",i);return n.title=e,n.ariaLabel=e,n.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+xx[t]+'"/></svg>',n}function pi(){let i=fi(on,an);Ot("count").textContent=i.houses.length+" designs  \xB7  "+i.houses.filter(t=>t.bookmarked).length+" saved",Ot("grid").replaceChildren(),Ot("status").textContent=i.houses.length?"":"Generate a batch to start your catalogue.";for(let t of i.houses){let e=wn("article",Ot("grid")),n=wn("button",e),s=wn("img",n);di.has(t)||di.set(t,Ha(t)),s.src=di.get(t),s.alt=t.plan.title,wn("b",n,an.name+" "+t.label),wn("small",n,t.plan.title),n.onclick=()=>yx(t);let r=wn("div",e),o=_f(r,"mark",t.bookmarked?"Unbookmark":"Bookmark");o.ariaPressed=t.bookmarked,o.onclick=()=>{t.bookmarked=!t.bookmarked,Ds(),pi()},_f(r,"remove","Remove").onclick=()=>{confirm("Remove "+t.id+" from your catalogue?")&&(i.houses=i.houses.filter(a=>a!==t),di.delete(t),Ds(),pi())}}}function Oc(i){let t=i===!0?Fs:Ot("seed").value===""?crypto.getRandomValues(new Uint32Array(1))[0]:Number(Ot("seed").value);if(!Number.isInteger(t)||t<0||t>4294967295)return alert("Choose a whole seed from 0 to 4294967295.");let e=fi(on,an);for(let n of e.houses)n.bookmarked||di.delete(n);kr(on,an,t),Ds(),pi(),Ot("status").textContent="Batch seed "+t+"   \xB7   Bookmark any designs you want to keep before generating again."}function yx(i){let t=i.plan;Ot("title").textContent=an.name+" "+i.label+"  /  "+t.title;let e=t.floorPlans||[],n=Ot("level");Ot("viewer").classList.toggle("apartments",!!t.apartments||!!t.station?.flow||e.length>0),Ot("viewer").showModal();let s=!1,r=!1,o=!1,a=!1,l,c,u,h=!!t.station?.flow;n.replaceChildren(...e.map((_,v)=>new Option(_.name,v))),n.onchange=()=>{u=null,x()};let f=t.station?.flow?.lanes,p=Ot("route"),g=Ot("distance");p.replaceChildren(new Option("All lanes",""));for(let _ of f||[])p.add(new Option("Test pump "+_.pumpId,_.route));p.onchange=()=>{u=null,g.value=0,x()},g.oninput=()=>{Ot("hint").textContent="Green car \xB7 "+u.seek(g.value/1e3)};function x(){Ot("routeTest").hidden=!r||!f,Ot("basement").hidden=t.parking!=="basement"||r||s,Ot("basement").textContent=o?"Building":"Basement",Ot("traffic").hidden=!t.station?.flow||s||r,Ot("traffic").textContent=h?"Hide traffic":"Show traffic",n.hidden=!r||!!t.station||e.length<2,Ot("layout").hidden=!t.apartments&&!t.station?.flow&&!e.length,Ot("layout").textContent=r?"3D view":t.station?"Traffic plan":"Floor plan",Ot("mode").textContent=s?"3D view":"Silhouette";for(let _ of["scene","time","reset","rear","colors"])Ot(_).hidden=s||r;if(Ot("rear").hidden=Ot("colors").hidden=s||r||o,Ot("map").hidden=!s&&!r,Ot("downloads").hidden=!s,Ot("stats").hidden=r,r){if(t.station){Ot("hint").textContent=(f?"Q = queue \xB7 P = pump \xB7 Pick a pump to trace its route":"Blue route \xB7 Amber queue \xB7 White fuel bays")+" \xB7 "+t.plot.map(v=>v.toFixed(1)).join(" \xD7 ")+" m",l??=Fr(i,Wn.obj);let _=f?.[p.value];u??=Gc(t,l,_),g.hidden=!_,_&&g.oninput()}else Ot("hint").textContent="Suggested room layout. Blue windows are frosted. Dimensions and areas are approximate.",u??=zc(t,Number(n.value));Ot("map").replaceChildren(u);return}Ot("hint").textContent=s?"Front down (+Z)  \xB7  Gold entrances  \xB7  Blue street connections":"Drag to orbit  \xB7  Right-drag to pan  \xB7  Scroll to zoom  \xB7  Click doors and gates",o&&!s&&(Ot("hint").textContent="Underground parking and stair access. Drag to orbit or scroll to zoom."),h&&!s&&(Ot("hint").textContent="Scale preview \xB7 4.8 m cars \xB7 Amber waiting spaces \xB7 White fuel bays"),s&&(l??=Fr(i,Wn.obj),c??=tf(l),Ot("map").replaceChildren(c))}x(),Wn=uf(i,Ot("scene")),Ot("title").title=i.id+" \xB7 seed "+i.seed,Ot("stats").textContent=Wn.obj.triangles.toLocaleString()+" triangles \xB7 "+Wn.obj.draws+" batches",Ot("mode").onclick=()=>{r=!1,s=!s,x()},Ot("traffic").onclick=()=>{h=!h,Wn.traffic(h),x()},Ot("layout").onclick=()=>{s=!1,r=!r,x()};let m=!1,d=t.station?"Rear":"Backyard";function S(_){m=_,Wn.reset(_),Ot("rear").textContent=_?"Front":d}Ot("rear").textContent=d,Ot("rear").onclick=()=>S(!m),Ot("basement").onclick=()=>{o=!o,m=!1,Ot("rear").textContent="Backyard",Wn.cutaway(o),x()},Ot("reset").onclick=()=>S(!1),Ot("time").textContent="Night",Ot("stage").classList.remove("night"),Ot("time").onclick=()=>{a=!a,Lc(a),Ot("time").textContent=a?"Day":"Night",Ot("stage").classList.toggle("night",a)},Ot("vector").onclick=()=>yf(i.id,l),Ot("png").onclick=()=>xf(i.id+".png",c.toDataURL()),Ot("colors").replaceChildren();for(let _ of["accent","trim","roof","shutter"]){if(_==="shutter"&&!t.shutters&&!t.holes.some(T=>T.shutters))continue;let v=wn("label",Ot("colors"),{accent:t.station?"Brand":"Door",trim:"Trim",roof:"Roof",shutter:"Shutters"}[_]),A=wn("input",v);A.type="color",A.value=t.palette[_],A.oninput=()=>{t.palette[_]=A.value,cf(_,A.value),di.delete(i),Ds()}}Ot("viewer").onclose=()=>{Wn.close(),di.has(i)||pi()}}Ot("close").onclick=()=>Ot("viewer").close();Ot("settings").onclick=()=>{Ot("options").hidden=!Ot("options").hidden,Ot("settings").ariaExpanded=!Ot("options").hidden};Ot("save").onclick=()=>yf("gable-catalogue",on);Ot("read").onclick=()=>Ot("file").click();Ot("file").onchange=async i=>{let t=i.target.files[0];if(t){i.target.value="";try{let e=mf(on,JSON.parse(await t.text()));if(!confirm("Replace your catalogue with this file? Export first to keep a backup."))return;let n=on;try{on=e,di.clear(),Wa(),pi(),Ds()}catch(s){throw on=n,Wa(),pi(),s}}catch(e){alert("Import failed. "+e.message)}}};for(let i of Is)Ot("types").add(new Option(i.name,i.slug));Ot("types").onchange=()=>{an=houseTypes.get(Ot("types").value),Wa(),an.starter&&!on.types[an.slug].high?Oc(!0):pi()};Ot("generate").onclick=Oc;if(window.parent!==window&&location.hash==="#map-catalogue")gf(Ps,Is);else{let i=JSON.stringify(Is.map(t=>[t.slug,t.number,t.name]));localStorage.getItem("gable.registry.1")!==i&&localStorage.setItem("gable.registry.1",i),window.addEventListener("storage",t=>{t.key===Ps&&location.reload()}),Ot("types").value=an.slug,Wa(),!localStorage.getItem(Ps)&&an!==Is[0]&&kr(on,Is[0],Fs),!localStorage.getItem(Ps)||an.starter&&!fi(on,an).high?Oc(!0):pi()}})();
