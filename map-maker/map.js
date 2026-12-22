(()=>{var Ef=Object.create;var Rc=Object.defineProperty;var Tf=Object.getOwnPropertyDescriptor;var Af=Object.getOwnPropertyNames;var Cf=Object.getPrototypeOf,Rf=Object.prototype.hasOwnProperty;var Ic=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var If=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Af(t))!Rf.call(i,r)&&r!==e&&Rc(i,r,{get:()=>t[r],enumerable:!(n=Tf(t,r))||n.enumerable});return i};var Ea=(i,t,e)=>(e=i!=null?Ef(Cf(i)):{},If(t||!i||!i.__esModule?Rc(e,"default",{value:i,enumerable:!0}):e,i));var Kl=Ic((jl,Jl)=>{(function(i,t){typeof jl=="object"&&typeof Jl<"u"?Jl.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(jl,(function(){"use strict";function i(I,p){var g={label:0,sent:function(){if(T[0]&1)throw T[1];return T[1]},trys:[],ops:[]},S,C,T,V;return V={next:k(0),throw:k(1),return:k(2)},typeof Symbol=="function"&&(V[Symbol.iterator]=function(){return this}),V;function k(Z){return function(lt){return $([Z,lt])}}function $(Z){if(S)throw new TypeError("Generator is already executing.");for(;g;)try{if(S=1,C&&(T=Z[0]&2?C.return:Z[0]?C.throw||((T=C.return)&&T.call(C),0):C.next)&&!(T=T.call(C,Z[1])).done)return T;switch(C=0,T&&(Z=[Z[0]&2,T.value]),Z[0]){case 0:case 1:T=Z;break;case 4:return g.label++,{value:Z[1],done:!1};case 5:g.label++,C=Z[1],Z=[0];continue;case 7:Z=g.ops.pop(),g.trys.pop();continue;default:if(T=g.trys,!(T=T.length>0&&T[T.length-1])&&(Z[0]===6||Z[0]===2)){g=0;continue}if(Z[0]===3&&(!T||Z[1]>T[0]&&Z[1]<T[3])){g.label=Z[1];break}if(Z[0]===6&&g.label<T[1]){g.label=T[1],T=Z;break}if(T&&g.label<T[2]){g.label=T[2],g.ops.push(Z);break}T[2]&&g.ops.pop(),g.trys.pop();continue}Z=p.call(I,g)}catch(lt){Z=[6,lt],C=0}finally{S=T=0}if(Z[0]&5)throw Z[1];return{value:Z[0]?Z[1]:void 0,done:!0}}}var t=(function(){function I(p,g){this.next=null,this.key=p,this.data=g,this.left=null,this.right=null}return I})();function e(I,p){return I>p?1:I<p?-1:0}function n(I,p,g){for(var S=new t(null,null),C=S,T=S;;){var V=g(I,p.key);if(V<0){if(p.left===null)break;if(g(I,p.left.key)<0){var k=p.left;if(p.left=k.right,k.right=p,p=k,p.left===null)break}T.left=p,T=p,p=p.left}else if(V>0){if(p.right===null)break;if(g(I,p.right.key)>0){var k=p.right;if(p.right=k.left,k.left=p,p=k,p.right===null)break}C.right=p,C=p,p=p.right}else break}return C.right=p.left,T.left=p.right,p.left=S.right,p.right=S.left,p}function r(I,p,g,S){var C=new t(I,p);if(g===null)return C.left=C.right=null,C;g=n(I,g,S);var T=S(I,g.key);return T<0?(C.left=g.left,C.right=g,g.left=null):T>=0&&(C.right=g.right,C.left=g,g.right=null),C}function s(I,p,g){var S=null,C=null;if(p){p=n(I,p,g);var T=g(p.key,I);T===0?(S=p.left,C=p.right):T<0?(C=p.right,p.right=null,S=p):(S=p.left,p.left=null,C=p)}return{left:S,right:C}}function o(I,p,g){return p===null?I:(I===null||(p=n(I.key,p,g),p.left=I),p)}function a(I,p,g,S,C){if(I){S(""+p+(g?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+C(I)+`
`);var T=p+(g?"    ":"\u2502   ");I.left&&a(I.left,T,!1,S,C),I.right&&a(I.right,T,!0,S,C)}}var c=(function(){function I(p){p===void 0&&(p=e),this._root=null,this._size=0,this._comparator=p}return I.prototype.insert=function(p,g){return this._size++,this._root=r(p,g,this._root,this._comparator)},I.prototype.add=function(p,g){var S=new t(p,g);this._root===null&&(S.left=S.right=null,this._size++,this._root=S);var C=this._comparator,T=n(p,this._root,C),V=C(p,T.key);return V===0?this._root=T:(V<0?(S.left=T.left,S.right=T,T.left=null):V>0&&(S.right=T.right,S.left=T,T.right=null),this._size++,this._root=S),this._root},I.prototype.remove=function(p){this._root=this._remove(p,this._root,this._comparator)},I.prototype._remove=function(p,g,S){var C;if(g===null)return null;g=n(p,g,S);var T=S(p,g.key);return T===0?(g.left===null?C=g.right:(C=n(p,g.left,S),C.right=g.right),this._size--,C):g},I.prototype.pop=function(){var p=this._root;if(p){for(;p.left;)p=p.left;return this._root=n(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null},I.prototype.findStatic=function(p){for(var g=this._root,S=this._comparator;g;){var C=S(p,g.key);if(C===0)return g;C<0?g=g.left:g=g.right}return null},I.prototype.find=function(p){return this._root&&(this._root=n(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root},I.prototype.contains=function(p){for(var g=this._root,S=this._comparator;g;){var C=S(p,g.key);if(C===0)return!0;C<0?g=g.left:g=g.right}return!1},I.prototype.forEach=function(p,g){for(var S=this._root,C=[],T=!1;!T;)S!==null?(C.push(S),S=S.left):C.length!==0?(S=C.pop(),p.call(g,S),S=S.right):T=!0;return this},I.prototype.range=function(p,g,S,C){for(var T=[],V=this._comparator,k=this._root,$;T.length!==0||k;)if(k)T.push(k),k=k.left;else{if(k=T.pop(),$=V(k.key,g),$>0)break;if(V(k.key,p)>=0&&S.call(C,k))return this;k=k.right}return this},I.prototype.keys=function(){var p=[];return this.forEach(function(g){var S=g.key;return p.push(S)}),p},I.prototype.values=function(){var p=[];return this.forEach(function(g){var S=g.data;return p.push(S)}),p},I.prototype.min=function(){return this._root?this.minNode(this._root).key:null},I.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},I.prototype.minNode=function(p){if(p===void 0&&(p=this._root),p)for(;p.left;)p=p.left;return p},I.prototype.maxNode=function(p){if(p===void 0&&(p=this._root),p)for(;p.right;)p=p.right;return p},I.prototype.at=function(p){for(var g=this._root,S=!1,C=0,T=[];!S;)if(g)T.push(g),g=g.left;else if(T.length>0){if(g=T.pop(),C===p)return g;C++,g=g.right}else S=!0;return null},I.prototype.next=function(p){var g=this._root,S=null;if(p.right){for(S=p.right;S.left;)S=S.left;return S}for(var C=this._comparator;g;){var T=C(p.key,g.key);if(T===0)break;T<0?(S=g,g=g.left):g=g.right}return S},I.prototype.prev=function(p){var g=this._root,S=null;if(p.left!==null){for(S=p.left;S.right;)S=S.right;return S}for(var C=this._comparator;g;){var T=C(p.key,g.key);if(T===0)break;T<0?g=g.left:(S=g,g=g.right)}return S},I.prototype.clear=function(){return this._root=null,this._size=0,this},I.prototype.toList=function(){return u(this._root)},I.prototype.load=function(p,g,S){g===void 0&&(g=[]),S===void 0&&(S=!1);var C=p.length,T=this._comparator;if(S&&m(p,g,0,C-1,T),this._root===null)this._root=l(p,g,0,C),this._size=C;else{var V=d(this.toList(),h(p,g),T);C=this._size+C,this._root=f({head:V},0,C)}return this},I.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(I.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(I.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),I.prototype.toString=function(p){p===void 0&&(p=function(S){return String(S.key)});var g=[];return a(this._root,"",!0,function(S){return g.push(S)},p),g.join("")},I.prototype.update=function(p,g,S){var C=this._comparator,T=s(p,this._root,C),V=T.left,k=T.right;C(p,g)<0?k=r(g,S,k,C):V=r(g,S,V,C),this._root=o(V,k,C)},I.prototype.split=function(p){return s(p,this._root,this._comparator)},I.prototype[Symbol.iterator]=function(){var p,g,S;return i(this,function(C){switch(C.label){case 0:p=this._root,g=[],S=!1,C.label=1;case 1:return S?[3,6]:p===null?[3,2]:(g.push(p),p=p.left,[3,5]);case 2:return g.length===0?[3,4]:(p=g.pop(),[4,p]);case 3:return C.sent(),p=p.right,[3,5];case 4:S=!0,C.label=5;case 5:return[3,1];case 6:return[2]}})},I})();function l(I,p,g,S){var C=S-g;if(C>0){var T=g+Math.floor(C/2),V=I[T],k=p[T],$=new t(V,k);return $.left=l(I,p,g,T),$.right=l(I,p,T+1,S),$}return null}function h(I,p){for(var g=new t(null,null),S=g,C=0;C<I.length;C++)S=S.next=new t(I[C],p[C]);return S.next=null,g.next}function u(I){for(var p=I,g=[],S=!1,C=new t(null,null),T=C;!S;)p?(g.push(p),p=p.left):g.length>0?(p=T=T.next=g.pop(),p=p.right):S=!0;return T.next=null,C.next}function f(I,p,g){var S=g-p;if(S>0){var C=p+Math.floor(S/2),T=f(I,p,C),V=I.head;return V.left=T,I.head=I.head.next,V.right=f(I,C+1,g),V}return null}function d(I,p,g){for(var S=new t(null,null),C=S,T=I,V=p;T!==null&&V!==null;)g(T.key,V.key)<0?(C.next=T,T=T.next):(C.next=V,V=V.next),C=C.next;return T!==null?C.next=T:V!==null&&(C.next=V),S.next}function m(I,p,g,S,C){if(!(g>=S)){for(var T=I[g+S>>1],V=g-1,k=S+1;;){do V++;while(C(I[V],T)<0);do k--;while(C(I[k],T)>0);if(V>=k)break;var $=I[V];I[V]=I[k],I[k]=$,$=p[V],p[V]=p[k],p[k]=$}m(I,p,g,k,C),m(I,p,k+1,S,C)}}let x=(I,p)=>I.ll.x<=p.x&&p.x<=I.ur.x&&I.ll.y<=p.y&&p.y<=I.ur.y,v=(I,p)=>{if(p.ur.x<I.ll.x||I.ur.x<p.ll.x||p.ur.y<I.ll.y||I.ur.y<p.ll.y)return null;let g=I.ll.x<p.ll.x?p.ll.x:I.ll.x,S=I.ur.x<p.ur.x?I.ur.x:p.ur.x,C=I.ll.y<p.ll.y?p.ll.y:I.ll.y,T=I.ur.y<p.ur.y?I.ur.y:p.ur.y;return{ll:{x:g,y:C},ur:{x:S,y:T}}},y=Number.EPSILON;y===void 0&&(y=Math.pow(2,-52));let _=y*y,b=(I,p)=>{if(-y<I&&I<y&&-y<p&&p<y)return 0;let g=I-p;return g*g<_*I*p?0:I<p?-1:1};class M{constructor(){this.reset()}reset(){this.xRounder=new w,this.yRounder=new w}round(p,g){return{x:this.xRounder.round(p),y:this.yRounder.round(g)}}}class w{constructor(){this.tree=new c,this.round(0)}round(p){let g=this.tree.add(p),S=this.tree.prev(g);if(S!==null&&b(g.key,S.key)===0)return this.tree.remove(p),S.key;let C=this.tree.next(g);return C!==null&&b(g.key,C.key)===0?(this.tree.remove(p),C.key):p}}let A=new M,R=11102230246251565e-32,E=134217729,L=(3+8*R)*R;function D(I,p,g,S,C){let T,V,k,$,Z=p[0],lt=S[0],z=0,it=0;lt>Z==lt>-Z?(T=Z,Z=p[++z]):(T=lt,lt=S[++it]);let dt=0;if(z<I&&it<g)for(lt>Z==lt>-Z?(V=Z+T,k=T-(V-Z),Z=p[++z]):(V=lt+T,k=T-(V-lt),lt=S[++it]),T=V,k!==0&&(C[dt++]=k);z<I&&it<g;)lt>Z==lt>-Z?(V=T+Z,$=V-T,k=T-(V-$)+(Z-$),Z=p[++z]):(V=T+lt,$=V-T,k=T-(V-$)+(lt-$),lt=S[++it]),T=V,k!==0&&(C[dt++]=k);for(;z<I;)V=T+Z,$=V-T,k=T-(V-$)+(Z-$),Z=p[++z],T=V,k!==0&&(C[dt++]=k);for(;it<g;)V=T+lt,$=V-T,k=T-(V-$)+(lt-$),lt=S[++it],T=V,k!==0&&(C[dt++]=k);return(T!==0||dt===0)&&(C[dt++]=T),dt}function P(I,p){let g=p[0];for(let S=1;S<I;S++)g+=p[S];return g}function G(I){return new Float64Array(I)}let N=(3+16*R)*R,H=(2+12*R)*R,nt=(9+64*R)*R*R,B=G(4),X=G(8),Y=G(12),q=G(16),F=G(4);function j(I,p,g,S,C,T,V){let k,$,Z,lt,z,it,dt,At,wt,Dt,Rt,Ft,Jt,Gt,Wt,Kt,he,re,xe=I-C,ve=g-C,_e=p-T,be=S-T;Gt=xe*be,it=E*xe,dt=it-(it-xe),At=xe-dt,it=E*be,wt=it-(it-be),Dt=be-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=_e*ve,it=E*_e,dt=it-(it-_e),At=_e-dt,it=E*ve,wt=it-(it-ve),Dt=ve-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,B[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,B[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,B[2]=Ft-(re-z)+(Rt-z),B[3]=re;let Re=P(4,B),Rn=H*V;if(Re>=Rn||-Re>=Rn||(z=I-xe,k=I-(xe+z)+(z-C),z=g-ve,Z=g-(ve+z)+(z-C),z=p-_e,$=p-(_e+z)+(z-T),z=S-be,lt=S-(be+z)+(z-T),k===0&&$===0&&Z===0&&lt===0)||(Rn=nt*V+L*Math.abs(Re),Re+=xe*lt+be*k-(_e*Z+ve*$),Re>=Rn||-Re>=Rn))return Re;Gt=k*be,it=E*k,dt=it-(it-k),At=k-dt,it=E*be,wt=it-(it-be),Dt=be-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=$*ve,it=E*$,dt=it-(it-$),At=$-dt,it=E*ve,wt=it-(it-ve),Dt=ve-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,F[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,F[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,F[2]=Ft-(re-z)+(Rt-z),F[3]=re;let Ma=D(4,B,4,F,X);Gt=xe*lt,it=E*xe,dt=it-(it-xe),At=xe-dt,it=E*lt,wt=it-(it-lt),Dt=lt-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=_e*Z,it=E*_e,dt=it-(it-_e),At=_e-dt,it=E*Z,wt=it-(it-Z),Dt=Z-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,F[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,F[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,F[2]=Ft-(re-z)+(Rt-z),F[3]=re;let Sa=D(Ma,X,4,F,Y);Gt=k*lt,it=E*k,dt=it-(it-k),At=k-dt,it=E*lt,wt=it-(it-lt),Dt=lt-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=$*Z,it=E*$,dt=it-(it-$),At=$-dt,it=E*Z,wt=it-(it-Z),Dt=Z-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,F[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,F[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,F[2]=Ft-(re-z)+(Rt-z),F[3]=re;let wa=D(Sa,Y,4,F,q);return q[wa-1]}function K(I,p,g,S,C,T){let V=(p-T)*(g-C),k=(I-C)*(S-T),$=V-k,Z=Math.abs(V+k);return Math.abs($)>=N*Z?$:-j(I,p,g,S,C,T,Z)}let st=(I,p)=>I.x*p.y-I.y*p.x,tt=(I,p)=>I.x*p.x+I.y*p.y,ht=(I,p,g)=>{let S=K(I.x,I.y,p.x,p.y,g.x,g.y);return S>0?-1:S<0?1:0},U=I=>Math.sqrt(tt(I,I)),J=(I,p,g)=>{let S={x:p.x-I.x,y:p.y-I.y},C={x:g.x-I.x,y:g.y-I.y};return st(C,S)/U(C)/U(S)},pt=(I,p,g)=>{let S={x:p.x-I.x,y:p.y-I.y},C={x:g.x-I.x,y:g.y-I.y};return tt(C,S)/U(C)/U(S)},ft=(I,p,g)=>p.y===0?null:{x:I.x+p.x/p.y*(g-I.y),y:g},ot=(I,p,g)=>p.x===0?null:{x:g,y:I.y+p.y/p.x*(g-I.x)},W=(I,p,g,S)=>{if(p.x===0)return ot(g,S,I.x);if(S.x===0)return ot(I,p,g.x);if(p.y===0)return ft(g,S,I.y);if(S.y===0)return ft(I,p,g.y);let C=st(p,S);if(C==0)return null;let T={x:g.x-I.x,y:g.y-I.y},V=st(T,p)/C,k=st(T,S)/C,$=I.x+k*p.x,Z=g.x+V*S.x,lt=I.y+k*p.y,z=g.y+V*S.y,it=($+Z)/2,dt=(lt+z)/2;return{x:it,y:dt}};class rt{static compare(p,g){let S=rt.comparePoints(p.point,g.point);return S!==0?S:(p.point!==g.point&&p.link(g),p.isLeft!==g.isLeft?p.isLeft?1:-1:ct.compare(p.segment,g.segment))}static comparePoints(p,g){return p.x<g.x?-1:p.x>g.x?1:p.y<g.y?-1:p.y>g.y?1:0}constructor(p,g){p.events===void 0?p.events=[this]:p.events.push(this),this.point=p,this.isLeft=g}link(p){if(p.point===this.point)throw new Error("Tried to link already linked events");let g=p.point.events;for(let S=0,C=g.length;S<C;S++){let T=g[S];this.point.events.push(T),T.point=this.point}this.checkForConsuming()}checkForConsuming(){let p=this.point.events.length;for(let g=0;g<p;g++){let S=this.point.events[g];if(S.segment.consumedBy===void 0)for(let C=g+1;C<p;C++){let T=this.point.events[C];T.consumedBy===void 0&&S.otherSE.point.events===T.otherSE.point.events&&S.segment.consume(T.segment)}}}getAvailableLinkedEvents(){let p=[];for(let g=0,S=this.point.events.length;g<S;g++){let C=this.point.events[g];C!==this&&!C.segment.ringOut&&C.segment.isInResult()&&p.push(C)}return p}getLeftmostComparator(p){let g=new Map,S=C=>{let T=C.otherSE;g.set(C,{sine:J(this.point,p.point,T.point),cosine:pt(this.point,p.point,T.point)})};return(C,T)=>{g.has(C)||S(C),g.has(T)||S(T);let{sine:V,cosine:k}=g.get(C),{sine:$,cosine:Z}=g.get(T);return V>=0&&$>=0?k<Z?1:k>Z?-1:0:V<0&&$<0?k<Z?-1:k>Z?1:0:$<V?-1:$>V?1:0}}}let ut=0;class ct{static compare(p,g){let S=p.leftSE.point.x,C=g.leftSE.point.x,T=p.rightSE.point.x,V=g.rightSE.point.x;if(V<S)return 1;if(T<C)return-1;let k=p.leftSE.point.y,$=g.leftSE.point.y,Z=p.rightSE.point.y,lt=g.rightSE.point.y;if(S<C){if($<k&&$<Z)return 1;if($>k&&$>Z)return-1;let z=p.comparePoint(g.leftSE.point);if(z<0)return 1;if(z>0)return-1;let it=g.comparePoint(p.rightSE.point);return it!==0?it:-1}if(S>C){if(k<$&&k<lt)return-1;if(k>$&&k>lt)return 1;let z=g.comparePoint(p.leftSE.point);if(z!==0)return z;let it=p.comparePoint(g.rightSE.point);return it<0?1:it>0?-1:1}if(k<$)return-1;if(k>$)return 1;if(T<V){let z=g.comparePoint(p.rightSE.point);if(z!==0)return z}if(T>V){let z=p.comparePoint(g.rightSE.point);if(z<0)return 1;if(z>0)return-1}if(T!==V){let z=Z-k,it=T-S,dt=lt-$,At=V-C;if(z>it&&dt<At)return 1;if(z<it&&dt>At)return-1}return T>V?1:T<V||Z<lt?-1:Z>lt?1:p.id<g.id?-1:p.id>g.id?1:0}constructor(p,g,S,C){this.id=++ut,this.leftSE=p,p.segment=this,p.otherSE=g,this.rightSE=g,g.segment=this,g.otherSE=p,this.rings=S,this.windings=C}static fromRing(p,g,S){let C,T,V,k=rt.comparePoints(p,g);if(k<0)C=p,T=g,V=1;else if(k>0)C=g,T=p,V=-1;else throw new Error(`Tried to create degenerate segment at [${p.x}, ${p.y}]`);let $=new rt(C,!0),Z=new rt(T,!1);return new ct($,Z,[S],[V])}replaceRightSE(p){this.rightSE=p,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let p=this.leftSE.point.y,g=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:p<g?p:g},ur:{x:this.rightSE.point.x,y:p>g?p:g}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(p){return p.x===this.leftSE.point.x&&p.y===this.leftSE.point.y||p.x===this.rightSE.point.x&&p.y===this.rightSE.point.y}comparePoint(p){if(this.isAnEndpoint(p))return 0;let g=this.leftSE.point,S=this.rightSE.point,C=this.vector();if(g.x===S.x)return p.x===g.x?0:p.x<g.x?1:-1;let T=(p.y-g.y)/C.y,V=g.x+T*C.x;if(p.x===V)return 0;let k=(p.x-g.x)/C.x,$=g.y+k*C.y;return p.y===$?0:p.y<$?-1:1}getIntersection(p){let g=this.bbox(),S=p.bbox(),C=v(g,S);if(C===null)return null;let T=this.leftSE.point,V=this.rightSE.point,k=p.leftSE.point,$=p.rightSE.point,Z=x(g,k)&&this.comparePoint(k)===0,lt=x(S,T)&&p.comparePoint(T)===0,z=x(g,$)&&this.comparePoint($)===0,it=x(S,V)&&p.comparePoint(V)===0;if(lt&&Z)return it&&!z?V:!it&&z?$:null;if(lt)return z&&T.x===$.x&&T.y===$.y?null:T;if(Z)return it&&V.x===k.x&&V.y===k.y?null:k;if(it&&z)return null;if(it)return V;if(z)return $;let dt=W(T,this.vector(),k,p.vector());return dt===null||!x(C,dt)?null:A.round(dt.x,dt.y)}split(p){let g=[],S=p.events!==void 0,C=new rt(p,!0),T=new rt(p,!1),V=this.rightSE;this.replaceRightSE(T),g.push(T),g.push(C);let k=new ct(C,V,this.rings.slice(),this.windings.slice());return rt.comparePoints(k.leftSE.point,k.rightSE.point)>0&&k.swapEvents(),rt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),S&&(C.checkForConsuming(),T.checkForConsuming()),g}swapEvents(){let p=this.rightSE;this.rightSE=this.leftSE,this.leftSE=p,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let g=0,S=this.windings.length;g<S;g++)this.windings[g]*=-1}consume(p){let g=this,S=p;for(;g.consumedBy;)g=g.consumedBy;for(;S.consumedBy;)S=S.consumedBy;let C=ct.compare(g,S);if(C!==0){if(C>0){let T=g;g=S,S=T}if(g.prev===S){let T=g;g=S,S=T}for(let T=0,V=S.rings.length;T<V;T++){let k=S.rings[T],$=S.windings[T],Z=g.rings.indexOf(k);Z===-1?(g.rings.push(k),g.windings.push($)):g.windings[Z]+=$}S.rings=null,S.windings=null,S.consumedBy=g,S.leftSE.consumedBy=g.leftSE,S.rightSE.consumedBy=g.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let p=this.prev.consumedBy||this.prev;this._beforeState=p.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let p=this.beforeState();this._afterState={rings:p.rings.slice(0),windings:p.windings.slice(0),multiPolys:[]};let g=this._afterState.rings,S=this._afterState.windings,C=this._afterState.multiPolys;for(let k=0,$=this.rings.length;k<$;k++){let Z=this.rings[k],lt=this.windings[k],z=g.indexOf(Z);z===-1?(g.push(Z),S.push(lt)):S[z]+=lt}let T=[],V=[];for(let k=0,$=g.length;k<$;k++){if(S[k]===0)continue;let Z=g[k],lt=Z.poly;if(V.indexOf(lt)===-1)if(Z.isExterior)T.push(lt);else{V.indexOf(lt)===-1&&V.push(lt);let z=T.indexOf(Z.poly);z!==-1&&T.splice(z,1)}}for(let k=0,$=T.length;k<$;k++){let Z=T[k].multiPoly;C.indexOf(Z)===-1&&C.push(Z)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let p=this.beforeState().multiPolys,g=this.afterState().multiPolys;switch(Et.type){case"union":{let S=p.length===0,C=g.length===0;this._isInResult=S!==C;break}case"intersection":{let S,C;p.length<g.length?(S=p.length,C=g.length):(S=g.length,C=p.length),this._isInResult=C===Et.numMultiPolys&&S<C;break}case"xor":{let S=Math.abs(p.length-g.length);this._isInResult=S%2===1;break}case"difference":{let S=C=>C.length===1&&C[0].isSubject;this._isInResult=S(p)!==S(g);break}default:throw new Error(`Unrecognized operation type found ${Et.type}`)}return this._isInResult}}class at{constructor(p,g,S){if(!Array.isArray(p)||p.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=g,this.isExterior=S,this.segments=[],typeof p[0][0]!="number"||typeof p[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let C=A.round(p[0][0],p[0][1]);this.bbox={ll:{x:C.x,y:C.y},ur:{x:C.x,y:C.y}};let T=C;for(let V=1,k=p.length;V<k;V++){if(typeof p[V][0]!="number"||typeof p[V][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let $=A.round(p[V][0],p[V][1]);$.x===T.x&&$.y===T.y||(this.segments.push(ct.fromRing(T,$,this)),$.x<this.bbox.ll.x&&(this.bbox.ll.x=$.x),$.y<this.bbox.ll.y&&(this.bbox.ll.y=$.y),$.x>this.bbox.ur.x&&(this.bbox.ur.x=$.x),$.y>this.bbox.ur.y&&(this.bbox.ur.y=$.y),T=$)}(C.x!==T.x||C.y!==T.y)&&this.segments.push(ct.fromRing(T,C,this))}getSweepEvents(){let p=[];for(let g=0,S=this.segments.length;g<S;g++){let C=this.segments[g];p.push(C.leftSE),p.push(C.rightSE)}return p}}class Q{constructor(p,g){if(!Array.isArray(p))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new at(p[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let S=1,C=p.length;S<C;S++){let T=new at(p[S],this,!1);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.interiorRings.push(T)}this.multiPoly=g}getSweepEvents(){let p=this.exteriorRing.getSweepEvents();for(let g=0,S=this.interiorRings.length;g<S;g++){let C=this.interiorRings[g].getSweepEvents();for(let T=0,V=C.length;T<V;T++)p.push(C[T])}return p}}class vt{constructor(p,g){if(!Array.isArray(p))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof p[0][0][0]=="number"&&(p=[p])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let S=0,C=p.length;S<C;S++){let T=new Q(p[S],this);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.polys.push(T)}this.isSubject=g}getSweepEvents(){let p=[];for(let g=0,S=this.polys.length;g<S;g++){let C=this.polys[g].getSweepEvents();for(let T=0,V=C.length;T<V;T++)p.push(C[T])}return p}}class gt{static factory(p){let g=[];for(let S=0,C=p.length;S<C;S++){let T=p[S];if(!T.isInResult()||T.ringOut)continue;let V=null,k=T.leftSE,$=T.rightSE,Z=[k],lt=k.point,z=[];for(;V=k,k=$,Z.push(k),k.point!==lt;)for(;;){let it=k.getAvailableLinkedEvents();if(it.length===0){let wt=Z[0].point,Dt=Z[Z.length-1].point;throw new Error(`Unable to complete output ring starting at [${wt.x}, ${wt.y}]. Last matching segment found ends at [${Dt.x}, ${Dt.y}].`)}if(it.length===1){$=it[0].otherSE;break}let dt=null;for(let wt=0,Dt=z.length;wt<Dt;wt++)if(z[wt].point===k.point){dt=wt;break}if(dt!==null){let wt=z.splice(dt)[0],Dt=Z.splice(wt.index);Dt.unshift(Dt[0].otherSE),g.push(new gt(Dt.reverse()));continue}z.push({index:Z.length,point:k.point});let At=k.getLeftmostComparator(V);$=it.sort(At)[0].otherSE;break}g.push(new gt(Z))}return g}constructor(p){this.events=p;for(let g=0,S=p.length;g<S;g++)p[g].segment.ringOut=this;this.poly=null}getGeom(){let p=this.events[0].point,g=[p];for(let Z=1,lt=this.events.length-1;Z<lt;Z++){let z=this.events[Z].point,it=this.events[Z+1].point;ht(z,p,it)!==0&&(g.push(z),p=z)}if(g.length===1)return null;let S=g[0],C=g[1];ht(S,p,C)===0&&g.shift(),g.push(g[0]);let T=this.isExteriorRing()?1:-1,V=this.isExteriorRing()?0:g.length-1,k=this.isExteriorRing()?g.length:-1,$=[];for(let Z=V;Z!=k;Z+=T)$.push([g[Z].x,g[Z].y]);return $}isExteriorRing(){if(this._isExteriorRing===void 0){let p=this.enclosingRing();this._isExteriorRing=p?!p.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let p=this.events[0];for(let C=1,T=this.events.length;C<T;C++){let V=this.events[C];rt.compare(p,V)>0&&(p=V)}let g=p.segment.prevInResult(),S=g?g.prevInResult():null;for(;;){if(!g)return null;if(!S)return g.ringOut;if(S.ringOut!==g.ringOut)return S.ringOut.enclosingRing()!==g.ringOut?g.ringOut:g.ringOut.enclosingRing();g=S.prevInResult(),S=g?g.prevInResult():null}}}class yt{constructor(p){this.exteriorRing=p,p.poly=this,this.interiorRings=[]}addInterior(p){this.interiorRings.push(p),p.poly=this}getGeom(){let p=[this.exteriorRing.getGeom()];if(p[0]===null)return null;for(let g=0,S=this.interiorRings.length;g<S;g++){let C=this.interiorRings[g].getGeom();C!==null&&p.push(C)}return p}}class _t{constructor(p){this.rings=p,this.polys=this._composePolys(p)}getGeom(){let p=[];for(let g=0,S=this.polys.length;g<S;g++){let C=this.polys[g].getGeom();C!==null&&p.push(C)}return p}_composePolys(p){let g=[];for(let S=0,C=p.length;S<C;S++){let T=p[S];if(!T.poly)if(T.isExteriorRing())g.push(new yt(T));else{let V=T.enclosingRing();V.poly||g.push(new yt(V)),V.poly.addInterior(T)}}return g}}class xt{constructor(p){let g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ct.compare;this.queue=p,this.tree=new c(g),this.segments=[]}process(p){let g=p.segment,S=[];if(p.consumedBy)return p.isLeft?this.queue.remove(p.otherSE):this.tree.remove(g),S;let C=p.isLeft?this.tree.add(g):this.tree.find(g);if(!C)throw new Error(`Unable to find segment #${g.id} [${g.leftSE.point.x}, ${g.leftSE.point.y}] -> [${g.rightSE.point.x}, ${g.rightSE.point.y}] in SweepLine tree.`);let T=C,V=C,k,$;for(;k===void 0;)T=this.tree.prev(T),T===null?k=null:T.key.consumedBy===void 0&&(k=T.key);for(;$===void 0;)V=this.tree.next(V),V===null?$=null:V.key.consumedBy===void 0&&($=V.key);if(p.isLeft){let Z=null;if(k){let z=k.getIntersection(g);if(z!==null&&(g.isAnEndpoint(z)||(Z=z),!k.isAnEndpoint(z))){let it=this._splitSafely(k,z);for(let dt=0,At=it.length;dt<At;dt++)S.push(it[dt])}}let lt=null;if($){let z=$.getIntersection(g);if(z!==null&&(g.isAnEndpoint(z)||(lt=z),!$.isAnEndpoint(z))){let it=this._splitSafely($,z);for(let dt=0,At=it.length;dt<At;dt++)S.push(it[dt])}}if(Z!==null||lt!==null){let z=null;Z===null?z=lt:lt===null?z=Z:z=rt.comparePoints(Z,lt)<=0?Z:lt,this.queue.remove(g.rightSE),S.push(g.rightSE);let it=g.split(z);for(let dt=0,At=it.length;dt<At;dt++)S.push(it[dt])}S.length>0?(this.tree.remove(g),S.push(p)):(this.segments.push(g),g.prev=k)}else{if(k&&$){let Z=k.getIntersection($);if(Z!==null){if(!k.isAnEndpoint(Z)){let lt=this._splitSafely(k,Z);for(let z=0,it=lt.length;z<it;z++)S.push(lt[z])}if(!$.isAnEndpoint(Z)){let lt=this._splitSafely($,Z);for(let z=0,it=lt.length;z<it;z++)S.push(lt[z])}}}this.tree.remove(g)}return S}_splitSafely(p,g){this.tree.remove(p);let S=p.rightSE;this.queue.remove(S);let C=p.split(g);return C.push(S),p.consumedBy===void 0&&this.tree.add(p),C}}let mt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Mt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Ct{run(p,g,S){Et.type=p,A.reset();let C=[new vt(g,!0)];for(let z=0,it=S.length;z<it;z++)C.push(new vt(S[z],!1));if(Et.numMultiPolys=C.length,Et.type==="difference"){let z=C[0],it=1;for(;it<C.length;)v(C[it].bbox,z.bbox)!==null?it++:C.splice(it,1)}if(Et.type==="intersection")for(let z=0,it=C.length;z<it;z++){let dt=C[z];for(let At=z+1,wt=C.length;At<wt;At++)if(v(dt.bbox,C[At].bbox)===null)return[]}let T=new c(rt.compare);for(let z=0,it=C.length;z<it;z++){let dt=C[z].getSweepEvents();for(let At=0,wt=dt.length;At<wt;At++)if(T.insert(dt[At]),T.size>mt)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let V=new xt(T),k=T.size,$=T.pop();for(;$;){let z=$.key;if(T.size===k){let dt=z.segment;throw new Error(`Unable to pop() ${z.isLeft?"left":"right"} SweepEvent [${z.point.x}, ${z.point.y}] from segment #${dt.id} [${dt.leftSE.point.x}, ${dt.leftSE.point.y}] -> [${dt.rightSE.point.x}, ${dt.rightSE.point.y}] from queue.`)}if(T.size>mt)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(V.segments.length>Mt)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let it=V.process(z);for(let dt=0,At=it.length;dt<At;dt++){let wt=it[dt];wt.consumedBy===void 0&&T.insert(wt)}k=T.size,$=T.pop()}A.reset();let Z=gt.factory(V.segments);return new _t(Z).getGeom()}}let Et=new Ct;var Tt={union:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("union",I,g)},intersection:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("intersection",I,g)},xor:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("xor",I,g)},difference:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("difference",I,g)}};return Tt}))});var Zu=Ic((xc,vc)=>{(function(i,t){typeof xc=="object"&&typeof vc<"u"?vc.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(xc,(function(){"use strict";function i(I,p){var g={label:0,sent:function(){if(T[0]&1)throw T[1];return T[1]},trys:[],ops:[]},S,C,T,V;return V={next:k(0),throw:k(1),return:k(2)},typeof Symbol=="function"&&(V[Symbol.iterator]=function(){return this}),V;function k(Z){return function(lt){return $([Z,lt])}}function $(Z){if(S)throw new TypeError("Generator is already executing.");for(;g;)try{if(S=1,C&&(T=Z[0]&2?C.return:Z[0]?C.throw||((T=C.return)&&T.call(C),0):C.next)&&!(T=T.call(C,Z[1])).done)return T;switch(C=0,T&&(Z=[Z[0]&2,T.value]),Z[0]){case 0:case 1:T=Z;break;case 4:return g.label++,{value:Z[1],done:!1};case 5:g.label++,C=Z[1],Z=[0];continue;case 7:Z=g.ops.pop(),g.trys.pop();continue;default:if(T=g.trys,!(T=T.length>0&&T[T.length-1])&&(Z[0]===6||Z[0]===2)){g=0;continue}if(Z[0]===3&&(!T||Z[1]>T[0]&&Z[1]<T[3])){g.label=Z[1];break}if(Z[0]===6&&g.label<T[1]){g.label=T[1],T=Z;break}if(T&&g.label<T[2]){g.label=T[2],g.ops.push(Z);break}T[2]&&g.ops.pop(),g.trys.pop();continue}Z=p.call(I,g)}catch(lt){Z=[6,lt],C=0}finally{S=T=0}if(Z[0]&5)throw Z[1];return{value:Z[0]?Z[1]:void 0,done:!0}}}var t=(function(){function I(p,g){this.next=null,this.key=p,this.data=g,this.left=null,this.right=null}return I})();function e(I,p){return I>p?1:I<p?-1:0}function n(I,p,g){for(var S=new t(null,null),C=S,T=S;;){var V=g(I,p.key);if(V<0){if(p.left===null)break;if(g(I,p.left.key)<0){var k=p.left;if(p.left=k.right,k.right=p,p=k,p.left===null)break}T.left=p,T=p,p=p.left}else if(V>0){if(p.right===null)break;if(g(I,p.right.key)>0){var k=p.right;if(p.right=k.left,k.left=p,p=k,p.right===null)break}C.right=p,C=p,p=p.right}else break}return C.right=p.left,T.left=p.right,p.left=S.right,p.right=S.left,p}function r(I,p,g,S){var C=new t(I,p);if(g===null)return C.left=C.right=null,C;g=n(I,g,S);var T=S(I,g.key);return T<0?(C.left=g.left,C.right=g,g.left=null):T>=0&&(C.right=g.right,C.left=g,g.right=null),C}function s(I,p,g){var S=null,C=null;if(p){p=n(I,p,g);var T=g(p.key,I);T===0?(S=p.left,C=p.right):T<0?(C=p.right,p.right=null,S=p):(S=p.left,p.left=null,C=p)}return{left:S,right:C}}function o(I,p,g){return p===null?I:(I===null||(p=n(I.key,p,g),p.left=I),p)}function a(I,p,g,S,C){if(I){S(""+p+(g?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+C(I)+`
`);var T=p+(g?"    ":"\u2502   ");I.left&&a(I.left,T,!1,S,C),I.right&&a(I.right,T,!0,S,C)}}var c=(function(){function I(p){p===void 0&&(p=e),this._root=null,this._size=0,this._comparator=p}return I.prototype.insert=function(p,g){return this._size++,this._root=r(p,g,this._root,this._comparator)},I.prototype.add=function(p,g){var S=new t(p,g);this._root===null&&(S.left=S.right=null,this._size++,this._root=S);var C=this._comparator,T=n(p,this._root,C),V=C(p,T.key);return V===0?this._root=T:(V<0?(S.left=T.left,S.right=T,T.left=null):V>0&&(S.right=T.right,S.left=T,T.right=null),this._size++,this._root=S),this._root},I.prototype.remove=function(p){this._root=this._remove(p,this._root,this._comparator)},I.prototype._remove=function(p,g,S){var C;if(g===null)return null;g=n(p,g,S);var T=S(p,g.key);return T===0?(g.left===null?C=g.right:(C=n(p,g.left,S),C.right=g.right),this._size--,C):g},I.prototype.pop=function(){var p=this._root;if(p){for(;p.left;)p=p.left;return this._root=n(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null},I.prototype.findStatic=function(p){for(var g=this._root,S=this._comparator;g;){var C=S(p,g.key);if(C===0)return g;C<0?g=g.left:g=g.right}return null},I.prototype.find=function(p){return this._root&&(this._root=n(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root},I.prototype.contains=function(p){for(var g=this._root,S=this._comparator;g;){var C=S(p,g.key);if(C===0)return!0;C<0?g=g.left:g=g.right}return!1},I.prototype.forEach=function(p,g){for(var S=this._root,C=[],T=!1;!T;)S!==null?(C.push(S),S=S.left):C.length!==0?(S=C.pop(),p.call(g,S),S=S.right):T=!0;return this},I.prototype.range=function(p,g,S,C){for(var T=[],V=this._comparator,k=this._root,$;T.length!==0||k;)if(k)T.push(k),k=k.left;else{if(k=T.pop(),$=V(k.key,g),$>0)break;if(V(k.key,p)>=0&&S.call(C,k))return this;k=k.right}return this},I.prototype.keys=function(){var p=[];return this.forEach(function(g){var S=g.key;return p.push(S)}),p},I.prototype.values=function(){var p=[];return this.forEach(function(g){var S=g.data;return p.push(S)}),p},I.prototype.min=function(){return this._root?this.minNode(this._root).key:null},I.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},I.prototype.minNode=function(p){if(p===void 0&&(p=this._root),p)for(;p.left;)p=p.left;return p},I.prototype.maxNode=function(p){if(p===void 0&&(p=this._root),p)for(;p.right;)p=p.right;return p},I.prototype.at=function(p){for(var g=this._root,S=!1,C=0,T=[];!S;)if(g)T.push(g),g=g.left;else if(T.length>0){if(g=T.pop(),C===p)return g;C++,g=g.right}else S=!0;return null},I.prototype.next=function(p){var g=this._root,S=null;if(p.right){for(S=p.right;S.left;)S=S.left;return S}for(var C=this._comparator;g;){var T=C(p.key,g.key);if(T===0)break;T<0?(S=g,g=g.left):g=g.right}return S},I.prototype.prev=function(p){var g=this._root,S=null;if(p.left!==null){for(S=p.left;S.right;)S=S.right;return S}for(var C=this._comparator;g;){var T=C(p.key,g.key);if(T===0)break;T<0?g=g.left:(S=g,g=g.right)}return S},I.prototype.clear=function(){return this._root=null,this._size=0,this},I.prototype.toList=function(){return u(this._root)},I.prototype.load=function(p,g,S){g===void 0&&(g=[]),S===void 0&&(S=!1);var C=p.length,T=this._comparator;if(S&&m(p,g,0,C-1,T),this._root===null)this._root=l(p,g,0,C),this._size=C;else{var V=d(this.toList(),h(p,g),T);C=this._size+C,this._root=f({head:V},0,C)}return this},I.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(I.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(I.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),I.prototype.toString=function(p){p===void 0&&(p=function(S){return String(S.key)});var g=[];return a(this._root,"",!0,function(S){return g.push(S)},p),g.join("")},I.prototype.update=function(p,g,S){var C=this._comparator,T=s(p,this._root,C),V=T.left,k=T.right;C(p,g)<0?k=r(g,S,k,C):V=r(g,S,V,C),this._root=o(V,k,C)},I.prototype.split=function(p){return s(p,this._root,this._comparator)},I.prototype[Symbol.iterator]=function(){var p,g,S;return i(this,function(C){switch(C.label){case 0:p=this._root,g=[],S=!1,C.label=1;case 1:return S?[3,6]:p===null?[3,2]:(g.push(p),p=p.left,[3,5]);case 2:return g.length===0?[3,4]:(p=g.pop(),[4,p]);case 3:return C.sent(),p=p.right,[3,5];case 4:S=!0,C.label=5;case 5:return[3,1];case 6:return[2]}})},I})();function l(I,p,g,S){var C=S-g;if(C>0){var T=g+Math.floor(C/2),V=I[T],k=p[T],$=new t(V,k);return $.left=l(I,p,g,T),$.right=l(I,p,T+1,S),$}return null}function h(I,p){for(var g=new t(null,null),S=g,C=0;C<I.length;C++)S=S.next=new t(I[C],p[C]);return S.next=null,g.next}function u(I){for(var p=I,g=[],S=!1,C=new t(null,null),T=C;!S;)p?(g.push(p),p=p.left):g.length>0?(p=T=T.next=g.pop(),p=p.right):S=!0;return T.next=null,C.next}function f(I,p,g){var S=g-p;if(S>0){var C=p+Math.floor(S/2),T=f(I,p,C),V=I.head;return V.left=T,I.head=I.head.next,V.right=f(I,C+1,g),V}return null}function d(I,p,g){for(var S=new t(null,null),C=S,T=I,V=p;T!==null&&V!==null;)g(T.key,V.key)<0?(C.next=T,T=T.next):(C.next=V,V=V.next),C=C.next;return T!==null?C.next=T:V!==null&&(C.next=V),S.next}function m(I,p,g,S,C){if(!(g>=S)){for(var T=I[g+S>>1],V=g-1,k=S+1;;){do V++;while(C(I[V],T)<0);do k--;while(C(I[k],T)>0);if(V>=k)break;var $=I[V];I[V]=I[k],I[k]=$,$=p[V],p[V]=p[k],p[k]=$}m(I,p,g,k,C),m(I,p,k+1,S,C)}}let x=(I,p)=>I.ll.x<=p.x&&p.x<=I.ur.x&&I.ll.y<=p.y&&p.y<=I.ur.y,v=(I,p)=>{if(p.ur.x<I.ll.x||I.ur.x<p.ll.x||p.ur.y<I.ll.y||I.ur.y<p.ll.y)return null;let g=I.ll.x<p.ll.x?p.ll.x:I.ll.x,S=I.ur.x<p.ur.x?I.ur.x:p.ur.x,C=I.ll.y<p.ll.y?p.ll.y:I.ll.y,T=I.ur.y<p.ur.y?I.ur.y:p.ur.y;return{ll:{x:g,y:C},ur:{x:S,y:T}}},y=Number.EPSILON;y===void 0&&(y=Math.pow(2,-52));let _=y*y,b=(I,p)=>{if(-y<I&&I<y&&-y<p&&p<y)return 0;let g=I-p;return g*g<_*I*p?0:I<p?-1:1};class M{constructor(){this.reset()}reset(){this.xRounder=new w,this.yRounder=new w}round(p,g){return{x:this.xRounder.round(p),y:this.yRounder.round(g)}}}class w{constructor(){this.tree=new c,this.round(0)}round(p){let g=this.tree.add(p),S=this.tree.prev(g);if(S!==null&&b(g.key,S.key)===0)return this.tree.remove(p),S.key;let C=this.tree.next(g);return C!==null&&b(g.key,C.key)===0?(this.tree.remove(p),C.key):p}}let A=new M,R=11102230246251565e-32,E=134217729,L=(3+8*R)*R;function D(I,p,g,S,C){let T,V,k,$,Z=p[0],lt=S[0],z=0,it=0;lt>Z==lt>-Z?(T=Z,Z=p[++z]):(T=lt,lt=S[++it]);let dt=0;if(z<I&&it<g)for(lt>Z==lt>-Z?(V=Z+T,k=T-(V-Z),Z=p[++z]):(V=lt+T,k=T-(V-lt),lt=S[++it]),T=V,k!==0&&(C[dt++]=k);z<I&&it<g;)lt>Z==lt>-Z?(V=T+Z,$=V-T,k=T-(V-$)+(Z-$),Z=p[++z]):(V=T+lt,$=V-T,k=T-(V-$)+(lt-$),lt=S[++it]),T=V,k!==0&&(C[dt++]=k);for(;z<I;)V=T+Z,$=V-T,k=T-(V-$)+(Z-$),Z=p[++z],T=V,k!==0&&(C[dt++]=k);for(;it<g;)V=T+lt,$=V-T,k=T-(V-$)+(lt-$),lt=S[++it],T=V,k!==0&&(C[dt++]=k);return(T!==0||dt===0)&&(C[dt++]=T),dt}function P(I,p){let g=p[0];for(let S=1;S<I;S++)g+=p[S];return g}function G(I){return new Float64Array(I)}let N=(3+16*R)*R,H=(2+12*R)*R,nt=(9+64*R)*R*R,B=G(4),X=G(8),Y=G(12),q=G(16),F=G(4);function j(I,p,g,S,C,T,V){let k,$,Z,lt,z,it,dt,At,wt,Dt,Rt,Ft,Jt,Gt,Wt,Kt,he,re,xe=I-C,ve=g-C,_e=p-T,be=S-T;Gt=xe*be,it=E*xe,dt=it-(it-xe),At=xe-dt,it=E*be,wt=it-(it-be),Dt=be-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=_e*ve,it=E*_e,dt=it-(it-_e),At=_e-dt,it=E*ve,wt=it-(it-ve),Dt=ve-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,B[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,B[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,B[2]=Ft-(re-z)+(Rt-z),B[3]=re;let Re=P(4,B),Rn=H*V;if(Re>=Rn||-Re>=Rn||(z=I-xe,k=I-(xe+z)+(z-C),z=g-ve,Z=g-(ve+z)+(z-C),z=p-_e,$=p-(_e+z)+(z-T),z=S-be,lt=S-(be+z)+(z-T),k===0&&$===0&&Z===0&&lt===0)||(Rn=nt*V+L*Math.abs(Re),Re+=xe*lt+be*k-(_e*Z+ve*$),Re>=Rn||-Re>=Rn))return Re;Gt=k*be,it=E*k,dt=it-(it-k),At=k-dt,it=E*be,wt=it-(it-be),Dt=be-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=$*ve,it=E*$,dt=it-(it-$),At=$-dt,it=E*ve,wt=it-(it-ve),Dt=ve-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,F[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,F[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,F[2]=Ft-(re-z)+(Rt-z),F[3]=re;let Ma=D(4,B,4,F,X);Gt=xe*lt,it=E*xe,dt=it-(it-xe),At=xe-dt,it=E*lt,wt=it-(it-lt),Dt=lt-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=_e*Z,it=E*_e,dt=it-(it-_e),At=_e-dt,it=E*Z,wt=it-(it-Z),Dt=Z-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,F[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,F[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,F[2]=Ft-(re-z)+(Rt-z),F[3]=re;let Sa=D(Ma,X,4,F,Y);Gt=k*lt,it=E*k,dt=it-(it-k),At=k-dt,it=E*lt,wt=it-(it-lt),Dt=lt-wt,Wt=At*Dt-(Gt-dt*wt-At*wt-dt*Dt),Kt=$*Z,it=E*$,dt=it-(it-$),At=$-dt,it=E*Z,wt=it-(it-Z),Dt=Z-wt,he=At*Dt-(Kt-dt*wt-At*wt-dt*Dt),Rt=Wt-he,z=Wt-Rt,F[0]=Wt-(Rt+z)+(z-he),Ft=Gt+Rt,z=Ft-Gt,Jt=Gt-(Ft-z)+(Rt-z),Rt=Jt-Kt,z=Jt-Rt,F[1]=Jt-(Rt+z)+(z-Kt),re=Ft+Rt,z=re-Ft,F[2]=Ft-(re-z)+(Rt-z),F[3]=re;let wa=D(Sa,Y,4,F,q);return q[wa-1]}function K(I,p,g,S,C,T){let V=(p-T)*(g-C),k=(I-C)*(S-T),$=V-k,Z=Math.abs(V+k);return Math.abs($)>=N*Z?$:-j(I,p,g,S,C,T,Z)}let st=(I,p)=>I.x*p.y-I.y*p.x,tt=(I,p)=>I.x*p.x+I.y*p.y,ht=(I,p,g)=>{let S=K(I.x,I.y,p.x,p.y,g.x,g.y);return S>0?-1:S<0?1:0},U=I=>Math.sqrt(tt(I,I)),J=(I,p,g)=>{let S={x:p.x-I.x,y:p.y-I.y},C={x:g.x-I.x,y:g.y-I.y};return st(C,S)/U(C)/U(S)},pt=(I,p,g)=>{let S={x:p.x-I.x,y:p.y-I.y},C={x:g.x-I.x,y:g.y-I.y};return tt(C,S)/U(C)/U(S)},ft=(I,p,g)=>p.y===0?null:{x:I.x+p.x/p.y*(g-I.y),y:g},ot=(I,p,g)=>p.x===0?null:{x:g,y:I.y+p.y/p.x*(g-I.x)},W=(I,p,g,S)=>{if(p.x===0)return ot(g,S,I.x);if(S.x===0)return ot(I,p,g.x);if(p.y===0)return ft(g,S,I.y);if(S.y===0)return ft(I,p,g.y);let C=st(p,S);if(C==0)return null;let T={x:g.x-I.x,y:g.y-I.y},V=st(T,p)/C,k=st(T,S)/C,$=I.x+k*p.x,Z=g.x+V*S.x,lt=I.y+k*p.y,z=g.y+V*S.y,it=($+Z)/2,dt=(lt+z)/2;return{x:it,y:dt}};class rt{static compare(p,g){let S=rt.comparePoints(p.point,g.point);return S!==0?S:(p.point!==g.point&&p.link(g),p.isLeft!==g.isLeft?p.isLeft?1:-1:ct.compare(p.segment,g.segment))}static comparePoints(p,g){return p.x<g.x?-1:p.x>g.x?1:p.y<g.y?-1:p.y>g.y?1:0}constructor(p,g){p.events===void 0?p.events=[this]:p.events.push(this),this.point=p,this.isLeft=g}link(p){if(p.point===this.point)throw new Error("Tried to link already linked events");let g=p.point.events;for(let S=0,C=g.length;S<C;S++){let T=g[S];this.point.events.push(T),T.point=this.point}this.checkForConsuming()}checkForConsuming(){let p=this.point.events.length;for(let g=0;g<p;g++){let S=this.point.events[g];if(S.segment.consumedBy===void 0)for(let C=g+1;C<p;C++){let T=this.point.events[C];T.consumedBy===void 0&&S.otherSE.point.events===T.otherSE.point.events&&S.segment.consume(T.segment)}}}getAvailableLinkedEvents(){let p=[];for(let g=0,S=this.point.events.length;g<S;g++){let C=this.point.events[g];C!==this&&!C.segment.ringOut&&C.segment.isInResult()&&p.push(C)}return p}getLeftmostComparator(p){let g=new Map,S=C=>{let T=C.otherSE;g.set(C,{sine:J(this.point,p.point,T.point),cosine:pt(this.point,p.point,T.point)})};return(C,T)=>{g.has(C)||S(C),g.has(T)||S(T);let{sine:V,cosine:k}=g.get(C),{sine:$,cosine:Z}=g.get(T);return V>=0&&$>=0?k<Z?1:k>Z?-1:0:V<0&&$<0?k<Z?-1:k>Z?1:0:$<V?-1:$>V?1:0}}}let ut=0;class ct{static compare(p,g){let S=p.leftSE.point.x,C=g.leftSE.point.x,T=p.rightSE.point.x,V=g.rightSE.point.x;if(V<S)return 1;if(T<C)return-1;let k=p.leftSE.point.y,$=g.leftSE.point.y,Z=p.rightSE.point.y,lt=g.rightSE.point.y;if(S<C){if($<k&&$<Z)return 1;if($>k&&$>Z)return-1;let z=p.comparePoint(g.leftSE.point);if(z<0)return 1;if(z>0)return-1;let it=g.comparePoint(p.rightSE.point);return it!==0?it:-1}if(S>C){if(k<$&&k<lt)return-1;if(k>$&&k>lt)return 1;let z=g.comparePoint(p.leftSE.point);if(z!==0)return z;let it=p.comparePoint(g.rightSE.point);return it<0?1:it>0?-1:1}if(k<$)return-1;if(k>$)return 1;if(T<V){let z=g.comparePoint(p.rightSE.point);if(z!==0)return z}if(T>V){let z=p.comparePoint(g.rightSE.point);if(z<0)return 1;if(z>0)return-1}if(T!==V){let z=Z-k,it=T-S,dt=lt-$,At=V-C;if(z>it&&dt<At)return 1;if(z<it&&dt>At)return-1}return T>V?1:T<V||Z<lt?-1:Z>lt?1:p.id<g.id?-1:p.id>g.id?1:0}constructor(p,g,S,C){this.id=++ut,this.leftSE=p,p.segment=this,p.otherSE=g,this.rightSE=g,g.segment=this,g.otherSE=p,this.rings=S,this.windings=C}static fromRing(p,g,S){let C,T,V,k=rt.comparePoints(p,g);if(k<0)C=p,T=g,V=1;else if(k>0)C=g,T=p,V=-1;else throw new Error(`Tried to create degenerate segment at [${p.x}, ${p.y}]`);let $=new rt(C,!0),Z=new rt(T,!1);return new ct($,Z,[S],[V])}replaceRightSE(p){this.rightSE=p,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let p=this.leftSE.point.y,g=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:p<g?p:g},ur:{x:this.rightSE.point.x,y:p>g?p:g}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(p){return p.x===this.leftSE.point.x&&p.y===this.leftSE.point.y||p.x===this.rightSE.point.x&&p.y===this.rightSE.point.y}comparePoint(p){if(this.isAnEndpoint(p))return 0;let g=this.leftSE.point,S=this.rightSE.point,C=this.vector();if(g.x===S.x)return p.x===g.x?0:p.x<g.x?1:-1;let T=(p.y-g.y)/C.y,V=g.x+T*C.x;if(p.x===V)return 0;let k=(p.x-g.x)/C.x,$=g.y+k*C.y;return p.y===$?0:p.y<$?-1:1}getIntersection(p){let g=this.bbox(),S=p.bbox(),C=v(g,S);if(C===null)return null;let T=this.leftSE.point,V=this.rightSE.point,k=p.leftSE.point,$=p.rightSE.point,Z=x(g,k)&&this.comparePoint(k)===0,lt=x(S,T)&&p.comparePoint(T)===0,z=x(g,$)&&this.comparePoint($)===0,it=x(S,V)&&p.comparePoint(V)===0;if(lt&&Z)return it&&!z?V:!it&&z?$:null;if(lt)return z&&T.x===$.x&&T.y===$.y?null:T;if(Z)return it&&V.x===k.x&&V.y===k.y?null:k;if(it&&z)return null;if(it)return V;if(z)return $;let dt=W(T,this.vector(),k,p.vector());return dt===null||!x(C,dt)?null:A.round(dt.x,dt.y)}split(p){let g=[],S=p.events!==void 0,C=new rt(p,!0),T=new rt(p,!1),V=this.rightSE;this.replaceRightSE(T),g.push(T),g.push(C);let k=new ct(C,V,this.rings.slice(),this.windings.slice());return rt.comparePoints(k.leftSE.point,k.rightSE.point)>0&&k.swapEvents(),rt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),S&&(C.checkForConsuming(),T.checkForConsuming()),g}swapEvents(){let p=this.rightSE;this.rightSE=this.leftSE,this.leftSE=p,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let g=0,S=this.windings.length;g<S;g++)this.windings[g]*=-1}consume(p){let g=this,S=p;for(;g.consumedBy;)g=g.consumedBy;for(;S.consumedBy;)S=S.consumedBy;let C=ct.compare(g,S);if(C!==0){if(C>0){let T=g;g=S,S=T}if(g.prev===S){let T=g;g=S,S=T}for(let T=0,V=S.rings.length;T<V;T++){let k=S.rings[T],$=S.windings[T],Z=g.rings.indexOf(k);Z===-1?(g.rings.push(k),g.windings.push($)):g.windings[Z]+=$}S.rings=null,S.windings=null,S.consumedBy=g,S.leftSE.consumedBy=g.leftSE,S.rightSE.consumedBy=g.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let p=this.prev.consumedBy||this.prev;this._beforeState=p.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let p=this.beforeState();this._afterState={rings:p.rings.slice(0),windings:p.windings.slice(0),multiPolys:[]};let g=this._afterState.rings,S=this._afterState.windings,C=this._afterState.multiPolys;for(let k=0,$=this.rings.length;k<$;k++){let Z=this.rings[k],lt=this.windings[k],z=g.indexOf(Z);z===-1?(g.push(Z),S.push(lt)):S[z]+=lt}let T=[],V=[];for(let k=0,$=g.length;k<$;k++){if(S[k]===0)continue;let Z=g[k],lt=Z.poly;if(V.indexOf(lt)===-1)if(Z.isExterior)T.push(lt);else{V.indexOf(lt)===-1&&V.push(lt);let z=T.indexOf(Z.poly);z!==-1&&T.splice(z,1)}}for(let k=0,$=T.length;k<$;k++){let Z=T[k].multiPoly;C.indexOf(Z)===-1&&C.push(Z)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let p=this.beforeState().multiPolys,g=this.afterState().multiPolys;switch(Et.type){case"union":{let S=p.length===0,C=g.length===0;this._isInResult=S!==C;break}case"intersection":{let S,C;p.length<g.length?(S=p.length,C=g.length):(S=g.length,C=p.length),this._isInResult=C===Et.numMultiPolys&&S<C;break}case"xor":{let S=Math.abs(p.length-g.length);this._isInResult=S%2===1;break}case"difference":{let S=C=>C.length===1&&C[0].isSubject;this._isInResult=S(p)!==S(g);break}default:throw new Error(`Unrecognized operation type found ${Et.type}`)}return this._isInResult}}class at{constructor(p,g,S){if(!Array.isArray(p)||p.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=g,this.isExterior=S,this.segments=[],typeof p[0][0]!="number"||typeof p[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let C=A.round(p[0][0],p[0][1]);this.bbox={ll:{x:C.x,y:C.y},ur:{x:C.x,y:C.y}};let T=C;for(let V=1,k=p.length;V<k;V++){if(typeof p[V][0]!="number"||typeof p[V][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let $=A.round(p[V][0],p[V][1]);$.x===T.x&&$.y===T.y||(this.segments.push(ct.fromRing(T,$,this)),$.x<this.bbox.ll.x&&(this.bbox.ll.x=$.x),$.y<this.bbox.ll.y&&(this.bbox.ll.y=$.y),$.x>this.bbox.ur.x&&(this.bbox.ur.x=$.x),$.y>this.bbox.ur.y&&(this.bbox.ur.y=$.y),T=$)}(C.x!==T.x||C.y!==T.y)&&this.segments.push(ct.fromRing(T,C,this))}getSweepEvents(){let p=[];for(let g=0,S=this.segments.length;g<S;g++){let C=this.segments[g];p.push(C.leftSE),p.push(C.rightSE)}return p}}class Q{constructor(p,g){if(!Array.isArray(p))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new at(p[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let S=1,C=p.length;S<C;S++){let T=new at(p[S],this,!1);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.interiorRings.push(T)}this.multiPoly=g}getSweepEvents(){let p=this.exteriorRing.getSweepEvents();for(let g=0,S=this.interiorRings.length;g<S;g++){let C=this.interiorRings[g].getSweepEvents();for(let T=0,V=C.length;T<V;T++)p.push(C[T])}return p}}class vt{constructor(p,g){if(!Array.isArray(p))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof p[0][0][0]=="number"&&(p=[p])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let S=0,C=p.length;S<C;S++){let T=new Q(p[S],this);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.polys.push(T)}this.isSubject=g}getSweepEvents(){let p=[];for(let g=0,S=this.polys.length;g<S;g++){let C=this.polys[g].getSweepEvents();for(let T=0,V=C.length;T<V;T++)p.push(C[T])}return p}}class gt{static factory(p){let g=[];for(let S=0,C=p.length;S<C;S++){let T=p[S];if(!T.isInResult()||T.ringOut)continue;let V=null,k=T.leftSE,$=T.rightSE,Z=[k],lt=k.point,z=[];for(;V=k,k=$,Z.push(k),k.point!==lt;)for(;;){let it=k.getAvailableLinkedEvents();if(it.length===0){let wt=Z[0].point,Dt=Z[Z.length-1].point;throw new Error(`Unable to complete output ring starting at [${wt.x}, ${wt.y}]. Last matching segment found ends at [${Dt.x}, ${Dt.y}].`)}if(it.length===1){$=it[0].otherSE;break}let dt=null;for(let wt=0,Dt=z.length;wt<Dt;wt++)if(z[wt].point===k.point){dt=wt;break}if(dt!==null){let wt=z.splice(dt)[0],Dt=Z.splice(wt.index);Dt.unshift(Dt[0].otherSE),g.push(new gt(Dt.reverse()));continue}z.push({index:Z.length,point:k.point});let At=k.getLeftmostComparator(V);$=it.sort(At)[0].otherSE;break}g.push(new gt(Z))}return g}constructor(p){this.events=p;for(let g=0,S=p.length;g<S;g++)p[g].segment.ringOut=this;this.poly=null}getGeom(){let p=this.events[0].point,g=[p];for(let Z=1,lt=this.events.length-1;Z<lt;Z++){let z=this.events[Z].point,it=this.events[Z+1].point;ht(z,p,it)!==0&&(g.push(z),p=z)}if(g.length===1)return null;let S=g[0],C=g[1];ht(S,p,C)===0&&g.shift(),g.push(g[0]);let T=this.isExteriorRing()?1:-1,V=this.isExteriorRing()?0:g.length-1,k=this.isExteriorRing()?g.length:-1,$=[];for(let Z=V;Z!=k;Z+=T)$.push([g[Z].x,g[Z].y]);return $}isExteriorRing(){if(this._isExteriorRing===void 0){let p=this.enclosingRing();this._isExteriorRing=p?!p.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let p=this.events[0];for(let C=1,T=this.events.length;C<T;C++){let V=this.events[C];rt.compare(p,V)>0&&(p=V)}let g=p.segment.prevInResult(),S=g?g.prevInResult():null;for(;;){if(!g)return null;if(!S)return g.ringOut;if(S.ringOut!==g.ringOut)return S.ringOut.enclosingRing()!==g.ringOut?g.ringOut:g.ringOut.enclosingRing();g=S.prevInResult(),S=g?g.prevInResult():null}}}class yt{constructor(p){this.exteriorRing=p,p.poly=this,this.interiorRings=[]}addInterior(p){this.interiorRings.push(p),p.poly=this}getGeom(){let p=[this.exteriorRing.getGeom()];if(p[0]===null)return null;for(let g=0,S=this.interiorRings.length;g<S;g++){let C=this.interiorRings[g].getGeom();C!==null&&p.push(C)}return p}}class _t{constructor(p){this.rings=p,this.polys=this._composePolys(p)}getGeom(){let p=[];for(let g=0,S=this.polys.length;g<S;g++){let C=this.polys[g].getGeom();C!==null&&p.push(C)}return p}_composePolys(p){let g=[];for(let S=0,C=p.length;S<C;S++){let T=p[S];if(!T.poly)if(T.isExteriorRing())g.push(new yt(T));else{let V=T.enclosingRing();V.poly||g.push(new yt(V)),V.poly.addInterior(T)}}return g}}class xt{constructor(p){let g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ct.compare;this.queue=p,this.tree=new c(g),this.segments=[]}process(p){let g=p.segment,S=[];if(p.consumedBy)return p.isLeft?this.queue.remove(p.otherSE):this.tree.remove(g),S;let C=p.isLeft?this.tree.add(g):this.tree.find(g);if(!C)throw new Error(`Unable to find segment #${g.id} [${g.leftSE.point.x}, ${g.leftSE.point.y}] -> [${g.rightSE.point.x}, ${g.rightSE.point.y}] in SweepLine tree.`);let T=C,V=C,k,$;for(;k===void 0;)T=this.tree.prev(T),T===null?k=null:T.key.consumedBy===void 0&&(k=T.key);for(;$===void 0;)V=this.tree.next(V),V===null?$=null:V.key.consumedBy===void 0&&($=V.key);if(p.isLeft){let Z=null;if(k){let z=k.getIntersection(g);if(z!==null&&(g.isAnEndpoint(z)||(Z=z),!k.isAnEndpoint(z))){let it=this._splitSafely(k,z);for(let dt=0,At=it.length;dt<At;dt++)S.push(it[dt])}}let lt=null;if($){let z=$.getIntersection(g);if(z!==null&&(g.isAnEndpoint(z)||(lt=z),!$.isAnEndpoint(z))){let it=this._splitSafely($,z);for(let dt=0,At=it.length;dt<At;dt++)S.push(it[dt])}}if(Z!==null||lt!==null){let z=null;Z===null?z=lt:lt===null?z=Z:z=rt.comparePoints(Z,lt)<=0?Z:lt,this.queue.remove(g.rightSE),S.push(g.rightSE);let it=g.split(z);for(let dt=0,At=it.length;dt<At;dt++)S.push(it[dt])}S.length>0?(this.tree.remove(g),S.push(p)):(this.segments.push(g),g.prev=k)}else{if(k&&$){let Z=k.getIntersection($);if(Z!==null){if(!k.isAnEndpoint(Z)){let lt=this._splitSafely(k,Z);for(let z=0,it=lt.length;z<it;z++)S.push(lt[z])}if(!$.isAnEndpoint(Z)){let lt=this._splitSafely($,Z);for(let z=0,it=lt.length;z<it;z++)S.push(lt[z])}}}this.tree.remove(g)}return S}_splitSafely(p,g){this.tree.remove(p);let S=p.rightSE;this.queue.remove(S);let C=p.split(g);return C.push(S),p.consumedBy===void 0&&this.tree.add(p),C}}let mt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Mt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Ct{run(p,g,S){Et.type=p,A.reset();let C=[new vt(g,!0)];for(let z=0,it=S.length;z<it;z++)C.push(new vt(S[z],!1));if(Et.numMultiPolys=C.length,Et.type==="difference"){let z=C[0],it=1;for(;it<C.length;)v(C[it].bbox,z.bbox)!==null?it++:C.splice(it,1)}if(Et.type==="intersection")for(let z=0,it=C.length;z<it;z++){let dt=C[z];for(let At=z+1,wt=C.length;At<wt;At++)if(v(dt.bbox,C[At].bbox)===null)return[]}let T=new c(rt.compare);for(let z=0,it=C.length;z<it;z++){let dt=C[z].getSweepEvents();for(let At=0,wt=dt.length;At<wt;At++)if(T.insert(dt[At]),T.size>mt)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let V=new xt(T),k=T.size,$=T.pop();for(;$;){let z=$.key;if(T.size===k){let dt=z.segment;throw new Error(`Unable to pop() ${z.isLeft?"left":"right"} SweepEvent [${z.point.x}, ${z.point.y}] from segment #${dt.id} [${dt.leftSE.point.x}, ${dt.leftSE.point.y}] -> [${dt.rightSE.point.x}, ${dt.rightSE.point.y}] from queue.`)}if(T.size>mt)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(V.segments.length>Mt)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let it=V.process(z);for(let dt=0,At=it.length;dt<At;dt++){let wt=it[dt];wt.consumedBy===void 0&&T.insert(wt)}k=T.size,$=T.pop()}A.reset();let Z=gt.factory(V.segments);return new _t(Z).getGeom()}}let Et=new Ct;var Tt={union:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("union",I,g)},intersection:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("intersection",I,g)},xor:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("xor",I,g)},difference:function(I){for(var p=arguments.length,g=new Array(p>1?p-1:0),S=1;S<p;S++)g[S-1]=arguments[S];return Et.run("difference",I,g)}};return Tt}))});var vo=0,th=1,je=2;var $a=1;var ja=100;var Ja=204,Ka=205;var ml=0,gl=1,yl=2,us=3,xl=4,vl=5,_l=6,bl=7,eh=0;var Ml=300;var pn=1e3,ss=1001,Qa=1002,tl=1003;var gn=1006;var yn=1008;var nh=1009;var Sl=1015;var ih=1023;var rh=1028;var fs=2300,_o=2301,yo=2302,el=2400,nl=2401,il=2402,sh=2500;var oh=0;var wl="",ae="srgb",rl="srgb-linear",sl="linear",xo="srgb";var Zi=7680;var ol=519;var al=35044;var os=2e3,ll=2001;var ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=1234567,ah=Math.PI/180,El=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Tl(i,t){return(i%t+t)%t}function Pf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Lf(i,t,e){return i!==t?(e-i)/(t-i):0}function ls(i,t,e){return(1-e)*i+e*t}function Df(i,t,e,n){return ls(i,t,1-Math.exp(-e*n))}function Uf(i,t=1){return t-Math.abs(Tl(i,t*2)-t)}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Of(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bf(i,t){return i+Math.random()*(t-i)}function kf(i){return i*(.5-Math.random())}function zf(i){i!==void 0&&(Pc=i);let t=Pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vf(i){return i*ah}function Gf(i){return i*El}function Hf(i){return(i&i-1)===0&&i!==0}function Wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qf(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Al={DEG2RAD:ah,RAD2DEG:El,generateUUID:Ei,clamp:Zt,euclideanModulo:Tl,mapLinear:Pf,inverseLerp:Lf,lerp:ls,damp:Df,pingpong:Uf,smoothstep:Nf,smootherstep:Ff,randInt:Of,randFloat:Bf,randFloatSpread:kf,seededRandom:zf,degToRad:Vf,radToDeg:Gf,isPowerOfTwo:Hf,ceilPowerOfTwo:Wf,floorPowerOfTwo:Xf,setQuaternionFromProperEuler:qf,normalize:Ze,denormalize:Tr},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let v=1-a,y=c*f+l*d+h*m+u*x,_=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){let w=Math.sqrt(b),A=Math.atan2(w,y*_);v=Math.sin(v*A)/w,a=Math.sin(a*A)/w}let M=a*_;if(c=c*v+f*M,l=l*v+d*M,h=h*v+m*M,u=u*v+x*M,v===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new et,Lc=new en,Yt=class i{constructor(t,e,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=r[0],v=r[3],y=r[6],_=r[1],b=r[4],M=r[7],w=r[2],A=r[5],R=r[8];return s[0]=o*x+a*_+c*w,s[3]=o*v+a*b+c*A,s[6]=o*y+a*M+c*R,s[1]=l*x+h*_+u*w,s[4]=l*v+h*b+u*A,s[7]=l*y+h*M+u*R,s[2]=f*x+d*_+m*w,s[5]=f*v+d*b+m*A,s[8]=f*y+d*M+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=e*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(r*l-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Yt;function lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Dc={};function hl(i){i in Dc||(Dc[i]=!0,console.warn(i))}var Uc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let i={enabled:!0,workingColorSpace:rl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xo&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xo&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wl?sl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return hl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return hl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rl]:{primaries:t,whitePoint:n,transfer:sl,toXYZ:Uc,fromXYZ:Nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ae},outputColorSpaceConfig:{drawingBufferColorSpace:ae}},[ae]:{primaries:t,whitePoint:n,transfer:xo,toXYZ:Uc,fromXYZ:Nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ae}}}),i}var Mn=Yf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=cl("canvas")),mr.width=t.width,mr.height=t.height;let r=mr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ti(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zf=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ca(r[o].image)):s.push(Ca(r[o]))}else s=Ca(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $f=0,Ra=new et,bi=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ss,r=ss,s=gn,o=yn,a=ih,c=nh,l=i.DEFAULT_ANISOTROPY,h=wl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ei(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=Ml;bi.DEFAULT_ANISOTROPY=1;var Cr=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],v=c[6],y=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+v)<.1&&Math.abs(l+d+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(d+1)/2,w=(y+1)/2,A=(h+f)/4,R=(u+x)/4,E=(m+v)/4;return b>M&&b>w?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=R/n):M>w?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=A/r,s=E/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=R/s,r=E/s),this.set(n,r,s,e),this}let _=Math.sqrt((v-m)*(v-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(v-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Sn=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),js.subVectors(this.max,Qr),gr.subVectors(t.a,Qr),yr.subVectors(t.b,Qr),xr.subVectors(t.c,Qr),mi.subVectors(yr,gr),gi.subVectors(xr,yr),Xi.subVectors(gr,xr);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Xi.z,Xi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Xi.z,0,-Xi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Xi.y,Xi.x,0];return!Ia(e,gr,yr,xr,js)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,gr,yr,xr,js))?!1:(Js.crossVectors(mi,gi),e=[Js.x,Js.y,Js.z],Ia(e,gr,yr,xr,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new et,new et,new et,new et,new et,new et,new et,new et],In=new et,$s=new Sn,gr=new et,yr=new et,xr=new et,mi=new et,gi=new et,Xi=new et,Qr=new et,js=new et,Js=new et,qi=new et;function Ia(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){qi.fromArray(i,s);let a=r.x*Math.abs(qi.x)+r.y*Math.abs(qi.y)+r.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jf=new Sn,ts=new et,Pa=new et,Ji=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ts,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Pa)),this.expandByPoint(ts.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jn=new et,La=new et,Ks=new et,yi=new et,Da=new et,Qs=new et,Ua=new et,So=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){La.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(La);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ks),a=yi.dot(this.direction),c=-yi.dot(Ks),l=yi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(La).addScaledVector(Ks,f),d}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,r,s){Da.subVectors(e,t),Qs.subVectors(n,t),Ua.crossVectors(Da,Qs);let o=this.direction.dot(Ua),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);let c=a*this.direction.dot(Qs.crossVectors(yi,Qs));if(c<0)return null;let l=a*this.direction.dot(Da.cross(yi));if(l<0||c+l>o)return null;let h=-a*yi.dot(Ua);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(t,e,n,r,s,o,a,c,l,h,u,f,d,m,x,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,u,f,d,m,x,v)}set(t,e,n,r,s,o,a,c,l,h,u,f,d,m,x,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=c,y[2]=l,y[6]=h,y[10]=u,y[14]=f,y[3]=d,y[7]=m,y[11]=x,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/vr.setFromMatrixColumn(t,0).length(),s=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Kf)}lookAt(t,e,n){let r=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),xi.crossVectors(n,fn),xi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),xi.crossVectors(n,fn)),xi.normalize(),to.crossVectors(fn,xi),r[0]=xi.x,r[4]=to.x,r[8]=fn.x,r[1]=xi.y,r[5]=to.y,r[9]=fn.y,r[2]=xi.z,r[6]=to.z,r[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],v=n[10],y=n[14],_=n[3],b=n[7],M=n[11],w=n[15],A=r[0],R=r[4],E=r[8],L=r[12],D=r[1],P=r[5],G=r[9],N=r[13],H=r[2],nt=r[6],B=r[10],X=r[14],Y=r[3],q=r[7],F=r[11],j=r[15];return s[0]=o*A+a*D+c*H+l*Y,s[4]=o*R+a*P+c*nt+l*q,s[8]=o*E+a*G+c*B+l*F,s[12]=o*L+a*N+c*X+l*j,s[1]=h*A+u*D+f*H+d*Y,s[5]=h*R+u*P+f*nt+d*q,s[9]=h*E+u*G+f*B+d*F,s[13]=h*L+u*N+f*X+d*j,s[2]=m*A+x*D+v*H+y*Y,s[6]=m*R+x*P+v*nt+y*q,s[10]=m*E+x*G+v*B+y*F,s[14]=m*L+x*N+v*X+y*j,s[3]=_*A+b*D+M*H+w*Y,s[7]=_*R+b*P+M*nt+w*q,s[11]=_*E+b*G+M*B+w*F,s[15]=_*L+b*N+M*X+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],v=t[11],y=t[15];return m*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+x*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+v*(+e*l*u-e*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+y*(-r*a*h-e*c*u+e*a*f+r*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],v=t[14],y=t[15],_=u*v*l-x*f*l+x*c*d-a*v*d-u*c*y+a*f*y,b=m*f*l-h*v*l-m*c*d+o*v*d+h*c*y-o*f*y,M=h*x*l-m*u*l+m*a*d-o*x*d-h*a*y+o*u*y,w=m*u*c-h*x*c-m*a*f+o*x*f+h*a*v-o*u*v,A=e*_+n*b+r*M+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=_*R,t[1]=(x*f*s-u*v*s-x*r*d+n*v*d+u*r*y-n*f*y)*R,t[2]=(a*v*s-x*c*s+x*r*l-n*v*l-a*r*y+n*c*y)*R,t[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*R,t[4]=b*R,t[5]=(h*v*s-m*f*s+m*r*d-e*v*d-h*r*y+e*f*y)*R,t[6]=(m*c*s-o*v*s-m*r*l+e*v*l+o*r*y-e*c*y)*R,t[7]=(o*f*s-h*c*s+h*r*l-e*f*l-o*r*d+e*c*d)*R,t[8]=M*R,t[9]=(m*u*s-h*x*s-m*n*d+e*x*d+h*n*y-e*u*y)*R,t[10]=(o*x*s-m*a*s+m*n*l-e*x*l-o*n*y+e*a*y)*R,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=w*R,t[13]=(h*x*r-m*u*r+m*n*f-e*x*f-h*n*v+e*u*v)*R,t[14]=(m*a*r-o*x*r-m*n*c+e*x*c+o*n*v-e*a*v)*R,t[15]=(o*u*r-h*a*r+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,x=o*h,v=o*u,y=a*u,_=c*l,b=c*h,M=c*u,w=n.x,A=n.y,R=n.z;return r[0]=(1-(x+y))*w,r[1]=(d+M)*w,r[2]=(m-b)*w,r[3]=0,r[4]=(d-M)*A,r[5]=(1-(f+y))*A,r[6]=(v+_)*A,r[7]=0,r[8]=(m+b)*R,r[9]=(v-_)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),a=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Pn.copy(this);let l=1/s,h=1/o,u=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=os,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===os)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ll)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=os,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===os)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===ll)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new et,Pn=new De,Jf=new et(0,0,0),Kf=new et(1,1,1),xi=new et,to=new et,fn=new et,Fc=new De,Oc=new en,zn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,Bc=new et,_r=new en,Jn=new De,eo=new et,es=new et,td=new et,ed=new en,kc=new et(1,0,0),zc=new et(0,1,0),Vc=new et(0,0,1),Gc={type:"added"},nd={type:"removed"},br={type:"childadded",child:null},Na={type:"childremoved",child:null},ei=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new zn,n=new en,r=new et(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Yt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(es,eo,this.up):Jn.lookAt(eo,es,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(Jn),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),br.child=t,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};ei.DEFAULT_UP=new et(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new et,Kn=new et,Fa=new et,Qn=new et,Mr=new et,Sr=new et,Hc=new et,Oa=new et,Ba=new et,ka=new et,za=new Cr,Va=new Cr,Ga=new Cr,_i=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ln.subVectors(t,e),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ln.subVectors(r,e),Kn.subVectors(n,e),Fa.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(Kn),c=Ln.dot(Fa),l=Kn.dot(Kn),h=Kn.dot(Fa),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return za.setScalar(0),Va.setScalar(0),Ga.setScalar(0),za.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(za,s.x),o.addScaledVector(Va,s.y),o.addScaledVector(Ga,s.z),o}static isFrontFacing(t,e,n,r){return Ln.subVectors(n,e),Kn.subVectors(t,e),Ln.cross(Kn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Ln.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Mr.subVectors(r,n),Sr.subVectors(s,n),Oa.subVectors(t,n);let c=Mr.dot(Oa),l=Sr.dot(Oa);if(c<=0&&l<=0)return e.copy(n);Ba.subVectors(t,r);let h=Mr.dot(Ba),u=Sr.dot(Ba);if(h>=0&&u<=h)return e.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Mr,o);ka.subVectors(t,s);let d=Mr.dot(ka),m=Sr.dot(ka);if(m>=0&&d<=m)return e.copy(s);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Sr,a);let v=h*m-d*u;if(v<=0&&u-h>=0&&d-m>=0)return Hc.subVectors(s,r),a=(u-h)/(u-h+(d-m)),e.copy(r).addScaledVector(Hc,a);let y=1/(v+x+f);return o=x*y,a=f*y,e.copy(n).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Mn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Mn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Mn.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Mn.workingColorSpace){if(t=Tl(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ha(o,s,t+1/3),this.g=Ha(o,s,t),this.b=Ha(o,s,t-1/3)}return Mn.colorSpaceToWorking(this,r),this}setStyle(t,e=ae){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ae){let n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ae){return Mn.workingToColorSpace(qe.copy(this),t),Math.round(Zt(qe.r*255,0,255))*65536+Math.round(Zt(qe.g*255,0,255))*256+Math.round(Zt(qe.b*255,0,255))}getHexString(t=ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Mn.workingColorSpace){Mn.workingToColorSpace(qe.copy(this),e);let n=qe.r,r=qe.g,s=qe.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Mn.workingColorSpace){return Mn.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ae){Mn.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,r=qe.b;return t!==ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(no);let n=ls(vi.h,no.h,e),r=ls(vi.s,no.s,e),s=ls(vi.l,no.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new zt;zt.NAMES=ch;var id=0,ds=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=$a,this.side=vo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Ka,this.blendEquation=ja,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$a&&(n.blending=this.blending),this.side!==vo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==ja&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new et,io=new Lt,rd=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=Sl,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),r=Ze(r,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}};var Eo=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var To=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},sd=0,bn=new De,Wa=new ei,wr=new et,dn=new Sn,ns=new Sn,Le=new et,se=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?To:Eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(dn.min,ns.min),dn.expandByPoint(Le),Le.addVectors(dn.max,ns.max),dn.expandByPoint(Le)):(dn.expandByPoint(ns.min),dn.expandByPoint(ns.max))}dn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Le.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Le));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(t,l),Le.add(wr)),r=Math.max(r,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new et,c[E]=new et;let l=new et,h=new et,u=new et,f=new Lt,d=new Lt,m=new Lt,x=new et,v=new et;function y(E,L,D){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,D),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,L),m.fromBufferAttribute(s,D),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[E].add(x),a[L].add(x),a[D].add(x),c[E].add(v),c[L].add(v),c[D].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,L=_.length;E<L;++E){let D=_[E],P=D.start,G=D.count;for(let N=P,H=P+G;N<H;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new et,M=new et,w=new et,A=new et;function R(E){w.fromBufferAttribute(r,E),A.copy(w);let L=a[E];b.copy(L),b.sub(w.multiplyScalar(w.dot(L))).normalize(),M.crossVectors(A,L);let P=M.dot(c[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,P)}for(let E=0,L=_.length;E<L;++E){let D=_[E],P=D.start,G=D.count;for(let N=P,H=P+G;N<H;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new et,s=new et,o=new et,a=new et,c=new et,l=new et,h=new et,u=new et;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),v=t.getX(f+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,v),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,v=c.length;x<v;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let y=0;y<h;y++)f[m++]=l[d++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=new De,Yi=new So,ro=new Ji,Xc=new et,so=new et,oo=new et,ao=new et,Xa=new et,lo=new et,qc=new et,co=new et,Ie=class extends ei{constructor(t=new se,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){lo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Xa.fromBufferAttribute(u,t),o?lo.addScaledVector(Xa,h):lo.addScaledVector(Xa.sub(e),h))}e.add(lo)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),Yi.copy(t.ray).recast(t.near),!(ro.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ro,Xc)===null||Yi.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(s).invert(),Yi.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let v=f[m],y=o[v.materialIndex],_=Math.max(v.start,d.start),b=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let M=_,w=b;M<w;M+=3){let A=a.getX(M),R=a.getX(M+1),E=a.getX(M+2);r=ho(this,y,t,n,l,h,u,A,R,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=m,y=x;v<y;v+=3){let _=a.getX(v),b=a.getX(v+1),M=a.getX(v+2);r=ho(this,o,t,n,l,h,u,_,b,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let v=f[m],y=o[v.materialIndex],_=Math.max(v.start,d.start),b=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let M=_,w=b;M<w;M+=3){let A=M,R=M+1,E=M+2;r=ho(this,y,t,n,l,h,u,A,R,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let v=m,y=x;v<y;v+=3){let _=v,b=v+1,M=v+2;r=ho(this,o,t,n,l,h,u,_,b,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function od(i,t,e,n,r,s,o,a){let c;if(t.side===th?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===vo,a),c===null)return null;co.copy(a),co.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:i}}function ho(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,so),i.getVertexPosition(c,oo),i.getVertexPosition(l,ao);let h=od(i,t,e,n,so,oo,ao,qc);if(h){let u=new et;_i.getBarycoord(qc,so,oo,ao,u),r&&(h.uv=_i.getInterpolatedAttribute(r,a,c,l,u,new Lt)),s&&(h.uv1=_i.getInterpolatedAttribute(s,a,c,l,u,new Lt)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,c,l,u,new et),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new et,materialIndex:0};_i.getNormal(so,oo,ao,f.normal),h.face=f,h.barycoord=u}return h}var ni=class i extends se{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,r,o,2),m("x","z","y",1,-1,t,n,-e,r,o,3),m("x","y","z",1,-1,t,e,n,r,s,4),m("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function m(x,v,y,_,b,M,w,A,R,E,L){let D=M/R,P=w/E,G=M/2,N=w/2,H=A/2,nt=R+1,B=E+1,X=0,Y=0,q=new et;for(let F=0;F<B;F++){let j=F*P-N;for(let K=0;K<nt;K++){let st=K*D-G;q[x]=st*_,q[v]=j*b,q[y]=H,l.push(q.x,q.y,q.z),q[x]=0,q[v]=0,q[y]=A>0?1:-1,h.push(q.x,q.y,q.z),u.push(K/R),u.push(1-F/E),X+=1}}for(let F=0;F<E;F++)for(let j=0;j<R;j++){let K=f+j+nt*F,st=f+j+nt*(F+1),tt=f+(j+1)+nt*(F+1),ht=f+(j+1)+nt*F;c.push(K,st,ht),c.push(st,tt,ht),Y+=6}a.addGroup(d,Y,L),d+=Y,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hh(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=hh(i[e]);for(let r in n)t[r]=n[r]}return t}var qt=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}};var $e=class extends bi{constructor(t=null,e=1,n=1,r,s,o,a,c,l=tl,h=tl,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Ae{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new De,Yc=new De,uo=[],Zc=new Sn,ad=new De,is=new Ie,rs=new Ji,ps=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ad)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Zc.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Zc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),rs.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),t.ray.intersectsSphere(rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),Yc.multiplyMatrices(n,Er),is.matrixWorld=Yc,is.raycast(t,uo);for(let o=0,a=uo.length;o<a;o++){let c=uo[o];c.instanceId=s,c.object=this,e.push(c)}uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $e(new Float32Array(r*this.count),r,this.count,rh,Sl));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var ii=class extends bi{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var de=class i extends se{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],v=n/2,y=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function _(){let M=new et,w=new et,A=0,R=(e-t)/n;for(let E=0;E<=s;E++){let L=[],D=E/s,P=D*(e-t)+t;for(let G=0;G<=r;G++){let N=G/r,H=N*c+a,nt=Math.sin(H),B=Math.cos(H);w.x=P*nt,w.y=-D*n+v,w.z=P*B,u.push(w.x,w.y,w.z),M.set(nt,R,B).normalize(),f.push(M.x,M.y,M.z),d.push(N,1-D),L.push(m++)}x.push(L)}for(let E=0;E<r;E++)for(let L=0;L<s;L++){let D=x[L][E],P=x[L+1][E],G=x[L+1][E+1],N=x[L][E+1];(t>0||L!==0)&&(h.push(D,P,N),A+=3),(e>0||L!==s-1)&&(h.push(P,G,N),A+=3)}l.addGroup(y,A,0),y+=A}function b(M){let w=m,A=new Lt,R=new et,E=0,L=M===!0?t:e,D=M===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,v*D,0),f.push(0,D,0),d.push(.5,.5),m++;let P=m;for(let G=0;G<=r;G++){let H=G/r*c+a,nt=Math.cos(H),B=Math.sin(H);R.x=L*B,R.y=v*D,R.z=L*nt,u.push(R.x,R.y,R.z),f.push(0,D,0),A.x=nt*.5+.5,A.y=B*.5*D+.5,d.push(A.x,A.y),m++}for(let G=0;G<r;G++){let N=w+G,H=P+G;M===!0?h.push(H,H+1,N):h.push(H+1,H,N),E+=3}l.addGroup(y,E,M===!0?1:2),y+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class i extends de{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ao=class i extends se{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(s.slice(),3)),this.setAttribute("uv",new Bt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new et,M=new et,w=new et;for(let A=0;A<e.length;A+=3)d(e[A+0],b),d(e[A+1],M),d(e[A+2],w),c(b,M,w,_)}function c(_,b,M,w){let A=w+1,R=[];for(let E=0;E<=A;E++){R[E]=[];let L=_.clone().lerp(M,E/A),D=b.clone().lerp(M,E/A),P=A-E;for(let G=0;G<=P;G++)G===0&&E===A?R[E][G]=L:R[E][G]=L.clone().lerp(D,G/P)}for(let E=0;E<A;E++)for(let L=0;L<2*(A-E)-1;L++){let D=Math.floor(L/2);L%2===0?(f(R[E][D+1]),f(R[E+1][D]),f(R[E][D])):(f(R[E][D+1]),f(R[E+1][D+1]),f(R[E+1][D]))}}function l(_){let b=new et;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(_),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){let _=new et;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];let M=v(_)/2/Math.PI+.5,w=y(_)/Math.PI+.5;o.push(M,1-w)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],M=o[_+2],w=o[_+4],A=Math.max(b,M,w),R=Math.min(b,M,w);A>.9&&R<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,b){let M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){let _=new et,b=new et,M=new et,w=new et,A=new Lt,R=new Lt,E=new Lt;for(let L=0,D=0;L<s.length;L+=9,D+=6){_.set(s[L+0],s[L+1],s[L+2]),b.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),A.set(o[D+0],o[D+1]),R.set(o[D+2],o[D+3]),E.set(o[D+4],o[D+5]),w.copy(_).add(b).add(M).divideScalar(3);let P=v(w);x(A,D+0,_,P),x(R,D+2,b,P),x(E,D+4,M,P)}}function x(_,b,M,w){w<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=w/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function y(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},gs=class i extends Ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Lt:new et);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new et,r=[],s=[],o=[],a=new et,c=new De;for(let d=0;d<=t;d++){let m=d/t;r[d]=this.getTangentAt(m,new et)}s[0]=new et,o[0]=new et;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Zt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Zt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ir=class extends mn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends Ir{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var fo=new et,qa=new Cl,Ya=new Cl,Za=new Cl,Dn=class extends mn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new et){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(fo.subVectors(r[0],r[1]).add(r[0]),l=fo);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(fo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),qa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,v),Ya.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,v),Za.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,v)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ya.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qa.calc(c),Ya.calc(c),Za.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new et().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $c(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function ld(i,t){let e=1-i;return e*e*t}function cd(i,t){return 2*(1-i)*i*t}function hd(i,t){return i*i*t}function cs(i,t,e,n){return ld(i,t)+cd(i,e)+hd(i,n)}function ud(i,t){let e=1-i;return e*e*e*t}function fd(i,t){let e=1-i;return 3*e*e*i*t}function dd(i,t){return 3*(1-i)*i*i*t}function pd(i,t){return i*i*i*t}function hs(i,t,e,n,r){return ud(i,t)+fd(i,e)+dd(i,n)+pd(i,r)}var ys=class extends mn{constructor(t=new Lt,e=new Lt,n=new Lt,r=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Lt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(hs(t,r.x,s.x,o.x,a.x),hs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends mn{constructor(t=new et,e=new et,n=new et,r=new et){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new et){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(hs(t,r.x,s.x,o.x,a.x),hs(t,r.y,s.y,o.y,a.y),hs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xs=class extends mn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends mn{constructor(t=new et,e=new et){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends mn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(t,r.x,s.x,o.x),cs(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_s=class extends mn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(t,r.x,s.x,o.x),cs(t,r.y,s.y,o.y),cs(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bs=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set($c(a,c.x,l.x,h.x,u.x),$c(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Lt().fromArray(r))}return this}},Po=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Dn,CubicBezierCurve:ys,CubicBezierCurve3:Ro,EllipseCurve:Ir,LineCurve:xs,LineCurve3:Io,QuadraticBezierCurve:vs,QuadraticBezierCurve3:_s,SplineCurve:bs}),Lo=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Po[r.type]().fromJSON(r))}return this}},Ms=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xs(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new vs(this.currentPoint.clone(),new Lt(t,e),new Lt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new ys(this.currentPoint.clone(),new Lt(t,e),new Lt(n,r),new Lt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new Ir(t,e,n,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Si=class extends Ms{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ms().fromJSON(r))}return this}};function md(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=uh(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=_d(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ss(s,o,e,a,c,l,0),o}function uh(i,t,e,n,r){let s;if(r===Pd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=jc(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=jc(o/n|0,i[o],i[o+1],s);return s&&Pr(s,s.next)&&(Es(s),s=s.next),s}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||Me(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ss(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ed(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?yd(i,n,r,s):gd(i)){t.push(c.i,i.i,l.i),Es(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xd(Ki(i),t),Ss(i,t,e,n,r,s,2)):o===2&&vd(i,t,e,n,r,s):Ss(Ki(i),t,e,n,r,s,1);break}}}function gd(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&as(r,a,s,c,o,l,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yd(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Me(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),v=Math.max(h,u,f),y=ul(d,m,t,e,n),_=ul(x,v,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=y&&M&&M.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=v&&b!==r&&b!==o&&as(a,h,c,u,l,f,b.x,b.y)&&Me(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&as(a,h,c,u,l,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=v&&b!==r&&b!==o&&as(a,h,c,u,l,f,b.x,b.y)&&Me(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&as(a,h,c,u,l,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Pr(n,r)&&dh(n,e,e.next,r)&&ws(n,r)&&ws(r,n)&&(t.push(n.i,e.i,r.i),Es(e),Es(e.next),e=i=r),e=e.next}while(e!==i);return Ki(e)}function vd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cd(o,a)){let c=ph(o,a);o=Ki(o,o.next),c=Ki(c,c.next),Ss(o,t,e,n,r,s,0),Ss(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function _d(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=uh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Ad(l))}r.sort(bd);for(let s=0;s<r.length;s++)e=Md(r[s],e);return e}function bd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Md(i,t){let e=Sd(i,t);if(!e)return t;let n=ph(e,i);return Ki(n,n.next),Ki(e,e.next)}function Sd(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&fh(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);ws(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&wd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function wd(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function Ed(i,t,e,n){let r=i;do r.z===0&&(r.z=ul(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Td(r)}function Td(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function ul(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ad(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function as(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&fh(i,t,e,n,r,s,o,a)}function Cd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rd(i,t)&&(ws(i,t)&&ws(t,i)&&Id(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Pr(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function dh(i,t,e,n){let r=mo(Me(i,t,e)),s=mo(Me(i,t,n)),o=mo(Me(e,n,i)),a=mo(Me(e,n,t));return!!(r!==s&&o!==a||r===0&&po(i,e,t)||s===0&&po(i,n,t)||o===0&&po(e,i,n)||a===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function Rd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Id(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ph(i,t){let e=fl(i.i,i.x,i.y),n=fl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function jc(i,t,e,n){let r=fl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Es(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var dl=class{static triangulate(t,e,n=2){return md(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Jc(t),Kc(n,t);let o=t.length;e.forEach(Jc);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Kc(n,e[c]);let a=dl.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Jc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qi=class i extends se{constructor(t=new Si([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ld,b,M=!1,w,A,R,E;y&&(b=y.getSpacedPoints(h),M=!0,f=!1,w=y.computeFrenetFrames(h,!1),A=new et,R=new et,E=new et),f||(v=0,d=0,m=0,x=0);let L=a.extractPoints(l),D=L.shape,P=L.holes;if(!$i.isClockWise(D)){D=D.reverse();for(let ct=0,at=P.length;ct<at;ct++){let Q=P[ct];$i.isClockWise(Q)&&(P[ct]=Q.reverse())}}function N(ct){let Q=10000000000000001e-36,vt=ct[0];for(let gt=1;gt<=ct.length;gt++){let yt=gt%ct.length,_t=ct[yt],xt=_t.x-vt.x,mt=_t.y-vt.y,Mt=xt*xt+mt*mt,Ct=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(vt.x),Math.abs(vt.y)),Et=Q*Ct*Ct;if(Mt<=Et){ct.splice(yt,1),gt--;continue}vt=_t}}N(D),P.forEach(N);let H=P.length,nt=D;for(let ct=0;ct<H;ct++){let at=P[ct];D=D.concat(at)}function B(ct,at,Q){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(at,Q)}let X=D.length;function Y(ct,at,Q){let vt,gt,yt,_t=ct.x-at.x,xt=ct.y-at.y,mt=Q.x-ct.x,Mt=Q.y-ct.y,Ct=_t*_t+xt*xt,Et=_t*Mt-xt*mt;if(Math.abs(Et)>Number.EPSILON){let Pt=Math.sqrt(Ct),O=Math.sqrt(mt*mt+Mt*Mt),bt=at.x-xt/Pt,St=at.y+_t/Pt,Tt=Q.x-Mt/O,I=Q.y+mt/O,p=((Tt-bt)*Mt-(I-St)*mt)/(_t*Mt-xt*mt);vt=bt+_t*p-ct.x,gt=St+xt*p-ct.y;let g=vt*vt+gt*gt;if(g<=2)return new Lt(vt,gt);yt=Math.sqrt(g/2)}else{let Pt=!1;_t>Number.EPSILON?mt>Number.EPSILON&&(Pt=!0):_t<-Number.EPSILON?mt<-Number.EPSILON&&(Pt=!0):Math.sign(xt)===Math.sign(Mt)&&(Pt=!0),Pt?(vt=-xt,gt=_t,yt=Math.sqrt(Ct)):(vt=_t,gt=xt,yt=Math.sqrt(Ct/2))}return new Lt(vt/yt,gt/yt)}let q=[];for(let ct=0,at=nt.length,Q=at-1,vt=ct+1;ct<at;ct++,Q++,vt++)Q===at&&(Q=0),vt===at&&(vt=0),q[ct]=Y(nt[ct],nt[Q],nt[vt]);let F=[],j,K=q.concat();for(let ct=0,at=H;ct<at;ct++){let Q=P[ct];j=[];for(let vt=0,gt=Q.length,yt=gt-1,_t=vt+1;vt<gt;vt++,yt++,_t++)yt===gt&&(yt=0),_t===gt&&(_t=0),j[vt]=Y(Q[vt],Q[yt],Q[_t]);F.push(j),K=K.concat(j)}let st;if(v===0)st=$i.triangulateShape(nt,P);else{let ct=[],at=[];for(let Q=0;Q<v;Q++){let vt=Q/v,gt=d*Math.cos(vt*Math.PI/2),yt=m*Math.sin(vt*Math.PI/2)+x;for(let _t=0,xt=nt.length;_t<xt;_t++){let mt=B(nt[_t],q[_t],yt);ft(mt.x,mt.y,-gt),vt===0&&ct.push(mt)}for(let _t=0,xt=H;_t<xt;_t++){let mt=P[_t];j=F[_t];let Mt=[];for(let Ct=0,Et=mt.length;Ct<Et;Ct++){let Pt=B(mt[Ct],j[Ct],yt);ft(Pt.x,Pt.y,-gt),vt===0&&Mt.push(Pt)}vt===0&&at.push(Mt)}}st=$i.triangulateShape(ct,at)}let tt=st.length,ht=m+x;for(let ct=0;ct<X;ct++){let at=f?B(D[ct],K[ct],ht):D[ct];M?(R.copy(w.normals[0]).multiplyScalar(at.x),A.copy(w.binormals[0]).multiplyScalar(at.y),E.copy(b[0]).add(R).add(A),ft(E.x,E.y,E.z)):ft(at.x,at.y,0)}for(let ct=1;ct<=h;ct++)for(let at=0;at<X;at++){let Q=f?B(D[at],K[at],ht):D[at];M?(R.copy(w.normals[ct]).multiplyScalar(Q.x),A.copy(w.binormals[ct]).multiplyScalar(Q.y),E.copy(b[ct]).add(R).add(A),ft(E.x,E.y,E.z)):ft(Q.x,Q.y,u/h*ct)}for(let ct=v-1;ct>=0;ct--){let at=ct/v,Q=d*Math.cos(at*Math.PI/2),vt=m*Math.sin(at*Math.PI/2)+x;for(let gt=0,yt=nt.length;gt<yt;gt++){let _t=B(nt[gt],q[gt],vt);ft(_t.x,_t.y,u+Q)}for(let gt=0,yt=P.length;gt<yt;gt++){let _t=P[gt];j=F[gt];for(let xt=0,mt=_t.length;xt<mt;xt++){let Mt=B(_t[xt],j[xt],vt);M?ft(Mt.x,Mt.y+b[h-1].y,b[h-1].x+Q):ft(Mt.x,Mt.y,u+Q)}}}U(),J();function U(){let ct=r.length/3;if(f){let at=0,Q=X*at;for(let vt=0;vt<tt;vt++){let gt=st[vt];ot(gt[2]+Q,gt[1]+Q,gt[0]+Q)}at=h+v*2,Q=X*at;for(let vt=0;vt<tt;vt++){let gt=st[vt];ot(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let at=0;at<tt;at++){let Q=st[at];ot(Q[2],Q[1],Q[0])}for(let at=0;at<tt;at++){let Q=st[at];ot(Q[0]+X*h,Q[1]+X*h,Q[2]+X*h)}}n.addGroup(ct,r.length/3-ct,0)}function J(){let ct=r.length/3,at=0;pt(nt,at),at+=nt.length;for(let Q=0,vt=P.length;Q<vt;Q++){let gt=P[Q];pt(gt,at),at+=gt.length}n.addGroup(ct,r.length/3-ct,1)}function pt(ct,at){let Q=ct.length;for(;--Q>=0;){let vt=Q,gt=Q-1;gt<0&&(gt=ct.length-1);for(let yt=0,_t=h+v*2;yt<_t;yt++){let xt=X*yt,mt=X*(yt+1),Mt=at+vt+xt,Ct=at+gt+xt,Et=at+gt+mt,Pt=at+vt+mt;W(Mt,Ct,Et,Pt)}}}function ft(ct,at,Q){c.push(ct),c.push(at),c.push(Q)}function ot(ct,at,Q){rt(ct),rt(at),rt(Q);let vt=r.length/3,gt=_.generateTopUV(n,r,vt-3,vt-2,vt-1);ut(gt[0]),ut(gt[1]),ut(gt[2])}function W(ct,at,Q,vt){rt(ct),rt(at),rt(vt),rt(at),rt(Q),rt(vt);let gt=r.length/3,yt=_.generateSideWallUV(n,r,gt-6,gt-3,gt-2,gt-1);ut(yt[0]),ut(yt[1]),ut(yt[3]),ut(yt[1]),ut(yt[2]),ut(yt[3])}function rt(ct){r.push(c[ct*3+0]),r.push(c[ct*3+1]),r.push(c[ct*3+2])}function ut(ct){s.push(ct.x),s.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dd(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Po[r.type]().fromJSON(r)),new i(n,t.options)}},Ld={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],h=t[r*3+1];return[new Lt(s,o),new Lt(a,c),new Lt(l,h)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[r*3],d=t[r*3+1],m=t[r*3+2],x=t[s*3],v=t[s*3+1],y=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Lt(o,1-c),new Lt(l,1-u),new Lt(f,1-m),new Lt(x,1-y)]:[new Lt(a,1-c),new Lt(h,1-u),new Lt(d,1-m),new Lt(v,1-y)]}};function Dd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var tr=class i extends se{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Zt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new et,f=new Lt,d=new et,m=new et,x=new et,v=0,y=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,y=t[_+1].y-t[_].y,d.x=y*1,d.y=-v,d.z=y*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:v=t[_+1].x-t[_].x,y=t[_+1].y-t[_].y,d.x=y*1,d.y=-v,d.z=y*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){let b=n+_*h*r,M=Math.sin(b),w=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*w,o.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),a.push(f.x,f.y);let R=c[3*A+0]*M,E=c[3*A+1],L=c[3*A+0]*w;l.push(R,E,L)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let M=b+_*t.length,w=M,A=M+t.length,R=M+t.length+1,E=M+1;s.push(w,A,E),s.push(R,E,A)}this.setIndex(s),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var er=class i extends se{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],v=[];for(let y=0;y<h;y++){let _=y*f-o;for(let b=0;b<l;b++){let M=b*u-s;m.push(M,-_,0),x.push(0,0,1),v.push(b/a),v.push(1-y/c)}}for(let y=0;y<c;y++)for(let _=0;_<a;_++){let b=_+l*y,M=_+l*(y+1),w=_+1+l*(y+1),A=_+1+l*y;d.push(b,M,A),d.push(M,w,A)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ts=class i extends se{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/r,d=new et,m=new Lt;for(let x=0;x<=r;x++){for(let v=0;v<=n;v++){let y=s+v/n*o;d.x=u*Math.cos(y),d.y=u*Math.sin(y),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<r;x++){let v=x*(n+1);for(let y=0;y<n;y++){let _=y+v,b=_,M=_+n+1,w=_+n+2,A=_+1;a.push(b,M,A),a.push(M,w,A)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wi=class i extends se{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new et,f=new et,d=[],m=[],x=[],v=[];for(let y=0;y<=n;y++){let _=[],b=y/n,M=0;y===0&&o===0?M=.5/e:y===n&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let A=w/e;u.x=-t*Math.cos(r+A*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+A*s)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),v.push(A+M,1-b),_.push(l++)}h.push(_)}for(let y=0;y<n;y++)for(let _=0;_<e;_++){let b=h[y][_+1],M=h[y][_],w=h[y+1][_],A=h[y+1][_+1];(y!==0||o>0)&&d.push(b,M,A),(y!==n-1||c<Math.PI)&&d.push(M,w,A)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var As=class i extends se{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new et,u=new et,f=new et;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let x=m/r*s,v=d/n*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(x),u.y=(t+e*Math.cos(v))*Math.sin(x),u.z=e*Math.sin(v),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let x=(r+1)*d+m-1,v=(r+1)*(d-1)+m-1,y=(r+1)*(d-1)+m,_=(r+1)*d+m;o.push(x,v,_),o.push(v,y,_)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vn=class i extends se{constructor(t=new _s(new et(-1,-1,0),new et(-1,1,0),new et(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new et,c=new et,l=new Lt,h=new et,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function x(){for(let b=0;b<e;b++)v(b);v(s===!1?e:0),_(),y()}function v(b){h=t.getPointAt(b/e,h);let M=o.normals[b],w=o.binormals[b];for(let A=0;A<=r;A++){let R=A/r*Math.PI*2,E=Math.sin(R),L=-Math.cos(R);c.x=L*M.x+E*w.x,c.y=L*M.y+E*w.y,c.z=L*M.z+E*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function y(){for(let b=1;b<=e;b++)for(let M=1;M<=r;M++){let w=(r+1)*(b-1)+(M-1),A=(r+1)*b+(M-1),R=(r+1)*b+M,E=(r+1)*(b-1)+M;m.push(w,A,E),m.push(A,R,E)}}function _(){for(let b=0;b<=e;b++)for(let M=0;M<=r;M++)l.x=b/e,l.y=M/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ge=class extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cs=class extends ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function go(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nd(i){function t(r,s){return i[r]-i[s]}let e=i.length,n=new Array(e);for(let r=0;r!==e;++r)n[r]=r;return n.sort(t),n}function Qc(i,t,e){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let c=0;c!==t;++c)r[o++]=i[a+c]}return r}function mh(i,t,e,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=i[r++];while(s!==void 0)}var nr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Do=class extends nr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case nl:s=t,a=2*e-n;break;case il:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nl:o=t,c=2*n-e;break;case il:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(r-e),x=m*m,v=x*m,y=-f*v+2*f*x-f*m,_=(1+f)*v+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*v+(1.5+d)*x+.5*m,M=d*v-d*x;for(let w=0;w!==a;++w)s[w]=y*o[h+w]+_*o[l+w]+b*o[c+w]+M*o[u+w];return s}},Uo=class extends nr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},No=class extends nr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=go(e,this.TimeBufferType),this.values=go(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:go(t.times,Array),values:go(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fs:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&Ud(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yo,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=_o;var ri=class extends nn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=fs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}};Rs.prototype.ValueTypeName="color";var ir=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}};ir.prototype.ValueTypeName="number";var Fo=class extends nr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(s,0,o,l-a,o,l,c);return s}},rr=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends nn{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=fs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}};oi.prototype.ValueTypeName="vector";var Is=class{constructor(t="",e=-1,n=[],r=sh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=r,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,r=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Od(n[o]).scale(r));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,r={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(nn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(t,e,n,r){let s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=Nd(c);c=Qc(c,1,h),l=Qc(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ir(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let r=t;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===e)return n[r];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let v=[],y=[];mh(d,v,y,m),v.length!==0&&x.push(new u(f,v,y))}},r=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let v=[],y=[];for(let _=0;_!==f[m].morphTargets.length;++_){let b=f[m];v.push(b.time),y.push(b.morphTarget===x?1:0)}r.push(new ir(".morphTargetInfluence["+x+"]",v,y))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(oi,d+".position",f,"pos",r),n(rr,d+".quaternion",f,"rot",r),n(oi,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,r=t.length;n!==r;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Fd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return oi;case"color":return Rs;case"quaternion":return rr;case"bool":case"boolean":return ri;case"string":return si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Od(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Fd(i.type);if(i.times===void 0){let e=[],n=[];mh(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var Oo=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gh=new Oo,Bo=class{constructor(t){this.manager=t!==void 0?t:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rl="\\[\\]\\.:\\/",Bd=new RegExp("["+Rl+"]","g"),Il="[^"+Rl+"]",kd="[^"+Rl.replace("\\.","")+"]",zd=/((?:WC+[\/:])*)/.source.replace("WC",Il),Vd=/(WCOD+)?/.source.replace("WCOD",kd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Wd=new RegExp("^"+zd+Vd+Gd+Hd+"$"),Xd=["material","materials","bones","map"],pl=class{constructor(t,e,n){let r=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(t){let e=Wd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Xd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=pl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`#include <common>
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
}`,i0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,v0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,S0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:Qd,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:rp,batching_pars_vertex:sp,batching_vertex:op,begin_vertex:ap,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:fp,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:yp,color_pars_vertex:xp,color_vertex:vp,common:_p,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:wp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Cp,envmap_fragment:Rp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Pp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Hp,envmap_vertex:Dp,fog_vertex:Up,fog_pars_vertex:Np,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:kp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:$p,lights_fragment_begin:jp,lights_fragment_maps:Jp,lights_fragment_end:Kp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:rm,map_particle_fragment:sm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:fm,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:ym,normal_vertex:xm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:wm,packing:Em,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:zm,specularmap_pars_fragment:Vm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Hm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:$m,background_vert:jm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:t0,cube_frag:e0,depth_vert:n0,depth_frag:i0,distanceRGBA_vert:r0,distanceRGBA_frag:s0,equirect_vert:o0,equirect_frag:a0,linedashed_vert:l0,linedashed_frag:c0,meshbasic_vert:h0,meshbasic_frag:u0,meshlambert_vert:f0,meshlambert_frag:d0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:y0,meshphong_vert:x0,meshphong_frag:v0,meshphysical_vert:_0,meshphysical_frag:b0,meshtoon_vert:M0,meshtoon_frag:S0,points_vert:w0,points_frag:E0,shadow_vert:T0,shadow_frag:A0,sprite_vert:C0,sprite_frag:R0},Ut={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},yh={basic:{uniforms:Je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Je([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Je([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Je([Ut.points,Ut.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Je([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Je([Ut.common,Ut.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Je([Ut.sprite,Ut.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Je([Ut.common,Ut.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Je([Ut.lights,Ut.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};yh.physical={uniforms:Je([yh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var sr=(1+Math.sqrt(5))/2,Lr=1/sr,lb=[new et(-sr,Lr,0),new et(sr,Lr,0),new et(-Lr,0,sr),new et(Lr,0,sr),new et(0,sr,-Lr),new et(0,sr,Lr),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)];var cb=new Float32Array(16),hb=new Float32Array(9),ub=new Float32Array(4);var fb={[ml]:gl,[yl]:_l,[xl]:bl,[us]:vl,[gl]:ml,[_l]:yl,[bl]:xl,[vl]:us};var Ps=new et;function wn(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ps.copy(t),Ps[n]=0,Ps.normalize();let l=.5*o/(o+a),h=1-Ps.angleTo(i)/c;return Math.sign(Ps[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ti=class i extends ni{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new et,l=new et,h=new et(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new et,v=.5/o;for(let y=0,_=0;y<u.length;y+=3,_+=2)switch(c.fromArray(u,y),l.copy(c),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[y+0]=h.x*Math.sign(c.x)+l.x*s,u[y+1]=h.y*Math.sign(c.y)+l.y*s,u[y+2]=h.z*Math.sign(c.z)+l.z*s,f[y+0]=l.x,f[y+1]=l.y,f[y+2]=l.z,Math.floor(y/m)){case 0:x.set(1,0,0),d[_+0]=wn(x,l,"z","y",s,n),d[_+1]=1-wn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[_+0]=1-wn(x,l,"z","y",s,n),d[_+1]=1-wn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[_+0]=1-wn(x,l,"x","z",s,t),d[_+1]=wn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),d[_+0]=1-wn(x,l,"x","z",s,t),d[_+1]=1-wn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),d[_+0]=1-wn(x,l,"x","y",s,t),d[_+1]=1-wn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[_+0]=wn(x,l,"x","y",s,t),d[_+1]=1-wn(x,l,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Dr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new se,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=xh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=xh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function xh(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ae(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function vh(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,b=a.length;_<b;_++){let M=a[_],w=i.attributes[M];c[M]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let A=i.morphAttributes[M];A&&(l[M]||(l[M]=[]),A.forEach((R,E)=>{let L=new R.array.constructor(R.count*R.itemSize);l[M][E]=new R.constructor(L,R.itemSize,R.normalized)}))}let d=t*.5,m=Math.log10(1/t),x=Math.pow(10,m),v=d*x;for(let _=0;_<s;_++){let b=n?n.getX(_):_,M="";for(let w=0,A=a.length;w<A;w++){let R=a[w],E=i.getAttribute(R),L=E.itemSize;for(let D=0;D<L;D++)M+=`${~~(E[u[D]](b)*x+v)},`}if(M in e)h.push(e[M]);else{for(let w=0,A=a.length;w<A;w++){let R=a[w],E=i.getAttribute(R),L=i.morphAttributes[R],D=E.itemSize,P=c[R],G=l[R];for(let N=0;N<D;N++){let H=u[N],nt=f[N];if(P[nt](o,E[H](b)),L)for(let B=0,X=L.length;B<X;B++)G[B][nt](o,L[B][H](b))}}e[M]=o,h.push(o),o++}}let y=i.clone();for(let _ in i.attributes){let b=c[_];if(y.setAttribute(_,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),_ in l)for(let M=0;M<l[_].length;M++){let w=l[_][M];y.morphAttributes[_][M]=new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)}}return y.setIndex(h),y}var rn=i=>i/.9,_h=i=>i/.81,le=i=>i*.9;var Ai={units:"m",coordinateUnits:"scene",unitsPerMetre:.9};var sn=new Map;function Se(i){if(!/^[a-z][a-z0-9-]*$/.test(i.id)||sn.has(i.id)||!i.name||!i.tab||!i.build||!i.dimensions)throw Error("Invalid asset type");sn.set(i.id,Object.freeze(i))}function Mh(i){Se({...i,extension:!0})}var Sh="asset-maker/1";function Pl(i,t={}){let e=sn.get(i);if(!e)throw Error("Unknown asset type: "+i);let n={type:i,finish:e.fixed?e.finish:t.finish||e.finish,color:e.fixed?e.color:t.color||e.color};if(![n.finish,n.color].every(m=>/^#[0-9a-f]{6}$/i.test(m)))throw Error("Invalid paint colour");if(e.seed!==void 0){if(t.pattern!==void 0){if(!e.patterns?.includes(t.pattern))throw Error("Invalid paint pattern");n.pattern=t.pattern}n.seed=t.seed??e.seed,n.wear=t.wear??e.wear??.55;for(let[m,x]of Object.entries(e.fields??{})){let v=t[m]??x.default;if(!x.choices.includes(v))throw Error("Invalid "+x.label);n[m]=v}if(!Number.isSafeInteger(n.seed)||n.seed<0||n.seed>999999||!Number.isFinite(n.wear)||n.wear<0||n.wear>1)throw Error("Invalid variation or weathering")}else if(!e.fixed&&(n.power=t.power??1,!Number.isFinite(n.power)||n.power<.1||n.power>4))throw Error("Invalid light power");let r=n.pattern||e.fields?i+"-"+n.seed:i,s=typeof e.dimensions=="function"?e.dimensions(n):e.dimensions,[o,a,c]=s.map(le),[l,h]=e.footprint?.(n)??[e.base,e.base],u=le(l/2),f=le(h/2),d=(m,x)=>[[[[-m,-x],[m,-x],[m,x],[-m,x],[-m,-x]]]];return{category:"prop",assetId:r,seed:n.seed??0,generatorVersion:Sh,record:n,silhouette:{...Ai,id:r,width:o,depth:c,height:a,layers:{plot:d(u,f),footprint:d(u,f),canopy:d(o/2,c/2)},...e.plan?.(n)}}}function wh(i,t){if(i===t)return!0;if(!i||!t||typeof i!="object"||typeof t!="object"||Array.isArray(i)!==Array.isArray(t))return!1;let e=Object.keys(i);return e.length===Object.keys(t).length&&e.every(n=>Object.prototype.hasOwnProperty.call(t,n)&&wh(i[n],t[n]))}function ko(i){try{return i?.category==="prop"&&i.generatorVersion===Sh&&wh(i,Pl(i.record.type,i.record))}catch{return!1}}function zo(){return{format:"asset-maker",version:1,items:[...sn.values()].flatMap(t=>(t.examples??[{}]).map(e=>({asset:Pl(t.id,e),bookmarked:!1})))}}function bh({record:i}){let{name:t,label:e}=sn.get(i.type);return e?e(i)+" #"+i.seed:i.pattern?t.split(" ")[0]+" "+i.pattern+" #"+i.seed:t}function Eh(i){return[...new Set([...sn.values()].map(t=>t.tab))].map(t=>({slug:t.toLowerCase().replaceAll(" ","-"),name:t,items:i.items.filter(e=>sn.get(e.asset.record.type).tab===t).map(e=>({...e,label:bh(e.asset),title:bh(e.asset)})).sort((e,n)=>Number(n.bookmarked)-Number(e.bookmarked))}))}function I0(i){let t=i.type.startsWith("lantern"),e=i.type==="lantern-heritage",n=i.type==="street-t",r=new qt,s=[],o=[],a=new ge({color:i.finish,metalness:.58,roughness:.3}),c=new ge({color:"#fff5d7",emissive:i.color,emissiveIntensity:0,roughness:.25}),l=new Cs({color:"#ffe9bc",transparent:!0,opacity:.29,side:je,roughness:.16,metalness:.1,depthWrite:!1});function h(R,E,L=0,D=0,P=0){let G=new Ie(R,E);return G.position.set(L,D,P),G.castShadow=E===a,G.receiveShadow=!0,r.add(G),G}let u=(R,E,L,D,P=24)=>h(new de(R,E,L,P),a,0,D);function f(R,E,L=.025){let D=new et(...R),P=new et(...E),G=h(new de(L,L,D.distanceTo(P),12),a);return G.position.copy(D).add(P).multiplyScalar(.5),G.quaternion.setFromUnitVectors(new et(0,1,0),P.sub(D).normalize()),G}function d(R,E=.055){h(new Vn(new Dn(R.map(L=>new et(...L))),28,E,10,!1),a)}function m(R,E,L,D){s.push({position:[R*.9,E*.9,L*.9],color:i.color,intensity:(D?600:36)*i.power,distance:(D?34:9)*.9,street:D})}let x=new ge({color:e?"#bc8c52":t?"#bba271":"#a1adb4",metalness:.72,roughness:.33}),v=new ge({color:"#171b20",roughness:.64});function y(R,E=a,L=24){return h(new tr(R.map(([D,P])=>new Lt(P,D)),L),E)}function _(R,E,L=.016,D=x){return h(new de(E,E,L,24),D,0,R)}function b(R,E,L,D,P,G,N=a,H=.006){return h(new Ti(R,E,L,1,H),N,D,P,G)}function M(R,E,L){h(new de(.027,.027,.006,16),x,R,E+.003,L),h(new de(.018,.018,.022,6),a,R,E+.016,L)}if(t){let N=function(H,nt,B,X,Y=a,q=!1){h(new de(nt,H,X,L,1,q,Math.PI/L),Y,0,E+B+X/2)},R=e?3.1:2.55,E=R-(e?.91:.72);y([[0,0],[0,.198],[.024,.198],[.034,.185],[.05,.178],[.064,.158],[.12,.126],[.21,.098],[.32,.087],[.34,.1],[.365,.1],[.38,.079],[.405,.069],[E-.22,.046],[E-.18,.067],[E-.15,.067],[E-.13,.054],[E-.1,.056],[E-.055,.101],[E,.137],[E,0]]);for(let[H,nt]of[[.042,.184],[.354,.103],[.398,.078],[E-.17,.07],[E-.059,.102]])_(H,nt,.011);if(e)for(let H=0;H<12;H++){let nt=H*Math.PI/6;f([.067*Math.sin(nt),.41,.067*Math.cos(nt)],[.046*Math.sin(nt),E-.21,.046*Math.cos(nt)],.005)}let L=e?6:4,D=e?.18:.217,P=e?.263:.23,G=e?.55:.43;N(.126,D+.022,-.045,.053),N(D+.022,D+.022,.008,.014,x),N(D+.012,D+.012,.022,.029),N(D-.005,P-.005,.05,G-.05,e?l:c,!0);for(let H=0;H<L;H++){let nt=(2*H+1)*Math.PI/L,B=(X,Y)=>[X*Math.sin(nt),E+Y,X*Math.cos(nt)];f(B(D,.038),B(P,G),e?.012:.016),e&&f(B(.293,G+.065),B(.066,G+.231),.008)}if(e){_(E+.096,.045,.092,v);for(let H=0;H<4;H++)_(E+.071+H*.018,.049,.008);y([[E+.14,0],[E+.14,.032],[E+.207,.046],[E+.257,.081],[E+.31,.09],[E+.35,.08],[E+.38,.058],[E+.397,0]],c)}else N(D+.016,P+.016,G-.085,.017),N(D+.018,P+.018,.102,.013,x);N(P+.008,P+.01,G-.009,.04),N(P+.032,P+.032,G+.031,.012,x),N(P+.046,P+.046,G+.043,.022),e?(N(.303,.063,G+.065,.167),_(R-.116,.067,.026,a),_(R-.098,.05,.012),h(new wi(.041,16,10),a,0,R-.053),u(.004,.022,.025,R-.0125)):(N(.29,.145,G+.065,.088),N(.145,.145,G+.153,.047,v),N(.175,.175,G+.2,.014,x),N(.19,.045,G+.214,.076)),m(0,E+.29,0,!1)}else{b(.48,.048,.48,0,.024,0,a,.014);for(let E of[-.186,.186])for(let L of[-.186,.186])M(E,.048,L);let R=n?6.84:7.54;y([[.048,0],[.048,.157],[.088,.157],[.109,.124],[1.34,.113],[1.382,.1],[1.4,.087],[R,.055],[R,0]]),_(.105,.131,.014,v),_(1.34,.116,.02),b(.113,.424,.017,0,.748,.112,v),b(.102,.407,.018,0,.748,.119);for(let E of[.58,.916])b(.015,.015,.01,0,E,.129,x);if(n){u(.079,.056,.14,6.86);for(let E of[6.46,6.655])f([-.194,E,0],[.194,E,0],.03),_(E,.071,.059);d([[-1.56,8.19,0],[-.78,8.036,0],[0,7.986,0],[.78,8.036,0],[1.56,8.19,0]],.038);for(let E of[-1,1]){d([[E*.18,6.346,0],[E*.194,6.72,0],[E*.318,7.26,0],[E*.72,7.815,0],[E*1.29,8.108,0],[E*2.24,8.38,0]],.051),f([E*1.93,8.293,0],[E*2.22,8.375,0],.074);let L=h(new wi(1,28,14),a,E*2.676,8.431);L.scale.set(.687,.146,.271),L.rotation.z=E*.103;let D=h(new wi(1,24,10),x,E*2.737,8.36);D.scale.set(.506,.077,.234),D.rotation.z=E*.103;let P=h(new wi(1,24,10),c,E*2.737,8.331);P.scale.set(.467,.078,.209),P.rotation.z=E*.103,m(E*2.737,8.233,0,!0)}}else{_(7.41,.069,.26),d([[0,7.48,0],[0,7.8,0],[.039,7.95,0],[.16,8.071,0],[.342,8.13,0],[2.205,8.407,0]],.049),f([1.879,8.359,0],[2.218,8.409,0],.072),b(1.4,.133,.453,2.667,8.425,0,a,.063),b(1.35,.027,.446,2.689,8.378,0,x),b(1.045,.047,.401,2.829,8.351,0,v,.021);for(let E of[-.088,.088])b(.951,.028,.15,2.83,8.321,E,c,.012);for(let E=0;E<11;E++)b(.024,.068,.34,2.409+E*.083,8.508,0,a);for(let E of[2.347,3.308])for(let L of[-.222,.222])b(.069,.093,.019,E,8.395,L,x);u(.043,.065,.117,8.541).position.x=2.211,m(2.83,8.287,0,!0)}}let w=new Map;for(let R of r.children){R.updateMatrix();let E=R.geometry.applyMatrix4(R.matrix);w.has(R.material)||w.set(R.material,[]),w.get(R.material).push(E.index?E.toNonIndexed():E)}r.clear();for(let[R,E]of w)h(Dr(E),R);r.scale.setScalar(.9),r.userData.assetMaker=!0;function A(R){c.emissiveIntensity=R?(t?5:16)*i.power:0;for(let E of o)E.visible=R,E.intensity=E.userData.power}return{root:r,emitters:s,glow:c,lights:o,setLighting:A}}for(let i of[{id:"lantern-heritage",name:"Heritage lantern",dimensions:[.8,3.1,.8],base:.42,finish:"#57402d",color:"#ffcb81"},{id:"lantern-garden",name:"Garden lantern",dimensions:[.65,2.55,.65],base:.42,finish:"#253c38",color:"#ffdaa2"},{id:"street-l",name:"L-arm street light",dimensions:[6.9,8.6,.7],base:.52,finish:"#343f49",color:"#fff0d1"},{id:"street-t",name:"T-arm street light",dimensions:[6.9,8.6,.7],base:.52,finish:"#26343d",color:"#fff0d1"}])Se({...i,tab:"Lighting",build:I0});var P0={Stars:["2257ae fffbec","b42639 ffeab2","147a94 fff4ce","633caf ffffef"],Dots:["fff0bb ed5294","1b887e ffd359","fc9960 852565","ec75a3 fff3ce"],Split:["ffc01d cd311b","ff9532 105591","3ab6bd e84927","f5da44 167062"],Patina:["b12724 285894","e58c21 234e6b","197088 ffad37","da6344 28898b"],Mint:["38c5ab ffe8be","19a599 ffda68","58bcd4 fff4dd","6cc68f 225987"]},Ah=Object.keys(P0);var Ci=512,Nr=1024,Th,Ur;function L0(i){if(i===Th)return Ur;Th=i,Ur=new Uint8Array(Ci*Nr*3);function t(n,r){let s=Math.imul(n,1597334677)^Math.imul(r,3812015801)^Math.imul(i+1,1013904223);return s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}function e(n,r,s){let o=n%s/s,a=r%s/s,c=Math.floor(n/s),l=Math.floor(r/s),h=(c+1)%(Ci/s);return(1-a)*(t(c,l)*(1-o)+t(h,l)*o)+a*(t(c,l+1)*(1-o)+t(h,l+1)*o)}for(let n=0,r=0;n<Nr;n++)for(let s=0;s<Ci;s++){let o=t(s,n),a=e(s,n,64),c=e(s,n/8,8),l=.32*a+.31*e(s,n,16)+.22*e(s,n,4)+.15*o;Ur[r++]=255*o,Ur[r++]=255*l,Ur[r++]=127*(a+c)}return Ur}function D0(i,t,e,n){let r=Math.round(2*Math.PI*e/(.055+.007*(t%4))),s=Ci/r,o=380/(n-.35)*2*Math.PI*e/r,a=217+t%35,c=265+t%85;return(l,h)=>{if(h<120||h>500)return!1;if(i==="Split"||i==="Mint"||i==="Patina")return h>c+Math.sin(l*4*Math.PI/Ci)*2;let u=Math.round((h-a)/o);if(Math.abs(u)>1)return!1;let f=(l/s+(i==="Dots"&&u!==0?.5:0))%1-.5,d=(h-a)/o-u;if(i==="Dots")return f*f+d*d<.066;let m=Math.abs(Math.atan2(f,d)),x=Math.abs((m+Math.PI/5)%(2*Math.PI/5)-Math.PI/5);return Math.hypot(f,d)*(Math.cos(x)+3.078*Math.sin(x))<.45}}function U0({finish:i,color:t,seed:e,wear:n,pattern:r},s,o){let a=r&&D0(r,e,s,o),c=new Uint8ClampedArray(Ci*Nr*4),l=L0(e),h=[i,t,"#48484a"].map(m=>[1,3,5].map(x=>parseInt(m.slice(x,x+2),16))),u=[104,51,28],f=[157,120,87];for(let m=0,x=0,v=0;m<Nr;m++){let y=h[m<512?0:m<832?1:2],_=.93-n*(.38+Math.max(0,1-m/96)*.15);for(let b=0;b<Ci;b++){let M=a&&a(b,m)?h[1]:y,w=l[v++]/255,A=l[v++]/255-_,R=.89+.18*w+n*.24*(l[v++]/127-1.25),E=Math.min(1,Math.max(0,A*36));for(let L=0;L<3;L++){let D=A>.046?u[L]*(.55+w):f[L];c[x++]=(M[L]+E*(D-M[L]))*R}c[x++]=255}}let d=new $e(new Uint8Array(c.buffer),Ci,Nr);return d.colorSpace=ae,d.wrapS=pn,d.generateMipmaps=!0,d.minFilter=yn,d.magFilter=gn,d.needsUpdate=!0,d}function N0(i,t,e,n){let r=[],s=i.seed%3,o=!!i.pattern,a=w=>Math.floor(i.seed/w)%4,c=new et(0,1,0),l=new et;function h(w,A=0,R=32,E=c,L=l,D=!1){let P=w.map(q=>new Lt(...q)),G=new tr(P,R),{uv:N}=G.attributes,H=0,nt=P.map((q,F)=>F?H+=q.distanceTo(P[F-1]):0),B=[5,261,421][A],X=[246,150,86][A],Y=Math.min(X/H,256/(2*Math.PI*Math.max(t*.65,...w.map(q=>q[0]))));for(let q=0;q<N.count;q++)N.setY(q,(B+nt[q%P.length]*Y)/512);if(o&&A===0)for(let q=0;q<N.count;q++){let F=P[q%P.length].y,j=D?F<.105?10+110*F/.105:120+380*(F-.105)/(e-.35):12+94*nt[q%P.length]/H;N.setY(q,j/Nr)}G.applyQuaternion(new en().setFromUnitVectors(c,E)).translate(...L.toArray()),r.push(G)}function u(w,A,R,E,L=6){let D=new de(E*.94,E,E*1.18,L),P=D.attributes.uv;for(let G=0;G<P.count;G++)P.setY(G,(430+P.getY(G)*60)/512);D.translate(0,R+E*.55,0).applyQuaternion(new en().setFromUnitVectors(c,w)).translate(...A.toArray()),r.push(D)}let f=t+.053,d=e-.245,m=o?.066+.038*a(3):n===1?.19:.066;h([[0,0],[f-.008,0],[f,.009],[f,.037],[f-.009,.045],[t+.017,.045],[t,.105],[t,d],[0,d]],0,32,c,l,!0);function x(w,A,R){h([[t-.005,w-.045],[t+.012,w-.016],[f-.006,w-.016],[f,w-.01],[f,w+.012],[f-.006,w+.018],[t+.01,w+.018],[t-.003,w+.042]],A);for(let E=0;E<R;E++){let L=(E+.5)*2*Math.PI/R;u(c,new et(Math.sin(L)*(t+.031),0,Math.cos(L)*(t+.031)),w+.017,.014)}}x(m,n===1?1:0,o?6+2*a(12):8),x(d-.015,1,8);let v=o?a(48)>1:n===1||s===2;if(h([[t-.01,d],[t+.022,d],[t+.028,d+.011],[t+.025,d+.025],[t+.012,d+.032],[t*.96,d+(v?.105:.06)],[t*.78,d+(v?.147:.096)],[t*.45,e-.083],[.056,e-.078],[.055,e-.056],[.047,e-.05],[0,e-.05]],1),u(c,l,e-.05,.05/1.14,5),o?a(192)===0&&!["Dots","Stars"].includes(i.pattern):n===2||s===1)for(let w=0;w<16;w++){let A=w*Math.PI/8;h([[.001,.12],[.009,.145],[.009,.448],[.001,.476]],0,6,c,new et(t*Math.sin(A),0,t*Math.cos(A)))}function y(w,A,R){let E=new et(Math.sin(w),0,Math.cos(w)),L=new et(0,d-.19+s*.012,0),D=t+.079,P=(G,N)=>h(G,N,24,E,L);P([[A*1.08,.025],[A,t+.01],[A*.88,t+.027],[A*.88,D-.029],[A,D-.026],[A,D-.014],[A*.89,D-.01]],0),R?P([[A*.89,D-.011],[A*.89,D+.012],[A*.82,D+.019],[A*.68,D+.019],[A*.64,D+.012],[A*.64,t+.004],[0,t+.004]],2):(P([[A*.82,D-.014],[A*1.02,D-.005],[A*1.02,D+.023],[A*.96,D+.032],[A*.65,D+.047],[A*.48,D+.049],[A*.46,D+.056],[0,D+.056]],1),u(E,L,D+.055,A*.33,5))}y(0,t*.28+.069,s===2);for(let w of[-1,1])y(w*Math.PI/2,t*.18+.046,!1);let _=new ge({map:U0(i,t,e),roughness:.47+.38*i.wear,metalness:.28});_.addEventListener("dispose",()=>_.map.dispose());let b=new Ie(Dr(r),_);b.castShadow=b.receiveShadow=!0;let M=new qt;return M.add(b),M.scale.setScalar(.9),{root:M,emitters:[],lights:[],setLighting(){}}}for(let[i,t,e,n,r,s,o,a]of[["municipal","Municipal red",.135,1.04,0,"#b51e22","#303c50",0],["coastal","Coastal teal",.145,1.02,1,"#169990","#efe3bd",5],["heritage","Fluted heritage",.154,1.06,2,"#444e55","#bfa05c",7],["industrial","Industrial yellow",.218,1.05,0,"#edab22","#a62921",3],["foundry","Foundry blue",.247,1.06,2,"#245891","#d3d3be",4]])Se({id:"hydrant-"+i,name:t,tab:"Fire Hydrants",patterns:Ah,finish:s,color:o,seed:a,base:2*(e+.053),dimensions:[2*(e+.17),n,2*(e+.19)],build:c=>N0(c,e,n,r)});var ye=512,Un=ye-1,Ll=i=>Math.min(1,Math.max(0,i)),Ls;function F0(){let i=new Float32Array(ye*ye*4);function t(n,r){let s=Math.imul(n+17,1597334677)^Math.imul(r,3812015801);return s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}function e(n,r,s,o=s){let a=Math.floor(n/s),c=Math.floor(r/o),l=n/s-a,h=r/o-c,u=(a+1)%(ye/s),f=(c+1)%(ye/o);return(1-h)*((1-l)*t(a,c)+l*t(u,c))+h*((1-l)*t(a,f)+l*t(u,f))}for(let n=0,r=0;n<ye;n++)for(let s=0;s<ye;s++){let o=t(s,n),a=e(s,n,64),c=e(s,n,8);i[r++]=o,i[r++]=.31*a+.25*e(s,n,16)+.19*c+.15*e(s,n,2)+.1*o,i[r++]=.52*a+.31*e(s,n,4,128)+.17*e(s,n,2,32),i[r++]=0}for(let n=0;n<135;n++){let r=t(n,1)*ye,s=t(n,2)*ye,o=t(n,3)*Math.PI,a=6+Math.floor(88*t(n,4)**3);for(let c=0;c<a;c++){let l=Math.floor(r+c*Math.cos(o))&Un,h=Math.floor(s+c*Math.sin(o))&Un,u=4*(h*ye+l)+3;i[u]=Math.min(1,c/4,(a-c)/4)*(.55+.45*t(n,c)),n%7===0&&(i[4*((h+3&Un)*ye+l)+3]=.65*i[u])}}return i}function Dl(i,t=!1){let e=new $e(new Uint8Array(i.buffer),ye,ye);return t&&(e.colorSpace=ae),e.wrapS=e.wrapT=pn,e.generateMipmaps=!0,e.minFilter=yn,e.magFilter=gn,e.needsUpdate=!0,e}function O0({seed:i,wear:t},e){Ls??=F0();let n=ye*ye,r=()=>new Uint8ClampedArray(n*4),s=e==="paint",o=e==="paper",a=r(),c=r(),l=new Float32Array(n),h=new Float32Array(n),u=new Float32Array(n),f=i*73&Un,d=i*137&Un;for(let v=0,y=0;v<ye;v++)for(let _=0;_<ye;_++,y++){let b=4*((v+d&Un)*ye+(_+f&Un)),M=Ls[b]-.5,w=Ls[b+1],A=Ls[b+2]-.5,R=Ls[b+3],E=s?Ll((w-.91+.32*t)*44+R*t*21):0,L=s?Ll((w-.98+.32*t)*34):0,D=Ll((A-.38+.32*t)*5),P=o?Math.sin(_*.94)*.014:0;h[y]=.96+M*(o?.13:.085)-A*t*(o?.16:.44)-D*t*(o?.09:.24)+P+R*.1,u[y]=E+L,l[y]=P+M*(o?.14:s?.055:.022)+w*.12-E*.18+L*M*.33,a[4*y]=255,a[4*y+1]=255*((o?.86:s?.33:.27)+M*.08+A*.14+t*.17-E*.08+L*.38),a[4*y+2]=s?255*(.54+.4*E-.88*L):0,a[4*y+3]=255}for(let v=0,y=0;v<ye;v++)for(let _=0;_<ye;_++,y++)c[4*y]=128+165*(l[v*ye+(_-1&Un)]-l[v*ye+(_+1&Un)]),c[4*y+1]=128+165*(l[(v-1&Un)*ye+_]-l[(v+1&Un)*ye+_]),c[4*y+2]=c[4*y+3]=255;let m=Dl(c),x=Dl(a);return v=>{let y=[1,3,5].map(b=>parseInt(v.slice(b,b+2),16)),_=r();for(let b=0;b<n;b++){let M=u[b],w=Math.max(0,M-1),A=1-Math.min(1,M),R=1-w-A,E=h[b];_[4*b]=(y[0]*A+R*178+w*139)*E,_[4*b+1]=(y[1]*A+R*170+w*63)*E,_[4*b+2]=(y[2]*A+R*155+w*28)*E,_[4*b+3]=255}return{map:Dl(_,!0),normalMap:m,roughnessMap:x,metalnessMap:x,roughness:1,metalness:s?1:0}}}function Ch(i){let t;return e=>{let n;switch(e){case"paint":case"stripe":case"film":case"paper":t??=O0(i,e==="stripe"?"paint":e),n=t(e==="stripe"?i.color:i.finish);break;case"steel":n={color:"#b0b6ba",metalness:.89,roughness:.29+.24*i.wear};break;case"lid":n={color:i.color,metalness:.38,roughness:.42+.19*i.wear};break;case"tape":n={color:i.color,roughness:.37};break;case"tie":n={color:i.color,roughness:.31};break;case"label":n={roughness:.82};break;default:throw Error("Unknown surface "+e)}let r=new ge({name:e,vertexColors:!0,side:je,...n});return r.addEventListener("dispose",()=>{r.map?.dispose(),r.normalMap?.dispose(),r.roughnessMap?.dispose()}),r}}var Ke=Math.PI*2,Xt=(i,t,e=t[0])=>({label:i,choices:t,default:e});function Qe(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Ye(i,t,e,n=!1){let r=[],s=[],o=[],a=i+1;for(let l=0;l<=t;l++)for(let h=0;h<=i;h++){let u=h/i,f=l/t,[d,m,x,v=u,y=f]=e(u,f,h,l);if(r.push(d,m,x),s.push(v,y),h&&l){let _=l*a+h-a-1,b=_+1,M=b+a,w=_+a;o.push(_,b,w,b,M,w)}}let c=new se;if(c.setAttribute("position",new Bt(r,3)),c.setAttribute("uv",new Bt(s,2)),c.setIndex(o),c.computeVertexNormals(),n){let l=c.attributes.normal,h=new et,u=new et;for(let f=0;f<=t;f++){let d=f*a,m=d+i;h.fromBufferAttribute(l,d).add(u.fromBufferAttribute(l,m)).normalize(),l.setXYZ(d,h.x,h.y,h.z),l.setXYZ(m,h.x,h.y,h.z)}}return c}function Rh(i,t=48,e,n=!1){let r=Math.max(1,Math.round(Ke*Math.max(...i.map(s=>s[0]))));return Ye(t,i.length-1,(s,o,a,c)=>{let[l,h]=i[c],u=s*Ke,f=e?e(u,h,l):l,d=f*Math.sin(u),m=f*Math.cos(u);return n?[d,h,m,d,m]:[d,h,m,s*r,h]},!0)}function on(i){let t=new qt,e=new Map,n=Ch(i);function r(u,f,d=16777215){let m=new zt(d),x=new Float32Array(f.attributes.position.count*3);for(let v=0;v<x.length;v+=3)m.toArray(x,v);return f.setAttribute("color",new Ae(x,3)),e.has(u)||e.set(u,[]),f.index||(f=vh(f,1e-5)),e.get(u).push(f),f}function s(u,f,d,m=0,x){let[v,y,_]=f,b=m?new Ti(v,y,_,1,m):new ni(v,y,_),{uv:M,position:w}=b.attributes;for(let A=0;A<6;A++)for(let R=A*M.count/6;R<(A+1)*M.count/6;R++)M.setXY(R,A<2?w.getZ(R)+d[2]:w.getX(R)+d[0],A===2||A===3?w.getZ(R)+d[2]:w.getY(R)+d[1]);return r(u,b.translate(...d),x)}function o(u,f,d,m){return r(u,Rh(f,d,m))}function a(u,f,d){return r(u,Rh(f,d,null,!0))}function c(u,f,d,m,x,v=12){let y=new et(...d),_=new et(...m),b=_.clone().sub(y),M=new de(f,f,b.length(),v);return M.applyQuaternion(new en().setFromUnitVectors(new et(0,1,0),b.normalize())),r(u,M.translate(...y.lerp(_,.5).toArray()),x)}function l(u,f,d,m){let x=new Dn(d.map(v=>new et(...v)));return r(u,new Vn(x,d.length*3,f,8),m)}function h(){for(let[u,f]of e){let d=new Ie(f.length===1?f[0]:Dr(f),n(u));d.name=d.material.name,d.castShadow=d.receiveShadow=!0,t.add(d)}return t.scale.setScalar(.9),{root:t,emitters:[],lights:[],setLighting(){}}}return{add:r,box:s,turn:o,disc:a,rod:c,tube:l,finish:h}}var or=1.56,ar=-.26,Ih=.29;function B0(i){let{add:t,box:e,rod:n,tube:r,finish:s}=on(i),o=(l,h,u=.006,f)=>e("paint",l,h,u,f),a=i.body==="Braced";o([2.02,.12,1.34],[0,.116,0]);for(let l of[-1,1]){let h=.651*l,u=l>0?1.29:or;o([2,u-.14,.029],[0,(u+.14)/2,h]),o([2.01,.049,.02],[0,.157,h+l*.014],.005,11907239),o([2.08,.082,.062],[0,u-.041,h]),o([2.03,.022,.035],[0,u-.11,h+l*.013],.005,11843757),o([.03,or-.14,.42],[l*.985,(or+.14)/2,-.45]);for(let f of[-.014,.014])t("paint",Ye(1,1,(d,m)=>[l*.985+f,.14+m*(or-.14-.27*d),-.25+.908*d,d,m]),l*f>0?16777215:6318951);o([.06,.079,.96],[1.008*l,-.036,.47]).rotateX(Ih).translate(0,or,ar),o([.06,.079,.43],[1.008*l,or-.04,-.454]);for(let f of[-1,1])o([.094,.062,.195],[l*.9,.031,f*.53]),o([.132,.44,.018],[l*.911,.652,f*.671]),a&&o([.046,u-.19,.04],[f*.61,(u+.12)/2,h+l*.027]);for(let f of[.508,.795])o([.168,.032,1.34],[l*1.062,f,0]);o([.029,.28,1.33],[l*1.13,.652,0]);for(let f of[-1,1]){o([.027,.408,.11],[l*1.006,.65,f*.56]);for(let d of[.47,.84])n("steel",.014,[l*1.016,d,f*.56],[l*1.03,d,f*.56])}o([.04,1.12,.055],[l*.986,.714,.63]);for(let f of[.065,.923])o([.041,.108,.085],[l*f,1.552,ar]),n("steel",.029,[l*f-.047,1.596,ar],[l*f+.047,1.596,ar]);o([.023,.092,.108],[l*1.009,1.166,.659])}o([2.04,.037,.408],[0,or-.015,-.463]),n("steel",.015,[-1.052,1.161,.701],[1.052,1.161,.701],8883847),n("steel",.017,[-1.036,1.596,ar],[1.036,1.596,ar]);for(let l of[-1,1]){let f=function(m){m.rotateX(h?-1.81:Ih).translate(u,1.596,ar)},d=function(m,x,v=.009,y){f(e("lid",m,x,v,y))},h=i.lids==="Both open"||i.lids===(l>0?"Right open":"Left open"),u=l*.513;d([1.008,.035,.983],[0,0,.477]);for(let m of[-1,1])d([.031,.033,.964],[.482*m,-.025,.477]),d([1.006,.031,.027],[0,-.025,.476+m*.477]);for(let m of[-1,1])d([.027,.048,.98],[.487*m,.009,.477]),d([1.006,.046,.027],[0,.007,.476+m*.477]);for(let m=-3;m<=3;m++){d([.049,.059,.823],[m*.132,-.035,.465],.008,12106944);let x=e("lid",[.065,.057,.85],[m*.132,.032,.464],.012),v=x.attributes.position;for(let y=0;y<v.count;y++){let _=v.getZ(y),b=v.getY(y);v.setY(y,b*Math.min(1,Math.max(.25,(_-.025)*15),Math.max(.25,(.91-_)*15))),b>.04&&v.setZ(y,_+(_<.4?.058:-.058))}f(x)}f(r("steel",.011,[[-.13,.038,.809],[-.13,.088,.818],[-.108,.095,.828],[0,.095,.828],[.108,.095,.828],[.13,.088,.818],[.13,.038,.809]],8094084))}let c=s();for(let l of c.root.children){if(l.material.name!=="paint")continue;let{uv:h}=l.geometry.attributes;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*.43,h.getY(u)*.67)}return c}Se({id:"dumpster",name:"Steel dumpster",tab:"Dumpsters",seed:403,wear:.46,finish:"#19613f",color:"#23252b",colors:["Body","Lids"],fields:{lids:Xt("Lids",["Closed","Left open","Right open","Both open"],"Right open"),body:Xt("Front",["Flat","Braced"])},palette:["19633e 26262b","335f43 212323","125044 20262c","306140 353431","204f62 22262b"],examples:[{},{seed:82,lids:"Closed",body:"Braced",wear:.67,finish:"#366949",color:"#302d2a"},{seed:873,lids:"Both open",wear:.24,finish:"#165947"}],dimensions:i=>[2.292,i.lids==="Closed"?1.63:2.54,1.46],footprint:()=>[2.292,1.36],label:i=>i.body+" \xB7 "+i.lids.toLowerCase(),build:B0});var Vo=Xt("Denting",["None","Light","Heavy"],"Light"),Go=i=>i.denting==="None"?"undented":i.denting.toLowerCase()+" dents";function Ho({seed:i,denting:t},e){let n=Qe(i+241),r=t==="Heavy",s=Array.from({length:r?5:2},(o,a)=>({angle:a===0?(n()-.35)*1.45:n()*Ke,level:.23+.54*n(),tilt:n()-.5,width:.34+.45*n(),length:.11+.12*n(),depth:(a===0?1:.4+.45*n())*(r?.095:.037)}));return(o,a)=>{if(t==="None")return 0;let c=0,l=a/e;for(let h of s){let u=Math.atan2(Math.sin(o-h.angle),Math.cos(o-h.angle))/h.width,f=(l-h.level)/h.length+u*h.tilt,d=u*u+f*f;c+=h.depth*(.15*Math.exp(-6*(d-1)**2)-.76*Math.exp(-2*d)-.31*Math.exp(-3*u*u-28*f*f))}return c*Math.max(0,Math.min(1,(l-.09)*9,(.91-l)*9))}}function k0(i){let{turn:t,disc:e,rod:n,tube:r,finish:s}=on(i),o=Ho(i,.75),a=[16,20,24][i.seed%3];e("paint",[[.001,.014],[.202,.014],[.213,.019]],a*7);let c=[[.213,.019]];for(let h=0;h<=44;h++){let u=.024+.696*h/44;c.push([.214+.046*u,u])}c.push([.25,.734],[.247,.744],[.242,.742],[.241,.716]);function l(h,u,f){let d=Math.min(1,Math.max(0,Math.min(u-.083,.666-u)*28));return f+o(h,u)+d*.011*(.5+.5*Math.cos(a*h))**2}t("paint",c,a*7,l);for(let[h,u]of[[.222,.012],[.225,.068],[.25,.682],[.254,.738]])t("steel",[[h-.014,u-.011],[h-.003,u-.012],[h,u-.007],[h,u+.006],[h-.004,u+.011],[h-.014,u+.01]],72);for(let h of[-1,1]){let u=h*.25;for(let f of[-.058,.058])n("steel",.024,[u*.92,.614,f],[u*1.066,.614,f],9146772),n("steel",.009,[u*1.06,.614,f],[u*1.1,.614,f]);r("steel",.008,[[u*1.08,.614,-.058],[u*1.18,.585,-.078],[u*1.21,.53,-.064],[u*1.21,.525,0],[u*1.21,.53,.064],[u*1.18,.585,.078],[u*1.08,.614,.058]])}if(i.lid==="Closed"){t("stripe",[[.258,.711],[.266,.71],[.27,.713],[.27,.72],[.265,.723],[.265,.757],[.26,.772]],80),e("stripe",[[.26,.772],[.227,.779],[.211,.798],[.204,.799],[.198,.796],[.163,.808],[.152,.818],[.145,.818],[.141,.814],[.113,.82],[.001,.821]],80);for(let h of[-.075,.075])n("steel",.021,[h,.816,0],[h,.833,0]);r("steel",.01,[[-.075,.826,0],[-.075,.872,0],[-.06,.884,0],[0,.884,0],[.06,.884,0],[.075,.872,0],[.075,.826,0]])}return s()}Se({id:"garbage-bin",name:"Galvanized bin",tab:"Garbage Bins",seed:127,wear:.36,finish:"#979fa3",color:"#767f84",colors:["Body","Lid"],fields:{lid:Xt("Lid",["Closed","Open"]),denting:Vo},palette:["9fa7ab 858f95","757c80 959ca1","b1b2ad 949996","646b71 485157","868885 b0b5b5"],examples:[{},{seed:319,lid:"Open",denting:"Heavy",wear:.88,finish:"#757c80"},{seed:18,denting:"None",wear:.09,finish:"#b4b6b4",color:"#a4a7a6"}],dimensions:i=>[.63,i.lid==="Closed"?.896:.749,.54],footprint:()=>[.51,.51],label:i=>i.lid+" bin \xB7 "+Go(i),build:k0});var Ul={Small:[.32,.23,.245],Medium:[.5,.36,.36],Large:[.72,.56,.51]},z0=["Good","Torn","Squished"];function Ph(i){let t=Qe(i.seed+60),[e,n,r]=Ul[i.size],s=i.condition==="Torn",o=i.condition==="Squished",a=i.flaps==="Open",c=t()*6.28,l=t()>.5?1:-1,h=Array.from({length:4},()=>a?.28+t()*.94:0),u=s?.24:o?.68:.012;function f(m,x,v){let y=Math.min(1,x/n),_=m/e,b=v/r,M=Math.exp(-((y-.54-_*.18+b*.11)**2)/.009),w=o?.5+.24*_*l-.12*b:1,A=u*(.039*Math.sin(c+_*9+b*7+5*y)-.096*M)*y;return[m+e*(_*A+u*(.11*y*y*l-.064*M*Math.cos(b*5))),x*w+n*u*y*(.056*Math.sin(c+_*6-b*4)+.024*Math.cos(10*b)),v+r*(b*A*2.5+u*.092*M*Math.sin(_*5+c))]}function d(m,x,v,y=!1,_=0){let b=m%2?r:e,M=(m%2?e:r)/2,w=h[m],A=(x-.5)*b,R=v*n,E=M;if(y){let D=s?Math.max(0,1-Math.abs(x-(.33+.19*Math.sin(c+m)))*7):0,P=s?.07*(.5+.5*Math.sin(c+x*423+m*7)):0,G=(r/2-.002)*v*(1-D*(m===0?.8:.43)-P);A*=1-2*.002/b,E+=a?G*Math.cos(w):-G,R=n+(a?G*Math.sin(w):m%2?-.013:0),(a||s)&&(R+=u*n*v*(.085*Math.sin(c+m+x*5)+D*.18))}switch(E+=_,m){case 0:return f(A,R,E);case 1:return f(E,R,-A);case 2:return f(-A,R,-E);case 3:return f(-E,R,A)}}return{w:e,h:n,d:r,open:a,torn:s,panel:d,warp:f}}function V0(i){let{w:t,h:e,d:n,open:r,torn:s,panel:o,warp:a}=Ph(i),{add:c,finish:l}=on(i),h=s?44:16,u=.0032;for(let y=0;y<4;y++){let _=y%2?n:t;if(c("paper",Ye(16,14,(M,w)=>[...o(y,M,w),M*_+y*.27,w*e])),!r&&!s&&y%2)continue;let b=(M,w)=>o(y,M,w,!0);c("paper",Ye(h,7,(M,w)=>[...b(M,w),M*_+y*.27,e+w*n*.5]),y%2?14338231:16777215);for(let M of[-1,0,1])c("paper",Ye(M?7:h,1,(w,A)=>{let[R,E,L]=M?b(M<0?0:1,w):b(w,1);return[R,E-A*u,L,w,A*u]}),9398856)}c("paper",Ye(12,10,(y,_)=>[...a((y-.5)*t,.001,(.5-_)*n),y*t,_*n]),11900788);let f=Math.min(.056,t*.125);for(let y of[1,3])c("tape",Ye(3,5,(_,b)=>o(y,.5+(_-.5)*f/n,.72+.28*b,!1,.0012)));if(!r)for(let y of[0,2])c("tape",Ye(h,3,(_,b)=>{let[M,w,A]=o(y,_,1-(1-b)*f/n,!0);return[M,w+.002,A-(y===0?1:-1)*b*.002]}));function d(y,_,b,M,w,A,R=.0014){c("label",Ye(Math.max(1,Math.ceil(M*16)),Math.max(1,Math.ceil(w*14)),(E,L)=>o(y,_+M*E,b+w*L,!1,R)),A)}let m=3681828;d(0,.079,.182,.171,.014,m);for(let y of[.121,.207])d(0,y-.008,.207,.016,.123,m),c("label",Ye(1,1,(_,b)=>o(0,y+(_-.5)*(.071-.07*b),.321+.062*b,!1,.0014)),m);let x=i.seed%2?0:1,v=Qe(i.seed);d(x,.555,.454,.287,.29,15394007);for(let y=0;y<3;y++)d(x,.578,.688-y*.032,.1+v()*.113,.012,5720638,.002);for(let y=.58;y<.81;){let _=.002+v()*.007;d(x,y,.485,_,.089,m,.002),y+=_+.004+v()*.006}return l()}function G0(i){let{panel:t,w:e,d:n,torn:r}=Ph(i),s=e,o=n,a=0;for(let c=0;c<4;c++)for(let l=0;l<=(r?44:16);l++){let h=l/(r?44:16);for(let[u,f,d]of[t(c,h,1),t(c,h,1,!0),t(c,h,.5)])s=Math.max(s,Math.abs(u)*2),a=Math.max(a,f),o=Math.max(o,Math.abs(d)*2)}return[s+.006,a+.002,o+.006].map(c=>Number(c.toFixed(6)))}Se({id:"cardboard-box",name:"Cardboard box",tab:"Cardboard Boxes",seed:714,wear:.18,finish:"#bf8a52",color:"#ae773c",colors:["Kraft paper","Tape"],fields:{size:Xt("Size",Object.keys(Ul),"Medium"),flaps:Xt("Flaps",["Closed","Open"]),condition:Xt("Condition",z0)},palette:["bf8a52 ac753c","ba8b52 835331","ac7843 d5b06e","c99f6a 9b6f41"],examples:[{},{size:"Small",seed:644,flaps:"Open",condition:"Torn",wear:.73},{size:"Large",seed:79,condition:"Squished",wear:.82},{seed:317,flaps:"Open",finish:"#ad7b47"}],dimensions:G0,footprint:i=>{let[t,,e]=Ul[i.size];return[t,e]},label:i=>[i.size,i.flaps.toLowerCase(),i.condition.toLowerCase()].join(" \xB7 "),build:V0});var Lh={Small:.4,Medium:.59,Large:.79};function Nl({seed:i,size:t,shape:e}){let n=Qe(i+663),r=Lh[t]*(.88+.25*n()),[s,o]={Slumped:[1.22,.83],Stuffed:[1,1.1],Tall:[.79,1.3]}[e];return[r*s,r*o,r*s*(.78+.28*n())]}function H0(i){let{add:t,finish:e}=on(i),n=Qe(i.seed+192),r=Ke*n(),s=(n()-.5)*1.5,o=10+Math.floor(n()*8),a=(.11+n()*.24)*(i.shape==="Slumped"?1.36:1),c=Math.cos(r)*a,l=Math.sin(r)*a,h=Array.from({length:10},()=>({a:n()*Ke,y:.14+.52*n(),width:.24+.44*n(),height:.08+.17*n(),depth:(n()-.32)*.27})),u=Array.from({length:15},()=>({a:n()*Ke,y:.12+.56*n(),slope:n()-.5,width:.016+n()*.034})),f=[[.001,0],[.38,0],[.67,.009],[.78,.044],[.86,.13],[.93,.28],[.9,.42],[.81,.55],[.64,.65],[.39,.73],[.12,.81],[.078,.84]];function d(w,A,R,E){let L=E/5,D=Math.min(f.length-2,Math.floor(L)),P=L-D,[G,N]=f[D],[H,nt]=f[D+1],B=N+(nt-N)*P,X=Ke*w,Y=X+s*B,q=Math.min(1,B/.825)**2,F=G+(H-G)*P,j=.06*Math.sin(3*X+r+B*5)+.033*Math.sin(5*X-8*B)+.018*Math.cos(7*X+r);for(let tt of h){let ht=2*Math.sin((X-tt.a)*.5)/tt.width;j+=tt.depth*Math.exp(-ht*ht-((B-tt.y)/tt.height)**2)}for(let tt of u){let ht=Math.atan2(Math.sin(X-tt.a),Math.cos(X-tt.a));if(Math.abs(ht)>.92)continue;let U=(B-tt.y-tt.slope*ht-.13*ht*ht)/tt.width;j+=.044*Math.exp(-4*ht*ht)*(.45*Math.exp(-((U-1)**2))-Math.exp(-2*U*U))}let K=o*Y+1.3*Math.sin(4*X+r+3*B)+.55*Math.cos(6*X-7*B);F*=1+j+(.012+.145*q)*(Math.sin(K)+.36*Math.sin(2*K+.3));let st=.026*Math.sin(2*X+r)*Math.sin(B*Math.PI/.84);return[c*q+F*Math.sin(X),Math.max(0,B+st),l*q+F*Math.cos(X),w*2,B]}t("film",Ye(112,(f.length-1)*5,d,!0)),t("film",Ye(80,12,(w,A)=>{let R=Ke*w,E=Math.sin(8*R+r+A),L=(.073+.134*A*A)*(1+.26*E+.14*Math.cos(5*R-A));return[c*(1+A*.38)+L*Math.sin(R),.829+A*(.156+.026*Math.cos(3*R)+.015*E),l*(1+A*.38)+L*Math.cos(R),w,A*.12]},!0)),t("tie",Ye(48,10,(w,A)=>{let R=Ke*w,E=.085+.034*Math.sin(A*Math.PI)+.007*Math.cos(3*R+A*3);return[c+E*Math.sin(R),.807+.053*A+.009*Math.sin(R*2),l+E*Math.cos(R)]},!0));let m=e(),x=new Sn;for(let w of m.root.children)w.geometry.computeBoundingBox(),x.union(w.geometry.boundingBox);let v=x.getCenter(new et),y=x.getSize(new et),[_,b,M]=Nl(i);for(let w of m.root.children)w.geometry.translate(-v.x,-x.min.y,-v.z).scale(_/y.x,b/y.y,M/y.z);return m}Se({id:"garbage-bag",name:"Black garbage bag",tab:"Garbage Bags",seed:731,wear:.08,finish:"#111319",color:"#26272d",colors:["Plastic","Tie"],fields:{size:Xt("Size",Object.keys(Lh),"Medium"),shape:Xt("Fill",["Stuffed","Slumped","Tall"])},palette:["101116 23252c","111214 15171b","16181b 303133","090a0d 272830"],examples:[{},{size:"Large",seed:689,shape:"Slumped"},{size:"Small",seed:268,shape:"Tall"},{size:"Large",seed:126,finish:"#090a0d"}],dimensions:Nl,footprint:i=>{let[t,,e]=Nl(i);return[t,e]},label:i=>i.size+" \xB7 "+i.shape.toLowerCase(),build:H0});var Ds={Slim:.067,Standard:.087,Heavy:.111};function W0(i){let{turn:t,disc:e,rod:n,finish:r}=on(i),s=Ds[i.gauge],o=1.02+(s-.087)*2,a=s+.066;e("paint",[[.001,0],[a-.004,0],[a,.004],[a,.021],[a-.004,.026],[s+.01,.026],[s,.036]],48);for(let h=0;h<4;h++){let u=(h%2?1:-1)*(s+.032)*Math.SQRT1_2,f=(h<2?1:-1)*(s+.032)*Math.SQRT1_2;for(let[d,m,x,v]of[[.02,.025,.03,16],[.015,.03,.044,6],[.009,.044,.05,12]])n("steel",d,[u,m,f],[u,x,f],16777215,v)}t("steel",[[s,.03],[s+.007,.036],[s+.007,.041],[s,.047]]);let l=[.03,...{Double:[.69,.742,.793,.845],Wide:[.69,.82],Plain:[]}[i.bands],o-.056];for(let h=1;h<l.length;h++)t(h%2?"paint":"stripe",[[s,l[h-1]],[s,l[h]]]);return t("steel",[[s-.001,o-.06],[s+.002,o-.057],[s+.002,o-.053],[s,o-.052]]),e("paint",[[s,o-.056],[s,o-.04],[s*.97,o-.028],[s*.86,o-.018],[s*.68,o-.009],[s*.4,o-.003],[.001,o]]),r()}Se({id:"pipe-bollard",name:"Pipe bollard",tab:"Bollards",seed:524,wear:.33,finish:"#ffb400",color:"#242429",colors:["Pipe","Bands"],fields:{gauge:Xt("Pipe",["Slim","Standard","Heavy"],"Standard"),bands:Xt("Bands",["Double","Wide","Plain"])},palette:["ffbb00 191b1f","ee351d f9ede1","0085f7 ebfeff","9ee800 252231","ff6413 fcf8ed","eb1763 ffffff"],examples:[{},{seed:53,gauge:"Heavy",bands:"Wide",wear:.83,finish:"#f53819",color:"#fff4db"},{seed:142,gauge:"Slim",bands:"Plain",finish:"#0674da",wear:.06},{seed:198,finish:"#94db06",wear:.57}],dimensions:i=>[2*Ds[i.gauge]+.132,1.02+2*(Ds[i.gauge]-.087),2*Ds[i.gauge]+.132],footprint:i=>Array(2).fill(2*Ds[i.gauge]+.132),label:i=>i.gauge+" pipe \xB7 "+i.bands.toLowerCase(),build:W0});function X0(i){let{turn:t,disc:e,rod:n,finish:r}=on(i),s=Ho(i,.89),o=(l,h,u)=>u+s(l,h),c=[.016,...{Twin:[[.144,.218],[.67,.744]],Center:[[.352,.54]],Triple:[[.1,.14],[.402,.49],[.75,.79]]}[i.stripes].flat(),.874];for(let l=1;l<c.length;l++){let h=c[l-1],u=c[l],f=Math.ceil((u-h)/.019),d=Array.from({length:f+1},(m,x)=>[.285,h+(u-h)*x/f]);t(l%2?"paint":"stripe",d,80,o)}for(let l of[.285,.605])t("paint",[[-.03,.284],[-.019,.288],[-.011,.297],[-.005,.299],[.005,.299],[.011,.297],[.019,.288],[.03,.284]].map(([h,u])=>[u,l+h]),80,o);for(let l of[!1,!0]){let h=[[.28,0],[.289,0],[.294,.005],[.294,.017],[.29,.024],[.284,.026],[.279,.017],[.275,.015]],u=[[.001,.021],[.225,.021],[.238,.027],[.25,.027],[.259,.017],[.281,.017]];t("steel",l?h.map(([f,d])=>[f,.89-d]).reverse():h,80),e("paint",l?u.map(([f,d])=>[f,.89-d]).reverse():u,80)}for(let l of[-1,1]){let h=.173*l,u=l>0?.039:.023;n("steel",u,[h,.865,0],[h,.878,0],10067362,32),n("steel",u*.8,[h,.877,0],[h,.883,0],12893351,6),n("steel",u*.58,[h,.882,0],[h,.884,0],4934475,16),n("steel",.004,[h-u*.52,.884,0],[h+u*.52,.884,0])}return r()}Se({id:"metal-barrel",name:"Steel drum",tab:"Metal Barrels",seed:758,wear:.42,finish:"#16263a",color:"#ffac19",colors:["Body","Stripes"],fields:{stripes:Xt("Stripes",["Twin","Center","Triple"]),denting:Vo},palette:["18283a fbb11e","262627 ff511f","163c3d d8f53c","302439 24e8e7","31242a ffe566","0f2439 fc403d"],examples:[{},{seed:42,stripes:"Center",denting:"Heavy",finish:"#252224",color:"#ff5024",wear:.85},{seed:178,stripes:"Triple",denting:"None",finish:"#163638",color:"#dcff4a",wear:.12}],dimensions:[.65,.89,.65],footprint:()=>[.598,.598],label:i=>i.stripes+" \xB7 "+Go(i),build:X0});var Dh={asymmetry:"Asymmetry",practical:"Practical layout",mix:"Big, medium & small",scale:"Realistic proportions"};function Ue(i){let t=i>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}var q0=[["#ffdb8d","#ad5232","#fff1c9","#be4032","#655049"],["#a9d4bd","#505671","#fff5dc","#e65b55","#315768"],["#ffecd2","#984835","#fff9e8","#227577","#36676c"],["#a7c3d7","#39485e","#fff5df","#e4a132","#394e65"],["#e7ac83","#555366","#fff0d1","#397066","#365857"],["#f4da9b","#925036","#fff3d5","#af3426","#655040"]],Fl=i=>Math.imul(i,2246822507);function Ol(i){let t=i.holes.slice();for(let e of i.blocks.filter(n=>n.name==="Main"||n.base)){let n=t.filter(l=>l.block===e.name&&l.kind==="window"),r=Math.sign(i.yard.door),s=n.find(l=>l.room==="bathroom")||n.filter(l=>l.face==="back"&&l.u*r>0).sort((l,h)=>r*(h.u-l.u))[0];if(!s)continue;t[t.indexOf(s)]={...s,room:"bathroom",w:1.06,h:.8,y:1.43};let o=Math.sign(s.u),a=o>0?"left":"right",c=n.filter(l=>l.face===a);for(let l of c){let h=3+l.w/2-e.d/2;if(o*l.u>=h)continue;let u=o*h;h+l.w/2+.2<=e.d/2&&t.every(d=>d===l||d.block!==e.name||d.face!==a||Math.abs(d.u-u)>=(l.w+d.w)/2+.4)?t[t.indexOf(l)]={...l,u}:t.splice(t.indexOf(l),1)}}return t}function Wo(i,t,e,n=0,r=!1){let s=Ue(t+Math.imul(n,2654435761)),o=j=>j[Math.floor(s()*j.length)],a=Ue(t-Fl(e)),c=i.plan({random:s,pick:o,slot:e,batchRandom:a,seed:t,noFence:r});if(c.apartments||c.station||c.site||c.shop)return r&&(c.fenceStyle="none"),c;let[l,h,u,f,d]=c.colors||q0[o(i.palettes||[0,1,2,3,4,5])],{w:m,d:x,entry:v,entryDepth:y,bay:_,garage:b,parkingSide:M}=c,w=b||(c.parking==="none"?0:3.5),A=c.estateSheds||c.rearWing&&c.yard.shed?19:c.setback?17:15,R=[m+w+5,x+(c.roofForm?A:13)];i.exits&&Object.assign(c,i.exits(c,R));let E=-M*w/2,L=x/2,D=[],P=[];function G(j,K,st,tt,ht,U,J="x"){let pt={name:j,x:K,z:st,w:tt,d:ht,pitch:U,axis:J,h:3.1};return D.push(pt),pt}function N(j,K,st,tt="window",ht=1.45){P.push({block:j.name,face:K,u:st,kind:tt,w:ht,h:tt==="window"?1.26:tt==="garage"?2.4:2.12,y:tt==="window"?.91:0})}let H=G("Main",E,0,m,x,c.pitch),nt=G("Entry",E+v,L+y/2,3.35,y,.82,"z");N(nt,"front",0,"door",1.06);let B=[[v-1.675,v+1.675]];if(_){let j=G("Bay",E+_.x,L+_.depth/2,_.w,_.depth,.57,"z");N(j,"front",0,"window",_.w*.58),B.push([_.x-_.w/2,_.x+_.w/2])}let X=-m/2;for(let[j,K]of[...B.sort((st,tt)=>st[0]-tt[0]),[m/2,m/2]]){let st=j-X,tt=Math.max(1,Math.round(st/4));if(st>2)for(let ht=0;ht<tt;ht++){let U=X+st*(ht+.5)/tt,J=ht===(v<X?0:tt-1),pt=c.pictureWindow?tt===1?2.15:J?2.85:1.8:2.55;N(H,"front",U,"window",Math.min(pt,st/tt-.95))}X=K}c.backDoor!==!1?N(H,"back",c.yard?.door??.45,"door",.96):N(H,"back",c.yard?.door??.45,"window",1.05);for(let j of[-1,1]){if(c.yard){let st=j===Math.sign(c.yard.door);N(H,"back",j*m*(st?.355:.27),"window",st?1.24:Math.min(3.1,m*.28)),st&&Object.assign(P.at(-1),{h:.97,y:1.2})}else N(H,"back",j*m*.31,"window",2.05);let K=j===1?"right":"left";b&&j===M||(N(H,K,-x*.29),N(H,K,x*.29),j!==M&&c.sideDoor!==!1&&N(H,K,0,"door",.96))}let Y=w?E+M*(m+w)/2:null,q=b?L+c.garageDepth:w?L-4.6:null;if(b){let j=G("Garage",Y,q-(x+c.garageDepth)/2,b,x+c.garageDepth,.43,"z");N(j,"front",0,"garage",b-.8),N(j,M===1?"right":"left",0),N(j,"back",0)}if(c.rearWing){let{w:j,depth:K}=c.rearWing,st=Math.sign(c.yard.door),tt=-st*(m/2-j/2-.15),ht=G("Rear wing",E-tt,-L-K/2,j,K,.39);for(let U=P.length-1;U>=0;U--){let J=P[U];J.block==="Main"&&J.face==="back"&&Math.abs(J.u-tt)<(J.w+j)/2+.2&&P.splice(U,1)}N(ht,"back",0,"window",Math.min(2.65,j-.7))}if(c.upper){let j=c.upper==="full",K=Math.sign(v),st=G("Upper floor",E+K*(j?0:m*.11),c.upper==="terrace"?-x*.13:x*.04,m*(j?.93:.68),x*(j?.87:.59),c.pitch);st.base=3.1,st.h=2.76;for(let tt of["front","back","left","right"]){let ht=["front","back"].includes(tt)?st.w:st.d,U=Math.floor(ht/2.8);for(let J=0;J<U;J++)N(st,tt,ht*((J+.5)/U-.5),"window",1.3)}}let F={...c,x:E,blocks:D,holes:P,intervals:B,parkX:Y,parkZ:q,plot:R,palette:{wall:l,roof:h,trim:u,accent:f,shutter:d},details:[]};if(c.setback){let j=Math.sign(v),K=F.plot[1]/2,st=-j*(F.plot[0]/2-2.15);F.frontYard={shedX:st,shedZ:K-2.45}}if(c.estateSheds){let[j,K]=F.plot,st=[-Math.sign(v),Math.sign(v)];F.sheds=c.estateSheds.map((tt,ht)=>{let U=ht===0&&c.frontEstateShed;return{style:tt,side:st[ht],x:st[ht]*(j/2-2.5),z:(U?1:-1)*(K/2-2.6)}})}return c.yard&&(F.holes=Ol(F)),i.finish?.(F,{random:s,pick:o}),r&&(F.fenceStyle="none"),F}var ai=.19,Ri=.18,Xo={wall:ai*24,timber:2.8,roof:Ri*18,brick:2.4,stone:3.2,plaster:3.7,cement:4.5,aggregate:5.8,metal:2.1,membrane:3.6},Y0={wall:.009,timber:.004,roof:.012,brick:.012,stone:.016,plaster:.003,cement:.004,aggregate:.009,metal:7e-4,membrane:.005},Fr=new Map,Ne=i=>Math.max(0,Math.min(1,i)),Uh=i=>i*i*(3-2*i);function Bl(i,t,e,n){let r=new Float32Array(i*i),s=Float32Array.from({length:t*e},()=>n()-.5);for(let o=0;o<i;o++){let a=o*e/i,c=Math.floor(a),l=Uh(a-c),h=c*t,u=(c+1)%e*t;for(let f=0;f<i;f++){let d=f*t/i,m=Math.floor(d),x=(m+1)%t,v=Uh(d-m);r[f+o*i]=((1-v)*s[h+m]+v*s[h+x])*(1-l)+((1-v)*s[u+m]+v*s[u+x])*l}}return r}function Z0(i){let t=i==="wall"||i==="timber",e=i==="roof",n=i==="brick",r=i==="stone",s=i==="metal",o=i==="wall"||e?1024:512,a=Ue(1327+i.charCodeAt(0)*37+i.length),c=Bl(o,5,5,a),l=Bl(o,t?9:31,t?107:31,a),h=Bl(o,t?19:121,t?359:121,a),u=new Uint8ClampedArray(o*o*4),f=new Uint8ClampedArray(o*o*4),d=e?18:n?24:r?12:24,m=e?11:n?10:r?6:1,x=Array.from({length:d*m},()=>a()-.5),v=Array.from({length:d},()=>a()),y=x.map(()=>a()-.5),_=x.map(()=>a()-.5);for(let R=0;R<o;R++)for(let E=0;E<o;E++){let L=E+R*o,D=E/o,P=R/o,G=c[L],N=l[L],H=h[L],nt=a()-.5,B=226+G*27+N*15+H*14+nt*22,X=G*8+N*4,Y=.5+H*.18+nt*.15,q=.89+N*.1,F=-1,j=1,K=0;if(t){let st=Math.floor(P*d),tt=P*d-st,ht=Math.abs(D-v[st]),U=Math.min(ht,1-ht)*Xo[i],J=Ne(1-Math.hypot((U-.22)*10,(tt-.46)*5)),pt=Math.sin(Math.PI*2*(P*135+N*.62+G*.78+J*.65)),ft=Ne((Math.abs(N+H*.34)-.31)*4);if(B=233+G*18+N*26+H*35+nt*16+pt*5-J*48-ft*25,X+=ft*14,Y=.53+H*.26+pt*.07+nt*.11,q=.87+ft*.08+H*.074,Y-=.27*Ne((-H-.24)*5),i==="wall"){F=st;let ot=Ne((tt-.77)/.23);B+=x[st]*37-54*ot*ot,K=Ne(1-Math.abs(tt-.046)*32);let W=Math.max(Ne((.009-U)*180),Ne((tt-.924)*18));tt<.048&&(B+=14),Math.hypot(U-.032,(tt-.23)*ai)<.006&&(B*=.52),Y+=.17*(1-tt)-.58*W+.06*K,j=1-W*.55}else{let ot=Ne((-H-.28)*6)*Ne((N+.08)*5);j=1-ot*.32,Y-=ot*.15,K=Ne((H-.27)*5)}}else if(e||n||r){let st=P*d+(r?H*.032:0),tt=Math.floor(st),ht=st-tt,U=(tt+d)%d,J=D*m+U%2*.5+(r?v[U]*.62+N*.066:0);F=U*m+(Math.floor(J)+m)%m;let pt=J-Math.floor(J),ft=x[F],ot=Math.min(pt,1-pt)*Xo[i]/m;if(X+=ft*10,e){let W=Ne((.005-ot)*250),rt=Ne((ht-.92)*19);B=217+ft*41+G*26+N*21+H*28+nt*43,B-=33*ht**5+24*W+19*rt,ht<.047&&(B+=20),K=Ne(1-Math.abs(ht-.045)*25),Y=.56+H*.2+nt*.16-W*.43-rt*.48+.08*K,j=1-.53*Math.max(W,rt)}else{let W=Math.min(ht,1-ht)*Xo[i]/d,rt=Ne((Math.min(ot,W)-.003+H*.004)*(r?92:180));B=(r?154:185)+rt*((r?66:32)+ft*49+N*23)+G*21+H*26+nt*28,X+=(r?2:6)*rt,Y=.12+rt*(.55+ft*.14+H*.2)+nt*.11,j=.78+.22*rt,n&&(u[4*L+1]=B*(.96-rt*.32),u[4*L+2]=B*(.91-rt*.43))}}else if(i==="aggregate")B=213+G*16+N*16+H*39+nt*69,Y=.5+H*.28+nt*.39,X*=.42;else if(i==="membrane"){let st=Ne(1-Math.abs(D*4%1-.5)*74);B-=st*61,Y-=st*.34,j-=st*.23}else s?(B=245+G*12+N*10+H*11+nt*9,Y=.5+H*.11+nt*.08,q=.47+N*.28+H*.12):i==="plaster"&&(B+=9+H*12,Y+=nt*.19);F>=0&&(X+=y[F]*17,q+=x[F]*.062),u[4*L]=B+X,n||(u[4*L+1]=B+(F<0?0:_[F]*12),u[4*L+2]=B-X),q+=G*.045+H*.06+nt*.032-K*.071,f[4*L]=255*Y,f[4*L+1]=255*(s?q:Math.max(.75,Math.min(.95,q))),f[4*L+2]=255*j,f[4*L+3]=u[4*L+3]=255}let b=o-1;for(let R=0;R<o;R++)for(let E=0;E<o;E++){let L=(E+R*o)*4,D=(f[4*((E+3&b)+o*R)]+f[4*((E-3&b)+o*R)]+f[4*(E+o*(R-3&b))]+f[4*(E+o*(R+3&b))])*.25,P=Math.max(0,D-f[L]-14);f[L+2]*=1-Math.min(.35,P*.0028)}function M(R){let E=new $e(new Uint8Array(R.buffer),o,o);return E.wrapS=E.wrapT=pn,E.repeat.setScalar(1/Xo[i]),E.generateMipmaps=!0,E.minFilter=yn,E.magFilter=gn,E.anisotropy=4,E.needsUpdate=!0,E}let w=M(u),A=M(f);return w.colorSpace=ae,{map:w,bumpMap:A,bumpScale:Y0[i],roughnessMap:A,roughness:1}}function li(i){return Fr.has(i)||Fr.set(i,Z0(i)),Fr.get(i)}function qo(i,t,e){let n=new zt(t);if(e){if(["roof","accent","stripe"].includes(i)){let{h:r,s,l:o}=n.getHSL({});n.setHSL(r,s*.81,o*.92)}return n}if(i==="roof"||i==="accent"||i==="shutter"){let r=n.getHSL({});n.setHSL(r.h,r.s*(i==="roof"?.39:.75),r.l*(i==="roof"?.91:.95))}return n}function $0(){let t=new Uint8ClampedArray(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let s=r/256,o=n/256,a=4*(r+256*n),c=Math.min(s,1-s,o,1-o),l=.32+.68*Ne(c*23),h=s+.008*Math.sin(o*5+s*21),u=Ne((.135-Math.min(h,1-h))*90),f=.68+.24*Math.cos(h*161)+.08*Math.sin(h*302),d=(170+47*o+9*Math.sin(12*s+o))*(1-.29*Ne((o-.86)*9));for(let m=0;m<3;m++)t[a+m]=l*(d+u*f*(m===0?143:m===1?98:55));t[a+3]=255}let e=new $e(new Uint8Array(t.buffer),256,256);return e.generateMipmaps=!0,e.minFilter=yn,e.magFilter=gn,e.colorSpace=ae,e.needsUpdate=!0,e}function Yo(){Fr.has("glass")||Fr.set("glass",$0());let i=Fr.get("glass");return{map:i,emissiveMap:i,roughness:.092,metalness:0,envMapIntensity:1.65}}var kl=new Map,Ii=i=>Math.min(1,Math.max(0,i)),zl=i=>i-Math.floor(i),Us=i=>Math.abs(zl(i+.5)-.5);function Ns(i,t,e=!1,n=!0){let r=new $e(new Uint8Array(i.buffer),t,i.length/4/t);return e&&(r.colorSpace=ae),n&&(r.wrapS=r.wrapT=pn),r.anisotropy=4,r.magFilter=gn,r.minFilter=yn,r.generateMipmaps=r.needsUpdate=!0,r}function j0(i){let t=i==="ballast",e=i==="cast",n=i==="paving",r=i==="metal",s=li({wood:"timber",cast:"cement",body:"cement",paving:"cement",ballast:"aggregate"}[i]??i),{width:o,data:a}=s.map.image,c=s.bumpMap.image.data,l=t?1.48:e?3.6:n?2.4:1/(.9*s.map.repeat.x),h=new Uint8ClampedArray(a.length),u=new Float32Array(o*o),f=new Uint8ClampedArray(a.length),d=new Uint8ClampedArray(a.length),m=Qe(421+i.length),x=Float32Array.from({length:o},()=>m()**3),v=Float32Array.from({length:64},()=>m()-.5),y=32,_=t?Array.from({length:y*y},()=>[m(),m(),m()]):null;for(let A=0,R=0;A<o;A++)for(let E=0;E<o;E++,R+=4){let L=E/o,D=A/o,P=c[R+2]/255,G=0,N=s.bumpScale*(c[R]/255-.5),H=c[R+1],nt=0;if(t){let B=L*y,X=D*y,Y=4,q=4,F;for(let K=Math.floor(B)-1;K<=B+1;K++)for(let st=Math.floor(X)-1;st<=X+1;st++){let[tt,ht,U]=_[(K+y)%y+y*((st+y)%y)],J=(K+tt-B)**2+(st+ht-X)**2;J<Y?(q=Y,Y=J,F=U):q=Math.min(q,J)}let j=Ii((q-Y)*5);P*=(.58+.7*F)*(.48+.52*j),N+=.014*j+.008*(F-Y),G=22*(F-.5)}else if(n||e){let B=L*(n?4:2),X=D*4,Y=Ii((.015-Math.min(Us(B),Us(X)))*105),q=v[Math.floor(B)+4*Math.floor(X)];if(N-=.007*Y,P*=1+q*.11-Y*.41,e){let F=Ii((.032-Math.hypot(Us(B*2-.5),Us(X-.5)))*92),j=(x[E]+x[(E+1)%o])*(.045+.094*zl(X));N-=.012*F,P*=1-.68*F-j,G+=j*28}else G+=q*17}else if(r){let B=x[A]-.25,X=x[E]*(.021+.018*Math.cos(2*Math.PI*D));P*=.975+.038*B-X,H=H*.86+B*19+X*260,nt=132+16*B,N+=B*15e-5}else(i==="wood"||i==="roof")&&(P*=1+(a[R]-222)*.0016,G+=(a[R]-a[R+2])*.25);u[R/4]=N,h[R]=a[R]*P+G,h[R+1]=a[R+1]*P,h[R+2]=a[R+2]*P-G,h[R+3]=255,d[R]=255,d[R+1]=H,d[R+2]=nt,d[R+3]=255}let b=o/(l*2),M=o-1;for(let A=0,R=0;A<o;A++)for(let E=0;E<o;E++,R+=4){let L=(u[(E-1&M)+A*o]-u[(E+1&M)+A*o])*b,D=(u[E+(A-1&M)*o]-u[E+(A+1&M)*o])*b,P=127/Math.hypot(L,D,1);f[R]=128+L*P,f[R+1]=128+D*P,f[R+2]=128+P,f[R+3]=255}let w=Ns(d,o);return{size:l,options:{map:Ns(h,o,!0),normalMap:Ns(f,o),metalness:r?1:0,roughness:1,metalnessMap:w,roughnessMap:w}}}function J0(i){let n=Qe(5),r=new Uint8ClampedArray(512*256*4),s=new Uint8ClampedArray(r.length);for(let o=0,a=0;o<256;o++)for(let c=0;c<512;c++,a+=4){let l=c/512,h=o/256,u=Ii(Math.min(l,1-l,h*.75,(1-h)*.75)*25),f=Math.abs(l-.735)<.008,d=Math.hypot((zl(l*3)-.5)*.43,h-.76),m=Math.abs(d-.041)<.007||Us(l*3-.5)<.012&&h>.8,x=1-.66*Ii((h-.77)*4.3),v=h<.19+.032*Math.cos(6.28*l*3),y=Ii((h-.32)*3.4),_=Ii(1-Math.abs(l-.32*h-.25)*9)*.16+.14*Ii(1-Math.abs(l-.32*h-.61)*30),b=.43+.38*y+.11*h+.05*Math.cos(l*5);i?h<.15+.034*Math.sin(l*11)&&(b*=.46):(v&&(b=.28+.035*Math.cos(l*56)),f&&(b=.34),(m||Math.abs(h-.895)<.012)&&(b=1.24));let M=255*u*(b*x+_+.023*n());r[a]=M*.87,r[a+1]=M*.974,r[a+2]=M,r[a+3]=255;let w=255*u*x*(v?.14:f?.23:m?.37:.87+.12*h);s[a]=w,s[a+1]=w,s[a+2]=w,s[a+3]=255}return{size:1,options:{map:Ns(r,512,!0,!1),emissiveMap:i?null:Ns(s,512,!0,!1),roughness:i?.105:.155,metalness:.18,envMapIntensity:1.25}}}function Zo(i){if(!kl.has(i)){let t=i==="glass"?{size:1,options:{...Yo(),transparent:!0,opacity:.34,side:je,forceSinglePass:!0,depthWrite:!1}}:i==="passenger"||i==="windshield"?J0(i==="windshield"):j0(i);kl.set(i,t)}return kl.get(i)}var Vl=new Map,K0={grass:8,concrete:3.6,pebble:2.2,paver:3.6,flagstone:3.6,cobble:2.8},Q0=["paver","flagstone","pebble","cobble"],Nh={stucco:"plaster",wall:"wall",roof:"roof",brick:"brick",stone:"stone",cedar:"timber",wood:"timber",edge:"timber",trim:"timber",accent:"timber",shutter:"timber",panel:"metal",floor:"cement",inside:"timber",joint:"cement",iron:"metal",zinc:"metal",safety:"metal",stripe:"metal"};function Fh(i,t){if(Nh[i])return li(Nh[i]);let e=i==="path"?Q0[t&3]:i==="plot"?"grass":i==="drive"?"concrete":null;if(!e)return{};Vl.has(e)||Vl.set(e,tg(e));let n=Vl.get(e),r={concrete:.007,grass:.009,pebble:.016,paver:.016,flagstone:.018,cobble:.017}[e];return{map:n,bumpMap:n,bumpScale:r}}function Fs(i){i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     float cavity = texelRoughness.b;
     diffuseColor.rgb *= cavity;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
     reflectedLight.directSpecular *= cavity;
     reflectedLight.indirectSpecular *= cavity;`)}function Nn(i,t,e){let n=i*9.71+t*37.39+e*15.13,r=.96+.082*Math.sin(n*13.19),s=.035*Math.sin(n*5.29),o=.027*Math.cos(n*8.37);return[r+s,r+o,r-s]}function tg(i){let t=document.createElement("canvas"),e=512;t.width=t.height=e;let n=t.getContext("2d"),r=Ue(532+i.length),s=(f,...d)=>{n.fillStyle=f,n.fillRect(...d)},o=f=>"rgba(69,42,40,"+f+")";function a(f,d,m=0){n.beginPath(),f.forEach(([x,v],y)=>y?n.lineTo(x,v):n.moveTo(x,v)),m?(n.strokeStyle=d,n.lineWidth=m,n.stroke()):(n.closePath(),n.fillStyle=d,n.fill())}function c(f,d,m,x,v,y=0){n.fillStyle=v,n.beginPath(),n.ellipse(f,d,m,x,y,0,Math.PI*2),n.fill()}function l(f,d,m,x){for(let v of[0,f<m?e:-e])for(let y of[0,d<m?e:-e])f+v>=-m&&f+v<e+m&&d+y>=-m&&d+y<e+m&&x(f+v,d+y)}if(s("#ffffff",0,0,e,e),i==="paver"||i==="cobble"){let f=i==="cobble",d=e/(f?11:6),m=e/(f?15:10);s("#8f8582",0,0,e,e);for(let x=0;x<Math.round(e/m);x++)for(let v=0;v<Math.round(e/d);v++){let y=(v+x%2*.5)*d,_=x*m,b=o(.02+r()*.23),M=f?6:3;for(let w of y+d>e?[y,y-e]:[y]){let A=[[w+M,_+1],[w+d-M,_+1],[w+d-1,_+M],[w+d-2,_+m-M],[w+d-M,_+m-2],[w+M,_+m-2],[w+1,_+m-M],[w+1,_+M]];a(A,"#fff"),a(A,b),a(A.slice(0,3),"#ffffff80",2)}}}else if(i==="pebble"){s("#b9a998",0,0,e,e);let f=["#fff5df","#ede9e4","#aba197","#dad6cf","#bcbac2","#fff","#d8c3ac"];for(let d=0;d<4700;d++){let m=(d<1400?5:2)+r()*(d<1400?11:5),x=m*(.55+r()*.38),v=r()*Math.PI,y=f[Math.floor(r()*f.length)];l(r()*e,r()*e,m+2,(_,b)=>{c(_,b+1,m+1,x+1,"#85796d",v),c(_,b,m,x,y,v),c(_-m*.18,b-x*.31,m*.42,x*.2,"#ffffff70",v)})}}else if(i==="flagstone"){let x=function(v,y){let[_,b]=m[y%7*7+v%7];return[(v+_*.59)*d,(y+b*.59)*d]},d=e/7;s("#968777",0,0,e,e);let m=Array.from({length:49},()=>[r()-.5,r()-.5]);for(let v=0;v<7;v++)for(let y=0;y<7;y++){let _=[x(v,y),x(v+1,y),x(v+1,y+1),x(v,y+1)],b=(v+.5)*d,M=(y+.5)*d,w=_.flatMap(([R,E],L)=>[_[(L+3)%4],_[(L+1)%4]].map(([D,P])=>{let G=.06+r()*.14;return[(R-b)*(1-G)+(D-b)*G,(E-M)*(1-G)+(P-M)*G]})),A=["#fff9ea","#e0d9ce","#dadce0","#fff","#c9bdb3","#ece7de"][Math.floor(r()*6)];l(b,M,d,(R,E)=>{let L=w.map(([D,P])=>[R+D*.94,E+P*.94]);a(L,A),a(L.slice(0,4),"#ffffffa0",2)})}}else{let f=i==="grass";for(let d=0;d<(f?0:240);d++){let m=r()*58+10,x=m*(.4+r()*.45),v=r()*Math.PI,y=o(.023);l(r()*e,r()*e,m,(_,b)=>c(_,b,m,x,y,v))}for(let d=0;d<(f?2200:1200);d++){let m=r()*e,x=r()*e,v=1+r()*3;f?a([[m-v,x-v],[m,x],[m+v,x-v*1.4]],d%3?"#3b755854":"#fff8bba0",1.2):c(m,x,v,v*.53,o(.04+r()*.17))}}let h=n.getImageData(0,0,e,e);if(i==="grass")for(let f of[4,9,23,57]){let d=Array.from({length:f*f},()=>r()-.5),m=v=>v*v*(3-2*v),x=(v,y)=>d[v%f+y%f*f];for(let v=0;v<e;v++)for(let y=0;y<e;y++){let _=y*f/e,b=v*f/e,M=Math.floor(_),w=Math.floor(b),A=m(_-M),R=m(b-w),E=P=>x(M,P)*(1-A)+x(M+1,P)*A,L=(E(w)*(1-R)+E(w+1)*R)*(f<10?29:14),D=4*(y+v*e);h.data[D]+=L*1.5-5,h.data[D+1]+=L*.7-2,h.data[D+2]-=L*.5}}for(let f=0;f<h.data.length;f+=4){let d=(r()-.5)*(i==="concrete"?34:17);for(let m=0;m<3;m++)h.data[f+m]+=d}n.putImageData(h,0,0);let u=new ii(t);return u.colorSpace=ae,u.wrapS=u.wrapT=pn,u.repeat.setScalar(1/K0[i]),u.anisotropy=4,u}var eg={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,1,2,4,4,4],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14]},Fn=["Nakayama","Kawaguchi","Yamaguchi","Nakagawa"],ng=["\u4E2D\u5C71","\u5DDD\u53E3","\u5C71\u53E3","\u4E2D\u5DDD"];function Oh(i){let n=new Uint8Array(524288),r={},s=1188917,o=16776430,a=parseInt(i.color.slice(1),16),c=16757308,l=Fn.indexOf(i.stop),h=String(10+l),u=i.stop.toUpperCase();function f(y,_,b,M,w){for(let A=_;A<_+M;A++)for(let R=y;R<y+b;R++){let E=(R+(256-A-1)*512)*4;n[E]=w>>16,n[E+1]=w>>8,n[E+2]=w,n[E+3]=255}}function d(y,_,b,M,w,A){r[y]=[(_+1)/512,(256-b-w+1)/256,(M-2)/512,(w-2)/256],f(_,b,M,w,A)}function m(y,_,b,M,w){_-=Math.floor((6*y.length-1)*M/2);for(let A of y)eg[A]?.forEach((R,E)=>{for(let L=0;L<5;L++)R&16>>L&&f(_+L*M,b+E*M,M,M,w)}),_+=M*6}function x(y,_,b,M){for(let w of ng[l]){let A=(R,E,L,D)=>f(y+R*b,_+E*b,L*b,D*b,M);if(w==="\u5DDD")A(2,0,2,11),A(1,10,2,3),A(0,13,2,2),A(7,1,2,12),A(13,0,2,15);else if(w==="\u5C71")A(0,4,2,11),A(7,0,2,14),A(14,4,2,11),A(0,12,16,2);else{let R=w==="\u4E2D"?3:1,E=w==="\u4E2D"?9:12;A(0,R,16,2),A(0,R,2,E-R+3),A(14,R,2,E-R+3),A(0,E,16,2),w==="\u4E2D"&&A(7,0,2,16)}y+=22*b}}d("board",0,0,256,96,o),x(90,6,2,s),m(u,128,43,2,s),f(0,63,256,27,a),f(8,8,39,39,a),f(11,11,33,33,s),m(h,27,17,3,o),f(16,75,220,3,o);for(let y=0;y<9;y++)f(229+y,68+y,3,18-2*y,o);d("led",260,0,250,66,464155),f(266,6,72,54,1797761),m("LOCAL",302,26,2,o),x(365,6,2,c),m(u,423,44,2,c),d("serial",262,70,112,25,s),m(String(1e3+i.seed%9e3),318,72,3,o),d("route",380,70,126,25,s),m("M"+h,443,72,3,c),d("drinks",0,100,132,149,13955059);for(let y=0;y<4;y++)for(let _=0;_<8;_++){let b=6+_*15,M=106+y*35,w=[1141927,16074288,16759335,2719843,3685974,16777215][(_+y*4+i.seed)%6];f(b+3,M,5,4,s),f(b,M+4,11,17,w),f(b+1,M+8,9,4,o),f(b,M+22,11,3,6326184),f(b+2,M+27,7,3,s)}d("schedule",138,100,132,149,o),f(138,100,132,20,s),m("TIMETABLE",204,104,2,o);for(let y=0;y<15;y++){f(144,126+y*8,13,6,y%2?a:s);for(let _=0;_<10;_++)f(161+10*_,126+y*8,6,4,(_+y)%4?s:13845283)}d("ad",276,100,112,149,5611212),f(276,188,112,61,1459817);for(let y=0;y<52;y++){let _=Math.round(Math.sqrt(676-(y-26)**2));f(353-_,116+y,_*2,1,16151895)}for(let y=0;y<55;y++)f(316-Math.floor(y*.72),133+y,15+y*2,1,y<14?o:2440279);m("EXPLORE",332,204,2,o),m("JAPAN",332,224,2,o),d("grille",396,100,112,75,4871516);for(let y=0;y<11;y++)f(400,104+y*6,104,4,1647402);d("caution",396,179,112,31,16761147);for(let y=0;y<11;y++)f(396+y*10,180,5,5,s);m("STAND CLEAR",452,191,1,s),d("access",396,214,38,38,1206425);for(let y=0;y<32;y++)for(let _=0;_<32;_++){let b=Math.hypot(_-12,y-21);(b>7&&b<11&&(_<11||y>20)||Math.hypot(_-12,y-4)<4)&&f(399+_,217+y,1,1,o)}f(410,225,4,12,o),f(411,228,10,3,o),f(412,234,11,4,o);for(let y=0;y<10;y++)f(420+(y>>1),234+y,4,1,o);d("local",438,214,70,38,o),f(442,218,62,30,a),m("LOCAL",473,226,2,o);let v=new $e(n,512,256);return v.colorSpace=ae,v.magFilter=gn,v.minFilter=yn,v.generateMipmaps=v.needsUpdate=!0,v.anisotropy=4,{texture:v,areas:r}}var kt=[-1,1],oe="#212a32",On="#101820",te="#849098",ke="#fff4d7",Ee=(i,t)=>new zt(i).multiplyScalar(t),Gn=(i,t,e)=>new zt(i).lerp(new zt(t),e);function Or(i){let t=new qt,e=new Map([[t,new Map]]),n=e.get(t);function r(v,y,_,b){let M=new qt;M.name=v,M.position.fromArray(y),M.userData=_,n=new Map,e.set(M,n),b(),n=e.get(t)}let s,o=i.type==="metro-train",a=i.wear??.45;function c(v,y,_="body",b){if(!n.has(_)){let q=_==="print"||_==="lamps"?{size:1}:Zo(o&&_==="glass"?"passenger":_);n.set(_,{positions:[],colors:[],indices:[],uvs:[],surface:q})}let{positions:M,colors:w,indices:A,uvs:R,surface:E}=n.get(_),L=M.length/3,D=new et(...y[0]),P=new et(...y[1]),G=new et(...y.at(-1)),N=P.sub(D).cross(G.sub(D)),H=Math.abs(N.y)>Math.max(Math.abs(N.x),Math.abs(N.z)),nt=Math.abs(N.x)>Math.abs(N.z),B=new zt(v),X=q=>Math.max(...y.map(F=>F[q]))-Math.min(...y.map(F=>F[q])),Y=_==="wood"&&!H&&X(1)>X(nt?2:0);if(_==="wood"){let[q,F,j]=y[0];B.multiply(new zt(...Nn(q,F,j+i.seed%256)))}for(let[q,F]of y.entries()){let[j,K,st]=F;M.push(j,K,st);let tt=1;if(_!=="lamps"&&_!=="glass"&&_!=="windshield"&&_!=="print"&&(o?(K<1.95&&(tt*=1-(.16+.48*a)*Math.min(1,1.95-K)),_==="metal"&&(tt*=1-.11*a*(.5+.5*Math.cos(j*2.44+K+i.seed)),tt*=1+.082*Math.sin((K-.82)*3.8))):i.type==="metro-station"&&(K>=1.4&&K<1.65&&_!=="paving"&&(tt*=.65+(K-1.4)*1.4),Math.abs(j+3.24)<4.1&&st<0&&K>3.15&&K<4.22&&(tt*=1-.35*(K-3.15))),K<.36&&(tt*=.58+1.16*K)),w.push(B.r*tt,B.g*tt,B.b*tt),b)R.push(...b[q]);else{let ht=!H&&nt?st:j,U=H?-st:K;Y?R.push(U/E.size,ht/E.size):R.push(ht/E.size,U/E.size)}q>=2&&A.push(L,L+q-1,L+q)}}function l(v,y,_="body",b=!0){for(let M=1;M<y.length;M++){let w=y[M-1],A=y[M];for(let R=0;R<w.length;R++){let E=(R+1)%w.length,L=Array.isArray(v)?v[R]:v;L&&c(L,[w[R],w[E],A[E],A[R]],_)}}if(b){let M=Array.isArray(v)?v[0]:v;c(M,y[0].slice().reverse(),_),c(M,y.at(-1),_)}}function h(v,y,_,b,M,w,A,R,E,L=0){if(L){let P=Math.min(M*.22,A*.22,w*.24,L),G=[[-w/2,0],[w/2-P,0],[w/2,P*.65]].map(([N,H])=>{let nt=M/2-H,B=A/2-H,X=P-H*.5;return[[-nt,-B+X],[-nt,B-X],[-nt+X,B],[nt-X,B],[nt,B-X],[nt,-B+X],[nt-X,-B],[-nt+X,-B]].map(([Y,q])=>{let F=new et(Y,N,q);return E&&F.applyEuler(new zn(...E)),[y+F.x,_+F.y,b+F.z]})});l(v,G,R);return}let D=kt.map(P=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,N])=>{let H=[P*M/2,G*w/2,N*A/2];return E&&new et(...H).applyEuler(new zn(...E)).toArray(H),[y+H[0],_+H[1],b+H[2]]}));l(v,D,R)}function u(v,y,_,b,M="metal",w=8){let A=new et(..._).sub(new et(...y)).normalize(),R=new et(Math.abs(A.y)>.9?1:0,Math.abs(A.y)>.9?0:1,0),E=A.clone().cross(R).normalize(),L=A.clone().cross(E);l(v,[y,_].map(D=>Array.from({length:w},(P,G)=>{let N=G*2*Math.PI/w;return new et(...D).addScaledVector(E,b*Math.cos(N)).addScaledVector(L,b*Math.sin(N)).toArray()})),M)}function f(v,y,_,b,M,w,A){let R=w.startsWith("-")?-1:1,E=w.endsWith("X"),L=b/2,D=M/2,P=Math.min(A,L*.95,D*.95),G=P?[[-L+P,-D],[L-P,-D],[L,-D+P],[L,D-P],[L-P,D],[-L+P,D],[-L,D-P],[-L,-D+P]]:[[-L,-D],[L,-D],[L,D],[-L,D]];return{points:G.map(([H,nt])=>E?[v,y+nt,_-R*H]:[v+R*H,y+nt,_]),corners:G,end:E}}function d(v,y,_,b,M,w,A,R,E,L=0,D="metal"){let P=A.startsWith("-")?-1:1,G=A.endsWith("X"),N=f(y,_,b,M,w,A,L).points,H=f(y-(G?P*E:0),_,b-(G?0:P*E),M-2*R,w-2*R,A,L?Math.max(.003,L-R*.55):0).points;l(v,[N,H],D,!1)}function m(v,y,_,b,M,w,A="Z",R="body",E=0,L=0){let{points:D,corners:P,end:G}=f(y,_,b,M,w,A,E);if(L)for(let N of D){let H=N[0]-y,nt=N[2]-b;N[0]=y+Math.cos(L)*H+Math.sin(L)*nt,N[2]=b-Math.sin(L)*H+Math.cos(L)*nt}if(R==="print"){s??=Oh(i);let[N,H,nt,B]=s.areas[v];c("#ffffff",D,R,P.map(([X,Y])=>[N+nt*(.5+X/M),H+B*(.5+Y/w)]))}else if(R==="glass"){let N=o&&G?"windshield":"glass",H=o&&Math.sin(y*38+i.seed)<0?-1:1,nt=o?Math.min(1,M/w):1;c(v,D,N,P.map(([B,X])=>[.5+H*nt*B/M,.5+X/w]))}else c(v,D,R)}function x(){let v=new Map;for(let[b,M]of e){b!==t&&t.add(b);for(let[w,{positions:A,colors:R,indices:E,uvs:L,surface:D}]of M){let P=new se;for(let[H,nt,B]of[["position",A,3],["color",R,3],["uv",L,2]])P.setAttribute(H,new Bt(nt,B));let G=b.position;if(b!==t&&P.translate(-G.x,-G.y,-G.z),P.setIndex(E),P.computeVertexNormals(),!v.has(w)){let H=w==="lamps"?{roughness:.24,emissive:16771252}:w==="print"?{roughness:.59,map:s.texture,emissiveMap:s.texture}:D.options,nt=new ge({name:"Metro "+w,vertexColors:!0,...H});nt.userData.sharedFinish=!!D.options,v.set(w,nt)}let N=new Ie(P,v.get(w));N.name=N.material.name,N.receiveShadow=!0,N.castShadow=!["lamps","print","glass","windshield"].includes(w),b.add(N)}}t.scale.setScalar(.9);let y=[];function _(b){for(let M of y)M.visible=b;for(let M of v.values())M.name==="Metro glass"&&M.emissive.set(b?"#ffe4af":"#000000").multiplyScalar(o?.83:.41),M.name==="Metro lamps"&&(M.emissiveIntensity=b?3:.22),M.name==="Metro print"&&M.emissive.setScalar(b?.85:.08)}return _(!1),{root:t,emitters:[],lights:y,setLighting:_}}return{box:h,face:c,rod:u,panel:m,frame:d,sweep:l,finish:x,part:r}}var Fe=24,ig=7.2,$o=.4,Br=.7525,zh="#a29e98",En=Ee(zh,1.22),Bh="#deddd2",rg="#736e6a",ci=2.1,sg=[["metro-ground","Ground straight",Fe],["metro-elevated","Elevated straight",Fe,!0],["metro-supported","Supported straight (4 m)",Fe,!0,0,!1,4],["metro-supported-bend","Supported bend (4 m)",Fe*2,!0,Math.PI/4,!1,4],["metro-bridge","Floating bridge (4 m)",Fe,!0,0,!1,4,!0],["metro-ramp","Ground to elevated",Fe*8,!0,0,!0],["metro-bend","Ground bend \xB7 45\xB0",Fe*2,!1,Math.PI/4],["metro-elevated-bend","Elevated bend \xB7 45\xB0",Fe*2,!0,Math.PI/4]];function Hl(i,t=!1,e=0,n=!1,r=0,s=ig,o=!1){let a=e?i/e:0,c=d=>n?s*d*d*(3-2*d):t?s:0;function l(d,m=0,x=0){let v=(d-.5)*e;return[e?(a+x)*Math.sin(v):(d-.5)*i,c(d)+m,r+(e?(a+x)*Math.cos(v)-a*(1+Math.cos(e/2))/2:x)]}let h=e?24:n?48:1,u=Array.from({length:h+1},(d,m)=>m/h),f=t&&!o?Array.from({length:i/Fe},(d,m)=>(m+.5)*Fe/i).filter(d=>c(d)>2.2):[];return{length:i,high:t,bend:e,ramp:n,at:l,grade:c,samples:u,piers:f}}function Gl(i){let t=i.map(([e,,n])=>[le(e),le(n)]);return[[...t,t[0]]]}function kh({at:i,samples:t},e,n){return[Gl([...t.map(r=>i(r,0,e)),...t.slice().reverse().map(r=>i(r,0,n))])]}function Wl(i){let{at:t,bend:e,ramp:n,high:r,piers:s,length:o}=i,a=kh(i,-ci,ci),c={footprint:a,plot:a,canopy:a,rails:kt.flatMap(u=>kh(i,u*Br-.066,u*Br+.066))};r&&(c.supports=s.map(u=>Gl(kt.flatMap(f=>[t(u+f/o,0,-f*1.1),t(u+f/o,0,f*1.1)]))),n&&c.supports.unshift(Gl([t(0,0,-ci),t(.65,0,-ci),t(.65,0,ci),t(0,0,ci)])));let h={connectors:[0,1].map(u=>{let[f,d,m]=t(u);return{point:[le(f),le(m)],height:le(d),yaw:(u?0:180)+(u-.5)*e*180/Math.PI}})};if(!e&&!n){let[u,f,d]=t(.5);h.berth={point:[le(u),le(d)],height:le(f+$o)}}return{rail:h,layers:c}}function Xl({box:i,sweep:t,face:e,rod:n},r){let{at:s,samples:o,length:a,bend:c,high:l,ramp:h,grade:u,piers:f}=r;function d(v,y,_){t(v,o.map(b=>y.map(([M,w])=>s(b,M,w))),_)}d(["#877f76",rg,"#877f76",oe],[[0,-1.82],[.165,-1.42],[.165,1.42],[0,1.82]],"ballast");for(let v=0;v<a/.75;v++){let y=(v+.5)*.75/a,_=v%3?"#acaa9e":"#969587",b=[[-.137,.151],[-.104,.26],[.104,.26],[.137,.151]];t([Ee(_,.78),_,Ee(_,.78),null],kt.map(M=>b.map(([w,A])=>s(y+w/a,A,-M*1.26))));for(let M of kt){let w=M*Br;e("#372e29",[[1,-1],[-1,-1],[-1,1],[1,1]].map(([A,R])=>s(y+A*.103/a,.265,w+R*.212)),"metal");for(let A of kt){let R=[[.064,.287],[.102,.312],[.148,.312],[.182,.265]];for(let E=1;E<R.length;E++){let L=[[1,E-1],[-1,E-1],[-1,E],[1,E]];e(E===2?"#958677":"#645447",L.map(([D,P])=>s(y+D*A*.044/a,R[P][1],w+A*R[P][0])),"metal")}}}}for(let v of kt){let y=v*Br;d(["#58423a","#8a6552","#76564b","#9c8774",te,"#d6dadd",te,"#9c8774","#76564b","#8a6552","#58423a",oe],[[.26,y-.078],[.282,y-.078],[.297,y-.019],[.348,y-.019],[.354,y-.035],[.4,y-.035],[.4,y+.035],[.354,y+.035],[.348,y+.019],[.297,y+.019],[.282,y+.078],[.26,y+.078]],"metal")}if(!l)return;let m=[[-1.08,-1.18],[-.44,-1.65],[-.28,-2.1],[.015,-2.1],[.015,2.1],[-.28,2.1],[-.44,1.65],[-1.08,1.18]],x=o.map(v=>m.map(([y,_])=>{let[b,M,w]=s(v,y,_);return[b,Math.max(0,M),w]}));if(t([En,Ee(En,.68),En,Bh,En,Ee(En,.68),En,Ee(En,.6)],x,"cast",!1),e(En,(h?x[0].slice(2,6):x[0].slice()).reverse()),e(En,x.at(-1)),h){let v=o.filter(y=>y<=.375&&u(y)>1.08);t("#888681",v.map(y=>[[0,-1.24],[u(y)-1.03,-1.15],[u(y)-1.03,1.15],[0,1.24]].map(([_,b])=>s(y,_-u(y),b))))}for(let v of kt){let y=v*1.99,_=(b,M,w,A)=>{let R=[[b,-w],[b+M,-w],[b+M,w],[b,w]];t(A,o.map(E=>R.map(([L,D])=>s(E,L*(h?Math.min(1,.02+E*8):1),y+D))),"cast")};_(.01,.65,.094,En),_(.66,.075,.11,Bh),_(.47,.055,.1,"#655e55")}for(let v of f){let b=function(w,A,R,E,L,D="body",P=0){let[G,,N]=s(v);i(w,G,A,N,R,E,L,D,[0,y,0],P)},y=(v-.5)*c,_=u(v);b("#898680",.15,1.96,.3,2.12,"body",.065),b(En,.36,1.65,.16,1.81,"body",.04),b("#c9c6bd",(_-1.32)/2,1.24,_-1.68,1.4,"cast",.092),b("#83817d",.518,1.328,.159,1.493,"cast",.042),b("#827e79",_-2.033,1.36,.172,1.528,"cast",.04);let M=[[-2.02,-.72],[-1.49,-1.63],[-1.26,-1.63],[-1.26,1.63],[-1.49,1.63],[-2.02,.72]];t(En,kt.map(w=>M.map(([A,R])=>s(v+w*.78/a,A,R))),"cast"),b("#49494a",_-1.17,1.27,.18,2.02,"metal"),b(te,_-1.268,1.55,.068,2.19,"metal");for(let w of kt){let A=v+w*.624/a,[R,,E]=s(A);i("#aba8a0",R,(_-1.48)/2,E,.014,_-2.62,.74,"cast",[0,y,0]);for(let L of[-.386,.386]){let[D,,P]=s(A,0,L);i("#817e76",D,(_-1.48)/2,P,.018,_-2.62,.023,"body",[0,y,0])}}if(_>3.45){let w=(R,E)=>s(v,R-_,E),A=[w(.37,.968),w(.602,.821),w(_-2.17,.821),w(_-1.41,1.758),w(_-.31,1.758)];for(let R=1;R<A.length;R++)n("#646d73",A[R-1],A[R],.067,"metal",8);for(let R of[.72,(_-1.63)/2,_-2.282])i("#41494c",...w(R,.781),.24,.074,.277,"metal",[0,y,0])}}for(let v=0;v<a/Fe;v++){let y=(v+.04)*Fe/a;if(!(u(y)<1.2))for(let _ of kt){let b=(y-.5)*c;i("#565355",...s(y,.12,_*2.088),.052,.79,.023,"metal",[0,b,0]),i("#ffba52",...s(y,.44,_*2.094),.24,.1,.012,"metal",[0,b,0])}}}for(let[i,t,e,n,r,s,o,a]of sg){let c=Hl(e,n,r,s,0,o,a),l=2*c.at(1,0,ci)[0],h=2*Math.max(c.at(.5,0,ci)[2],-c.at(0,0,-ci)[2]);Se({id:i,name:t,tab:"Metro Lines",fixed:!0,finish:zh,color:te,dimensions:[l,n?c.grade(1)+.735:$o,h],footprint:()=>[l,h],plan:()=>Wl(c),length:e,build(u){let f=Or(u);return Xl(f,c),f.finish()}})}var Vh=19.6,jo=1.41,Tn=9.32;function og({box:i,rod:t,panel:e}){i(oe,0,.78,0,18.2,.32,2.54);for(let n of[-4.35,-2.1,.18,2.39,4.5]){i("#45525b",n,.52,0,1.94,.53,1.93,"metal",null,.038);for(let r of kt){i("#657079",n,.5,r*.98,1.85,.39,.06,"metal");for(let s of[-.78,.78])i(te,n+s,.5,r*1.026,.07,.4,.04,"metal");e("grille",n-.33,.54,r*1.013,.653,.228,r>0?"Z":"-Z","print"),i("#c1b084",n+.51,.55,r*1.017,.206,.093,.012,"metal")}}for(let n of kt){let r=n*6.53;for(let s of[-1.06,1.06]){t(On,[r+s,.39,-1.08],[r+s,.39,1.08],.088);for(let o of kt){let a=o*Br;t("#333b40",[r+s,.39,a-.09],[r+s,.39,a+.09],.39,"metal",16),t("#6e7678",[r+s,.39,a+o*.09],[r+s,.39,a+o*.13],.29,"metal",12),t(oe,[r+s,.39,a+o*.13],[r+s,.39,a+o*.42],.155),i("#515b60",r+s,.39,o*1.115,.36,.29,.18,"metal",null,.026),t("#a5aeae",[r+s,.39,o*1.2],[r+s,.39,o*1.24],.101)}}for(let s of kt){i("#3b454d",r,.51,s*1.025,2.97,.29,.22,"metal");for(let o of[-.57,.57]){i(On,r+o,.61,s*1.095,.49,.28,.24);for(let a of[.501,.588,.675])i("#757a7e",r+o,a,s*1.12,.5,.036,.23,"metal")}t("#747a7b",[r-.22,.392,s*1.167],[r+.22,.667,s*1.167],.046),t("#979a95",[r-.914,.311,s*1.112],[r+.914,.311,s*1.112],.033)}i(On,n*9.31,.62,0,.57,.21,.23),i(oe,n*9.65,.62,0,.3,.33,.44,"metal"),i(te,n*9.795,.62,0,.01,.21,.28,"metal")}}function ag({box:i,rod:t,panel:e},n){let r=Qe(n.seed);for(let s of[-4.42,3.62]){i("#515c62",s,3.735,0,3.56,.14,1.78,"metal"),i("#bdc2c0",s,3.869,0,3.44,.198,1.67,"metal",null,.049);for(let o of[-.98,0,.98]){t(oe,[s+o,3.96,0],[s+o,3.99,0],.397,"metal",12),t(te,[s+o,3.99,0],[s+o,4.006,0],.08);for(let a=-4;a<=4;a++)i(te,s+o,4.001,a*.082,2*Math.sqrt(.144-a*a*.0067),.018,.017,"metal")}for(let o of kt)for(let a of[-.89,.89])e("grille",s+a,3.866,o*.838,1.51,.128,o>0?"Z":"-Z","print")}for(let s of kt){for(let o of[.683,.903,1.087])i("#a4aaa7",0,3.731-(o-.683)*.139,s*o,16.432,.04,.039,"metal");i("#888e8f",s*8.21,3.756,0,.51,.12,.42,"metal"),i("#4d5a65",s*8.18,3.885,0,.18,.21,.11,"metal")}for(let s of[-1.92,.92,5.98])i("#90999e",s,3.745,0,.68,.11,1.47,"metal");if(n.roof==="Pantograph"){for(let o of kt){let a=o*.39;for(let c of[-.63,.63])t(ke,[7+c,3.69,a],[7+c,3.91,a],.087);i(oe,7,3.92,a,1.61,.09,.09,"metal"),t(oe,[7+.63,3.96,a],[7-.74,4.24,a],.039),t(oe,[7-.74,4.24,a],[7+.24,4.56,a],.033),t("#d46a44",[7-.74,4.24,a-.067],[7-.74,4.24,a+.067],.071),t(te,[7+.24,4.56,o*.74],[7+.24,4.4,o*.98],.032)}i(oe,7+.24,4.56,0,.13,.08,1.5,"metal")}else for(let s=0;s<3;s++)i(te,6.6+s*.63,3.82,0,.45,.17,.87+r()*.51,"metal")}function lg(i,t){let{sweep:e,box:n,panel:r,face:s,frame:o}=i,a=t.cab==="Heritage",c=t.cab==="Panorama",l=t.color,h=Gn(t.finish,"#997e63",.13*t.wear),u=Ee(l,.73),f=Gn(h,te,.62),d=(v,y)=>[[.79,-y+.17],[.96,-y],[3.3,-y],[3.435,-y+.032],[3.561,-y+.13],[3.642,-y+.25],[3.68,-y+.36],[3.72,-.55],[3.72,.55],[3.68,y-.36],[3.642,y-.25],[3.561,y-.13],[3.435,y-.032],[3.3,y],[.96,y],[.79,y-.17]].map(([_,b])=>[v,_,b]),m=a?.09:c?.24:.16,x=[-Tn,-Tn+m,Tn-m,Tn].map(v=>d(v,Math.abs(v)===Tn?jo-m:jo));e([u,h,h,...Array(9).fill(f),h,h,u,oe],x,"metal",!1);for(let v of kt){s(h,v>0?x.at(-1):x[0].slice().reverse(),"metal");let y=v>0?"Z":"-Z",_=(D,P,G,N,H,nt=0,B="metal",X=0)=>r(D,P,G,v*(jo+.004+nt),N,H,y,B,X),b=(D,P,G,N,H,nt)=>o("#73818a",D,P,v*(jo+nt),G,N,y,.031,.015,H),M=2*(Tn-m),w=t.livery==="Two-tone";if(_(l,0,w?1.386:1.683,M,w?.84:.25),_(l,0,3.191,M,.133),_(w?ke:u,0,1.482,M,.045,.004),t.livery==="Arrow")for(let D of kt){let P=[[3.58,1.79],[5.05,1.12],[8.94,1.12],[8.94,1.57],[4.98,1.57]].map(([G,N])=>[D*G,N,v*1.421]);s(l,D===v?P:P.reverse(),"metal")}n(oe,0,.915,v*1.374,M,.066,.095,"metal"),n("#a9b1b1",0,.961,v*1.399,M,.037,.063,"metal"),n(f,0,3.311,v*1.41,M,.054,.064,"metal"),n("#495962",0,3.269,v*1.418,M,.025,.041,"metal");let A=Number(t.doors),R=13.5/(A-1),E=1.46,L=w?h:Gn(h,l,c?.93:.15);for(let D=0;D<A;D++){let P=-6.75+D*R;_(On,P,2.044,E+.072,2.155,.014,"body",.067),o("#9fa8ad",P,2.044,v*1.455,E+.139,2.224,y,.046,.027,.079);for(let B of[-.365,.365])_(L,P+B,2.044,.709,2.109,.018,"metal",.045),_(On,P+B,2.433,.508,.978,.022,"body",.087),_("#74929a",P+B,2.433,.449,.916,.027,"glass",.062),b(P+B,2.433,.542,1.013,.097,.048),_(w?l:Ee(L,.86),P+B,1.33,.63,.415,.023),_("#b3b6af",P+B,1.071,.669,.102,.025),_(te,P+Math.sign(B)*.055,2.053,.024,2.017,.026),_("#f7bd29",P+Math.sign(B)*.093,1.512,.035,.829,.027),_("caution",P+B,1.811,.334,.109,.028,"print"),_("#374149",P+B*1.78,1.787,.046,.202,.027);if(_("route",P-.581,3.19,.308,.103,.032,"print"),(D===0||D===A-1)&&_("access",P+Math.sign(P)*.906,2.97,.166,.166,.036,"print"),_(ke,P,3.052,.159,.049,.027,"lamps"),n(te,P,.982,v*1.412,1.51,.052,.085,"metal"),_("#f8c864",P,.988,1.36,.027,.047),D===A-1)continue;let G=A===3?3:2,N=(R-E-.38)/G,H=P+R/2;a||_(On,H,2.47,G*N+.04,1.184,.008,"body",.085);for(let B=0;B<G;B++){let X=H+(B-(G-1)/2)*N,Y=N-(a?.133:.04);_(oe,X,2.47,Y,1.145,.012,"metal",.091),_("#879ca3",X,2.47,Y-.086,1.049,.018,"glass",.074),b(X,2.47,Y-.018,1.123,.091,.039),_("#516875",X,2.86,Y-.125,.146,.023,"metal",.032),n("#48565d",X,2.787,v*1.44,Y-.063,.029,.023,"metal"),a&&_(te,X,1.885,Y+.053,.045,.021)}(D===0||D===A-2)&&_("led",H,3.202,1.08,.238,.024,"print"),_("serial",H,1.225,.538,.129,.014,"print");for(let B of[-1,1]){let X=H+B*(R/2-.933);_(Ee(h,.58),X,1.401,.017,.814,.012);for(let Y of[1.031,1.763])_(te,X+.057*B,Y,.027,.023,.018)}let nt=(R-2.1-.706)/2;for(let B of kt)for(let X=0;X<3;X++){let Y=H+B*(nt+.706)/2;_(Ee(te,.8),Y,1.14+.085*X,nt-.077,.019,.009),_(ke,Y,1.156+.085*X,nt-.077,.009,.009)}}for(let D of kt)_(oe,D*8.257,2.045,.944,2.139,.012,"body",.053),_(h,D*8.257,2.045,.898,2.096,.019),_(On,D*8.257,2.476,.716,1.114,.022,"body",.085),_("#607981",D*8.257,2.476,.638,1.03,.026,"glass",.067),b(D*8.257,2.476,.738,1.124,.089,.048),_("grille",D*8.257,1.254,.518,.24,.021,"print"),_("local",D*8.257,3.177,.352,.137,.022,"print"),n(te,D*7.615,2.108,v*1.434,.036,.714,.039,"metal"),_(l,D*8.257,1.671,.886,.24,.025),_(oe,D*7.925,1.965,.051,.29,.032)}}function cg({panel:i,face:t,box:e,rod:n,frame:r},s,o){let a=s.cab==="Heritage",c=s.cab==="Panorama",l=s.color,h=o>0?"X":"-X",u=a?2.55:c?2.31:2.46,f=(m,x,v,y,_,b,M="metal",w=0)=>i(m,o*(Tn+b),v,-o*x,y,_,h,M,w);f(l,0,1.51,u,.99,.007,"metal",.123),f(c?On:oe,0,2.68,u,1.62,.014,"body",c?.31:.145),r("#556068",o*(Tn+.036),2.68,0,u+.039,1.672,h,.045,.02,c?.31:.145);let d=c?1.86:1.992;for(let m of kt){let x=m*(a?.787:.539),v=a?.692:c?1.022:1.008;if(f("#748b95",x,2.514,v,1.032,.022,"glass",.099),r("#48545a",o*(Tn+.042),2.514,-o*x,v+.055,1.091,h,.033,.017,.103),f("#344856",x,2.946,v-.07,.089,.026,"metal",.029),n(On,[o*9.374,2.029,-o*(x-.236)],[o*9.374,2.432,-o*(x+.135)],.015),n(oe,[o*9.38,2.197,-o*(x-.09)],[o*9.38,2.619,-o*(x+.251)],.021),a){let _=m*.927;n(oe,[o*9.327,1.587,_],[o*9.4,1.587,_],.184,"metal",16),n(ke,[o*9.4,1.587,_],[o*9.433,1.587,_],.121,"lamps",16)}else{let _=m*.829;f(On,_,1.582,.567,.372,.025,"body",.104),r(te,o*(Tn+.057),1.582,-o*_,.618,.421,h,.04,.028,.11),f(ke,_,1.626,.424,c?.071:.134,.03,"lamps",.034),f("#ef603d",_,1.473,.273,.041,.039)}f(te,m*.851,1.111,.46,.052,.018),e("#515d66",o*9.273,.737,m*.769,.328,.53,.816,"metal",[0,-o*m*.149,0],.055);let y=-o*m*.149;i("grille",o*(9.273+.167*Math.cos(y)),.739,m*.769-o*.167*Math.sin(y),.453,.185,h,"print",0,y),n("#c9c7b9",[o*9.485,.436,m*.238],[o*9.485,.715,m*.343],.039),n(te,[o*9.485,.715,m*.343],[o*9.26,.831,m*.35],.036)}if(a)f(oe,0,2.021,.866,2.131,.033),f(s.finish,0,2.021,.801,2.103,.039),f("#657b85",0,2.486,.674,1.011,.046,"glass",.073),r(te,o*(Tn+.074),2.486,0,.75,1.089,h,.04,.022,.077),f(l,0,1.511,.804,.54,.044);else{f(l,0,d,c?1.964:2.191,.069,.034);for(let m of kt){let x=[[0,1.196],[.53,1.595],[.53,1.683],[0,1.334]].map(([v,y])=>[o*9.36,y,-o*m*v]);t(ke,m>0?x:x.reverse(),"metal")}}f("led",0,3.232,1.285,.325,.048,"print"),r("#2e393f",o*(Tn+.066),3.232,0,1.344,.382,h,.034,.016,.038),f("route",-.863,3.202,.42,.142,.047,"print"),f("serial",.857,3.202,.424,.123,.047,"print"),e(oe,o*9.331,.934,0,.139,.119,2.28,"metal")}function hg(i){let t=Or(i);og(t),lg(t,i),ag(t,i);for(let r of kt)cg(t,i,r);let e=t.finish(),n={Panorama:.134,Commuter:.061,Heritage:0}[i.cab];if(n)for(let{geometry:r}of e.root.children){let s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o),c=s.getY(o);Math.abs(a)>8.87&&c>.96&&s.setX(o,a-Math.sign(a)*(c-.96)*n)}r.computeVertexNormals()}return e}Se({id:"metro-train",tab:"Metro Trains",name:"Metro train",seed:4102,wear:.2,finish:"#dce5e6",color:"#008681",colors:["Body","Line colour"],fields:{cab:Xt("Cab",["Panorama","Heritage","Commuter"]),livery:Xt("Livery",["Arrow","Twin stripe","Two-tone"]),doors:Xt("Doors per side",["3","4"]),roof:Xt("Roof",["Pantograph","Low profile"]),stop:Xt("Destination",Fn)},palette:["dce5e6 008681","f9ead0 aa2036","c4cdd2 1649ac","f4f3df e76421","c1ced6 9c265f","fff0ce 165849","dde2ee 502e77","c8d2d4 e4851a"],examples:[{},{seed:5309,cab:"Heritage",livery:"Two-tone",roof:"Low profile",finish:"#fff0cb",color:"#9e2237",stop:Fn[1]},{seed:7215,cab:"Commuter",doors:"4",finish:"#b8c8d3",color:"#1659a9",livery:"Twin stripe",stop:Fn[2]},{seed:6092,doors:"4",finish:"#faf0d8",color:"#ef651a",roof:"Low profile",stop:Fn[3]}],dimensions:i=>[Vh,i.roof==="Pantograph"?4.6:4.01,2.922],footprint:()=>[Vh,2.922],plan:()=>({rail:{train:!0}}),label:i=>i.cab+" \xB7 "+i.stop,build:hg});var lr=.4*Math.PI/2;function kr(i){return i<=0?[i,-.12]:i>=lr?[.4,-.12-.4-(i-lr)]:[.4*Math.sin(i/.4),-.12-.4*(1-Math.cos(i/.4))]}function Gh(i){return[kr(-i),...Array.from({length:9},(t,e)=>kr(lr*e/8)),kr(lr+i+.1)]}function Hh(i,t){let{h:e}=i.userData,n=e/i.children.length,r=-e+(e+lr)*t;for(let s of i.children){let[o,a]=kr(r);if(s.position.set(0,o,a),r+n>0&&r<lr){let h=r+n,u=h+lr;for(let f=0;f<22;f++){let d=(h+u)/2,[m,x]=kr(d);Math.hypot(m-o,x-a)<n?h=d:u=d}r=(h+u)/2}else r+=n;let[c,l]=kr(r);s.rotation.x=Math.atan2(l-a,c-o)}}function ug(i,t,e,n){let r=i-t/2,s=i+t/2,o=r-(n.x<i?n.x+n.width/2:-e)-.25,a=(n.x>i?n.x-n.width/2:e)-s-.25;if(Math.min(o,a)>=t/2)return[1,-1].map(u=>({dir:u,start:i-u*t/2,travel:-u*t/2,track:0}));let c=o>a?1:-1,l=Math.max(2,Math.ceil(t/Math.max(o,a))),h=t/l;return Array.from({length:l},(u,f)=>({dir:c,start:i-c*t/2+c*f*h,travel:-c*(f+1)*h,track:f}))}function fg(i,t){return i.station?"concrete":i.apartments?i.apartments.compound?"iron":"none":i.w>=13?t&1?"iron":"cedar":t&1?"rail":"picket"}function zr(i,t,e,n,r,s){let o=i.fenceStyle??fg(i,t);if(o==="none")return{style:o,runs:[],gates:[],leaves:[]};let a=o==="iron",c=o==="cedar",l=o==="picket",h=o==="concrete",u=a||c||h,f=h?1.58:a?1.48:c?1.37:l?.87:.95,d=h?.28:a?.32:c?.18:.14,m=i.plot[0]/2-.24,x=i.plot[1]/2-.24,v=[],y=[],_=[],b=new qt;b.name="Perimeter",n.add(b);let M=new qt;M.position.z=x,b.add(M);let w=(B,X,Y,...q)=>{let F=r(X,Y,...q,B);if(["Cedar slat","Picket","Timber rail","Picket rail"].includes(X)){let{x:j,y:K,z:st}=F.position;F.userData.tint=Nn(j+B.position.x,K,st+B.position.z+(t&255))}return F.userData.boundary=!0,F};function A(B,X,Y=!1){let q=f+(Y?.16:.06),F=d+(Y?.05:0);w(B,"Fence post",h?"stucco":a?"stone":c?"iron":l?"trim":"wood",X,q/2,0,F,q,F),w(B,"Post cap",a?"trim":c?"cedar":"shutter",X,q+.025,0,F+.065,.07,F+.065),Y&&(w(B,"Gate collar",u?"iron":"shutter",X,q-.12,0,F+.024,.075,F+.024),u&&(w(B,"Gate lantern","gold",X,q+.16,0,.13,.2,.13),w(B,"Lantern cap","iron",X,q+.275,0,.21,.04,.21)))}function R(B,X,Y){let q=Y-X,F=(X+Y)/2;if(h)w(B,"Perimeter wall","stucco",F,.74,0,q,1.48,.18),w(B,"Wall base","shutter",F,.14,0,q,.28,.2),w(B,"Wall cap","roof",F,1.525,0,q,.09,.23);else if(a){w(B,"Garden wall","stone",F,.39,0,q,.78,.22),w(B,"Wall footing","shutter",F,.085,0,q,.17,.25),w(B,"Coping","trim",F,.8,0,q,.09,.27);for(let K of[.93,1.37])w(B,"Iron rail","iron",F,K,0,q,.047,.065);let j=Math.ceil(q/.24);for(let K=0;K<j;K++){let st=X+q*(K+.5)/j;w(B,"Baluster","iron",st,1.165,0,.046,.66,.046)}}else if(c){for(let j=0;j<7;j++)w(B,"Cedar slat",j===0||j===5?"wood":"cedar",F,.16+j*.184,0,q,.158,.085);w(B,"Top rail","iron",F,1.33,0,q,.065,.12)}else if(l){for(let K of[.24,.63])w(B,"Picket rail","trim",F,K,-.042,q,.088,.06);let j=Math.max(1,Math.round(q/.235));for(let K=0;K<j;K++){let st=X+q*(K+.5)/j,tt=.78+.08*Math.cos((K+.5)*Math.PI*2/j);w(B,"Picket","trim",st,tt/2+.035,.01,.128,tt-.07,.055)}}else for(let j of[.23,.53,.83])w(B,"Timber rail",j===.83?"shutter":"cedar",F,j,0,q,.145,.086)}function E(B,X,Y,q,F,j){if(!(q<=0))if(s){let tt=function(ht,U,J){L(B+K*ht,X+st*ht,Math.atan2(-U[1],U[0]),J,!1,!1)},K=Math.round(Math.cos(Y)),st=-Math.round(Math.sin(Y));for(let[ht,U]of s.fence([B,X],[K,st],q,tt))L(B+ht*K,X+ht*st,Y,U-ht,ht>0||F,U<q||j)}else L(B,X,Y,q,F,j)}function L(B,X,Y,q,F,j){let K=new qt;K.position.set(B,0,X),K.rotation.y=Y,b.add(K);let st=Math.max(1,Math.ceil(q/(u?2.65:2.15)));for(let U=0;U<=st;U++){let J=q*U/st;(U===0?F:U!==st||j)&&A(K,J),U<st&&R(K,J,q*(U+1)/st)}let tt=Math.round(Math.cos(Y))*q,ht=-Math.round(Math.sin(Y))*q;y.push([B,X,B+tt,X+ht,d])}function D(B,X,Y){let q=B==="driveway",F=q&&!i.station,j=F?ug(X,Y,m,P.find(J=>J.kind==="walk")):(q?[1,-1]:[Math.sign(i.entry)||1]).map(J=>({dir:J,start:X-J*Y/2})),K=Y/j.length,st=.062,tt=d/2+.105,ht=F?j.at(-1).track*st:0,U={kind:B,x:X,z:F?x-tt-ht/2:x,width:Y,open:!1,leaves:j.length,depth:F?ht+.08:.11};v.push(U);for(let J of[-1,1])A(M,X+J*(Y+d+.05)/2,!0);for(let{dir:J,start:pt,travel:ft,track:ot}of j){let W=new qt;W.name=B+" gate",W.position.set(pt,0,x),W.userData={gate:U,dir:J,w:K,h:f+.12,t:0},b.add(W),_.push(W);let rt=F?.28:1,ut=(Q,vt,gt,yt,_t,xt,mt,Mt)=>w(W,Q,vt,J*gt,yt,_t*rt,xt,mt,Mt*rt),ct=u?"iron":l?"shutter":"wood";if(F){let Q=-tt-ot*st;W.position.z+=Q,W.userData.slideDistance=ft,w(M,"Gate track",ct,pt+(J*K+ft)/2,.015,Q,K+Math.abs(ft),.024,.042);for(let vt of[.064,K-.064])ut("Gate roller",ct,vt,.059,0,.11,.064,.15)}let at=f-.11;for(let Q of[.064,K-.064])ut("Gate stile",ct,Q,(at+.16)/2,0,.074,at,.09);for(let Q of[.19,at])ut("Gate rail",ct,K/2,Q,-.015,K-.066,.083,.095);if(h){for(let Q=0;Q<3;Q++)ut("Gate bar",Q===2?"accent":"zinc",K/2,.48+Q*.34,0,K-.12,.13,.078);ut("Reflector","line",K/2,1.16,.044,.34,.075,.014)}else if(c)for(let Q=0;Q<6;Q++)ut("Cedar gate","cedar",K/2,.32+Q*.165,.018,K-.19,.137,.065);else if(a||l){let Q=Math.ceil(K/(a?.21:.19));for(let vt=0;vt<Q;vt++){let gt=(vt+.5)/Q,yt=.11+(K-.22)*gt,_t=F?(pt+J*yt-X)/Y+.5:gt,xt=Math.sin(_t*Math.PI)*.16,mt=f+xt;ut("Gate upright",a?"iron":"trim",yt,(mt+.09)/2,.046,a?.05:.112,mt-.09,.05),a&&(ut("Brass detail","gold",yt,at-.18,.047,.072,.072,.072).rotation.z=Math.PI/4)}}else{ut("Gate rail","cedar",K/2,.5,0,K-.15,.12,.06);let Q=K-.21,vt=at-.19;ut("Gate brace","shutter",K/2,(at+.19)/2,.07,Math.hypot(Q,vt),.085,.055).rotation.z=J*Math.atan2(vt,Q)}(!ht||ot===j.length-1)&&ut("Latch",u?"gold":"iron",K-.105,at-.095,.098,.12,.085,.07)}}let P=i.station?[...i.station.entrances]:[{kind:"walk",x:e.pathEdge[0],width:i.apartments?1.98:1.56}];!i.station&&e.drivewayEdge&&P.push({kind:"driveway",x:e.drivewayEdge[0],width:i.apartments?i.parking==="front"?5.6:3.98:i.garage?i.garage-.34:3.2});let G=i.station?.flow;G?.version===2&&i.station.gated&&P.push(...G.exits);let N=G?.through?G.exits:[],H=-m;for(let{x:B,width:X}of[...N].sort((Y,q)=>Y.x-q.x))E(H,-x,0,B-X/2-H,!0,!0),H=B+X/2;E(H,-x,0,m-H,!0,!0);for(let B of[-m,m])E(B,-x,-Math.PI/2,2*x,!1,!0);if(i.station&&!i.station.gated)return{style:o,runs:y,gates:v,leaves:_};let nt=-m;for(let{kind:B,x:X,width:Y}of P.sort((q,F)=>q.x-F.x))E(nt,x,0,X-Y/2-nt,!1,!1),D(B,X,Y),nt=X+Y/2;return E(nt,x,0,m-nt,!1,!1),{style:o,runs:y,gates:v,leaves:_}}function ql(i,t){let e=i.userData,n=e.gate?e.gate.open:e.open;if(e.t===+n)return!1;e.t=Math.min(1,Math.max(0,e.t+t*(n?1:-1)*(e.garage?.56:e.gate?1.12:1.48)));let r=e.t*e.t*(3-2*e.t);return i.quaternion.copy(e.closed),e.slideDistance?(i.position.copy(e.origin),i.translateX(e.slideDistance*r)):e.garage?Hh(i,r):i.rotateY(r*(e.swing??Math.PI/2)*(e.dir||1)),!0}var Wh=.93,dg=2.22;function Xh({part:i,box:t,panel:e,frame:n},r,s,o,a,c,l,h){let u=o-a*.295,f=a>0?"Platform":"Rear";t(c,r,s+2.273,o-a*.105,2.013,.127,.373,h),t(c,r,s+2.3,u,3.956,.136,.187,h),t("#393e41",r,s+2.253,u-a*.098,3.802,.044,.018,h),t("#b9b3a8",r,s+.035,o-a*.137,1.91,.07,.553,"body",null,.016),t("#686960",r,s+.062,u,3.827,.038,.085,"metal");for(let d of kt){t(c,r+d*.965,s+1.145,o-a*.075,.092,2.29,.265,h);let m=f+"Door"+(d>0?"Right":"Left"),x={entrance:f,w:Wh,h:dg,dir:d,slideDistance:d*.951};i(m,[r,s,u],x,()=>{let v=r+d*Wh/2;for(let y of kt)t(c,v+y*.424,s+1.151,u,.082,2.138,.078,h);t(c,v,s+2.176,u,.773,.088,.074,h),t(c,v,s+.374,u,.773,.584,.066,h),t(l,v,s+.369,u,.694,.41,.071,h),t(c,v,s+1.39,u,.037,1.481,.044,h);for(let y of[.937,1.736])t(c,v,s+y,u,.786,.049,.051,h);e("#8fa6a4",v,s+1.393,u,.779,1.479,"Z","glass");for(let y of kt){let _=y>0?"Z":"-Z";n(Ee(c,.82),v,s+1.397,u+y*.042,.805,1.516,_,.033,.036,0,h),n(Ee(c,.76),v,s+.369,u+y*.048,.738,.458,_,.027,.013,0,h),t("#403b32",r+d*.052,s+1.052,u+y*.044,.054,.357,.018,h),t("#d8b26c",r+d*.052,s+1.052,u+y*.063,.032,.289,.035,h)}})}}function Yl(i){let t=new Map,e=new Set;i.updateWorldMatrix(!0,!0);for(let n of i.children){let r=n.userData;r.entrance&&(t.has(r.entrance)||t.set(r.entrance,Symbol(r.entrance)),Object.assign(r,{pair:t.get(r.entrance),open:!1,t:0,closed:n.quaternion.clone(),origin:n.position.clone(),inverse:n.matrixWorld.clone().invert()}),e.add(n))}return e}function qh(i){let t=new Map;for(let e of Yl(i)){let n=e.userData,r=[0],s=e.position.toArray();for(n.open=!0;ql(e,1/30);)r.push(r.length/30),e.position.toArray(s,s.length);n.open=!1,ql(e,1),t.has(n.entrance)||t.set(n.entrance,[]),t.get(n.entrance).push(new oi(e.name+".position",r,s));let{entrance:o,w:a,h:c,dir:l,slideDistance:h}=n;e.userData={entrance:o,w:a,h:c,dir:l,slideDistance:h}}return Array.from(t,([e,n])=>new Is("Open "+e+" doors",-1,n))}var ue=$o+1,pg=3.55,cr=-5.55,Pi=2,Zh=Hl(Fe,!1,0,!1,pg),Jo="#724a37",Li="#b98356",ce="#394747",Yh="#ffbd2e";function mg({box:i,rod:t,face:e},n){let r=Gn("#b3ac9f","#8f8276",n.wear),s=-11.95,o=11.95;function a(h,u,f,d){i(r,(h+u)/2,.64,(f+d)/2,u-h,1.28,d-f,"stone"),i("#c5bfb2",(h+u)/2,1.34,(f+d)/2,u-h,.12,d-f,"paving")}a(s,o,-2.75,Pi),a(s,-10.7,cr,-2.75),a(-8.1,o,cr,-2.75);for(let h=0;h<8;h++){let u=ue*(h+1)/8,f=cr+(h+.5)*.35;i("#aba599",-9.4,u/2,f,2.6,u,.35),i("#eee6c8",-9.4,u-.018,f-.151,2.6,.04,.055)}for(let h of[-10.58,-8.22]){for(let u of[0,4,7])i(ce,h,(u+1)*.175+.45,cr+(u+.5)*.35,.065,.9,.065,"metal");t(ce,[h,1.075,cr+.175],[h,2.3,-2.925],.044)}i("#615c56",0,.109,Pi,23.9,.218,.045),i("#524c48",0,1.205,Pi,23.9,.079,.113);for(let h=0;h<20;h++){let u=(h-9.5)*1.195;if(i(h%3?"#dcd6c6":"#d2cab9",u,1.322,Pi,1.189,.156,.169,"body",null,.015),h%2){i("#474849",u,.41,Pi,.344,.205,.033);for(let f=-2;f<=2;f++)i("#72706a",u+f*.063,.41,Pi+.022,.017,.19,.019,"metal")}h%4===1&&i("#e9a649",u,1.28,Pi+.089,.23,.052,.014,"metal")}let c=(h,u,f,d,m,x=1.406)=>e(m,[[h-f/2,x,u-d/2],[h-f/2,x,u+d/2],[h+f/2,x,u+d/2],[h+f/2,x,u-d/2]]);c(0,1.417,23.9,.355,Yh),c(0,1.863,23.9,.093,"#fffbe9");for(let h of[1.305,1.379,1.453,1.527])i("#ffd254",0,1.411,h,23.9,.012,.021);for(let h=-39;h<=39;h++)c(h*.3,1.417,.008,.355,"#bc811c",1.418);for(let h=-11;h<=11;h++)c(h,1.676,.485,.073,"#fff7dc");c(-9.4,-.728,.336,3.96,Yh);function l(h,u,f,d,m){for(let x=0;x<=m;x++){let v=h+f*x/m,y=u+d*x/m;i(ce,v,ue+.539,y,.081,1.078,.081,"metal"),i(te,v,ue+.043,y,.152,.086,.152,"metal")}for(let x of[.203,.605,1.039])i(x>1?te:ce,h+f/2,ue+x,u+d/2,f+.044,.057,d+.044,"metal")}l(-8.02,-5.433,19.84,0,12),l(-11.82,-5.433,1.068,0,1);for(let h of[-11.82,11.82])l(h,-5.433,0,6.22,4)}function Ko(i,t,e,n,r=!1){let s=r?(o,a,c,l,h,u,f,d)=>i.box(o,t+l-e,c,e-a+t,f,u,h,d):i.box;for(let o of[-.87,.87])s(ce,t+o,ue+.237,e,.107,.474,.47,"metal"),s(ce,t+o,ue+.59,e-.208,.077,.717,.065,"metal");for(let o=0;o<4;o++)s(n,t,ue+.472,e-.158+o*.119,2.437,.062,.106,"wood");for(let o=0;o<3;o++)s(n,t,ue+.61+o*.118,e-.169,2.437,.093,.059,"wood");for(let o of[-.87,.87])s(ce,t+o,ue+.594,e+.214,.046,.245,.057,"metal"),s(ce,t+o,ue+.717,e,.046,.056,.488,"metal")}function Os({box:i,panel:t,frame:e},n,r,s,o=1){i(ce,n,r,s,2.382*o,.937*o,.115,"metal");for(let a of kt){let c=a>0?"Z":"-Z";t("board",n,r,s+.059*a,2.298*o,.861*o,c,"print"),e(te,n,r,s+.082*a,2.358*o,.911*o,c,.037*o,.022)}}function gg({box:i,rod:t},e,n,r){t(ce,[e,n,r],[e,n,r+.156],.38,"metal",24),t(ke,[e,n,r+.156],[e,n,r+.17],.327,"lamps",24);for(let s=0;s<12;s++){let o=s*Math.PI/6;i(oe,e+.278*Math.sin(o),n+.278*Math.cos(o),r+.175,.028,.054,.012,"body",[0,0,-o])}t(oe,[e,n,r+.192],[e-.111,n+.101,r+.192],.023),t(oe,[e,n,r+.192],[e+.178,n+.142,r+.192],.014)}function yg({box:i,panel:t},e,n,r){let s=r?"#397875":"#d72c29";i(oe,e,ue+.071,n,1.02,.142,.739),i(s,e,ue+.99,n,1.128,1.78,.744,"metal",null,.042),i("#f4eee2",e,ue+1.28,n+.379,1.043,1.105,.032),t(r?"schedule":"drinks",e,ue+1.294,n+.398,.991,1.045,"Z","print"),t("grille",e-.289,ue+.252,n+.38,.369,.14,"Z","print"),i(oe,e+.041,ue+.538,n+.39,.89,.186,.06),i(te,e-.034,ue+.571,n+.428,.579,.076,.035,"metal"),i(ke,e+.378,ue+.57,n+.431,.077,.038,.028,"lamps"),i("#d6d4cf",e+.337,ue+.27,n+.38,.233,.162,.028,"metal"),i(oe,e+.337,ue+.267,n+.399,.152,.028,.012),i(ke,e,ue+1.846,n+.405,1.035,.024,.054,"lamps")}function $h({face:i},t,e,n,r,s,o=!1){let[a,c,l]=e,h=Math.hypot(r,s),u=Zo("roof").size,f=rn(Ri);for(let d of kt){let m=function(v,y){let _=n*(o?-d:d),b=d*r*(1-v/h),M=c+s*v/h+y;return kt.map(w=>o?[a+b,M,l+w*_]:[a+w*_,M,l+b])},x=function(v,y,_,b,M){let w=(A,R)=>[A*n/u,R/u];i(M,[v[0],v[1],y[1],y[0]],"roof",[w(-1,_),w(1,_),w(1,b),w(-1,b)])};for(let v=0;v<h-.001;v+=f){let y=Math.min(h,v+f);x(m(v,.069),m(v,.096),v-.006,v,Ee(t,.46)),x(m(v,.096),m(y,.069),v,y,t)}}}function xg(i,t,e,n,r,s){let{box:o,face:a,rod:c,panel:l}=i,h="#714835",u="#f6e6c3",f=.949,d=Math.atan(.674/1.332);$h(i,r,[t,e+2.74,n-f],f,1.332,.674,!0),a(u,[[t-1.297,e+2.73,n-.06],[t+1.297,e+2.73,n-.06],[t,e+3.394,n-.06]]),o(h,t,e+2.729,n-.062,2.75,.13,.168,"wood"),o(h,t,e+3.039,n-.019,.087,.667,.107,"wood");for(let m of kt)o(h,t+m*.665,e+3.083,n,1.576,.154,.153,"wood",[0,0,-m*d]),o("#eddfc6",t+m*.667,e+3.09,n+.082,1.602,.068,.022,"wood",[0,0,-m*d]),o(h,t+m*1.103,e+1.351,n-.157,.135,2.702,.135,"wood"),o("#918b7e",t+m*1.103,e+.12,n-.157,.225,.24,.225,"body",null,.028),c(h,[t+m*1.103,e+2.258,n-.154],[t+m*.686,e+2.682,n-.154],.063,"wood",4),o(h,t+m*1.103,e+2.563,n-.157,.251,.103,.223,"wood");o(Ee(r,.79),t,e+3.478,n-f,.174,.118,2.018,"roof"),o(h,t,e+2.483,n-.047,1.461,.529,.112,"wood",null,.02),l("board",t,e+2.483,n+.014,1.361,.451,"Z","print");for(let m=-2;m<=2;m++)o(Gn(s,"#163047",.56),t+m*.359,e+2.144,n-.42,.348,.263,.027,"wood"),o("#eee7d1",t+m*.359,e+2.052,n-.404,.345,.021,.01)}function vg(i,t,e,n,r,s,o){let{box:a,panel:c,frame:l,face:h}=i,u=r.hall==="Timber";if(a(u?"#bd9069":"#c1bdb0",t,e+.024,n,6.95,.048,3.519,u?"wood":"paving"),u)for(let d=-9;d<=9;d++){let m=n+d*.18;h("#694932",[[t-3.47,e+.049,m],[t-3.47,e+.049,m+.008],[t+3.47,e+.049,m+.008],[t+3.47,e+.049,m]],"wood")}a("#f6ead4",t,e+2.732,n,7.133,.104,3.707);for(let d of kt)a(s,t,e+2.573,n+d*1.692,7.006,.189,.147,o),a(s,t+d*1.106,e+2.573,n,.135,.184,3.496,o),a(ce,t+d*2.197,e+2.589,n,.349,.153,1.43,"metal"),a(ke,t+d*2.197,e+2.492,n,.297,.063,1.374,"lamps");Ko(i,t-3.073,n,u?Li:r.color,!0);for(let d of kt){let m=n+d*.651;a(s,t-3.443,e+1.622,m,.069,1.173,.923,o),c(d>0?"ad":"schedule",t-3.404,e+1.622,m,.848,1.097,"X","print")}let f=t+2.606;a(u?Li:r.color,f,e+.528,n,1.662,.984,2.512,o),a(s,f,e+.136,n,1.695,.173,2.526,o),a(s,f-.081,e+1.046,n,1.838,.115,2.65,o,null,.024);for(let d of[-1.181,.164,1.181])a(s,f-.444,e+1.842,n+d,.082,1.515,.08,o);a(s,f-.444,e+2.447,n,.1,.228,2.448,o),c("local",f-.498,e+2.447,n,.587,.183,"-X","print"),a("#d8d2b7",f-.433,e+1.713,n+.677,.074,1.235,.967),c("schedule",f-.474,e+1.71,n+.677,.884,1.109,"-X","print"),c("#98b4b2",f-.442,e+1.826,n-.515,1.28,.993,"-X","glass"),a(te,f-.746,e+1.117,n-.4,.371,.036,.422,"metal"),a(oe,f-.751,e+1.14,n-.4,.3,.013,.362,"metal"),a(ce,f-.713,e+1.207,n+.415,.231,.207,.196,"metal"),a(r.color,f-.837,e+1.231,n+.415,.022,.083,.161,"lamps"),l(s,t+3.416,e+1.766,n-.392,1.29,.574,"-X",.05,.04,0,o),c("board",t+3.45,e+1.766,n-.392,1.216,.495,"-X","print")}function _g(i,t){let{box:e,face:n,rod:r,panel:s,frame:o}=i,a=-3.24,c=-2.705,l=ue,h=t.hall==="Timber",u=t.hall==="Open",f=h?qo("roof",t.finish,!1):t.finish,d=h?Jo:ce,m=h?"#f1dfbd":"#e3e0d6",x=h?Li:Gn("#c0c6bb",t.color,.25),v=h?"wood":"metal";function y(_,b){e(d,_,l+1.439,b,.139,2.878,.139,v),e("#9a9387",_,l+.114,b,.223,.228,.223,"body",null,.021),e(ce,_,l+.255,b,.169,.068,.169,"metal"),e(d,_,l+2.528,b,.212,.093,.207,v)}if(u){e(x,a,l+1.125,c-1.77,7.25,2.25,.14,"wood");for(let _=0;_<4;_++)y(a-3.594+2.396*_,c-1.764);for(let[_,b]of["ad","schedule","ad"].entries())s(b,a+(_-1)*2.396,l+1.393,c-1.697,1.242,1.452,"Z","print");for(let _ of[-1.5,1.5])Ko(i,a+_,c-1.076,Li)}else{vg(i,a,l,c,t,d,v);let _=h?"wood":"stone";for(let b of kt){e(m,a+b*3.54,l+1.394,c,.16,2.788,3.82),e(x,a+b*3.544,l+.419,c,.178,.838,3.877,_),e(d,a+b*3.547,l+.856,c,.198,.076,3.901,v),e(d,a+b*3.546,l+.079,c,.191,.158,3.902,v);let M=c+b*1.91,w=b>0?"Z":"-Z",A=(R,E,L,D,P,G,N="body")=>s(R,E,l+L,M+b*G,D,P,w,N);e(m,a,l+2.496,M-b*.08,7.19,.584,.16),Xh(i,a-.406,l,M,b,d,h?Li:t.color,v);for(let R of[-3.596,-1.46,.65,3.596])y(a+R,M);if(h)for(let R=0;R<40;R++){let E=-3.518+R*.18;(E<-1.4||E>.6)&&e(Ee(Li,.79),a+E,l+.485,M+b*.038,.032,.658,.036,"wood")}e(d,a,l+2.387,M,7.318,.117,.138,v),e(d,a,l+2.659,M,7.318,.048,.153,v);for(let[R,E,L,D]of[[-2.53,1.623,-3.59,-1.36],[2.11,2.254,.55,3.59]]){let P=a+R,G=a+(L+D)/2;e(x,G,l+.448,M-b*.067,D-L,.896,.211,_);for(let[H,nt]of[[.099,.179],[.867,.073]])e(d,G,l+H,M-b*.067,D-L,nt,.235,v);for(let[H,nt]of[[a+L,P-E/2],[P+E/2,a+D]])e(m,(H+nt)/2,l+1.551,M-b*.08,nt-H,1.322,.16);for(let H of kt)e(d,P+H*(E/2+.019),l+1.566,M-b*.053,.076,1.309,.252,v),e(d,P,l+1.566+H*.62,M-b*.053,E+.087,.123,.252,v);A("#94a6a4",P,1.566,E,1.166,.079,"glass"),o(d,P,l+1.566,M+b*.15,E+.119,1.29,w,.069,.068,0,v);for(let H of[-.25,0,.25])e(d,P+H*E,l+1.566,M+b*.064,.046,1.18,.116,v);e(d,P,l+1.838,M+b*.069,E,.049,.119,v);let N=b>0?.328:.173;e(h?Jo:te,P,l+.933,M+b*(N-.022)/2,E+.227,.091,N+.022,v,null,.021),e(d,P,l+2.226,M+b*.123,E+.257,.073,.249,v);for(let H of[-1,1])r(d,[P+H*E*.41,l+.657,M+b*.058],[P+H*E*.41,l+.921,M+b*(N-.05)],.044,v,4)}A("route",a+2.11,2.389,.819,.201,.089,"print");for(let R of kt){let E=a+R*3.639;b===1?s("ad",E,l+1.615,c+.97,.945,1.298,R>0?"X":"-X","print"):s("schedule",E,l+1.543,c-.744,1.052,1.199,R>0?"X":"-X","print")}}}for(let _ of kt){if(u||_>0)for(let b of[-3.613,3.613])y(a+b,c+_*2.367);e(d,a,l+2.703,c+_*2.37,8.117,.19,.18,v),e(ke,a+1.641,l+2.585,c+_*2.37,1.824,.05,.109,"lamps")}if(t.hall==="Kiosk"){e(d,a,l+2.86,c,8.318,.184,5.421),e(f,a,l+3.064,c,8.359,.296,5.48),e(t.color,a,l+3.021,c,8.393,.133,5.501),e(te,a,l+3.229,c,8.481,.076,5.56,"metal");for(let _ of[-2.54,-1.282]){e(te,a+_,l+3.518,c,1.144,.556,.717,"metal");for(let b of kt)s("grille",a+_,l+3.529,c+b*.367,.953,.395,b>0?"Z":"-Z","print")}for(let _ of kt)Os(i,a-.4,l+2.993,c+_*2.853)}else{let _=h?4.128:3.331,b=_-2.84,M=Math.atan(b/2.683),w=Math.hypot(2.683,b);h&&$h(i,f,[a,l+2.84,c],4.245,2.733,b);for(let A of kt){let R=l+_-b/2,E=c+A*2.683/2;e(h?Jo:f,a,R-.042,E,8.432,.134,w+.099,v,[A*M,0,0]),e(d,a,l+2.788,c+A*2.705,8.469,.18,.119,v),e(ce,a,l+2.831,c+A*2.786,8.499,.102,.103,"metal");for(let P=-9;P<=9;P++)h||e(Ee(f,1.24),a+P*.437,R+.047,E,.046,.058,w,"metal",[A*M,0,0]),e(d,a+P*.44,l+2.868,c+A*2.436,.088,.112,.63,v,[A*M,0,0]);for(let P of[-4.233,4.233])e(d,a+P,R-.055,E,.102,.26,w+.193,v,[A*M,0,0]),e(ke,a+P*1.013,R-.059,E,.022,.094,w+.187,"wood",[A*M,0,0]);let L=a+A*3.64,D=[[L,l+2.756,c-2.72],[L,l+_,c],[L,l+2.756,c+2.72]];n(m,A>0?D:D.reverse()),e(d,L,l+2.774,c,.147,.148,5.382,v),e(d,L,l+2.786+b/2,c,.146,b,.117,v);for(let P of kt)r(d,[L+A*.064,l+2.826,c],[L+A*.064,l+2.81+b*.48,c+P*1.23],.056,v,4)}e(Ee(f,.7),a,l+_+.116,c,8.611,.188,.26,h?"roof":"metal",null,.028),h&&xg(i,a-.4,l,c+3.134,f,t.color),Os(i,a-.4,l+2.677,c-2.841)}for(let _ of kt){r(ce,[a+_*3.734,l,c+2.386],[a+_*3.734,l+2.466,c+2.386],.052),r(ce,[a+_*3.734,l+2.466,c+2.386],[a+_*3.734,l+2.812,c+2.782],.052);for(let b of[.512,2.182])r(te,[a+_*3.734,l+b,c+2.386],[a+_*3.734,l+b+.054,c+2.386],.067);e(d,a+_*3.734,l+.091,c+2.386,.167,.182,.162,"metal")}gg(i,a+2.709,l+2.247,c+2.375),e(d,a+2.709,l+2.574,c+2.375,.043,.334,.07),u&&Os(i,a-1.006,l+2.425,c+2.515,.78)}function bg(i,t){let{box:e,rod:n,panel:r}=i,s=5.094,o=-1.721,a=ue,c=t.canopy==="Long",l=c?8.4:5.92,h=Gn(t.finish,te,.27);for(let u of[-l*.412,0,l*.412]){e(ce,s+u,a+1.451,o,.16,2.902,.17,"metal"),e(te,s+u,a+.19,o,.31,.38,.337);for(let f of kt)n(ce,[s+u,a+2.002,o],[s+u,a+2.75,o+1.281*f],.061,"metal",4),e(ce,s+u,a+2.772,o+f*.934,.105,.11,1.991,"metal",[-f*.114,0,0])}for(let u of kt){e(h,s,a+2.873,o+u*.973,l,.117,2.006,"metal",[-u*.114,0,0]);for(let f=0;f<Math.floor(l/.43);f++)e(Ee(h,.88),s-l/2+.257+f*.43,a+2.946,o+u*.973,.036,.044,1.968,"metal",[-u*.114,0,0]);e(ce,s,a+2.96,o+u*1.956,l+.041,.19,.103,"metal"),e(t.color,s,a+2.968,o+u*2.016,l+.042,.079,.024,"metal"),e(ke,s-1.69,a+2.749,o+u*1.262,2.25,.067,.139,"lamps")}for(let u of[-.69,.69])e(ce,s+u,a+2.852,o+1.825,.043,.221,.042);Os(i,s,a+2.426,o+1.825,.78),Ko(i,s-1.562,o+.407,t.hall==="Timber"?Li:t.color),yg(i,s+1.31,o-.416,t.amenity==="Tickets"),e(ce,s,a+1.435,o-1.278,1.631,1.677,.162),r("schedule",s,a+1.435,o-1.19,1.513,1.54,"Z","print"),e(ce,s,a+.346,o-1.278,.115,.69,.1)}function Mg(i){let t=Or(i),{box:e,rod:n,panel:r}=t,s=Qe(i.seed);Xl(t,Zh),mg(t,i),_g(t,i),bg(t,i);let o=10.381;for(let c of[-1.018,1.018])e(ce,o+c,ue+1.088,-.376,.078,2.176,.078,"metal");Os(t,o,ue+1.713,-.376),Ko(t,o,-.015,Gn(Li,Jo,s()*.65));for(let c of[-11.487,11.49])n(ce,[c,ue,-1.453],[c,5.36,-1.453],.069),e(ce,c,5.318,-.813,.106,.123,1.381,"metal"),e(te,c,5.21,-.321,.366,.117,.931,"metal"),e(ke,c,5.13,-.321,.29,.053,.881,"lamps"),e(ce,c,3.63,-1.453,.61,.422,.157),r("route",c,3.63,-1.365,.557,.284,"Z","print");let a=t.finish();i.hall!=="Open"&&(a.bindDoors=Yl,a.animations=qh,a.emitters.push({position:[-3.24,3.795,-2.705].map(le),color:"#ffebc9",intensity:16,distance:4.6,street:!1}));for(let[c,l,h]of[[-10.81,4.97,-.32],[-3.2,3.74,.094],[4.1,3.92,-.52],[11.1,4.97,-.32]])a.emitters.push({position:[c,l,h].map(le),color:"#ffdfa9",intensity:23,distance:7,street:!1});return a}Se({id:"metro-station",tab:"Metro Stations",name:"Metro station",seed:2691,wear:.33,fields:{hall:Xt("Station",["Timber","Open","Kiosk"]),canopy:Xt("Canopy",["Long","Short"]),amenity:Xt("Machine",["Drinks","Tickets"]),stop:Xt("Stop",Fn)},finish:"#943d31",color:"#067864",colors:["Roof","Line colour"],palette:["9d4033 03766c","255668 b43e26","374959 256387","507057 e78624","82392a 165a84","504559 c73657","354653 278662"],examples:[{},{seed:541,stop:Fn[1],hall:"Open",finish:"#236675",color:"#e37022",canopy:"Short"},{seed:924,stop:Fn[2],hall:"Kiosk",finish:"#384559",color:"#2462b7",amenity:"Tickets"},{seed:147,stop:Fn[3],finish:"#455566",color:"#a23527",canopy:"Short",amenity:"Tickets"}],dimensions:i=>[Fe,i.hall==="Timber"?ue+4.338:5.38,11.3],footprint:()=>[Fe,11.3],length:Fe,plan(){let{rail:i,layers:t}=Wl(Zh),e=(r,s,o,a)=>[[[[r,s],[r+o,s],[r+o,s+a],[r,s+a],[r,s]].map(c=>c.map(le))]],n=e(-12,-5.65,Fe,11.3);return{rail:i,layers:{...t,footprint:n,plot:n,canopy:n,platform:e(-11.95,cr,23.9,Pi-cr)}}},label:i=>i.stop+" \xB7 "+i.hall,build:Mg});var Di=["d2cec0 525653","808d7c 424c44","a2adb1 48515a","b99a56 564738","646e69 353939"],jh={Small:.8,Medium:1,Large:1.22},Jh=Xt("Clearance",["Flush base","1 m","2 m"]),Kh=Xt("Service side",["Right","Left"]),Zl=5592405;function Bs(i,t,e,n,r,s,o,a=Di){function c(h){let u=jh[h.size],f=parseInt(h.mount)||0,[d,m,x]=r(h);return{w:d,h:m,d:x,scale:u,lift:f,side:h.side==="Left"?-1:1}}function l(h){let{w:u,h:f,d,scale:m,lift:x}=c(h);return[u*m,f*m+x,d*m]}Mh({id:i,name:t,tab:e,seed:368,wear:.26,finish:"#"+a[0].split(" ")[0],color:"#"+a[0].split(" ")[1],colors:["Enamel","Trim"],palette:a,fields:{size:Xt("Size",Object.keys(jh),"Medium"),...n},examples:[{},{seed:729,size:"Large",wear:.56,finish:"#"+a[1].split(" ")[0],color:"#"+a[1].split(" ")[1],...o}],label:h=>h.size+" "+h.shape.toLowerCase()+" "+t.toLowerCase(),dimensions:l,footprint:h=>{let[u,,f]=l(h);return[u,f]},build(h){let u=on(h),f=c(h);s(u,h,f);let d=u.finish();for(let m of d.root.children){let x=f.scale;m.geometry.scale(x,x,x).translate((u.offsetX??0)*x,f.lift,0)}return d}})}function Qh({rod:i},t,e,n,r,s){for(let o of[-1,1])for(let a of[-1,1]){let c=t+o*r/2,l=e+a*s/2;i("steel",.006,[c,l,n-.002],[c,l,n+.004],11184810,6)}}function $l({box:i},t,e,n,r,s,o=!1){i("stripe",[r,s,.012],[t,e,n+.006],.004,Zl);let a=o?r:s,c=Math.max(4,Math.round(a/.044)),l=a/c;for(let h=0;h<c;h++){let u=(h+.5)*l-a/2,f=i("paint",[o?l*.77:r-.012,o?s-.012:l*.77,.012],[0,0,0],.003);o?f.rotateY(-.48):f.rotateX(-.48),f.translate(t+(o?u:0),e+(o?0:u),n+.021)}}function Sg({rod:i,box:t,add:e},n,r,s,o){i("stripe",.232,[n,r,s],[n,r,s+.014],Zl,48);for(let a=0;a<5;a++){let c=a*Ke/5+o%17;t("stripe",[.108,.173,.009],[.024,.123,0],.004,12369084).rotateZ(c).translate(n,r,s+.019)}for(let a=0;a<24;a++){let c=Ke*a/24;i("steel",.0027,[n,r,s+.03],[n+.225*Math.cos(c),r+.225*Math.sin(c),s+.03],10066329,6)}for(let a of[.082,.153,.224])e("steel",new As(a,a>.2?.009:.003,6,48).translate(n,r,s+.031),11184810);i("paint",.041,[n,r,s+.024],[n,r,s+.044],16777215,24)}Bs("wall-condenser","Condenser","AC Units",{shape:Xt("Fans",["Single","Twin"]),side:Kh,mount:Jh},i=>[.9,i.shape==="Twin"?1.24:.72,.4],(i,t,{h:e,side:n})=>{let{box:r,rod:s,tube:o}=i;for(let c of[-1,1]){let l=c*.28;r("stripe",[.044,.32,.026],[l,.16,-.187],.003),r("stripe",[.044,.026,.35],[l,.167,-.025],.003),s("stripe",.014,[l,.024,-.18],[l,.16,.087])}r("paint",[.78,e-.18,.31],[-n*.06,(e+.18)/2,0],.016);for(let c=0;c<(t.shape==="Twin"?2:1);c++)Sg(i,-n*.18,.45+c*.52,.155,t.seed+c);let a=n*.205;r("paint",[.193,e-.245,.014],[a,(e+.18)/2,.158],.006,15395562),$l(i,a,(e+.18)/2,.165,.158,e-.34),Qh(i,a,(e+.18)/2,.165,.165,e-.28);for(let c of[.31,.375])o("stripe",.013,[[n*.32,c,0],[n*.403,c,0],[n*.432,c,-.056],[n*.432,c,-.2]]),s("steel",.021,[n*.33,c,0],[n*.366,c,0],16777215,8)},{shape:"Twin",side:"Left"});Bs("service-panel","Service box","Service Boxes",{shape:Xt("Case",["Tall","Wide","Square"]),side:Kh,feed:Xt("Feed",["Conduit","Cables"])},i=>[i.shape==="Wide"?.58:.36,(i.shape==="Tall"?.55:i.shape==="Wide"?.29:.36)+(i.feed==="Conduit"?.86:.18),.19],(i,t,{w:e,h:n,side:r})=>{let{box:s,rod:o,tube:a}=i,c=t.feed==="Conduit"?.86:.18,l=(c+n)/2;s("paint",[e-.016,n-c-.018,.146],[0,l,-.022],.008),s("stripe",[e-.026,n-c-.035,.009],[0,l,.053],.003),s("paint",[e-.036,n-c-.046,.018],[0,l,.065],.005),s("paint",[e,.018,.19],[0,n-.009,0],.004),s("stripe",[.042,.033,.021],[-r*(e/2-.047),l,.084],.004),s("steel",[.078,.034,.003],[r*(e/2-.073),n-.069,.075]);for(let h of[-1,1])s("steel",[.012,.043,.014],[r*(e/2-.018),l+h*(n-c)*.29,.07],.003);if(t.feed==="Conduit"){let h=r*(e/2-.045);o("paint",.03,[h,0,-.061],[h,c+.02,-.061]);for(let u of[.035,.43,.815])o("stripe",.034,[h,u-.014,-.061],[h,u+.014,-.061])}for(let h=0;h<3;h++){let u=r*(h*.036-.09),f=t.feed==="Conduit"?c-.13:.009;a("stripe",.009,[[u,c+.018,0],[u,f+.03,0],[u,f,-.024],[u,f,-.095]])}},{shape:"Wide",side:"Left",feed:"Cables",finish:"#c5a356"});Bs("switch-cabinet","Utility cabinet","Cabinets",{shape:Xt("Doors",["Double","Single"]),vent:Xt("Louvers",["Horizontal","Vertical"])},i=>[i.shape==="Double"?1.02:.61,1.62,.558],(i,t,{w:e,h:n})=>{let{box:r}=i,s=t.shape==="Double"?2:1,o=(e-.05)/s;r("paint",[e-.084,.48,.46],[0,.24,0],.009,12500670),r("stripe",[e-.06,.042,.48],[0,.48,0],.004),r("paint",[e-.02,1.096,.48],[0,1.042,-.02],.01),r("paint",[e,.032,.558],[0,n-.016,0],.006),r("stripe",[e-.04,1.073,.012],[0,1.042,.222],.003,Zl);for(let c=0;c<s;c++){let l=(c-(s-1)/2)*o;r("paint",[o-.008,1.06,.019],[l,1.042,.235],.006),$l(i,l,1.32,.244,o-.12,.224,t.vent==="Vertical");for(let h of[.66,1.44])r("steel",[.012,.068,.014],[l+(c?1:-1)*(o/2-.007),h,.24],.003)}let a=s===2?-.032:e/2-.069;r("stripe",[.029,.112,.024],[a,1,.257],.005),r("steel",[.013,.064,.012],[a,1.008,.263],.003)},{shape:"Single",vent:"Vertical"},[Di[1],Di[2],Di[0],Di[4]]);Bs("wall-louver","Wall vent","Vents",{shape:Xt("Frame",["Square","Wide","Tall"]),vent:Xt("Louvers",["Horizontal","Vertical"]),mount:Jh},i=>[i.shape==="Wide"?.75:.42,i.shape==="Tall"?.65:.42,.08],(i,t,{w:e,h:n})=>{i.box("paint",[e,n,.046],[0,n/2,-.017],.007),$l(i,0,n/2,.006,e-.054,n-.054,t.vent==="Vertical"),Qh(i,0,n/2,.006,e-.028,n-.028)},{shape:"Wide",vent:"Vertical"},[Di[4],...Di]);Bs("utility-pipe","Pipe","Pipes",{shape:Xt("Bend",["Gooseneck","Guard","Elbow"]),side:Xt("Direction",["Right","Left"])},i=>[i.shape==="Guard"?1.2:i.shape==="Gooseneck"?.377:.42,i.shape==="Guard"?.33:1.21,.19],(i,t,{w:e,h:n,side:r})=>{let{rod:s,tube:o}=i,a=t.shape==="Guard",c=t.shape==="Elbow",l=r*(a?e/2-.095:.115),h=a?.13:.115,u=n-(c?.052:a?.047:.046)-h;function f(m){s("paint",.046,[m,0,0],[m,u,0],16777215,24),s("stripe",.095,[m,0,0],[m,.019,0],16777215,24),s("stripe",.055,[m,.018,0],[m,.062,0]);for(let x of[-1,1])for(let v of[-1,1])s("steel",.008,[m+x*.054,.017,v*.054],[m+x*.054,.03,v*.054],16777215,6)}function d(m,x){let v=[];for(let y=0;y<=10;y++){let _=y*Ke/40;v.push([m+x*h*(1-Math.cos(_)),u+h*Math.sin(_),0])}o("paint",.046,v)}if(f(-l),d(-l,r),a){f(l);for(let m of[.23,.29]){let x=l-r*m;s("stripe",.047,[x-.016,n-.046,0],[x+.016,n-.046,0])}d(l,-r),s("paint",.046,[-l+r*h,n-.046,0],[l-r*h,n-.046,0])}else{c?s("paint",.046,[0,u+h,0],[l+r*.076,u+h,0]):d(l,-r);let m=c?[l+r*.076,u+h,0]:[l,u-.19,0],x=c?0:1,v=y=>m.map((_,b)=>b===x?_+y*(c?r:-1):_);c||s("paint",.046,[l,u,0],m),s("stripe",.052,v(-.013),v(.018)),s("stripe",.04,v(.018),v(.019),3355443),c||(i.offsetX=r*.0215)}},{shape:"Guard",side:"Left"},["776052 493c36","c29742 594931",...Di]);var ks=i=>i*Math.PI/180,$t=([i,t],[e,n])=>[i+e,t+n],ee=([i,t],[e,n])=>[i-e,t-n],ze=([i,t],e)=>[i*e,t*e],Ui=([i,t],[e,n])=>i*e+t*n,eu=i=>Math.hypot(...i),Ht=(i,t)=>eu(ee(i,t)),hi=i=>ze(i,1/(eu(i)||1)),Ni=([i,t])=>[-t,i];function fe([i,t],e){let n=Math.cos(ks(e)),r=Math.sin(ks(e));return[i*n+t*r,t*n-i*r]}var Fi=([i,t])=>Math.atan2(-t,i)*180/Math.PI,an=i=>((i+180)%360+360)%360-180;function Qo(i,t,e){let n=ee(e,t);return $t(t,ze(n,Math.max(0,Math.min(1,Ui(ee(i,t),n)/(Ui(n,n)||1)))))}function hr(i){let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=i[n][0]*i[e][1]-i[e][0]*i[n][1];return t/2}var Hn=i=>i.reduce((t,e)=>t+e.reduce((n,r,s)=>n+(s?-1:1)*Math.abs(hr(r)),0),0);function tu([i,t],e){let n=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){let[o,a]=e[r],[c,l]=e[s];a>t!=l>t&&i<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n}var ur=(i,t)=>i.some(([e,...n])=>tu(t,e)&&!n.some(r=>tu(t,r))),Oi=(i,t)=>i.map(e=>e.map(n=>n.map(r=>$t(t.position,fe(r,t.rotation))))),zs=()=>crypto.randomUUID();function Vr(i,t,e,n=!1){t.forEach((r,s)=>i[s?"lineTo":"moveTo"](...e(r))),n&&i.closePath()}function ta(i,t,e){i.beginPath();for(let n of t)for(let r of n)Vr(i,r,e,!0)}function Ot(i,t,e,n,r,s=1){ta(i,t,e),n&&(i.fillStyle=n,i.fill("evenodd")),r&&(i.strokeStyle=r,i.lineWidth=s,i.stroke())}function Bi(i,t,e,n,r){i.beginPath(),i.arc(...t,e,0,Math.PI*2),i.fillStyle=n,i.fill(),r&&(i.strokeStyle=r,i.lineWidth=1.6,i.stroke())}function nu(i){if(!i.objects?.some(s=>s.category==="unit"))return i;let t=[...i.land],e=[...i.roads],n=[],r={...i.assets};for(let s of i.objects){if(s.category!=="unit"){n.push(s);continue}let o=r[s.assetKey].record.doc,a=l=>$t(s.position,fe(l,s.rotation)),c=l=>s.instanceId+"/"+l;for(let[l,h]of[[o.land,t],[o.roads,e]])for(let u of l)h.push({...u,id:c(u.id),points:u.points.map(a)});for(let l of o.objects){let h=s.assetKey+"/"+l.assetKey;r[h]=o.assets[l.assetKey],n.push({...l,instanceId:c(l.instanceId),assetKey:h,position:a(l.position),rotation:l.rotation+s.rotation,elevation:l.elevation??0})}}return{...i,land:t,roads:e,objects:n,assets:r}}var Ve=Ea(Kl(),1);var fr={Oak:[8,.49,.31,.051,.64,1462846,8698184],Maple:[7,.36,.3,.055,.85,2317366,11914051],Birch:[10,.24,.32,.035,.57,4354104,13359447],Poplar:[13,.135,.18,.029,.67,2381111,10012245],Willow:[8,.4,.29,.068,.23,3629883,12373078],Pine:[11,.24,.12,.046,.32,1260601,5868900]},wg=new Map,iu=i=>wg.get(i)??i;function ea(i){let t=i.record.height*.024,e=Array.from({length:16},(n,r)=>[t*Math.cos(r*Math.PI/8),t*Math.sin(r*Math.PI/8)]);return e.push(e[0]),[[e]]}function Vs(i){let t=i?.record,e=i?.silhouette?.layers;return i?.category==="tree"&&i.generatorVersion===1&&t&&i.seed===t.seed&&Number.isInteger(t.seed)&&t.seed>=0&&t.seed<=4294967295&&Object.hasOwn(fr,t.family)&&["Summer","Autumn"].includes(t.season)&&[["height",2,24],["spread",.6,1.5],["density",0,1.5],["size",.6,1.6]].every(([n,r,s])=>Number.isFinite(t[n])&&t[n]>=r&&t[n]<=s)&&i.assetId===t.family+"-"+t.seed&&["width","depth"].every(n=>Number.isFinite(i.silhouette[n])&&i.silhouette[n]>0)&&["plot","footprint"].every(n=>e?.[n]?.length===1&&e[n][0]?.length===1&&e[n][0][0]?.length===49&&Array.isArray(e[n][0][0])&&e[n][0][0].every(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isFinite)))}function ru(i){let t=i.userData,e=t.seed,n=t.family+"-"+e,r=Array(48).fill(.01),s=Math.PI/24;for(let c of i.children){let l=c.geometry.attributes.position;for(let h=0;h<l.count;h++){let u=l.getX(h)*i.scale.x,f=l.getZ(h)*i.scale.z,d=(48+Math.round(Math.atan2(f,u)/s))%48;r[d]=Math.max(r[d],Math.hypot(u,f))}}let o=r.map((c,l)=>{let h=Math.max(c,r[(l+1)%48],r[(l+47)%48])*1.004;return[h*Math.cos(l*s),h*Math.sin(l*s)]});o.push(o[0]);let a=c=>2*Math.max(...o.map(l=>Math.abs(l[c])));return{category:"tree",generatorVersion:1,record:t,seed:e,assetId:n,silhouette:{...Ai,id:n,width:a(0),depth:a(1),layers:{plot:[[o]],footprint:[[o]]}}}}var Gr=[{id:"alley",name:"Alleyway",width:3,lanes:0,description:"Walking & two-wheelers"},{id:"local",name:"Small road",width:7,lanes:2,description:"2 lanes \xB7 two-way"},{id:"broad",name:"Broad road",width:16,lanes:4,description:"4 lanes \xB7 raised median"}],Ql=i=>i.type==="broad"?Math.min(2,i.width*.125):0;function su(i,t,e){let n=Ql(i);return i.width*(t/e-.5)+(t<e/2?-n/4:t>e/2?n/4:0)}var ki={key:"roads",name:"Roads",minimum:2,closed:!1,valid:i=>i.length>=2&&i.slice(1).every((t,e)=>Ht(t,i[e])>.01),create:(i,t,e)=>({id:i,points:t,type:e.id,width:e.width})};function ou(i){if(i.length<=2)return i;let t=[i[0]],e=i.map((n,r)=>{let s=i[r-1]||n,o=i[r+1]||n;return ze(hi(ee(o,s)),Math.min(r?Ht(s,n):1/0,r<i.length-1?Ht(n,o):1/0))});for(let n=1;n<i.length;n++){let r=i[n-1],s=i[n],o=Math.min(56,Math.max(6,Math.ceil(Ht(r,s)/3)));for(let a=1;a<=o;a++){let c=a/o,l=1-c;t.push(r.map((h,u)=>h*l*l*(1+2*c)+s[u]*c*c*(1+2*l)+c*l*(l*e[n-1][u]-c*e[n][u])))}}return t}var au=i=>i.map(t=>Math.round(t*1e5)/1e5);function Eg(i){let t=i.sort((n,r)=>n[0]-r[0]||n[1]-r[1]);function e(n){let r=[];for(let s of n){for(;r.length>1;){let o=r.at(-2),a=r.at(-1);if((a[0]-o[0])*(s[1]-o[1])>(a[1]-o[1])*(s[0]-o[0]))break;r.pop()}r.push(s)}return r.pop(),r}return e(t).concat(e(t.reverse()))}var ia=2.5,ec=.1;function na(i,t){let e=[],n=Array.from({length:32},(s,o)=>[t*Math.cos(o*Math.PI/16),t*Math.sin(o*Math.PI/16)]),r=i.map(s=>n.map(o=>au($t(s,o))));for(let s=1;s<r.length;s++)e.push([Eg([...r[s-1],...r[s]])]);return Ve.default.union(...e)}var tc=new WeakMap;function Tg(i){if(tc.has(i))return tc.get(i);let t=ou(i.points),e=i.width/2,n={line:t,polys:na(t,e),outer:i.type==="alley"?null:na(t,e+ia)};return tc.set(i,n),n}function Bn(i){i=nu(i);let t=i.land.length?Ve.default.union(...i.land.map(u=>[u.points])):[],e=i.roads.map(Tg),n=i.roads.map((u,f)=>{let{line:d,polys:m}=e[f];return{...u,line:d,polys:Ve.default.intersection(t,m)}}),r=e.length?Ve.default.union(...e.map(u=>u.polys)):[],s=r.length?Ve.default.intersection(t,r):[],o=(r.length?Ve.default.difference(t,r):t).filter(u=>Hn([u])>1e-6),a=e.map(u=>u.outer).filter(Boolean),c=a.length?Ve.default.intersection(o,Ve.default.union(...a)):[],l=[];for(let[u,f]of i.roads.entries()){let d=Ql(f);if(!d)continue;let m=e[u].line.map(y=>[...y]);for(let y=0;y<2;y++){y&&m.reverse();let _=2;for(;m.length>1&&Ht(m[0],m[1])<=_;)_-=Ht(m[0],m[1]),m.shift();m.length>1&&(m[0]=$t(m[0],ze(hi(ee(m[1],m[0])),_)))}if(m.length<2)continue;let x=i.roads.filter((y,_)=>_!==u).map(y=>na(ou(y.points),y.width/2+1)),v=Ve.default.difference(Ve.default.intersection(t,na(m,d/2)),...x);l.push(...v)}let h=l.length?Ve.default.union(...l):[];return ra({land:t,roads:s,plots:o,routes:n,verge:c,medians:h},i)}function ra(i,t){let e=[],n=[];if(i.verge.length)for(let c of t.objects||[]){let l=t.assets[c.assetKey],h=l.silhouette;if(l.category==="prop")continue;if(l.record?.plan?.site){n.push(...Oi(h.layers.plot,c));continue}let{paths:u=[],driveway:f=[],gates:d=[]}=h.layers,m=l.category==="tree"?ea(l):h.layers.footprint||[],x=[],v=h.depth/2;for(let[_]of[...u,...f])for(let b=1;b<_.length;b++){let[M,w]=_[b-1],[A,R]=_[b];if(Math.abs(w-v)>.001||Math.abs(R-v)>.001||M===A)continue;let E=$t(c.position,fe([(M+A)/2,v+.02],c.rotation));if(!ur(i.verge,E))continue;let L=v+2*ia;x.push([[[M,v-.01],[A,v-.01],[A,L],[M,L]]])}let y=_=>_.map(b=>b.map(M=>M.map(au)));n.push(...y(Oi(m,c))),e.push(...y(Oi([...u,...f,...d,...x],c)))}let r=e.length?Ve.default.intersection(i.verge,Ve.default.union(...e)):[],s=Ve.default.difference(i.verge,r,...n),o=r.length?Ve.default.union(i.roads,r):i.roads,a=i.medians?.length?Ve.default.difference(o,i.medians):o;return{...i,footpaths:s,entrances:r,pavement:a}}function sa(i,t,e,n,r){Ot(i,e.land,t,"#8fd5ed30","#effcff",2);for(let s of e.plots)Ot(i,[s],t,"#94edee16","#bbf5ff99",1);if(Ot(i,e.footpaths,t,"#b3cad6","#dbeef7",.7),!!e.roads.length){Ot(i,e.pavement,t,"#103f74","#f2fbff",1.8),Ot(i,e.medians,t,"#b3cad6","#dbeef7",.7),i.save(),ta(i,e.roads,t),i.clip("evenodd");for(let s of e.routes){s.id===n&&Ot(i,s.polys,t,"#58dce447");let o=Gr.find(a=>a.id===s.type)?.lanes||0;if(!(!o||r*s.width<8)){i.save();for(let a of e.routes)s.id===a.id||!a.polys.length||(ta(i,a.polys,t),i.rect(-1,-1,i.canvas.width+2,i.canvas.height+2),i.clip("evenodd"));for(let a=1;a<o;a++){if(s.type==="broad"&&a===o/2)continue;let c=s.line.map((l,h)=>{let u=ee(s.line[h+1]||l,s.line[h-1]||l);return $t(l,ze(Ni(hi(u)),su(s,a,o)))});i.strokeStyle=a===o/2?"#fff2bc":"#ffffffbb",i.lineWidth=1.2,i.setLineDash(o>2&&a===o/2?[]:[7,6]),i.beginPath(),Vr(i,c,t),i.stroke()}i.restore()}}i.restore()}}function lu(i,t,e=2){let n=i.map(t),r=new Set([0,i.length-1]),s=[[0,i.length-1]];for(;s.length;){let[o,a]=s.pop(),c=e,l;for(let h=o+1;h<a;h++){let u=Ht(n[h],Qo(n[h],n[o],n[a]));u>c&&(c=u,l=h)}l!=null&&(r.add(l),s.push([o,l],[l,a]))}return[...r].sort((o,a)=>o-a).map(o=>i[o])}function Ag(i,t,e,n){let r=(s,o,a)=>Ui(Ni(ee(o,s)),ee(a,s));return Math.max(i[0],t[0])<Math.min(e[0],n[0])||Math.max(e[0],n[0])<Math.min(i[0],t[0])||Math.max(i[1],t[1])<Math.min(e[1],n[1])||Math.max(e[1],n[1])<Math.min(i[1],t[1])?!1:r(i,t,e)*r(i,t,n)<=0&&r(e,n,i)*r(e,n,t)<=0}function nc(i){let t=i.length;if(t<3||Math.abs(hr(i))<.1)return!1;for(let e=0;e<t;e++){let n=i[e],r=i[(e+1)%t];if(Ht(n,r)<.001)return!1;for(let s=e+2;s<t;s++)if(!(e===0&&s===t-1)&&Ag(n,r,i[s],i[(s+1)%t]))return!1}return!0}var cu={key:"land",name:"Land",minimum:3,closed:!0,valid:nc,create:(i,t)=>({id:i,points:t})};var Hr=Ea(Kl(),1);var ic=(i,t)=>$t(i.position,fe(t,i.rotation));function Cg(i,t,e){let n=e.silhouette.rail?.berth;if(n&&Math.abs(an(2*(i.rotation-t.rotation)))<1e-4&&Ht(i.position,ic(t,n.point))<1e-5)return n.height}function oa(i,t){return i.o.category==="prop"&&t.o.category==="prop"&&i.asset.silhouette.rail?.train&&Cg(i.o,t.o,t.asset)!==void 0}function hu(i,t,e,n){let{asset:r,o:s}=i,o=r.silhouette.rail,a=[];for(let c of t){let h=function(u,f,d,m){u=c.o.instanceId+":rail:"+u;let x=u===n,v=Ht(e.project(f),e.project(s.position)),y=Ht(f,s.position);if(y>7||v>(x?34:24)&&y>1.35)return;let _=[-1,1].map(b=>$t(m,fe([0,b*1.84],d)));a.push({id:u,motion:v,line:_,score:v-(x?4:0)+Math.abs(an(d-s.rotation))*.01,pose:{...s,position:f,rotation:an(d)}})},l=c.asset.silhouette.rail;if(!(!l?.connectors||c.o.instanceId===s.instanceId)){if(o.train&&l.berth){let u=ic(c.o,l.berth.point),f=Math.abs(an(s.rotation-c.o.rotation))>90;h("train",u,c.o.rotation+(f?180:0),u)}for(let[u,f]of(o.connectors??[]).entries())for(let[d,m]of l.connectors.entries()){if(f.height!==m.height)continue;let x=c.o.rotation+m.yaw+180-f.yaw,v=ic(c.o,m.point);h(u+"-"+d,ee(v,fe(f.point,x)),x,v)}}}return a.sort((c,l)=>c.score-l.score)}function uu(i,t,e,n,r){let{rail:s,layers:o}=t.silhouette,a=r?"#ff656a":t.record.color;if(Ot(i,o.footprint,e,r?"#b33246":s.train?t.record.finish:"#53626d",n),s.train){let{width:c,depth:l}=t.silhouette,h=(u,f,d,m)=>[[[[u,f],[u+d,f],[u+d,f+m],[u,f+m],[u,f]]]];for(let u of[-1,1])Ot(i,h(-.47*c,l*u*.39-.05*l,c*.94,.1*l),e,a),Ot(i,h(c*u*.21-c*.094,-.23*l,.188*c,.46*l),e,"#72858a"),Ot(i,h(c*u*.45-c*.024,-.37*l,.048*c,.74*l),e,"#20384c");return}o.platform&&Ot(i,o.platform,e,r?a:t.record.finish,"#fff1a3"),o.supports&&Ot(i,o.supports,e,"#b2bdc8","#182e3f"),Ot(i,o.rails,e,"#f6f3e7","#e9fafb",1);for(let c of s.connectors)Bi(i,e(c.point),3.6,c.height===le(4)?"#c199ff":c.height?"#ffb548":"#45e8ba","#0f344c")}var zi=new Map;function aa(i){if(!i.id||zi.has(i.id)||!i.shape||!i.draw)throw Error("Invalid or duplicate category");zi.set(i.id,i)}function Vi(i){let t=zi.get(i.category);if(!t)throw Error("Unknown category: "+i.category);return t}function Rg(i,t,e){let n=t.record?.plan,r=n?.apartments;if(!r)return;if(n.parking==="basement"){let{drivewayEdge:[o,a]}=t.silhouette.anchors,c=[[o-.32,a-2],[o+.32,a-2],[o+.32,a-5],[o+1.25,a-5],[o,a-7],[o-1.25,a-5],[o-.32,a-5],[o-.32,a-2]];Ot(i,[[c]],e,"#274b67");return}let s=r.bays.map(({x:o,z:a,across:c})=>{let l=c?2.5:1.28,h=c?1.28:2.5;return[[[o-l,a-h],[o+l,a-h],[o+l,a+h],[o-l,a+h],[o-l,a-h]]]});s.length&&Ot(i,s,e,"#759bad","#eefaff",.9)}function Ig(i,t,e,{invalid:n=!1,selected:r=!1,card:s=!1}={}){let o=t.silhouette.layers,a=n?"#ff656a":r?"#70ffdf":"#e2faff";Ot(i,o.plot,e,s?"#194e75":n?"#ed37404a":"#1b517635",s?"#cdefff":a,s?1:.75),Ot(i,o.driveway,e,"#98b5c6"),Rg(i,t,e),Ot(i,o.paths,e,"#ffc678"),Ot(i,o.house,e,n?"#de4959":"#73bacd"),Ot(i,o.footprint,e,t.record?.plan?.shop&&!n&&!r?"#ffaccd":a,"#1c5a7a",.8),o.excavation&&(Ot(i,o.excavation,e,"#c1935b","#84562f"),Ot(i,o.bed,e,"#895d41"),Ot(i,o.stock,e,"#d8b277","#71543c")),o.fence&&Ot(i,o.fence,e,"#b0cadf"),o.gates&&Ot(i,o.gates,e,"#ffa951"),(r||n)&&Ot(i,o.footprint,e,null,a,2)}aa({id:"house",name:"Houses",shape:(i,t)=>t||i.record?.plan?.site?i.silhouette.layers.plot:i.silhouette.layers.footprint,draw:Ig});var fu=(i,t,e)=>Oi(Vi(i).shape(i,e),t);aa({id:"tree",name:"Trees",shape:ea,draw(i,t,e,{invalid:n,selected:r}={}){let s=t.silhouette.layers.plot[0][0],o=t.record.season==="Autumn"&&t.record.family!=="Pine";Ot(i,[[s]],e,n?"#aa343455":o?"#b55c2966":"#286b4966",n?"#ff6868":r?"#fff":"#d4ffbd",r?2:1);for(let h of[.74,.42]){let u=s.map(([f,d])=>[f*h,d*h]);Ot(i,[[u]],e,o?"#ffd14b77":"#aeed7277")}if(t.assetId.startsWith("hydrant-")){let h=depth*.48,f=[[0,-depth*.17],[0,h],[-width*.18,h-depth*.19],[0,h],[width*.18,h-depth*.19]].map(e);i.save(),i.beginPath(),f.forEach(([d,m],x)=>x?i.lineTo(d,m):i.moveTo(d,m)),i.lineJoin="round",i.lineCap="round",i.strokeStyle="#143550",i.lineWidth=5,i.stroke(),i.strokeStyle=n?"#ff656a":"#ffffff",i.lineWidth=2,i.stroke(),i.restore()}let[c,l]=e([0,0]);i.beginPath(),i.arc(c,l,4.5,0,Math.PI*2),i.fillStyle="#493b27",i.fill(),i.strokeStyle=r?"#60ffe2":"#ffdd88",i.lineWidth=2,i.stroke()}});function Pg(i,{record:t,silhouette:{layers:e,width:n,depth:r}},s,o){let a=(l,h,u,f)=>[[[[l,h],[l+u,h],[l+u,h+f],[l,h+f],[l,h]]]],c=l=>[[Array.from({length:33},(h,u)=>{let f=u*Math.PI/16;return[n*l*Math.sin(f),r*l*Math.cos(f)]})]];if(Ot(i,e.canopy,s,t.finish+"33",o),["wall-condenser","service-panel","switch-cabinet","wall-louver","utility-pipe"].includes(t.type))Ot(i,e.footprint,s,t.finish,o),Ot(i,a(-n/2,r*.28,n,r*.22),s,t.color),t.type==="switch-cabinet"&&t.shape==="Double"&&Ot(i,a(-n*.012,0,n*.024,r*.5),s,t.color),t.type==="wall-condenser"&&Ot(i,a((t.side==="Left"?-.34:.18)*n,r*.34,n*.16,r*.16),s,t.finish);else if(t.type==="dumpster"){Ot(i,e.footprint,s,t.finish,o);for(let l of["Left","Right"]){let h=t.lids==="Both open"||t.lids===l+" open";Ot(i,a(l==="Left"?-.43*n:.01*n,-.21*r,.42*n,.65*r),s,h?"#122b24":t.color,"#bac4bf")}}else if(t.type==="cardboard-box")Ot(i,e.footprint,s,t.finish,o),t.flaps==="Closed"?Ot(i,a(-n/2,-r*.055,n,r*.11),s,t.color):Ot(i,a(-n*.21,-r*.21,n*.42,r*.42),s,"#775135");else{Ot(i,c(.46),s,t.finish,o,1.5);let l=t.type==="garbage-bin"&&t.lid==="Open"?"#293338":t.color;Ot(i,c(t.type==="garbage-bag"?.11:.34),s,l,o),(t.type==="metal-barrel"||t.type==="pipe-bollard")&&Ot(i,c(.27),s,t.finish)}}function du(i){let t=2166136261;for(let e of JSON.stringify([i.generatorVersion,i.record,i.silhouette]))t=Math.imul(t^e.charCodeAt(0),16777619);return i.category+":"+i.assetId+"@"+(t>>>0).toString(16)}aa({id:"prop",name:"Asset Maker",shape:i=>i.silhouette.layers.footprint,draw(i,t,e,{invalid:n=!1,selected:r=!1}={}){let{width:s,depth:o,layers:a}=t.silhouette,c=r?"#ffffff":"#d39b36";if(t.silhouette.rail)return uu(i,t,e,c,n);let l=sn.get(t.record.type)?.fields;if(l&&!n)Pg(i,t,e,c);else if(t.assetId.startsWith("hydrant-")&&!n)Ot(i,a.canopy,e,t.record.color,c,1),Ot(i,a.footprint,e,t.record.finish,c,1);else if(t.assetId==="street-l"||t.assetId==="street-t")for(let f of t.assetId==="street-l"?[1]:[-1,1]){let d=f*s/2,m=(x,v,y)=>[[[[x,-y],[v,-y],[v,y],[x,y],[x,-y]]]];Ot(i,m(0,d*.64,o*.095),e,n?"#ff656a":"#ffda83",c,1),Ot(i,m(d*.59,d,o*.36),e,n?"#ff656a":"#fff3bd",c,1)}else Ot(i,a.canopy,e,n?"#ff656a55":"#f8d78a55",c,1);if((n||!l&&!t.assetId.startsWith("hydrant-"))&&Ot(i,t.silhouette.layers.footprint,e,n?"#ff656a":"#ffdd88",r?"#ffffff":"#705b31",2),t.assetId.startsWith("hydrant-")){let f=o*.48,m=[[0,-o*.17],[0,f],[-s*.18,f-o*.19],[0,f],[s*.18,f-o*.19]].map(e);i.save(),i.beginPath(),m.forEach(([x,v],y)=>y?i.lineTo(x,v):i.moveTo(x,v)),i.lineJoin="round",i.lineCap="round",i.strokeStyle="#143550",i.lineWidth=5,i.stroke(),i.strokeStyle=n?"#ff656a":"#ffffff",i.lineWidth=2,i.stroke(),i.restore()}let[h,u]=e([0,0]);i.save(),i.beginPath(),i.arc(h,u,4.5,0,Math.PI*2),i.fillStyle=n?"#ff3434":"#143550",i.fill(),i.strokeStyle=r?"#60ffe2":"#ffda83",i.lineWidth=2,i.stroke(),i.restore()},subscribe(i){i(Eh(zo()));let t=document.createElement("iframe");t.hidden=!0,t.title="Asset Maker catalogue",window.addEventListener("message",e=>{e.source!==t.contentWindow||e.data?.channel!=="asset-maker.catalogue/1"||location.protocol!=="file:"&&e.origin!==location.origin||!Array.isArray(e.data.groups)||!e.data.groups.every(n=>typeof n.slug=="string"&&typeof n.name=="string"&&Array.isArray(n.items)&&n.items.every(r=>ko(r.asset)))||i(e.data.groups)}),t.src="../asset-maker/index.html#map-catalogue",document.body.append(t)}});function la(i){return i.groups.map(t=>({name:t.name,slug:t.slug,category:"house",items:t.items.map(({record:e,planView:n,image:r})=>{let{bookmarked:s,...o}=e;return{asset:{category:"house",assetId:e.id,seed:e.seed,generatorVersion:i.generatorVersion,record:o,silhouette:n},image:r,bookmarked:s,label:t.name+" "+e.label,title:e.plan.title}}).sort((e,n)=>Number(n.bookmarked)-Number(e.bookmarked))}))}var rc=new WeakMap;aa({id:"unit",name:"Workbench",shape:i=>i.silhouette.layers.plot,draw(i,t,e,{card:n,selected:r,invalid:s}={}){let{doc:o}=t.record;if(n){rc.has(t)||rc.set(t,Bn(o));let[a,c]=e([0,0]),[l,h]=e([1,0]);sa(i,e,rc.get(t),null,Math.hypot(l-a,h-c))}for(let a of o.objects){let c=o.assets[a.assetKey];Vi(c).draw(i,c,l=>e($t(a.position,fe(l,a.rotation))),{invalid:s})}Ot(i,t.silhouette.layers.plot,e,null,s?"#ff656a":r?"#60ffe2":"#b4e2dc",1)}});function ca(i,t){return{instanceId:zs(),category:i.category,assetId:i.assetId,assetKey:du(i),position:t,rotation:0,seed:i.seed,generatorVersion:i.generatorVersion}}function Lg(i){let t=1/0,e=1/0,n=-1/0,r=-1/0;for(let s of i)for(let[o,a]of s[0])t=Math.min(t,o),e=Math.min(e,a),n=Math.max(n,o),r=Math.max(r,a);return{x:t,z:e,right:n,end:r}}function Dg(i,t){return i.x<t.right&&i.right>t.x&&i.z<t.end&&i.end>t.z}function An(i,t){let e=i.assets[t.assetKey],n=fu(e,t,i.wholePlots);return{o:t,asset:e,shape:n,box:Lg(n)}}function Wn(i,t,e,n=[],r){try{let{shape:s,box:o,o:a}=i;if(a.category==="unit")return"";let c=f=>Hn(Hr.default.difference(s,[f]))<1e-6,l=a.category==="prop"&&["street-l","street-t","lantern-garden","lantern-heritage"].includes(a.assetId),h=a.category==="prop"&&i.asset.silhouette.layers.supports;if(a.category==="prop"&&["metro-ground","metro-bend"].includes(a.assetId)&&r){if(!r.land.some(c))return"Keep ground track on land";for(let f of r.routes)if(f.type!=="local"&&f.type!=="alley"&&Hn(Hr.default.intersection(s,f.polys))>1e-6)return"Use elevated track to cross a four-lane road"}else if(h){if(!h.length&&r&&!r.land.some(c))return"Keep the bridge over mapped land";for(let f of Oi(h,a))if(!t.some(d=>Hn(Hr.default.difference([f],[d]))<1e-6)&&!n.some(d=>Hn(Hr.default.difference([f],[d]))<1e-6))return"Keep each metro pier and the ramp base on land or a divider"}else if(!t.some(c)&&!(l&&n.some(c))&&!(i.asset.silhouette.rail?.train&&e.some(f=>oa(i,f))))return l?"Keep the pole base completely on land or a raised divider":"Stay inside one plot, clear of roads";for(let f of e)if(!(f.o.instanceId===a.instanceId||!Dg(o,f.box))&&!(oa(i,f)||oa(f,i))&&Hn(Hr.default.intersection(s,f.shape))>1e-6)return"Placements cannot overlap";return""}catch{return"Too close to a boundary. Move slightly and try again."}}function pu(i){let t=[];for(let[e]of i){let n=hr(e)>0;for(let r=1;r<e.length;r++){let s=e[r-1],o=e[r];Ht(s,o)>.03&&t.push(n?[s,o]:[o,s])}}return t}function mu(i,t,e,n,r,s,o=[],a){let c=An(i,t);if(t.category==="unit")return;if(c.asset.silhouette.rail)return hu(c,e,r,s).find(x=>!Wn(An(i,x.pose),n,e,o,a));let l=pu(c.shape),h=[],u=x=>r.project(x),f=u(t.position),d=c.shape.flatMap(([x])=>x),m=Math.max(...d.map(x=>Ht(f,u(x))));for(let x of e){if(x.o.instanceId===t.instanceId)continue;let{x:v,z:y,right:_,end:b}=x.box,M=[Math.max(v,Math.min(_,t.position[0])),Math.max(y,Math.min(b,t.position[1]))];Ht(f,u(M))>2*m+24||pu(x.shape).forEach(([w,A],R)=>{let E=hi(ee(A,w)),L=Ni(E),D=Ht(w,A);l.forEach(([P,G],N)=>{let H=an(Fi(E)-Fi(ee(P,G)));if(Math.abs(H)>9)return;let nt=ht=>$t(t.position,fe(ee(ht,t.position),H)),B=nt(P),X=nt(G),Y=Math.max(0,Ui(ee(X,w),E)),q=Math.min(D,Ui(ee(B,w),E));if(q-Y<Math.min(.6,D*.3,Ht(P,G)*.3))return;let F=ze(L,Ui(ee(w,B),L)),j=x.o.instanceId+":"+R+":"+N,K=s===j,st=Ht(f,u($t(t.position,F)));if(st>(K?12:8))return;let tt=0;for(let ht of d)if(tt=Math.max(tt,Ht(u(ht),u($t(nt(ht),F)))),tt>(K?15:11))return;h.push({id:j,motion:tt,score:st+.4*tt-(K?3:0),line:[$t(w,ze(E,Y)),$t(w,ze(E,q))],pose:{...t,rotation:an(t.rotation+H),position:$t(t.position,F)}})})})}return h.sort((x,v)=>x.score-v.score).find(x=>!Wn(An(i,x.pose),n,e,o,a))}function ha(i,t){let{o:e,asset:n}=i,r=$t(e.position,fe([0,-n.silhouette.depth/2],e.rotation)),s=t.project(r);return[s,$t(s,ze(hi(ee(s,t.project(e.position))),27))]}var fa=()=>({land:[],roads:[],objects:[],assets:{},wholePlots:!1});function gu(i,t){let e=Object.fromEntries(i.objects.map(n=>[n.assetKey,i.assets[n.assetKey]]));return{format:"map-maker",version:1,metadata:{...Ai,axes:["x","z"],up:"+Y",front:"+Z",ground:0,rotation:"degrees about +Y",curve:"hermite-v1"},landmass:i.land,roads:i.roads,plots:t.plots.map((n,r)=>({id:"plot-"+(r+1),polygon:n,area:Hn([n])})),footpaths:{width:ia,height:ec,polygons:t.footpaths},medians:{height:ec,polygons:t.medians},pavement:t.pavement,objects:i.objects,assets:e,wholePlots:i.wholePlots}}var ua=i=>Array.isArray(i)&&i.length===2&&i.every(t=>Number.isFinite(t)&&Math.abs(t)<1e8),sc=i=>Array.isArray(i)&&i.every(t=>Array.isArray(t)&&t.length&&t.every(e=>Array.isArray(e)&&e.length>=3&&e.every(ua)));function yu(i){let t=JSON.parse(i);if(t?.format!=="map-maker"||t.version!==1||t.metadata?.units!=="m"||t.metadata.axes?.join()!=="x,z"||t.metadata.up!=="+Y")throw Error("Expected a Map Maker v1 file in meters");let{landmass:e,roads:n,objects:r,assets:s,wholePlots:o}=t;if(![e,n,r].every(Array.isArray)||!s||typeof s!="object")throw Error("Missing map data");let a={land:e,roads:n,objects:r,assets:s,wholePlots:!!o};xu(a,!1);let c=Bn(a),l=r.map(h=>An(a,h));for(let h of l){let u=Wn(h,c.plots,l,c.medians,c);if(u)throw Error(u)}return a}function xu(i,t){let{land:e,roads:n,objects:r,assets:s}=i,o=new Set;function a(c){if(!c||typeof c!="string"||o.has(c))throw Error("Missing or duplicate ID");o.add(c)}for(let c of e)if(a(c.id),!c.points.every(ua)||!nc(c.points))throw Error("Invalid land outline");for(let c of n)if(a(c.id),!c.points.every(ua)||!ki.valid(c.points)||!Gr.some(l=>l.id===c.type)||!Number.isFinite(c.width)||c.width<=0||c.width>200)throw Error("Invalid or unknown road");for(let c of r){a(c.instanceId);let l=s[c.assetKey],h=l?.silhouette;if(!l||l.assetId!==c.assetId||l.seed!==c.seed||l.generatorVersion!==c.generatorVersion||l.category!==c.category||!ua(c.position)||!Number.isFinite(c.rotation)||!h||!Number.isFinite(h.width)||!Number.isFinite(h.depth)||!Object.values(h.layers).every(sc))throw Error("Invalid placement or missing asset");if(c.elevation!==void 0&&!Number.isFinite(c.elevation))throw Error("Invalid elevation");if(l.category==="unit"){if(t)throw Error("Nested units are unsupported");Ug(l)}let u=Vi(l);if(l.category==="tree"&&!Vs(l))throw Error("Invalid Grove tree");if(l.category==="prop"&&!ko(l))throw l.record?.type&&!sn.has(l.record.type)?Error("This build does not support "+l.assetId+". Reload the latest version of the app and reopen the map."):Error("Invalid Asset Maker asset "+l.assetId+" ("+l.generatorVersion+")");if(!u.shape(l,i.wholePlots)?.length||!h.layers.plot?.length)throw Error("Missing collision geometry");if(l.category==="house"&&(!l.record?.plan||l.record.id!==c.assetId||h.id!==c.assetId||!["house","paths","driveway","footprint"].every(f=>sc(h.layers[f]))))throw Error("Incomplete house data")}}function Ug(i){let t=i?.record?.doc;if(i?.category!=="unit"||i.generatorVersion!=="workbench/1"||!t?.land?.length||!Array.isArray(t.objects)||!Array.isArray(t.roads)||!t.assets||!i.silhouette?.layers?.plot?.every(e=>sc([e]))||!i.silhouette.layers.plot.length||![i.silhouette.width,i.silhouette.depth].every(e=>Number.isFinite(e)&&e>0))throw Error("Invalid workbench unit");return xu(t,!0),i}function vu(i){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(i,null,2)],{type:"application/json"})),t.download="map-"+new Date().toISOString().slice(0,10)+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e3)}var dr=le(24),_u={1:135,2:205,4:300},oc=i=>Math.min(1,Math.max(0,i)),Wr=(i,t)=>(i+t)/2,Gs=i=>[Wr(i.left,i.right),Wr(i.top,i.bottom)],Ng=i=>i.record.type;function bu(i,t){for(let e=0;e<4;e++)try{let n=Fg(i,t,e);return{doc:n,geo:Bn(n)}}catch(n){if(e===3||!(n instanceof RangeError||/ring|segment|polygon/i.test(n.message)))throw n}}function Fg({seed:i,size:t=4,transit:e="ground",density:n=0},r,s){if(e==="high"&&t!==5)throw Error("The ramp requires 25 blocks.");i=i+Math.imul(s,2246822507)>>>0;let o=Ue(Math.imul(i^1779033703,2654435769)),a=(O,bt)=>O+(bt-O)*o(),c=O=>O[Math.floor(o()*O.length)],l=(O,bt)=>O.map(St=>({value:St,score:bt(St)})).sort((St,Tt)=>Tt.score-St.score).map(St=>St.value),h=fa();h.wholePlots=!0;let u=new Map;for(let O of r){let bt=O.category==="tree"?"tree":O.record.plan?.townhouse?"townhouse":Ng(O);u.has(bt)||u.set(bt,[]),u.get(bt).push(O)}let f=O=>u.get(O)||[],d=O=>c(f(O)),m=Math.floor(t/2),x=e==="high",v=e==="bridge",y=x?3:m,_=m,b=Array.from({length:t+1},(O,bt)=>(bt-y)*4*dr);if(v)for(let O=1;O<t;O++)b[O]+=Math.sign(b[O])*dr/2;x&&(b[1]-=dr/2);let M=Array(t+1).fill(0);for(let O=_-1;O>=0;O--)M[O]=M[O+1]-(O===_-1?90:a(70,81));for(let O=_+1;O<=t;O++)M[O]=M[O-1]+a(71,82);let w=-18,A=b[0],R=b[t],E=M[0],L=M[t],D=13,P=a(A*.34,R*.34),G=a(23,46),N=O=>L+G*(1-Math.abs(O-P)/(O<P?P-A:R-P)),H=A-D,nt=R+D;h.land.push({id:"district",points:[[H,E-D],[nt,E-D],[nt,N(nt)+D],[P,N(P)+D],[H,N(H)+D]]});function B(O,bt,St,Tt){h.roads.push({id:"street-"+h.roads.length,type:O,points:[bt,St],width:Tt})}let X=O=>O===0&&(v||x)?16:7,Y=O=>O===0?16:7;B("local",[H,N(H)],[P,N(P)],7),B("local",[P,N(P)],[nt,N(nt)],7);for(let O of M.slice(0,-1))B(O===0?"broad":"local",[A-D,O],[R+D,O],Y(O));let q=b.map((O,bt)=>!bt||bt===t||O===0?O:O+(o()<.5?-1:1)*a(17,21)),F=[];for(let[O,bt]of b.entries()){let St=X(bt),Tt=St===16?"broad":"local",I=x&&O===y-1;B(Tt,[bt,E-D],[bt,I?M[_-1]:q[O]===bt?N(bt)+D:0],St),(q[O]!==bt||I)&&B(Tt,[q[O],0],[q[O],N(q[O])+D],St)}let j=c([-1,1])*a(24,53),K=([O,bt])=>oc(1.06+n-.63*Math.hypot((O-j)/145,bt/126)+.12*Math.exp(-Math.abs(bt)/32)+.07*Math.sin((O+bt)/55));for(let O=0;O<t;O++){let bt=O<_?b:q;for(let St=0;St<t;St++){let Tt=O===_-1&&e!=="none",I={row:O,col:St,rail:Tt,left:bt[St]+X(bt[St])/2+2.35,right:bt[St+1]-X(bt[St+1])/2-2.35,top:M[O]+Y(M[O])/2+2.35,bottom:M[O+1]-Y(M[O+1])/2-2.35};Tt&&(I.bottom=w-4),I.urban=oc(K(Gs(I))+a(-.11,.11)),I.trackside=e!=="none"&&O===_-2&&(St===0||St===t-1||e==="ground"),I.avenue=O===_,I.outer=O===t-1,I.sideRoad=!(x&&Tt&&(St===y-1||St===y-2)),I.corner=St===y||St===y-1,I.vertical=!I.outer&&!I.avenue&&I.sideRoad&&I.right-I.left>=61&&(Tt||I.corner||o()<.35),F.push(I)}}let st=l(F.filter(O=>O.avenue),O=>O.urban+o()*.13)[0];st.retail=3;let tt=[],ht=[4,2,1],U=Math.max(1,Math.round(F.length/6));for(let O=0;O<U;O++){let bt=1;O===0?bt=t>=4&&o()<.65?4:2:O===1&&t===5&&(bt=2);for(let St of ht.filter(Tt=>Tt<=bt)){let Tt=f("petrol-pumps").filter(g=>g.record.plan.station.pumps.length===St&&!g.record.plan.station.flow.through);if(!Tt.length)continue;let I=[];for(let g of F){if(g.retail||g.trackside||g.rail||g.fuel||!g.avenue&&!g.corner&&St>1)continue;let S=c(Tt),{width:C,depth:T}=S.silhouette;if(C>g.right-g.left||T>g.bottom-g.top-15)continue;let V=g.avenue||!g.corner&&o()<.5||g.row>_;for(let k of[-1,1]){let Z=[k<0?g.left+C/2:g.right-C/2,V?g.top+T/2:g.bottom-T/2],lt=Math.min(...tt.map(it=>Ht(Z,it.position)/le(Math.max(_u[St],_u[it.n]))));if(lt<1)continue;let z=(g.avenue?2:0)+(g.corner?1:0)+Math.min(2,lt)+o();I.push({b:g,n:St,station:S,position:Z,nearTop:V,sign:k,score:z})}}let p=I.sort((g,S)=>S.score-g.score)[0];if(p){p.b.fuel=p,p.b.vertical=!1,tt.push(p);break}}}let J=l(F.filter(O=>!O.rail&&!O.trackside&&!O.fuel&&!O.retail),O=>1-Math.abs(O.urban-.56)+o()*.26)[0];if(J){J.park=!0;let[O,bt]=Gs(J),St=J.right-J.left;h.roads.push({id:"park-walk",type:"alley",width:2.25,points:[[O-St*.27,M[J.row]],[O-St*.18,bt-9],[O+4,bt+6],[O+St*.24,J.outer?N(O+St*.24):M[J.row+1]]]})}let pt=F.filter(O=>!O.park&&!O.fuel&&!O.rail&&!O.trackside),ft=l(pt.filter(O=>!O.retail),O=>O.urban+(O.corner?.12:0)+o()*.5);for(let O of ft.slice(0,t-2))O.retail=2,O.vertical=!1;let ot=F.filter(O=>O.rail&&O.vertical&&O.col>0&&O.col<t-1);ot.length&&(c(ot).work=!0);let W=l(pt.filter(O=>O.bottom-O.top>=54),O=>O.urban+o()*.85-(O.retail?.8:0));for(let O of W.slice(0,Math.round(t*t*.32)))O.work=!0,O.vertical=!1;for(let O of F){if(O.rail&&O.col>0&&O.col<t-1&&O.right-O.left>67&&(O.lane=Wr(O.left,O.right),B("alley",[O.lane,M[O.row]],[O.lane,O.bottom-5],3)),O.park||O.fuel||O.trackside||O.vertical||O.rail||O.bottom-O.top<(O.retail||O.work?54:59))continue;let bt=O.outer&&N(Gs(O)[0])-O.top>98;!O.work&&!O.retail&&!bt&&o()>.12+.48*O.urban||(O.alley=Wr(O.top,O.bottom),B("alley",[rt(O,O.col),O.alley],[rt(O,O.col+1),O.alley],3))}function rt(O,bt){return(O.row<_?b:q)[bt]}let ut=Bn(h),ct=[],at=[],Q=[];function vt(O,bt,St=0){if(!O)return!1;let Tt=ca(O,bt);Tt.rotation=St,Tt.instanceId="city-"+h.objects.length,h.assets[Tt.assetKey]=O;let I=An(h,Tt);return Wn(I,ut.plots,ct,ut.medians,ut)?!1:(h.objects.push(Tt),ct.push(I),O.category==="tree"&&at.push(I),O.category==="house"&&Q.push(I),!0)}function gt(){let O=e==="ground",bt=O&&t>=4,St=[d("metro-station")];for(let lt of f("metro-station"))St.some(z=>z.record.stop===lt.record.stop)||St.push(lt);let Tt=0,I=2*dr/(Math.PI/4),p=v?3.5:3,g=t===3?0:3,S=bt?0:-90,C=bt?[A+p*dr,w]:[A+p*dr-I,w-I-g*dr];function T(lt,z=!1){let it=lt==="metro-station"?St[Tt++]:d(lt),{connectors:dt,berth:At}=it.silhouette.rail,wt=dt[z?1:0],Dt=dt[z?0:1],Rt=an(S+180-wt.yaw),Ft=ee(C,fe(wt.point,Rt));if(!vt(it,Ft,Rt))throw Error("Could not align "+lt+" at "+Ft.join(", "));if(C=$t(Ft,fe(Dt.point,Rt)),S=an(Rt+Dt.yaw),lt==="metro-station"||lt==="metro-bridge"){let Jt=lt==="metro-station"?it.record.stop:St[0].record.stop,Gt=f("metro-train").find(Wt=>Wt.record.stop===Jt)||d("metro-train");vt(Gt,$t(Ft,fe(At.point,Rt)),Rt)}}function V(lt){T(lt),T(lt)}let k=v?"metro-supported-bend":"metro-bend",$=t*4-2*p;if(!bt){for(let lt=0;lt<g;lt++)T(v?"metro-supported":lt===0?"metro-station":"metro-ground");V(k)}let Z=c([2,3]);for(let lt=0;lt<$;lt++)v?T(lt===y*4-4?"metro-bridge":"metro-supported"):x&&lt===1?(T("metro-ramp"),lt+=7):O&&(lt===Z||t===5&&lt===Z+8)?T("metro-station",!0):T(x&&lt>=9?"metro-elevated":"metro-ground");if(V(x?"metro-elevated-bend":k),bt){T("metro-ground"),V(k);for(let lt=0;lt<$;lt++)T(lt===Z+4?"metro-station":"metro-ground");V(k),T("metro-ground"),V(k)}else for(let lt=0;lt<g;lt++)T(v?"metro-supported":"metro-elevated")}e!=="none"&&gt();let yt=[];function _t(O,bt){let St=O.vertical,Tt=St?O.top:O.left,I=St?O.bottom:O.right,p=St?O.right-O.left:O.bottom-O.top,g=St?bt<0?O.left:O.right:bt<0?O.top:O.bottom,S=p/2-(O.alley?3.5:.2),C=O.fuel;if(C){let{width:$,depth:Z}=C.station.silhouette;C.nearTop===bt<0?C.sign<0?Tt+=$+1:I-=$+1:S=Math.min(S,p-Z-.7)}let T=O.retail&&bt<0;O.work&&bt<0&&(S=Math.max(S,24)),O.rail&&!St&&(S=bt<0?p-.6:0),O.lane&&St&&(S-=2.2);let V=St?90*bt:bt<0?180:0,k=null;for(let $=0;I-Tt>=7.5&&S>8;$++){let Z=St?[g,Tt+9]:[Tt+9,g],lt=oc(.6*O.urban+.4*K(Z)),z=o()<.13+.88*lt**1.25,dt=o()<.54+.42*lt?["townhouse","suburban"]:["suburban","townhouse"];z&&dt.unshift("apartments"),O.work&&$===0&&bt<0?dt.unshift("construction-sites"):(T&&$<O.retail+ +!!O.work||lt>.58&&I-Tt<12&&o()<.45)&&dt.unshift("jewelry-shop-counteres");let At;for(let Jt of dt){let Gt=f(Jt).filter(Wt=>Wt.silhouette.width<=I-Tt&&Wt.silhouette.depth<=S);if(Gt.length){At=l(Gt,Wt=>{let Kt=Wt.record.plan.apartments?.floors,he=Kt?-.45*Math.abs(Kt-3-lt*3)-Wt.silhouette.width*.055:0;return o()+he-(yt.includes(Wt.assetId)?.6:0)-(k===Wt.assetId?2:0)})[0];break}}if(!At)break;let{width:wt,depth:Dt}=At.silhouette,Rt=Tt+wt/2,Ft=g-bt*Dt/2;vt(At,St?[Ft,Rt]:[Rt,Ft],V)?(yt.push(At.assetId),yt.length>6&&yt.shift(),k=At.assetId,Tt+=wt+a(.18,.45)+(1-lt)*.55):Tt+=3}}function xt(O){let bt=[O.left,O.right];P>O.left&&P<O.right&&bt.splice(1,0,P);let St;for(let Tt=1;Tt<bt.length;Tt++){let I=bt[Tt-1],p=bt[Tt],g=[I,N(I)],S=[p,N(p)],C=hi(ee(S,g)),T=ze(Ni(C),-1),V=Fi(C),k=C[1]>0?1:Math.abs(C[1])*35+1,$=Ht(g,S)-(C[1]>0?Math.abs(C[1])*35+1:1);for(;k<$;){let Z=wt=>wt.silhouette.width<=$-k&&wt.assetId!==St,lt=o()<.5?f("suburban").filter(Z):[];if(lt.length||(lt=f("townhouse").filter(Z)),!lt.length)break;let z=c(lt),{width:it,depth:dt}=z.silhouette,At=$t($t(g,ze(C,k+it/2)),ze(T,5.85+dt/2));vt(z,At,V)&&(St=z.assetId),k+=it+a(.4,1.1)}}}for(let O of F)if(!O.park){if(O.fuel&&vt(O.fuel.station,O.fuel.position,O.fuel.nearTop?180:0),_t(O,-1),O.outer){if(xt(O),O.alley)for(let bt=O.left;bt<O.right-9;){let St=f("townhouse").filter(g=>g.silhouette.width<=O.right-bt);if(!St.length)break;let Tt=c(St),{width:I,depth:p}=Tt.silhouette;vt(Tt,[bt+I/2,O.alley+2+p/2],180)?bt+=I+1.2:bt+=6}}else _t(O,1);if(O.lane)for(let bt of[-1,1]){let St=O.top;for(;St+10<O.bottom-4;){let Tt=d("townhouse"),{width:I,depth:p}=Tt.silhouette,g=O.lane+bt*(2.25+p/2);vt(Tt,[g,St+I/2],-bt*90)?St+=I+.35:St+=3}}if(O.sideRoad)for(let bt of[-1,1]){if(O.vertical&&O.rail&&bt>0)continue;let St=O.vertical?bt<0?O.top:O.bottom:bt<0?O.left:O.right,Tt=O.vertical?O.right:O.outer?N(St)-8:O.bottom,I=O.vertical?O.left:O.top;for(;I+9.6<=Tt;){let p=d("townhouse"),{width:g,depth:S}=p.silhouette,C=St-bt*S/2,[T,V]=O.vertical?[I+g/2,C]:[C,I+g/2],k=(O.vertical?g:S)/2,$=(O.vertical?S:g)/2;!Q.some(({box:lt})=>T+k>lt.x&&T-k<lt.right&&V+$>lt.z&&V-$<lt.end)&&I+g<=Tt&&vt(p,[T,V],O.vertical?bt<0?180:0:bt*90)?I+=g+.35:I+=2}}}function mt(O,bt,St,Tt=0){for(let{asset:I,o:p,box:g}of Q){if(bt<g.x-4||bt>g.right+4||St<g.z-4||St>g.end+4)continue;let[S,C]=fe(ee([bt,St],p.position),-p.rotation);if(Math.abs(C-I.silhouette.depth/2)>3)continue;if(I.record.plan.shop&&Math.abs(S)<I.silhouette.width/2+.8)return;let{anchors:T}=I.silhouette;if(Math.abs(S-T.pathEdge?.[0])<1.45||Math.abs(S-T.drivewayEdge?.[0])<3.7)return;for(let V of I.record.plan.station?.entrances||[])if(Math.abs(S-V.x)<3)return}return vt(O,[bt,St],Tt)}let Mt=r.filter(O=>O.assetId.startsWith("hydrant-"));for(let O of F){let bt=Wr(O.left,O.right),St=Wr(O.top,O.bottom);if(O.avenue)for(let I=O.left+7;I<O.right;I+=28)mt(d("street-t"),I,0,90);if((v||x)&&O.col===y)for(let I=O.top+9;I<O.bottom;I+=30)mt(d("street-t"),0,I);if(!O.avenue)for(let I=O.left+6;I<O.right;I+=35)mt(d("street-l"),I,O.top-1.37,90);O.sideRoad&&mt(d("street-l"),O.left-1.35,St,180);let Tt=c(Mt);if(mt(Tt,O.right-2.4,O.top-1.45),O.park)for(let I of[-1,1])mt(d("lantern-garden"),bt+I*6,St);if(O.retail)for(let I of[-1,1])mt(d("lantern-heritage"),bt+I*12,O.top-1.3),mt(d("pipe-bollard"),O.left-.72,O.top+2+I);if(O.alley){let I=O.alley-2.46,p=O.left+a(5,12);for(let[g,S]of[["dumpster",0],["garbage-bag",1.7],["cardboard-box",2.8],["metal-barrel",4]])vt(d(g),[p+S,I])}O.urban>.48&&mt(d("garbage-bin"),O.left+4,O.top-1.4)}let Ct=Q.filter(O=>O.asset.record.plan.shop),Et=ct.filter(O=>O.asset.silhouette.rail);function Pt(O,bt,St,Tt=!1){let I=Math.max(St.silhouette.width,St.silhouette.depth)/2;if(at.some(g=>Ht(g.o.position,[O,bt])<I*.65+2.4))return;let p=I*(Tt?.25:.42);if(!Q.some(({box:g})=>O>g.x-p&&O<g.right+p&&bt>g.z-p&&bt<g.end+p)){for(let{asset:g,o:S}of Ct){let[C,T]=fe(ee([O,bt],S.position),-S.rotation),V=T-g.silhouette.depth/2;if(V>=0&&V<10&&Math.abs(C)<g.silhouette.width/2+I*.65)return}Et.some(({box:g})=>O>g.x-I&&O<g.right+I&&bt>g.z-I&&bt<g.end+I)||ut.routes.some(g=>g.id==="park-walk"&&g.line.some(S=>Ht(S,[O,bt])<3))||mt(St,O,bt,a(-180,180))}}for(let O of F){let bt=O.park?120:Math.round(45+45*(1-O.urban)),St=d("tree");for(let Tt=O.left+a(4,10);Tt<O.right-3;Tt+=a(9,14))Pt(Tt,O.top-1.25,St,!0);if(O.sideRoad)for(let Tt=O.top+a(5,10);Tt<O.bottom-3;Tt+=a(10,15))Pt(O.left-1.25,Tt,St,!0);if(!O.rail&&!O.outer)for(let Tt=O.left+6;Tt<O.right-4;Tt+=a(11,17))Pt(Tt,O.bottom+1.25,St,!0);for(let Tt=0;Tt<bt;Tt++){let I=a(O.left,O.right),p=a(O.top,O.outer?N(I)-6:O.bottom);O.alley&&Math.abs(p-O.alley)<3.5||O.park&&(Math.abs(I-Gs(O)[0])<3||Ht(Gs(O),[I,p])<10)||Pt(I,p,o()<.56?St:d("tree"))}}return h.assets=Object.fromEntries(h.objects.map(O=>[O.assetKey,h.assets[O.assetKey]])),h}globalThis.houseTypes=new Map;globalThis.registerHouseType=i=>{if(!/^[a-z][a-z0-9-]*$/.test(i.slug)||!Number.isSafeInteger(i.number)||i.number<1||!i.name||typeof i.plan!="function"||![3,4].includes(i.count)||houseTypes.has(i.slug)||[...houseTypes.values()].some(t=>t.number===i.number))throw Error("Invalid or duplicate house type: "+i.slug);houseTypes.set(i.slug,i)};var Og=[[["Lane cottage",8.8,7.1,"cross"],["Long bungalow",9.7,6.3,"gable"],["Garden studio",8.2,7.7,"shed"],["Pocket courtyard",9.1,6.7,"flat","court"]],[["Hillside ranch",12,8,"saltbox"],["Gabled farmhouse",10,9.7,"cross"],["Patio modern",11.9,7.9,"flat","court"],["Bay cottage",11.8,8.6,"hip","bay"]],[["Ridge retreat",14,10,"gable"],["Courtyard ranch",14.5,9.5,"hip","court"],["Garden craftsman",13.6,10.6,"hip","bay"],["Deep farmhouse",12.8,11.3,"cross"]],[["Orchard lodge",17,11.7,"gable","court"],["Low country estate",17.8,11.4,"saltbox","bay"],["Terrace villa",16.6,12,"hip","bay"],["Hipped homestead",16.4,12.2,"hip","court"]]],Bg=[["Two-story carriage house",13.8,10,"cross","bay","full"],["Two-story terrace villa",15,9.8,"flat","court","terrace"],["Two-story orchard manor",14.6,10.1,"hip",null,"offset"]];registerHouseType({number:1,slug:"suburban",name:"Suburban",count:4,area:i=>i.blocks.reduce((t,e)=>t+(e.name==="Garage"?0:e.w*e.d),0),viable(i){if(!["gable","cross","hip","flat","saltbox","shed"].includes(i.roofForm)||i.roofForm==="shed"&&i.d>8.5||i.w/i.d>1.65||i.d<6||i.garage>i.w*.5)return!1;let t=-i.w/2;for(let[e,n]of i.intervals){if(e-t>10)return!1;t=n}return i.w/2-t>10?!1:i.partitionGuides.every(e=>e.front&&e.back)},exits(i,t){let n=(t[1]-i.d)/2-i.setback>=5&&(i.w*i.d>=90||!!i.yard.shed),r=(t[0]-i.w-i.garage)/2,s=n&&!!i.estateSheds&&r>=2&&Math.sign(i.yard.door)===Math.sign(i.entry);return{backDoor:n,sideDoor:s}},finish(i){for(let t of i.holes)t.kind==="door"&&t.face==="front"&&i.doorStyle==="glass"&&i.w>=12&&(t.motion=i.entry>0?"slide-left":"slide-right"),t.kind==="door"&&t.face!=="front"&&(t.style=t.face==="back"?"glass":"flush"),t.kind==="window"&&(t.room==="bathroom"||t.face==="front"&&i.pictureWindow&&t.w>2)&&(t.style="picture");i.partitionGuides=i.blocks.filter(t=>t.name==="Main"||t.base).map(t=>{function e(n){let r=i.holes.filter(a=>a.block===t.name&&a.face===n).map(a=>[n==="front"?a.u:-a.u,a.w/2]);if(!t.base&&n==="front")for(let[a,c]of i.intervals)r.push([(a+c)/2,(c-a)/2]);let s=[];for(let a=-t.w/2+2.8;a<=t.w/2-2.8;a+=.1)r.every(([c,l])=>Math.abs(a-c)>=l+.15)&&s.push(a);function o(a,c){let l=(t.w/2-a)/c;if(l<2.8-1e-6||l>6)return null;if(c===1)return[];for(let h of s.filter(u=>u-a>=2.8-1e-6&&u-a<=6).sort((u,f)=>Math.abs(u-a-l)-Math.abs(f-a-l))){let u=o(h,c-1);if(u)return[h,...u]}return null}for(let a=Math.floor(t.w/2.8);a>=2;a--){let c=o(-t.w/2,a);if(c)return c}return null}return{block:t.name,front:e("front"),back:e("back")}})},plan({slot:i,random:t,batchRandom:e,seed:n}){function r(Y){for(let q=Y.length-1;q>0;q--){let F=Math.floor(e()*(q+1));[Y[F],Y[q]]=[Y[q],Y[F]]}return Y}let s=Math.floor(e()*4294967296),o=()=>{s=s+2654435769|0;let Y=Math.imul(s^s>>>16,569420461);return Y=Math.imul(Y^Y>>>15,1935289751),((Y^Y>>>15)>>>0)/4294967296},a=Y=>Y[Math.floor(o()*Y.length)],c=o()<.5?-1:1,l=o()<.5?-1:1,h=[c,l,-c,-l][i],u=r([["#bdab89","#795748","#dfd7c2","#935747","#635047"],["#90a79b","#53565c","#ded8c8","#9c594c","#415856"],["#c5baa1","#485956","#e0daca","#965642","#475958"],["#7897ab","#454c55","#dfd8c8","#ae8251","#3f525c"],["#bb9780","#605654","#dfd4c0","#4e766f","#4c5657"],["#aaa1a2","#514f52","#ded7c5","#854e4f","#4b525e"]])[i],f=r(["gable","studio","barn"]),d=i===3&&o()<.34,[m,x,v,y,_,b]=a(d?Bg:Og[i]),M=o(),w=o(),A=i===0&&M<.33?4.35:0,R=!d&&(A||M>.57)?f[0]:null,E=d?[f[0],f[1]]:null,L=d&&o()<.48,D=r(["pergola","canopy","deck","veranda"])[i],P=r([-1,1,-1,1])[i],G=r([!0,!0,!1,!1])[i],N=x+t()*.55,H=v+t()*.5,nt=!A&&!L&&w>[.79,.51,.5,.38][i]?i>=2&&N>=13&&w>.7?6.5:3.9:0,B=h*Math.min(N/2-(i===3&&!d?4.85:1.94),N*(.17+t()*(i>=2?.085:.18))),X=-h*(N/2-2.11);return{fenceStyle:N>=13?n&1?"iron":"cedar":n&1?"rail":"picket",doorStyle:r(["classic","craftsman","flush","plank","glass"])[i],windowStyle:r(["sash","grid","casement","transom"])[i],garageStyle:y==="flat"?"glass":a(["panelled","slatted"]),pictureWindow:i>=2,colors:u,roundWindow:G,parking:nt?"garage":"none",setback:A,roofForm:y,upper:b,title:m,estateSheds:E,frontEstateShed:L,yard:{door:P*N*(.09+t()*.05),shed:R,patio:D},w:N,d:H,pitch:.42+t()*.19,entry:B,entryDepth:_==="court"?2.65+t():1.2+t()*1.2,bay:_==="bay"||_==="court"&&i>0?{x:X,w:3.9,depth:_==="court"?2.8+t():1.3+t()}:null,garage:nt,parkingSide:-h,garageDepth:i===3?1.1:.6,dormers:[],chimney:t()>.23,shutters:t()>.28,awning:i===0||t()>.78,porch:i===1||i===3||t()>.67}}});(()=>{let i=[["#ead0a4","#824535","#fff4db","#21675f","#34585a"],["#e2e3d6","#354961","#fff8eb","#b75537","#334457"],["#c48466","#384958","#ffe7c5","#326373","#393e4e"],["#f0e3cf","#526567","#fffaf2","#b8763b","#425d54"],["#b3c9c5","#724844","#fff3da","#a84532","#365065"],["#dfb18a","#454453","#fff5d9","#65434a","#47445a"]],t=["Garden walk-up","Brick court","Park terraces","Skyline residences"];function e({slot:r,random:s,batchRandom:o,noFence:a}){function c(W){for(let rt=W.length-1;rt>0;rt--){let ut=Math.floor(o()*(rt+1));[W[rt],W[ut]]=[W[ut],W[rt]]}return W}o(),o(),o();let l=c(["none",...c(["front","side","back","basement"]).slice(0,3)])[r],h=c([0,1,2,3])[r],u=h>=2,f=c([!0,!0,!1,!1])[r],[d,m,x,v,y]=c([...i])[r],_=c([!0,!1,!1,!0])[r]&&!a,b=r+2,M=3.1,w=M*b,A=s()<.5?-1:1,R=6.8+r*.36+s()*.25,E=3.6,L=(s()<.5?-1:1)*(.28+.18*s()),D=2*R+E,P=10.3+r*.2+s()*.28,G={none:0,front:0,side:10.9,back:4.4,basement:4.6}[l],N=l==="front"?8.7:l==="basement"?7.2:_?5.2:2.25,H=l==="back"?12.6:l==="basement"?10.2:3.2,nt=[D+4+G,P+N+H],B=-A*G/2,X=(H-N)/2,Y=B+L,q=l==="none"?null:l==="front"?B+A*(D/2-3.45):B+A*(D/2+(l==="side"?9.15:3.25)),F=l==="front"?X+P/2+1.85:l==="back"?X-P/2-4.5:l==="basement"?nt[1]/2-19.5:X-P/2+.25,j=f?"terrace":s()<.5?"hip":"gable",K=[],st=[],tt=[],ht=X-P/2,U=X+P/2;for(let W of[-1,1]){let at=function(gt,yt,_t,xt){let mt=[rt+W*gt,rt+W*_t];return[Math.min(...mt),ht+yt,Math.max(...mt),ht+xt]},rt=Y+W*E/2,ut=B+W*D/2,ct=Math.abs(ut-rt),Q=2.45,vt=2.7;tt.push({dir:W,rooms:{bathroom:at(0,0,Q,3.5),bedroom:at(Q,0,ct,3.5),passage:at(0,3.5,ct,4.75),hall:at(0,4.75,ct-vt,P),kitchen:at(ct-vt,4.75,ct,P)}})}for(let W=0;W<b;W++){let ut=function(ct,at,Q,vt,gt=1.42,yt=.88,_t="window"){let xt={block:rt,face:ct,u:at,room:Q,w:vt,h:gt,y:yt,kind:_t};Q==="balcony"&&(xt.style="slider"),(Q==="bathroom"||Q==="landing")&&(xt.style="picture"),st.push(xt)},rt="Level "+(W+1);K.push({name:rt,x:B,z:X,w:D,d:P,h:M,base:W*M,pitch:.38,axis:"x"}),W===0?ut("front",L,"lobby",1.28,2.25,0,"door"):ut("front",L,"landing",1.66,1.98,.52),ut("back",-L,"stairs",1.23,1.48,.89);for(let{dir:ct,rooms:at}of tt){let Q=([yt,,_t])=>(yt+_t)/2-B,vt=W>0&&(u||h===1||ct===Math.sign(L));ut("front",Q(at.hall),vt?"balcony":"hall",vt?2.48:2.35,vt?2.32:1.54,vt?.06:.78),ut("front",Q(at.kitchen),"kitchen",1.36,1.17,1.12),ut("back",-Q(at.bathroom),"bathroom",.98,.8,1.43),ut("back",-Q(at.bedroom),"bedroom",1.96);let gt=ct===1?"right":"left";ut(gt,ct*(P/2-1.75),"bedroom",1.38),ut(gt,-ct*(P/2-2.36),"kitchen",1.24,1.17,1.12)}}let J=[];function pt(W,rt,ut,ct=!1,at=0){for(let Q=0;Q<ut;Q++){let vt=(Q-(ut-1)/2)*2.65;J.push({x:W+(ct?0:vt),z:rt+(ct?vt:0),across:ct,y:at})}}if(l==="front"&&pt(q,U+4.5,2),l==="side"&&pt(B+A*(D/2+3.65),X,4,!0),l==="back"&&pt(B,ht-9.1,Math.floor(D/2.65)),l==="basement")for(let W of[-1,1])pt(Y+W*4.7,ht+.15,2,!1,-2.75);let ft=J.length;return{title:t[h]+" \xB7 "+b+" floors \xB7 "+(ft?ft+" "+l+" spaces":"No parking"),apartments:{floors:b,storey:M,height:w,core:E,units:tt,style:h,premium:u,compound:_,bays:J,side:A},fenceStyle:_?"iron":"none",doorStyle:u?"glass":h===1?"craftsman":"classic",windowStyle:["sash","grid","casement","transom"][h],blocks:K,holes:st,w:D,d:P,x:B,z:X,entry:L,plot:nt,parkX:q,parkZ:F,parking:l,roofForm:j,palette:{wall:d,roof:m,trim:x,accent:v,shutter:y},shutters:!1}}function n(r){let{floors:s,units:o,bays:a,core:c}=r.apartments;if(s<2||s>5||c<3.2||r.blocks.length!==s)return!1;let l={bedroom:[3,3],hall:[3,3],kitchen:[2,2.4],bathroom:[1.8,2],passage:[1,1.1]};for(let{rooms:h}of o)for(let[u,[f,d]]of Object.entries(l)){let[m,x,v,y]=h[u];if(v-m<f||y-x<d)return!1}for(let h of r.blocks){let u=r.holes.filter(f=>f.block===h.name&&f.kind==="window");if(u.filter(f=>f.room==="bathroom").length!==o.length)return!1;for(let f of u){if(f.room==="stairs"||f.room==="landing")continue;let d=f.face==="left"||f.face==="right",m=(d?r.z:r.x)+(["right","back"].includes(f.face)?-f.u:f.u);if(!o.some(({rooms:v,dir:y})=>{if(d&&y!==(f.face==="right"?1:-1))return!1;let[_,b,M,w]=v[f.room==="balcony"?"hall":f.room];return m-f.w/2>=(d?b:_)+.15&&m+f.w/2<=(d?w:M)-.15})||f.room==="bathroom"&&(f.face!=="back"||f.y<1.4))return!1}}return a.every(h=>Math.abs(h.x)+(h.across?2.55:1.325)<r.plot[0]/2&&Math.abs(h.z)+(h.across?1.325:2.55)<r.plot[1]/2)}registerHouseType({number:3,slug:"apartments",name:"Apartments",starter:!0,count:4,plan:e,viable:n})})();(()=>{let i=[{name:"Ora",w:6.2,d:6.5,staff:2.2,entry:-1,colors:["#e9c4c0","#efcebc","#dfb9b5"]},{name:"Muse",w:6.7,d:9.6,staff:2.95,entry:1,colors:["#b7d3cc","#c0d4dd","#c3d4bc"]},{name:"Lune",w:9.3,d:6.9,staff:2.65,entry:-1,colors:["#e6d5ae","#e7c6ae","#f0d8cd"]},{name:"Iris",w:8.4,d:8.5,staff:2.8,entry:1,colors:["#d0bfda","#c3cbe1","#e3c6d2"]}];function t({slot:e,random:n,pick:r}){let s=i[e],o=s.w+n()*.72,a=s.d+n()*.65,c=3.12+n()*.23,l=.68+n()*.16,h=1.03,u=1.65,f=(u-h)/2,d=f+a/2,m=f-a/2,x=-o/2,v=o/2,y=m+s.staff+n()*.2,_=e===2?v-3.65:x,b=e===3?x+3.9:v,M=(_+b)/2,w=M-s.entry*.72,A=M+s.entry*.65,R=s.entry*(o/2-(e===3?2.68:1.48)),E=1.44,L=s.entry<0?"slide-right":"slide-left",D=[{block:"Shop",kind:"door",face:"front",u:R,y:0,w:E,h:2.32,style:"glass",clear:!0,motion:L},{block:"Shop",kind:"door",face:"back",u:-A,y:0,w:.96,h:2.12,style:"flush"}],P=.37+n()*.12;function G(X,Y){Y-X<.78||D.push({block:"Shop",kind:"window",face:"front",u:(X+Y)/2,w:Y-X,y:e===1?.43:.34,h:e===1?2.07:2.16,clear:!0,style:"picture"})}G(x+P,R-E/2-.25),G(R+E/2+.25,v-P);let N={name:"Staff only",use:"private",rect:[_,m,b,y]},H={name:"Showroom",use:"public",rect:[x,y,v,d]};if(e>=2){let X=e===2?_:b,Y=e===2?x:v,q=e===2?v:x;H.polygon=[[Y,m],[X,m],[X,y],[q,y],[q,d],[Y,d]]}let B={wall:r(s.colors),trim:r(["#fff3df","#f8eee8","#fff6ef"]),roof:r(["#716369","#59676b","#7d756c"]),accent:["#874e51","#305859","#99663e","#5b4a68"][e],shutter:"#574d4c"};return{title:s.name,w:o,d:a,x:0,z:f,entry:R,parkX:null,parking:"none",garage:0,fenceStyle:"none",plot:[o+l*2,a+h+u],palette:B,blocks:[{name:"Shop",x:0,z:f,w:o,d:a,h:c}],holes:D,shop:{style:s.name,panels:e===0?2:e===2?4:3,flutes:r([5,7,9])},floorPlans:[{name:"Ground floor",base:0,rooms:[H,N],doors:[{x:w,z:y,w:.96,face:"front"}]}]}}registerHouseType({number:5,slug:"jewelry-shop-counteres",name:"Jewelry shops",starter:!0,count:4,plan:t})})();(()=>{let i=[["Rush","#ec2437","#970d29","#ffb919","#fff4e8"],["Orbit","#7238c9","#321a64","#ed84ff","#f0edff"],["Grove","#078358","#064936","#b5e54a","#f9efd9"]];function t({slot:n,random:r,batchRandom:s,noFence:o}){s(),s();let a=[...i],[c,l,h,u,f]=[a.splice(Math.floor(s()*3),1)[0],a.splice(Math.floor(s()*2),1)[0],a[0]][n],d=[1,2,4][n],m=r()<.5?-1:1;s(),s();let v=!!([1,3,2,4,6,5][Math.floor(s()*6)]&1<<n),y=d===4,_=o?"none":"concrete",b=y&&!v&&s()>.45&&_!=="none",M=d===1&&!v,w=v?"Drive-through":M?"Street loop":"Return loop",[A,R]=v?[[16.35,19.2],[22.8,20.2],[40.5,25.6]][n]:[[26.5,14.5],[30.4,22.7],[39.45,38.6]][n],E=A/2+r()*.7,L=R/2+r()*.8,D=gt=>m*(gt-E),P=gt=>L-gt,G={x:D(2*E-2.48),z:P(M?7.55:2.2)},N=y?(v?9.6:12.8)+r()*.7:3.1+r()*.42,H=y?5.3+r()*.4:2.26+r()*.2,nt=D((y?1.45:M?7.65:1.1)+N/2),B=y?2*L-1.1-H:M?10.45:v?7.6+r()*2.4:3.65,X=P(B+H/2),Y=y?-m*N*.18:0,q={name:y?"Market":"Counter",x:nt,z:X,w:N,d:H,h:y?3.35:2.68},F=[q],j=[];function K(gt,yt,_t,xt,mt,Mt,Ct=0,Et){let Pt={block:gt.name,face:yt,u:_t,kind:xt,w:mt,h:Mt,y:Ct,room:Et};xt==="door"&&gt.name==="Market"&&(Pt.style="glass"),Et==="bathroom"&&(Pt.style="picture"),j.push(Pt)}if(y){K(q,"front",Y,"door",1.2,2.28);for(let yt of[-1,1]){let _t=Y+yt*.93,xt=yt*(N/2-.48),mt=yt===m?3:1,Mt=(xt-_t)/mt;for(let Ct=0;Ct<mt;Ct++)K(q,"front",_t+(Ct+.5)*Mt,"window",Math.abs(Mt)-.31,1.95,.36)}K(q,m===1?"left":"right",0,"window",2.6,1.65,.63),K(q,"back",-m*N*.24,"window",1.2,.8,1.53,"bathroom");let gt={name:"Restrooms",x:nt+m*(N/2+2.48),z:X+H/2-2.2,w:3.3,d:4.4,h:3};F.push(gt),K(gt,"front",0,"door",1.04,2.15),K(gt,"back",0,"window",1,.8,1.46,"bathroom")}else K(q,"back",m*N*.25,"door",.9,2.08);let st=[];if(y){let gt=v?3:Math.floor((2*E-1.45-N-4.13-1)/2.72);for(let yt=0;yt<gt;yt++)st.push(D(v?4.5+yt*2.72:2*E-2.36-yt*2.72))}let tt=[],ht=[],U=[],J=[],pt=[],ft=[],ot=(gt,yt)=>[D(gt),P(yt)];function W(gt,yt,_t,xt){U.push({kind:gt,pumpId:tt.length+1,x:D(yt),z:P(_t),angle:m*xt})}function rt(gt,yt=0,_t=4.8){return{kind:"driveway",x:D(gt),z:P(yt),width:_t}}function ut(gt,yt,_t,xt){return{start:ot(gt,yt),end:ot(_t,xt)}}function ct(gt,yt,_t,xt,mt){return{center:ot(gt,yt),radius:_t,start:m*xt,end:m*mt,side:m}}let at=Math.PI,Q;if(M){J.push(rt(4.55)),pt.push(rt(22.45)),ht.push([ut(4.55,0,4.55,.45),ct(9.75,.45,5.2,0,at/2),ut(9.75,5.65,17.25,5.65),ct(17.25,.45,5.2,at/2,at),ut(22.45,.45,22.45,0)]),W("queue",11.25,5.65,at/2),W("fuel",17.35,5.65,at/2),tt.push({id:1,x:D(16.35),z:P(8.2)});let gt=.45+5.2*at/2;ft.push({pumpId:1,route:0,entry:0,exit:0,queue:0,fuel:1,queueAt:gt+.1,fuelAt:gt+6.2}),Q={x:D(16.25),z:P(7.25),yaw:0,w:9.2,d:7.85}}else{let gt=v?y?20.75:6.9:y?8.7:4.6,yt=v&&!y?6.55:10.2,_t=b?11.8:10.65,xt=y?20.5:13.7,mt=5.4,Mt=y?32.65:23.45;v||pt.push(rt(Mt));for(let Et=0;Et<d;Et++){let Pt=y?Math.floor(Et/2):Et,O=y&&Et%2===1,bt=gt+yt*Pt,Tt=bt+((y?!O:!v&&Et===1)?-2.55:2.55),I=_t+(O?6.5:0);J.push(rt(Tt,0,y?4:4.8)),v?(pt.push(rt(Tt,2*L,y?4:4.8)),ht.push([ut(Tt,0,Tt,2*L)])):ht.push([ut(Tt,0,Tt,xt),ct(Tt+mt,xt,mt,0,at/2),ut(Tt+mt,xt+mt,Mt-mt,xt+mt),ct(Mt-mt,xt,mt,at/2,at),ut(Mt,xt,Mt,0)]),ft.push({pumpId:Et+1,route:Et,entry:Et,exit:v?Et:0,queue:U.length,fuel:U.length+1,queueAt:_t-6.15-1.4,fuelAt:I-1.4,...v?{}:{yieldAt:xt-3,merge:"return"}}),W("queue",Tt,_t-6.15,0),W("fuel",Tt,I,0),tt.push({id:Et+1,x:D(bt),z:P(I-1),serviceSide:Math.sign(D(Tt)-D(bt))})}let Ct=d===1?0:yt;Q={x:D(gt+Ct/2+(y||!v?0:1.25)),z:P(_t-.68+(y?3.25:0)),yaw:0,w:Ct+(y?9.4:8.4),d:y?14.1:7.65}}J.push({kind:"walk",x:D(1.68),z:L,width:1.66});for(let gt of ft)gt.clearAt=gt.fuelAt+6;let vt={version:2,through:v,entries:J.slice(0,-1),exits:pt,routes:ht,places:U,lanes:ft,reference:"rear-axle",axleToCenter:1.4};return{title:c+" \xB7 "+d+(d===1?" pump":" pumps")+" \xB7 "+w+(b?" \xB7 Gated":""),fenceStyle:_,doorStyle:"flush",windowStyle:c==="Grove"?"transom":"picture",station:{brand:c,layout:w,across:M,pumps:tt,canopy:Q,sign:G,side:m,gated:b,entrances:J,bays:st,flow:vt},plot:[2*E,2*L],blocks:F,holes:j,w:N,d:H,x:nt,z:X,entry:Y,parking:"pad",parkX:J[0].x,parkZ:U[1].z,palette:{wall:f,accent:l,roof:h,stripe:u,trim:"#fffdf6",shutter:"#263644",safety:"#ffb928"}}}function e(n){let{pumps:r,canopy:s,flow:o,gated:a,across:c,side:l}=n.station,[h,u]=n.plot.map(m=>m/2);if(a&&(r.length!==4||o.through)||Math.abs(s.x)+s.w/2>h-.32||Math.abs(s.z)+s.d/2>u-.5)return!1;let f=c?2.04:.81,d=c?.81:2.04;return r.every(({x:m,z:x},v)=>{let y=c?m+l*.32:m,_=c?x:x-.32;return n.blocks.every(b=>Math.abs(y-b.x)>f+b.w/2+.4||Math.abs(_-b.z)>d+b.d/2+.4)&&r.slice(v+1).every(b=>Math.hypot(m-b.x,x-b.z)>6)})&&o.places.every(({x:m,z:x},v,y)=>Math.abs(x)+2.4<u&&Math.abs(m)+2.4<h&&y.slice(v+1).every(_=>Math.abs(m-_.x)>(c?5.5:2.4)||Math.abs(x-_.z)>(c?2.4:5.5)))}registerHouseType({number:4,slug:"petrol-pumps",name:"Petrol Pumps",starter:!0,count:3,plan:t,viable:e})})();(()=>{let i=["#255ca2","#b24530","#327578","#be7430","#365984","#697451"];function t(s,[o,a,c,l]){let h=[];for(let u of s){let[f,d,m,x]=u;if(c<=f||o>=m||l<=d||a>=x){h.push(u);continue}f<o&&h.push([f,d,o,x]),c<m&&h.push([c,d,m,x]),d<a&&h.push([f,d,m,a]),l<x&&h.push([f,l,m,x])}return h.filter(([u,f,d,m],x)=>!h.some(([v,y,_,b],M)=>x!==M&&u>=v&&f>=y&&d<=_&&m<=b&&(M<x||u>v||f>y||d<_||m<b)))}function e(s,o){for(let a=s.length-1;a>0;a--){let c=Math.floor(o()*65536)%(a+1);[s[a],s[c]]=[s[c],s[a]]}return s}function n(s,o,a,c,l,h){let{pit:u,frame:f,containers:d,toilets:m,side:x}=s,v=[];function y(N,H,nt,B){v.push([N-nt/2,H-B/2,N+nt/2,H+B/2])}u&&y(u.x,u.z,u.w+.8,u.d+.8),f&&y(f.x,f.z,f.w+1,f.d+1);for(let N of d)N.y||(N.yaw?y(N.x+x*.88,N.z,N.length+2.12,2.95):y(N.x,N.z+.88,2.95,N.length+2.12));for(let N of m)y(N.x,N.z+.86,1.64,3.25);let _=e([-2,-1,1,2],l)[c],b=Math.sign(_),M=o-4.8;for(let[N,,H,nt]of v){let B=b>0?N:-H;nt>4.11&&B>0&&(M=Math.min(M,B-2.43))}let w=(Math.abs(_)===1?0:.55)+h()*.45,A=b*(.72+w*(M-.72));y(0,3.52,2*o,1.18),y(A,(a+4.11)/2,4.86,a-4.11),y(A-x*3.46,a-.57,1.92,1.14),y(A+x*2.83,a-.86,1.18,1.72);let R=[[-o+.52,-a+.52,o-.52,a-.52]];for(let N of v)R=t(R,N);let E=e([1,2,2,3],l)[c],L=e([["sand"],["gravel"],["sand","gravel"],["sand","gravel"]],l)[c],D=[],P=e([["Pipe",5.06],["Rebar",5.65],["Timber",4.94]],h);for(let[N,H]of P.slice(0,E))D.push({kind:N,w:H,d:1.46,bundle:!0});for(let N of L){let H=1.28+h()*.44;D.push({kind:N,radius:H,w:2.56*H+.26,d:2.2*H+.3})}D.sort((N,H)=>H.w*H.d-N.w*N.d),D.push({kind:"Bench",w:2.58,d:1.42},{kind:"Reels",w:1.24,d:2.52}),f&&u&&D.push({kind:"Cement",w:1.66,d:1.66});for(let N=0;N<4;N++)D.push({kind:"Crate",w:1.06,d:1.06});let G=[];for(let N of D){let H,nt=-1/0;for(let[F,j,K,st]of R)for(let tt of N.bundle?[!1,!0]:[!1]){let[ht,U]=tt?[N.d,N.w]:[N.w,N.d];if(!(K-F<ht||st-j<U))for(let J=0;J<3;J++){let pt=F+ht/2+h()*(K-F-ht),ft=j+U/2+h()*(st-j-U),ot=h();for(let W of G)if(N.radius&&W.radius||N.bundle&&W.bundle){let rt=Math.hypot(Math.max(0,Math.abs(W.x-pt)-(W.w+ht)/2),Math.max(0,Math.abs(W.z-ft)-(W.d+U)/2));if(rt<(N.radius?1.25:.85)){ot=-1/0;break}ot-=Math.max(0,(N.radius?4:2)-rt)}ot>nt&&(H={...N,x:pt,z:ft,w:ht,d:U,turn:tt},nt=ot)}}if(!H)return null;G.push(H);let{x:B,z:X,w:Y,d:q}=H;R=t(R,[B-Y/2-.21,X-q/2-.21,B+Y/2+.21,X+q/2+.21])}return{entry:A,items:G}}function r({slot:s,random:o,pick:a,noFence:c,batchRandom:l}){let h=o()<.5?-1:1,u=s>=2,f=[0,2,2+Math.floor(o()*2),4][s],d=[23,24,31,34][s]+o()*1.6,m=21+o()*1.8,x=d/2,v=m/2,y=s===1?null:{x:h*(u?4.6:-2.1),z:-2.6,w:(u?9.7:12)+o()*1.2,d:10.2+o(),drop:1.24+o()*.32,run:2.64+o()*.22},_=f?{x:-h*(s===3?7.95:u?7:2),z:-2.85,w:(s===3?11.7:9.6)+o()*.8,d:9+o(),floors:f,rise:2.84,bays:s===3?3:2}:null,M=s===0||s===2?10.9728:5.4522,w=h*(x-2.05),A=-v+1.02,R=s===0?i[0]:a(i),E={x:w,z:A+M/2,y:0,length:M,paint:"accent",serial:1e5+Math.floor(899999*o())},L=[E];s===3&&(L.push({...E,y:2.331,paint:"shutter",serial:E.serial+1}),L.push({...E,x:-h*(x-3.95),z:4.02,yaw:h*Math.PI/2,paint:"shutter",serial:E.serial+2}));let D=s===0?[-1.36,1.64].map(N=>({x:-h*(x-1.27),z:N})):Array.from({length:s===3?2:1},(N,H)=>({x:h*(x-(s===2?5.19:1.34)-H*1.29),z:4.05})),P={side:h,pit:y,frame:_,containers:L,toilets:D,stage:["Excavation","Steel frame","Foundations and frame","Tower and service trench"][s]};return P.yard=n(P,x,v,s,l,o),{title:P.stage+(f?" \xB7 "+f+" floors":""),site:P,plot:[d,m],w:d-1,d:m-1,blocks:[],holes:[],parkX:null,parking:"none",fenceStyle:c?"none":"temporary",shutters:L.length>1,palette:{wall:"#c2a47c",accent:R,trim:a(["#c58b50","#cb985f","#bd885b"]),roof:a(["#535f67","#924b37","#435467"]),shutter:a(i.filter(N=>N!==R))}}}registerHouseType({slug:"construction-sites",name:"Construction Sites",number:6,count:4,starter:!0,plan:r,viable:s=>!!s.site.yard})})();var kg=i=>i.blocks.reduce((t,e)=>t+e.w*e.d,0),zg=i=>i.holes.every(t=>t.kind!=="garage"||t.y===0),Vg=i=>i.holes.some(t=>t.face==="front"&&t.kind==="door"&&t.y<=.16)&&i.entryDepth+i.d/2+1.3-(i.setback||0)<i.plot[1]/2&&(i.parkX===null||Math.abs(i.parkX-i.x-i.entry)>2.5),Gg=i=>!i.frontYard||i.parkX===null&&Math.abs(i.frontYard.shedX-i.x-i.entry)>4&&i.d/2+i.setback+1.2<i.plot[1]/2&&i.frontYard.shedZ-1.75>i.d/2-i.setback+1.4,da=i=>i.holes.every((t,e)=>{let n=i.blocks.find(s=>s.name===t.block),r=["left","right"].includes(t.face)?n.d:n.w;return t.y>=0&&t.y+t.h<=n.h&&Math.abs(t.u)+t.w/2+.12<=r/2&&!i.holes.slice(e+1).some(s=>s.block===t.block&&s.face===t.face&&Math.abs(s.u-t.u)<(s.w+t.w)/2+.25&&s.y<t.y+t.h&&t.y<s.y+s.h)}),Hg=i=>i.details.every(t=>t.size.every(e=>e>0)&&t.center[1]>=t.size[1]/2&&(t.center[1]===t.size[1]/2||i.blocks.some(e=>Math.abs(t.center[0]-e.x)<=(e.w+t.size[0])/2&&Math.abs(t.center[2]-e.z)<=(e.d+t.size[2])/2&&t.center[1]-t.size[1]/2<=e.h)))&&i.blocks.every(t=>t.w>0&&t.d>0&&t.h>0&&Math.abs(t.x-i.x)<=(i.w+t.w)/2+.001&&Math.abs(t.z)<=(i.d+t.d)/2+.001)&&i.intervals.every(([t,e],n)=>t>=-i.w/2&&e<=i.w/2&&(!n||i.intervals[n-1][1]+.3<t)),Wg=i=>(!i.hip||i.hip>0&&i.hip<i.w/2&&i.hip*i.pitch<i.d/2)&&i.blocks.every(t=>t.pitch>0&&(t.axis==="x"||t.name==="Garage"||t.w*t.pitch<=i.d*i.pitch))&&i.dormers.every((t,e)=>Math.abs(t)+1.4<i.w/2&&i.d*.34*i.pitch>1.18+1.18*.61&&i.dormers.slice(e+1).every(n=>Math.abs(t-n)>2.8)),ac=i=>i.holes.every(t=>t.kind==="window"?t.w>=.7&&t.h>=.8&&t.w<=3.4:t.kind==="garage"?t.w>=2.55&&t.h>=2.05&&t.h<=3:t.h>=1.95&&t.h<=2.3&&t.w>=.8&&t.w<=1.3),Xg=i=>{let t=i.holes.reduce((e,n)=>e+(n.kind==="window"?n.w*n.h:0),0)/(2*(i.w+i.d+i.entryDepth+i.garage)*3.1);return t>=(i.rearWing?.065:.08)&&t<.48},Mu=i=>i.blocks.every(t=>t.pitch>=.24&&t.pitch<=1.3),qg=i=>Math.abs(i.entry)/i.w>=.16,Yg=i=>i.blocks.some(t=>t.w*t.d>40)&&i.blocks.some(t=>t.w*t.d>=3&&t.w*t.d<30)&&i.holes.some(t=>t.w*t.h<3),Su=(i,t,e=kg)=>t.every(n=>Math.abs(e(n.plan)-e(i))/e(n.plan)>.12),Zg={asymmetry:[qg],practical:[zg,Vg,da,Hg,Wg,Gg],mix:[Yg,Su],scale:[ac,Xg,Mu]},wu=i=>Math.abs(i.entry)>.2,$g=i=>i.parkX===null||Math.abs(i.parkX-i.x-i.entry)>3.8,jg={asymmetry:[wu],practical:[da,$g],mix:[Su],scale:[ac,Mu]},Jg=(i,t)=>t.every(e=>e.plan.station.pumps.length!==i.station.pumps.length),Kg=i=>Math.abs(i.x+i.entry)>1,Qg={asymmetry:[Kg],practical:[da],mix:[Jg],scale:[ac]},t1={asymmetry:[wu],practical:[da,i=>{let{rooms:t,doors:e}=i.floorPlans[0],[n,r,s,o]=t[1].rect,a=i.holes.find(c=>c.face==="back");return t.length===2&&e[0].z===o&&s-n>3&&o-r>2&&[e[0].x,-a.u].every(c=>c>n+.6&&c<s-.6)}],mix:[(i,t)=>t.every(e=>e.plan.shop.style!==i.shop.style)],scale:[i=>i.holes.every(t=>t.h>=1.95&&t.w>=.75)]},e1={asymmetry:[i=>Math.abs(i.site.containers[0].x)>i.plot[0]/4],practical:[i=>{let{pit:t,frame:e,containers:n}=i.site;return t&&e&&Math.abs(e.x-t.x)<(e.w+t.w)/2+.5?!1:n.every(r=>r.yaw?Math.abs(r.x)+r.length/2<i.plot[0]/2-.5&&r.z-1.1>e.z+e.d/2+.5:Math.abs(r.x)+1.1<i.plot[0]/2-.5&&r.z+r.length/2+1.2<3.6)}],mix:[(i,t)=>t.every(e=>e.plan.site.stage!==i.site.stage)],scale:[i=>!i.site.pit||i.site.pit.drop*1.5<i.site.pit.run*.94]};function Eu(i,t,e,n,r){let s;for(let o=0;o<20;o++){let a=Wo(i,t,e,o,n.noFence),c=[];if(i.viable&&!i.viable(a))continue;let l=a.shop?t1:a.site?e1:a.station?Qg:a.apartments?jg:Zg;for(let[h,u]of Object.entries(l))if(n[h])for(let f of u)f(a,r,i.area)||c.push(f.name);if((!s||s.failures.length>c.length)&&(s={plan:a,failures:c,attempt:o}),!c.length)break}if(!s)throw Error("No viable layout for "+i.slug+" seed "+t);return s}function Tu(){return{version:1,types:{}}}function lc(i,t){let e=i.types[t.slug]??={number:t.number,high:0,rules:{...Object.fromEntries(Object.keys(Dh).map(n=>[n,!0])),...t.defaults},houses:[]};return e.issued??={},e}function n1(i){let{palette:t,...e}=i.plan,n=2166136261;for(let r of JSON.stringify(e))n=Math.imul(n^r.charCodeAt(0),16777619);return i.seed+"-"+(n>>>0)}function Au(i,t,e){let n=lc(i,t),r=[];for(let s=0;s<t.count;s++){let o=n.high+s+1,a=t.number+"."+o,c=e+Fl(s)>>>0,{plan:l,failures:h,attempt:u}=Eu(t,c,s,n.rules,r);r.push({id:t.slug+"-"+a,label:a,type:t.slug,seed:c,batchSeed:e,slot:s,rules:{...n.rules},bookmarked:!1,plan:l,failures:h,attempt:u})}n.high+=r.length;for(let s of r)n.issued[s.id]=n1(s);n.houses=[...n.houses.filter(s=>s.bookmarked),...r]}function Cu(i,t,{root:e,box:n,slab:r,face:s,world:o}){let{parking:a,parkX:c,parkZ:l,plot:[h,u],x:f,z:d,w:m,d:x,entry:v}=i,{bays:y,side:_}=i.apartments,b=u/2,M=d+x/2,w=d-x/2,A=f+v;t.frontDoor=[A,M],t.pathEdge=[A,b],c!==null&&(t.parkingEntrance=[c,l],t.drivewayEdge=[c,b]);let R=!1,E=zr(i,0,t,e,n,o);function L(...P){let G=n(...P);return G.userData.landscape=!0,G.userData.underground=R,G}function D(P,G,N,H){r("Drive","drive",P,(G+N)/2,H,N-G,.004).userData.underground=R}if(r("Walk","path",A,(M+b)/2,1.78,b-M,.012),!o&&a!=="basement"&&r("Lawn","plot",0,0,h,u,-.02),a==="side"||a==="back"){let P=a==="back"?-_:_,G=f+P*(m/2+(a==="back"?1.04:.55)),N=M+1.61,H=a==="back"?w-1.38:w-.15;r("Walk","path",G,(H+N+.45)/2,.9,N+.45-H,.012);let nt=A+P*.89,B=G-P*.45;r("Walk","path",(nt+B)/2,N,Math.abs(B-nt),.9,.012),a==="back"&&r("Walk","path",G-P*.495,w-.96,.09,.84,.012)}if(a==="front"&&D(c,l,b,5.45),a==="side"){let P=f+_*(m/2+1.05),G=c+_*2.9;D((P+G)/2,w-.6,M+.6,Math.abs(G-P)),D(c,M+.6,b,3.65)}if(a==="back"){let P=f-_*(m/2+.5),G=c+_*1.85;D((P+G)/2,w-11.9,w-.65,Math.abs(G-P)),D(c,w-.65,b,3.7)}if(a==="basement"){let nt=function(K,st,tt,ht){let U=(K+tt)/2,J=(st+ht)/2;r("Lawn","plot",U,J,tt-K,ht-st,-.02),L("Basement soffit","drive",U,-.13,J,tt-K,.18,ht-st)},P=b-2.5,G=l-6.35,N=2.75,H=w+4.2,B=_>0?-h/2:c+1.85,X=_>0?c-1.85:h/2;nt(B,-b,A-1.4,b),nt(A+1.4,-b,X,b),nt(A-1.4,-b,A+1.4,w),nt(A-1.4,H,A+1.4,b),nt(Math.min(c+_*1.85,_*h/2),-b,Math.max(c+_*1.85,_*h/2),b),nt(c-1.85,-b,c+1.85,G),nt(c-1.85,P,c+1.85,b),L("Plot base","stone",0,-1.43,b-.07,h,2.81,.14),L("Plot base","stone",0,-1.43,-b+.07,h,2.81,.14);for(let K of[-1,1])L("Plot base","stone",K*(h/2-.07),-1.43,0,.14,2.81,u);R=!0,D(c,P,b,3.7);let Y=s("Ramp","drive",[[c-1.85,.004,P],[c+1.85,.004,P],[c+1.85,-N,l],[c-1.85,-N,l]]);Y.userData.projection="driveway",Y.userData.underground=!0,r("Drive","drive",c,(l+G)/2,3.7,l-G,-N).userData.underground=!0;let q=c-_*1.85,F=f-_*m/2,j=r("Basement","drive",(q+F)/2,(G+M)/2,Math.abs(q-F),M-G,-N);j.userData.landscape=!0,j.userData.underground=!0;for(let K of[-1,1]){let st=c+K*1.92,tt=K===_?G:l;L("Retaining wall","stucco",st,-1.36,(P+tt)/2,.15,2.8,P-tt),L("Guard curb","stone",st,.18,(P+G)/2,.22,.36,P-G);for(let ht of[.62,1.06])L("Ramp rail","iron",st,ht,(P+G)/2,.07,.06,P-G);for(let ht=0;ht<=13;ht++)L("Guard post","iron",st,.69,P-(P-G)*ht/13,.06,.78,.06)}L("Garage end wall","stucco",(c+_*1.95+F)/2,-1.38,G,Math.abs(c+_*1.95-F),2.75,.16),L("Ramp barrier","stone",c,.51,G,4.01,1.05,.18),L("Garage wall","stucco",F,-1.39,(G+M)/2,.16,2.75,M-G),L("Garage wall","stucco",(q+F)/2,-1.39,M,Math.abs(q-F),2.75,.16);for(let K=0;K<3;K++){let st=c+_*(.9-K*.78);for(let tt of[-1,1]){let ht=L("Turn marker","line",st,-N+.018,l-3+tt*.25,.61,.025,.15);ht.rotation.y=-_*tt*.78}}for(let K of[-1,1]){let st=A+K*1.88,tt=K===_?q:F;L("Store room","stone",(st+tt)/2,-1.49,w+3.3,Math.abs(st-tt),2.53,.15),L("Store return","stone",st,-1.49,w+(x+3.3)/2,.15,2.53,x-3.3),L("Store door","shutter",st-K*.08,-1.66,M-1.8,.12,2.18,1.26),L("Garage light","gold",A+K*4.7,-.26,w-5,.32,.065,2.4),L("Garage column","stone",A+K*1.66,-1.46,w,.32,2.58,.32)}for(let K=1;K<17;K++){let st=.004-(.004+N)*K/17;L("Traction strip","zinc",c,st+.012,P-K,3.56,.018,.075).rotation.x=-.16}for(let K of[-1,1]){let st=L("Ramp arrow","line",c+K*.22,.014,P+.85,.12,.016,.78);st.rotation.y=K*.65}for(let K=-5;K<=5;K++)L("Drain grate","iron",c+K*.31,-N+.01,l,.265,.02,.24)}for(let P of y){let X=function(Y,q,F,j,K,st,tt=.016){return L(Y,q,G+(H?j*B:F),nt+.01+tt/2,N+(H?F:j*B),H?st:K,tt,H?K:st)},{x:G,z:N,across:H,y:nt}=P,B=H?-_:a==="basement"?1:-1;for(let Y of[-1,1])X("Parking stripe","line",Y*1.3,0,.048,5.08);X("Wheel stop","stone",0,1.86,1.74,.17,.135)}R=!1;for(let P of[-1,1]){let G=f+P*(m/2-2.16);L("Planter","stone",G,.205,M+.66,3.16,.41,.82),L("Gravel","plot",G,.413,M+.66,3,.015,.69);for(let N of[-1,1])L("Stone rim","stone",G,.44,M+.66+N*.375,3.18,.08,.09)}return E}function Ru(i,t,e){let{box:n,wall:r,slab:s,profileRoof:o,drain:a}=e,{x:c,z:l,w:h,d:u,entry:f,roofForm:d,blocks:m}=i,{height:x,core:v,premium:y,style:_,storey:b}=i.apartments,M=l+u/2,w=l-u/2,A=c+f,R=Cu(i,t,e),E=d==="terrace",L={...m[0],h:x},D=y?"trim":"shutter";function P(Y,q,F,j,K,st,tt,ht){let U=n(Y,q,F,j,K,st,tt,ht);return U.userData.landscape=!0,U}function G(Y,q){let F=c+Y.u,j=_===3?3.85:_===2?3.48:3.05,K=y?1.47:1.09,st=M+K-.08;n("Balcony floor","trim",F,q-.065,M+K/2,j,.19,K),P("Balcony fascia",_===3?"shutter":"stone",F,q-.055,st+.084,j,.12,.048),P("Balcony nosing","zinc",F,q+.012,st+.08,j+.035,.039,.085),P("Rail cap",y?"cedar":"zinc",F,q+1.124,st,j-.05,.046,.088);for(let tt of[-1,1]){let ht=F+tt*(j/2-.21);P("Balcony bracket","iron",ht,q-.198,M+K*.42,.093,.082,K*.84),P("Bracket return","iron",ht,q-.35,M+.26,.08,.072,.627).rotation.x=-.56,P("Railing foot","iron",F+tt*(j/2-.075),q+.055,st,.123,.066,.13)}for(let tt of[.16,1.08]){P("Handrail","iron",F,q+tt,st,j-.09,.06,.06);for(let ht of[-1,1])P("Return rail","iron",F+ht*(j/2-.075),q+tt,(st+M)/2,.055,.06,K-.08)}for(let tt of[-1,1])for(let ht=0;ht<7;ht++)P("Baluster","iron",F+tt*(j/2-.075),q+.57,st-ht*(K-.1)/7,.044,1.04,.044);if(_===3){P("Privacy panel","shutter",F,q+.56,st,j-.12,.87,.075);for(let tt=-8;tt<=8;tt++)P("Screen rib","cedar",F+tt*.21,q+.56,st+.065,.095,.84,.058)}else{let tt=Math.ceil(j/.16);for(let ht=0;ht<=tt;ht++)P("Baluster","iron",F+(ht/tt-.5)*(j-.15),q+.57,st,.037,1.04,.037)}if(y){let tt=F+Math.sign(Y.u)*.92;P("Flower box","accent",tt,.83+q,st+.125,1.08,.23,.26),P("Box liner","inside",tt,.947+q,st+.125,.99,.01,.19);for(let ht of[-1,1])P("Box strap","iron",tt+ht*.36,.83+q,st+.26,.036,.24,.025)}}let N=2.8,H=w+4.2;function nt(Y){if(Y===0&&i.parking!=="basement"){s("Floor","inside",c,l,h,u,0);return}let q=Y===0?"Floor":"Upper floor",F=Y===x?"drive":"inside";for(let j of[-1,1]){let K=c+j*h/2,st=A+j*N/2;s(q,F,(K+st)/2,l,Math.abs(K-st),u,Y)}s(q,F,A,(H+M)/2,N,M-H,Y)}function B(Y,q){for(let F=0;F<9;F++){let j=q/18;for(let K of[-1,1]){let st=K===-1?F:17-F;P("Stair tread","floor",A+K*.69,Y+(st+.5)*j,H-(F+.5)*.3,1.34,j,.3)}}P("Half landing","floor",A,Y+q/2-.09,w+.75,N,.18,1.5);for(let F of[-1,1]){let j=P("Stair rail","iron",A+F*.046,Y+q*(F<0?.25:.75)+.93,H-1.35,.055,.055,Math.hypot(2.7,q/2));j.rotation.x=-F*Math.atan2(q/2,2.7);for(let K=0;K<=4;K++)P("Newel","iron",A+F*.046,Y+q*(F<0?K/8:1-K/8)+.46,H-K*.675,.053,.94,.053)}}for(let Y of m){for(let F of["front","back","left","right"])r(Y,F);nt(Y.base),(Y.base+b<x-.01||E)&&B(Y.base,b);for(let F of[-1,1]){let j=A+F*v/2;for(let[K,st]of[[w,w+4.9],[w+5.95,M]])P("Party wall","stucco",j,Y.base+b/2,(K+st)/2,.15,b,st-K);P("Unit lintel","stucco",j,Y.base+2.65,w+5.425,.15,.9,1.05),P("Flat entrance","wood",j,Y.base+1.1,w+5.425,.08,2.2,1.05),P("Unit handle","gold",j-F*.08,Y.base+1,w+5.75,.1,.08,.12)}let q=Y.base;if(q>0)for(let F of i.holes.filter(j=>j.block===Y.name&&j.room==="balcony"))G(F,q);for(let F of[-1,1]){let j=A+F*(v/2-.18);if(_===2){let K=i.holes.find(tt=>tt.block===Y.name&&tt.face==="front"&&tt.u*F>1&&["hall","balcony"].includes(tt.room)),st=c+K.u+F*1.79;P("Balcony fin","trim",st,q+b/2,M+.73,.15,b,1.49),P("Fin reveal","cedar",st,q+b/2,M+1.49,.1,b,.035)}if(P("Portal pier",_===3?"cedar":D,j,q+b/2,M+.12,.33,b,.27),P("Floor course",D,c,q+.055,l+F*u/2,h+.16,.14,.17),P("Side course",D,c+F*h/2,q+.055,l,.17,.14,u),y){let K=c+F*(h/2-.36);P("Corner pilaster","shutter",K,q+b/2,M+.072,.24,b,.16),P("Window shade","trim",K-F*1.03,q+2.55,M+.27,2,.11,.6),P("Side shade","trim",c+F*(h/2+.24),q+2.55,l+u/2-2.36,.5,.1,1.76)}}if(P("Spandrel","shutter",A,q+2.82,M+.04,v-.5,.54,.115),P("Spandrel flashing","zinc",A,q+2.57,M+.124,v-.33,.042,.098),_===3)for(let F=-4;F<=4;F++)P("Timber strip","cedar",A+F*.29,q+2.82,M+.12,.098,.54,.08)}if(i.parking==="basement"){let Y=e.root.children.length;B(-2.75,2.75);for(let q of e.root.children.slice(Y))q.userData.underground=!0}let X=_===0?1.07:1.68;n("Lobby canopy","shutter",A,2.59,M+X/2,v+.12,.19,X),P("Canopy lip","trim",A,2.59,M+X,v+.13,.085,.048),P("Entrance strip light","gold",A,2.49,M+X-.17,v-.55,.026,.093);for(let Y of[-1,1])P("Sconce","iron",A+Y*1.07,1.82,M+.08,.18,.48,.165),P("Entry light","gold",A+Y*1.07,1.82,M+.18,.135,.36,.065),y&&P("Canopy support","shutter",A+Y*1.64,1.27,M+X-.16,.14,2.54,.14);if(!E)o(L,d),s("Ceiling","light",c,l,h,u,x-.01);else{nt(x);for(let q of[-1,1])n("Parapet","trim",c,x+.51,l+q*u/2,h+.18,1.02,.18),n("Parapet","trim",c+q*h/2,x+.51,l,.18,1.02,u),P("Coping","membrane",c,x+1.04,l+q*u/2,h+.3,.095,.28),P("Coping","membrane",c+q*h/2,x+1.04,l,.28,.095,u),P("Parapet flashing","zinc",c,x+.938,l+q*(u/2+.093),h+.18,.043,.04),P("Parapet flashing","zinc",c+q*(h/2+.093),x+.938,l,.04,.043,u),P("Stair enclosure","stucco",A+q*1.65,x+1.23,w+2.85,.13,2.46,5.7),P("Stair return","stucco",A+q*1.11,x+1.23,w+5.7,1.12,2.46,.14);P("Stair enclosure","stucco",A,x+1.23,w,3.3,2.46,.14),P("Terrace door","accent",A,x+1.08,w+5.7,1.12,2.16,.09),P("Door handle","gold",A+.42,x+1,w+5.81,.08,.09,.14),P("Headwall","stucco",A,x+2.31,w+5.7,1.12,.3,.14),P("Stair cap","membrane",A,x+2.5,w+2.85,3.72,.18,6.1);let Y=c+h*.285;if(y){for(let q of[-1,1])for(let F of[-1,1])P("Pergola post","cedar",Y+2*q,x+1.21,l+1.73*F,.14,2.42,.14);for(let q of[-1,1])P("Pergola beam","cedar",Y,x+2.45,l+1.73*q,4.48,.18,.19);for(let q=-6;q<=6;q++)P("Pergola slat","cedar",Y+q*.355,x+2.61,l,.17,.14,4.16)}for(let q of[-1,1]){P("Seat","cedar",Y,x+.44,l+q*1.16,2.7,.11,.53);for(let F of[-1,1])P("Seat base","stone",Y+F,x+.19,l+q*1.16,.22,.38,.44);P("Roof planter","stone",c-h*.31,x+.28,l+q*2.23,3.4,.56,.92),P("Gravel","plot",c-h*.31,x+.566,l+q*2.23,3.24,.02,.76);for(let F of[-1,1])P("Stone rim","stone",c-h*.31,x+.59,l+q*2.23+F*.42,3.42,.08,.09)}}for(let Y of["front","back"])if(a(L,Y,-h/2,0),a(L,Y,0,h/2,0,!0),E)for(let q of[-1,1])P("Scupper","zinc",c+q*(h/2-.18),x+.04,l+(Y==="front"?1:-1)*(u/2+.16),.21,.17,.38);if(d==="hip")for(let Y of["left","right"])a(L,Y,-u/2,u/2);return R}var i1={A:[[[0,0],[.5,1],[1,0]],[[.2,.39],[.8,.39]]],E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.8,.5]]],I:[[[.5,0],[.5,1]]],L:[[[0,1],[0,0],[1,0]]],M:[[[0,0],[0,1],[.5,.35],[1,1],[1,0]]],N:[[[0,0],[0,1],[1,0],[1,1]]],O:[Array.from({length:21},(i,t)=>[.5+.5*Math.cos(t*Math.PI/10),.5+.5*Math.sin(t*Math.PI/10)])],R:[[[0,0],[0,1],[.74,1],[1,.83],[1,.63],[.74,.5],[0,.5]],[[.5,.5],[1,0]]],S:[[[1,.87],[.8,1],[.2,1],[0,.84],[0,.65],[.2,.54],[.8,.46],[1,.35],[1,.16],[.8,0],[.2,0],[0,.13]]],U:[[[0,1],[0,.22],[.18,.04],[.5,0],[.82,.04],[1,.22],[1,1]]]};function pa(i,t,e,n,r,s,o){function a(h,u,f,d,m,x){for(let v=1;v<h.length;v++){let[y,_]=h[v-1],[b,M]=h[v],w=(b-y)*d,A=(M-_)*m;i("Inlay",o,u+(y+b)*d/2,f+(_+M)*m/2,r,Math.hypot(w,A)+.006,x,.034).rotation.z=Math.atan2(A,w)}}let c=e-(t.length-1)*s*.59+s*.28;for(let[h,u]of[...t.toUpperCase()].entries())for(let f of i1[u])a(f,c+h*s*1.18,n-s/2,s*.72,s,s*.083);let l=c-s*1.15;if(t==="Muse"){a([[-.66,0],[0,.64],[.66,0],[0,-.64],[-.66,0]],l,n,s,s,.022),a([[0,-.64],[0,.64]],l,n,s,s,.019);return}if(t==="Lune"){let h=(u,f)=>Array.from({length:17},(d,m)=>{let x=Math.PI*(u+(f-u)*m/16);return[.58*Math.cos(x),.58*Math.sin(x)]});a(h(.36,1.64),l,n,s,s,.045),a(h(.64,1.36),l+s*.49,n,s,s,.027);return}if(t==="Iris"){for(let h of[-1,1])a([[0,-.55],[.6*h,.1],[.57*h,.45],[0,0],[0,.69]],l,n,s,s,.023);return}for(let h of[[[-1,.24],[-.58,.7],[.58,.7],[1,.24],[0,-.78],[-1,.24],[1,.24]],[[-.43,.24],[0,.7],[.43,.24],[0,-.78],[-.43,.24]]])a(h,l,n,s*.6,s*.72,.022)}function Iu(i,{root:t,box:e,slab:n,face:r,mats:s,doors:o,anchors:a,world:c}){let{w:l,d:h,z:u,entry:f,shop:d,plot:[m,x]}=i,{style:v,panels:y,flutes:_}=d,{h:b}=i.blocks[0],M=u+h/2,w=u-h/2,A=-l/2,R=l/2,[E,L,...D]=i.holes,P=i.floorPlans[0],G=P.doors[0],[N,,H,nt]=P.rooms[1].rect,B=b+.15,X=(tt,ht,U,J,pt,ft,ot,W)=>e(tt,ht,U,J,M+pt,ft,ot,W),Y="gold";s.gold.metalness=.36,s.gold.roughness=.31,s.clearGlass.opacity=.18,s.floor.color.set("#e3d7cb"),s.floor.roughness=.39,a.frontDoor=[f,M],a.pathEdge=[f,x/2],a.backDoor=[-L.u,w],c||n("Lawn","plot",0,0,m,x,-.018),n("Floor","floor",0,u,l,h,.024),n("Walk","drive",0,(M+x/2)/2,m,x/2-M,.011),n("Walk","drive",0,(w-x/2)/2,m,w+x/2,.011);for(let tt of[-1,1])n("Walk","drive",tt*(m+l)/4,u,(m-l)/2,h,.011),e("Solid return","stucco",tt*(l/2-.09),b/2,u-.01,.18,b,h-.34),e("Skirting","stone",tt*(l/2-.08),.145,u,.2,.29,h);let q=Math.ceil(m/1.1);for(let tt=1;tt<q;tt++)n("Paver seam","joint",m*(tt/q-.5),(M+x/2)/2,.012,x/2-M,.013);function F(tt,ht,U,J,pt,ft=!1,ot=!1){let W=new qt;W.name=tt,W.position.set(ht+(ot?1:-1)*J/2,0,U),ot&&(W.rotation.y=Math.PI),W.userData={open:!1,t:0,w:J,h:pt},t.add(W),o.push(W);let rt=(ut,ct,at,Q,vt,gt,yt,_t)=>e(ut,ct,at,Q,vt,gt,yt,_t,W);if(ft){W.userData.automatic=!0,W.userData.slideDistance=f<0?J:-J,rt("Sliding glass","clearGlass",J/2,pt/2,0,J-.075,pt-.09,.012).castShadow=!1;for(let ut of[.025,J-.025])rt("Edge rail","accent",ut,pt/2,0,.05,pt,.052);for(let ut of[.065,pt-.045])rt("Shoe","accent",J/2,ut,0,J,.09,.056);for(let ut of[.88,.94])rt("Visibility band","trim",J/2,ut,.009,J-.1,.019,.003)}else{rt("Flush panel","accent",J/2,pt/2+.012,0,J-.012,pt-.024,.064);for(let ut of[-1,1])rt("Lock plate","iron",J-.13,1.01,ut*.041,.078,.21,.02),rt("Lever",Y,J-.18,1.02,ut*.079,.16,.032,.06)}}function j(tt,ht,U,J,pt,ft,ot){let W=J-pt/2,rt=J+pt/2;e("Wall",ot,(tt+W)/2,b/2,U,W-tt,b,.16),e("Wall",ot,(ht+rt)/2,b/2,U,ht-rt,b,.16),e("Lintel",ot,J,(ft+b)/2,U,pt,b-ft,.16);for(let ut of[W,rt])e("Jamb","trim",ut,ft/2,U,.053,ft,.21);e("Head","trim",J,ft+.025,U,pt+.05,.06,.21)}if(j(A,R,w+.08,-L.u,L.w,L.h,"stucco"),F("Rear door",-L.u,w+.08,L.w,L.h,!1,!0),e("Service hood","roof",-L.u,L.h+.19,w-.2,1.31,.082,.49),j(N,H,nt,G.x,G.w,2.12,"trim"),F("Staff door",G.x,nt,G.w,2.12),H<R||N>A){let tt=H<R?H:N;e("Staff return","trim",tt,b/2,(w+nt)/2,.16,b,nt-w)}let K=A;for(let tt of[E,...D].sort((ht,U)=>ht.u-U.u)){let ht=tt.u-tt.w/2,U=tt.u+tt.w/2,J=tt.y+tt.h;X("Pier","stucco",(K+ht)/2,b/2,-.09,ht-K,b,.18),X("Spandrel","stucco",tt.u,(J+b)/2,-.09,tt.w,b-J,.18),K=U;for(let ot of[ht,U])X("Reveal","accent",ot,J/2,-.046,.065,J,.137);if(tt===E)continue;X("Dado","stone",tt.u,tt.y/2,-.08,tt.w,tt.y,.22),X("Sill",Y,tt.u,tt.y,.01,tt.w+.06,.045,.14),X("Head","accent",tt.u,J,-.04,tt.w,.06,.12);let pt=r("Show window","clearGlass",[[ht,tt.y,M-.048],[U,tt.y,M-.048],[U,J,M-.048],[ht,J,M-.048]]);pt.castShadow=!1;let ft=tt.w>2?y:1;for(let ot=1;ot<ft;ot++){let W=ht+ot*tt.w/ft;X("Mullion","accent",W,(tt.y+J)/2,-.04,.05,tt.h,.09),X("Brass fillet",Y,W,(tt.y+J)/2,.008,.014,tt.h,.009)}}X("Pier","stucco",(K+R)/2,b/2,-.09,R-K,b,.18),F("Automatic entrance",f,M-.25,E.w,E.h,!0),X("Door motor","accent",f,2.39,.025,E.w+.13,.14,.136),X("Sensor","iron",f,2.38,.106,.16,.061,.045),X("Threshold",Y,f,.028,-.115,E.w,.02,.35),e("Ceiling","trim",0,b+.052,u,l,.104,h),n("Roof skin","membrane",0,u,l,h,B);for(let tt of[-1,1]){e("Parapet","stucco",tt*(l/2-.085),B+.064,u,.17,.22,h),e("Coping","roof",tt*(l/2-.085),B+.19,u,.22,.045,h+.04),e("Parapet","stucco",0,B+.064,u+tt*(h/2-.085),l-.34,.22,.17),e("Coping","roof",0,B+.19,u+tt*(h/2-.085),l-.35,.045,.22);let ht=tt*(l/2-.28);e("Downpipe","zinc",ht,B/2,w-.06,.078,B,.085),e("Outlet","roof",ht,B-.03,w-.064,.16,.19,.16);for(let U of[.36,B-.39])e("Band","iron",ht,U,w-.055,.102,.038,.116)}let st=(tt,ht,U)=>{for(let J=0;J<_;J++)X("Fluting","trim",tt+ht*((J+.5)/_-.5),U/2,.063,ht/_*.51,U,.108)};if(v==="Ora"){let tt=D[0],ht=tt.w/y;for(let U=0;U<y;U++){let J=tt.u-tt.w/2+(U+.5)*ht;for(let pt=0;pt<24;pt++){let ft=ct=>[J-ht/2*Math.cos(Math.PI*ct/24),1.93+.57*Math.sin(Math.PI*ct/24)],[ot,W]=ft(pt),[rt,ut]=ft(pt+1);r("Arched spandrel","stucco",[[ot,W,M+.024],[rt,ut,M+.024],[rt,2.53,M+.024],[ot,2.53,M+.024]]),X("Arch bead",Y,(ot+rt)/2,(W+ut)/2,.042,Math.hypot(rt-ot,ut-W)+.008,.048,.046).rotation.z=Math.atan2(ut-W,rt-ot)}}X("Shop awning","trim",f,2.55,.32,2.06,.108,.73),X("Cornice",Y,0,B+.08,.06,l+.06,.053,.16),st(A+.31,.44,2.53),pa(e,v,0,2.92,M+.045,.34,"accent")}else if(v==="Muse"){for(let tt=0;tt<3;tt++){let ht=l-1.35*tt;X("Parapet","stucco",0,B+.14*tt,.035,ht,.26,.23),X("Cap",Y,0,B+.134+.14*tt,.046,ht+.04,.033,.26)}for(let tt of[-1,1])st(tt*(l/2-.2),.34,B);X("Canopy","accent",0,2.55,.23,l-.48,.105,.57),X("Ribbon",Y,0,2.54,.52,l-.48,.026,.022),pa(e,v,0,2.96,M+.166,.37,"accent")}else if(v==="Lune"){let tt=_*3;for(let ht=0;ht<tt;ht++){let U=(l-.4)*((ht+.5)/tt-.5),J=(l-.4)/tt;X("Canvas",ht%2?"trim":"stucco",U,2.62,.36,J,.064,.82).rotation.x=.24,X("Hem",ht%2?"trim":"stucco",U,2.465,.75,J,.123,.044)}X("Cornice","trim",0,B+.025,.07,l+.08,.17,.24),X("Pinstripe",Y,0,B-.064,.08,l+.08,.027,.244),pa(e,v,.4,2.98,M+.04,.32,"accent")}else{let tt=E.w+.39;for(let U of[-1,1])X("Portal","accent",f+U*(tt/2-.076),B/2+.2,.19,.152,B+.4,.46);X("Portal","accent",f,B+.32,.19,tt,.16,.46),X("Brand board","accent",f,(B+2.43)/2,.19,tt-.29,B-2.02,.42),pa(e,v,f,(B+2.6)/2,M+.422,.235,Y);let ht=f-tt/2;X("Canopy","trim",(A+ht)/2,2.62,.22,ht-A,.13,.51),st(A+.24,.35,B);for(let U=0;U<3;U++)X("Pinstripe",Y,(A+ht)/2,2.9+U*.083,.035,ht-A,.025,.078)}return{style:"none",runs:[],gates:[],leaves:[]}}var cc=new Map,hc={logo:[0,0,1024,248],prices:[0,256,600,540],market:[0,808,704,150],counter:[0,959,680,65],wc:[710,808,300,150],screen:[620,256,396,260],in:[620,684,116,100],out:[740,684,148,100],air:[892,684,130,100],...Object.fromEntries([1,2,3,4].map(i=>[i,[620+(i-1)*100,540,96,128]]))};function r1(i,t){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");function r(a,c,l,h,u="#ffffff",f="900",d="center"){n.font=f+" "+h+"px Arial, sans-serif",n.fillStyle=u,n.textAlign=d,n.textBaseline="middle",n.fillText(a,c,l)}function s(a,c,l,h,u,f,d=!1){n.beginPath(),n.ellipse(a,c,l,h,u,0,2*Math.PI),d?(n.strokeStyle=f,n.lineWidth=13,n.stroke()):(n.fillStyle=f,n.fill())}if(i==="Rush"){for(let a=0;a<3;a++){let c=22+a*60;n.fillStyle=a===2?"white":t,n.beginPath(),n.moveTo(c,201),n.lineTo(c+76,43),n.lineTo(c+124,43),n.lineTo(c+48,201),n.fill()}r("RUSH",620,139,240,"white","italic 900")}else i==="Orbit"?(s(145,124,80,80,0,"white"),s(145,124,136,36,-.52,t,!0),s(237,48,19,19,0,"white"),r("ORBIT",638,137,216)):(s(85,141,82,41,.72,t),s(183,106,97,48,-.91,"white"),r("GROVE",640,137,188));n.fillStyle="#132331",n.fillRect(...hc.prices);for(let[a,[c,l]]of[["REG","92.9"],["PLUS","97.9"],["DIESEL","89.9"]].entries()){let h=346+a*180;n.fillStyle="#283745",n.fillRect(14,h-77,572,154),r(c,29,h,53,"white","bold","left"),r(l,567,h+6,126,a===2?"#a2ffba":"#ffdc79","bold","right")}r("M A R K E T",352,892,111),r("PAY  \u2022  SNACKS",340,995,64),r("WC",860,893,127),r("IN",678,738,74),r("OUT",814,738,60),r("AIR",957,738,68),n.fillStyle="#0e202c",n.fillRect(...hc.screen),r("00.00",817,337,95,"#a0f7d1","bold"),r("LITRES",817,452,46);for(let a=1;a<=4;a++)r(a,668+(a-1)*100,610,116);let o=new ii(e);return o.colorSpace=ae,o.anisotropy=8,o}function Pu(i,{mats:t,mesh:e}){let{brand:n}=i.station;return cc.has(n)||cc.set(n,r1(n,i.palette.stripe)),t.sign=new Mi({map:cc.get(n),alphaTest:.4}),t.sign.name="sign",(r,s,o,a,c,l,h=0)=>{let[u,f,d,m]=hc[r],x=new er(c,l),v=x.attributes.uv;for(let _=0;_<v.count;_++)v.setXY(_,(u+d*v.getX(_))/1024,1-(f+m*(1-v.getY(_)))/1024);let y=e("Sign "+r,x,"sign");return y.position.set(s,o,a),y.rotation.y=h,y.castShadow=!1,y.userData.landscape=!0,y}}function Lu({start:i,end:t,center:e,radius:n}){return e?Math.abs(t-i)*n:Math.hypot(t[0]-i[0],t[1]-i[1])}function uc({start:i,end:t,center:e,radius:n,side:r},s){if(e){let c=i+(t-i)*s;return{angle:c,x:e[0]-r*n*Math.cos(c),z:e[1]-r*n*Math.sin(c)}}let o=t[0]-i[0],a=t[1]-i[1];return{angle:Math.atan2(o,-a),x:i[0]+s*o,z:i[1]+s*a}}function fc(i,t,e=0){let n=Math.max(0,t);for(let r of i){let s=Lu(r);if(n<=s||r===i.at(-1)){let{x:o,z:a,angle:c}=uc(r,Math.min(1,n/s));return{x:o+e*Math.sin(c),z:a-e*Math.cos(c),angle:c}}n-=s}}function dc(i,t){let e=[],n=0;for(let r of i){let s=Lu(r),o=Math.ceil(s/t);for(let a=0;a<o;a++)e.push({...uc(r,a/o),distance:n+s*a/o});n+=s}return e.push({...uc(i.at(-1),1),distance:n}),e}function Du(i,{box:t,slab:e,paint:n,detail:r,face:s,label:o}){let{pumps:a,side:c,flow:l,gated:h,entrances:u,bays:f,across:d}=i.station,[m,x]=i.plot,v=x/2,y=m/2,_=B=>c*(B-y),b=i.z+i.d/2,M=u.at(-1),w=a.length===4,A=l.through?-v+.55:w?b:-v+.52,R=h?v-.5:v;if(e("Lawn","zinc",0,0,m,x,-.018),e("Drive","drive",_((m+1.18)/2),(A+R)/2,m-2.18,R-A,0),l.through)for(let B of l.exits)e("Drive","drive",B.x,-v+.275,B.width-.4,.55,0);if(h)for(let B of l.entries?[...l.entries,...l.exits]:u.slice(0,2))e("Drive","drive",B.x,v-.25,B.width-.32,.5,0);for(let B=A+4;B<R;B+=4.5)n("Concrete joint","joint",c*.6,B,m-2.2,.034,.004);for(let B=-y+4;B<y-2;B+=4.4)n("Concrete joint","joint",B,(R+A)/2,.034,R-A,.005);let E=Math.min(1.68,c*i.x+y-i.w/2-.22),L=w&&!l.through?c*f.at(-1)+y-1.36:c*i.x+y+i.w/2+(w?4.65:.22),D=1.9;e("Walk","path",M.x,(b+v)/2,1.62,v-b,.025),e("Landing","path",_((L+E)/2),b+D/2,L-E,D,.028);function P(B,X){r("Footway bollard","shutter",B,.44,X,.14,.88,.14),r("Reflector","safety",B,.73,X,.15,.09,.15)}let G=h?v-2:v-.3,N=b+D+.05;if(G>N){r("Kerb","trim",_(2.5),.068,(N+G)/2,.14,.136,G-N);for(let B=N+.4;B<G;B+=2.45)P(_(2.5),B)}for(let B=2.95;B<L;B+=1.85)P(_(B),b+D-.1);r("Safety kerb","trim",_((L+2.5)/2),.07,b+D-.03,L-2.5,.14,.14);for(let B of f){let X=l.through?b+4.6:b-1.68;l.through||e("Drive","drive",B,b-2.14,2.72,4.28,0);for(let Y of[-1,1])n("Bay stripe","line",B+Y*1.31,X,.085,5.12);r("Wheel stop","safety",B,.08,X-1.86,1.74,.16,.2)}function H(B,X,Y,q){let F=_(B);t("Floor","stucco",F,.17,X,Y,.34,q),r("Gravel","plot",F,.34,X,Y-.15,.04,q-.15);for(let j of[-1,1])r("Kerb cap","drive",F,.369,X+j*(q/2-.06),Y,.092,.12),r("Kerb cap","drive",F+j*(Y/2-.06),.369,X,.12,.092,q-.24)}d?H(17.8,-v+1.16,9.4,1.22):l.through?(w||H(3.45,-v+1.17,4.55,1.2),w&&H(14.1,v-6.45,1.75,9.4)):l.lanes?H(l.exits[0].x*c+y-5.5,v-6.1,2.45,8.5):w||H(11.9,v-5,4.15,1.6);function nt({x:B,z:X,angle:Y}){let q=Math.sin(Y),F=-Math.cos(Y),j=(st,tt)=>[B+tt*q-st*F,.022,X+tt*F+st*q];n("Lane arrow","line",B-q*.35,X-F*.35,.23,1.54,.021).rotation.y=-Y;let K=s("Lane arrow","line",[j(-.64,.4),j(.64,.4),j(0,1.26)]);K.castShadow=!1,K.userData.landscape=!0}for(let[B,X]of l.routes.entries()){let Y=l.lanes?.[B],q=dc(X,.32);if(Y&&l.lanes.length>1){let[F,j]=X[0].start;if(n("Lane number","accent",F,j-1.06,1.24,1.36,.02),o(Y.pumpId,F,.029,j-1.06,.95,1.24).rotation.x=-Math.PI/2,nt(fc(X,2.98)),Y.merge){let K=fc(X,Y.yieldAt+3.95);for(let st=-3;st<=3;st++)n("Yield line","line",K.x+st*.38,K.z,.25,.23,.018)}}else nt(q[5]);(!Y?.merge||B===0)&&nt(q.at(-6));for(let F of X)if(F.center){if(Y?.merge&&B>0&&F===X.at(-2))continue;let j=dc([F],.85);nt(j[Math.floor(j.length/2)]);for(let{x:K,z:st,angle:tt}of j){let ht=Math.cos(tt)*F.side,U=Math.sin(tt)*F.side;n("Turning guide","line",K+ht*1.93,st+U*1.93,.105,.49,.016).rotation.y=-tt}}}for(let{x:B,z:X,angle:Y,kind:q}of l.places){let tt=function(ht,U,J,pt){n(F?"Queue marking":"Fuel bay",j,B+U*K-ht*st,X+U*st+ht*K,J,pt,.016).rotation.y=-Y},F=q==="queue",j=F?"safety":"line",K=Math.sin(Y),st=-Math.cos(Y);for(let ht of[-1,1])for(let U of[-1,1])tt(ht*1.42,U*2.1,.105,1.05),tt(ht*1.1,U*2.58,.7,.1);F&&tt(0,2.58,1.6,.105)}}function Uu(i,t,e){let{box:n,slab:r,mesh:s,root:o,mats:a}=e,{brand:c,pumps:l,sign:h,side:u,canopy:f,entrances:d,bays:m,gated:x,across:v}=i.station,[y,_]=i.plot.map(W=>W/2),{flow:b}=i.station,M=d[0],w=b?.exits[0]||d[1],A=d.at(-1),R=i.z+i.d/2,E=i.blocks[0].name==="Counter",L=Pu(i,e);a.glass.userData.commercial=!0;let D=c==="Rush",P=c==="Orbit",G=c==="Grove";for(let W of["stripe","accent","trim"]){let rt=a[W];rt.emissive=rt.color,rt.emissiveIntensity=W==="stripe"?.33:W==="accent"?.08:.025}function N(...W){let rt=n(...W);return rt.userData.landscape=!0,rt}if(Object.assign(t,{frontDoor:[i.x+i.entry,R],pathEdge:[A.x,_],parkingEntrance:b?[b.places[1].x,i.parkZ]:v?[f.x,i.parkZ]:[M.x,f.z],drivewayEdge:[M.x,_],exitEdge:[w.x,w.z??_]}),b){let W=["","second","third","fourth"],rt=b.entries||d.slice(0,b.exits.length);for(let ut=1;ut<rt.length;ut++)t[W[ut]+"DrivewayEdge"]=[rt[ut].x,_];for(let ut=1;ut<b.exits.length;ut++)t[W[ut]+"ExitEdge"]=[b.exits[ut].x,-_]}let H=zr(i,0,t,o,n,e.world);if(H.gates.length)for(let{x:W,width:rt}of[b?.entries?.at(-1)||M,w]){let ut=W+(b?.entries?u*(W===w.x?-1:1):-Math.sign(W))*(rt/2+.9),ct=N("Gate sign","roof",ut,1,_-.12,.9,.64,.09);ct.userData.boundary=!0,L(W===w.x?"out":"in",ut,1,_-.065,.8,.56)}function nt(W,rt,ut,ct,at,Q,vt=.012){let gt=r(W,rt,0,0,at,Q,vt);return gt.position.set(ut,0,ct),gt.userData.landscape=!0,gt}b?Du(i,{...e,paint:nt,detail:N,label:L}):B();function B(){r("Lawn","zinc",0,0,2*y,2*_,-.016);let W=x?_-.48:_,rt=E?-_+.5:R;if(r("Drive","drive",u*.5,(rt+W)/2,2*y-2,W-rt,0),x)for(let Q of[M,w])r("Drive","drive",Q.x,_-.24,Q.width-.12,.48,0);r("Walk","path",A.x,(R+_)/2,1.45,_-R,.02);let ut=E?Math.min(u*i.x-i.w/2-.37,-y+1.68):-y+1.65,ct=u*i.x+i.w/2+(E?.37:4.78),at=i.station.layout==="Roadside"?1.4:1.76;r("Landing","path",u*(ut+ct)/2,R+at/2,ct-ut,at,.023);for(let Q=rt+1.9;Q<W;Q+=4.2)nt("Concrete joint","joint",u*.5,Q,2*y-2,.032,.004);for(let Q=-y+4;Q<y-1;Q+=4.5)nt("Concrete joint","joint",Q,(W+rt)/2,.032,W-rt,.005);for(let{x:Q,width:vt}of[M,w]){if(v){let xt=i.parkZ;nt("Lane arrow","line",Q-.34,xt,1.64,.22);let mt=e.face("Lane arrow","line",[[Q+.48,.012,xt-.58],[Q+.48,.012,xt+.58],[Q+1.21,.012,xt]]);mt.castShadow=!1,mt.userData.landscape=!0;continue}let gt=Q<0?-1:1,yt=_-3;nt("Lane arrow","line",Q,yt-gt*.53,.36,1.96);let _t=e.face("Lane arrow","line",[[Q-.94,.012,yt+gt*.45],[Q+.94,.012,yt+gt*.45],[Q,.012,yt+gt*1.65]]);_t.castShadow=!1,_t.userData.landscape=!0;for(let xt of[-1,1])nt("Lane stripe","line",Q+xt*(vt/2-.28),yt,.11,4.3)}if(E){let Q=y-1.4,vt=u*(y/2-.1);n("Floor","stucco",vt,.19,-_+1.08,Q,.38,1.1),N("Gravel","plot",vt,.383,-_+1.08,Q-.16,.012,.94)}for(let Q of m){r("Drive","drive",Q,R-2.13,2.72,4.26,0);for(let vt of[-1,1])nt("Bay stripe","line",Q+vt*1.31,R-1.66,.085,5.16);N("Wheel stop","safety",Q,.08,R-3.5,1.76,.16,.2)}}for(let W of i.blocks){let rt=W.name==="Market",ut=W.z+W.d/2;if(r("Floor","floor",W.x,W.z,W.w,W.d,.006),W.name==="Counter"){s1(W,u,i.station.layout,{...e,detail:N,label:L});continue}for(let at of["front","back","left","right"])e.wall(W,at);n("Flat roof","roof",W.x,W.h+.14,W.z,W.w+.38,.3,W.d+.38),N("Roof inset","zinc",W.x,W.h+.3,W.z,W.w-.25,.04,W.d-.26);let ct=rt?.85:.6;n("Shop awning","accent",W.x,W.h,ut+.48,W.w+.34,ct,1.22),N("Awning piping","stripe",W.x,W.h-ct/2+.055,ut+1.1,W.w+.34,.09,.05),L(rt?"market":"wc",rt?W.x+i.entry:W.x,W.h+.04,ut+1.104,rt?3.65:1.08,rt?.67:.46);for(let at of[-1,1])N("Corner pier",G?"cedar":"roof",W.x+at*(W.w/2-.11),1.52,ut+.06,.26,3.04,.26),N("Downpipe","zinc",W.x+at*(W.w/2-.18),W.h/2,ut-W.d-.085,.12,W.h,.12);if(rt){let at=W.x+u*W.w*.26;N("Roof plant","panel",at,4,W.z,2,.8,1.34);for(let Q=-3;Q<=3;Q++)N("Intake grille","zinc",at,4+Q*.09,W.z+.68,1.78,.055,.04);for(let Q of[-1,1]){let vt=W.x+Q*(W.w/2-.37);N("Planter","shutter",vt,.24,ut+.89,.8,.48,.8),N("Gravel","plot",vt,.484,ut+.89,.69,.014,.69)}}}let{x:X,z:Y}=h,q=o.children.length;n("Floor","stucco",X,.16,Y,3.7,.32,1.45),N("Plinth","iron",X,.32,Y,3.48,.06,1.24),N("Gravel","plot",X,.353,Y,3.34,.012,1.1);for(let W of[-1,1])N("Pylon standard",G?"cedar":"shutter",X+W*1.17,1.88,Y,.39,3.3,.44),N("Pylon band","stripe",X+W*1.17,1.24,Y,.41,.22,.46);n("Price board","roof",X,5.48,Y,3.28,4.48,.52),n("Brand board","accent",X,8.16,Y,3.62,1.62,.68),N("Pylon crown","stripe",X,8.97,Y,3.64,.1,.69),N("Pylon footer","stripe",X,3.34,Y,3.3,.12,.55);for(let W of[-1,1])N("Pylon reveal","zinc",X+W*1.596,5.46,Y,.084,4.17,.577),N("Pylon shoe","zinc",X+W*1.17,.455,Y,.586,.214,.61),L("logo",X,8.17,Y+W*.35,3.32,.94,W===1?0:Math.PI),L("prices",X,5.4,Y+W*.275,3.04,3.58,W===1?0:Math.PI);if(b&&E){let W=new qt;W.add(...o.children.slice(q)),W.scale.setScalar(.81),W.position.set(X*.19,0,Y*.19),o.add(W)}if(!v&&i.station.layout!=="Corner"&&(!b||l.length>1)){let W=u*(y-1.4),rt=f.z-1;n("Floor","stucco",W,.1,rt,1.6,.2,2.46),N("Air compressor","shutter",W,1,rt,.84,1.6,.77),N("Air cabinet","accent",W,1.91,rt,.97,.72,.84),L("air",W,1.92,rt+.433,.81,.56),L("air",W-u*.5,1.92,rt,.78,.56,-u*Math.PI/2);let ut=new Dn([[0,1.46],[-.51,1.26],[-.5,.49],[.48,.48],[.5,1.25],[.23,1.35]].map(([at,Q])=>new et(W-u*.48,Q,rt+at))),ct=s("Air hose",new Vn(ut,22,.04,6,!1),"safety");ct.userData.landscape=!0;for(let at of[-1,1])N("Guard post","safety",W-u*.56,.63,rt+at*.97,.14,.86,.14)}let{w:F,d:j,x:K=0,z:st,yaw:tt=0}=f,ht=0,U=o.children.length,J=l.map(({x:W,z:rt})=>({x:(W-K)*Math.cos(tt)-(rt-st)*Math.sin(tt),z:(W-K)*Math.sin(tt)+(rt-st)*Math.cos(tt)}));function pt(W,rt,ut,ct){let at=F/2+ct,Q=j/2+ct;if(!P)return n("Canopy",W,0,rt,ht,2*at,ut,2*Q);let vt=new Si;vt.moveTo(-at+1,-Q);for(let[yt,_t]of[[at-1,-Q],[at,1-Q],[at,Q-1],[at-1,Q],[1-at,Q],[-at,Q-1],[-at,1-Q]])vt.lineTo(yt,_t);let gt=s("Chamfered canopy",new Qi(vt,{depth:ut,bevelEnabled:!1}),W);gt.rotation.x=-Math.PI/2,gt.position.set(0,rt-ut/2,ht)}pt("trim",4.81,.22,-.09),pt("roof",5.02,.22,.015),pt("accent",5.57,.91,0),pt("stripe",5.14,.1,.032),pt(P?"stripe":"trim",6.04,.1,.055),pt("roof",6.115,.06,-.14);let ft=P?1.06:.09;for(let W of[-1,1]){let rt=F-2*ft,ut=j-2*ft;N("Fascia fold","zinc",0,4.963,W*(j/2+.016),rt,.038,.054),N("Fascia fold","zinc",W*(F/2+.016),4.963,0,.054,.038,ut);for(let ct=2.17;ct<rt/2-.24;ct+=2.21)for(let at of[-1,1])N("Panel joint","roof",ct*at,5.592,W*(j/2+.003),.019,.794,.014);for(let ct=2.17;ct<ut/2-.24;ct+=2.21)for(let at of[-1,1])N("Panel joint","roof",W*(F/2+.003),5.592,ct*at,.014,.794,.019);N("Canopy flashing","zinc",0,6.15,W*(j/2-.2),rt,.086,.12),N("Canopy flashing","zinc",W*(F/2-.2),6.15,0,.12,.086,ut)}for(let W=1;W<j-1;W++)N("Soffit seam","zinc",0,4.695,W-j/2,F-2*ft,.015,.028);for(let W of[-1,1]){if(L("logo",0,5.61,ht+W*(j/2+.012),3.38,.76,W===1?0:Math.PI),L("logo",W*(F/2+.012),5.61,ht,3.38,.76,W*Math.PI/2),D)for(let rt=0;rt<3;rt++)N("Racing stripe",rt===0?"trim":"stripe",W*(F/2-1.9+rt*.52),5.6,ht+j/2+.022,.27,.84,.043).rotation.z=-.46;if(G)for(let rt=0;rt<Math.min(8,Math.floor((F/2-1.8)/.26));rt++)N("Timber fin","cedar",W*(F/2-.23-rt*.26),5.58,ht+j/2+.06,.13,.78,.17)}if(G)for(let W=0;W<Math.floor(j/2.4);W++){let rt=ht+(W-(Math.floor(j/2.4)-1)/2)*2.4;N("Solar frame","zinc",0,6.18,rt,F-1,.12,2.1);let ut=Math.floor((F-1)/1.35);for(let ct=0;ct<ut;ct++){let at=(ct-(ut-1)/2)*1.35;N("Solar panel","shutter",at,6.27,rt,1.3,.06,1.99);for(let Q=-2;Q<=2;Q++)N("Cell busbar","zinc",at,6.302,rt+Q*.335,1.28,.008,.012);N("Cell busbar","zinc",at,6.302,rt,.014,.008,1.97)}}else for(let W=1;W<F-1;W++)N("Standing seam","zinc",W-F/2,6.15,ht,.042,.04,j-.52);for(let[W,rt]of J.entries()){let ut=o.children.length;for(let at of[-1,1]){nt("Island line","line",at*1.08,-.32,.1,4.76);for(let Q of[-1,1])nt("Island line","line",at*.8,-.32+Q*2.38,.66,.1)}o1({x:0,z:0},W+1,{box:n,detail:N,mesh:s,label:L,grove:G,orbit:P,across:v});let ct=new qt;ct.position.set(rt.x,0,rt.z),v&&(ct.rotation.y=-u*Math.PI/2),ct.add(...o.children.slice(ut)),o.add(ct)}let ot=new qt;return ot.position.set(K,0,st),ot.rotation.y=tt,ot.add(...o.children.slice(U)),o.add(ot),H}function s1(i,t,e,{wall:n,box:r,detail:s,label:o}){let{x:a,z:c,w:l,d:h,h:u}=i,f=c+h/2,d=c-h/2,m=e==="Roadside"||e==="Twin"||e==="Drive-through";if(e==="Roadside")for(let y of[d+.18,f-.18])s("Canopy support","roof",a-t*(l/2-.2),3.7,y,.27,2.03,.27);n(i,"back"),n(i,t===1?"left":"right"),m||n(i,t===1?"right":"left"),r("Counter base","accent",a,.48,f-.21,l,.96,.42),r("Service ledge","trim",a,1,f-.06,l+.15,.1,.78),s("Kick plate","shutter",a,.1,f+.01,l,.2,.04);for(let y of[-1,1])s("Counter post","roof",a+y*(l/2-.08),u/2,f-.07,.16,u,.16);if(m){let y=a+t*(l/2-.2);r("Side counter","accent",y,.48,c-.21,.4,.96,h-.42),r("Return ledge","trim",y+t*.11,1,c-.23,.72,.1,h-.46)}let x=a-t*l*.27,v=a+t*l*.17;s("Register","iron",x,1.13,f-.21,.45,.16,.4),s("Terminal","zinc",x,1.33,f-.13,.5,.32,.1),s("Receipt display","frost",x,1.33,f-.07,.42,.22,.04),s("Shelves","shutter",v,1.2,d+.18,l*.51,2.36,.34);for(let y=0;y<3;y++){let _=1+y*.44,b=Math.floor(l*2.15);s("Shelf","trim",v,_,d+.32,l*.51,.05,.39);for(let M=0;M<b;M++){let w=v+(M-(b-1)/2)*.215,A=["stripe","accent","safety","lime","trim"][(y+Math.floor(M/2))%5];s("Stock",A,w,_+.18,d+.39,.165,.31,.17)}}if(r("Kiosk roof","roof",a,u+.05,c+.23,l+.68,.23,h+.94),r("Counter fascia","accent",a,u,f+.62,l+.7,.56,.19),o("counter",a,u+.02,f+.728,Math.min(l-.4,3.35),.33),s("Serving light","light",a,u-.09,f+.12,l-.32,.08,.16),!m)for(let y=0;y<13;y++){let _=a+l*((y+.5)/13-.5);s("Striped shade",y%2?"trim":"accent",_,2.33,f+.42,l/13,.08,1.03).rotation.x=.24}}function o1({x:i,z:t},e,{box:n,detail:r,mesh:s,label:o,grove:a,orbit:c,across:l}){n("Floor","safety",i,.09,t-.32,1.62,.18,4.08),r("Island curb","drive",i,.19,t-.32,1.56,.08,4.02);let h=t-1.27;r("Canopy column",a?"cedar":c?"roof":"trim",i,2.46,h,.52,4.53,.52),r("Column guard","accent",i,.77,h,.6,1.1,.6),r("Column shoe","iron",i,.284,h,.74,.116,.74),r("Guard collar","zinc",i,1.323,h,.635,.065,.635);for(let u of[-1,1])for(let f of[-1,1])r("Anchor bolt","zinc",i+u*.321,.36,h+f*.321,.053,.056,.053);if(c)for(let u of[-1,1])r("Fork brace","accent",i+u*.68,4.14,h,.32,1.87,.45).rotation.z=-u*.83;else r("Capital","roof",i,4.53,h,2.36,.34,.53);for(let u of[-1,1]){r("Canopy light","light",i+u*2.36,4.68,t,.62,.065,1.64),r("Lamp housing","iron",i+u*2.36,4.698,t,.73,.074,1.75),l?(r("Number panel","accent",i+u*.28,3.31,h,.1,.86,.88),o(e,i+u*.34,3.31,h,.5,.68,u*Math.PI/2)):(r("Number panel","accent",i,3.31,h+u*.28,.88,.86,.1),o(e,i,3.31,h+u*.34,.5,.68,u>0?0:Math.PI));for(let f of[t-2,t+1.36]){let d=i+u*.54,m=s("Bollard",new de(.092,.092,.82,10),"safety");m.position.set(d,.64,f),m.userData.landscape=!0;for(let[x,v,y,_,b]of[["Safety band","iron",.096,.88,.135],["Post foot","zinc",.132,.258,.071]]){let M=s(x,new de(y,y,b,10),v);M.position.set(d,_,f),M.userData.landscape=!0}}}r("Dispenser","accent",i,.79,t,.66,1.12,1.03),r("Pump toe","shutter",i,.34,t,.74,.23,1.12),r("Display unit","trim",i,1.67,t,.76,.86,1.09),r("Pump waist","zinc",i,1.252,t,.775,.077,1.12),r("Pump cap","roof",i,2.15,t,.86,.18,1.29),r("Pump trim","stripe",i,2.27,t,.88,.08,1.31),o("logo",i,.91,t+.524,.61,.2);for(let u of[-1,1]){r("Display bezel","iron",i+u*.381,1.79,t,.014,.515,.875),o("screen",i+u*.395,1.79,t,.81,.46,u*Math.PI/2),r("Card slot","iron",i+u*.39,1.41,t,.03,.11,.36),r("Receipt slot","zinc",i+u*.408,1.42,t,.023,.035,.286);for(let f=-2;f<=2;f++)r("Cabinet vent","iron",i+u*.332,.62+f*.051,t,.018,.021,.61);for(let f of[-1,1])r("Grade key",f>0?"safety":"lime",i+u*.396,1.415,t+f*.305,.048,.091,.151),r("Hose socket","zinc",i+u*.28,2.092,t+f*.572,.143,.137,.159),r("Nozzle cradle","iron",i+u*.32,1.36,t+f*.55,.177,.431,.145);for(let f of[-1,1]){let d=[[.28,2.1,.57],[.48,1.92,.81],[.54,.53,.95],[.43,.47,.72],[.32,1.25,.64]],m=new Dn(d.map(([v,y,_])=>new et(i+u*v,y,t+f*_))),x=s("Fuel hose",new Vn(m,18,.032,6,!1),"iron");x.userData.landscape=!0,r("Nozzle",f===1?"lime":"safety",i+u*.32,1.35,t+f*.61,.12,.36,.14).rotation.x=-f*.41}}}function Fu(i){for(let[t,e,n,r=0]of[["soil","#ad8966","aggregate"],["sand","#e8bb73","aggregate"],["gravel","#92928e","aggregate"],["steel","#53616b","metal",.58],["oxide","#995131","metal",.36],["safety","#f36d1d","metal",.15],["yellow","#ffbf17","metal",.18],["white","#e4e3d7","metal",.16],["seal","#232828","membrane"],["poly","#178d91","plaster"],["sole","#93735a","timber"]]){let s=new ge({name:t,color:e,metalness:r,side:je,...li(n),vertexColors:!0});s.onBeforeCompile=Fs,i[t]=s}}var Nu=new et(0,1,0);function ie(i,t=i.root){function e(c,l,...h){return i.box(c,l,...h,t)}function n(c,l,h,u,f,d=f){let m=new et(...h),x=new et(...u),v=e(c,l,...m.clone().lerp(x,.5).toArray(),f,m.distanceTo(x),d);return v.quaternion.setFromUnitVectors(Nu,x.sub(m).normalize()),v}function r(c,l,h,u,f,d=10,m=!1){let x=new et(...h),v=new et(...u),y=new de(f,f,x.distanceTo(v),d,1,m),_=i.mesh(c,y,l,t);return _.position.lerpVectors(x,v,.5),_.quaternion.setFromUnitVectors(Nu,v.sub(x).normalize()),_}function s(c,l,h,u,f=0){let d=new qt;return d.name=c,d.position.set(l,h,u),d.rotation.y=f,t.add(d),d}function o(c,l,h){return i.face(c,l,h,t)}function a(c,l,h){return i.mesh(c,h,l,t)}return{box:e,beam:n,rod:r,group:s,face:o,mesh:a}}function Ou({mats:i,mesh:t},e){let n=document.createElement("canvas");n.width=1024,n.height=512;let r=n.getContext("2d"),s="#f5f3df",o="#16222b",a="#ffbe13";function c(f,d,m,x,v){r.fillStyle=v,r.fillRect(f,d,m,x)}function l(f,d,m,x,v=s){r.font="bold "+x+"px Arial, sans-serif",r.fillStyle=v,r.textBaseline="top",r.fillText(f,d,m)}let h={};for(let[f,d]of e.containers.entries()){let m=f*128;l("GTU  "+d.serial+"  "+d.serial%10,8,m+2,50),l(d.length>6?"42G1":"22G1",8,m+64,45),l("IC  87",252,m+66,37),h[d.serial]=[0,m,480,126]}h.weight=[520,0,490,244],["MAX GROSS     30 480 KG","TARE                 3 800 KG","PAYLOAD         26 680 KG","CU. CAP.             67.7 M\xB3"].forEach((f,d)=>l(f,530,12+57*d,34)),h.hazard=[0,265,185,170],r.beginPath(),r.moveTo(92,270),r.lineTo(177,427),r.lineTo(7,427),r.closePath(),r.fillStyle=a,r.fill(),r.lineWidth=6,r.strokeStyle=o,r.stroke(),l("!",74,314,97,o),h.site=[206,272,500,224],c(208,274,496,220,s),c(216,282,480,83,o),l("SITE ACCESS",242,286,63),l("HARD HATS REQUIRED",231,378,38,o),c(216,438,480,44,a);for(let f=0;f<9;f++){r.beginPath();for(let[d,m]of[[0,0],[26,0],[9,44],[-17,44]])r.lineTo(234+54*f+d,438+m);r.closePath(),r.fillStyle=o,r.fill()}h.wc=[735,270,268,157],c(738,273,262,151,s),c(746,281,246,135,o),l("WC",776,289,110);let u=new ii(n);return u.colorSpace=ae,u.anisotropy=4,i.stencil=new ge({name:"stencil",map:u,alphaTest:.42,roughness:.72}),i.stencil.addEventListener("dispose",()=>u.dispose()),(f,d,m,x,v,y,_,b=0)=>{let[M,w,A,R]=h[d],E=new er(y,_),L=E.attributes.uv;for(let P=0;P<L.count;P++)L.setXY(P,(M+A*L.getX(P))/1024,1-(w+R*(1-L.getY(P)))/512);let D=t("Stencil "+d,E,"stencil",f);D.position.set(m,x,v),D.rotation.y=b,D.castShadow=!1}}var a1=2.331,l1=1.0971;function Bu(i,t){let{x:e,y:n,z:r,length:s,paint:o,serial:a}=t,c=ie(i).group("Freight container "+a,e,n,r,t.yaw||0),{box:l,rod:h,face:u,group:f}=ie(i,c),d=l1,m=s/2,x=a1,v=Ue(a);function y(_,b,M,w){let A=b/M;for(let R=0;R<M;R++){let E=-b/2+R*A,L=[[0,0],[.36,0],[.5,.039],[.86,.039],[1,0]];for(let D=1;D<L.length;D++){let[P,G]=L[D-1],[N,H]=L[D],nt=E+P*A,B=E+N*A,X=u(_,o,[w(nt,G,0),w(B,H,0),w(B,H,1),w(nt,G,1)]),Y=[1,1.12,.74,.65,.96][D]*(.95+.08*v());X.userData.tint=[Y,Y,Y]}}}for(let _ of[-1,1]){y("Fluted side wall",s-.22,Math.round((s-.22)/.246),(b,M,w)=>[_*(d-.03-M),.115+(x-.21)*w,b]);for(let b of[!1,!0])l("Side rail",o,_*(d-.05),b?x-.055:.076,0,.1,b?.094:.146,s-.23),l("End header",o,0,b?x-.054:.075,_*(m-.043),2*d-.18,b?.098:.134,.086);for(let b of[-1,1]){let M=_*(d-.061),w=b*(m-.068);l("Corner post",o,M,x/2,w,.12,x-.15,.13);for(let A of[.063,x-.063])l("Corner casting",o,M,A,w,.13,.126,.147),l("Twistlock socket","seal",M,A,w+b*.075,.064,.065,.004),l("Lifting slot","seal",M+_*.066,A,w,.004,.056,.076),l("Stack socket","seal",M,A+(A>.2?.064:-.064),w,.058,.003,.091),l("Casting wear","oxide",M+_*.065,A-.049,w,.006,.013,.094);l("Breather vent",o,_*(d-.014),x-.26,b*(m-.38),.048,.152,.21);for(let A=-1;A<=1;A++)l("Vent slot","steel",_*(d+.011),x-.26+.033*A,b*(m-.38),.006,.011,.15)}for(let b of[-1,1])l("Fork pocket","seal",_*(d+.001),.084,b*.92,.005,.077,.305),l("Pocket sill","zinc",_*(d+.005),.04,b*.92,.007,.014,.32);for(let b=-m+.42;b<m-.2;b+=1.37){let M=_*(d-.086);l("Tie-down base","steel",M,.185,b,.045,.073,.196);for(let w of[-1,1])h("Tie-down eye","zinc",[M,.18,b+w*.076],[M-_*.05,.233,b+w*.051],.012,6);h("Tie-down eye","zinc",[M-_*.05,.233,b-.051],[M-_*.05,.233,b+.051],.012,6)}for(let b=0;b<24;b++){let M=b<9,w=v()<.5?-1:1;l("Scuffed enamel",v()<.6?"oxide":"zinc",_*(d+.002),M?.2+v()*(x-.42):b%2?.053:x-.027,M?w*(m-.055):(v()-.5)*(s-.55),.005,M?.018+v()*.088:.008,M?.011:.03+v()*.124)}i.mark(c,"hazard",_*(d-.026),.48,m-.54,.18,.159,_*Math.PI/2)}y("Rear wall",d*2-.224,9,(_,b,M)=>[_,.114+M*(x-.214),-m+.025+b]),y("Pressed roof",s-.2,Math.round(s/.31),(_,b,M)=>[(M-.5)*(2*d-.12),x-.017-b,_]),l("Container subfloor","iron",0,.116,0,2.043,.048,s-.11);for(let _=0;_<10;_++)l("Cargo floor","sole",(_-4.5)*.203,.113,0,.201,.069,s-.11);l("Threshold","zinc",0,.138,m-.048,1.97,.025,.136),i.mark(c,"hazard",.56,.45,-m-.002,.177,.163,Math.PI);for(let _ of[-1,1]){let b=-_,M=.985,w=x-.27,A=f("Cargo door "+a+(_<0?" L":" R"),_*M,.151,m+.014);A.userData={cargo:!0,w:M,h:w,dir:b,t:0,open:!1,swing:-Math.PI*.61},i.doors.push(A);let R=ie(i,A),E=(L,D,P,G,N,H,nt,B)=>R.box(L,D,b*P,G,N,H,nt,B);for(let L of[.014,.969])E("Rubber weather seal","seal",L,w/2,-.018,.026,w,.077);for(let L of[.016,w-.016])E("Rubber weather seal","seal",.49,L,-.018,.959,.032,.077);E("Leaf skin",o,.49,w/2,-.01,.942,w-.05,.05);for(let L=0;L<4;L++)E("Pressed door field",o,.49,.28+L*.499,.026,.843,.342,.042),E("Field return",o,.49,.101+L*.499,.018,.834,.022,.023).rotation.x=-.56,E("Inner stiffener",o,.49,.108+L*.499,-.055,.89,.066,.041);for(let L of[.057,.924])E("Door stile",o,L,w/2,-.009,.053,w-.06,.113);for(let L of[.155,.697,1.38,1.91])h("Hinge knuckle","zinc",[_*.998,L+.09,m+.039],[_*.998,L+.206,m+.039],.023),E("Hinge strap","steel",.067,L,.042,.173,.06,.023),E("Hinge bolt","zinc",.139,L,.061,.019,.019,.017);for(let L of[.192,.79]){let D=b*L;R.rod("Lock rod","zinc",[D,-.025,.086],[D,w+.035,.086],.018,12);for(let G of[.02,.49,1.02,1.53,w-.021])E("Rod keeper","steel",L,G,.06,.107,.075,.058),E("Guide collar","zinc",L,G,.089,.059,.048,.052);for(let G of[.008,w-.004])E("Locking cam","zinc",L,G,.079,.111,.058,.059);let P=L<.5?1:-1;E("Swing handle","zinc",L+.12*P,.779,.126,.264,.033,.033),E("Latch bracket","steel",L+.214*P,.78,.101,.063,.125,.088),E("Handle grip","seal",L+.245*P,.779,.128,.075,.038,.037)}if(_>0)i.mark(A,a,b*.49,1.804,.051,.51,.139),i.mark(A,"weight",b*.49,1.278,.051,.453,.226),i.mark(A,"hazard",b*.49,.289,.051,.197,.175);else{E("Inspection plate","zinc",.488,.21,.054,.295,.17,.01);for(let L=0;L<6;L++)E("Plate engraving","steel",.49,.158+L*.021,.061,.219,.007,.003);i.mark(A,"hazard",b*.49,1.307,.05,.21,.184)}}return c}function pc(i,t,e,n,r,s=!1){let o=ie(i).group(n+" stock",t,0,e,(s?Math.PI/2:0)+(r()-.5)*.075),{box:a,rod:c,mesh:l}=ie(i,o);for(let h of[-1,1])a("Dunnage","wood",h*1.44,.076,0,.21,.152,1.29);if(n==="Timber"){let h=5+Math.floor(r()*4);for(let u=0;u<h;u++)for(let f=-2;f<=2;f++){let d=4.44+r()*.21;a("Sawn timber","trim",r()*.09,.209+u*.11,f*.225,d,.108,.217)}for(let u of[-1.44,1.44]){a("Packing band","iron",u,.157+h*.11,0,.046,.009,1.14);for(let f of[-1,1])a("Packing band","iron",u,.154+h*.055,f*.565,.046,h*.11+.006,.013)}}else if(n==="Pipe"){let h=new Ts(.121,.148,20);for(let u=0;u<3;u++)for(let f=0;f<4-u;f++){let d=.3+u*.256,m=(f-(3-u)/2)*.296,x=2.31+r()*.17;c("Steel pipe","zinc",[-x,d,m],[x,d,m],.148,20,!0),c("Pipe bore","iron",[-x,d,m],[x,d,m],.121,20,!0);for(let v of[-1,1]){let y=l("Cut pipe rim","zinc",h);y.position.set(v*x,d,m),y.rotation.y=v*Math.PI/2,c("Pipe band","safety",[v*(x-.17),d,m],[v*(x-.115),d,m],.15,20,!0)}}for(let u of[-1,1])for(let f of[-1.44,1.44])a("Chock","trim",f,.245,u*.59,.198,.18,.112)}else{for(let h=0;h<5;h++)for(let u=0;u<13-h;u++){let f=.187+h*.055,d=(u-(12-h)/2)*.064;c("Deformed iron bar",(u+h)%4?"oxide":"iron",[-2.55-r()*.23,f,d],[2.55+r()*.23,f,d],.031,7)}for(let h of[-1.86,0,1.86]){a("Bundle strap","zinc",h,.439,0,.048,.019,.61);for(let u of[-1,1])a("Bundle strap","zinc",h,.29,u*.37,.048,.332,.02).rotation.x=-u*.43}}}function Xn(i,t,e,n,r,s=0){let o=ie(i).group("Packing case",t,e,n,s),{box:a,beam:c}=ie(i,o),l=r/2;for(let h=0;h<5;h++){let u=(h-2)*.184*r;a("Box lid","trim",u,r-.043,0,.18*r,.075,r*.91);for(let f of[-1,1])a("Crate slat","trim",u,l,f*(l-.066),.178*r,r-.066,.046),a("Crate end","wood",f*(l-.063),l,u,.046,r-.066,.18*r)}for(let h of[-1,1]){for(let u of[-1,1]){a("Case post","wood",h*(l-.052),l,u*(l-.05),.096,r,.096),a("Case batten","wood",0,l+u*(l-.052),h*(l-.022),r,.104,.045);for(let f of[-1,1])a("Nail","iron",f*(l-.052),l+u*(l-.046),h*l,.02,.02,.009)}c("Packing brace","wood",[-l+.07,.076,h*(l-.021)],[l-.07,r-.076,h*(l-.021)],.087,.047)}}function ku(i,t,e,n,r){let s=ie(i).group("Shovel",t,e,n,r);s.rotation.x=-.28;let{face:o,rod:a}=ie(i,s),c=[[-.13,.316],[-.14,.126],[-.096,.046],[0,0],[.096,.046],[.14,.126],[.13,.316]];for(let l=1;l<c.length;l++)o("Spade blade","zinc",[[0,.29,.054],[...c[l-1],0],[...c[l],0]]);a("Shovel socket","steel",[0,.146,.04],[0,.422,0],.036),a("Ash handle","trim",[0,.38,0],[0,1.19,0],.022);for(let l of[-1,1])a("D grip","safety",[0,1.165,0],[l*.083,1.326,0],.017);a("D grip","seal",[-.093,1.326,0],[.093,1.326,0],.023)}function c1(i,t,e,n){let r=ie(i).group("Pickaxe",t,e,n);r.rotation.x=-.31;let{box:s,rod:o,mesh:a}=ie(i,r);o("Hickory handle","trim",[0,0,0],[0,1.04,0],.026),o("Pick grip","seal",[0,.033,0],[0,.306,0],.029),s("Pick eye","steel",0,.967,0,.133,.098,.094);for(let c of[-1,1]){let l=a("Forged pick","iron",new ms(.061,.34,7));l.position.set(c*.181,.932,0),l.rotation.z=-c*1.773}}function mc(i,t,e){let n=ie(i).group("Saw bench",t,0,e),{box:r,rod:s,face:o}=ie(i,n);for(let a of[-1,1]){for(let c of[-1,1])r("Trestle","wood",a*.94,.398,c*.31,.116,.836,.104).rotation.x=-c*.279;r("Trestle brace","trim",a*.94,.34,0,.082,.092,.72),r("Work top","trim",0,.842,a*.238,2.58,.099,.465)}o("Saw blade","zinc",[[-.87,.901,-.18],[-.19,.901,-.18],[-.19,.901,.003],[-.87,.901,-.105]]);for(let a=0;a<22;a++){let c=-.87+a*.03,l=-.105+a*.00475;o("Saw tooth","steel",[[c,.903,l],[c+.029,.903,l+.005],[c+.009,.903,l+.022]])}for(let a of[-.174,.014])r("Saw handle","safety",-.099,.916,a,.247,.047,.047);for(let a of[-.194,.008])r("Saw grip","safety",a,.916,-.08,.045,.048,.206);s("Hammer handle","trim",[.45,.916,-.273],[.72,.916,.22],.022),r("Hammer head","steel",.71,.929,.205,.229,.068,.069).rotation.y=.51,ku(i,t-.7,0,e+.782,-.18),c1(i,t+.47,0,e+.777)}function zu(i,t){let{x:e,z:n,drop:r}=t;Xn(i,e-.94,-r,n+.42,.81,.156),ku(i,e-.93,-r,n+1.108,.095);let{box:s}=ie(i);for(let o=0;o<4;o++)s("Form board","trim",e+1.11,-r+.04+.079*o,n+.54,.226,.078,1.91).rotation.y=-.23+.053*o}function qn(i,t,e,n,r=1){let s=ie(i).group("Cable drum",t,e,n);s.scale.setScalar(r);let{rod:o}=ie(i,s);for(let a of[.048,.893])o("Plywood flange","trim",[0,a-.048,0],[0,a+.048,0],.612,24),o("Axle hole","seal",[0,a+.047,0],[0,a+.052,0],.095,12);for(let a=0;a<15;a++)o("Wound cable",a===3||a===11?"safety":"seal",[0,.096+a*.05,0],[0,.144+a*.05,0],.494,24);for(let a=0;a<6;a++){let c=.287*Math.cos(a*Math.PI/3),l=.287*Math.sin(a*Math.PI/3);o("Drum bolt","steel",[c,.941,l],[c,.964,l],.032,6)}}function gc(i,t,e,n){let r=ie(i).group("Cement pallet",t,0,e,n()*.22),{box:s,mesh:o}=ie(i,r);for(let l of[-1,0,1])s("Pallet bearer","wood",l*.595,.074,0,.136,.148,1.36);for(let l=-3;l<=3;l++)s("Pallet slat","trim",0,.172,.194*l,1.376,.048,.164);let a=new Ti(.666,.162,.324,1,.067),c=4+Math.floor(n()*4);for(let l=0;l<c;l++)for(let h=0;h<8&&!(l===c-1&&h>4);h++){let u=(h%2-.5)*.67,f=(Math.floor(h/2)-1.5)*.335,d=l%2?f:u,m=l%2?u:f,x=.274+.154*l,v=o("Cement sack","white",a);v.position.set(d,x,m),v.rotation.y=l%2?Math.PI/2:0,v.userData.tint=[.87,.745,.543];for(let y of[-1,1]){let _=s("Bag print","oxide",d,x,m,.052,.118,.326);_.rotation.y=v.rotation.y,_.translateX(y*.168)}}}function Vu(i,t,e){let n=ie(i).group("Portable toilet",t,0,e),{box:r,rod:s}=ie(i,n);r("Toilet skid","seal",0,.071,0,1.084,.142,1.146),r("Cabin back","poly",0,1.073,-.513,1.033,1.9,.076);for(let l of[-1,1]){r("Cabin side","poly",l*.486,1.064,0,.075,1.89,1.072);for(let h of[-1,1])r("Corner rib","poly",l*.486,1.085,h*.492,.118,1.946,.123);for(let h=-2;h<=2;h++)r("Moulded rib","poly",l*.516,.962,h*.153,.065,1.38,.073);for(let h=0;h<4;h++)r("Cabin vent","seal",l*.527,1.762+h*.055,0,.011,.028,.646)}r("Cabin canopy","white",0,2.058,0,1.173,.157,1.219),r("Roof crown","white",0,2.148,0,1.014,.073,1.057),s("Vent pipe","seal",[.32,.58,-.341],[.32,2.301,-.341],.052),r("Holding tank","steel",0,.334,-.282,.851,.386,.404);let o=s("Seat","white",[0,.527,-.182],[0,.581,-.182],.205,18);o.scale.z=1.25;let a=ie(i).group("Cabin door",t-.424,.145,e+.538);a.userData={w:.849,h:1.816,t:0,open:!1,swing:-1.74},i.doors.push(a);let c=ie(i,a);c.box("Moulded door","poly",.424,.909,0,.84,1.807,.076),c.box("Door recess","poly",.42,.899,.047,.69,1.656,.04),c.box("Latch","seal",.744,.944,.09,.078,.204,.062),c.box("Vacant tab","white",.745,1.002,.125,.055,.037,.015);for(let l=0;l<3;l++)c.box("Air slit","steel",.42,1.574+l*.051,.069,.41,.026,.009);i.mark(a,"wc",.42,1.243,.071,.408,.24)}function Gu(i,t,e){let{x:n,z:r,w:s,d:o,rise:a,bays:c,floors:l}=t,h=ie(i).group("Steel frame",n,0,r),{box:u,beam:f,rod:d,face:m}=ie(i,h),x=-s/2,v=s/2,y=-o/2,_=o/2,b=N=>.145+N*a,M=b(l),w=s/c,A=v-1.42,R=1.46,E=2.25,L=-2.25,D=A-R/2,P=A+R/2;function G(N,H,nt,B,X){let Y=H===B,q=Math.hypot(nt-N,B-H);function F(j,K,st,tt){u(j,"roof",(N+nt)/2,K,(H+B)/2,Y?q:st,tt,Y?st:q)}F("Girder web",X,.041,.235);for(let j of[-1,1])F("Beam flange",X+j*.117,.188,.029)}u("Raft foundation","drive",0,.071,0,s+.52,.142,o+.52);for(let N=0;N<=c;N++)for(let H of[y,0,_]){let nt=x+N*w,B=M+(N<=1&&H>=0?2.92:.61+e()*.58);u("Column base","steel",nt,.17,H,.478,.059,.478);for(let X of[-1,1]){for(let Y of[-1,1])d("Anchor nut","zinc",[nt+X*.171,.192,H+Y*.163],[nt+X*.171,.236,H+Y*.163],.033,6);u("Column flange","roof",nt,B/2,H+X*.111,.207,B,.033)}u("Column web","roof",nt,B/2,H,.037,B,.202);for(let X=1;X<=l;X++){let Y=b(X);u("Splice plate","steel",nt,Y+.132,H,.238,.34,.279);for(let q of[-1,1])for(let F of[.055,.202])u("Splice bolt","zinc",nt+q*.065,Y+F,H,.038,.038,.304)}}for(let N=0;N<c;N++){let H=x+N*w+.11,nt=H+w-.22;f("Cross brace","steel",[H,.34,y+.029],[nt,b(1)-.28,y+.029],.073,.059),f("Cross brace","steel",[nt,.34,y-.029],[H,b(1)-.28,y-.029],.073,.059)}for(let N of[y,0])for(let H of[-1,1]){let nt=x+H*.055;f("Braced bay","roof",[nt,.3,N+(H>0?.17:o/2-.17)],[nt,b(1)-.26,N+(H>0?o/2-.17:.17)],.094,.1)}for(let N=1;N<=l;N++){let B=function(F,j,K,st){let tt=Math.ceil((st-K)/.257),ht=(st-K)/tt;m("Deck lining","sole",[[F,H-.009,st],[j,H-.009,st],[j,H-.009,K],[F,H-.009,K]]);for(let U=0;U<tt;U++){let J=K+(U+.5)*ht;u("Rough timber deck","trim",(F+j)/2,H-.032,J,j-F,.064,ht-.009),U%3===1&&u("Floor joist","wood",(F+j)/2,H-.129,J,j-F,.139,.096)}},H=b(N),nt=b(N-1);for(let F=0;F<=c;F++)G(x+F*w,y,x+F*w,_,H-.21);for(let F of[y,_])G(x,F,v,F,H-.21);G(x,0,D,0,H-.21),G(P,0,v,0,H-.21);for(let F of[D,P])G(F,L,F,E,H-.211);if(N===l){B(x+w,v,y,L);for(let F=0;F<=6;F++){let j=x+w*F/6;u("Exposed joist","wood",j,H-.147,(y+L)/2,.106,.171,L-y)}u("Header","wood",x+w/2,H-.154,L,w,.174,.121)}else B(x,v,y,L);B(x,v,E,_),B(x,D,L,E),B(P,v,L,E);for(let F of[L,E])u("Trimmer joist","wood",A,H-.136,F,R,.15,.106);let X=16,Y=(E-L)/X,q=a/X;for(let F=0;F<X;F++){let j=nt+q*(F+1),K=E-Y*(F+.5);u("Temporary tread","trim",A,j-.035,K,R-.14,.07,Y+.012),(!F||F===X-1)&&u("Step marker","yellow",A,j+.002,K+Y*.38,R-.15,.006,.055)}for(let F of[-1,1]){let j=A+F*(R/2-.12);f("Stair stringer","wood",[j,nt+.015,E],[j,H-.008,L],.108,.145);for(let K=0;K<=4;K++){let st=K/4;u("Handrail post","wood",j,nt+a*st+.48,E-(E-L)*st,.076,1.02,.076)}for(let K of[.56,.973])f("Stair rail","trim",[j,nt+K,E],[j,H+K,L],.075,.082);for(let K of[L,0,E])u("Well post","wood",j,H+.46,K,.076,.92,.076);for(let K of[.48,.91])u("Well guard","trim",j,H+K,0,.072,.081,E-L)}for(let F of[-1,1]){for(let j=0;j<5;j++)u("Edge post","safety",F*v,H+.49,y+j*o/4,.055,.98,.055);for(let j of[.51,.95])u("Temporary rail","yellow",F*v,H+j,0,.052,.057,o),u("Temporary rail","yellow",0,H+j,F*_,s,.057,.052);for(let j=0;j<c;j++)u("Edge post","safety",x+(j+.5)*w,H+.49,F*_,.055,.98,.055)}if(N===l){for(let F of[x,x+w])G(F,0,F,_,H+2.79);G(x,_,x+w,_,H+2.79),qn(i,n+x+1.37,H,r+_-1.31,.92),Xn(i,n+x+2.78,H,r+_-1.26,.89,.25);for(let F=0;F<7;F++)u("Unlaid plank","trim",x+2.41,H+.042+Math.floor(F/3)*.086,-1.32+F%3*.254,3.63,.082,.24).rotation.y=(e()-.5)*.046}else N%2&&(Xn(i,n+x+1.13,H,r+2.16,1.06,-.083),Xn(i,n+x+2.48,H,r+2.32,.91,.176),qn(i,n+x+1.61,H,r-.97))}}function Hu(i,t,e,n=!1){let r=[],s=[],o=[],a=[],c=n?t:t+1;for(let h=0;h<=i;h++)for(let u=0;u<c;u++){let[f,d,m,x]=e(u/t,h/i,u,h);if(r.push(f,d,m),s.push(f,m),o.push(x,x,x),h===0||!u&&!n)continue;let v=h*c+u,y=h*c+(u+c-1)%c;a.push(y-c,v-c,y,v-c,v,y)}let l=new se;for(let[h,u,f]of[["position",r,3],["uv",s,2],["color",o,3]])l.setAttribute(h,new Bt(u,f));return l.setIndex(a),l.computeVertexNormals(),l}function Wu(i,t,e){let{pit:n,yard:r}=t.site,[s,o]=t.plot.map(M=>M/2),{box:a,mesh:c,face:l,rod:h}=ie(i);function u(M,w,A){let R=[];function E(D,P){let G=Math.ceil((P-D)/.32);for(let N=0;N<G;N++)R.push(D+(P-D)*N/G)}let L=n?[-A,M-w/2,M-w/2+n.run,M+w/2-n.run,M+w/2,A]:[-A,A];for(let D=1;D<L.length;D++)E(L[D-1],L[D]);return[...R,A]}let f=u(n?.x,n?.w,s),d=u(n?.z,n?.d,o).reverse(),m=Hu(d.length-1,f.length-1,(M,w,A,R)=>{let E=f[A],L=d[R],D=n?Math.min(n.w/2-Math.abs(E-n.x),n.d/2-Math.abs(L-n.z)):0,P=n?Math.max(0,Math.min(1,D/n.run)):0,G=P*P*(3-2*P),N=.09*Math.cos(23*P+Math.sin(L*1.6+E))*Math.sin(P*Math.PI),H=.97-G*.26+N+.07*Math.sin(E*2+L)*Math.cos(L*.73)+.12*(e()-.5);return[E,n?-n.drop*G:0,L,H]});c("Graded earth","soil",m).castShadow=!1;for(let M of[-1,1])a("Plot edge","soil",0,-.033,M*(o-.007),2*s,.065,.014),a("Plot edge","soil",M*(s-.007),-.033,0,.014,.065,2*o);for(let M of[-1,1])for(let w=0;w<24;w++){let A=o-.24-w*.27,R=(r?.entry??0)+M*.89+.255*Math.sin(A*.61),E=a("Tyre tread","soil",R,.002,A,.31,.003,.085);E.rotation.y=M*.33+.13*Math.cos(A*.61);let L=.61+.26*e();E.userData.tint=[L,L,L]}if(!n)return;let{x,z:v,w:y,d:_,drop:b}=n;for(let M of[-1,1])for(let w of[-1,1]){let A=x+M*(y/2+.13),R=v+w*(_/2+.13);a("Survey stake","trim",A,.416,R,.053,.832,.053),a("Stake paint","safety",A,.808,R,.059,.14,.059),l("Pennant","yellow",[[A,.78,R],[A,.61,R],[A-M*.285,.719,R+.025]]),w===1&&h("Set-out line","white",[A,.58,R],[A,.58,v-_/2-.13],.009,5)}h("Set-out line","yellow",[x-y/2-.13,.58,v-_/2-.13],[x+y/2+.13,.58,v-_/2-.13],.009,5);for(let M of[-1,1]){let w=x+M*((y-2*n.run)/2-.64),A=v-1.14;a("Pad footing","drive",w,.125-b,A,1.04,.25,1.08);for(let R of[-1,1])for(let E of[-1,1])h("Starter bar","oxide",[w+R*.21,.23-b,A+E*.21],[w+R*.21,1.52-b,A+E*.21],.024,8),a("Rebar cap","safety",w+R*.21,1.52-b,A+E*.21,.074,.064,.074);for(let R=0;R<5;R++)for(let E of[-1,1])a("Cage tie","iron",w,.35+R*.205-b,A+E*.238,.487,.023,.023),a("Cage tie","iron",w+E*.238,.35+R*.205-b,A,.023,.023,.487)}}function yc(i,t,e,n,r,s){let{mesh:o}=ie(i),a=r==="gravel",c=s()*Math.PI*2,l=n*(a?.65:.73),h=s()*.33-.18;function u(d,m){let x=d*Math.PI*2,v=Math.sin(3*x+c)+.6*Math.sin(7*x-c)+.45*Math.sin(11*x),y=n*m*(1+.066*v),_=l*(1-Math.pow(m,1.23))*(1+.034*v*m);return[t+y*Math.sin(x)+h*(1-m),_,e+.86*y*Math.cos(x)]}o(a?"Gravel heap":"Sand heap",r,Hu(15,48,(d,m)=>{let x=1-m*.999,[v,y,_]=u(d,x),b=a?.107:.048;return[v,y-.025+(s()-.5)*b*Math.sin(Math.PI*x),_,.84+.18*s()+.06*m]},!0));let f=new gs(1,0);for(let d=0;d<(a?154:26);d++){let m=s(),x=d%4?s()*.9+.1:1+s()*.16,[v,y,_]=u(m,x),b=.03+s()*(a?.089:.038),M=o("Loose aggregate",r,f);M.position.set(v,Math.max(.009,y-.016),_),M.scale.set(b,b*.72,b*1.28),M.rotation.set(s(),s()*5,s());let w=.45+s()*.78;M.userData.tint=[w,w,w]}}function h1(i,t){let e=t.fenceStyle,n=[],r={style:e,runs:n,gates:[],leaves:[]};if(e==="none")return r;let[s,o]=t.plot.map(l=>l/2-.24),a=t.site.yard?.entry??0;function c(l,h,u,f,d=!1){let m=Math.ceil(f/3.4),x=f/m,v=d?.87:1.52,y=ie(i).group("Temporary fence",l,0,h,u),{box:_,beam:b}=ie(i,y);n.push([l,h,l+Math.cos(u)*f,h-Math.sin(u)*f,.09]);for(let M=0;M<=m;M++){let w=M*x;if(_("Fence foot","floor",w,.078,0,.225,.156,.411),_("Site post","zinc",w,v/2,0,.057,v,.062),_("Post marker","safety",w,v,0,.066,.086,.077),!M)continue;let A=w-x/2;for(let R of[.24,v-.06])_("Site rail","zinc",A,R,0,x,.051,.051);if(d){_("Safety barrier","safety",A,.556,0,x-.12,.22,.062);for(let R=-2;R<=2;R++)_("Reflector","white",A+R*Math.min(.5,x*.17),.556,.034,.176,.206,.012).rotation.z=-.35}else{for(let R=1;R<12;R++)_("Wire infill","steel",w-x*R/12,v*.55,0,.012,v-.28,.012);for(let R of[.52,.84,1.16])_("Wire tie","steel",A,R,0,x,.013,.014);M%3===0&&b("Panel brace","zinc",[w-x,.24,0],[w,v-.06,0],.041)}}}c(-s,-o,0,2*s);for(let l of[-1,1])c(l*s,-o,-Math.PI/2,2*o);return c(-s,o,0,s+a-2.42,!0),c(a+2.42,o,0,s-a-2.42,!0),r}function u1(i,t){let{side:e,yard:n}=t.site,r=t.plot[1]/2,s=n?.entry??0,{box:o,rod:a}=ie(i),c=s-e*3.46,l=r-.45;for(let u of[-1,1])o("Notice post","wood",c+u*.574,.848,l,.092,1.696,.084);o("Site notice","steel",c,1.317,l,1.637,.758,.088),i.mark(i.root,"site",c,1.317,l+.046,1.596,.72);for(let u of[-1,1])for(let f=0;f<3;f++){let d=s+u*(1.99-f*.19),m=r-1-f*1.28;o("Cone foot","seal",d,.034,m,.368,.068,.368).rotation.y=f*.179;for(let[x,v,y,_,b]of[[.068,.5,.152,.018,"safety"],[.27,.1,.101,.074,"white"]])i.mesh("Traffic cone",new de(_,y,v,12),b).position.set(d,x+v/2,m)}let h=s+e*2.83;o("Floodlight base","steel",h,.104,r-1,.51,.208,.488),a("Light stand","zinc",[h,.2,r-1],[h,3.44,r-1],.044),o("Light yoke","steel",h,3.4,r-1,1.12,.054,.094);for(let u of[-1,1])o("Site light","safety",h+u*.309,3.605,r-1,.46,.292,.18).rotation.x=-.537,o("Lamp lens","light",h+u*.309,3.565,r-1.086,.407,.235,.014).rotation.x=-.537;i.anchors.frontDoor=[h,r-1],i.anchors.pathEdge=[s,r]}function f1(){let i={plot:[],house:[],footprint:[],paths:[],driveway:[],excavation:[],bed:[],stock:[]};function t(e,n,r,s,o){i[e].push([[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,c])=>[Math.round((n+a*s/2)*1e4),Math.round((r+c*o/2)*1e4)])])}return{layers:i,rect:t}}function Xu(i,t,e){let{site:n,plot:r}=i,{frame:s,pit:o,containers:a,yard:c}=n,l=Ue(t^398706),{layers:h,rect:u}=f1();u("plot",0,0,...r),Fu(e.mats),e.mark=Ou(e,n),Wu(e,i,l),o&&(u("excavation",o.x,o.z,o.w,o.d),u("bed",o.x,o.z,o.w-2*o.run,o.d-2*o.run),zu(e,o)),s&&(u("footprint",s.x,s.z,s.w+.52,s.d+.52),Gu(e,s,l));for(let f of a)Bu(e,f),f.y||u("footprint",f.x,f.z,...f.yaw?[f.length+.24,2.2]:[2.2,f.length+.24]);for(let{x:f,z:d}of n.toilets)Vu(e,f,d),u("footprint",f,d,1.16,1.21);if(c)for(let{kind:f,x:d,z:m,w:x,d:v,radius:y,turn:_}of c.items)y?yc(e,d,m,y,f,l):f==="Bench"?mc(e,d,m-.15):f==="Reels"?(qn(e,d,0,m-.64),qn(e,d,0,m+.72,.85)):f==="Cement"?gc(e,d,m,l):f==="Crate"?(Xn(e,d,0,m,.947,(l()-.5)*.194),l()<.42&&Xn(e,d,.945,m,.836,.046)):pc(e,d,m,f,l,_),u("stock",d,m,x,v);else d1(e,i,l,u);return h.house.push(...h.footprint),u1(e,i),{boundary:h1(e,i),projected:h}}function d1(i,t,e,n){let{side:r,containers:s,frame:o,pit:a}=t.site,[c,l]=t.plot.map(f=>f/2),h=["Timber","Pipe","Rebar"];for(let f=2;f>0;f--){let d=Math.floor(e()*(f+1));[h[f],h[d]]=[h[d],h[f]]}for(let[f,d]of h.entries()){let m=r*(5.16+e()*.18),x=l-5.58+f*1.74;pc(i,m,x,d,e),n("stock",m,x,5.5,1.39)}for(let[f,d]of["sand","gravel"].entries()){let m=-r*(4.43+f*3.98),x=l-4.73+f*(s.length>1?1.67:.74),v=1.56+e()*.26;yc(i,m,x,v,d,e),n("stock",m,x,v*2,v*1.74)}let u=r*(c-1.75);if(mc(i,u,l-2.63),n("stock",u,l-2.56,2.57,1.34),o&&a){let f=r*10.26;gc(i,f,l-2.24,e),qn(i,f+r*1.36,0,l-3.11),qn(i,f+r*1.49,0,l-1.79,.84),n("stock",f+r*.75,l-2.49,3.02,2.38)}else{let f=-r*(c-1.39);qn(i,f,0,-5.31),qn(i,f,0,-3.97,.85),n("stock",f,-4.64,1.24,2.62)}for(let f=0;f<4;f++){let d=-r*((s.length>1?10.98:5.21)+1.18*f),m=l-1.36-e()*.25;Xn(i,d,0,m,.947,(e()-.5)*.194),(f===1||f===3&&e()>.47)&&Xn(i,d,.945,m,.836,.046),n("stock",d,m,.97,.97)}}var qu=i=>Math.round(i*1e5);function p1(i,t){let e=[],n=[],r=[],s=[],o=new Map,a=new Set,c=new Map;for(let v of i)for(let[y,_]of Object.entries(v.geometry.attributes))["position","normal","uv"].includes(y)||c.has(y)||c.set(y,{size:_.itemSize,values:[]});i[0].material.vertexColors&&!c.has("color")&&c.set("color",{size:3,values:[]});let l=new De,h=new Yt,u=new et,f=new et,d=new De,m=new et;for(let v of i){l.multiplyMatrices(t,v.matrixWorld),h.getNormalMatrix(l);let y=v.geometry.type==="BoxGeometry";y&&d.extractRotation(l),v.geometry.attributes.normal||v.geometry.computeVertexNormals();let{index:_,attributes:b}=v.geometry,{position:M,uv:w,normal:A}=b,R=_?_.count:M.count,E=[],L=[];for(let D=0;D<M.count;D++){u.fromBufferAttribute(M,D).applyMatrix4(l),f.fromBufferAttribute(A,D).applyNormalMatrix(h),y&&f.addScaledVector(m.fromBufferAttribute(M,D).transformDirection(d),.058).normalize();let P=[u.x,u.y,u.z].map(qu).join(","),G=w?.getX(D)??0,N=w?.getY(D)??0;if(v.material.name==="glass")(!["Glazing","Sliding glazing","Garden glass"].includes(v.name)||v.material.userData.commercial)&&(G=.25+.5*G);else if(v.material.map&&y){let nt=A.getX(D)?v.scale.z:v.scale.x,B=A.getY(D)?v.scale.z:v.scale.y;G*=nt,N*=B,["trim","wood","cedar","edge","shutter","accent","panel"].includes(v.material.name)&&(B>nt&&([G,N]=[N,G]),G+=v.position.x,N+=v.position.y+v.position.z)}let H=P+":"+[f.x,f.y,f.z,G,N].map(qu).join(",");for(let[nt,B]of c){let X=b[nt],Y=[];for(let q=0;q<B.size;q++){let j=X?X.getComponent(D,q):nt==="color"||nt==="roughness"?1:0;nt==="color"&&q<3&&v.userData.tint&&(j*=v.userData.tint[q]),Y.push(j)}B.current=Y,H+=":"+Y.join(",")}if(!o.has(H)){o.set(H,e.length/3),e.push(u.x,u.y,u.z),r.push(G,N),n.push(f.x,f.y,f.z);for(let nt of c.values())nt.values.push(...nt.current)}E.push(o.get(H)),L.push(P)}for(let D=0;D<R;D+=3){if(v.geometry.type==="BoxGeometry"&&(D>=30&&["Shutter","Casing","Lintel","Mullion","Sash","Upper pane","Raised panel","Inset","Crossbar","Lantern"].includes(v.name)||D>=18&&D<24&&Math.abs(v.position.y-v.scale.y/2)<1e-5))continue;let P=[D,D+1,D+2].map(N=>_?_.getX(N):N),G=P.map(N=>L[N]).sort().join(";");a.has(G)||(a.add(G),s.push(...P.map(N=>E[N])))}}let x=new se;x.setAttribute("position",new Bt(e,3)),x.setAttribute("uv",new Bt(r,2)),x.setAttribute("normal",new Bt(n,3));for(let[v,{size:y,values:_}]of c)x.setAttribute(v,new Bt(_,y));return x.setIndex(s),x}function Yu(i,t){let e=new qt,n=new Map,r=new Map,s=new Map,o=new Set,a=0,c=0,l=0,h=0;for(let m of t)m.traverse(x=>o.add(x));function u(m,x,v){x.name=x.material.name+" / "+[...new Set(v.map(_=>_.name))].join(", "),x.userData.parts=v.map(_=>_.name),x.receiveShadow=!0,x.castShadow=v.some(_=>_.castShadow),m.add(x);let y=(x.geometry.index?.count??x.geometry.attributes.position.count)/3*(x.count||1);if(a+=y,v.every(_=>_.userData.boundary))l+=y,h++;else for(let _ of v)_.userData.boundary&&(l+=_.geometry.index.count/3);c++}let f=(m,x,v)=>{m.has(x)||m.set(x,[]),m.get(x).push(v)};i.traverse(m=>{!m.isMesh||o.has(m)||(m.userData.underground?f(n,m.material,m):["Casing","Sash","Mullion","Baluster","Picket"].includes(m.name)?f(s,m.geometry.uuid+m.material.uuid,m):f(r,m.material,m))});for(let m of s.values()){let x=m[0];if(m.length<6){for(let _ of m)f(r,_.material,_);continue}let v=x.geometry;if(x.material.vertexColors&&!v.attributes.color){v=v.clone();let _=new Float32Array(v.attributes.position.count*3).fill(1);v.setAttribute("color",new Ae(_,3))}let y=new ps(v,x.material,m.length);m.forEach((_,b)=>{y.setMatrixAt(b,_.matrixWorld),_.userData.tint&&y.setColorAt(b,new zt(..._.userData.tint))}),u(e,y,m)}function d(m,x){let v=m.matrixWorld.clone().invert();for(let[y,_]of x)u(m,new Ie(p1(_,v),y),_)}if(n.size){let m=new qt;m.name="Basement",m.userData.underground=!0,e.add(m),d(m,n)}d(e,r);for(let m of t){e.attach(m);for(let x of m.userData.garage?m.children:[m]){let v=new Map;for(let y of x.children)f(v,y.material,y);x.clear(),d(x,v)}m.userData.closed=m.quaternion.clone(),m.userData.slideDistance&&(m.userData.origin=m.position.clone()),m.userData.inverse=m.matrixWorld.clone().invert()}return e.updateMatrixWorld(),{root:e,triangles:a,draws:c,fenceTriangles:l,fenceDraws:h}}var ma=Ea(Zu(),1);function m1(i){let t=i.geometry.attributes.position,e=new et,n=[];for(let o=0;o<t.count;o++)e.fromBufferAttribute(t,o).applyMatrix4(i.matrixWorld),n.push([Math.round(e.x*1e4),Math.round(e.z*1e4)]);n.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);function r(o){let a=[];for(let c of o){for(;a.length>1;){let l=a.at(-2),h=a.at(-1);if((h[0]-l[0])*(c[1]-l[1])>(h[1]-l[1])*(c[0]-l[0]))break;a.pop()}a.push(c)}return a.pop(),a}let s=r(n).concat(r(n.reverse()));return s.length<3?null:[s]}function $u(i){let t={footprint:[],house:[],paths:[],driveway:[],plot:[]};return i.traverse(e=>{if(!e.isMesh||e.userData.boundary||e.userData.landscape||["Boundary","Shrub","Bloom","Paver seam","Concrete joint"].includes(e.name))return;let n=e.userData.projection||{Lawn:"plot",Walk:"paths",Landing:"paths",Drive:"driveway",Floor:"footprint"}[e.name],r=m1(e);r&&t[n||"house"].push(r)}),t.house.push(...t.footprint),t}function ju(i,t){let e={};for(let[l,h]of Object.entries(t.projected))e[l]=h.length?ma.default.union(...h).map(u=>u.map(f=>f.map(d=>d.map(m=>m/1e4)))):[];let[n,r]=i.plan.plot,{style:s,runs:o,gates:a}=t.fence,c=(l,h,u,f)=>[[[l,h],[u,h],[u,f],[l,f],[l,h]]];if(i.plan.station&&(e.driveway=ma.default.difference(e.driveway,e.footprint,e.paths)),i.plan.apartments){let{x:l,z:h,w:u,d:f}=i.plan;e.plot=[c(-n/2,-r/2,n/2,r/2)],e.footprint=[c(l-u/2,h-f/2,l+u/2,h+f/2)]}return e.fence=o.length?ma.default.union(...o.map(([l,h,u,f,d])=>{let m=l===u?d/2:0,x=h===f?d/2:0;return c(l-m,h-x,u+m,f+x)})):[],e.gates=a.map(l=>c(l.x-l.width/2,l.z-l.depth/2,l.x+l.width/2,l.z+l.depth/2)),{schema:"gable.silhouette/1",id:i.id,type:i.type,...Ai,axes:["x","z"],front:[0,1],...i.plan.station?.flow?.lanes?{flow:i.plan.station.flow}:{},fenceStyle:s,gates:a.map(({kind:l,x:h,z:u,width:f,leaves:d})=>({kind:l,center:[h,u],width:f,leaves:d})),origin:"plot-center",width:n,depth:r,parking:i.plan.apartments?i.plan.parking:i.plan.garage?"garage":i.plan.parkX===null?"none":"pad",layers:e,anchors:t.anchors,raster:{width:Math.round(n*48),height:Math.round(r*48),topLeft:[-n/2,-r/2]}}}function Ju(i,t){let{box:e}=t,{door:n,patio:r,shed:s}=i.yard,o=Math.sign(n),a=i.x-n,c=-i.d/2;i.backDoor!==!1&&y1(t,a,c,o,r);let l=i.holes.find(h=>h.block==="Main"&&h.face==="back"&&h.kind==="window"&&h.u*o<0);l&&g1(t,i.x-l.u,c);for(let h of[-1,1])e("Rear corner","trim",i.x+h*(i.w/2-.056),1.55,c,.115,3.1,.12);!i.frontYard&&!i.sheds&&s&&x1(i,t,c,o,s)}function g1({box:i},t,e){i("Window box","shutter",t,.67,e-.22,2.28,.3,.41),i("Box liner","inside",t,.823,e-.22,2.17,.01,.32).userData.landscape=!0;for(let n of[-1,1])i("Box strap","iron",t+n*.79,.67,e-.43,.049,.31,.025).userData.landscape=!0,i("Box bracket","iron",t+n*.79,.5,e-.22,.05,.04,.43).userData.landscape=!0}function y1({box:i},t,e,n,r){let s=r==="pergola",o=r==="veranda",a=o?5.4:s?4.3:3.65,c=o?2.35:1.95,l=t+n*(a/2-1.37);for(let u=0;u<10;u++){let f=i("Deck plank","wood",l,.052,e-(u+.5)*c/10,a,.104,c/10-.012);f.userData.tint=Nn(t,u,e)}if(i("Deck fascia","wood",l,.065,e-c,a,.13,.09),s||o){for(let u of[-1,1]){let f=l+u*(a/2-.14);i("Porch post","trim",f,1.31,e-c+.12,.15,2.62,.15),i("Post base","shutter",f,.32,e-c+.12,.23,.5,.23),i("Knee brace","trim",f-u*.28,2.35,e-c+.12,.12,.82,.12).rotation.z=u*.78}if(i("Porch beam","trim",l,2.57,e-c+.12,a+.28,.2,.18),s){i("Ledger","wood",l,2.59,e-.08,a,.15,.16);for(let u=-5;u<=5;u++)i("Pergola rafter","wood",l+u*a/10,2.73,e-c/2-.12,.11,.16,c+.3)}else i("Veranda roof","roof",l,2.8,e-c/2-.12,a+.32,.16,c+.3).rotation.x=-.13,i("Drip edge","trim",l,2.63,e-c-.26,a+.4,.13,.11)}else if(r==="canopy")for(let u=-4;u<=4;u++)i("Striped awning",u%2?"trim":"accent",t+u*.23,2.51,e-.61,.23,.1,1.38).rotation.x=-.31;let h=t+n*1.52;i("Garden bench","shutter",h,.54,e-1.28,1.34,.12,.52);for(let u of[-1,1])i("Bench leg","wood",h+u*.51,.3,e-1.28,.12,.43,.4);for(let u of[.78,1])i("Bench back","shutter",h,u,e-1.06,1.34,.18,.075);for(let u of[-1,1])i("Back support","wood",h+u*.54,.8,e-1.02,.08,.61,.09);i("Porch light","gold",t-n*.81,1.83,e-.13,.19,.33,.28),i("Light cap","edge",t-n*.81,2.02,e-.13,.29,.08,.34)}function x1(i,t,e,n,r){let s=n*(i.plot[0]/2-2.2),o=i.rearWing?-i.plot[1]/2+2.1:e-4.42;ga(r,s,o,n,t);for(let a=0;a<3;a++){let c=t.slab("Garden stone","path",s-n*(1.55+a*.65),o+.13*a,.54,.66,.008);c.userData.projection="paths"}}function ga(i,t,e,n,{root:r,box:s,face:o,opening:a}){let c=new qt;c.name="Garden shed",r.add(c),c.position.set(t,0,e),c.rotation.y=n===0?Math.PI:-n*Math.PI/2;let l=i==="studio",h=i==="barn",u=l?1.54:h?1.45:1.24,f=l?1.02:1.22,d=2.41,m=h?"accent":l?"shutter":"wall",x=(M,w,...A)=>s(M,w,...A,c),v=(M,w,A)=>o(M,w,A,c);v("Floor","floor",[[-u,0,f],[u,0,f],[u,0,-f],[-u,0,-f]]),x("Shed back",m,0,d/2,-f,2*u,d,.075);for(let M of[-1,1]){x("Shed side",m,M*u,d/2,0,.08,d,2*f);for(let w of[-1,1])x("Corner trim","trim",M*u,d/2,w*f,.135,d,.135);x("Shed casing","trim",M*(u+.052),1.36,0,.08,1.03,1.29),x("Garden glass","glass",M*(u+.103),1.36,0,.035,.83,1.1),x("Sash","trim",M*(u+.14),1.36,0,.05,.055,1.12),x("Mullion","trim",M*(u+.14),1.36,0,.05,.87,.055)}let y=l?-.52:0;for(let[M,w]of[[-u,y-.5],[y+.5,u]])x("Door jamb",m,(M+w)/2,d/2,f,w-M,d,.08);x("Shed header",m,y,(d+2.12)/2,f,1,d-2.12,.08);let _=new qt;_.position.z=f,c.add(_),a({kind:"door",face:"shed",w:1,h:2.12,y:0,u:y},_);let b=l?[[-u,.11],[u,.71]]:h?[[-u,0],[-u*.62,.8],[0,1.14],[u*.62,.8],[u,0]]:[[-u,0],[0,.81],[u,0]];for(let M=1;M<b.length;M++){let[w,A]=b[M-1],[R,E]=b[M];for(let P of[-1,1]){let G=[[w,d,P*f],[R,d,P*f]];E&&G.push([R,d+E,P*f]),A&&G.push([w,d+A,P*f]),v("Shed gable",m,G)}let L=Math.atan2(E-A,R-w),D=Math.hypot(R-w,E-A)+.18;x("Shed roof","roof",(w+R)/2,d+(A+E)/2+.025,0,D,.14,2*f+.44).rotation.z=L;for(let P of[-1,1])x("Shed fascia","trim",(w+R)/2,d+(A+E)/2+.025,P*(f+.22),D,.17,.06).rotation.z=L}}function Ku(){let i=[],t=[],e=[],n=[];function r(o,a,c,l,h,u){let f=i.length/3;i.push(...o,...a),t.push(c,l,c+o.distanceTo(a),l);for(let d=0;d<2;d++)for(let m of u)n.push(h*m);f&&(e.push(f-2,f-1,f),o.distanceToSquared(a)>1e-10&&e.push(f,f-1,f+1))}function s(){let o=new se;o.setAttribute("position",new Bt(i,3)),o.setAttribute("uv",new Bt(t,2)),o.setAttribute("color",new Bt(n,3)),o.setIndex(e);let a=o.toNonIndexed();return a.computeVertexNormals(),a}return{row:r,geometry:s}}function v1(i,t){let e=i.geometry.attributes.position,n=e.getX(0),r=e.getX(1),s=e.getY(0),o=e.getY(2),{row:a,geometry:c}=Ku(),{x:l,z:h}=i.parent.position,u=Math.sin(l*23+h*13+(t&255))*3,f=v=>Math.floor((v+1e-5)/ai);function d(v,y,_,b){a(new et(n,v,y),new et(r,v,y),n+u,v,_,Nn(l,b,h+u))}let m=v=>.004+.018*(1-(v/ai-f(v)));d(s,m(s),1,f(s));for(let v=f(s)+1;v*ai<o-1e-5;v++)d(v*ai,.004,.9,v-1),d(v*ai,.022,1,v);let x=Math.floor((o-1e-5)/ai);return d(o,x<f(o)?.004:m(o),1,x),c()}function _1(i,t){let e=i.geometry.attributes.position,n=v=>new et().fromBufferAttribute(e,v),r=e.getY(0)>e.getY(2),s=n(r?3:0),o=n(r?2:1),a=n(r?1:2),c=n(r?0:e.count-1),l=o.clone().sub(s).normalize(),h=c.clone().sub(s).dot(l),u=Math.sqrt(Math.max(0,c.distanceToSquared(s)-h*h)),{row:f,geometry:d}=Ku(),m=Math.cos(s.x*11+s.z*7+(t&255))*2;function x(v,y,_){let b=v/u,M=s.clone().lerp(c,b),w=o.clone().lerp(a,b);M.y+=y,w.y+=y,f(M,w,m+b*h,v,_,Nn(s.x,Math.floor((v-.001)/Ri),s.z+m))}x(0,.023,1);for(let v=1;v*Ri<u-.001;v++)x(v*Ri,.007,.89),x(v*Ri,.023,.68);return x(u,.01,1),d()}var b1=new Set(["Balcony floor","Lobby canopy","Seat","Parapet","Coping","Planter","Canopy","Column guard","Canopy column","Island curb","Display unit","Dispenser","Pump cap","Pump toe","Price board","Brand board","Air cabinet","Service ledge","Counter base","Shop awning","Roof plant","Wheel stop","Kiosk roof","Cap","Post shoe"]);function M1(i){let{x:t,y:e,z:n}=i.scale,r=Math.min(.032,t*.15,e*.18,n*.15),s=new Si,o=t/2-r,a=n/2-r;s.moveTo(-o,-a),s.lineTo(o,-a),s.lineTo(o,a),s.lineTo(-o,a),s.closePath();let c=new Qi(s,{depth:e-2*r,bevelSize:r,bevelThickness:r,bevelSegments:1});c.translate(0,0,r-e/2).rotateX(-Math.PI/2);let{normal:l,position:h}=c.attributes,u=new Map;for(let f=0;f<h.count;f++){let d=new et().fromBufferAttribute(h,f).toArray().map(m=>Math.round(m*1e5)).join(",");u.has(d)||u.set(d,[]),u.get(d).push([f,new et().fromBufferAttribute(l,f)])}for(let f of u.values())for(let[d,m]of f){let x=m.clone();for(let[,v]of f)m.dot(v)>.64&&x.addScaledVector(v,.12);l.setXYZ(d,...x.normalize().toArray())}i.scale.setScalar(1),i.updateMatrixWorld(!0),i.geometry=c}function Qu(i,t){i.traverse(e=>{e.isMesh&&(!e.userData.boundary&&b1.has(e.name)&&e.geometry.type==="BoxGeometry"&&M1(e),e.name==="Clapboard"&&e.material.name==="wall"&&(e.geometry=v1(e,t)),(e.name==="Roof profile"||e.name==="Hip end")&&e.material.name==="roof"&&(e.geometry=_1(e,t)))})}function tf(i,t,e,n,r){if(i==="glass"||i==="craftsman"){let s=i==="glass",o=s?.085:.115,a=s?.2:e*.64,c=e-o;for(let l of[o/2,t-o/2])n("Door stile","accent",l,e/2,0,o-.006,e,.09);if(n("Door head","accent",t/2,e-o/2,0,t-2*o+.006,o,.09),n("Door base","accent",t/2,a/2,0,t-2*o+.006,a,.09),n("Door glazing",r,t/2,(a+c)/2,0,t-2*o+.006,c-a,.032),s){n("Kick plate","iron",t/2,.1,.05,t-.02,.14,.015),n("Pull","iron",t-o/2,e*.5,.086,.032,e*.38,.035);for(let l of[.33,.67])n("Pull mount","iron",t-o/2,e*l,.058,.032,.036,.06);return}for(let l of[1,2])n("Door muntin","accent",o+(t-2*o)*l/3,(a+c)/2,0,.035,c-a,.068),n("Recessed panel","accent",t*l/3,a*.47,.05,t*.25,a*.74,.035);n("Door shelf","accent",t/2,a-.045,.069,t-.09,.073,.1)}else if(n("Door leaf","accent",t/2,e/2,0,t-.012,e,.09),i==="plank"){for(let s=1;s<6;s++)n("Board joint","edge",t*s/6,e/2,.046,.012,e-.03,.008);for(let s of[.19,.81])n("Strap hinge","iron",t*.21,e*s,.06,t*.42,.064,.025)}else if(i==="flush")for(let s of[.25,.5,.75])n("Door reveal","iron",t/2,e*s,.047,t-.04,.012,.01);else{n("Upper pane","glass",t/2,1.61,.052,t-.31,.58,.03),n("Crossbar","trim",t/2,1.61,.078,t-.31,.045,.03);for(let s of[.28,.72])n("Raised panel","accent",t*s,.62,.06,t*.32,.87,.045)}n("Brass handle","gold",t-.14,1.03,.115,.085,.095,.13)}function ef(i,t,e,n){if(i!=="picture"){if(i==="grid"){for(let s of[1/3,2/3])n("Sash","trim",0,e*s,.055,t,.042,.055);let r=Math.max(2,Math.round(t/.65));for(let s=1;s<r;s++)n("Mullion","trim",t*(s/r-.5),e/2,.05,.042,e,.06)}else if(i==="casement")n("Mullion","trim",0,e/2,.05,.086,e,.06),n("Casement latch","iron",.025,e*.45,.093,.024,.14,.035);else if(i==="transom")n("Transom","trim",0,e*.77,.055,t,.073,.06);else if(n("Sash","trim",0,e*.57,.055,t,.06,.06),i!=="bathroom")for(let r of t>2?[-1,1]:[0])n("Mullion","trim",t*r/4,e/2,.05,.055,e,.06)}}var ui=et,vn=Math.PI,S1=new ni;function w1(i,t,e,n,r,s){let o=Ue(t^154849651),a=r-n,c=Math.min(a*.73,i.porch?2.58:1.58),l=a-c,h=-Math.sign(i.entry||1),u=i.parkX===null?i.plot[0]/2-h*e-1:Math.sign(i.parkX-e)===h?Math.abs(i.parkX-e)-(i.garage||3.5)/2-1:i.plot[0]/2-h*e-1,f=h*Math.max(0,Math.min(u,l*(.54+.23*o()),2.45)),d=[[e,n],[e,n+c]];l>4.5?d.push([e+f,n+c+l*.4],[e+f,r-l*.38],[e+f*.46,r-l*.16],[e+f*.46,r]):d.push([e+f,r-Math.max(.4,l*.23)],[e+f,r]);let m=.71;for(let x=1;x<d.length;x++){let[v,y]=d[x-1],[_,b]=d[x],M=[[v-m,.002,y],[v+m,.002,y],[_+m,.002,b],[_-m,.002,b]],w=s("Walk","path",M);w.castShadow=!1,M.forEach(([A,,R],E)=>w.geometry.attributes.uv.setXY(E,A,-R))}return d.at(-1)}function nf(i,t,e){i.yard&&(i={...i,holes:Ol(i)});let n=new qt,r=[],s={},o=n,a=(U,J,pt)=>new zt(U).lerp(new zt(J),pt),c={...i.palette,wood:"#846c56",edge:"#5c5147",brick:"#b5a496",gold:"#dfbf8b",frost:"#a8aca9",zinc:"#858784",glass:"#696b69",light:"#292b2c",stucco:i.palette.wall,stone:a(i.palette.wall,"#b0aa9c",.83),cedar:a("#a77b55",i.palette.wall,.04),iron:"#3e4446",floor:"#736e68",inside:"#55473c",path:"#b4aa99",drive:"#b2b3af",plot:"#b4ac98",line:"#eeeade",joint:"#746f66",leaf:"#498557",lime:"#649046",flower:"#ffe4a0",panel:"#c5beb0"};if(!i.station&&!i.apartments&&!i.site){let U=new zt(i.palette.wall),{h:J,s:pt,l:ft}=U.getHSL({});c.wall=U.setHSL(J,Math.min(ft>.54?.17:.36,pt),Math.min(.48,ft))}let l={iron:.63,zinc:.64,accent:.24,roof:.28,trim:.23,shutter:.3,panel:.33,safety:.24};for(let[U,J]of Object.entries(c)){let pt=i.station&&["accent","trim","roof","shutter","lime"].includes(U)||i.site&&["accent","roof","shutter"].includes(U),ft=i.shop&&U==="trim"?"plaster":i.shop&&U==="accent"||pt?"metal":U==="plot"?"aggregate":U==="drive"?"cement":i.apartments&&U==="trim"?"plaster":i.apartments&&U==="shutter"?"metal":null,ot={color:qo(U,J,i.station||i.site),side:je},W=pt||["zinc","iron","panel","safety"].includes(U)?l[U]||.2:0;s[U]=U==="light"?new Mi(ot):new ge({...ot,roughness:U==="frost"?.52:.89,metalness:W,...U==="glass"?Yo():ft?li(ft):Fh(U,t)}),s[U].name=U,s[U].vertexColors=["roof","wall","cedar","wood","edge","trim","shutter","accent"].includes(U),s[U].roughnessMap&&(s[U].onBeforeCompile=Fs)}!i.station&&!i.site&&(s.membrane=new ge({name:"membrane",side:je,...li("membrane")}),s.membrane.onBeforeCompile=Fs,s.membrane.color=s.roof.color),s.clearGlass=new ge({name:"clearGlass",color:"#a9dce8",side:je,transparent:!0,depthWrite:!1,opacity:.24,roughness:.075});function h(U,J,pt,ft=o){let ot=new Ie(J,s[pt]);return ot.name=U,ot.castShadow=!0,ot.receiveShadow=!0,ft.add(ot),ot}function u(U,J,pt,ft,ot,W,rt,ut,ct){let at=h(U,S1,J,ct);return at.position.set(pt,ft,ot),at.scale.set(W,rt,ut),!i.station&&at.material.vertexColors&&(!i.site||["wood","trim","edge","cedar"].includes(J))&&(at.userData.tint=Nn(pt,ft,ot+(t&255))),at}function f(U){return U.userData.landscape=!0,U}function d(U,J,pt,ft=o){let ot=new se,W=[],rt=new ui(...pt[0]),ut=new ui(...pt[1]).sub(rt).normalize(),ct=new ui().crossVectors(ut,new ui(...pt[2]).sub(rt)).normalize().cross(ut);for(let at of pt){let Q=new ui(...at).sub(rt);W.push(Q.dot(ut),Q.dot(ct))}return ot.setAttribute("position",new Bt(pt.flat(),3)),ot.setAttribute("uv",new Bt(W,2)),ot.setIndex(pt.length===3?[0,1,2]:[0,1,2,0,2,3]),ot.computeVertexNormals(),h(U,ot,J,ft)}function m(U,J,pt,ft,ot){let W=new ui(...ft).sub(new ui(...pt)),rt=new ui(...pt).addScaledVector(W,.5),ut=u(U,J,...rt.toArray(),ot,W.length()+.05,ot);return ut.quaternion.setFromUnitVectors(new ui(0,1,0),W.normalize()),ut}let{w:x,d:v,x:y,parkingSide:_,garage:b,plot:[M,w]}=i,A=w/2,R=3.1,E={};function L(U,J,pt,ft,ot,W,rt){let ut=d(U,J,[[pt-ot/2,rt,ft+W/2],[pt+ot/2,rt,ft+W/2],[pt+ot/2,rt,ft-W/2],[pt-ot/2,rt,ft-W/2]]);return ut.castShadow=!1,ut}if(i.shop){let U=Iu(i,{root:o,box:u,slab:L,face:d,mats:s,doors:r,anchors:E,world:e});return ht(U)}if(i.site){let{boundary:U,projected:J}=Xu(i,t,{root:o,box:u,mesh:h,face:d,mats:s,doors:r,anchors:E,world:e});return ht(U,J)}if(i.station){let U=Uu(i,E,{root:o,box:u,slab:L,wall:nt,mesh:h,mats:s,face:d,world:e});return ht(U)}if(i.apartments){let U=Ru(i,E,{root:o,box:u,slab:L,face:d,wall:nt,profileRoof:Y,drain:B,world:e});return ht(U)}let D=y+i.entry,P=v/2+i.entryDepth,G=P-(i.setback||0);E.frontDoor=[D,G],E.pathEdge=w1(i,t,D,G,A,d),i.parkX!==null&&Object.assign(E,{parkingEntrance:[i.parkX,i.parkZ],drivewayEdge:[i.parkX,A]}),e||L("Lawn","plot",0,0,M,w,-.018);let N=zr(i,t,E,n,u,e);if(!e&&N.style!=="none")for(let U of[-1,1])L("Boundary","line",0,U*(A-.035),M,.07,-.012),L("Boundary","line",U*(M/2-.035),0,.07,w,-.012);if(i.parkX!==null){L("Drive","drive",i.parkX,(i.parkZ+A)/2,b?b-.5:3.1,A-i.parkZ,.003);for(let U=A-2.6;U>i.parkZ;U-=2.6)L("Concrete joint","joint",i.parkX,U,b?b-.5:3.1,.027,.008);b>5&&L("Concrete joint","joint",i.parkX,(i.parkZ+A)/2,.027,A-i.parkZ,.008)}function H(U,J){let{kind:pt,w:ft,h:ot,y:W,u:rt}=U,ut=pt==="window",ct=pt==="garage";function at(xt,mt,Mt,Ct,Et,Pt,O,bt){return u(xt,mt,rt+Mt,W+Ct,Et,Pt,O,bt,J)}function Q(...xt){return f(at(...xt))}if(ut){let xt=(mt,Mt,Ct)=>[rt+mt,Mt+U.y,Ct];for(let mt of[-1,1]){let Mt=mt*ft/2,Ct=Mt-mt*.055;f(d("Sash bevel","trim",[xt(Mt,0,.081),xt(Ct,.055,.021),xt(Ct,ot-.055,.021),xt(Mt,ot,.081)],J));let Et=mt===1?ot:0,Pt=Et-mt*.055;f(d("Sash bevel","trim",[xt(-ft/2,Et,.081),xt(ft/2,Et,.081),xt(ft/2-.055,Pt,.021),xt(.055-ft/2,Pt,.021)],J))}}else{Q("Threshold","zinc",0,.014,-.036,ft,.028,.24);for(let xt of[-1,1])Q("Door lining","wood",xt*(ft/2+.026),ot/2,-.103,.052,ot,.19)}for(let xt of[-1,1])if(at("Casing","trim",xt*(ft/2+.052),ot/2,.05,.105,ot+.14,.14),ut&&(U.shutters??(i.shutters&&U.face==="front"))){let mt=xt*(ft/2+.245);at("Shutter","shutter",mt,ot/2,.03,.27,ot+.06,.1);for(let Ct of[-1,1])Q("Shutter stile","shutter",mt+Ct*.117,ot/2,.095,.036,ot+.06,.047);let Mt=Math.ceil(ot/.091);for(let Ct=0;Ct<Mt;Ct++){let Et=W+ot*Ct/Mt,Pt=Et+ot/Mt,O=[[rt+mt-.103,Et,.12],[rt+mt+.103,Et,.12],[rt+mt+.103,Pt,.081],[rt+mt-.103,Pt,.081]];f(d("Shutter louver","shutter",O,J))}for(let Ct of[.09,.91])Q("Shutter hinge","iron",mt-xt*.081,ot*Ct,.125,.124,.032,.018)}at("Lintel","trim",0,ot+.07,.055,ft+.29,.14,.16),Q("Drip cap",i.station?"zinc":"trim",0,ot+.155,.079,ft+.34,.042,.206).rotation.x=.11;let vt=U.style??(ut?i.windowStyle:ct?i.garageStyle:i.doorStyle),gt=U.clear?"clearGlass":"glass";if(ut&&U.room!=="bathroom"&&(vt==="slider"||!vt&&U.room==="balcony")){at("Sliding glazing",gt,0,ot/2,0,ft,ot,.04),at("Meeting rail","trim",0,ot/2,.04,.075,ot,.09),at("Slider pull","iron",.12,1,.075,.04,.29,.05);return}if(ut){let xt=U.room==="bathroom";if(at("Glazing",xt?"frost":gt,0,ot/2,0,ft,ot,.035),at("Sill","trim",0,-.055,.095,ft+.35,.12,.25),Q("Sill apron","trim",0,-.142,.058,ft+.18,.063,.1),ef(vt??(xt?"bathroom":"sash"),ft,ot,at),xt){let mt=ot+.325;at("Exhaust frame","trim",0,mt,.055,.44,.31,.11),at("Exhaust duct","iron",0,mt,.12,.37,.245,.035);for(let Mt=-2;Mt<=2;Mt++)at("Vent louver","zinc",0,mt+Mt*.048,.16,.375,.026,.09).rotation.x=.36;at("Rain hood","trim",0,mt+.155,.11,.48,.04,.24).rotation.x=.18;return}if((U.awning??(i.awning&&U.face==="front"&&(U.block==="Bay"||!i.bay&&i.w<12)))&&(at("Canopy","accent",0,ot+.16,.34,ft+.38,.09,.83).rotation.x=.34,at("Valance","accent",0,ot+.01,.72,ft+.38,.14,.05),i.yard))for(let mt of[-1,1])at("Canvas stripe","trim",mt*(ft/2-.05),ot+.17,.34,.095,.095,.835).rotation.x=.34,at("Valance stripe","trim",mt*(ft/2-.05),ot+.01,.726,.095,.14,.055);return}let yt=new qt;yt.name=ct?"Garage door":U.face+" door",yt.position.set(rt-ft/2,ct?ot:0,0),J.add(yt),r.push(yt),yt.userData={garage:ct,open:!1,t:0,w:ft,h:ot};let _t=(xt,mt,Mt,Ct,Et,Pt,O,bt)=>u(xt,mt,Mt,Ct,Et,Pt,O,bt,yt);if(ct){let mt=ot/5,Mt=Math.round(ft/.86);for(let Ct=0;Ct<5;Ct++){let Et=new qt;if(Et.position.set(0,-ot+Ct*mt,-.12),yt.add(Et),u("Section","panel",ft/2,mt/2,0,ft-.015,mt-.016,.09,Et),vt==="slatted")for(let Pt of[.25,.75])u("Garage slat","trim",ft/2,mt*Pt,.054,ft-.065,mt*.35,.032,Et);else for(let Pt=0;Pt<Mt;Pt++){let O=vt==="glass"||Ct===4;u("Inset",O?"glass":"trim",(Pt+.5)*ft/Mt,mt/2,.054,ft/Mt-.09,.29,.034,Et),O||f(u("Field panel","panel",(Pt+.5)*ft/Mt,mt/2,.075,ft/Mt-.19,.192,.029,Et))}}for(let Ct of[rt-ft/2-.04,rt+ft/2+.04]){let Et=Gh(ot);for(let Pt=1;Pt<Et.length;Pt++){let[O,bt]=Et[Pt-1],[St,Tt]=Et[Pt];u("Door track","zinc",Ct,ot+(O+St)/2,(bt+Tt)/2,.052,Math.hypot(St-O,Tt-bt)+.005,.052,J).rotation.x=Math.atan2(Tt-bt,St-O)}u("Track hanger","zinc",Ct,(ot+.4+3.1)/2,-ot,.045,3.1-ot-.4,.045,J)}}else(U.motion==="slide-left"||U.motion==="slide-right")&&(yt.position.z=-.2,yt.userData.slideDistance=(U.motion==="slide-left"?-1:1)*ft,at("Door rail","iron",yt.userData.slideDistance/2,ot+.06,-.2,ft*2,.08,.09)),tf(vt,ft,ot,_t,gt),vt!=="glass"&&(f(_t("Handle plate","gold",ft-.14,1.035,.054,.073,.22,.018)),f(_t("Lever","gold",ft-.209,1.052,.167,.174,.034,.036)))}function nt(U,J){let pt=new qt;pt.name=U.name+" "+J;let ft=["left","right"].includes(J),ot=ft?U.d:U.w;pt.position.set(U.x+(J==="right"?1:J==="left"?-1:0)*U.w/2,U.base||0,U.z+(J==="front"?1:J==="back"?-1:0)*U.d/2),pt.rotation.y={front:0,back:vn,left:-vn/2,right:vn/2}[J],o.add(pt);let W=e?.wall(U,J),rt=i.holes.filter(Q=>Q.block===U.name&&Q.face===J&&!W?.blocked(Q));if(U.name==="Main"&&J==="back"&&i.rearWing){let Q=i.blocks.find(vt=>vt.name==="Rear wing");rt.push({u:U.x-Q.x,w:Q.w,skip:!0})}if(U.name==="Main"&&J==="front")for(let[Q,vt]of i.intervals)rt.push({u:(Q+vt)/2,w:vt-Q,skip:!0});function ut(Q,vt,gt,yt){vt-Q<1e-4||yt-gt<1e-4||(W?W.draw(Q,vt,gt,yt,ct):ct(Q,vt,gt,yt))}function ct(Q,vt,gt,yt){let _t=i.station?"stucco":i.apartments?i.apartments.style===1?"brick":i.apartments.premium?"stucco":"stone":"wall",mt=d("Clapboard",_t,[[Q,gt,0],[vt,gt,0],[vt,yt,0],[Q,yt,0]],pt).geometry.attributes.uv;for(let Mt=0;Mt<4;Mt++)mt.setXY(Mt,mt.getX(Mt)+Q,mt.getY(Mt)+gt);!i.apartments&&gt===0&&u("Foundation",i.station?"shutter":U.base?"trim":"stone",(Q+vt)/2,.11,0,vt-Q,.22,.075,pt)}let at=-ot/2;for(let Q of rt.sort((vt,gt)=>vt.u-gt.u)){let vt=Q.u-Q.w/2,gt=Q.u+Q.w/2;ut(at,vt,0,U.h),at=gt,!Q.skip&&(ut(vt,gt,0,Q.y),ut(vt,gt,Q.y+Q.h,U.h),H(Q,pt))}ut(at,ot/2,0,U.h)}function B(U,J,pt,ft,ot=0,W=!1){if(ft-pt<1)return;let rt=new qt;rt.rotation.y={front:0,back:vn,left:-vn/2,right:vn/2}[J],rt.position.set(U.x,U.base||0,U.z),o.add(rt);let ut=(J==="front"||J==="back"?U.d:U.w)/2,ct=U.h+ot,at=(pt+ft)/2,Q=ft-pt,vt=i.holes.filter(xt=>xt.block===U.name&&xt.face===J),gt=xt=>vt.every(mt=>Math.abs(xt-mt.u)>mt.w/2+((mt.shutters??(i.shutters&&J==="front"))&&mt.kind==="window"?.47:.26)),yt;for(let xt=.18;xt<Q/2;xt+=.08){let mt=[pt+xt,ft-xt];if(yt=(W?mt.reverse():mt).find(gt),yt!==void 0)break}if(yt===void 0)return;u("Gutter bed","zinc",at,ct-.115,ut+.35,Q,.04,.18,rt),u("Gutter lip","zinc",at,ct-.055,ut+.43,Q,.14,.035,rt);for(let xt of[pt,ft])u("End cap","zinc",xt,ct-.055,ut+.35,.03,.14,.19,rt);function _t(xt,mt,Mt,Ct){let Et=h("Downpipe",new de(.063,.063,Math.hypot(Mt-xt,Ct-mt)+.045,10),"zinc",rt);Et.position.set(yt,(xt+Mt)/2,ut+(mt+Ct)/2),Et.rotation.x=Math.atan2(Ct-mt,Mt-xt)}u("Outlet","zinc",yt,ct-.17,ut+.35,.155,.12,.155,rt),_t(ct-.2,.35,ct-.46,.105),_t(ct-.46,.105,.29,.105),_t(.29,.105,.135,.34);for(let xt of[.55,ct-.65])u("Pipe strap","iron",yt,xt,ut+.085,.155,.052,.18,rt);if(i.apartments)for(let xt=3;xt<ct-1;xt+=3.1)u("Pipe strap","iron",yt,xt,ut+.085,.155,.052,.18,rt);U.base||u("Splash block","stone",yt,.042,ut+.46,.28,.084,.55,rt)}function X(U,J){let pt=U.name==="Main",ft=U.name==="Garage";if(J==="cross"||J==="hip")for(let ut of[-1,1]){if(pt&&b&&ut===_||ft&&ut!==_)continue;let ct=!pt&&!ft&&!U.base;B(U,ut===1?"right":"left",-U.d/2,U.d/2,0,ct?ut===-1:ut===1)}if(J==="cross")return;let ot=U.w/2;if(!pt){B(U,U.name==="Rear wing"?"back":"front",-ot,ot),U.base&&B(U,"back",-ot,ot,0,!0);return}let W=i.blocks.find(ut=>ut.name==="Rear wing");if(W){let ut=U.x-W.x;B(U,"back",-ot,ut-W.w/2-.28),B(U,"back",ut+W.w/2+.28,ot,0,!0)}else B(U,"back",-ot,ot,0,i.yard?.door>0);if(J==="shed")return;let rt=-ot;for(let[ut,ct]of[...i.intervals,[ot+.28,ot]])B(U,"front",rt,ut-.28,J==="saltbox"?.37:0,rt!==-ot),rt=ct+.28}function Y(U,J){i.yard&&X(U,J);let pt=J==="cross",ft=(U.base||0)+U.h,ot=(pt?U.w:U.d)/2,W=(pt?U.d:U.w)/2,rt=Math.min(2.65,ot*U.pitch),ut=.26,at={flat:[[-ot,0],[ot,0]],shed:[[-ot,0],[ot,Math.min(rt,.95)]],butterfly:[[-ot,0],[0,rt],[ot,0]],saltbox:[[-ot,0],[ot*.37,rt],[ot,.37]],hip:[[-ot,0],[0,rt],[ot,0]],gable:[[-ot,0],[0,rt],[ot,0]],cross:[[-ot,0],[0,rt],[ot,0]]}[J],Q=(mt,Mt,Ct)=>pt?[U.x+mt,ft+Mt,U.z+Ct]:[U.x+Ct,ft+Mt,U.z+mt],vt=J==="hip",gt=mt=>vt&&mt===0?Math.min(ot*.68,W*.6):0,yt=([mt,Mt,Ct])=>[mt,Mt-.095,Ct];function _t(mt,Mt){d(mt,J==="flat"?"membrane":"roof",Mt),f(d("Soffit","wood",Mt.map(yt)));for(let Ct=0;Ct<Mt.length;Ct++){let Et=Mt[Ct],Pt=Mt[(Ct+1)%Mt.length];f(d("Roof decking","edge",[Et,Pt,yt(Pt),yt(Et)]))}}function xt(mt,Mt){let Ct=d(mt,"wall",Mt),Et=Ct.geometry.attributes.uv;for(let Pt=0;Pt<Mt.length;Pt++){let[O,bt,St]=Mt[Pt];Et.setXY(Pt,bt-ft,pt?O:St)}}if(at.length===3){let[mt,Mt]=at[1],Ct=W+ut-gt(mt);f(m("Ridge roll","edge",Q(mt,Mt+.025,-Ct),Q(mt,Mt+.025,Ct),.116))}for(let mt=1;mt<at.length;mt++){let[Mt,Ct]=at[mt-1],[Et,Pt]=at[mt],O=Mt===-ot?Mt-ut:Mt,bt=Et===ot?Et+ut:Et,St=Q(O,Ct,-W-ut+gt(Mt)),Tt=Q(O,Ct,W+ut-gt(Mt)),I=Q(bt,Pt,W+ut-gt(Et)),p=Q(bt,Pt,-W-ut+gt(Et));if(_t("Roof profile",[St,Tt,I,p]),vt)f(m("Hip roll","edge",St,p,.104)),f(m("Hip roll","edge",Tt,I,.104));else{m("Rake","trim",St,p,.11),m("Rake","trim",Tt,I,.11);for(let[g,S]of[[St,p],[Tt,I]])f(m("Barge return","trim",yt(g),yt(S),.088))}if(m("Fascia","trim",mt===1?St:p,mt===1?Tt:I,.13),at.length===2&&f(m("Fascia","trim",p,I,.13)),!vt&&(Ct||Pt))for(let g of[-W,W]){let S=[Q(Mt,0,g),Q(Et,0,g)];Pt&&S.push(Q(Et,Pt,g)),Ct&&S.push(Q(Mt,Ct,g)),xt("Roof end",S),f(m("Gable skirt","trim",Q(Mt,0,g),Q(Et,0,g),.074))}}if(vt)for(let mt of[-1,1]){let Mt=Q(-ot-ut,0,mt*(W+ut)),Ct=Q(ot+ut,0,mt*(W+ut));_t("Hip end",[Mt,Ct,Q(0,rt,mt*(W+ut-gt(0)))]),f(m("Fascia","trim",Mt,Ct,.13))}for(let[mt,Mt]of[at[0],at.at(-1)])Mt&&xt("Eave wall",[Q(mt,0,-W),Q(mt,0,W),Q(mt,Mt,W),Q(mt,Mt,-W)])}function q(U,J,pt,ft,ot,W,rt=.27,ut=!1,ct=!1){let at=o.children.length,Q=pt+ft*ot,vt=ft+rt,gt=pt-rt*ot,yt=J+rt;d("Gable","wall",[[U-ft,pt,J],[U+ft,pt,J],[U,Q,J]]);for(let _t of[-1,1]){let xt=U+_t*vt,mt=W===null?v/2-(Q-R)/i.pitch:W,Mt=W===null?v/2-(gt-R)/i.pitch:W;d("Cross roof","roof",[[U,Q,yt],[U,Q,mt],[xt,gt,Mt],[xt,gt,yt]]),m("Bargeboard","edge",[U,Q,yt],[xt,gt,yt],.145),m("Eave","wood",[xt,gt,Mt],[xt,gt,yt],.13),ut&&d("Cheek","wall",[[U+_t*ft,pt,J],[U+_t*ft,R+(v/2-J)*i.pitch,J],[U+_t*ft,pt,v/2-(pt-R)/i.pitch]])}if(W!==null&&d("Rear gable","wall",[[U-ft,pt,W],[U+ft,pt,W],[U,Q,W]]),ct){let _t=new qt;_t.rotation.y=vn;for(let xt of o.children.slice(at))_t.add(xt);o.add(_t)}}for(let U of i.sheds||[])ga(U.style,U.x,U.z,U.side,{root:o,box:u,face:d,opening:H});if(i.frontYard){let{shedX:U,shedZ:J}=i.frontYard,pt=Ue(t^5328074)()<.34?0:Math.sign(U);ga(i.yard.shed,U,J,pt,{root:o,box:u,face:d,opening:H}),o=new qt,o.position.z=-i.setback,n.add(o)}for(let U of i.blocks){let J=U.name==="Garage",pt=U.name==="Main";for(let ft of["front","back","left","right"])["Entry","Bay"].includes(U.name)&&ft==="back"||U.name==="Rear wing"&&ft==="front"||pt&&b&&ft===(_===1?"right":"left")||nt(U,ft);L(U.base?"Upper floor":"Floor",J?"floor":"inside",U.x,U.z,U.w,U.d,U.base||0),L("Ceiling","light",U.x,U.z,U.w,U.d,(U.base||0)+U.h-.015),i.roofForm?Y(U,pt?i.upper?"flat":i.roofForm:U.base?i.roofForm:J?"cross":U.name==="Rear wing"?"shed":i.roofForm==="flat"?"flat":"cross"):pt||q(U.x,U.z+U.d/2,R,U.w/2,U.pitch,J?U.z-U.d/2:null);for(let ft of[-1,1])u("Corner","trim",U.x+ft*(U.w/2-.053),(U.base||0)+U.h/2,U.z+U.d/2,.11,U.h,.12)}let F=R+i.pitch*v/2,j=v/2+.36,K=R-.36*i.pitch,st=i.hip||0;if(!i.roofForm)for(let U of[-1,1]){let J=y+U*x/2,pt=U*j;st?(d("Main roof","roof",[[J+U*.32,K,-j],[J+U*.32,K,j],[J+U*(.32-st),F,0]]),u("Fascia","wood",J+U*.32,K,0,.15,.16,j*2)):d("Main gable","wall",[[J,R,-v/2],[J,R,v/2],[J,F,0]]),d("Main roof","roof",[[y-x/2-.32+st,F,0],[y+x/2+.32-st,F,0],[y+x/2+.32,K,pt],[y-x/2-.32,K,pt]]),u("Fascia","wood",y,K,pt,x+.73,.16,.15);for(let ft of[-1,1])m("Rake","edge",[J+U*(.32-st),F,0],[J+U*.32,K,ft*j],.15)}i.roofForm||u("Ridge","edge",y,F,0,x+.72-2*st,.12,.14);function tt(U,J=!1){let pt=v*.34,ft=R+(v/2-pt)*i.pitch,ot=y+U;q(J?-ot:ot,pt,ft+1.18,1.18,.61,null,.17,!0,J),u("Dormer","wall",ot,ft+.59,J?-pt:pt,2.36,1.18,.08);let W=new qt;o.add(W),W.position.set(ot,ft,(J?-1:1)*(pt+.06)),J&&(W.rotation.y=vn),H({kind:"window",face:"dormer",w:1.56,h:.78,y:.19,u:0},W)}for(let U of i.dormers)tt(U);if(i.yard?.dormer&&tt(-Math.sign(i.entry)*x*.21,!0),i.chimney){let U=y+Math.sign(i.entry)*(x/2-.94),J=Math.min(2.65,v/2*i.pitch),pt={flat:0,shed:.67,hip:1.05,cross:1.05,saltbox:J*.69,gable:J},ft=i.roofForm?R+Math.max(.46,(pt[i.roofForm]||0)-.22):F+.18;if(!i.upper){let ot=ft+1.17;u("Stack","brick",U,(ot+R-.42)/2,-1,.68,ot-R+.42,.78),f(u("Corbel","brick",U,ot-.2,-1,.755,.13,.86)),u("Cap","stone",U,ot,-1,.82,.15,.91);for(let W of[-1,1]){let rt=U+W*.167;f(u("Flue","brick",rt,ot+.197,-1,.244,.26,.284)),f(u("Flue lip","stone",rt,ot+.32,-1,.28,.075,.32)),f(u("Flue throat","iron",rt,ot+.359,-1,.19,.007,.23))}}}if(i.porch){u("Porch roof","roof",D,2.72,P+.57,3.3,.16,1.28).rotation.x=.19,f(u("Porch header","wood",D,2.48,P+1,3.18,.17,.16));for(let U of[-1,1]){let J=D+U*1.37;u("Column","trim",J,1.29,P+1,.15,2.58,.15),f(u("Post shoe","stone",J,.245,P+1,.27,.48,.27));for(let pt of[.51,2.36])f(u("Post collar","trim",J,pt,P+1,.246,.084,.246));f(m("Porch brace","wood",[J,1.99,P+1],[J-U*.42,2.43,P+1],.092))}L("Landing","path",D,P+.6,3.2,1.2,.009)}if(i.roundWindow&&i.roofForm!=="flat"){let U=h("Round attic trim",new de(.34,.34,.105,16),"trim");U.rotation.x=vn/2,U.position.set(D,3.52,P+.055);let J=h("Round attic pane",new de(.255,.255,.045,16),"glass");J.rotation.x=vn/2,J.position.set(D,3.52,P+.108);for(let pt of[0,vn/2])u("Attic sash","trim",D,3.52,P+.14,.052,.52,.055).rotation.z=pt}else if(i.roofForm!=="flat"){let U=i.roofForm?3.35:3.53;u("Attic vent","trim",D,U,P+.04,.38,.38,.095).rotation.z=vn/4,f(u("Vent opening","iron",D,U,P+.09,.304,.304,.025)).rotation.z=vn/4;for(let J=-2;J<=2;J++)f(u("Vent blade","shutter",D,U+J*.066,P+.115,.39-Math.abs(J)*.12,.032,.067)).rotation.x=.38}if(i.sideDoor&&i.sheds){let U=Math.sign(i.entry),J=y+U*x/2,pt=i.sheds.find(ft=>ft.side===U&&ft.z<0);if(pt){let ft=(rt,ut,ct,at)=>{L("Service path","path",rt,ut,ct,at,.012).userData.projection="paths"};ft(J+U*.68,0,1.36,1.05);let ot=-v/2-2;ft(J+U*.94,(ot+.42-.525)/2,.84,-ot-.42-.525);let W=pt.x-U*1.8;ft((J+U*.94+W)/2,ot,Math.abs(W-J-U*.94)+.84,.84),ft(W,(ot+pt.z)/2-.42,.84,ot-pt.z)}}i.yard&&Ju(i,{root:o,box:u,face:d,opening:H,slab:L});for(let U of[-1,1]){u("Lantern","gold",D+U*.91,1.83,P+.14,.18,.32,.28),u("Lantern hood","edge",D+U*.91,2,P+.14,.25,.09,.32),f(u("Lantern foot","iron",D+U*.91,1.66,P+.14,.219,.059,.29));for(let J of[-.086,.086])f(u("Lantern frame","iron",D+U*.91+J,1.83,P+.277,.023,.32,.026))}if(b){let U=i.parkX,J=-v/2;d("Brick lining","brick",[[U-b/2,.01,J+.09],[U+b/2,.01,J+.09],[U+b/2,.85,J+.09],[U-b/2,.85,J+.09]]);let pt=U-_*(b/2-.035);d("Brick lining","brick",[[pt,.01,J],[pt,.01,i.parkZ],[pt,2.95,i.parkZ],[pt,2.95,J]]),u("Connecting door","wood",U-_*(b/2-.08),1.04,J+2,.11,2.08,1),u("Knob","gold",U-_*(b/2-.17),1,J+2.32,.1,.1,.09);for(let[ft,ot]of b>5?[[_*1.3,J+.8],[-_*1.34,i.parkZ-3.2]]:[[0,J+.8]]){u("Workbench","wood",U+ft,.86,ot,2,.12,.85);for(let W of[-1,1])for(let rt of[-1,1])u("Leg","edge",U+ft+W*.83,.4,ot+rt*.31,.1,.8,.1)}}for(let U of i.details){let J=u(U.name,U.material,...U.center,...U.size);U.rotation&&J.rotation.set(...U.rotation),J.userData.projection=U.layer||"house"}return ht(N);function ht(U,J){n.updateMatrixWorld();let pt=e?null:J??$u(n);Qu(n,t);let ft=[...r,...U.leaves];return{...Yu(n,ft),projected:pt,anchors:E,mats:s,doors:r,moving:ft,fence:U}}}var di=et,fi=new di(0,1,0),Xr=Math.PI*2,qr=i=>new di(Math.cos(i),0,Math.sin(i)),rf=new Map;function _c(i){let t=new i.constructor(i.length*2);return t.set(i),t}function sf(i,t){let e=rf.get(i)||{p:new Float32Array(32768),c:new Float32Array(32768),i:new Uint32Array(65536)};rf.set(i,e);let{p:n,c:r,i:s}=e,o=0,a=0,c=0;return{get highest(){return c},vertex(l,h,u=1){return o+3>n.length&&(e.p=n=_c(n),e.c=r=_c(r)),n[o]=l.x,n[o+1]=l.y,n[o+2]=l.z,c=Math.max(c,n[o+1]),r[o]=h.r*u,r[o+1]=h.g*u,r[o+2]=h.b*u,o+=3,o/3-1},face(l,h,u,f,d,m){a+6>s.length&&(e.i=s=_c(s)),s[a++]=l,s[a++]=h,s[a++]=u,f!==void 0&&(s[a++]=f,s[a++]=d,s[a++]=m)},finish(){if(!a)return;let l=new se;l.setAttribute("position",new Ae(n.slice(0,o),3)),l.setAttribute("color",new Ae(r.slice(0,o),3));let h=o/3>65535?Uint32Array:Uint16Array;l.setIndex(new Ae(new h(s.subarray(0,a)),1)),l.computeVertexNormals();let u=new ge({name:i,vertexColors:!0,side:je,roughness:.88}),f=new Ie(l,u);f.name=i,f.castShadow=f.receiveShadow=!0,t.add(f)}}}function of(i){let{family:t,seed:e,height:n,spread:r,density:s,size:o,season:a}=i,[,c,l,h,u,f,d]=fr[t],m=iu(t),x=m==="Pine",v=m==="Willow",y=m==="Poplar",_=m==="Birch",b=a==="Autumn"&&!x,M=new zt(b?m==="Maple"?9444121:10175521:f),w=new zt(b?m==="Maple"?16737061:16764473:d),A=new zt(_?14539207:x?6767158:7491642),R=new qt;R.name=t+" "+e;let E=sf("Bark",R),L=sf("Leaves",R),D=Ue(e),P=Ue(e^334498),G=()=>D()-.5,N=D()*Xr,H=qr(D()*Xr).multiplyScalar((.03+.11*D())*(x||y?.4:1)),nt=c*r*(.89+D()*.22);function B(yt,_t,xt=6,mt=null){let Mt=qr(N),Ct=Array.from({length:xt},(Et,Pt)=>.91+.11*Math.sin(Pt*13+N));yt.forEach((Et,Pt)=>{let O=mt&&Et.y<.0625?fi:yt[Math.min(Pt+1,yt.length-1)].clone().sub(yt[Math.max(Pt-1,0)]).normalize(),bt=O.clone().cross(Mt).normalize();Mt=bt.clone().cross(O);let St=_&&Pt>0&&_t[Pt]<.005?new zt(6443849):A,Tt=mt&&!Pt?E.vertex(Et,A):null,I;for(let p=0;p<xt;p++){let g=p*Xr/xt,S=_t[Pt]*(.6+.4*Ct[p]);if(mt){let V=Et.y/ot,k=0;for(let $ of mt){let Z=g-$.angle-$.turn*V/(1+V);k+=$.size*Math.exp((Math.cos(Z)-1)/$.variance-V/$.rise)}S+=ot*(.24*Math.exp(-V*2.8)+k)}let C=Et.clone().addScaledVector(Mt,Math.cos(g)*S).addScaledVector(bt,Math.sin(g)*S),T=E.vertex(C,St,Ct[p]*(.72+.36*Et.y));if(p||(I=T),Pt){let V=I+(p+1)%xt;E.face(T-xt,V-xt,T,T,V-xt,V)}p>=2&&(!Pt&&!mt&&E.face(I,T,T-1),Pt===yt.length-1&&E.face(I,T-1,T))}if(mt&&!Pt)for(let p=0;p<xt;p++)E.face(Tt,I+(p+1)%xt,I+p)})}let X=new di,Y=new di,q=new di,F=new zt,j=new di,K=new di,st=new di,tt=m==="Maple"?[[.34,.94],[.5,.55],[.66,1],[.63,.32]]:v||x?[[.42,1]]:[[.23,.84],[.54,1],[.77,.57]];function ht(yt,_t,xt,mt,Mt){X.set(Math.cos(_t),0,Math.sin(_t)).multiplyScalar(Math.cos(xt)).addScaledVector(fi,Math.sin(xt)),Y.set(Math.cos(_t+Math.PI/2),0,Math.sin(_t+Math.PI/2)).applyAxisAngle(X,(P()-.5)*1.45),q.crossVectors(Y,X),F.copy(M).lerp(w,Math.min(1,Math.max(0,Mt+P()*.44-.25))),j.copy(yt).addScaledVector(X,mt).addScaledVector(fi,-.15*mt);let Ct=L.vertex(yt,F,.52);K.copy(yt).lerp(j,.44).addScaledVector(fi,.14*mt);let Et=L.vertex(K,F,1.17),Pt=L.vertex(j,F);for(let O of[-1,1]){let bt=Ct;for(let[St,Tt]of tt){st.copy(yt).lerp(j,St).addScaledVector(Y,O*mt*u*Tt*.5).addScaledVector(fi,.09*mt).addScaledVector(q,-.06*mt);let I=L.vertex(st,F,O===1?.84:.68);O===1?L.face(bt,I,Et):L.face(bt,Et,I),bt=I}O===1?L.face(bt,Pt,Et):L.face(bt,Et,Pt)}}let U=h*o;function J(yt,_t,xt){if(!s)return;let mt=Math.ceil(17*s*(_t/h)**2),Mt=P()*Xr;for(let Ct=0;Ct<mt;Ct++){let Et=Mt+Ct*2.39996+P()*.33,Pt=2*(Ct+P())/mt-1,O=_t*(.56+.49*Math.sqrt(P())),bt=yt.clone().addScaledVector(qr(Et),O*Math.sqrt(1-Pt*Pt)).addScaledVector(fi,Pt*O*xt);ht(bt,Et+P()-.5,Pt*1.15-.34+P()*.63,U*(.74+.58*P()),.41+.35*Pt+.18*(yt.y-.6))}}let pt=[],ft=[],ot=(x||y||_?.014:.027)*(.87+.26*D()),W=16;for(let yt=0;yt<=W;yt++){let _t=yt/W;pt.push(new di(0,_t,0).addScaledVector(H,_t).addScaledVector(qr(N+_t*7),Math.sin(_t*4)*.019)),ft.push(ot*(1-.94*_t)**.79)}let rt=Array.from({length:12},()=>D()),ut=3+Math.floor(rt[0]*3),ct=Array.from({length:ut},(yt,_t)=>({angle:Xr*(_t+.65*rt[1+_t])/ut,size:(.38+.83*rt[6+_t])*(_||y?.68:1),variance:.042+.069*rt[11-_t],rise:.38+.65*rt[5-_t],turn:.65*(rt[7+_t]-.5)})),at=[0,.025,.075,.16,.3,.52,.78];B([...at.map(yt=>pt[1].clone().multiplyScalar(yt)),...pt.slice(1)],[...at.map(yt=>Al.lerp(ot,ft[1],yt)),...ft.slice(1)],40,ct);let Q=x?47:y?24:_?16:v?12:11,vt=2.4+G()*.27;for(let yt=0;yt<Q;yt++){let _t=(yt+D()*.52)/Q,xt=N+yt*vt+G()*.56,mt=Math.floor(W*(l+_t*(.94-l))),Mt=pt[mt],Ct=qr(xt),Et=qr(xt+Xr/4),Pt=nt*(x?1-.93*_t:y?.79-.34*_t:Math.sqrt(1-_t*_t)*(.92+.1*Math.sin(_t*5)))*(.74+.32*D()),O=(x?.035:y?.24:v?.31:.18)+G()*(x?.06:.15),bt=Mt.clone().addScaledVector(Ct,Pt).setY(Math.min(1,Mt.y+O)),St=Mt.clone().lerp(bt,.42).addScaledVector(Et,Pt*G()*.48);St.y+=x?-.024:v?.06:G()*.097;let Tt=St.clone().lerp(bt,.53).addScaledVector(Ct,.045*Pt),I=ft[mt]*(x?.34:.71);B([Mt,St,Tt,bt],[I,I*.73,I*.47,.001],8);let p=x?9:v?7:y?4:6;for(let g=0;g<p;g++){let S=(g+1)/p,C=g%2?1:-1,T=S<.5?Mt.clone().lerp(St,S*2):St.clone().lerp(Tt,(S-.5)*2),V=T.clone().lerp(bt,.24+.19*D()).addScaledVector(Et,C*Pt*(.12+.23*D())*(1-.62*S));if(V.y+=x?.01+D()*.024:(.025+D()*.095)*(1-.47*_t),g===p-1?V.copy(bt):B([T,T.clone().lerp(V,.5).addScaledVector(fi,.014),V],[I*.43,I*.26,9e-4],5),v){let k=Math.min(V.y-1.28*U,(.19+.37*D())*(1-.38*_t));J(V,.065,.7);let $=V.clone().addScaledVector(Ct,.045).addScaledVector(fi,-k*.26),Z=$.clone().addScaledVector(fi,-k*.74);B([V,$,Z],[.002,.0013,4e-4],4);for(let lt=0;lt<100*s;lt++){let z=P(),it=z<.26?V.clone().lerp($,z/.26):$.clone().lerp(Z,(z-.26)/.74);ht(it,lt*2.4,-.46-P()*.87,U*(.69+P()*.55),.68-.35*z)}}else if(x)for(let k=0;k<34*s;k++){let $=T.clone().lerp(V,P());ht($,xt+(P()-.5)*3.8,P()*1.22-.37,U*(.55+.6*P())*(1-.48*_t),.18+.52*P())}else J(V,(y?.064:_?.078:.121)*(.74+.52*D())*(1-.25*_t),y?1.5:.81)}}if(x)for(let yt=0;yt<260*s;yt++){let _t=P()*2.5,xt=Math.floor(_t),mt=yt*2.4,Mt=pt[W-xt].clone().lerp(pt[W-xt-1],_t-xt);ht(Mt,mt,1.18-.36*_t+P()*.22,U*(.6+.48*_t),.32+.26*P())}else J(pt[W],y?.063:.09,1);E.finish(),L.finish();let gt=n/Math.max(E.highest,L.highest);for(let yt of R.children){let _t=yt.geometry.attributes.position;for(let xt=0;xt<_t.count;xt++)_t.getY(xt)<0&&_t.setY(xt,0);yt.geometry.scale(gt,gt,gt),yt.geometry.computeBoundingBox()}return R.userData={...i},R}function E1(i){let t=Wo({plan:({random:e,pick:n})=>({title:"Townhouse",townhouse:!0,w:7.8+e()*1.2,d:7.5+e(),entry:n([-1.4,1.4]),entryDepth:1.2,pitch:.42,upper:"full",roofForm:n(["gable","flat","hip"]),parking:"none",parkingSide:1,garage:0,sideDoor:!1,dormers:[],fenceStyle:"none",doorStyle:"craftsman",windowStyle:"sash"})},i.seed,i.slot);return t.plot=[t.w+1.8,t.d+6.5],{...i,id:"townhouse-"+i.seed,plan:t}}async function af(i,t=[],e=()=>{}){let n=zo().items.map(r=>r.asset);for(let r of houseTypes.values()){await e(r.name);let s=Tu(),o=[],a=new Set,c=r.slug==="suburban"?3:r.slug==="apartments"?2:1,l=r.slug==="petrol-pumps";for(let u=0;u<(l?25:c)&&!(l&&a.size===3);u++){Au(s,r,i+Math.imul(u+r.number,2654435769)>>>0);let f=lc(s,r).houses.slice();r.slug==="suburban"&&f.push(...f.slice(0,4).map(E1));for(let d of f){let m=d.plan.station;if(m){if(m.flow.through||a.has(m.pumps.length))continue;a.add(m.pumps.length)}let x=nf(d.plan,d.seed);o.push({record:d,planView:ju(d,x)}),x.root.traverse(v=>{v.isMesh&&v.geometry.dispose()});for(let v of Object.values(x.mats))v.dispose()}}let h={name:r.name,slug:r.slug,items:o};n.push(...la({generatorVersion:"gable/1.1.0",groups:[h]})[0].items.map(u=>u.asset))}await e("Trees");for(let[r,[s,[o]]]of Object.entries(fr).entries()){let a=of({family:s,height:Math.min(10,o),spread:.92,density:.29,size:1.3,season:"Summer",seed:i+Math.imul(r+1,2246822507)>>>0});n.push(ru(a));for(let c of a.children)c.geometry.dispose(),c.material.dispose()}return n.concat(t)}var bc=(i,t,e)=>Math.max(t,Math.min(e,i)),ya=class{center=[0,0];scale=4;yaw=0;tilt=0;resize(t,e){this.width=t,this.height=e,this.focal=Math.max(t,e)*1.32}project(t){let[e,n]=fe(ee(t,this.center),this.yaw),r=ks(this.tilt),s=this.scale/Math.max(.025,1-n*this.scale*Math.sin(r)/this.focal);return[this.width/2+e*s,this.height/2+n*Math.cos(r)*s]}ground([t,e]){let n=t-this.width/2,r=e-this.height/2,s=ks(this.tilt),o=Math.cos(s)+r*Math.sin(s)/this.focal;return $t(this.center,fe([n*Math.cos(s)/(this.scale*o),r/(this.scale*o)],-this.yaw))}pin(t,e){this.center=$t(this.center,ee(t,this.ground(e)))}zoom(t,e){let n=this.ground(t);this.scale=bc(this.scale*e,.09,140),this.pin(n,t)}orbit(t,e){this.yaw=(t%360+360)%360,this.tilt=bc(e,0,60)}fit(t,e=0){if(this.orbit(0,0),!t.length){this.scale=4,this.center=[0,0];return}let n=t.map(l=>l[0]),r=t.map(l=>l[1]),s=Math.min(...n),o=Math.max(...n),a=Math.min(...r),c=Math.max(...r);this.scale=bc(Math.min((this.width-e-105)/(o-s||1),(this.height-210)/(c-a||1)),.09,140),this.center=[(s+o)/2-e/2/this.scale,(a+c)/2]}ruler(t,e=110){let n=Ht(this.ground(t),this.ground([t[0]+e,t[1]])),r=rn(n),s=10**Math.floor(Math.log10(r)),o=le(s*([5,2,1].find(a=>s*a<=r)||1));return{meters:o,pixels:o*e/n}}grid(t){let{width:e,height:n}=this,r=[[0,0],[e,0],[e,n],[0,n]].map(a=>this.ground(a)),s=this.ruler([e/2,n/2],43).meters,o=[0,1].map(a=>[Math.floor(Math.min(...r.map(c=>c[a]))/s),Math.ceil(Math.max(...r.map(c=>c[a]))/s)]);for(let a of[!1,!0]){t.beginPath();for(let c=0;c<2;c++)for(let l=o[c][0];l<=o[c][1];l++){if(l%5===0!==a)continue;let h=o[1-c].map(u=>this.project(c?[u*s,l*s]:[l*s,u*s]));t.moveTo(...h[0]),t.lineTo(...h[1])}t.lineWidth=a?1.05:.75,t.strokeStyle=a?"#c8eaff42":"#c8eaff22",t.stroke()}}};var T1={city:"M2 21V8h6v13M8 21V3h8v18M16 21V11h6v10M1 21h22M11 7h2M11 11h2M11 15h2M5 12v1M19 15v1",pointer:"M5 3l15 9-7 1-3 7z",land:"M3 16l5-10 7 2 5 10-9 2z M6 6h4v3H6z M14 6h3v3h-3z",road:"M8 3L3 21m13-18 5 18M12 3v4m0 3v4m0 3v4",house:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",undo:"M9 5L3 11l6 6M3 11h12a6 6 0 016 6v2",redo:"M15 5l6 6-6 6m6-6H9a6 6 0 00-6 6v2",load:"M3 18V5h7l2 3h9v3M3 19l3-8h16l-3 8z",save:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",plus:"M4 12h16M12 4v16",minus:"M4 12h16",fit:"M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5",compass:"M12 2l7 19-7-5-7 5zM8 14h8",pen:"M4 20l1-5L17 3l4 4L9 19zM14 6l4 4",polygon:"M4 5h4v4H4zM16 4h4v4h-4zM10 16h4v4h-4zM8 7l8-1m2 2-5 8m-2 0L6 9",duplicate:"M9 9h12v12H9zM5 15H3V3h12v2",delete:"M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",angle:"M21 19H3L17 4M13 19a10 10 0 00-3-7",close:"M5 5l14 14M5 19L19 5",next:"M9 5l7 7-7 7",help:"M9 8a3.2 3.2 0 116 2c-1 2-3 1-3 5m0 3v.5M22 12a10 10 0 11-20 0 10 10 0 0120 0"},It=i=>document.getElementById(i),A1=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+T1[i]+'"/></svg>';function we(i,t,e,n=e){return'<button type="button" id="'+i+'" aria-label="'+n+'" title="'+n+'">'+A1(t)+(e?"<span>"+e+"</span>":"")+"</button>"}function cf(){It("controls").innerHTML=`
 <div class="brand"><svg viewBox="0 0 32 32"><path d="M2 8l9-4 10 4 9-4v20l-9 4-10-4-9 4zM11 4v20M21 8v20"/></svg>Map Maker</div>
 <nav class="island" id="tools">
 ${we("city","city","City","Generate a district")}
 ${we("select","pointer","Select","Select & edit (V)")}
 ${we("land","land","Land","Draw land (L)")}
 ${we("roads","road","Roads","Road pencil (P)")}
 ${we("place","house","Houses","Open catalogue (H)")}
 </nav>
 <div id="actions" class="island">
 ${we("undo","undo","","Undo (Ctrl+Z)")}${we("redo","redo","","Redo (Ctrl+Y)")}
 <i></i>${we("load","load","","Open map (Ctrl+O)")}${we("save","save","Save","Save map (Ctrl+S)")}
 <input type="file" id="file" accept=".json" hidden></div>
 <aside class="island" id="pane" hidden>
 <section id="landOptions"><h2>Landmass</h2>
 <div class="toggle">${we("polygon","polygon","Polygon")}${we("freehand","pen","Freehand")}</div>
 <p id="landHint"></p></section>
 <section id="roadOptions" hidden><h2>Road pencil</h2>
 <div class="toggle" id="roadMode">${we("roadPoints","road","Points")}${we("roadFreehand","pen","Freehand")}</div>
 <div id="roadList"></div>
 <label class="row">Width <span><input type="number" id="width" step=".5" min=".5" max="200"> m</span></label></section>
 <section id="catalogue" hidden><div class="row"><h2>Catalogue</h2><a href="../gable/index.html" target="_blank" rel="noopener">Gable \u2197</a></div>
  <div class="row"><a href="../grove/index.html" target="_blank" rel="noopener">Grove \u2197</a>
  <a href="../asset-maker/index.html" target="_blank" rel="noopener">Asset Maker \u2197</a>
 <button id="importTree">Import tree JSON</button><input hidden type="file" multiple accept=".json" id="treeFiles"></div>
 <select id="group" aria-label="Asset type"></select>
 <label class="check" title="Include yards, parking and ramps when checking clearance and aligning plot edges"><input type="checkbox" id="lots">Reserve whole plots</label>
 <div id="cards"><p>Connecting to Gable\u2026</p></div></section>
 </aside>
 <div id="stats"></div>
 <div id="camera">
 <div class="island column">${we("north","compass","","Reset north and tilt")}${we("fit","fit","","Fit map (F)")}</div>
 <div class="island column">${we("plus","plus","","Zoom in")}${we("minus","minus","","Zoom out")}</div>
 <button id="tilt" class="island" title="Cycle tilt or right-drag on the map">0\xB0</button>
 ${we("help","help","","Controls (?)")}</div>
 <div id="scale"><span></span><div></div></div>
 <div id="reference"><canvas width="320" height="232"></canvas><span>House scale</span></div>
 <div id="toast" role="status" hidden></div>
 <div id="hint"></div>
 <div id="drawing" class="island" hidden><span id="measure"></span><button id="cancel">Cancel</button><button class="primary" id="finish">Finish</button></div>
 <div id="editing" class="island" hidden><span id="selectedName"></span>
 ${we("rotate","angle","","Rotate (R)")}${we("duplicate","duplicate","","Duplicate (Ctrl+D)")}${we("delete","delete","","Delete (Del)")}</div>
 <form id="degrees" class="island" hidden><label>Angle <input id="angle" type="number" step="any" required>\xB0</label><button class="primary">Apply</button></form>
 <dialog id="district">
 <form id="cityForm">
 <div class="row"><h2>Generate a district</h2>${we("closeCity","close","","Close")}</div>
 <label>District size<select id="citySize">
 <option value="3">9 blocks</option><option value="4" selected>16 blocks</option><option value="5">25 blocks</option>
 </select></label>
 <label>Neighborhood<select id="cityDensity">
 <option value="-0.18">Mostly suburban</option><option value="0" selected>Mixed</option><option value="0.2">Urban center</option>
 </select></label>
 <label>Metro<select id="cityRail">
 <option value="ground">Street level (loop on 16+ blocks)</option>
 <option value="bridge">4 m curved line and boulevard bridge</option>
 <option value="high">Station and 7.2 m viaduct (25 blocks)</option>
 <option value="none">No metro</option>
 </select></label>
 <label>Seed<span><input id="citySeed" type="number" required min="0" max="4294967295" step="1">
 <button type="button" id="rollCity">Shuffle</button></span></label>
 <label class="check"><input type="checkbox" id="citySaved">Include my catalogue designs</label>
 <p id="cityNote" role="status">Undo restores your current map.</p>
 <button class="primary" id="createCity">Generate</button>
 </form>
 </dialog>
 <dialog id="guide"><div class="row"><h2>Controls</h2>${we("dismiss","close","","Close")}</div>
 <dl>
 <dt>Pan</dt><dd>Space + drag or middle drag</dd><dt>Zoom</dt><dd>Scroll at the cursor</dd>
 <dt>Tilt & turn</dt><dd>Right-drag \xB7 compass to reset</dd>
 <dt>Tools</dt><dd>V select \xB7 L land \xB7 P road \xB7 H houses</dd>
 <dt>Draw</dt><dd>Click points \xB7 double-click or Enter to finish</dd>
 <dt>Edit</dt><dd>Drag a point or shape. Double-click a segment to insert a point. Alt-click a point to remove it.</dd>
 <dt>Rotate</dt><dd>Drag the round handle or press R for degrees</dd>
 <dt>Snap</dt><dd>Hold Alt to move freely</dd>
 <dt>Duplicate</dt><dd>Ctrl+D, then click to place</dd>
 <dt>Delete</dt><dd>Del or Backspace</dd>
 <dt>Undo / redo</dt><dd>Ctrl+Z / Ctrl+Y</dd>
 <dt>Fit / cancel</dt><dd>F / Esc</dd></dl></dialog>`}var lf;function ln(i){let t=It("toast");clearTimeout(lf),t.textContent=i,t.hidden=!1,lf=setTimeout(()=>t.hidden=!0,3200)}function cn(i,t,e){let n=document.createElement(t);return n.textContent=e,i.append(n),n}function hf(i,t,e){let n=i.getContext("2d"),r=i.width/2,s=i.height/2;n.setTransform(2,0,0,2,0,0),n.clearRect(0,0,r,s);let o=([a,c])=>[r/2+a*e,s/2+c*e];t?Vi(t).draw(n,t,o,{card:!0}):Ot(n,[[[[-6,-5],[6,-5],[6,5],[-6,5]]]],o,"#add9ef77","#fff")}function uf(i,t=!1,e=[]){let n=It("generator"),r=It("group"),s=It("cards"),o=It("reference"),a=o.querySelector("canvas"),c=[],l,h,u=!1;function f(){s.replaceChildren();let M=c.find(D=>D.category+"/"+D.slug===r.value),w=It("catalogue").querySelector("a"),A=M?.category==="unit";w.href=A?"../asset-workbench/index.html":"../gable/index.html"+(M?.category==="house"?"#"+M.slug:""),w.textContent=A?"Workbench \u2197":"Gable \u2197";let R=M?.items.map(D=>D.asset)||[],E=D=>D.silhouette.width*D.silhouette.depth;R.sort((D,P)=>E(D)-E(P)),l=R[Math.floor((R.length-1)/2)];let L=h;if(h=null,L&&d(L),!M?.items.length){cn(s,"p",M?.category==="unit"?"Save a unit in Workbench to place it here.":M?.category==="tree"?"Save a tree in Grove or import tree JSON.":"Generate designs for this type in Gable.");return}for(let D of M.items){let{image:P,asset:G,label:N,title:H,bookmarked:nt}=D,B=cn(s,"button",""),X=G.silhouette.rail,Y=X?.train?"Snap to a straight or station":X?"Match ends by colour":"";B.title=H+(Y?" \xB7 "+Y:G.category==="tree"?" \xB7 Place the trunk dot \xB7 Canopies may overlap":G.category==="prop"?" \xB7 Place the base dot on land or a divider":" \xB7 Drag onto land"),B.dataset.asset=G.assetId;let q=document.createElement("canvas");q.width=244,q.height=204,B.append(q),hf(q,G,Math.min(108/G.silhouette.width,92/G.silhouette.depth));let F=document.createElement("img");P?(F.alt=H,F.src=P,F.draggable=!1,B.append(F)):cn(B,"small",rn(["unit","prop"].includes(G.category)?G.silhouette.height:G.record.height).toFixed(1)+" m tall"+(G.record.season?" \xB7 "+G.record.season:""));let j=cn(B,"span",(nt?"\u2605 ":"")+N),K=G.record?.plan?.apartments;if(K){let{floors:st,units:tt,bays:ht}=K,U=G.silhouette.parking,J=ht.length?ht.length+" "+(U==="back"?"rear":U)+" spaces":"No parking";cn(j,"small",st+" floors / "+st*tt.length+" flats / "+J).className="apartment-info"}else cn(j,"small",Y?" \xB7 "+Y:G.category==="tree"?" \xB7 Dot marks trunk":G.assetId==="street-l"?" \xB7 Pole at left dot":G.category==="prop"?" \xB7 Dot marks base":" \xB7 "+H);B.onpointerdown=st=>{st.button===0&&(st.preventDefault(),i(G,st))}}}function d(M){if(M===h)return;h=M;let{width:w,depth:A}=l?.silhouette||{width:12,depth:10};o.hidden=w*M>152||A*M>108,o.hidden||(hf(a,l,M),o.querySelector("span").textContent=l?(l.assetId?.startsWith("hydrant-")?"Hydrant":l.category==="unit"?"Unit":l.category==="prop"?sn.get(l.record.type).name:l.category==="tree"?l.record.family:l.record?.plan?.apartments?"Apartments":"House")+" \xB7 "+rn(w).toFixed(1)+" \xD7 "+rn(A).toFixed(1)+" m":"13.3 \xD7 11.1 m")}function m(M,w){let A=r.value;c=[...c.filter(R=>R.category!==M),...w.map(R=>({...R,category:M}))],c.sort((R,E)=>R.category.localeCompare(E.category)),!t&&zi.size>1&&(It("place").querySelector("span").textContent="Assets"),r.replaceChildren();for(let R of c){let E=zi.size>1?zi.get(R.category).name+" / ":"";r.add(new Option(E+R.name+" ("+R.items.length+")",R.category+"/"+R.slug))}[...r.options].some(R=>R.value===A)&&!(M==="house"&&A==="tree/saved"&&!c.find(R=>R.category==="tree")?.items.length)&&(r.value=A),f()}r.onchange=f;let x=document.createElement("iframe");x.hidden=!0;let v=new Map(e.map(M=>[M.assetId,M])),y=[];function _(){let M=new Map(y.map(w=>[w.assetId,w]));for(let[w,A]of v)M.set(w,A);m("tree",[{slug:"saved",name:"Saved",items:Array.from(M.values(),w=>({asset:w,label:w.assetId,title:rn(w.silhouette.width).toFixed(1)+" m span"}))}])}window.addEventListener("message",M=>{M.source!==x.contentWindow||M.data?.channel!=="grove/1"||(y=M.data.items.map(w=>w.asset).filter(Vs),_())}),x.src="../grove/index.html#map-catalogue",document.body.append(x),window.addEventListener("focus",()=>x.contentWindow.postMessage("refresh","*")),It("importTree").onclick=()=>It("treeFiles").click(),It("treeFiles").onchange=async M=>{try{let w=await Promise.all([...M.target.files].map(async A=>JSON.parse(await A.text())));if(!w.every(Vs))throw Error();for(let A of w)v.set(A.assetId,A);_(),r.value="tree/saved",f()}catch{alert("Choose tree JSON exported by Grove.")}M.target.value=""};function b(){if(c.length)return;s.replaceChildren(),cn(s,"p","Gable is unavailable. Keep both app folders side by side and enable WebGL in this browser.");let M=cn(s,"button","Reconnect");M.onclick=()=>{n.src=n.dataset.src}}window.addEventListener("message",M=>{if(!(M.source!==n.contentWindow||M.data?.channel!=="gable.catalogue/1")){if(u=!0,M.data.error){b();return}m("house",la(M.data))}});for(let M of zi.values())M.subscribe?.(w=>m(M.id,w));if(n.src=n.dataset.src,!t){let M=document.createElement("iframe");M.hidden=!0,M.src="../asset-workbench/index.html#map-catalogue",window.addEventListener("message",w=>{if(w.source!==M.contentWindow||w.data?.channel!=="workbench/1")return;let A=w.data.items.map(R=>({asset:R,label:R.record.name,title:R.record.doc.objects.length+" parts"}));m("unit",[{slug:"saved",name:"Saved",items:A}])}),document.body.append(M),window.addEventListener("focus",()=>M.contentWindow.postMessage("refresh","*"))}return setTimeout(()=>{u||b()},12e3),{reference:d,assets:()=>c.flatMap(M=>M.items.map(w=>w.asset))}}function ff(i){let{cam:t,ctx:e,geo:n,doc:r,selected:s,items:o,invalid:a,draft:c,snap:l,cursor:h,hover:u}=i,f=y=>t.project(y);e.clearRect(0,0,t.width,t.height),e.lineJoin="round",e.lineCap="round",t.grid(e),sa(e,f,n,s?.id,t.scale);let d=o.find(y=>y.o.instanceId===s?.id);for(let y of o){let{asset:_,o:b}=y,M=A=>f($t(b.position,fe(A,b.rotation))),w=a.has(b.instanceId);Vi(_).draw(e,_,M,{invalid:w,selected:y===d}),y===d&&Ot(e,y.shape,f,null,w?"#ff5c68":"#60ffe2",2)}for(let y of o)y.o.category==="tree"&&Bi(e,f(y.o.position),y===d?4.5:Math.min(4.5,Math.max(1.5,t.scale)),a.has(y.o.instanceId)?"#ff656a":"#493b27",y===d?"#60ffe2":t.scale<3?"#87bc80":"#ffdd88");for(let{asset:y,o:_}of o)if(y.record.plan?.shop){let[b,M]=f(_.position),w=Math.min(10,Math.max(6,t.scale*2.5));e.beginPath(),e.moveTo(b,M-w),e.lineTo(b+w,M),e.lineTo(b,M+w),e.lineTo(b-w,M),e.closePath(),e.fillStyle="#b52667",e.fill(),e.strokeStyle="#fff5f9",e.lineWidth=1.6,e.stroke()}if(d&&!c){let[y,_]=ha(d,t);e.beginPath(),e.moveTo(...y),e.lineTo(..._),e.strokeStyle="white",e.lineWidth=1.6,e.stroke(),Bi(e,_,7,"#1477b2","white"),Bi(e,_,2.6,"white")}l&&(e.beginPath(),Vr(e,l.line,f),e.strokeStyle="#41ffe0",e.lineWidth=4,e.stroke());let m=s&&s.key!=="objects"?r[s.key].find(y=>y.id===s.id):null;if(m||c){let y=c?c.tool.closed:s.key==="land",_=c?c.points:m.points,b=c&&!c.free&&h?[..._,h]:_,M=i.error||a.size,w=M?"#ff8382":"#fff";if(e.beginPath(),Vr(e,b,f,y),c&&y&&(e.fillStyle=M?"#ff655333":"#7ce4fa30",e.fill()),e.setLineDash([5,5]),e.lineWidth=1.7,e.strokeStyle=w,e.stroke(),e.setLineDash([]),!c?.free)for(let[A,R]of _.entries()){let E=u===A?6:c&&A===0?5:4.2;Bi(e,f(R),E,A===0&&c?"#50ffe0":"#1764a1",w)}c&&h&&!c.free&&Bi(e,f(h),4,w)}let{pixels:x,meters:v}=t.ruler([25,t.height-25]);It("scale").style.width=x+"px",It("scale").firstElementChild.textContent=Number(rn(v).toPrecision(5))+" m",It("north").firstElementChild.style.transform="rotate("+-t.yaw+"deg)",It("tilt").textContent=Math.round(t.tilt)+"\xB0",It("stats").textContent=n.land.length?n.plots.length+(n.plots.length===1?" plot":" plots")+"  \xB7  "+r.objects.length+" placed":"",i.catalogue.reference(t.scale)}cf();var He=It("blueprint"),pf=He.getContext("2d"),Ge=new ya,Jr={land:cu,roads:ki},Ws=Gr.map(i=>({...i})),Ce="land",Kr=Ws[1]||Ws[0],Yr=!1,Hs=!1,me=fa(),Pe=Bn(me),kn=[],jt=null,Nt=null,Vt=null,un=null,hn=null,ne=null,Ys=!1,Wi=!1,Xs=-1,Mc=0,qs=!1,$r=[],xa=[],Gi=[],mf=uf(P1),Zr=i=>i.instanceId||i.id,_n=()=>jt&&me[jt.key].find(i=>Zr(i)===jt.id),Zs=i=>[i.clientX,i.clientY],tn=i=>Ge.project(i),Zn=()=>ne&&Ge.ground(ne),Ec=()=>jt?.key==="roads"&&_n(),C1=i=>i.target.closest?.("input:not([type=checkbox]),select,textarea"),Tc=()=>ne&&document.elementFromPoint(...ne)===He;function Cn(){Mc||(Mc=requestAnimationFrame(()=>{Mc=0,ff({cam:Ge,ctx:pf,selected:jt,draft:Nt,catalogue:mf,cursor:Zn(),hover:Xs,doc:me,geo:Pe,items:kn,invalid:new Set,...un})}))}function gf(){Ge.resize(innerWidth,innerHeight);let i=Math.min(2,devicePixelRatio);He.style.width=innerWidth+"px",He.style.height=innerHeight+"px",He.width=Math.round(innerWidth*i),He.height=Math.round(innerHeight*i),pf.setTransform(i,0,0,i,0,0),Cn()}function yf(i,t){let e=t||(i.land===me.land&&i.roads===me.roads&&!i.objects.some(o=>o.category==="unit")&&!me.objects.some(o=>o.category==="unit")?ra(Pe,i):Bn(i)),n=i.objects.map(o=>An(i,o)),r=new Set,s="";for(let o of n){let a=Wn(o,e.plots,n,e.medians,e);a&&(r.add(o.o.instanceId),s=a)}return{doc:i,geo:e,items:n,invalid:r,error:s}}function va(i){try{return yf(i)}catch{return{doc:i,geo:Pe,items:kn,invalid:new Set,error:"Move the points farther apart"}}}function xf(i,t=null,e){me=i,Pe=e||Bn(me),kn=me.objects.map(n=>An(me,n)),jt=t,un=Vt=Nt=null,Xs=-1,Gi.length=0,It("degrees").hidden=!0,Oe()}function Yn(i,t=null,e=null){let n=e||va(i);return n.error?(ln(n.error),!1):($r.push({doc:me,selected:_n()?jt:null}),$r.length>100&&$r.shift(),xa.length=0,xf(i,t,n.geo),!0)}function Oe(){let i=_n(),t=Ec();It("undo").disabled=!$r.length&&!Nt,It("redo").disabled=Nt?!Gi.length:!xa.length;for(let n of["land","roads","select","place"])It(n).classList.toggle("active",Ce===n);It("pane").hidden=!!Vt||!(Ce==="land"||Ce==="roads"||Ce==="place"||t),It("landOptions").hidden=Ce!=="land",It("roadOptions").hidden=Ce!=="roads"&&!t,It("catalogue").hidden=Ce!=="place",It("lots").checked=me.wholePlots,It("polygon").classList.toggle("active",!Yr),It("freehand").classList.toggle("active",Yr),It("roadMode").hidden=Ce!=="roads",It("roadPoints").classList.toggle("active",!Hs),It("roadFreehand").classList.toggle("active",Hs),It("landHint").textContent=Yr?"Drag a coastline and release to close it.":"Click around the coastline. Return to the first point to close it.",It("drawing").hidden=!Nt||Nt.free,It("finish").disabled=!Nt||Nt.points.length<Nt.tool.minimum,It("editing").hidden=!i||!!Vt||!!Nt,It("rotate").hidden=jt?.key!=="objects",It("selectedName").textContent=i?i.assetId||(t?"Road":"Landmass"):"",It("hint").hidden=!!Nt||!!i&&!Vt,It("hint").textContent=Vt?Vt.kind==="copy"?"Click to place copy \xB7 Esc to cancel":Vt.key==="objects"?"Alt to ignore snapping \xB7 Esc to cancel":"Move to adjust \xB7 Esc to cancel":Ce==="land"?(Yr?"Drag to trace land":"Click to start drawing land")+" \xB7 Scroll to zoom":Ce==="roads"?Hs?"Drag to draw a road \xB7 Release to finish":"Click to draw a road \xB7 Enter to finish":Ce==="place"?"Drag onto land or place lamp poles on dividers \xB7 R to rotate":"Select to edit \xB7 Space + drag to pan \xB7 Right-drag to tilt";let e=t?Ws.find(n=>n.id===t.type):Kr;for(let n of It("roadList").children)n.classList.toggle("active",n.dataset.id===e.id);It("width").value=+rn(t?t.width:e.width).toFixed(2),He.style.cursor=hn||Ys?"grab":Vt?"grabbing":Jr[Ce]?"crosshair":"default",Cn()}function We(){_n()||(jt=null),Nt=un=Vt=null,Gi.length=0,It("degrees").hidden=!0,Oe()}function _a(i){if(i==="roads"&&!Pe.land.length){ln("Draw a landmass first");return}We(),jt=null,Ce=i,Oe()}function Sc(i){if(Vt){We();return}if(Nt){i&&Gi.length?Nt.points.push(Gi.pop()):i||Gi.push(Nt.points.pop()),Nt.points.length?(Oe(),pr()):We();return}let t=i?xa:$r,e=i?$r:xa;if(!t.length)return;e.push({doc:me,selected:jt});let n=t.pop();Ce="select",xf(n.doc,n.selected)}function Hi(i,t){let e=me[i],r=e.some(s=>Zr(s)===Zr(t))?e.map(s=>Zr(s)===Zr(t)?t:s):[...e,t];return{...me,[i]:r}}function vf(i,t){let e=Ec();e?Yn(Hi("roads",{...e,type:i,width:t}),jt):(Kr=Ws.find(n=>n.id===i),Kr.width=t,pr()),Oe()}function R1(i){let t=i.reduce((e,n,r)=>r?e+Ht(n,i[r-1]):0,0);It("measure").textContent=Nt.tool.closed&&i.length>=3?Math.round(_h(Math.abs(hr(i)))).toLocaleString()+" m\xB2":rn(t).toFixed(1)+" m"}function _f(){return Nt.free?lu(Nt.points,tn,Nt.tool===ki?3:2):Nt.points.slice()}function pr(){if(un=null,!Nt)return Cn();let i=Nt.tool,t=_f(),e=Zn();!Nt.free&&e&&Tc()&&Ht(tn(t.at(-1)),ne)>2&&!(i.closed&&Ht(tn(t[0]),ne)<10)&&t.push(e),R1(t),t.length>=i.minimum&&(i.valid(t)?un=va(Hi(i.key,i.create(Nt.id,t,Kr))):un={error:"Outline crosses itself"}),Cn()}function ba(){if(!Nt)return;let{tool:i,id:t}=Nt,e=_f();if(i.closed&&e.length>3&&Ht(tn(e[0]),tn(e.at(-1)))<6&&(e=e.slice(0,-1)),!i.valid(e)){ln(i.closed?"Draw a closed outline without crossing its edges":"Choose at least two distinct points"),Nt.free&&We();return}Yn(Hi(i.key,i.create(t,e,Kr)))?i.closed&&_a("select"):Nt?.free&&We()}function I1(){let i=Jr[Ce],t=Zn();if(!Nt)Nt={tool:i,id:zs(),points:[t],free:i===ki?Hs:Yr},jt=null,Gi.length=0;else{if(i.closed&&Nt.points.length>=3&&Ht(ne,tn(Nt.points[0]))<=10)return ba();Ht(ne,tn(Nt.points.at(-1)))>3&&Nt.points.push(t),Gi.length=0}Oe(),pr()}function P1(i,t){if(!Pe.land.length&&i.category!=="unit")return ln("Draw land first");We(),ne=Zs(t),Wi=t.altKey;let e=ca(i,Zn());Vt={kind:"new",key:"objects",raw:e,asset:i,offset:[0,0],start:ne},jt={key:"objects",id:e.instanceId},Oe(),pi()}function pi(i=!1){if(!Vt||!ne)return;let{key:t,raw:e,kind:n,offset:r}=Vt,s=Zn();if(t==="objects"){let o={...e},a;n==="rotate"?o.rotation=an(e.rotation+Fi(ee(s,e.position))-Vt.origin):o.position=$t(s,r);let c=Vt.asset?{...me.assets,[o.assetKey]:Vt.asset}:me.assets;if(!Wi&&n!=="rotate"&&(a=mu({...me,assets:c},o,kn,Pe.plots,Ge,Vt.sticky,Pe.medians,Pe),Vt.sticky=a?.id,a))if(i||c[o.assetKey].silhouette.rail)o=a.pose;else{let f=Math.max(0,Math.min(1,(12-a.motion)/8)),d=f*f*(3-2*f),m={...o,position:$t(o.position,ze(ee(a.pose.position,o.position),d)),rotation:o.rotation+an(a.pose.rotation-o.rotation)*d};o=Wn(An({...me,assets:c},m),Pe.plots,kn,Pe.medians,Pe)?a.pose:m}let l={...Hi(t,o),assets:c};if(l.objects.some(f=>f.category==="unit")||c[o.assetKey].silhouette.rail?.berth&&n!=="new"&&n!=="copy"){un={...va(l),snap:a},Cn();return}let h=An(l,o),u=Wn(h,Pe.plots,kn,Pe.medians,Pe);un={doc:l,geo:ra(Pe,l),items:[...kn.filter(f=>f.o.instanceId!==o.instanceId),h],snap:a,error:u,invalid:new Set(u?[o.instanceId]:[])}}else{let o=n==="node"?e.points.map((c,l)=>l===Vt.index?$t(s,r):c):e.points.map(c=>$t(c,ee(s,Vt.origin))),a=Hi(t,{...e,points:o});un=Jr[t].valid(o)?va(a):{doc:a,error:"Invalid outline or repeated point"}}Cn()}function bf(){if(Vt){if(!un||!Tc()){We();return}un.error?(ln(un.error),Vt.kind!=="copy"&&We()):Yn(un.doc,jt,un)}}function L1(){let i=_n();if(!i||Vt||Nt)return;let t=jt.key,e={...i},n=zs();t==="objects"?e.instanceId=n:e.id=n;let r=e.position||D1(e.points);Vt={kind:"copy",key:t,raw:e,origin:r,offset:[0,0]},jt={key:t,id:n},(!ne||!Tc())&&(ne=tn($t(r,[4,4]))),Oe(),pi()}function D1(i){return i.reduce(([t,e],[n,r])=>[t+n/i.length,e+r/i.length],[0,0])}function U1(){if(Nt)return Sc(!1);if(Vt)return We();if(!_n())return;let{key:i,id:t}=jt,e={...me,[i]:me[i].filter(n=>Zr(n)!==t)};i==="objects"&&(e.assets=Object.fromEntries(e.objects.map(n=>[n.assetKey,me.assets[n.assetKey]]))),Yn(e)}function N1(){Vt||jt?.key!=="objects"||!_n()||(It("degrees").hidden=!1,It("angle").value=+_n().rotation.toFixed(6),It("angle").focus(),It("angle").select())}It("degrees").onsubmit=i=>{i.preventDefault();let t=It("angle").valueAsNumber;!Number.isFinite(t)||jt?.key!=="objects"||Yn(Hi("objects",{..._n(),rotation:t}),jt)};function Ac(){let i=_n();return i?.points?i.points.findIndex(t=>Ht(ne,tn(t))<=8):-1}function df(){let i=Zn(),t=[...kn].reverse();for(let{o:e,shape:n}of t)if(ur(n,i)||["prop","tree"].includes(e.category)&&Ht(tn(e.position),ne)<=6)return{key:"objects",id:e.instanceId};for(let e of[...Pe.routes].reverse())if(ur(e.polys,i))return{key:"roads",id:e.id};for(let{o:e,asset:n}of t)if(e.category!=="tree"&&ur(n.silhouette.layers.plot,fe(ee(i,e.position),-e.rotation)))return{key:"objects",id:e.instanceId};for(let e of[...me.land].reverse())if(ur([[e.points]],i))return{key:"land",id:e.id};return null}function Mf(i){It("degrees").hidden=!0;let t=Zn(),e=_n(),n=Ac();if(e&&jt.key==="objects"){let o=kn.find(a=>a.o===e);if(Ht(ha(o,Ge)[1],ne)<12){Vt={kind:"rotate",raw:e,key:"objects",origin:Fi(ee(t,e.position)),start:ne},Oe();return}}if(n>=0){if(i.altKey){let o=e.points.filter((a,c)=>n!==c);Jr[jt.key].valid(o)?Yn(Hi(jt.key,{...e,points:o}),jt):ln("This point is needed for a valid shape");return}Vt={kind:"node",key:jt.key,raw:e,index:n,start:ne,offset:ee(e.points[n],t)};return}if(e?.points&&i.detail>=2){let o=e.points.slice(),a=-1,c=1/0;for(let l=0;l<o.length-(jt.key==="roads"?1:0);l++){let h=tn(o[l]),u=tn(o[(l+1)%o.length]),f=Ht(ne,Qo(ne,h,u));f<c&&(c=f,a=l+1)}if(c<16||jt.key==="roads"&&df()?.id===e.id){o.splice(a,0,t),Jr[jt.key].valid(o)&&Yn(Hi(jt.key,{...e,points:o}),jt);return}}let r=jt;jt=df(),Ce==="place"&&jt?.key!=="objects"&&(jt=null);let s=_n();s&&(jt.key==="objects"||r?.id===jt.id)&&(Vt={kind:"move",key:jt.key,raw:s,start:ne,origin:t,offset:s.position?ee(s.position,t):null}),Oe()}function Cc(){Ge.fit(Pe.land.flat(2),It("pane").hidden?0:It("pane").offsetWidth+24),Cn()}function wc(i,t=[innerWidth/2,innerHeight/2]){Ge.zoom(t,i),Vt?pi():pr()}function F1(){ne=null,Xs=-1,Cn()}He.oncontextmenu=i=>i.preventDefault();He.onwheel=i=>{i.preventDefault(),ne=Zs(i),wc(Math.exp(-Math.max(-300,Math.min(300,i.deltaY))*.0018),ne)};He.onpointerdown=i=>{if(ne=Zs(i),Wi=i.altKey,qs=!1,He.focus({preventScroll:!0}),i.button===2||i.button===1||Ys){hn={rotate:i.button===2,start:ne,yaw:Ge.yaw,tilt:Ge.tilt,anchor:Zn()},He.style.cursor="grabbing";return}if(i.button===0){if(Vt?.kind==="copy"){pi(!0),bf();return}Jr[Ce]?(I1(),Nt?.free&&He.setPointerCapture(i.pointerId)):Mf(i)}};He.ondblclick=i=>{Nt&&!Nt.free&&Nt.points.length>=Nt.tool.minimum?ba():Ce==="select"&&_n()?.points&&Ac()<0&&Mf(i)};window.addEventListener("pointermove",i=>{if(ne=Zs(i),Wi=i.altKey,hn){hn.rotate?Ge.orbit(hn.yaw+(ne[0]-hn.start[0])*.32,hn.tilt+(hn.start[1]-ne[1])*.32):Ge.pin(hn.anchor,ne),Vt?pi():pr();return}if(Vt){(Vt.kind==="copy"||!Vt.start||Ht(ne,Vt.start)>2||qs)&&(qs=!0,pi());return}if(Nt){if(Nt.free){if(Ht(tn(Nt.points.at(-1)),ne)<=4)return;if(Nt.points.push(Zn()),Nt.tool===ki){let e=Nt;e.timer||(e.timer=setTimeout(()=>{e.timer=null,Nt===e&&pr()},60)),Cn();return}}pr();return}let t=Ac();Xs!==t&&(Xs=t,Cn())});window.addEventListener("pointerup",i=>{if(ne=Zs(i),hn){hn=null,Oe();return}if(i.button===0){if(Nt?.free){if(Nt.tool===ki){if(Nt.points.length===1&&Ht(tn(Nt.points[0]),ne)<=4)return We();Ht(tn(Nt.points.at(-1)),ne)>1&&Nt.points.push(Zn())}ba();return}if(!(!Vt||Vt.kind==="copy")){if(!qs&&Vt.kind==="new"&&Ht(ne,Vt.start)<3){We(),ln("Drag a design onto the map");return}if(!qs&&Vt.kind!=="new"){Vt=null,Oe();return}Wi=i.altKey,pi(!0),bf()}}});window.addEventListener("blur",()=>{hn=null,Ys=Wi=!1,(Vt||Nt?.free)&&We()});window.addEventListener("pointercancel",()=>{hn=null,We()});He.onpointerleave=()=>{!Vt&&!hn&&!Nt?.free&&F1()};window.addEventListener("resize",gf);function O1(){if(Nt||Vt)return ln("Finish or cancel the current edit first");vu(gu(me,Pe)),ln("Map exported")}It("file").onchange=async i=>{let t=i.target.files[0];if(i.target.value="",!!t)try{let e=yu(await t.text());Ce="select",Yn(e),Cc(),ln("Map loaded \xB7 Undo restores the previous map")}catch(e){ln("Cannot load map. "+e.message)}};for(let i of["land","roads","place","select"])It(i).onclick=()=>_a(i);for(let i of["polygon","freehand"])It(i).onclick=()=>{We(),Yr=i==="freehand",Oe()};for(let i of["roadPoints","roadFreehand"])It(i).onclick=()=>{We(),Hs=i==="roadFreehand",Oe()};for(let i of Ws){let t=cn(It("roadList"),"button","");t.dataset.id=i.id,cn(t,"b","").style.height=Math.min(15,i.width)+"px";let e=cn(t,"span",i.name);cn(e,"small",i.description),t.onclick=()=>vf(i.id,i.width)}It("width").onchange=()=>{let i=le(It("width").valueAsNumber);if(!(i>=le(.5)&&i<=le(200))){ln("Use a width from 0.5 to 200 meters"),Oe();return}vf(Ec()?.type||Kr.id,i)};It("lots").onchange=i=>{Yn({...me,wholePlots:i.target.checked},jt)||Oe()};var jr=It("district");function Sf(){It("citySeed").value=crypto.getRandomValues(new Uint32Array(1))[0]}Sf();It("rollCity").onclick=Sf;It("closeCity").onclick=()=>jr.close();It("cityRail").onchange=()=>{It("cityRail").value==="high"&&(It("citySize").value="5")};It("citySize").onchange=()=>{It("citySize").value!=="5"&&It("cityRail").value==="high"&&(It("cityRail").value="ground")};It("cityForm").onsubmit=async i=>{i.preventDefault();let t={seed:It("citySeed").valueAsNumber,size:Number(It("citySize").value),density:Number(It("cityDensity").value),transit:It("cityRail").value},e=It("citySaved").checked?mf.assets():[],n=It("cityNote"),r=[...i.target.elements];for(let s of r)s.id!=="closeCity"&&(s.disabled=!0);It("city").disabled=!0,n.textContent="Generating buildings and streets...";try{async function s(f){if(n.textContent="Generating... "+f,await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d))),!jr.open)throw new Error("Cancelled")}let o=await af(t.seed,e,s);await s("Streets and plots");let{doc:a,geo:c}=bu(t,o),l=yf(a,c);if(l.error)throw Error(l.error);Ce="select",Yn(a,null,l),Cc(),jr.close();let h=kn.filter(f=>f.o.category==="house").length,u=kn.filter(f=>f.asset.record.plan?.shop).length;ln(h+" buildings, "+u+" jewelry shops \xB7 Seed "+t.seed+" \xB7 Undo restores your previous map")}catch(s){if(!jr.open)return;console.error(s),n.textContent="Could not generate district. "+s.message}finally{It("city").disabled=!1;for(let s of r)s.disabled=!1}};var wf={city:()=>{It("cityNote").textContent="Generate a new map. Undo restores your current map.",jr.showModal()},undo:()=>Sc(!1),redo:()=>Sc(!0),load:()=>It("file").click(),save:O1,cancel:We,finish:ba,duplicate:L1,delete:U1,rotate:N1,fit:Cc,north:()=>{Ge.orbit(0,0),Cn()},tilt:()=>{Ge.orbit(Ge.yaw,Ge.tilt>=59?0:Math.min(60,Ge.tilt+20)),Cn()},plus:()=>wc(1.35),minus:()=>wc(1/1.35),help:()=>It("guide").showModal(),dismiss:()=>It("guide").close()};for(let[i,t]of Object.entries(wf))It(i).onclick=t;window.addEventListener("keydown",i=>{if(It("guide").open||jr.open)return;if(i.key==="Escape"){if(!It("degrees").hidden){It("degrees").hidden=!0,He.focus();return}Nt||Vt?We():_a("select");return}if(C1(i))return;let t=i.key.toLowerCase(),e=i.ctrlKey||i.metaKey;if(t==="alt"){Wi=!0,Vt&&pi(),i.preventDefault();return}if(t===" "){Ys=!0,i.preventDefault(),He.style.cursor="grab";return}let n=e?{z:i.shiftKey?"redo":"undo",y:"redo",s:"save",o:"load",d:"duplicate"}[t]:{r:"rotate",delete:"delete",backspace:"delete",f:"fit","?":"help",enter:Nt?"finish":null,"+":"plus","-":"minus"}[t];if(n){i.preventDefault(),(!i.repeat||n==="undo"||n==="redo")&&wf[n]();return}let r={l:"land",v:"select",p:"roads",h:"place"}[t];r&&!e&&_a(r)});window.addEventListener("keyup",i=>{i.key===" "&&(Ys=!1,Oe()),i.key==="Alt"&&(Wi=!1,Vt&&pi())});gf();Oe();})();
