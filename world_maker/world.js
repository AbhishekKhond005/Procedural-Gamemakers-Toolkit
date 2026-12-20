(()=>{var kf=Object.create;var Jc=Object.defineProperty;var zf=Object.getOwnPropertyDescriptor;var Vf=Object.getOwnPropertyNames;var Gf=Object.getPrototypeOf,Hf=Object.prototype.hasOwnProperty;var jc=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var Wf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vf(t))!Hf.call(i,s)&&s!==e&&Jc(i,s,{get:()=>t[s],enumerable:!(n=zf(t,s))||n.enumerable});return i};var Xr=(i,t,e)=>(e=i!=null?kf(Gf(i)):{},Wf(t||!i||!i.__esModule?Jc(e,"default",{value:i,enumerable:!0}):e,i));var Ac=jc((Ec,Tc)=>{(function(i,t){typeof Ec=="object"&&typeof Tc<"u"?Tc.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(Ec,(function(){"use strict";function i(E,l){var u={label:0,sent:function(){if(v[0]&1)throw v[1];return v[1]},trys:[],ops:[]},_,M,v,N;return N={next:F(0),throw:F(1),return:F(2)},typeof Symbol=="function"&&(N[Symbol.iterator]=function(){return this}),N;function F(O){return function(et){return A([O,et])}}function A(O){if(_)throw new TypeError("Generator is already executing.");for(;u;)try{if(_=1,M&&(v=O[0]&2?M.return:O[0]?M.throw||((v=M.return)&&v.call(M),0):M.next)&&!(v=v.call(M,O[1])).done)return v;switch(M=0,v&&(O=[O[0]&2,v.value]),O[0]){case 0:case 1:v=O;break;case 4:return u.label++,{value:O[1],done:!1};case 5:u.label++,M=O[1],O=[0];continue;case 7:O=u.ops.pop(),u.trys.pop();continue;default:if(v=u.trys,!(v=v.length>0&&v[v.length-1])&&(O[0]===6||O[0]===2)){u=0;continue}if(O[0]===3&&(!v||O[1]>v[0]&&O[1]<v[3])){u.label=O[1];break}if(O[0]===6&&u.label<v[1]){u.label=v[1],v=O;break}if(v&&u.label<v[2]){u.label=v[2],u.ops.push(O);break}v[2]&&u.ops.pop(),u.trys.pop();continue}O=l.call(E,u)}catch(et){O=[6,et],M=0}finally{_=v=0}if(O[0]&5)throw O[1];return{value:O[0]?O[1]:void 0,done:!0}}}var t=(function(){function E(l,u){this.next=null,this.key=l,this.data=u,this.left=null,this.right=null}return E})();function e(E,l){return E>l?1:E<l?-1:0}function n(E,l,u){for(var _=new t(null,null),M=_,v=_;;){var N=u(E,l.key);if(N<0){if(l.left===null)break;if(u(E,l.left.key)<0){var F=l.left;if(l.left=F.right,F.right=l,l=F,l.left===null)break}v.left=l,v=l,l=l.left}else if(N>0){if(l.right===null)break;if(u(E,l.right.key)>0){var F=l.right;if(l.right=F.left,F.left=l,l=F,l.right===null)break}M.right=l,M=l,l=l.right}else break}return M.right=l.left,v.left=l.right,l.left=_.right,l.right=_.left,l}function s(E,l,u,_){var M=new t(E,l);if(u===null)return M.left=M.right=null,M;u=n(E,u,_);var v=_(E,u.key);return v<0?(M.left=u.left,M.right=u,u.left=null):v>=0&&(M.right=u.right,M.left=u,u.right=null),M}function r(E,l,u){var _=null,M=null;if(l){l=n(E,l,u);var v=u(l.key,E);v===0?(_=l.left,M=l.right):v<0?(M=l.right,l.right=null,_=l):(_=l.left,l.left=null,M=l)}return{left:_,right:M}}function o(E,l,u){return l===null?E:(E===null||(l=n(E.key,l,u),l.left=E),l)}function a(E,l,u,_,M){if(E){_(""+l+(u?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+M(E)+`
`);var v=l+(u?"    ":"\u2502   ");E.left&&a(E.left,v,!1,_,M),E.right&&a(E.right,v,!0,_,M)}}var c=(function(){function E(l){l===void 0&&(l=e),this._root=null,this._size=0,this._comparator=l}return E.prototype.insert=function(l,u){return this._size++,this._root=s(l,u,this._root,this._comparator)},E.prototype.add=function(l,u){var _=new t(l,u);this._root===null&&(_.left=_.right=null,this._size++,this._root=_);var M=this._comparator,v=n(l,this._root,M),N=M(l,v.key);return N===0?this._root=v:(N<0?(_.left=v.left,_.right=v,v.left=null):N>0&&(_.right=v.right,_.left=v,v.right=null),this._size++,this._root=_),this._root},E.prototype.remove=function(l){this._root=this._remove(l,this._root,this._comparator)},E.prototype._remove=function(l,u,_){var M;if(u===null)return null;u=n(l,u,_);var v=_(l,u.key);return v===0?(u.left===null?M=u.right:(M=n(l,u.left,_),M.right=u.right),this._size--,M):u},E.prototype.pop=function(){var l=this._root;if(l){for(;l.left;)l=l.left;return this._root=n(l.key,this._root,this._comparator),this._root=this._remove(l.key,this._root,this._comparator),{key:l.key,data:l.data}}return null},E.prototype.findStatic=function(l){for(var u=this._root,_=this._comparator;u;){var M=_(l,u.key);if(M===0)return u;M<0?u=u.left:u=u.right}return null},E.prototype.find=function(l){return this._root&&(this._root=n(l,this._root,this._comparator),this._comparator(l,this._root.key)!==0)?null:this._root},E.prototype.contains=function(l){for(var u=this._root,_=this._comparator;u;){var M=_(l,u.key);if(M===0)return!0;M<0?u=u.left:u=u.right}return!1},E.prototype.forEach=function(l,u){for(var _=this._root,M=[],v=!1;!v;)_!==null?(M.push(_),_=_.left):M.length!==0?(_=M.pop(),l.call(u,_),_=_.right):v=!0;return this},E.prototype.range=function(l,u,_,M){for(var v=[],N=this._comparator,F=this._root,A;v.length!==0||F;)if(F)v.push(F),F=F.left;else{if(F=v.pop(),A=N(F.key,u),A>0)break;if(N(F.key,l)>=0&&_.call(M,F))return this;F=F.right}return this},E.prototype.keys=function(){var l=[];return this.forEach(function(u){var _=u.key;return l.push(_)}),l},E.prototype.values=function(){var l=[];return this.forEach(function(u){var _=u.data;return l.push(_)}),l},E.prototype.min=function(){return this._root?this.minNode(this._root).key:null},E.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},E.prototype.minNode=function(l){if(l===void 0&&(l=this._root),l)for(;l.left;)l=l.left;return l},E.prototype.maxNode=function(l){if(l===void 0&&(l=this._root),l)for(;l.right;)l=l.right;return l},E.prototype.at=function(l){for(var u=this._root,_=!1,M=0,v=[];!_;)if(u)v.push(u),u=u.left;else if(v.length>0){if(u=v.pop(),M===l)return u;M++,u=u.right}else _=!0;return null},E.prototype.next=function(l){var u=this._root,_=null;if(l.right){for(_=l.right;_.left;)_=_.left;return _}for(var M=this._comparator;u;){var v=M(l.key,u.key);if(v===0)break;v<0?(_=u,u=u.left):u=u.right}return _},E.prototype.prev=function(l){var u=this._root,_=null;if(l.left!==null){for(_=l.left;_.right;)_=_.right;return _}for(var M=this._comparator;u;){var v=M(l.key,u.key);if(v===0)break;v<0?u=u.left:(_=u,u=u.right)}return _},E.prototype.clear=function(){return this._root=null,this._size=0,this},E.prototype.toList=function(){return f(this._root)},E.prototype.load=function(l,u,_){u===void 0&&(u=[]),_===void 0&&(_=!1);var M=l.length,v=this._comparator;if(_&&x(l,u,0,M-1,v),this._root===null)this._root=h(l,u,0,M),this._size=M;else{var N=g(this.toList(),d(l,u),v);M=this._size+M,this._root=p({head:N},0,M)}return this},E.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(E.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(E.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),E.prototype.toString=function(l){l===void 0&&(l=function(_){return String(_.key)});var u=[];return a(this._root,"",!0,function(_){return u.push(_)},l),u.join("")},E.prototype.update=function(l,u,_){var M=this._comparator,v=r(l,this._root,M),N=v.left,F=v.right;M(l,u)<0?F=s(u,_,F,M):N=s(u,_,N,M),this._root=o(N,F,M)},E.prototype.split=function(l){return r(l,this._root,this._comparator)},E.prototype[Symbol.iterator]=function(){var l,u,_;return i(this,function(M){switch(M.label){case 0:l=this._root,u=[],_=!1,M.label=1;case 1:return _?[3,6]:l===null?[3,2]:(u.push(l),l=l.left,[3,5]);case 2:return u.length===0?[3,4]:(l=u.pop(),[4,l]);case 3:return M.sent(),l=l.right,[3,5];case 4:_=!0,M.label=5;case 5:return[3,1];case 6:return[2]}})},E})();function h(E,l,u,_){var M=_-u;if(M>0){var v=u+Math.floor(M/2),N=E[v],F=l[v],A=new t(N,F);return A.left=h(E,l,u,v),A.right=h(E,l,v+1,_),A}return null}function d(E,l){for(var u=new t(null,null),_=u,M=0;M<E.length;M++)_=_.next=new t(E[M],l[M]);return _.next=null,u.next}function f(E){for(var l=E,u=[],_=!1,M=new t(null,null),v=M;!_;)l?(u.push(l),l=l.left):u.length>0?(l=v=v.next=u.pop(),l=l.right):_=!0;return v.next=null,M.next}function p(E,l,u){var _=u-l;if(_>0){var M=l+Math.floor(_/2),v=p(E,l,M),N=E.head;return N.left=v,E.head=E.head.next,N.right=p(E,M+1,u),N}return null}function g(E,l,u){for(var _=new t(null,null),M=_,v=E,N=l;v!==null&&N!==null;)u(v.key,N.key)<0?(M.next=v,v=v.next):(M.next=N,N=N.next),M=M.next;return v!==null?M.next=v:N!==null&&(M.next=N),_.next}function x(E,l,u,_,M){if(!(u>=_)){for(var v=E[u+_>>1],N=u-1,F=_+1;;){do N++;while(M(E[N],v)<0);do F--;while(M(E[F],v)>0);if(N>=F)break;var A=E[N];E[N]=E[F],E[F]=A,A=l[N],l[N]=l[F],l[F]=A}x(E,l,u,F,M),x(E,l,F+1,_,M)}}let S=(E,l)=>E.ll.x<=l.x&&l.x<=E.ur.x&&E.ll.y<=l.y&&l.y<=E.ur.y,y=(E,l)=>{if(l.ur.x<E.ll.x||E.ur.x<l.ll.x||l.ur.y<E.ll.y||E.ur.y<l.ll.y)return null;let u=E.ll.x<l.ll.x?l.ll.x:E.ll.x,_=E.ur.x<l.ur.x?E.ur.x:l.ur.x,M=E.ll.y<l.ll.y?l.ll.y:E.ll.y,v=E.ur.y<l.ur.y?E.ur.y:l.ur.y;return{ll:{x:u,y:M},ur:{x:_,y:v}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let R=m*m,w=(E,l)=>{if(-m<E&&E<m&&-m<l&&l<m)return 0;let u=E-l;return u*u<R*E*l?0:E<l?-1:1};class b{constructor(){this.reset()}reset(){this.xRounder=new L,this.yRounder=new L}round(l,u){return{x:this.xRounder.round(l),y:this.yRounder.round(u)}}}class L{constructor(){this.tree=new c,this.round(0)}round(l){let u=this.tree.add(l),_=this.tree.prev(u);if(_!==null&&w(u.key,_.key)===0)return this.tree.remove(l),_.key;let M=this.tree.next(u);return M!==null&&w(u.key,M.key)===0?(this.tree.remove(l),M.key):l}}let U=new b,k=11102230246251565e-32,B=134217729,I=(3+8*k)*k;function P(E,l,u,_,M){let v,N,F,A,O=l[0],et=_[0],D=0,H=0;et>O==et>-O?(v=O,O=l[++D]):(v=et,et=_[++H]);let q=0;if(D<E&&H<u)for(et>O==et>-O?(N=O+v,F=v-(N-O),O=l[++D]):(N=et+v,F=v-(N-et),et=_[++H]),v=N,F!==0&&(M[q++]=F);D<E&&H<u;)et>O==et>-O?(N=v+O,A=N-v,F=v-(N-A)+(O-A),O=l[++D]):(N=v+et,A=N-v,F=v-(N-A)+(et-A),et=_[++H]),v=N,F!==0&&(M[q++]=F);for(;D<E;)N=v+O,A=N-v,F=v-(N-A)+(O-A),O=l[++D],v=N,F!==0&&(M[q++]=F);for(;H<u;)N=v+et,A=N-v,F=v-(N-A)+(et-A),et=_[++H],v=N,F!==0&&(M[q++]=F);return(v!==0||q===0)&&(M[q++]=v),q}function Y(E,l){let u=l[0];for(let _=1;_<E;_++)u+=l[_];return u}function J(E){return new Float64Array(E)}let j=(3+16*k)*k,at=(2+12*k)*k,rt=(9+64*k)*k*k,K=J(4),ut=J(8),Z=J(12),dt=J(16),$=J(4);function ot(E,l,u,_,M,v,N){let F,A,O,et,D,H,q,xt,St,Ut,Pt,Ht,Zt,$t,jt,ee,he,ne,ue=E-M,_e=u-M,fe=l-v,xe=_-v;$t=ue*xe,H=B*ue,q=H-(H-ue),xt=ue-q,H=B*xe,St=H-(H-xe),Ut=xe-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=fe*_e,H=B*fe,q=H-(H-fe),xt=fe-q,H=B*_e,St=H-(H-_e),Ut=_e-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,K[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,K[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,K[2]=Ht-(ne-D)+(Pt-D),K[3]=ne;let Ee=Y(4,K),on=at*N;if(Ee>=on||-Ee>=on||(D=E-ue,F=E-(ue+D)+(D-M),D=u-_e,O=u-(_e+D)+(D-M),D=l-fe,A=l-(fe+D)+(D-v),D=_-xe,et=_-(xe+D)+(D-v),F===0&&A===0&&O===0&&et===0)||(on=rt*N+I*Math.abs(Ee),Ee+=ue*et+xe*F-(fe*O+_e*A),Ee>=on||-Ee>=on))return Ee;$t=F*xe,H=B*F,q=H-(H-F),xt=F-q,H=B*xe,St=H-(H-xe),Ut=xe-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=A*_e,H=B*A,q=H-(H-A),xt=A-q,H=B*_e,St=H-(H-_e),Ut=_e-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,$[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,$[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,$[2]=Ht-(ne-D)+(Pt-D),$[3]=ne;let ks=P(4,K,4,$,ut);$t=ue*et,H=B*ue,q=H-(H-ue),xt=ue-q,H=B*et,St=H-(H-et),Ut=et-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=fe*O,H=B*fe,q=H-(H-fe),xt=fe-q,H=B*O,St=H-(H-O),Ut=O-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,$[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,$[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,$[2]=Ht-(ne-D)+(Pt-D),$[3]=ne;let zs=P(ks,ut,4,$,Z);$t=F*et,H=B*F,q=H-(H-F),xt=F-q,H=B*et,St=H-(H-et),Ut=et-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=A*O,H=B*A,q=H-(H-A),xt=A-q,H=B*O,St=H-(H-O),Ut=O-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,$[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,$[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,$[2]=Ht-(ne-D)+(Pt-D),$[3]=ne;let Vs=P(zs,Z,4,$,dt);return dt[Vs-1]}function ct(E,l,u,_,M,v){let N=(l-v)*(u-M),F=(E-M)*(_-v),A=N-F,O=Math.abs(N+F);return Math.abs(A)>=j*O?A:-ot(E,l,u,_,M,v,O)}let Rt=(E,l)=>E.x*l.y-E.y*l.x,Dt=(E,l)=>E.x*l.x+E.y*l.y,bt=(E,l,u)=>{let _=ct(E.x,E.y,l.x,l.y,u.x,u.y);return _>0?-1:_<0?1:0},T=E=>Math.sqrt(Dt(E,E)),X=(E,l,u)=>{let _={x:l.x-E.x,y:l.y-E.y},M={x:u.x-E.x,y:u.y-E.y};return Rt(M,_)/T(M)/T(_)},st=(E,l,u)=>{let _={x:l.x-E.x,y:l.y-E.y},M={x:u.x-E.x,y:u.y-E.y};return Dt(M,_)/T(M)/T(_)},mt=(E,l,u)=>l.y===0?null:{x:E.x+l.x/l.y*(u-E.y),y:u},W=(E,l,u)=>l.x===0?null:{x:u,y:E.y+l.y/l.x*(u-E.x)},ft=(E,l,u,_)=>{if(l.x===0)return W(u,_,E.x);if(_.x===0)return W(E,l,u.x);if(l.y===0)return mt(u,_,E.y);if(_.y===0)return mt(E,l,u.y);let M=Rt(l,_);if(M==0)return null;let v={x:u.x-E.x,y:u.y-E.y},N=Rt(v,l)/M,F=Rt(v,_)/M,A=E.x+F*l.x,O=u.x+N*_.x,et=E.y+F*l.y,D=u.y+N*_.y,H=(A+O)/2,q=(et+D)/2;return{x:H,y:q}};class yt{static compare(l,u){let _=yt.comparePoints(l.point,u.point);return _!==0?_:(l.point!==u.point&&l.link(u),l.isLeft!==u.isLeft?l.isLeft?1:-1:lt.compare(l.segment,u.segment))}static comparePoints(l,u){return l.x<u.x?-1:l.x>u.x?1:l.y<u.y?-1:l.y>u.y?1:0}constructor(l,u){l.events===void 0?l.events=[this]:l.events.push(this),this.point=l,this.isLeft=u}link(l){if(l.point===this.point)throw new Error("Tried to link already linked events");let u=l.point.events;for(let _=0,M=u.length;_<M;_++){let v=u[_];this.point.events.push(v),v.point=this.point}this.checkForConsuming()}checkForConsuming(){let l=this.point.events.length;for(let u=0;u<l;u++){let _=this.point.events[u];if(_.segment.consumedBy===void 0)for(let M=u+1;M<l;M++){let v=this.point.events[M];v.consumedBy===void 0&&_.otherSE.point.events===v.otherSE.point.events&&_.segment.consume(v.segment)}}}getAvailableLinkedEvents(){let l=[];for(let u=0,_=this.point.events.length;u<_;u++){let M=this.point.events[u];M!==this&&!M.segment.ringOut&&M.segment.isInResult()&&l.push(M)}return l}getLeftmostComparator(l){let u=new Map,_=M=>{let v=M.otherSE;u.set(M,{sine:X(this.point,l.point,v.point),cosine:st(this.point,l.point,v.point)})};return(M,v)=>{u.has(M)||_(M),u.has(v)||_(v);let{sine:N,cosine:F}=u.get(M),{sine:A,cosine:O}=u.get(v);return N>=0&&A>=0?F<O?1:F>O?-1:0:N<0&&A<0?F<O?-1:F>O?1:0:A<N?-1:A>N?1:0}}}let z=0;class lt{static compare(l,u){let _=l.leftSE.point.x,M=u.leftSE.point.x,v=l.rightSE.point.x,N=u.rightSE.point.x;if(N<_)return 1;if(v<M)return-1;let F=l.leftSE.point.y,A=u.leftSE.point.y,O=l.rightSE.point.y,et=u.rightSE.point.y;if(_<M){if(A<F&&A<O)return 1;if(A>F&&A>O)return-1;let D=l.comparePoint(u.leftSE.point);if(D<0)return 1;if(D>0)return-1;let H=u.comparePoint(l.rightSE.point);return H!==0?H:-1}if(_>M){if(F<A&&F<et)return-1;if(F>A&&F>et)return 1;let D=u.comparePoint(l.leftSE.point);if(D!==0)return D;let H=l.comparePoint(u.rightSE.point);return H<0?1:H>0?-1:1}if(F<A)return-1;if(F>A)return 1;if(v<N){let D=u.comparePoint(l.rightSE.point);if(D!==0)return D}if(v>N){let D=l.comparePoint(u.rightSE.point);if(D<0)return 1;if(D>0)return-1}if(v!==N){let D=O-F,H=v-_,q=et-A,xt=N-M;if(D>H&&q<xt)return 1;if(D<H&&q>xt)return-1}return v>N?1:v<N||O<et?-1:O>et?1:l.id<u.id?-1:l.id>u.id?1:0}constructor(l,u,_,M){this.id=++z,this.leftSE=l,l.segment=this,l.otherSE=u,this.rightSE=u,u.segment=this,u.otherSE=l,this.rings=_,this.windings=M}static fromRing(l,u,_){let M,v,N,F=yt.comparePoints(l,u);if(F<0)M=l,v=u,N=1;else if(F>0)M=u,v=l,N=-1;else throw new Error(`Tried to create degenerate segment at [${l.x}, ${l.y}]`);let A=new yt(M,!0),O=new yt(v,!1);return new lt(A,O,[_],[N])}replaceRightSE(l){this.rightSE=l,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let l=this.leftSE.point.y,u=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:l<u?l:u},ur:{x:this.rightSE.point.x,y:l>u?l:u}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(l){return l.x===this.leftSE.point.x&&l.y===this.leftSE.point.y||l.x===this.rightSE.point.x&&l.y===this.rightSE.point.y}comparePoint(l){if(this.isAnEndpoint(l))return 0;let u=this.leftSE.point,_=this.rightSE.point,M=this.vector();if(u.x===_.x)return l.x===u.x?0:l.x<u.x?1:-1;let v=(l.y-u.y)/M.y,N=u.x+v*M.x;if(l.x===N)return 0;let F=(l.x-u.x)/M.x,A=u.y+F*M.y;return l.y===A?0:l.y<A?-1:1}getIntersection(l){let u=this.bbox(),_=l.bbox(),M=y(u,_);if(M===null)return null;let v=this.leftSE.point,N=this.rightSE.point,F=l.leftSE.point,A=l.rightSE.point,O=S(u,F)&&this.comparePoint(F)===0,et=S(_,v)&&l.comparePoint(v)===0,D=S(u,A)&&this.comparePoint(A)===0,H=S(_,N)&&l.comparePoint(N)===0;if(et&&O)return H&&!D?N:!H&&D?A:null;if(et)return D&&v.x===A.x&&v.y===A.y?null:v;if(O)return H&&N.x===F.x&&N.y===F.y?null:F;if(H&&D)return null;if(H)return N;if(D)return A;let q=ft(v,this.vector(),F,l.vector());return q===null||!S(M,q)?null:U.round(q.x,q.y)}split(l){let u=[],_=l.events!==void 0,M=new yt(l,!0),v=new yt(l,!1),N=this.rightSE;this.replaceRightSE(v),u.push(v),u.push(M);let F=new lt(M,N,this.rings.slice(),this.windings.slice());return yt.comparePoints(F.leftSE.point,F.rightSE.point)>0&&F.swapEvents(),yt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),_&&(M.checkForConsuming(),v.checkForConsuming()),u}swapEvents(){let l=this.rightSE;this.rightSE=this.leftSE,this.leftSE=l,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let u=0,_=this.windings.length;u<_;u++)this.windings[u]*=-1}consume(l){let u=this,_=l;for(;u.consumedBy;)u=u.consumedBy;for(;_.consumedBy;)_=_.consumedBy;let M=lt.compare(u,_);if(M!==0){if(M>0){let v=u;u=_,_=v}if(u.prev===_){let v=u;u=_,_=v}for(let v=0,N=_.rings.length;v<N;v++){let F=_.rings[v],A=_.windings[v],O=u.rings.indexOf(F);O===-1?(u.rings.push(F),u.windings.push(A)):u.windings[O]+=A}_.rings=null,_.windings=null,_.consumedBy=u,_.leftSE.consumedBy=u.leftSE,_.rightSE.consumedBy=u.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let l=this.prev.consumedBy||this.prev;this._beforeState=l.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let l=this.beforeState();this._afterState={rings:l.rings.slice(0),windings:l.windings.slice(0),multiPolys:[]};let u=this._afterState.rings,_=this._afterState.windings,M=this._afterState.multiPolys;for(let F=0,A=this.rings.length;F<A;F++){let O=this.rings[F],et=this.windings[F],D=u.indexOf(O);D===-1?(u.push(O),_.push(et)):_[D]+=et}let v=[],N=[];for(let F=0,A=u.length;F<A;F++){if(_[F]===0)continue;let O=u[F],et=O.poly;if(N.indexOf(et)===-1)if(O.isExterior)v.push(et);else{N.indexOf(et)===-1&&N.push(et);let D=v.indexOf(O.poly);D!==-1&&v.splice(D,1)}}for(let F=0,A=v.length;F<A;F++){let O=v[F].multiPoly;M.indexOf(O)===-1&&M.push(O)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let l=this.beforeState().multiPolys,u=this.afterState().multiPolys;switch(it.type){case"union":{let _=l.length===0,M=u.length===0;this._isInResult=_!==M;break}case"intersection":{let _,M;l.length<u.length?(_=l.length,M=u.length):(_=u.length,M=l.length),this._isInResult=M===it.numMultiPolys&&_<M;break}case"xor":{let _=Math.abs(l.length-u.length);this._isInResult=_%2===1;break}case"difference":{let _=M=>M.length===1&&M[0].isSubject;this._isInResult=_(l)!==_(u);break}default:throw new Error(`Unrecognized operation type found ${it.type}`)}return this._isInResult}}class nt{constructor(l,u,_){if(!Array.isArray(l)||l.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=u,this.isExterior=_,this.segments=[],typeof l[0][0]!="number"||typeof l[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let M=U.round(l[0][0],l[0][1]);this.bbox={ll:{x:M.x,y:M.y},ur:{x:M.x,y:M.y}};let v=M;for(let N=1,F=l.length;N<F;N++){if(typeof l[N][0]!="number"||typeof l[N][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let A=U.round(l[N][0],l[N][1]);A.x===v.x&&A.y===v.y||(this.segments.push(lt.fromRing(v,A,this)),A.x<this.bbox.ll.x&&(this.bbox.ll.x=A.x),A.y<this.bbox.ll.y&&(this.bbox.ll.y=A.y),A.x>this.bbox.ur.x&&(this.bbox.ur.x=A.x),A.y>this.bbox.ur.y&&(this.bbox.ur.y=A.y),v=A)}(M.x!==v.x||M.y!==v.y)&&this.segments.push(lt.fromRing(v,M,this))}getSweepEvents(){let l=[];for(let u=0,_=this.segments.length;u<_;u++){let M=this.segments[u];l.push(M.leftSE),l.push(M.rightSE)}return l}}class tt{constructor(l,u){if(!Array.isArray(l))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new nt(l[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let _=1,M=l.length;_<M;_++){let v=new nt(l[_],this,!1);v.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=v.bbox.ll.x),v.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=v.bbox.ll.y),v.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=v.bbox.ur.x),v.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=v.bbox.ur.y),this.interiorRings.push(v)}this.multiPoly=u}getSweepEvents(){let l=this.exteriorRing.getSweepEvents();for(let u=0,_=this.interiorRings.length;u<_;u++){let M=this.interiorRings[u].getSweepEvents();for(let v=0,N=M.length;v<N;v++)l.push(M[v])}return l}}class ht{constructor(l,u){if(!Array.isArray(l))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof l[0][0][0]=="number"&&(l=[l])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let _=0,M=l.length;_<M;_++){let v=new tt(l[_],this);v.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=v.bbox.ll.x),v.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=v.bbox.ll.y),v.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=v.bbox.ur.x),v.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=v.bbox.ur.y),this.polys.push(v)}this.isSubject=u}getSweepEvents(){let l=[];for(let u=0,_=this.polys.length;u<_;u++){let M=this.polys[u].getSweepEvents();for(let v=0,N=M.length;v<N;v++)l.push(M[v])}return l}}class _t{static factory(l){let u=[];for(let _=0,M=l.length;_<M;_++){let v=l[_];if(!v.isInResult()||v.ringOut)continue;let N=null,F=v.leftSE,A=v.rightSE,O=[F],et=F.point,D=[];for(;N=F,F=A,O.push(F),F.point!==et;)for(;;){let H=F.getAvailableLinkedEvents();if(H.length===0){let St=O[0].point,Ut=O[O.length-1].point;throw new Error(`Unable to complete output ring starting at [${St.x}, ${St.y}]. Last matching segment found ends at [${Ut.x}, ${Ut.y}].`)}if(H.length===1){A=H[0].otherSE;break}let q=null;for(let St=0,Ut=D.length;St<Ut;St++)if(D[St].point===F.point){q=St;break}if(q!==null){let St=D.splice(q)[0],Ut=O.splice(St.index);Ut.unshift(Ut[0].otherSE),u.push(new _t(Ut.reverse()));continue}D.push({index:O.length,point:F.point});let xt=F.getLeftmostComparator(N);A=H.sort(xt)[0].otherSE;break}u.push(new _t(O))}return u}constructor(l){this.events=l;for(let u=0,_=l.length;u<_;u++)l[u].segment.ringOut=this;this.poly=null}getGeom(){let l=this.events[0].point,u=[l];for(let O=1,et=this.events.length-1;O<et;O++){let D=this.events[O].point,H=this.events[O+1].point;bt(D,l,H)!==0&&(u.push(D),l=D)}if(u.length===1)return null;let _=u[0],M=u[1];bt(_,l,M)===0&&u.shift(),u.push(u[0]);let v=this.isExteriorRing()?1:-1,N=this.isExteriorRing()?0:u.length-1,F=this.isExteriorRing()?u.length:-1,A=[];for(let O=N;O!=F;O+=v)A.push([u[O].x,u[O].y]);return A}isExteriorRing(){if(this._isExteriorRing===void 0){let l=this.enclosingRing();this._isExteriorRing=l?!l.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let l=this.events[0];for(let M=1,v=this.events.length;M<v;M++){let N=this.events[M];yt.compare(l,N)>0&&(l=N)}let u=l.segment.prevInResult(),_=u?u.prevInResult():null;for(;;){if(!u)return null;if(!_)return u.ringOut;if(_.ringOut!==u.ringOut)return _.ringOut.enclosingRing()!==u.ringOut?u.ringOut:u.ringOut.enclosingRing();u=_.prevInResult(),_=u?u.prevInResult():null}}}class vt{constructor(l){this.exteriorRing=l,l.poly=this,this.interiorRings=[]}addInterior(l){this.interiorRings.push(l),l.poly=this}getGeom(){let l=[this.exteriorRing.getGeom()];if(l[0]===null)return null;for(let u=0,_=this.interiorRings.length;u<_;u++){let M=this.interiorRings[u].getGeom();M!==null&&l.push(M)}return l}}class At{constructor(l){this.rings=l,this.polys=this._composePolys(l)}getGeom(){let l=[];for(let u=0,_=this.polys.length;u<_;u++){let M=this.polys[u].getGeom();M!==null&&l.push(M)}return l}_composePolys(l){let u=[];for(let _=0,M=l.length;_<M;_++){let v=l[_];if(!v.poly)if(v.isExteriorRing())u.push(new vt(v));else{let N=v.enclosingRing();N.poly||u.push(new vt(N)),N.poly.addInterior(v)}}return u}}class It{constructor(l){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:lt.compare;this.queue=l,this.tree=new c(u),this.segments=[]}process(l){let u=l.segment,_=[];if(l.consumedBy)return l.isLeft?this.queue.remove(l.otherSE):this.tree.remove(u),_;let M=l.isLeft?this.tree.add(u):this.tree.find(u);if(!M)throw new Error(`Unable to find segment #${u.id} [${u.leftSE.point.x}, ${u.leftSE.point.y}] -> [${u.rightSE.point.x}, ${u.rightSE.point.y}] in SweepLine tree.`);let v=M,N=M,F,A;for(;F===void 0;)v=this.tree.prev(v),v===null?F=null:v.key.consumedBy===void 0&&(F=v.key);for(;A===void 0;)N=this.tree.next(N),N===null?A=null:N.key.consumedBy===void 0&&(A=N.key);if(l.isLeft){let O=null;if(F){let D=F.getIntersection(u);if(D!==null&&(u.isAnEndpoint(D)||(O=D),!F.isAnEndpoint(D))){let H=this._splitSafely(F,D);for(let q=0,xt=H.length;q<xt;q++)_.push(H[q])}}let et=null;if(A){let D=A.getIntersection(u);if(D!==null&&(u.isAnEndpoint(D)||(et=D),!A.isAnEndpoint(D))){let H=this._splitSafely(A,D);for(let q=0,xt=H.length;q<xt;q++)_.push(H[q])}}if(O!==null||et!==null){let D=null;O===null?D=et:et===null?D=O:D=yt.comparePoints(O,et)<=0?O:et,this.queue.remove(u.rightSE),_.push(u.rightSE);let H=u.split(D);for(let q=0,xt=H.length;q<xt;q++)_.push(H[q])}_.length>0?(this.tree.remove(u),_.push(l)):(this.segments.push(u),u.prev=F)}else{if(F&&A){let O=F.getIntersection(A);if(O!==null){if(!F.isAnEndpoint(O)){let et=this._splitSafely(F,O);for(let D=0,H=et.length;D<H;D++)_.push(et[D])}if(!A.isAnEndpoint(O)){let et=this._splitSafely(A,O);for(let D=0,H=et.length;D<H;D++)_.push(et[D])}}}this.tree.remove(u)}return _}_splitSafely(l,u){this.tree.remove(l);let _=l.rightSE;this.queue.remove(_);let M=l.split(u);return M.push(_),l.consumedBy===void 0&&this.tree.add(l),M}}let Ft=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,G=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class C{run(l,u,_){it.type=l,U.reset();let M=[new ht(u,!0)];for(let D=0,H=_.length;D<H;D++)M.push(new ht(_[D],!1));if(it.numMultiPolys=M.length,it.type==="difference"){let D=M[0],H=1;for(;H<M.length;)y(M[H].bbox,D.bbox)!==null?H++:M.splice(H,1)}if(it.type==="intersection")for(let D=0,H=M.length;D<H;D++){let q=M[D];for(let xt=D+1,St=M.length;xt<St;xt++)if(y(q.bbox,M[xt].bbox)===null)return[]}let v=new c(yt.compare);for(let D=0,H=M.length;D<H;D++){let q=M[D].getSweepEvents();for(let xt=0,St=q.length;xt<St;xt++)if(v.insert(q[xt]),v.size>Ft)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let N=new It(v),F=v.size,A=v.pop();for(;A;){let D=A.key;if(v.size===F){let q=D.segment;throw new Error(`Unable to pop() ${D.isLeft?"left":"right"} SweepEvent [${D.point.x}, ${D.point.y}] from segment #${q.id} [${q.leftSE.point.x}, ${q.leftSE.point.y}] -> [${q.rightSE.point.x}, ${q.rightSE.point.y}] from queue.`)}if(v.size>Ft)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(N.segments.length>G)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let H=N.process(D);for(let q=0,xt=H.length;q<xt;q++){let St=H[q];St.consumedBy===void 0&&v.insert(St)}F=v.size,A=v.pop()}U.reset();let O=_t.factory(N.segments);return new At(O).getGeom()}}let it=new C;var Lt={union:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("union",E,u)},intersection:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("intersection",E,u)},xor:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("xor",E,u)},difference:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("difference",E,u)}};return Lt}))});var Hc=jc((Vc,Gc)=>{(function(i,t){typeof Vc=="object"&&typeof Gc<"u"?Gc.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(Vc,(function(){"use strict";function i(E,l){var u={label:0,sent:function(){if(v[0]&1)throw v[1];return v[1]},trys:[],ops:[]},_,M,v,N;return N={next:F(0),throw:F(1),return:F(2)},typeof Symbol=="function"&&(N[Symbol.iterator]=function(){return this}),N;function F(O){return function(et){return A([O,et])}}function A(O){if(_)throw new TypeError("Generator is already executing.");for(;u;)try{if(_=1,M&&(v=O[0]&2?M.return:O[0]?M.throw||((v=M.return)&&v.call(M),0):M.next)&&!(v=v.call(M,O[1])).done)return v;switch(M=0,v&&(O=[O[0]&2,v.value]),O[0]){case 0:case 1:v=O;break;case 4:return u.label++,{value:O[1],done:!1};case 5:u.label++,M=O[1],O=[0];continue;case 7:O=u.ops.pop(),u.trys.pop();continue;default:if(v=u.trys,!(v=v.length>0&&v[v.length-1])&&(O[0]===6||O[0]===2)){u=0;continue}if(O[0]===3&&(!v||O[1]>v[0]&&O[1]<v[3])){u.label=O[1];break}if(O[0]===6&&u.label<v[1]){u.label=v[1],v=O;break}if(v&&u.label<v[2]){u.label=v[2],u.ops.push(O);break}v[2]&&u.ops.pop(),u.trys.pop();continue}O=l.call(E,u)}catch(et){O=[6,et],M=0}finally{_=v=0}if(O[0]&5)throw O[1];return{value:O[0]?O[1]:void 0,done:!0}}}var t=(function(){function E(l,u){this.next=null,this.key=l,this.data=u,this.left=null,this.right=null}return E})();function e(E,l){return E>l?1:E<l?-1:0}function n(E,l,u){for(var _=new t(null,null),M=_,v=_;;){var N=u(E,l.key);if(N<0){if(l.left===null)break;if(u(E,l.left.key)<0){var F=l.left;if(l.left=F.right,F.right=l,l=F,l.left===null)break}v.left=l,v=l,l=l.left}else if(N>0){if(l.right===null)break;if(u(E,l.right.key)>0){var F=l.right;if(l.right=F.left,F.left=l,l=F,l.right===null)break}M.right=l,M=l,l=l.right}else break}return M.right=l.left,v.left=l.right,l.left=_.right,l.right=_.left,l}function s(E,l,u,_){var M=new t(E,l);if(u===null)return M.left=M.right=null,M;u=n(E,u,_);var v=_(E,u.key);return v<0?(M.left=u.left,M.right=u,u.left=null):v>=0&&(M.right=u.right,M.left=u,u.right=null),M}function r(E,l,u){var _=null,M=null;if(l){l=n(E,l,u);var v=u(l.key,E);v===0?(_=l.left,M=l.right):v<0?(M=l.right,l.right=null,_=l):(_=l.left,l.left=null,M=l)}return{left:_,right:M}}function o(E,l,u){return l===null?E:(E===null||(l=n(E.key,l,u),l.left=E),l)}function a(E,l,u,_,M){if(E){_(""+l+(u?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+M(E)+`
`);var v=l+(u?"    ":"\u2502   ");E.left&&a(E.left,v,!1,_,M),E.right&&a(E.right,v,!0,_,M)}}var c=(function(){function E(l){l===void 0&&(l=e),this._root=null,this._size=0,this._comparator=l}return E.prototype.insert=function(l,u){return this._size++,this._root=s(l,u,this._root,this._comparator)},E.prototype.add=function(l,u){var _=new t(l,u);this._root===null&&(_.left=_.right=null,this._size++,this._root=_);var M=this._comparator,v=n(l,this._root,M),N=M(l,v.key);return N===0?this._root=v:(N<0?(_.left=v.left,_.right=v,v.left=null):N>0&&(_.right=v.right,_.left=v,v.right=null),this._size++,this._root=_),this._root},E.prototype.remove=function(l){this._root=this._remove(l,this._root,this._comparator)},E.prototype._remove=function(l,u,_){var M;if(u===null)return null;u=n(l,u,_);var v=_(l,u.key);return v===0?(u.left===null?M=u.right:(M=n(l,u.left,_),M.right=u.right),this._size--,M):u},E.prototype.pop=function(){var l=this._root;if(l){for(;l.left;)l=l.left;return this._root=n(l.key,this._root,this._comparator),this._root=this._remove(l.key,this._root,this._comparator),{key:l.key,data:l.data}}return null},E.prototype.findStatic=function(l){for(var u=this._root,_=this._comparator;u;){var M=_(l,u.key);if(M===0)return u;M<0?u=u.left:u=u.right}return null},E.prototype.find=function(l){return this._root&&(this._root=n(l,this._root,this._comparator),this._comparator(l,this._root.key)!==0)?null:this._root},E.prototype.contains=function(l){for(var u=this._root,_=this._comparator;u;){var M=_(l,u.key);if(M===0)return!0;M<0?u=u.left:u=u.right}return!1},E.prototype.forEach=function(l,u){for(var _=this._root,M=[],v=!1;!v;)_!==null?(M.push(_),_=_.left):M.length!==0?(_=M.pop(),l.call(u,_),_=_.right):v=!0;return this},E.prototype.range=function(l,u,_,M){for(var v=[],N=this._comparator,F=this._root,A;v.length!==0||F;)if(F)v.push(F),F=F.left;else{if(F=v.pop(),A=N(F.key,u),A>0)break;if(N(F.key,l)>=0&&_.call(M,F))return this;F=F.right}return this},E.prototype.keys=function(){var l=[];return this.forEach(function(u){var _=u.key;return l.push(_)}),l},E.prototype.values=function(){var l=[];return this.forEach(function(u){var _=u.data;return l.push(_)}),l},E.prototype.min=function(){return this._root?this.minNode(this._root).key:null},E.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},E.prototype.minNode=function(l){if(l===void 0&&(l=this._root),l)for(;l.left;)l=l.left;return l},E.prototype.maxNode=function(l){if(l===void 0&&(l=this._root),l)for(;l.right;)l=l.right;return l},E.prototype.at=function(l){for(var u=this._root,_=!1,M=0,v=[];!_;)if(u)v.push(u),u=u.left;else if(v.length>0){if(u=v.pop(),M===l)return u;M++,u=u.right}else _=!0;return null},E.prototype.next=function(l){var u=this._root,_=null;if(l.right){for(_=l.right;_.left;)_=_.left;return _}for(var M=this._comparator;u;){var v=M(l.key,u.key);if(v===0)break;v<0?(_=u,u=u.left):u=u.right}return _},E.prototype.prev=function(l){var u=this._root,_=null;if(l.left!==null){for(_=l.left;_.right;)_=_.right;return _}for(var M=this._comparator;u;){var v=M(l.key,u.key);if(v===0)break;v<0?u=u.left:(_=u,u=u.right)}return _},E.prototype.clear=function(){return this._root=null,this._size=0,this},E.prototype.toList=function(){return f(this._root)},E.prototype.load=function(l,u,_){u===void 0&&(u=[]),_===void 0&&(_=!1);var M=l.length,v=this._comparator;if(_&&x(l,u,0,M-1,v),this._root===null)this._root=h(l,u,0,M),this._size=M;else{var N=g(this.toList(),d(l,u),v);M=this._size+M,this._root=p({head:N},0,M)}return this},E.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(E.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(E.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),E.prototype.toString=function(l){l===void 0&&(l=function(_){return String(_.key)});var u=[];return a(this._root,"",!0,function(_){return u.push(_)},l),u.join("")},E.prototype.update=function(l,u,_){var M=this._comparator,v=r(l,this._root,M),N=v.left,F=v.right;M(l,u)<0?F=s(u,_,F,M):N=s(u,_,N,M),this._root=o(N,F,M)},E.prototype.split=function(l){return r(l,this._root,this._comparator)},E.prototype[Symbol.iterator]=function(){var l,u,_;return i(this,function(M){switch(M.label){case 0:l=this._root,u=[],_=!1,M.label=1;case 1:return _?[3,6]:l===null?[3,2]:(u.push(l),l=l.left,[3,5]);case 2:return u.length===0?[3,4]:(l=u.pop(),[4,l]);case 3:return M.sent(),l=l.right,[3,5];case 4:_=!0,M.label=5;case 5:return[3,1];case 6:return[2]}})},E})();function h(E,l,u,_){var M=_-u;if(M>0){var v=u+Math.floor(M/2),N=E[v],F=l[v],A=new t(N,F);return A.left=h(E,l,u,v),A.right=h(E,l,v+1,_),A}return null}function d(E,l){for(var u=new t(null,null),_=u,M=0;M<E.length;M++)_=_.next=new t(E[M],l[M]);return _.next=null,u.next}function f(E){for(var l=E,u=[],_=!1,M=new t(null,null),v=M;!_;)l?(u.push(l),l=l.left):u.length>0?(l=v=v.next=u.pop(),l=l.right):_=!0;return v.next=null,M.next}function p(E,l,u){var _=u-l;if(_>0){var M=l+Math.floor(_/2),v=p(E,l,M),N=E.head;return N.left=v,E.head=E.head.next,N.right=p(E,M+1,u),N}return null}function g(E,l,u){for(var _=new t(null,null),M=_,v=E,N=l;v!==null&&N!==null;)u(v.key,N.key)<0?(M.next=v,v=v.next):(M.next=N,N=N.next),M=M.next;return v!==null?M.next=v:N!==null&&(M.next=N),_.next}function x(E,l,u,_,M){if(!(u>=_)){for(var v=E[u+_>>1],N=u-1,F=_+1;;){do N++;while(M(E[N],v)<0);do F--;while(M(E[F],v)>0);if(N>=F)break;var A=E[N];E[N]=E[F],E[F]=A,A=l[N],l[N]=l[F],l[F]=A}x(E,l,u,F,M),x(E,l,F+1,_,M)}}let S=(E,l)=>E.ll.x<=l.x&&l.x<=E.ur.x&&E.ll.y<=l.y&&l.y<=E.ur.y,y=(E,l)=>{if(l.ur.x<E.ll.x||E.ur.x<l.ll.x||l.ur.y<E.ll.y||E.ur.y<l.ll.y)return null;let u=E.ll.x<l.ll.x?l.ll.x:E.ll.x,_=E.ur.x<l.ur.x?E.ur.x:l.ur.x,M=E.ll.y<l.ll.y?l.ll.y:E.ll.y,v=E.ur.y<l.ur.y?E.ur.y:l.ur.y;return{ll:{x:u,y:M},ur:{x:_,y:v}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let R=m*m,w=(E,l)=>{if(-m<E&&E<m&&-m<l&&l<m)return 0;let u=E-l;return u*u<R*E*l?0:E<l?-1:1};class b{constructor(){this.reset()}reset(){this.xRounder=new L,this.yRounder=new L}round(l,u){return{x:this.xRounder.round(l),y:this.yRounder.round(u)}}}class L{constructor(){this.tree=new c,this.round(0)}round(l){let u=this.tree.add(l),_=this.tree.prev(u);if(_!==null&&w(u.key,_.key)===0)return this.tree.remove(l),_.key;let M=this.tree.next(u);return M!==null&&w(u.key,M.key)===0?(this.tree.remove(l),M.key):l}}let U=new b,k=11102230246251565e-32,B=134217729,I=(3+8*k)*k;function P(E,l,u,_,M){let v,N,F,A,O=l[0],et=_[0],D=0,H=0;et>O==et>-O?(v=O,O=l[++D]):(v=et,et=_[++H]);let q=0;if(D<E&&H<u)for(et>O==et>-O?(N=O+v,F=v-(N-O),O=l[++D]):(N=et+v,F=v-(N-et),et=_[++H]),v=N,F!==0&&(M[q++]=F);D<E&&H<u;)et>O==et>-O?(N=v+O,A=N-v,F=v-(N-A)+(O-A),O=l[++D]):(N=v+et,A=N-v,F=v-(N-A)+(et-A),et=_[++H]),v=N,F!==0&&(M[q++]=F);for(;D<E;)N=v+O,A=N-v,F=v-(N-A)+(O-A),O=l[++D],v=N,F!==0&&(M[q++]=F);for(;H<u;)N=v+et,A=N-v,F=v-(N-A)+(et-A),et=_[++H],v=N,F!==0&&(M[q++]=F);return(v!==0||q===0)&&(M[q++]=v),q}function Y(E,l){let u=l[0];for(let _=1;_<E;_++)u+=l[_];return u}function J(E){return new Float64Array(E)}let j=(3+16*k)*k,at=(2+12*k)*k,rt=(9+64*k)*k*k,K=J(4),ut=J(8),Z=J(12),dt=J(16),$=J(4);function ot(E,l,u,_,M,v,N){let F,A,O,et,D,H,q,xt,St,Ut,Pt,Ht,Zt,$t,jt,ee,he,ne,ue=E-M,_e=u-M,fe=l-v,xe=_-v;$t=ue*xe,H=B*ue,q=H-(H-ue),xt=ue-q,H=B*xe,St=H-(H-xe),Ut=xe-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=fe*_e,H=B*fe,q=H-(H-fe),xt=fe-q,H=B*_e,St=H-(H-_e),Ut=_e-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,K[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,K[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,K[2]=Ht-(ne-D)+(Pt-D),K[3]=ne;let Ee=Y(4,K),on=at*N;if(Ee>=on||-Ee>=on||(D=E-ue,F=E-(ue+D)+(D-M),D=u-_e,O=u-(_e+D)+(D-M),D=l-fe,A=l-(fe+D)+(D-v),D=_-xe,et=_-(xe+D)+(D-v),F===0&&A===0&&O===0&&et===0)||(on=rt*N+I*Math.abs(Ee),Ee+=ue*et+xe*F-(fe*O+_e*A),Ee>=on||-Ee>=on))return Ee;$t=F*xe,H=B*F,q=H-(H-F),xt=F-q,H=B*xe,St=H-(H-xe),Ut=xe-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=A*_e,H=B*A,q=H-(H-A),xt=A-q,H=B*_e,St=H-(H-_e),Ut=_e-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,$[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,$[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,$[2]=Ht-(ne-D)+(Pt-D),$[3]=ne;let ks=P(4,K,4,$,ut);$t=ue*et,H=B*ue,q=H-(H-ue),xt=ue-q,H=B*et,St=H-(H-et),Ut=et-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=fe*O,H=B*fe,q=H-(H-fe),xt=fe-q,H=B*O,St=H-(H-O),Ut=O-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,$[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,$[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,$[2]=Ht-(ne-D)+(Pt-D),$[3]=ne;let zs=P(ks,ut,4,$,Z);$t=F*et,H=B*F,q=H-(H-F),xt=F-q,H=B*et,St=H-(H-et),Ut=et-St,jt=xt*Ut-($t-q*St-xt*St-q*Ut),ee=A*O,H=B*A,q=H-(H-A),xt=A-q,H=B*O,St=H-(H-O),Ut=O-St,he=xt*Ut-(ee-q*St-xt*St-q*Ut),Pt=jt-he,D=jt-Pt,$[0]=jt-(Pt+D)+(D-he),Ht=$t+Pt,D=Ht-$t,Zt=$t-(Ht-D)+(Pt-D),Pt=Zt-ee,D=Zt-Pt,$[1]=Zt-(Pt+D)+(D-ee),ne=Ht+Pt,D=ne-Ht,$[2]=Ht-(ne-D)+(Pt-D),$[3]=ne;let Vs=P(zs,Z,4,$,dt);return dt[Vs-1]}function ct(E,l,u,_,M,v){let N=(l-v)*(u-M),F=(E-M)*(_-v),A=N-F,O=Math.abs(N+F);return Math.abs(A)>=j*O?A:-ot(E,l,u,_,M,v,O)}let Rt=(E,l)=>E.x*l.y-E.y*l.x,Dt=(E,l)=>E.x*l.x+E.y*l.y,bt=(E,l,u)=>{let _=ct(E.x,E.y,l.x,l.y,u.x,u.y);return _>0?-1:_<0?1:0},T=E=>Math.sqrt(Dt(E,E)),X=(E,l,u)=>{let _={x:l.x-E.x,y:l.y-E.y},M={x:u.x-E.x,y:u.y-E.y};return Rt(M,_)/T(M)/T(_)},st=(E,l,u)=>{let _={x:l.x-E.x,y:l.y-E.y},M={x:u.x-E.x,y:u.y-E.y};return Dt(M,_)/T(M)/T(_)},mt=(E,l,u)=>l.y===0?null:{x:E.x+l.x/l.y*(u-E.y),y:u},W=(E,l,u)=>l.x===0?null:{x:u,y:E.y+l.y/l.x*(u-E.x)},ft=(E,l,u,_)=>{if(l.x===0)return W(u,_,E.x);if(_.x===0)return W(E,l,u.x);if(l.y===0)return mt(u,_,E.y);if(_.y===0)return mt(E,l,u.y);let M=Rt(l,_);if(M==0)return null;let v={x:u.x-E.x,y:u.y-E.y},N=Rt(v,l)/M,F=Rt(v,_)/M,A=E.x+F*l.x,O=u.x+N*_.x,et=E.y+F*l.y,D=u.y+N*_.y,H=(A+O)/2,q=(et+D)/2;return{x:H,y:q}};class yt{static compare(l,u){let _=yt.comparePoints(l.point,u.point);return _!==0?_:(l.point!==u.point&&l.link(u),l.isLeft!==u.isLeft?l.isLeft?1:-1:lt.compare(l.segment,u.segment))}static comparePoints(l,u){return l.x<u.x?-1:l.x>u.x?1:l.y<u.y?-1:l.y>u.y?1:0}constructor(l,u){l.events===void 0?l.events=[this]:l.events.push(this),this.point=l,this.isLeft=u}link(l){if(l.point===this.point)throw new Error("Tried to link already linked events");let u=l.point.events;for(let _=0,M=u.length;_<M;_++){let v=u[_];this.point.events.push(v),v.point=this.point}this.checkForConsuming()}checkForConsuming(){let l=this.point.events.length;for(let u=0;u<l;u++){let _=this.point.events[u];if(_.segment.consumedBy===void 0)for(let M=u+1;M<l;M++){let v=this.point.events[M];v.consumedBy===void 0&&_.otherSE.point.events===v.otherSE.point.events&&_.segment.consume(v.segment)}}}getAvailableLinkedEvents(){let l=[];for(let u=0,_=this.point.events.length;u<_;u++){let M=this.point.events[u];M!==this&&!M.segment.ringOut&&M.segment.isInResult()&&l.push(M)}return l}getLeftmostComparator(l){let u=new Map,_=M=>{let v=M.otherSE;u.set(M,{sine:X(this.point,l.point,v.point),cosine:st(this.point,l.point,v.point)})};return(M,v)=>{u.has(M)||_(M),u.has(v)||_(v);let{sine:N,cosine:F}=u.get(M),{sine:A,cosine:O}=u.get(v);return N>=0&&A>=0?F<O?1:F>O?-1:0:N<0&&A<0?F<O?-1:F>O?1:0:A<N?-1:A>N?1:0}}}let z=0;class lt{static compare(l,u){let _=l.leftSE.point.x,M=u.leftSE.point.x,v=l.rightSE.point.x,N=u.rightSE.point.x;if(N<_)return 1;if(v<M)return-1;let F=l.leftSE.point.y,A=u.leftSE.point.y,O=l.rightSE.point.y,et=u.rightSE.point.y;if(_<M){if(A<F&&A<O)return 1;if(A>F&&A>O)return-1;let D=l.comparePoint(u.leftSE.point);if(D<0)return 1;if(D>0)return-1;let H=u.comparePoint(l.rightSE.point);return H!==0?H:-1}if(_>M){if(F<A&&F<et)return-1;if(F>A&&F>et)return 1;let D=u.comparePoint(l.leftSE.point);if(D!==0)return D;let H=l.comparePoint(u.rightSE.point);return H<0?1:H>0?-1:1}if(F<A)return-1;if(F>A)return 1;if(v<N){let D=u.comparePoint(l.rightSE.point);if(D!==0)return D}if(v>N){let D=l.comparePoint(u.rightSE.point);if(D<0)return 1;if(D>0)return-1}if(v!==N){let D=O-F,H=v-_,q=et-A,xt=N-M;if(D>H&&q<xt)return 1;if(D<H&&q>xt)return-1}return v>N?1:v<N||O<et?-1:O>et?1:l.id<u.id?-1:l.id>u.id?1:0}constructor(l,u,_,M){this.id=++z,this.leftSE=l,l.segment=this,l.otherSE=u,this.rightSE=u,u.segment=this,u.otherSE=l,this.rings=_,this.windings=M}static fromRing(l,u,_){let M,v,N,F=yt.comparePoints(l,u);if(F<0)M=l,v=u,N=1;else if(F>0)M=u,v=l,N=-1;else throw new Error(`Tried to create degenerate segment at [${l.x}, ${l.y}]`);let A=new yt(M,!0),O=new yt(v,!1);return new lt(A,O,[_],[N])}replaceRightSE(l){this.rightSE=l,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let l=this.leftSE.point.y,u=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:l<u?l:u},ur:{x:this.rightSE.point.x,y:l>u?l:u}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(l){return l.x===this.leftSE.point.x&&l.y===this.leftSE.point.y||l.x===this.rightSE.point.x&&l.y===this.rightSE.point.y}comparePoint(l){if(this.isAnEndpoint(l))return 0;let u=this.leftSE.point,_=this.rightSE.point,M=this.vector();if(u.x===_.x)return l.x===u.x?0:l.x<u.x?1:-1;let v=(l.y-u.y)/M.y,N=u.x+v*M.x;if(l.x===N)return 0;let F=(l.x-u.x)/M.x,A=u.y+F*M.y;return l.y===A?0:l.y<A?-1:1}getIntersection(l){let u=this.bbox(),_=l.bbox(),M=y(u,_);if(M===null)return null;let v=this.leftSE.point,N=this.rightSE.point,F=l.leftSE.point,A=l.rightSE.point,O=S(u,F)&&this.comparePoint(F)===0,et=S(_,v)&&l.comparePoint(v)===0,D=S(u,A)&&this.comparePoint(A)===0,H=S(_,N)&&l.comparePoint(N)===0;if(et&&O)return H&&!D?N:!H&&D?A:null;if(et)return D&&v.x===A.x&&v.y===A.y?null:v;if(O)return H&&N.x===F.x&&N.y===F.y?null:F;if(H&&D)return null;if(H)return N;if(D)return A;let q=ft(v,this.vector(),F,l.vector());return q===null||!S(M,q)?null:U.round(q.x,q.y)}split(l){let u=[],_=l.events!==void 0,M=new yt(l,!0),v=new yt(l,!1),N=this.rightSE;this.replaceRightSE(v),u.push(v),u.push(M);let F=new lt(M,N,this.rings.slice(),this.windings.slice());return yt.comparePoints(F.leftSE.point,F.rightSE.point)>0&&F.swapEvents(),yt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),_&&(M.checkForConsuming(),v.checkForConsuming()),u}swapEvents(){let l=this.rightSE;this.rightSE=this.leftSE,this.leftSE=l,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let u=0,_=this.windings.length;u<_;u++)this.windings[u]*=-1}consume(l){let u=this,_=l;for(;u.consumedBy;)u=u.consumedBy;for(;_.consumedBy;)_=_.consumedBy;let M=lt.compare(u,_);if(M!==0){if(M>0){let v=u;u=_,_=v}if(u.prev===_){let v=u;u=_,_=v}for(let v=0,N=_.rings.length;v<N;v++){let F=_.rings[v],A=_.windings[v],O=u.rings.indexOf(F);O===-1?(u.rings.push(F),u.windings.push(A)):u.windings[O]+=A}_.rings=null,_.windings=null,_.consumedBy=u,_.leftSE.consumedBy=u.leftSE,_.rightSE.consumedBy=u.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let l=this.prev.consumedBy||this.prev;this._beforeState=l.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let l=this.beforeState();this._afterState={rings:l.rings.slice(0),windings:l.windings.slice(0),multiPolys:[]};let u=this._afterState.rings,_=this._afterState.windings,M=this._afterState.multiPolys;for(let F=0,A=this.rings.length;F<A;F++){let O=this.rings[F],et=this.windings[F],D=u.indexOf(O);D===-1?(u.push(O),_.push(et)):_[D]+=et}let v=[],N=[];for(let F=0,A=u.length;F<A;F++){if(_[F]===0)continue;let O=u[F],et=O.poly;if(N.indexOf(et)===-1)if(O.isExterior)v.push(et);else{N.indexOf(et)===-1&&N.push(et);let D=v.indexOf(O.poly);D!==-1&&v.splice(D,1)}}for(let F=0,A=v.length;F<A;F++){let O=v[F].multiPoly;M.indexOf(O)===-1&&M.push(O)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let l=this.beforeState().multiPolys,u=this.afterState().multiPolys;switch(it.type){case"union":{let _=l.length===0,M=u.length===0;this._isInResult=_!==M;break}case"intersection":{let _,M;l.length<u.length?(_=l.length,M=u.length):(_=u.length,M=l.length),this._isInResult=M===it.numMultiPolys&&_<M;break}case"xor":{let _=Math.abs(l.length-u.length);this._isInResult=_%2===1;break}case"difference":{let _=M=>M.length===1&&M[0].isSubject;this._isInResult=_(l)!==_(u);break}default:throw new Error(`Unrecognized operation type found ${it.type}`)}return this._isInResult}}class nt{constructor(l,u,_){if(!Array.isArray(l)||l.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=u,this.isExterior=_,this.segments=[],typeof l[0][0]!="number"||typeof l[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let M=U.round(l[0][0],l[0][1]);this.bbox={ll:{x:M.x,y:M.y},ur:{x:M.x,y:M.y}};let v=M;for(let N=1,F=l.length;N<F;N++){if(typeof l[N][0]!="number"||typeof l[N][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let A=U.round(l[N][0],l[N][1]);A.x===v.x&&A.y===v.y||(this.segments.push(lt.fromRing(v,A,this)),A.x<this.bbox.ll.x&&(this.bbox.ll.x=A.x),A.y<this.bbox.ll.y&&(this.bbox.ll.y=A.y),A.x>this.bbox.ur.x&&(this.bbox.ur.x=A.x),A.y>this.bbox.ur.y&&(this.bbox.ur.y=A.y),v=A)}(M.x!==v.x||M.y!==v.y)&&this.segments.push(lt.fromRing(v,M,this))}getSweepEvents(){let l=[];for(let u=0,_=this.segments.length;u<_;u++){let M=this.segments[u];l.push(M.leftSE),l.push(M.rightSE)}return l}}class tt{constructor(l,u){if(!Array.isArray(l))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new nt(l[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let _=1,M=l.length;_<M;_++){let v=new nt(l[_],this,!1);v.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=v.bbox.ll.x),v.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=v.bbox.ll.y),v.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=v.bbox.ur.x),v.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=v.bbox.ur.y),this.interiorRings.push(v)}this.multiPoly=u}getSweepEvents(){let l=this.exteriorRing.getSweepEvents();for(let u=0,_=this.interiorRings.length;u<_;u++){let M=this.interiorRings[u].getSweepEvents();for(let v=0,N=M.length;v<N;v++)l.push(M[v])}return l}}class ht{constructor(l,u){if(!Array.isArray(l))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof l[0][0][0]=="number"&&(l=[l])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let _=0,M=l.length;_<M;_++){let v=new tt(l[_],this);v.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=v.bbox.ll.x),v.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=v.bbox.ll.y),v.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=v.bbox.ur.x),v.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=v.bbox.ur.y),this.polys.push(v)}this.isSubject=u}getSweepEvents(){let l=[];for(let u=0,_=this.polys.length;u<_;u++){let M=this.polys[u].getSweepEvents();for(let v=0,N=M.length;v<N;v++)l.push(M[v])}return l}}class _t{static factory(l){let u=[];for(let _=0,M=l.length;_<M;_++){let v=l[_];if(!v.isInResult()||v.ringOut)continue;let N=null,F=v.leftSE,A=v.rightSE,O=[F],et=F.point,D=[];for(;N=F,F=A,O.push(F),F.point!==et;)for(;;){let H=F.getAvailableLinkedEvents();if(H.length===0){let St=O[0].point,Ut=O[O.length-1].point;throw new Error(`Unable to complete output ring starting at [${St.x}, ${St.y}]. Last matching segment found ends at [${Ut.x}, ${Ut.y}].`)}if(H.length===1){A=H[0].otherSE;break}let q=null;for(let St=0,Ut=D.length;St<Ut;St++)if(D[St].point===F.point){q=St;break}if(q!==null){let St=D.splice(q)[0],Ut=O.splice(St.index);Ut.unshift(Ut[0].otherSE),u.push(new _t(Ut.reverse()));continue}D.push({index:O.length,point:F.point});let xt=F.getLeftmostComparator(N);A=H.sort(xt)[0].otherSE;break}u.push(new _t(O))}return u}constructor(l){this.events=l;for(let u=0,_=l.length;u<_;u++)l[u].segment.ringOut=this;this.poly=null}getGeom(){let l=this.events[0].point,u=[l];for(let O=1,et=this.events.length-1;O<et;O++){let D=this.events[O].point,H=this.events[O+1].point;bt(D,l,H)!==0&&(u.push(D),l=D)}if(u.length===1)return null;let _=u[0],M=u[1];bt(_,l,M)===0&&u.shift(),u.push(u[0]);let v=this.isExteriorRing()?1:-1,N=this.isExteriorRing()?0:u.length-1,F=this.isExteriorRing()?u.length:-1,A=[];for(let O=N;O!=F;O+=v)A.push([u[O].x,u[O].y]);return A}isExteriorRing(){if(this._isExteriorRing===void 0){let l=this.enclosingRing();this._isExteriorRing=l?!l.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let l=this.events[0];for(let M=1,v=this.events.length;M<v;M++){let N=this.events[M];yt.compare(l,N)>0&&(l=N)}let u=l.segment.prevInResult(),_=u?u.prevInResult():null;for(;;){if(!u)return null;if(!_)return u.ringOut;if(_.ringOut!==u.ringOut)return _.ringOut.enclosingRing()!==u.ringOut?u.ringOut:u.ringOut.enclosingRing();u=_.prevInResult(),_=u?u.prevInResult():null}}}class vt{constructor(l){this.exteriorRing=l,l.poly=this,this.interiorRings=[]}addInterior(l){this.interiorRings.push(l),l.poly=this}getGeom(){let l=[this.exteriorRing.getGeom()];if(l[0]===null)return null;for(let u=0,_=this.interiorRings.length;u<_;u++){let M=this.interiorRings[u].getGeom();M!==null&&l.push(M)}return l}}class At{constructor(l){this.rings=l,this.polys=this._composePolys(l)}getGeom(){let l=[];for(let u=0,_=this.polys.length;u<_;u++){let M=this.polys[u].getGeom();M!==null&&l.push(M)}return l}_composePolys(l){let u=[];for(let _=0,M=l.length;_<M;_++){let v=l[_];if(!v.poly)if(v.isExteriorRing())u.push(new vt(v));else{let N=v.enclosingRing();N.poly||u.push(new vt(N)),N.poly.addInterior(v)}}return u}}class It{constructor(l){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:lt.compare;this.queue=l,this.tree=new c(u),this.segments=[]}process(l){let u=l.segment,_=[];if(l.consumedBy)return l.isLeft?this.queue.remove(l.otherSE):this.tree.remove(u),_;let M=l.isLeft?this.tree.add(u):this.tree.find(u);if(!M)throw new Error(`Unable to find segment #${u.id} [${u.leftSE.point.x}, ${u.leftSE.point.y}] -> [${u.rightSE.point.x}, ${u.rightSE.point.y}] in SweepLine tree.`);let v=M,N=M,F,A;for(;F===void 0;)v=this.tree.prev(v),v===null?F=null:v.key.consumedBy===void 0&&(F=v.key);for(;A===void 0;)N=this.tree.next(N),N===null?A=null:N.key.consumedBy===void 0&&(A=N.key);if(l.isLeft){let O=null;if(F){let D=F.getIntersection(u);if(D!==null&&(u.isAnEndpoint(D)||(O=D),!F.isAnEndpoint(D))){let H=this._splitSafely(F,D);for(let q=0,xt=H.length;q<xt;q++)_.push(H[q])}}let et=null;if(A){let D=A.getIntersection(u);if(D!==null&&(u.isAnEndpoint(D)||(et=D),!A.isAnEndpoint(D))){let H=this._splitSafely(A,D);for(let q=0,xt=H.length;q<xt;q++)_.push(H[q])}}if(O!==null||et!==null){let D=null;O===null?D=et:et===null?D=O:D=yt.comparePoints(O,et)<=0?O:et,this.queue.remove(u.rightSE),_.push(u.rightSE);let H=u.split(D);for(let q=0,xt=H.length;q<xt;q++)_.push(H[q])}_.length>0?(this.tree.remove(u),_.push(l)):(this.segments.push(u),u.prev=F)}else{if(F&&A){let O=F.getIntersection(A);if(O!==null){if(!F.isAnEndpoint(O)){let et=this._splitSafely(F,O);for(let D=0,H=et.length;D<H;D++)_.push(et[D])}if(!A.isAnEndpoint(O)){let et=this._splitSafely(A,O);for(let D=0,H=et.length;D<H;D++)_.push(et[D])}}}this.tree.remove(u)}return _}_splitSafely(l,u){this.tree.remove(l);let _=l.rightSE;this.queue.remove(_);let M=l.split(u);return M.push(_),l.consumedBy===void 0&&this.tree.add(l),M}}let Ft=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,G=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class C{run(l,u,_){it.type=l,U.reset();let M=[new ht(u,!0)];for(let D=0,H=_.length;D<H;D++)M.push(new ht(_[D],!1));if(it.numMultiPolys=M.length,it.type==="difference"){let D=M[0],H=1;for(;H<M.length;)y(M[H].bbox,D.bbox)!==null?H++:M.splice(H,1)}if(it.type==="intersection")for(let D=0,H=M.length;D<H;D++){let q=M[D];for(let xt=D+1,St=M.length;xt<St;xt++)if(y(q.bbox,M[xt].bbox)===null)return[]}let v=new c(yt.compare);for(let D=0,H=M.length;D<H;D++){let q=M[D].getSweepEvents();for(let xt=0,St=q.length;xt<St;xt++)if(v.insert(q[xt]),v.size>Ft)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let N=new It(v),F=v.size,A=v.pop();for(;A;){let D=A.key;if(v.size===F){let q=D.segment;throw new Error(`Unable to pop() ${D.isLeft?"left":"right"} SweepEvent [${D.point.x}, ${D.point.y}] from segment #${q.id} [${q.leftSE.point.x}, ${q.leftSE.point.y}] -> [${q.rightSE.point.x}, ${q.rightSE.point.y}] from queue.`)}if(v.size>Ft)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(N.segments.length>G)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let H=N.process(D);for(let q=0,xt=H.length;q<xt;q++){let St=H[q];St.consumedBy===void 0&&v.insert(St)}F=v.size,A=v.pop()}U.reset();let O=_t.factory(N.segments);return new At(O).getGeom()}}let it=new C;var Lt={union:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("union",E,u)},intersection:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("intersection",E,u)},xor:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("xor",E,u)},difference:function(E){for(var l=arguments.length,u=new Array(l>1?l-1:0),_=1;_<l;_++)u[_-1]=arguments[_];return it.run("difference",E,u)}};return Lt}))});var _i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eh=0,kl=1,Th=2;var zl=1,Xo=2,On=3,Zn=0,Ke=1,Qe=2,Jn=0,Ri=1,Ur=2,Vl=3,Gl=4,Ah=5,hi=100,Rh=101,Ch=102,Ih=103,Ph=104,Dh=200,Lh=201,Uh=202,Nh=203,go=204,_o=205,Fh=206,Oh=207,Bh=208,kh=209,zh=210,Vh=211,Gh=212,Hh=213,Wh=214,qo=0,Yo=1,Zo=2,Ci=3,$o=4,Jo=5,jo=6,Ko=7,Hl=0,Xh=1,qh=2,jn=0,Yh=1,Zh=2,$h=3,Jh=4,jh=5,Kh=6,Qh=7;var Wl=300,Fi=301,Oi=302,Qo=303,ta=304,Nr=306,ls=1e3,ci=1001,xo=1002,sn=1003,tu=1004;var Fr=1005;var Rn=1006,ea=1007;var yi=1008;var Dn=1009,Xl=1010,ql=1011,Ss=1012,na=1013,vi=1014,Ln=1015,bs=1016,ia=1017,sa=1018,ws=1020,Yl=35902,Zl=35899,$l=1021,Jl=1022,bn=1023,cs=1026,Es=1027,ra=1028,oa=1029,jl=1030,aa=1031;var la=1033,Or=33776,Br=33777,kr=33778,zr=33779,ca=35840,ha=35841,ua=35842,fa=35843,da=36196,pa=37492,ma=37496,ga=37808,_a=37809,xa=37810,ya=37811,va=37812,Ma=37813,Sa=37814,ba=37815,wa=37816,Ea=37817,Ta=37818,Aa=37819,Ra=37820,Ca=37821,Ia=36492,Pa=36494,Da=36495,La=36283,Ua=36284,Na=36285,Fa=36286;var er=2300,yo=2301,mo=2302,Rl=2400,Cl=2401,Il=2402;var eu=3200,nu=3201;var Kl=0,iu=1,Kn="",ke="srgb",Ii="srgb-linear",nr="linear",ce="srgb";var Ai=7680;var Pl=519,su=512,ru=513,ou=514,Ql=515,au=516,lu=517,cu=518,hu=519,Dl=35044;var tc="300 es",An=2e3,ir=2001;var Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kc=1234567,js=Math.PI/180,hs=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function Xf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ks(i,t,e){return(1-e)*i+e*t}function Yf(i,t,e,n){return Ks(i,t,1-Math.exp(-e*n))}function Zf(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kf(i,t){return i+Math.random()*(t-i)}function Qf(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(Kc=i);let t=Kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ed(i){return i*js}function nd(i){return i*hs}function id(i){return(i&i-1)===0&&i!==0}function sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function od(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),g=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*p,a*h);break;case"YZY":i.set(c*p,a*d,c*f,a*h);break;case"ZXZ":i.set(c*f,c*p,a*d,a*h);break;case"XZX":i.set(a*d,c*x,c*g,a*h);break;case"YXY":i.set(c*g,a*d,c*x,a*h);break;case"ZYZ":i.set(c*x,c*g,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vr={DEG2RAD:js,RAD2DEG:hs,generateUUID:Bi,clamp:Kt,euclideanModulo:ec,mapLinear:Xf,inverseLerp:qf,lerp:Ks,damp:Yf,pingpong:Zf,smoothstep:$f,smootherstep:Jf,randInt:jf,randFloat:Kf,randFloatSpread:Qf,seededRandom:td,degToRad:ed,radToDeg:nd,isPowerOfTwo:id,ceilPowerOfTwo:sd,floorPowerOfTwo:rd,setQuaternionFromProperEuler:od,normalize:Je,denormalize:os},Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],f=n[s+3],p=r[o+0],g=r[o+1],x=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=g,t[e+2]=x,t[e+3]=S;return}if(f!==S||c!==p||h!==g||d!==x){let y=1-a,m=c*p+h*g+d*x+f*S,R=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let L=Math.sqrt(w),U=Math.atan2(L,m*R);y=Math.sin(y*U)/L,a=Math.sin(a*U)/L}let b=a*R;if(c=c*y+p*b,h=h*y+g*b,d=d*y+x*b,f=f*y+S*b,y===1-a){let L=1/Math.sqrt(c*c+h*h+d*d+f*f);c*=L,h*=L,d*=L,f*=L}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o],p=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+d*f+c*g-h*p,t[e+1]=c*x+d*p+h*f-a*g,t[e+2]=h*x+d*g+a*p-c*f,t[e+3]=d*x-a*f-c*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),f=a(r/2),p=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*d*f+h*g*x,this._y=h*g*f-p*d*x,this._z=h*d*x+p*g*f,this._w=h*d*f-p*g*x;break;case"YXZ":this._x=p*d*f+h*g*x,this._y=h*g*f-p*d*x,this._z=h*d*x-p*g*f,this._w=h*d*f+p*g*x;break;case"ZXY":this._x=p*d*f-h*g*x,this._y=h*g*f+p*d*x,this._z=h*d*x+p*g*f,this._w=h*d*f-p*g*x;break;case"ZYX":this._x=p*d*f-h*g*x,this._y=h*g*f+p*d*x,this._z=h*d*x-p*g*f,this._w=h*d*f+p*g*x;break;case"YZX":this._x=p*d*f+h*g*x,this._y=h*g*f+p*d*x,this._z=h*d*x-p*g*f,this._w=h*d*f-p*g*x;break;case"XZY":this._x=p*d*f-h*g*x,this._y=h*g*f-p*d*x,this._z=h*d*x+p*g*f,this._w=h*d*f+p*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],d=e[6],f=e[10],p=n+a+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(d-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,a),f=Math.sin((1-e)*d)/h,p=Math.sin(e*d)/h;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*d,this.y=n+c*d+a*h-r*f,this.z=s+c*f+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new Q,Qc=new Sn,Jt=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],f=n[7],p=n[2],g=n[5],x=n[8],S=s[0],y=s[3],m=s[6],R=s[1],w=s[4],b=s[7],L=s[2],U=s[5],k=s[8];return r[0]=o*S+a*R+c*L,r[3]=o*y+a*w+c*U,r[6]=o*m+a*b+c*k,r[1]=h*S+d*R+f*L,r[4]=h*y+d*w+f*U,r[7]=h*m+d*b+f*k,r[2]=p*S+g*R+x*L,r[5]=p*y+g*w+x*U,r[8]=p*m+g*b+x*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=d*o-a*h,p=a*c-d*r,g=h*r-o*c,x=e*f+n*p+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=f*S,t[1]=(s*h-d*n)*S,t[2]=(a*n-s*o)*S,t[3]=p*S,t[4]=(d*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=g*S,t[7]=(n*c-h*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(il.makeScale(t,e)),this}rotate(t){return this.premultiply(il.makeRotation(-t)),this}translate(t,e){return this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new Jt;function nc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){let i=sr("canvas");return i.style.display="block",i}var th={};function us(i){i in th||(th[i]=!0,console.warn(i))}function fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var re=ad();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=sr("canvas")),Yi.width=t.width,Yi.height=t.height;let s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,fs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sl(s[o].image)):r.push(sl(s[o]))}else r=sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,rl=new Q,je=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=Rn,o=yi,a=bn,c=Dn,h=i.DEFAULT_ANISOTROPY,d=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Bi(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Wl;je.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],f=c[8],p=c[1],g=c[5],x=c[9],S=c[2],y=c[6],m=c[10];if(Math.abs(d-p)<.01&&Math.abs(f-S)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+S)<.1&&Math.abs(x+y)<.1&&Math.abs(h+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,b=(g+1)/2,L=(m+1)/2,U=(d+p)/4,k=(f+S)/4,B=(x+y)/4;return w>b&&w>L?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=U/n,r=k/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=U/s,r=B/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=k/r,s=B/r),this.set(n,s,r,e),this}let R=Math.sqrt((y-x)*(y-x)+(f-S)*(f-S)+(p-d)*(p-d));return Math.abs(R)<.001&&(R=1),this.x=(y-x)/R,this.y=(f-S)/R,this.z=(p-d)/R,this.w=Math.acos((h+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new je(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Yr.subVectors(this.max,Hs),Zi.subVectors(t.a,Hs),$i.subVectors(t.b,Hs),Ji.subVectors(t.c,Hs),ni.subVectors($i,Zi),ii.subVectors(Ji,$i),bi.subVectors(Zi,Ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-bi.z,bi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,bi.z,0,-bi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-bi.y,bi.x,0];return!ol(e,Zi,$i,Ji,Yr)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,Zi,$i,Ji,Yr))?!1:(Zr.crossVectors(ni,ii),e=[Zr.x,Zr.y,Zr.z],ol(e,Zi,$i,Ji,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],wn=new Q,qr=new Fn,Zi=new Q,$i=new Q,Ji=new Q,ni=new Q,ii=new Q,bi=new Q,Hs=new Q,Yr=new Q,Zr=new Q,wi=new Q;function ol(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=t.dot(wi),h=e.dot(wi),d=n.dot(wi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var hd=new Fn,Ws=new Q,al=new Q,ui=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(al)),this.expandByPoint(Ws.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gn=new Q,ll=new Q,$r=new Q,si=new Q,cl=new Q,Jr=new Q,hl=new Q,ds=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ll.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),si.copy(this.origin).sub(ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot($r),a=si.dot(this.direction),c=-si.dot($r),h=si.lengthSq(),d=Math.abs(1-o*o),f,p,g,x;if(d>0)if(f=o*c-a,p=o*a-c,x=r*d,f>=0)if(p>=-x)if(p<=x){let S=1/d;f*=S,p*=S,g=f*(f+o*p+2*a)+p*(o*f+p+2*c)+h}else p=r,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+h;else p=-r,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+h;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+p*(p+2*c)+h):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),g=p*(p+2*c)+h):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+p*(p+2*c)+h);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ll).addScaledVector($r,p),g}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),d>=0?(r=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){cl.subVectors(e,t),Jr.subVectors(n,t),hl.crossVectors(cl,Jr);let o=this.direction.dot(hl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);let c=a*this.direction.dot(Jr.crossVectors(si,Jr));if(c<0)return null;let h=a*this.direction.dot(cl.cross(si));if(h<0||c+h>o)return null;let d=-a*si.dot(hl);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,c,h,d,f,p,g,x,S,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,d,f,p,g,x,S,y)}set(t,e,n,s,r,o,a,c,h,d,f,p,g,x,S,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=d,m[10]=f,m[14]=p,m[3]=g,m[7]=x,m[11]=S,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*d,g=o*f,x=a*d,S=a*f;e[0]=c*d,e[4]=-c*f,e[8]=h,e[1]=g+x*h,e[5]=p-S*h,e[9]=-a*c,e[2]=S-p*h,e[6]=x+g*h,e[10]=o*c}else if(t.order==="YXZ"){let p=c*d,g=c*f,x=h*d,S=h*f;e[0]=p+S*a,e[4]=x*a-g,e[8]=o*h,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=g*a-x,e[6]=S+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*d,g=c*f,x=h*d,S=h*f;e[0]=p-S*a,e[4]=-o*f,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*d,e[9]=S-p*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*d,g=o*f,x=a*d,S=a*f;e[0]=c*d,e[4]=x*h-g,e[8]=p*h+S,e[1]=c*f,e[5]=S*h+p,e[9]=g*h-x,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*h,x=a*c,S=a*h;e[0]=c*d,e[4]=S-p*f,e[8]=x*f+g,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=g*f+x,e[10]=p-S*f}else if(t.order==="XZY"){let p=o*c,g=o*h,x=a*c,S=a*h;e[0]=c*d,e[4]=-f,e[8]=h*d,e[1]=p*f+S,e[5]=o*d,e[9]=g*f-x,e[2]=x*f-g,e[6]=a*d,e[10]=S*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ri.crossVectors(n,cn),ri.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ri.crossVectors(n,cn)),ri.normalize(),jr.crossVectors(cn,ri),s[0]=ri.x,s[4]=jr.x,s[8]=cn.x,s[1]=ri.y,s[5]=jr.y,s[9]=cn.y,s[2]=ri.z,s[6]=jr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],f=n[5],p=n[9],g=n[13],x=n[2],S=n[6],y=n[10],m=n[14],R=n[3],w=n[7],b=n[11],L=n[15],U=s[0],k=s[4],B=s[8],I=s[12],P=s[1],Y=s[5],J=s[9],j=s[13],at=s[2],rt=s[6],K=s[10],ut=s[14],Z=s[3],dt=s[7],$=s[11],ot=s[15];return r[0]=o*U+a*P+c*at+h*Z,r[4]=o*k+a*Y+c*rt+h*dt,r[8]=o*B+a*J+c*K+h*$,r[12]=o*I+a*j+c*ut+h*ot,r[1]=d*U+f*P+p*at+g*Z,r[5]=d*k+f*Y+p*rt+g*dt,r[9]=d*B+f*J+p*K+g*$,r[13]=d*I+f*j+p*ut+g*ot,r[2]=x*U+S*P+y*at+m*Z,r[6]=x*k+S*Y+y*rt+m*dt,r[10]=x*B+S*J+y*K+m*$,r[14]=x*I+S*j+y*ut+m*ot,r[3]=R*U+w*P+b*at+L*Z,r[7]=R*k+w*Y+b*rt+L*dt,r[11]=R*B+w*J+b*K+L*$,r[15]=R*I+w*j+b*ut+L*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],d=t[2],f=t[6],p=t[10],g=t[14],x=t[3],S=t[7],y=t[11],m=t[15];return x*(+r*c*f-s*h*f-r*a*p+n*h*p+s*a*g-n*c*g)+S*(+e*c*g-e*h*p+r*o*p-s*o*g+s*h*d-r*c*d)+y*(+e*h*f-e*a*g-r*o*f+n*o*g+r*a*d-n*h*d)+m*(-s*a*d-e*c*f+e*a*p+s*o*f-n*o*p+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=t[9],p=t[10],g=t[11],x=t[12],S=t[13],y=t[14],m=t[15],R=f*y*h-S*p*h+S*c*g-a*y*g-f*c*m+a*p*m,w=x*p*h-d*y*h-x*c*g+o*y*g+d*c*m-o*p*m,b=d*S*h-x*f*h+x*a*g-o*S*g-d*a*m+o*f*m,L=x*f*c-d*S*c-x*a*p+o*S*p+d*a*y-o*f*y,U=e*R+n*w+s*b+r*L;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=R*k,t[1]=(S*p*r-f*y*r-S*s*g+n*y*g+f*s*m-n*p*m)*k,t[2]=(a*y*r-S*c*r+S*s*h-n*y*h-a*s*m+n*c*m)*k,t[3]=(f*c*r-a*p*r-f*s*h+n*p*h+a*s*g-n*c*g)*k,t[4]=w*k,t[5]=(d*y*r-x*p*r+x*s*g-e*y*g-d*s*m+e*p*m)*k,t[6]=(x*c*r-o*y*r-x*s*h+e*y*h+o*s*m-e*c*m)*k,t[7]=(o*p*r-d*c*r+d*s*h-e*p*h-o*s*g+e*c*g)*k,t[8]=b*k,t[9]=(x*f*r-d*S*r-x*n*g+e*S*g+d*n*m-e*f*m)*k,t[10]=(o*S*r-x*a*r+x*n*h-e*S*h-o*n*m+e*a*m)*k,t[11]=(d*a*r-o*f*r-d*n*h+e*f*h+o*n*g-e*a*g)*k,t[12]=L*k,t[13]=(d*S*s-x*f*s+x*n*p-e*S*p-d*n*y+e*f*y)*k,t[14]=(x*a*s-o*S*s-x*n*c+e*S*c+o*n*y-e*a*y)*k,t[15]=(o*f*s-d*a*s+d*n*c-e*f*c-o*n*p+e*a*p)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,d=o+o,f=a+a,p=r*h,g=r*d,x=r*f,S=o*d,y=o*f,m=a*f,R=c*h,w=c*d,b=c*f,L=n.x,U=n.y,k=n.z;return s[0]=(1-(S+m))*L,s[1]=(g+b)*L,s[2]=(x-w)*L,s[3]=0,s[4]=(g-b)*U,s[5]=(1-(p+m))*U,s[6]=(y+R)*U,s[7]=0,s[8]=(x+w)*k,s[9]=(y-R)*k,s[10]=(1-(p+S))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let h=1/r,d=1/o,f=1/a;return En.elements[0]*=h,En.elements[1]*=h,En.elements[2]*=h,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=An,c=!1){let h=this.elements,d=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),g=(n+s)/(n-s),x,S;if(c)x=r/(o-r),S=o*r/(o-r);else if(a===An)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===ir)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=f,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,c=!1){let h=this.elements,d=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),g=-(n+s)/(n-s),x,S;if(c)x=1/(o-r),S=o/(o-r);else if(a===An)x=-2/(o-r),S=-(o+r)/(o-r);else if(a===ir)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=f,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new Q,En=new pe,ud=new Q(0,0,0),fd=new Q(1,1,1),ri=new Q,jr=new Q,cn=new Q,ih=new pe,sh=new Sn,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],f=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,rh=new Q,Ki=new Sn,Hn=new pe,Kr=new Q,Xs=new Q,pd=new Q,md=new Sn,oh=new Q(1,0,0),ah=new Q(0,1,0),lh=new Q(0,0,1),ch={type:"added"},gd={type:"removed"},Qi={type:"childadded",child:null},ul={type:"childremoved",child:null},Xe=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new Cn,n=new Sn,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Xs,Kr,this.up):Hn.lookAt(Kr,Xs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),d=o(t.images),f=o(t.shapes),p=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new Q(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new Q,Wn=new Q,fl=new Q,Xn=new Q,ts=new Q,es=new Q,hh=new Q,dl=new Q,pl=new Q,ml=new Q,gl=new le,_l=new le,xl=new le,li=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Wn.subVectors(n,e),fl.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(Wn),c=Tn.dot(fl),h=Wn.dot(Wn),d=Wn.dot(fl),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,g=(h*c-a*d)*p,x=(o*d-a*c)*p;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return gl.setScalar(0),_l.setScalar(0),xl.setScalar(0),gl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gl,r.x),o.addScaledVector(_l,r.y),o.addScaledVector(xl,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Wn.subVectors(t,e),Tn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Tn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,n),es.subVectors(r,n),dl.subVectors(t,n);let c=ts.dot(dl),h=es.dot(dl);if(c<=0&&h<=0)return e.copy(n);pl.subVectors(t,s);let d=ts.dot(pl),f=es.dot(pl);if(d>=0&&f<=d)return e.copy(s);let p=c*f-d*h;if(p<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ts,o);ml.subVectors(t,r);let g=ts.dot(ml),x=es.dot(ml);if(x>=0&&g<=x)return e.copy(r);let S=g*h-c*x;if(S<=0&&h>=0&&x<=0)return a=h/(h-x),e.copy(n).addScaledVector(es,a);let y=d*x-g*f;if(y<=0&&f-d>=0&&g-x>=0)return hh.subVectors(r,s),a=(f-d)/(f-d+(g-x)),e.copy(s).addScaledVector(hh,a);let m=1/(y+S+p);return o=S*m,a=p*m,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ec(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yl(o,r,t+1/3),this.g=yl(o,r,t),this.b=yl(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return re.workingToColorSpace(We.copy(this),t),Math.round(Kt(We.r*255,0,255))*65536+Math.round(Kt(We.g*255,0,255))*256+Math.round(Kt(We.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,d=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ke){re.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Qr);let n=Ks(oi.h,Qr.h,e),s=Ks(oi.s,Qr.s,e),r=Ks(oi.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Qt;Qt.NAMES=du;var _d=0,fi=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ri,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=_o,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},In=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new Q,to=new Nt,xd=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}};var ar=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},yd=0,vn=new pe,vl=new Xe,ns=new Q,hn=new Fn,qs=new Fn,Fe=new Q,Ie=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nc(t)?lr:ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(hn.min,qs.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,qs.max),hn.expandByPoint(Fe)):(hn.expandByPoint(qs.min),hn.expandByPoint(qs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Fe.fromBufferAttribute(a,h),c&&(ns.fromBufferAttribute(t,h),Fe.add(ns)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new Q,c[B]=new Q;let h=new Q,d=new Q,f=new Q,p=new Nt,g=new Nt,x=new Nt,S=new Q,y=new Q;function m(B,I,P){h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,P),p.fromBufferAttribute(r,B),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,P),d.sub(h),f.sub(h),g.sub(p),x.sub(p);let Y=1/(g.x*x.y-x.x*g.y);isFinite(Y)&&(S.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(Y),y.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(Y),a[B].add(S),a[I].add(S),a[P].add(S),c[B].add(y),c[I].add(y),c[P].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let B=0,I=R.length;B<I;++B){let P=R[B],Y=P.start,J=P.count;for(let j=Y,at=Y+J;j<at;j+=3)m(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let w=new Q,b=new Q,L=new Q,U=new Q;function k(B){L.fromBufferAttribute(s,B),U.copy(L);let I=a[B];w.copy(I),w.sub(L.multiplyScalar(L.dot(I))).normalize(),b.crossVectors(U,I);let Y=b.dot(c[B])<0?-1:1;o.setXYZW(B,w.x,w.y,w.z,Y)}for(let B=0,I=R.length;B<I;++B){let P=R[B],Y=P.start,J=P.count;for(let j=Y,at=Y+J;j<at;j+=3)k(t.getX(j+0)),k(t.getX(j+1)),k(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,h=new Q,d=new Q,f=new Q;if(t)for(let p=0,g=t.count;p<g;p+=3){let x=t.getX(p+0),S=t.getX(p+1),y=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,y),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),a.add(d),c.add(d),h.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let h=a.array,d=a.itemSize,f=a.normalized,p=new h.constructor(c.length*d),g=0,x=0;for(let S=0,y=c.length;S<y;S++){a.isInterleavedBufferAttribute?g=c[S]*a.data.stride+a.offset:g=c[S]*d;for(let m=0;m<d;m++)p[x++]=h[g++]}return new nn(p,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let d=0,f=h.length;d<f;d++){let p=h[d],g=t(p,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let f=0,p=h.length;f<p;f++){let g=h[f];d.push(g.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],f=r[h];for(let p=0,g=f.length;p<g;p++)d.push(f[p].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uh=new pe,Ei=new ds,eo=new ui,fh=new Q,no=new Q,io=new Q,so=new Q,Ml=new Q,ro=new Q,dh=new Q,oo=new Q,Ae=class extends Xe{constructor(t=new Ie,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let d=a[c],f=r[c];d!==0&&(Ml.fromBufferAttribute(f,t),o?ro.addScaledVector(Ml,d):ro.addScaledVector(Ml.sub(e),d))}e.add(ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(eo.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(eo,fh)===null||Ei.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let y=p[x],m=o[y.materialIndex],R=Math.max(y.start,g.start),w=Math.min(a.count,Math.min(y.start+y.count,g.start+g.count));for(let b=R,L=w;b<L;b+=3){let U=a.getX(b),k=a.getX(b+1),B=a.getX(b+2);s=ao(this,m,t,n,h,d,f,U,k,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(a.count,g.start+g.count);for(let y=x,m=S;y<m;y+=3){let R=a.getX(y),w=a.getX(y+1),b=a.getX(y+2);s=ao(this,o,t,n,h,d,f,R,w,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let y=p[x],m=o[y.materialIndex],R=Math.max(y.start,g.start),w=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let b=R,L=w;b<L;b+=3){let U=b,k=b+1,B=b+2;s=ao(this,m,t,n,h,d,f,U,k,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let y=x,m=S;y<m;y+=3){let R=y,w=y+1,b=y+2;s=ao(this,o,t,n,h,d,f,R,w,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function vd(i,t,e,n,s,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zn,a),c===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(oo);return h<e.near||h>e.far?null:{distance:h,point:oo.clone(),object:i}}function ao(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,no),i.getVertexPosition(c,io),i.getVertexPosition(h,so);let d=vd(i,t,e,n,no,io,so,dh);if(d){let f=new Q;li.getBarycoord(dh,no,io,so,f),s&&(d.uv=li.getInterpolatedAttribute(s,a,c,h,f,new Nt)),r&&(d.uv1=li.getInterpolatedAttribute(r,a,c,h,f,new Nt)),o&&(d.normal=li.getInterpolatedAttribute(o,a,c,h,f,new Q),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:c,c:h,normal:new Q,materialIndex:0};li.getNormal(no,io,so,p.normal),d.face=p,d.barycoord=f}return d}var di=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],d=[],f=[],p=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function x(S,y,m,R,w,b,L,U,k,B,I){let P=b/k,Y=L/B,J=b/2,j=L/2,at=U/2,rt=k+1,K=B+1,ut=0,Z=0,dt=new Q;for(let $=0;$<K;$++){let ot=$*Y-j;for(let ct=0;ct<rt;ct++){let Rt=ct*P-J;dt[S]=Rt*R,dt[y]=ot*w,dt[m]=at,h.push(dt.x,dt.y,dt.z),dt[S]=0,dt[y]=0,dt[m]=U>0?1:-1,d.push(dt.x,dt.y,dt.z),f.push(ct/k),f.push(1-$/B),ut+=1}}for(let $=0;$<B;$++)for(let ot=0;ot<k;ot++){let ct=p+ot+rt*$,Rt=p+ot+rt*($+1),Dt=p+(ot+1)+rt*($+1),bt=p+(ot+1)+rt*$;c.push(ct,Rt,bt),c.push(Rt,Dt,bt),Z+=6}a.addGroup(g,Z,I),g+=Z,p+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ic(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var pu={clone:ki,merge:qe},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},cr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new Q,ph=new Nt,mh=new Nt,ze=class extends cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},is=-90,ss=1,bo=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new ze(is,ss,t,e);r.layers=this.layers,this.add(r);let o=new ze(is,ss,t,e);o.layers=this.layers,this.add(o);let a=new ze(is,ss,t,e);a.layers=this.layers,this.add(a);let c=new ze(is,ss,t,e);c.layers=this.layers,this.add(c);let h=new ze(is,ss,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,d]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,p,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},hr=class extends je{constructor(t=[],e=Fi,n,s,r,o,a,c,h,d){super(t,e,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Jn});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Rn),new bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oe=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},wd={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let S of t.hand.values()){let y=e.getJointPose(S,n),m=this._getHandJoint(h,S);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=d.position.distanceTo(f.position),g=.02,x=.005;h.inputState.pinching&&p>g+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=g-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ur=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Eo=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,h=sn,d=sn,f,p){super(null,o,a,c,h,d,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new pe,gh=new pe,lo=[],_h=new Fn,Ed=new pe,Ys=new Ae,Zs=new ui,dr=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),_h.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(_h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Zs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),gh.multiplyMatrices(n,rs),Ys.matrixWorld=gh,Ys.raycast(t,lo);for(let o=0,a=lo.length;o<a;o++){let c=lo[o];c.instanceId=r,c.object=this,e.push(c)}lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,ra,Ln));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new Q,Td=new Q,Ad=new Jt,Mn=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new ui,Rd=new Nt(.5,.5),co=new Q,ms=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],d=r[4],f=r[5],p=r[6],g=r[7],x=r[8],S=r[9],y=r[10],m=r[11],R=r[12],w=r[13],b=r[14],L=r[15];if(s[0].setComponents(h-o,g-d,m-x,L-R).normalize(),s[1].setComponents(h+o,g+d,m+x,L+R).normalize(),s[2].setComponents(h+a,g+f,m+S,L+w).normalize(),s[3].setComponents(h-a,g-f,m-S,L-w).normalize(),n)s[4].setComponents(c,p,y,b).normalize(),s[5].setComponents(h-c,g-p,m-y,L-b).normalize();else if(s[4].setComponents(h-c,g-p,m-y,L-b).normalize(),e===An)s[5].setComponents(h+c,g+p,m+y,L+b).normalize();else if(e===ir)s[5].setComponents(c,p,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);let e=Rd.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pi=class extends je{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},pr=class extends je{constructor(t,e,n=vi,s,r,o,a=sn,c=sn,h,d=cs,f=1){if(d!==cs&&d!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var $n=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],p=[],g=[],x=0,S=[],y=n/2,m=0;R(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(g,2));function R(){let b=new Q,L=new Q,U=0,k=(e-t)/n;for(let B=0;B<=r;B++){let I=[],P=B/r,Y=P*(e-t)+t;for(let J=0;J<=s;J++){let j=J/s,at=j*c+a,rt=Math.sin(at),K=Math.cos(at);L.x=Y*rt,L.y=-P*n+y,L.z=Y*K,f.push(L.x,L.y,L.z),b.set(rt,k,K).normalize(),p.push(b.x,b.y,b.z),g.push(j,1-P),I.push(x++)}S.push(I)}for(let B=0;B<s;B++)for(let I=0;I<r;I++){let P=S[I][B],Y=S[I+1][B],J=S[I+1][B+1],j=S[I][B+1];(t>0||I!==0)&&(d.push(P,Y,j),U+=3),(e>0||I!==r-1)&&(d.push(Y,J,j),U+=3)}h.addGroup(m,U,0),m+=U}function w(b){let L=x,U=new Nt,k=new Q,B=0,I=b===!0?t:e,P=b===!0?1:-1;for(let J=1;J<=s;J++)f.push(0,y*P,0),p.push(0,P,0),g.push(.5,.5),x++;let Y=x;for(let J=0;J<=s;J++){let at=J/s*c+a,rt=Math.cos(at),K=Math.sin(at);k.x=I*K,k.y=y*P,k.z=I*rt,f.push(k.x,k.y,k.z),p.push(0,P,0),U.x=rt*.5+.5,U.y=K*.5*P+.5,g.push(U.x,U.y),x++}for(let J=0;J<s;J++){let j=L+J,at=Y+J;b===!0?d.push(at,at+1,j):d.push(at+1,at,j),B+=3}h.addGroup(m,B,b===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var To=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(R){let w=new Q,b=new Q,L=new Q;for(let U=0;U<e.length;U+=3)g(e[U+0],w),g(e[U+1],b),g(e[U+2],L),c(w,b,L,R)}function c(R,w,b,L){let U=L+1,k=[];for(let B=0;B<=U;B++){k[B]=[];let I=R.clone().lerp(b,B/U),P=w.clone().lerp(b,B/U),Y=U-B;for(let J=0;J<=Y;J++)J===0&&B===U?k[B][J]=I:k[B][J]=I.clone().lerp(P,J/Y)}for(let B=0;B<U;B++)for(let I=0;I<2*(U-B)-1;I++){let P=Math.floor(I/2);I%2===0?(p(k[B][P+1]),p(k[B+1][P]),p(k[B][P])):(p(k[B][P+1]),p(k[B+1][P+1]),p(k[B+1][P]))}}function h(R){let w=new Q;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(R),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function d(){let R=new Q;for(let w=0;w<r.length;w+=3){R.x=r[w+0],R.y=r[w+1],R.z=r[w+2];let b=y(R)/2/Math.PI+.5,L=m(R)/Math.PI+.5;o.push(b,1-L)}x(),f()}function f(){for(let R=0;R<o.length;R+=6){let w=o[R+0],b=o[R+2],L=o[R+4],U=Math.max(w,b,L),k=Math.min(w,b,L);U>.9&&k<.1&&(w<.2&&(o[R+0]+=1),b<.2&&(o[R+2]+=1),L<.2&&(o[R+4]+=1))}}function p(R){r.push(R.x,R.y,R.z)}function g(R,w){let b=R*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function x(){let R=new Q,w=new Q,b=new Q,L=new Q,U=new Nt,k=new Nt,B=new Nt;for(let I=0,P=0;I<r.length;I+=9,P+=6){R.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),U.set(o[P+0],o[P+1]),k.set(o[P+2],o[P+3]),B.set(o[P+4],o[P+5]),L.copy(R).add(w).add(b).divideScalar(3);let Y=y(L);S(U,P+0,R,Y),S(k,P+2,w,Y),S(B,P+4,b,Y)}}function S(R,w,b,L){L<0&&R.x===1&&(o[w]=R.x-1),b.x===0&&b.z===0&&(o[w]=L/2/Math.PI+.5)}function y(R){return Math.atan2(R.z,-R.x)}function m(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},gr=class i extends To{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Nt:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],o=[],a=new Q,c=new pe;for(let g=0;g<=t;g++){let x=g/t;s[g]=this.getTangentAt(x,new Q)}r[0]=new Q,o[0]=new Q;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Kt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Kt(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},gs=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,g=h-this.aY;c=p*d-g*f+this.aX,h=p*f+g*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ao=class extends gs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,d,f){let p=(o-r)/h-(a-r)/(h+d)+(a-o)/d,g=(a-o)/d-(c-o)/(d+f)+(c-a)/f;p*=d,g*=d,s(o,a,p,g)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ho=new Q,bl=new sc,wl=new sc,El=new sc,Di=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),h=ho);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ho),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(f),g),S=Math.pow(f.distanceToSquared(p),g),y=Math.pow(p.distanceToSquared(d),g);S<1e-4&&(S=1),x<1e-4&&(x=S),y<1e-4&&(y=S),bl.initNonuniformCatmullRom(h.x,f.x,p.x,d.x,x,S,y),wl.initNonuniformCatmullRom(h.y,f.y,p.y,d.y,x,S,y),El.initNonuniformCatmullRom(h.z,f.z,p.z,d.z,x,S,y)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(h.x,f.x,p.x,d.x,this.tension),wl.initCatmullRom(h.y,f.y,p.y,d.y,this.tension),El.initCatmullRom(h.z,f.z,p.z,d.z,this.tension));return n.set(bl.calc(c),wl.calc(c),El.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Cd(i,t){let e=1-i;return e*e*t}function Id(i,t){return 2*(1-i)*i*t}function Pd(i,t){return i*i*t}function Qs(i,t,e,n){return Cd(i,t)+Id(i,e)+Pd(i,n)}function Dd(i,t){let e=1-i;return e*e*e*t}function Ld(i,t){let e=1-i;return 3*e*e*i*t}function Ud(i,t){return 3*(1-i)*i*i*t}function Nd(i,t){return i*i*i*t}function tr(i,t,e,n,s){return Dd(i,t)+Ld(i,e)+Ud(i,n)+Nd(i,s)}var _r=class extends un{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends un{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xr=class extends un{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends un{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends un{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends un{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(xh(a,c.x,h.x,d.x,f.x),xh(a,c.y,h.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Io=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Di,CubicBezierCurve:_r,CubicBezierCurve3:Ro,EllipseCurve:gs,LineCurve:xr,LineCurve3:Co,QuadraticBezierCurve:yr,QuadraticBezierCurve3:vr,SplineCurve:Mr}),Po=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Io[s.type]().fromJSON(s))}return this}},Sr=class extends Po{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xr(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _r(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new gs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_s=class extends Sr{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sr().fromJSON(s))}return this}};function Fd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=mu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(n&&(r=Vd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let d=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let g=i[p],x=i[p+1];g<a&&(a=g),x<c&&(c=x),g>d&&(d=g),x>f&&(f=x)}h=Math.max(d-a,f-c),h=h!==0?32767/h:0}return br(r,o,e,a,c,h,0),o}function mu(i,t,e,n,s){let r;if(s===Kd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=yh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=yh(o/n|0,i[o],i[o+1],r);return r&&xs(r,r.next)&&(Er(r),r=r.next),r}function Li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xs(e,e.next)||be(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?Bd(i,n,s,r):Od(i)){t.push(c.i,i.i,h.i),Er(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=kd(Li(i),t),br(i,t,e,n,s,r,2)):o===2&&zd(i,t,e,n,s,r):br(Li(i),t,e,n,s,r,1);break}}}function Od(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,d=Math.min(s,r,o),f=Math.min(a,c,h),p=Math.max(s,r,o),g=Math.max(a,c,h),x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=p&&x.y>=f&&x.y<=g&&Js(s,a,r,c,o,h,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Bd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,d=s.y,f=r.y,p=o.y,g=Math.min(a,c,h),x=Math.min(d,f,p),S=Math.max(a,c,h),y=Math.max(d,f,p),m=Ll(g,x,t,e,n),R=Ll(S,y,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=m&&b&&b.z<=R;){if(w.x>=g&&w.x<=S&&w.y>=x&&w.y<=y&&w!==s&&w!==o&&Js(a,d,c,f,h,p,w.x,w.y)&&be(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=g&&b.x<=S&&b.y>=x&&b.y<=y&&b!==s&&b!==o&&Js(a,d,c,f,h,p,b.x,b.y)&&be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=m;){if(w.x>=g&&w.x<=S&&w.y>=x&&w.y<=y&&w!==s&&w!==o&&Js(a,d,c,f,h,p,w.x,w.y)&&be(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=R;){if(b.x>=g&&b.x<=S&&b.y>=x&&b.y<=y&&b!==s&&b!==o&&Js(a,d,c,f,h,p,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xs(n,s)&&_u(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return Li(e)}function zd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let c=xu(o,a);o=Li(o,o.next),c=Li(c,c.next),br(o,t,e,n,s,r,0),br(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=mu(i,a,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Zd(h))}s.sort(Gd);for(let r=0;r<s.length;r++)e=Hd(s[r],e);return e}function Gd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hd(i,t){let e=Wd(i,t);if(!e)return t;let n=xu(e,i);return Li(n,n.next),Li(e,e.next)}function Wd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(xs(i,e))return e;do{if(xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,h=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&gu(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(f<d||f===d&&(e.x>o.x||e.x===o.x&&Xd(o,e)))&&(o=e,d=f)}e=e.next}while(e!==a);return o}function Xd(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function qd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Js(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&gu(i,t,e,n,s,r,o,a)}function $d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jd(i,t)&&(wr(i,t)&&wr(t,i)&&jd(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||xs(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xs(i,t){return i.x===t.x&&i.y===t.y}function _u(i,t,e,n){let s=fo(be(i,t,e)),r=fo(be(i,t,n)),o=fo(be(e,n,i)),a=fo(be(e,n,t));return!!(s!==r&&o!==a||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||o===0&&uo(e,i,n)||a===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function Jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function jd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){let e=Ul(i.i,i.x,i.y),n=Ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yh(i,t,e,n){let s=Ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nl=class{static triangulate(t,e,n=2){return Fd(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vh(t),Mh(n,t);let o=t.length;e.forEach(vh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Mh(n,e[c]);let a=Nl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Tr=class i extends Ie{constructor(t=new _s([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Qd,w,b=!1,L,U,k,B;m&&(w=m.getSpacedPoints(d),b=!0,p=!1,L=m.computeFrenetFrames(d,!1),U=new Q,k=new Q,B=new Q),p||(y=0,g=0,x=0,S=0);let I=a.extractPoints(h),P=I.shape,Y=I.holes;if(!qn.isClockWise(P)){P=P.reverse();for(let lt=0,nt=Y.length;lt<nt;lt++){let tt=Y[lt];qn.isClockWise(tt)&&(Y[lt]=tt.reverse())}}function j(lt){let tt=10000000000000001e-36,ht=lt[0];for(let _t=1;_t<=lt.length;_t++){let vt=_t%lt.length,At=lt[vt],It=At.x-ht.x,Ft=At.y-ht.y,G=It*It+Ft*Ft,C=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(ht.x),Math.abs(ht.y)),it=tt*C*C;if(G<=it){lt.splice(vt,1),_t--;continue}ht=At}}j(P),Y.forEach(j);let at=Y.length,rt=P;for(let lt=0;lt<at;lt++){let nt=Y[lt];P=P.concat(nt)}function K(lt,nt,tt){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(nt,tt)}let ut=P.length;function Z(lt,nt,tt){let ht,_t,vt,At=lt.x-nt.x,It=lt.y-nt.y,Ft=tt.x-lt.x,G=tt.y-lt.y,C=At*At+It*It,it=At*G-It*Ft;if(Math.abs(it)>Number.EPSILON){let Mt=Math.sqrt(C),Ct=Math.sqrt(Ft*Ft+G*G),Tt=nt.x-It/Mt,zt=nt.y+At/Mt,Lt=tt.x-G/Ct,E=tt.y+Ft/Ct,l=((Lt-Tt)*G-(E-zt)*Ft)/(At*G-It*Ft);ht=Tt+At*l-lt.x,_t=zt+It*l-lt.y;let u=ht*ht+_t*_t;if(u<=2)return new Nt(ht,_t);vt=Math.sqrt(u/2)}else{let Mt=!1;At>Number.EPSILON?Ft>Number.EPSILON&&(Mt=!0):At<-Number.EPSILON?Ft<-Number.EPSILON&&(Mt=!0):Math.sign(It)===Math.sign(G)&&(Mt=!0),Mt?(ht=-It,_t=At,vt=Math.sqrt(C)):(ht=At,_t=It,vt=Math.sqrt(C/2))}return new Nt(ht/vt,_t/vt)}let dt=[];for(let lt=0,nt=rt.length,tt=nt-1,ht=lt+1;lt<nt;lt++,tt++,ht++)tt===nt&&(tt=0),ht===nt&&(ht=0),dt[lt]=Z(rt[lt],rt[tt],rt[ht]);let $=[],ot,ct=dt.concat();for(let lt=0,nt=at;lt<nt;lt++){let tt=Y[lt];ot=[];for(let ht=0,_t=tt.length,vt=_t-1,At=ht+1;ht<_t;ht++,vt++,At++)vt===_t&&(vt=0),At===_t&&(At=0),ot[ht]=Z(tt[ht],tt[vt],tt[At]);$.push(ot),ct=ct.concat(ot)}let Rt;if(y===0)Rt=qn.triangulateShape(rt,Y);else{let lt=[],nt=[];for(let tt=0;tt<y;tt++){let ht=tt/y,_t=g*Math.cos(ht*Math.PI/2),vt=x*Math.sin(ht*Math.PI/2)+S;for(let At=0,It=rt.length;At<It;At++){let Ft=K(rt[At],dt[At],vt);mt(Ft.x,Ft.y,-_t),ht===0&&lt.push(Ft)}for(let At=0,It=at;At<It;At++){let Ft=Y[At];ot=$[At];let G=[];for(let C=0,it=Ft.length;C<it;C++){let Mt=K(Ft[C],ot[C],vt);mt(Mt.x,Mt.y,-_t),ht===0&&G.push(Mt)}ht===0&&nt.push(G)}}Rt=qn.triangulateShape(lt,nt)}let Dt=Rt.length,bt=x+S;for(let lt=0;lt<ut;lt++){let nt=p?K(P[lt],ct[lt],bt):P[lt];b?(k.copy(L.normals[0]).multiplyScalar(nt.x),U.copy(L.binormals[0]).multiplyScalar(nt.y),B.copy(w[0]).add(k).add(U),mt(B.x,B.y,B.z)):mt(nt.x,nt.y,0)}for(let lt=1;lt<=d;lt++)for(let nt=0;nt<ut;nt++){let tt=p?K(P[nt],ct[nt],bt):P[nt];b?(k.copy(L.normals[lt]).multiplyScalar(tt.x),U.copy(L.binormals[lt]).multiplyScalar(tt.y),B.copy(w[lt]).add(k).add(U),mt(B.x,B.y,B.z)):mt(tt.x,tt.y,f/d*lt)}for(let lt=y-1;lt>=0;lt--){let nt=lt/y,tt=g*Math.cos(nt*Math.PI/2),ht=x*Math.sin(nt*Math.PI/2)+S;for(let _t=0,vt=rt.length;_t<vt;_t++){let At=K(rt[_t],dt[_t],ht);mt(At.x,At.y,f+tt)}for(let _t=0,vt=Y.length;_t<vt;_t++){let At=Y[_t];ot=$[_t];for(let It=0,Ft=At.length;It<Ft;It++){let G=K(At[It],ot[It],ht);b?mt(G.x,G.y+w[d-1].y,w[d-1].x+tt):mt(G.x,G.y,f+tt)}}}T(),X();function T(){let lt=s.length/3;if(p){let nt=0,tt=ut*nt;for(let ht=0;ht<Dt;ht++){let _t=Rt[ht];W(_t[2]+tt,_t[1]+tt,_t[0]+tt)}nt=d+y*2,tt=ut*nt;for(let ht=0;ht<Dt;ht++){let _t=Rt[ht];W(_t[0]+tt,_t[1]+tt,_t[2]+tt)}}else{for(let nt=0;nt<Dt;nt++){let tt=Rt[nt];W(tt[2],tt[1],tt[0])}for(let nt=0;nt<Dt;nt++){let tt=Rt[nt];W(tt[0]+ut*d,tt[1]+ut*d,tt[2]+ut*d)}}n.addGroup(lt,s.length/3-lt,0)}function X(){let lt=s.length/3,nt=0;st(rt,nt),nt+=rt.length;for(let tt=0,ht=Y.length;tt<ht;tt++){let _t=Y[tt];st(_t,nt),nt+=_t.length}n.addGroup(lt,s.length/3-lt,1)}function st(lt,nt){let tt=lt.length;for(;--tt>=0;){let ht=tt,_t=tt-1;_t<0&&(_t=lt.length-1);for(let vt=0,At=d+y*2;vt<At;vt++){let It=ut*vt,Ft=ut*(vt+1),G=nt+ht+It,C=nt+_t+It,it=nt+_t+Ft,Mt=nt+ht+Ft;ft(G,C,it,Mt)}}}function mt(lt,nt,tt){c.push(lt),c.push(nt),c.push(tt)}function W(lt,nt,tt){yt(lt),yt(nt),yt(tt);let ht=s.length/3,_t=R.generateTopUV(n,s,ht-3,ht-2,ht-1);z(_t[0]),z(_t[1]),z(_t[2])}function ft(lt,nt,tt,ht){yt(lt),yt(nt),yt(ht),yt(nt),yt(tt),yt(ht);let _t=s.length/3,vt=R.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);z(vt[0]),z(vt[1]),z(vt[3]),z(vt[1]),z(vt[2]),z(vt[3])}function yt(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function z(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Io[s.type]().fromJSON(s)),new i(n,t.options)}},Qd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new Nt(r,o),new Nt(a,c),new Nt(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],f=t[n*3+2],p=t[s*3],g=t[s*3+1],x=t[s*3+2],S=t[r*3],y=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new Nt(o,1-c),new Nt(h,1-f),new Nt(p,1-x),new Nt(S,1-m)]:[new Nt(a,1-c),new Nt(d,1-f),new Nt(g,1-x),new Nt(y,1-m)]}};function tp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ui=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,f=t/a,p=e/c,g=[],x=[],S=[],y=[];for(let m=0;m<d;m++){let R=m*p-o;for(let w=0;w<h;w++){let b=w*f-r;x.push(b,-R,0),S.push(0,0,1),y.push(w/a),y.push(1-m/c)}}for(let m=0;m<c;m++)for(let R=0;R<a;R++){let w=R+h*m,b=R+h*(m+1),L=R+1+h*(m+1),U=R+1+h*m;g.push(w,b,U),g.push(b,L,U)}this.setIndex(g),this.setAttribute("position",new se(x,3)),this.setAttribute("normal",new se(S,3)),this.setAttribute("uv",new se(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ar=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],d=[],f=t,p=(e-t)/s,g=new Q,x=new Nt;for(let S=0;S<=s;S++){for(let y=0;y<=n;y++){let m=r+y/n*o;g.x=f*Math.cos(m),g.y=f*Math.sin(m),c.push(g.x,g.y,g.z),h.push(0,0,1),x.x=(g.x/e+1)/2,x.y=(g.y/e+1)/2,d.push(x.x,x.y)}f+=p}for(let S=0;S<s;S++){let y=S*(n+1);for(let m=0;m<n;m++){let R=m+y,w=R,b=R+n+1,L=R+n+2,U=R+1;a.push(w,b,U),a.push(b,L,U)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ys=class i extends Ie{constructor(t=new vr(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,c=new Q,h=new Nt,d=new Q,f=[],p=[],g=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(g,2));function S(){for(let w=0;w<e;w++)y(w);y(r===!1?e:0),R(),m()}function y(w){d=t.getPointAt(w/e,d);let b=o.normals[w],L=o.binormals[w];for(let U=0;U<=s;U++){let k=U/s*Math.PI*2,B=Math.sin(k),I=-Math.cos(k);c.x=I*b.x+B*L.x,c.y=I*b.y+B*L.y,c.z=I*b.z+B*L.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let b=1;b<=s;b++){let L=(s+1)*(w-1)+(b-1),U=(s+1)*w+(b-1),k=(s+1)*w+b,B=(s+1)*(w-1)+b;x.push(L,U,B),x.push(U,k,B)}}function R(){for(let w=0;w<=e;w++)for(let b=0;b<=s;b++)h.x=w/e,h.y=b/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var pi=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Do=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function po(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,a=2*e-n;break;case Il:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:o=t,c=2*n-e;break;case Il:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),S=x*x,y=S*x,m=-p*y+2*p*S-p*x,R=(1+p)*y+(-1.5-2*p)*S+(-.5+p)*x+1,w=(-1-g)*y+(1.5+g)*S+.5*x,b=g*y-g*S;for(let L=0;L!==a;++L)r[L]=m*o[d+L]+R*o[h+L]+w*o[c+L]+b*o[f+L];return r}},No=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=(n-e)/(s-e),f=1-d;for(let p=0;p!==a;++p)r[p]=o[h+p]*f+o[c+p]*d;return r}},Fo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ep(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],d=t[a+1];if(h!==d&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,p=f-n,g=f+n;for(let x=0;x!==n;++x){let S=e[f+x];if(S!==e[p+x]||S!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=yo;var mi=class extends fn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=er;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";var ko=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let d=h+a;h!==d;h+=4)Sn.slerpFlat(r,0,o,h-a,o,h,c);return r}},Rr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends fn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=er;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=h.length;f<p;f+=2){let g=h[f],x=h[f+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yu=new Vo,Go=class{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cr=class extends vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tl=new pe,Sh=new Q,bh=new Q,Ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wh=new pe,$s=new Q,Al=new Q,Fl=class extends Ho{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),Al.copy(n.position),Al.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Al),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,n.coordinateSystem,n.reversedDepth)}},Ir=class extends vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pr=class extends cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ol=class extends Ho{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wo=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rc="\\[\\]\\.:\\/",np=new RegExp("["+rc+"]","g"),oc="[^"+rc+"]",ip="[^"+rc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",oc),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],Bl=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Bl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);var Ms=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lr=class extends Un{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ac(i,t,e,n){let s=hp(n);switch(e){case $l:return i*t;case ra:return i*t/s.components*s.byteLength;case oa:return i*t/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case aa:return i*t*2/s.components*s.byteLength;case Jl:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case fa:return Math.max(i,16)*Math.max(t,8)/4;case ca:case ua:return Math.max(i,8)*Math.max(t,8)/2;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case Pa:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case La:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case Dn:case Xl:return{byteLength:1,components:1};case Ss:case ql:case bs:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case vi:case na:case Ln:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fp(i){let t=new WeakMap;function e(a,c){let h=a.array,d=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),a.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,d);else{f.sort((g,x)=>g.start-x.start);let p=0;for(let g=1;g<f.length;g++){let x=f[p],S=f[g];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++p,f[p]=S)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){let S=f[g];i.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,kg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:_p,alphatest_pars_fragment:xp,aomap_fragment:yp,aomap_pars_fragment:vp,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Dp,color_pars_fragment:Lp,color_pars_vertex:Up,color_vertex:Np,common:Fp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Gp,colorspace_fragment:Hp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:rm,envmap_vertex:$p,fog_vertex:Jp,fog_pars_vertex:jp,fog_fragment:Kp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:xm,map_fragment:ym,map_pars_fragment:vm,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Im,normal_fragment_maps:Pm,normal_pars_fragment:Dm,normal_pars_vertex:Lm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:km,opaque_fragment:zm,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:Hm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:$m,shadowmap_vertex:Jm,shadowmask_pars_fragment:jm,skinbase_vertex:Km,skinning_pars_vertex:Qm,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:_g,depth_vert:xg,depth_frag:yg,distanceRGBA_vert:vg,distanceRGBA_frag:Mg,equirect_vert:Sg,equirect_frag:bg,linedashed_vert:wg,linedashed_frag:Eg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Dg,meshnormal_frag:Lg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:kg,points_vert:zg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:Xg},Bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Bn={basic:{uniforms:qe([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:qe([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:qe([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:qe([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:qe([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:qe([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:qe([Bt.points,Bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:qe([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:qe([Bt.common,Bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:qe([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:qe([Bt.sprite,Bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:qe([Bt.common,Bt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:qe([Bt.lights,Bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Bn.physical={uniforms:qe([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Oa={r:0,b:0,g:0},zi=new Cn,qg=new pe;function Yg(i,t,e,n,s,r,o){let a=new Qt(0),c=r===!0?0:1,h,d,f=null,p=0,g=null;function x(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function S(w){let b=!1,L=x(w);L===null?m(a,c):L&&L.isColor&&(m(L,1),b=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let L=x(b);L&&(L.isCubeTexture||L.mapping===Nr)?(d===void 0&&(d=new Ae(new di(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:ki(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,k,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),zi.copy(b.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),d.material.uniforms.envMap.value=L,d.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(zi)),d.material.toneMapped=re.getTransfer(L.colorSpace)!==ce,(f!==L||p!==L.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,f=L,p=L.version,g=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new Ae(new Ui(2,2),new Pn({name:"BackgroundMaterial",uniforms:ki(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=re.getTransfer(L.colorSpace)!==ce,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||p!==L.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=L,p=L.version,g=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function m(w,b){w.getRGB(Oa,ic(i)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,b,o)}function R(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:S,addToRenderList:y,dispose:R}}function Zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(P,Y,J,j,at){let rt=!1,K=f(j,J,Y);r!==K&&(r=K,h(r.object)),rt=g(P,j,J,at),rt&&x(P,j,J,at),at!==null&&t.update(at,i.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,b(P,Y,J,j),at!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function c(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function f(P,Y,J){let j=J.wireframe===!0,at=n[P.id];at===void 0&&(at={},n[P.id]=at);let rt=at[Y.id];rt===void 0&&(rt={},at[Y.id]=rt);let K=rt[j];return K===void 0&&(K=p(c()),rt[j]=K),K}function p(P){let Y=[],J=[],j=[];for(let at=0;at<e;at++)Y[at]=0,J[at]=0,j[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:J,attributeDivisors:j,object:P,attributes:{},index:null}}function g(P,Y,J,j){let at=r.attributes,rt=Y.attributes,K=0,ut=J.getAttributes();for(let Z in ut)if(ut[Z].location>=0){let $=at[Z],ot=rt[Z];if(ot===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),$===void 0||$.attribute!==ot||ot&&$.data!==ot.data)return!0;K++}return r.attributesNum!==K||r.index!==j}function x(P,Y,J,j){let at={},rt=Y.attributes,K=0,ut=J.getAttributes();for(let Z in ut)if(ut[Z].location>=0){let $=rt[Z];$===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let ot={};ot.attribute=$,$&&$.data&&(ot.data=$.data),at[Z]=ot,K++}r.attributes=at,r.attributesNum=K,r.index=j}function S(){let P=r.newAttributes;for(let Y=0,J=P.length;Y<J;Y++)P[Y]=0}function y(P){m(P,0)}function m(P,Y){let J=r.newAttributes,j=r.enabledAttributes,at=r.attributeDivisors;J[P]=1,j[P]===0&&(i.enableVertexAttribArray(P),j[P]=1),at[P]!==Y&&(i.vertexAttribDivisor(P,Y),at[P]=Y)}function R(){let P=r.newAttributes,Y=r.enabledAttributes;for(let J=0,j=Y.length;J<j;J++)Y[J]!==P[J]&&(i.disableVertexAttribArray(J),Y[J]=0)}function w(P,Y,J,j,at,rt,K){K===!0?i.vertexAttribIPointer(P,Y,J,at,rt):i.vertexAttribPointer(P,Y,J,j,at,rt)}function b(P,Y,J,j){S();let at=j.attributes,rt=J.getAttributes(),K=Y.defaultAttributeValues;for(let ut in rt){let Z=rt[ut];if(Z.location>=0){let dt=at[ut];if(dt===void 0&&(ut==="instanceMatrix"&&P.instanceMatrix&&(dt=P.instanceMatrix),ut==="instanceColor"&&P.instanceColor&&(dt=P.instanceColor)),dt!==void 0){let $=dt.normalized,ot=dt.itemSize,ct=t.get(dt);if(ct===void 0)continue;let Rt=ct.buffer,Dt=ct.type,bt=ct.bytesPerElement,T=Dt===i.INT||Dt===i.UNSIGNED_INT||dt.gpuType===na;if(dt.isInterleavedBufferAttribute){let X=dt.data,st=X.stride,mt=dt.offset;if(X.isInstancedInterleavedBuffer){for(let W=0;W<Z.locationSize;W++)m(Z.location+W,X.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let W=0;W<Z.locationSize;W++)y(Z.location+W);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let W=0;W<Z.locationSize;W++)w(Z.location+W,ot/Z.locationSize,Dt,$,st*bt,(mt+ot/Z.locationSize*W)*bt,T)}else{if(dt.isInstancedBufferAttribute){for(let X=0;X<Z.locationSize;X++)m(Z.location+X,dt.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let X=0;X<Z.locationSize;X++)y(Z.location+X);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let X=0;X<Z.locationSize;X++)w(Z.location+X,ot/Z.locationSize,Dt,$,ot*bt,ot/Z.locationSize*X*bt,T)}}else if(K!==void 0){let $=K[ut];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(Z.location,$);break;case 3:i.vertexAttrib3fv(Z.location,$);break;case 4:i.vertexAttrib4fv(Z.location,$);break;default:i.vertexAttrib1fv(Z.location,$)}}}}R()}function L(){B();for(let P in n){let Y=n[P];for(let J in Y){let j=Y[J];for(let at in j)d(j[at].object),delete j[at];delete Y[J]}delete n[P]}}function U(P){if(n[P.id]===void 0)return;let Y=n[P.id];for(let J in Y){let j=Y[J];for(let at in j)d(j[at].object),delete j[at];delete Y[J]}delete n[P.id]}function k(P){for(let Y in n){let J=n[Y];if(J[P.id]===void 0)continue;let j=J[P.id];for(let at in j)d(j[at].object),delete j[at];delete J[P.id]}}function B(){I(),o=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:U,releaseStatesOfProgram:k,initAttributes:S,enableAttribute:y,disableUnusedAttributes:R}}function $g(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),e.update(d,n,f))}function a(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];e.update(g,n,1)}function c(h,d,f,p){if(f===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<h.length;x++)o(h[x],d[x],p[x]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,d,0,p,0,f);let x=0;for(let S=0;S<f;S++)x+=d[S]*p[S];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==bn&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){let B=k===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==Dn&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Ln&&!B)}function c(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:L,maxSamples:U}}function jg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||n!==0||s;return s=p,n=f.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=d(f,p,0)},this.setState=function(f,p,g){let x=f.clippingPlanes,S=f.clipIntersection,y=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!y)r?d(null):h();else{let R=r?0:n,w=R*4,b=m.clippingState||null;c.value=b,b=d(x,p,w,g);for(let L=0;L!==w;++L)b[L]=e[L];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,p,g,x){let S=f!==null?f.length:0,y=null;if(S!==0){if(y=c.value,x!==!0||y===null){let m=g+S*4,R=p.matrixWorldInverse;a.getNormalMatrix(R),(y===null||y.length<m)&&(y=new Float32Array(m));for(let w=0,b=g;w!==S;++w,b+=4)o.copy(f[w]).applyMatrix4(R,a),o.normal.toArray(y,b),y[b+3]=o.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,y}}function Kg(i){let t=new WeakMap;function e(o,a){return a===Qo?o.mapping=Fi:a===ta&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===ta)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new wo(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var As=4,vu=[.125,.215,.35,.446,.526,.582],Hi=20,lc=new Pr,Mu=new Qt,cc=null,hc=0,uc=0,fc=!1,Gi=(1+Math.sqrt(5))/2,Ts=1/Gi,Su=[new Q(-Gi,Ts,0),new Q(Gi,Ts,0),new Q(-Ts,0,Gi),new Q(Ts,0,Gi),new Q(0,Gi,-Ts),new Q(0,Gi,Ts),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Qg=new Q,za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qg}=r;cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cc,hc,uc),this._renderer.xr.enabled=fc,t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:bs,format:bn,colorSpace:Ii,depthBuffer:!1},s=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(r)),this._blurMaterial=e0(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s,r){let c=new ze(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,g=f.toneMapping;f.getClearColor(Mu),f.toneMapping=jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let S=new In({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),y=new Ae(new di,S),m=!1,R=t.background;R?R.isColor&&(S.color.copy(R),t.background=null,m=!0):(S.color.copy(Mu),m=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(c.up.set(0,h[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[w],r.y,r.z)):b===1?(c.up.set(0,0,h[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[w],r.z)):(c.up.set(0,h[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[w]));let L=this._cubeSize;Ba(s,b*L,w>2?L:0,L,L),f.setRenderTarget(s),m&&f.render(y,c),f.render(t,c)}y.geometry.dispose(),y.material.dispose(),f.toneMapping=g,f.autoClear=p,t.background=R}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fi||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ba(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Su[(s-r-1)%Su.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Ae(this._lodPlanes[s],h),p=h.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Hi-1),S=r/x,y=isFinite(r)?1+Math.floor(d*S):Hi;y>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hi}`);let m=[],R=0;for(let k=0;k<Hi;++k){let B=k/S,I=Math.exp(-B*B/2);m.push(I),k===0?R+=I:k<y&&(R+=2*I)}for(let k=0;k<m.length;k++)m[k]=m[k]/R;p.envMap.value=t.texture,p.samples.value=y,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;let b=this._sizeLods[s],L=3*b*(s>w-As?s-w+As:0),U=4*(this._cubeSize-b);Ba(e,L,U,3*b,2*b),c.setRenderTarget(e),c.render(f,lc)}};function t0(i){let t=[],e=[],n=[],s=i,r=i-As+1+vu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-As?c=vu[o-i+As-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),d=-h,f=1+h,p=[d,d,f,d,f,f,d,d,f,f,d,f],g=6,x=6,S=3,y=2,m=1,R=new Float32Array(S*x*g),w=new Float32Array(y*x*g),b=new Float32Array(m*x*g);for(let U=0;U<g;U++){let k=U%3*2/3-1,B=U>2?0:-1,I=[k,B,0,k+2/3,B,0,k+2/3,B+1,0,k,B,0,k+2/3,B+1,0,k,B+1,0];R.set(I,S*x*U),w.set(p,y*x*U);let P=[U,U,U,U,U,U];b.set(P,m*x*U)}let L=new Ie;L.setAttribute("position",new nn(R,S)),L.setAttribute("uv",new nn(w,y)),L.setAttribute("faceIndex",new nn(b,m)),t.push(L),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bu(i,t,e){let n=new Nn(i,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e0(i,t,e){let n=new Float32Array(Hi),s=new Q(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function wu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Eu(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function n0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Qo||c===ta,d=c===Fi||c===Oi;if(h||d){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new za(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let g=a.image;return h&&g&&g.height>0||d&&g&&s(g)?(e===null&&(e=new za(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function i0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s0(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER)}function h(f){let p=[],g=f.index,x=f.attributes.position,S=0;if(g!==null){let R=g.array;S=g.version;for(let w=0,b=R.length;w<b;w+=3){let L=R[w+0],U=R[w+1],k=R[w+2];p.push(L,U,U,k,k,L)}}else if(x!==void 0){let R=x.array;S=x.version;for(let w=0,b=R.length/3-1;w<b;w+=3){let L=w+0,U=w+1,k=w+2;p.push(L,U,U,k,k,L)}}else return;let y=new(nc(p)?lr:ar)(p,1);y.version=S;let m=r.get(f);m&&t.remove(m),r.set(f,y)}function d(f){let p=r.get(f);if(p){let g=f.index;g!==null&&p.version<g.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function r0(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,g){i.drawElements(n,g,r,p*o),e.update(g,n,1)}function h(p,g,x){x!==0&&(i.drawElementsInstanced(n,g,r,p*o,x),e.update(g,n,x))}function d(p,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,x);let y=0;for(let m=0;m<x;m++)y+=g[m];e.update(y,n,1)}function f(p,g,x,S){if(x===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let m=0;m<p.length;m++)h(p[m]/o,g[m],S[m]);else{y.multiDrawElementsInstancedWEBGL(n,g,0,r,p,0,S,0,x);let m=0;for(let R=0;R<x;R++)m+=g[R]*S[R];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function o0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a0(i,t,e){let n=new WeakMap,s=new le;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==f){let I=function(){k.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],w=0;g===!0&&(w=1),x===!0&&(w=2),S===!0&&(w=3);let b=a.attributes.position.count*w,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let U=new Float32Array(b*L*4*f),k=new rr(U,b,L,f);k.type=Ln,k.needsUpdate=!0;let B=w*4;for(let P=0;P<f;P++){let Y=y[P],J=m[P],j=R[P],at=b*L*4*P;for(let rt=0;rt<Y.count;rt++){let K=rt*B;g===!0&&(s.fromBufferAttribute(Y,rt),U[at+K+0]=s.x,U[at+K+1]=s.y,U[at+K+2]=s.z,U[at+K+3]=0),x===!0&&(s.fromBufferAttribute(J,rt),U[at+K+4]=s.x,U[at+K+5]=s.y,U[at+K+6]=s.z,U[at+K+7]=0),S===!0&&(s.fromBufferAttribute(j,rt),U[at+K+8]=s.x,U[at+K+9]=s.y,U[at+K+10]=s.z,U[at+K+11]=j.itemSize===4?s.w:1)}}p={count:f,texture:k,size:new Nt(b,L)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let S=0;S<h.length;S++)g+=h[S];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function l0(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Wu=new je,Tu=new pr(1,1),Xu=new rr,qu=new So,Yu=new hr,Au=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),De(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),De(e,n)}}function m0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),De(e,n)}}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function v0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tu.compareFunction=Ql,r=Tu):r=Wu,e.setTexture2D(t||r,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qu,s)}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yu,s)}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function R0(i){switch(i){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return f0;case 35674:return d0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return y0;case 5125:return v0;case 36294:return M0;case 36295:return S0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function C0(i,t){i.uniform1fv(this.addr,t)}function I0(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function P0(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function D0(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function L0(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U0(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N0(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function O0(i,t){i.uniform2iv(this.addr,t)}function B0(i,t){i.uniform3iv(this.addr,t)}function k0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function V0(i,t){i.uniform2uiv(this.addr,t)}function G0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function W0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wu,r[o])}function X0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qu,r[o])}function q0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yu,r[o])}function Y0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function Z0(i){switch(i){case 5126:return C0;case 35664:return I0;case 35665:return P0;case 35666:return D0;case 35674:return L0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return k0;case 5125:return z0;case 36294:return V0;case 36295:return G0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}var pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R0(e.type)}},mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z0(e.type)}},gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function $0(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Du(e,h===void 0?new pc(a,i,t):new mc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new gc(a),Du(e,f)),e=f}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J0=37297,j0=0;function K0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uu=new Jt;function Q0(i){re._getMatrix(Uu,re.workingColorSpace,i);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K0(i.getShaderSource(t),a)}else return r}function t_(i,t){let e=Q0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e_(i,t){let e;switch(t){case Yh:e="Linear";break;case Zh:e="Reinhard";break;case $h:e="Cineon";break;case Jh:e="ACESFilmic";break;case Kh:e="AgX";break;case Qh:e="Neutral";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new Q;function n_(){re.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function s_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Gr(i){return i!==""}function Fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(o_,l_)}var a_=new Map;function l_(i,t){let e=te[t];if(e===void 0){let n=a_.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(c_,h_)}function h_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function f_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fi:case Oi:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function p_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hl:t="ENVMAP_BLENDING_MULTIPLY";break;case Xh:t="ENVMAP_BLENDING_MIX";break;case qh:t="ENVMAP_BLENDING_ADD";break}return t}function m_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=u_(e),h=f_(e),d=d_(e),f=p_(e),p=m_(e),g=i_(e),x=s_(r),S=s.createProgram(),y,m,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(y=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?te.tonemapping_pars_fragment:"",e.toneMapping!==jn?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,t_("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=_c(o),o=Fu(o,e),o=Ou(o,e),a=_c(a),a=Fu(a,e),a=Ou(a,e),o=Bu(o),a=Bu(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=R+y+o,b=R+m+a,L=Lu(s,s.VERTEX_SHADER,w),U=Lu(s,s.FRAGMENT_SHADER,b);s.attachShader(S,L),s.attachShader(S,U),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function k(Y){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(S)||"",j=s.getShaderInfoLog(L)||"",at=s.getShaderInfoLog(U)||"",rt=J.trim(),K=j.trim(),ut=at.trim(),Z=!0,dt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,L,U);else{let $=Nu(s,L,"vertex"),ot=Nu(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+rt+`
`+$+`
`+ot)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(K===""||ut==="")&&(dt=!1);dt&&(Y.diagnostics={runnable:Z,programLog:rt,vertexShader:{log:K,prefix:y},fragmentShader:{log:ut,prefix:m}})}s.deleteShader(L),s.deleteShader(U),B=new Rs(s,S),I=r_(s,S)}let B;this.getUniforms=function(){return B===void 0&&k(this),B};let I;this.getAttributes=function(){return I===void 0&&k(this),I};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(S,J0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=L,this.fragmentShader=U,this}var __=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function x_(i,t,e,n,s,r,o){let a=new or,c=new xc,h=new Set,d=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(I){return h.add(I),I===0?"uv":`uv${I}`}function y(I,P,Y,J,j){let at=J.fog,rt=j.geometry,K=I.isMeshStandardMaterial?J.environment:null,ut=(I.isMeshStandardMaterial?e:t).get(I.envMap||K),Z=ut&&ut.mapping===Nr?ut.image.height:null,dt=x[I.type];I.precision!==null&&(g=s.getMaxPrecision(I.precision),g!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",g,"instead."));let $=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ot=$!==void 0?$.length:0,ct=0;rt.morphAttributes.position!==void 0&&(ct=1),rt.morphAttributes.normal!==void 0&&(ct=2),rt.morphAttributes.color!==void 0&&(ct=3);let Rt,Dt,bt,T;if(dt){let Pt=Bn[dt];Rt=Pt.vertexShader,Dt=Pt.fragmentShader}else Rt=I.vertexShader,Dt=I.fragmentShader,c.update(I),bt=c.getVertexShaderID(I),T=c.getFragmentShaderID(I);let X=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),mt=j.isInstancedMesh===!0,W=j.isBatchedMesh===!0,ft=!!I.map,yt=!!I.matcap,z=!!ut,lt=!!I.aoMap,nt=!!I.lightMap,tt=!!I.bumpMap,ht=!!I.normalMap,_t=!!I.displacementMap,vt=!!I.emissiveMap,At=!!I.metalnessMap,It=!!I.roughnessMap,Ft=I.anisotropy>0,G=I.clearcoat>0,C=I.dispersion>0,it=I.iridescence>0,Mt=I.sheen>0,Ct=I.transmission>0,Tt=Ft&&!!I.anisotropyMap,zt=G&&!!I.clearcoatMap,Lt=G&&!!I.clearcoatNormalMap,E=G&&!!I.clearcoatRoughnessMap,l=it&&!!I.iridescenceMap,u=it&&!!I.iridescenceThicknessMap,_=Mt&&!!I.sheenColorMap,M=Mt&&!!I.sheenRoughnessMap,v=!!I.specularMap,N=!!I.specularColorMap,F=!!I.specularIntensityMap,A=Ct&&!!I.transmissionMap,O=Ct&&!!I.thicknessMap,et=!!I.gradientMap,D=!!I.alphaMap,H=I.alphaTest>0,q=!!I.alphaHash,xt=!!I.extensions,St=jn;I.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(St=i.toneMapping);let Ut={shaderID:dt,shaderType:I.type,shaderName:I.name,vertexShader:Rt,fragmentShader:Dt,defines:I.defines,customVertexShaderID:bt,customFragmentShaderID:T,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:g,batching:W,batchingColor:W&&j._colorsTexture!==null,instancing:mt,instancingColor:mt&&j.instanceColor!==null,instancingMorph:mt&&j.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ii,alphaToCoverage:!!I.alphaToCoverage,map:ft,matcap:yt,envMap:z,envMapMode:z&&ut.mapping,envMapCubeUVHeight:Z,aoMap:lt,lightMap:nt,bumpMap:tt,normalMap:ht,displacementMap:p&&_t,emissiveMap:vt,normalMapObjectSpace:ht&&I.normalMapType===iu,normalMapTangentSpace:ht&&I.normalMapType===Kl,metalnessMap:At,roughnessMap:It,anisotropy:Ft,anisotropyMap:Tt,clearcoat:G,clearcoatMap:zt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:E,dispersion:C,iridescence:it,iridescenceMap:l,iridescenceThicknessMap:u,sheen:Mt,sheenColorMap:_,sheenRoughnessMap:M,specularMap:v,specularColorMap:N,specularIntensityMap:F,transmission:Ct,transmissionMap:A,thicknessMap:O,gradientMap:et,opaque:I.transparent===!1&&I.blending===Ri&&I.alphaToCoverage===!1,alphaMap:D,alphaTest:H,alphaHash:q,combine:I.combine,mapUv:ft&&S(I.map.channel),aoMapUv:lt&&S(I.aoMap.channel),lightMapUv:nt&&S(I.lightMap.channel),bumpMapUv:tt&&S(I.bumpMap.channel),normalMapUv:ht&&S(I.normalMap.channel),displacementMapUv:_t&&S(I.displacementMap.channel),emissiveMapUv:vt&&S(I.emissiveMap.channel),metalnessMapUv:At&&S(I.metalnessMap.channel),roughnessMapUv:It&&S(I.roughnessMap.channel),anisotropyMapUv:Tt&&S(I.anisotropyMap.channel),clearcoatMapUv:zt&&S(I.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&S(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&S(I.clearcoatRoughnessMap.channel),iridescenceMapUv:l&&S(I.iridescenceMap.channel),iridescenceThicknessMapUv:u&&S(I.iridescenceThicknessMap.channel),sheenColorMapUv:_&&S(I.sheenColorMap.channel),sheenRoughnessMapUv:M&&S(I.sheenRoughnessMap.channel),specularMapUv:v&&S(I.specularMap.channel),specularColorMapUv:N&&S(I.specularColorMap.channel),specularIntensityMapUv:F&&S(I.specularIntensityMap.channel),transmissionMapUv:A&&S(I.transmissionMap.channel),thicknessMapUv:O&&S(I.thicknessMap.channel),alphaMapUv:D&&S(I.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(ht||Ft),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!rt.attributes.uv&&(ft||D),fog:!!at,useFog:I.fog===!0,fogExp2:!!at&&at.isFogExp2,flatShading:I.flatShading===!0&&I.wireframe===!1,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:j.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ct,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:ft&&I.map.isVideoTexture===!0&&re.getTransfer(I.map.colorSpace)===ce,decodeVideoTextureEmissive:vt&&I.emissiveMap.isVideoTexture===!0&&re.getTransfer(I.emissiveMap.colorSpace)===ce,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===Qe,flipSided:I.side===Ke,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:xt&&I.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&I.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ut.vertexUv1s=h.has(1),Ut.vertexUv2s=h.has(2),Ut.vertexUv3s=h.has(3),h.clear(),Ut}function m(I){let P=[];if(I.shaderID?P.push(I.shaderID):(P.push(I.customVertexShaderID),P.push(I.customFragmentShaderID)),I.defines!==void 0)for(let Y in I.defines)P.push(Y),P.push(I.defines[Y]);return I.isRawShaderMaterial===!1&&(R(P,I),w(P,I),P.push(i.outputColorSpace)),P.push(I.customProgramCacheKey),P.join()}function R(I,P){I.push(P.precision),I.push(P.outputColorSpace),I.push(P.envMapMode),I.push(P.envMapCubeUVHeight),I.push(P.mapUv),I.push(P.alphaMapUv),I.push(P.lightMapUv),I.push(P.aoMapUv),I.push(P.bumpMapUv),I.push(P.normalMapUv),I.push(P.displacementMapUv),I.push(P.emissiveMapUv),I.push(P.metalnessMapUv),I.push(P.roughnessMapUv),I.push(P.anisotropyMapUv),I.push(P.clearcoatMapUv),I.push(P.clearcoatNormalMapUv),I.push(P.clearcoatRoughnessMapUv),I.push(P.iridescenceMapUv),I.push(P.iridescenceThicknessMapUv),I.push(P.sheenColorMapUv),I.push(P.sheenRoughnessMapUv),I.push(P.specularMapUv),I.push(P.specularColorMapUv),I.push(P.specularIntensityMapUv),I.push(P.transmissionMapUv),I.push(P.thicknessMapUv),I.push(P.combine),I.push(P.fogExp2),I.push(P.sizeAttenuation),I.push(P.morphTargetsCount),I.push(P.morphAttributeCount),I.push(P.numDirLights),I.push(P.numPointLights),I.push(P.numSpotLights),I.push(P.numSpotLightMaps),I.push(P.numHemiLights),I.push(P.numRectAreaLights),I.push(P.numDirLightShadows),I.push(P.numPointLightShadows),I.push(P.numSpotLightShadows),I.push(P.numSpotLightShadowsWithMaps),I.push(P.numLightProbes),I.push(P.shadowMapType),I.push(P.toneMapping),I.push(P.numClippingPlanes),I.push(P.numClipIntersection),I.push(P.depthPacking)}function w(I,P){a.disableAll(),P.supportsVertexTextures&&a.enable(0),P.instancing&&a.enable(1),P.instancingColor&&a.enable(2),P.instancingMorph&&a.enable(3),P.matcap&&a.enable(4),P.envMap&&a.enable(5),P.normalMapObjectSpace&&a.enable(6),P.normalMapTangentSpace&&a.enable(7),P.clearcoat&&a.enable(8),P.iridescence&&a.enable(9),P.alphaTest&&a.enable(10),P.vertexColors&&a.enable(11),P.vertexAlphas&&a.enable(12),P.vertexUv1s&&a.enable(13),P.vertexUv2s&&a.enable(14),P.vertexUv3s&&a.enable(15),P.vertexTangents&&a.enable(16),P.anisotropy&&a.enable(17),P.alphaHash&&a.enable(18),P.batching&&a.enable(19),P.dispersion&&a.enable(20),P.batchingColor&&a.enable(21),P.gradientMap&&a.enable(22),I.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),I.push(a.mask)}function b(I){let P=x[I.type],Y;if(P){let J=Bn[P];Y=pu.clone(J.uniforms)}else Y=I.uniforms;return Y}function L(I,P){let Y;for(let J=0,j=d.length;J<j;J++){let at=d[J];if(at.cacheKey===P){Y=at,++Y.usedTimes;break}}return Y===void 0&&(Y=new g_(i,P,I,r),d.push(Y)),Y}function U(I){if(--I.usedTimes===0){let P=d.indexOf(I);d[P]=d[d.length-1],d.pop(),I.destroy()}}function k(I){c.remove(I)}function B(){c.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:b,acquireProgram:L,releaseProgram:U,releaseShaderCache:k,programs:d,dispose:B}}function y_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,g,x,S,y){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:p,material:g,groupOrder:x,renderOrder:f.renderOrder,z:S,group:y},i[t]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=g,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=S,m.group=y),t++,m}function a(f,p,g,x,S,y){let m=o(f,p,g,x,S,y);g.transmission>0?n.push(m):g.transparent===!0?s.push(m):e.push(m)}function c(f,p,g,x,S,y){let m=o(f,p,g,x,S,y);g.transmission>0?n.unshift(m):g.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,p){e.length>1&&e.sort(f||v_),n.length>1&&n.sort(p||zu),s.length>1&&s.sort(p||zu)}function d(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function M_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vu,i.set(n,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new Qt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w_=0;function E_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T_(i){let t=new S_,e=b_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new Q);let s=new Q,r=new pe,o=new pe;function a(h){let d=0,f=0,p=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let g=0,x=0,S=0,y=0,m=0,R=0,w=0,b=0,L=0,U=0,k=0;h.sort(E_);for(let I=0,P=h.length;I<P;I++){let Y=h[I],J=Y.color,j=Y.intensity,at=Y.distance,rt=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)d+=J.r*j,f+=J.g*j,p+=J.b*j;else if(Y.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(Y.sh.coefficients[K],j);k++}else if(Y.isDirectionalLight){let K=t.get(Y);if(K.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let ut=Y.shadow,Z=e.get(Y);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=rt,n.directionalShadowMatrix[g]=Y.shadow.matrix,R++}n.directional[g]=K,g++}else if(Y.isSpotLight){let K=t.get(Y);K.position.setFromMatrixPosition(Y.matrixWorld),K.color.copy(J).multiplyScalar(j),K.distance=at,K.coneCos=Math.cos(Y.angle),K.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),K.decay=Y.decay,n.spot[S]=K;let ut=Y.shadow;if(Y.map&&(n.spotLightMap[L]=Y.map,L++,ut.updateMatrices(Y),Y.castShadow&&U++),n.spotLightMatrix[S]=ut.matrix,Y.castShadow){let Z=e.get(Y);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,n.spotShadow[S]=Z,n.spotShadowMap[S]=rt,b++}S++}else if(Y.isRectAreaLight){let K=t.get(Y);K.color.copy(J).multiplyScalar(j),K.halfWidth.set(Y.width*.5,0,0),K.halfHeight.set(0,Y.height*.5,0),n.rectArea[y]=K,y++}else if(Y.isPointLight){let K=t.get(Y);if(K.color.copy(Y.color).multiplyScalar(Y.intensity),K.distance=Y.distance,K.decay=Y.decay,Y.castShadow){let ut=Y.shadow,Z=e.get(Y);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,Z.shadowCameraNear=ut.camera.near,Z.shadowCameraFar=ut.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=rt,n.pointShadowMatrix[x]=Y.shadow.matrix,w++}n.point[x]=K,x++}else if(Y.isHemisphereLight){let K=t.get(Y);K.skyColor.copy(Y.color).multiplyScalar(j),K.groundColor.copy(Y.groundColor).multiplyScalar(j),n.hemi[m]=K,m++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let B=n.hash;(B.directionalLength!==g||B.pointLength!==x||B.spotLength!==S||B.rectAreaLength!==y||B.hemiLength!==m||B.numDirectionalShadows!==R||B.numPointShadows!==w||B.numSpotShadows!==b||B.numSpotMaps!==L||B.numLightProbes!==k)&&(n.directional.length=g,n.spot.length=S,n.rectArea.length=y,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+L-U,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=k,B.directionalLength=g,B.pointLength=x,B.spotLength=S,B.rectAreaLength=y,B.hemiLength=m,B.numDirectionalShadows=R,B.numPointShadows=w,B.numSpotShadows=b,B.numSpotMaps=L,B.numLightProbes=k,n.version=w_++)}function c(h,d){let f=0,p=0,g=0,x=0,S=0,y=d.matrixWorldInverse;for(let m=0,R=h.length;m<R;m++){let w=h[m];if(w.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),f++}else if(w.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),g++}else if(w.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(y),o.identity(),r.copy(w.matrixWorld),r.premultiply(y),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(y),p++}else if(w.isHemisphereLight){let b=n.hemi[S];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(y),S++}}}return{setup:a,setupView:c,state:n}}function Gu(i){let t=new T_(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function A_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gu(i),t.set(s,[a])):r>=o.length?(a=new Gu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function I_(i,t,e){let n=new ms,s=new Nt,r=new Nt,o=new le,a=new Do({depthPacking:nu}),c=new Lo,h={},d=e.maxTextureSize,f={[Zn]:Ke,[Ke]:Zn,[Qe]:Qe},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ie;x.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ae(x,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let m=this.type;this.render=function(U,k,B){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;let I=i.getRenderTarget(),P=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Jn),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let j=m!==On&&this.type===On,at=m===On&&this.type!==On;for(let rt=0,K=U.length;rt<K;rt++){let ut=U[rt],Z=ut.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let dt=Z.getFrameExtents();if(s.multiply(dt),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/dt.x),s.x=r.x*dt.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/dt.y),s.y=r.y*dt.y,Z.mapSize.y=r.y)),Z.map===null||j===!0||at===!0){let ot=this.type!==On?{minFilter:sn,magFilter:sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Nn(s.x,s.y,ot),Z.map.texture.name=ut.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let $=Z.getViewportCount();for(let ot=0;ot<$;ot++){let ct=Z.getViewport(ot);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),J.viewport(o),Z.updateMatrices(ut,ot),n=Z.getFrustum(),b(k,B,Z.camera,ut,this.type)}Z.isPointLightShadow!==!0&&this.type===On&&R(Z,B),Z.needsUpdate=!1}m=this.type,y.needsUpdate=!1,i.setRenderTarget(I,P,Y)};function R(U,k){let B=t.update(S);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Nn(s.x,s.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(k,null,B,p,S,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(k,null,B,g,S,null)}function w(U,k,B,I){let P=null,Y=B.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(Y!==void 0)P=Y;else if(P=B.isPointLight===!0?c:a,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let J=P.uuid,j=k.uuid,at=h[J];at===void 0&&(at={},h[J]=at);let rt=at[j];rt===void 0&&(rt=P.clone(),at[j]=rt,k.addEventListener("dispose",L)),P=rt}if(P.visible=k.visible,P.wireframe=k.wireframe,I===On?P.side=k.shadowSide!==null?k.shadowSide:k.side:P.side=k.shadowSide!==null?k.shadowSide:f[k.side],P.alphaMap=k.alphaMap,P.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,P.map=k.map,P.clipShadows=k.clipShadows,P.clippingPlanes=k.clippingPlanes,P.clipIntersection=k.clipIntersection,P.displacementMap=k.displacementMap,P.displacementScale=k.displacementScale,P.displacementBias=k.displacementBias,P.wireframeLinewidth=k.wireframeLinewidth,P.linewidth=k.linewidth,B.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let J=i.properties.get(P);J.light=B}return P}function b(U,k,B,I,P){if(U.visible===!1)return;if(U.layers.test(k.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&P===On)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,U.matrixWorld);let j=t.update(U),at=U.material;if(Array.isArray(at)){let rt=j.groups;for(let K=0,ut=rt.length;K<ut;K++){let Z=rt[K],dt=at[Z.materialIndex];if(dt&&dt.visible){let $=w(U,dt,I,P);U.onBeforeShadow(i,U,k,B,j,$,Z),i.renderBufferDirect(B,null,j,$,U,Z),U.onAfterShadow(i,U,k,B,j,$,Z)}}}else if(at.visible){let rt=w(U,at,I,P);U.onBeforeShadow(i,U,k,B,j,rt,null),i.renderBufferDirect(B,null,j,rt,U,null),U.onAfterShadow(i,U,k,B,j,rt,null)}}let J=U.children;for(let j=0,at=J.length;j<at;j++)b(J[j],k,B,I,P)}function L(U){U.target.removeEventListener("dispose",L);for(let B in h){let I=h[B],P=U.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}var P_={[qo]:Yo,[Zo]:jo,[$o]:Ko,[Ci]:Jo,[Yo]:qo,[jo]:Zo,[Ko]:$o,[Jo]:Ci};function D_(i,t){function e(){let A=!1,O=new le,et=null,D=new le(0,0,0,0);return{setMask:function(H){et!==H&&!A&&(i.colorMask(H,H,H,H),et=H)},setLocked:function(H){A=H},setClear:function(H,q,xt,St,Ut){Ut===!0&&(H*=St,q*=St,xt*=St),O.set(H,q,xt,St),D.equals(O)===!1&&(i.clearColor(H,q,xt,St),D.copy(O))},reset:function(){A=!1,et=null,D.set(-1,0,0,0)}}}function n(){let A=!1,O=!1,et=null,D=null,H=null;return{setReversed:function(q){if(O!==q){let xt=t.get("EXT_clip_control");q?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),O=q;let St=H;H=null,this.setClear(St)}},getReversed:function(){return O},setTest:function(q){q?X(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(q){et!==q&&!A&&(i.depthMask(q),et=q)},setFunc:function(q){if(O&&(q=P_[q]),D!==q){switch(q){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=q}},setLocked:function(q){A=q},setClear:function(q){H!==q&&(O&&(q=1-q),i.clearDepth(q),H=q)},reset:function(){A=!1,et=null,D=null,H=null,O=!1}}}function s(){let A=!1,O=null,et=null,D=null,H=null,q=null,xt=null,St=null,Ut=null;return{setTest:function(Pt){A||(Pt?X(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Pt){O!==Pt&&!A&&(i.stencilMask(Pt),O=Pt)},setFunc:function(Pt,Ht,Zt){(et!==Pt||D!==Ht||H!==Zt)&&(i.stencilFunc(Pt,Ht,Zt),et=Pt,D=Ht,H=Zt)},setOp:function(Pt,Ht,Zt){(q!==Pt||xt!==Ht||St!==Zt)&&(i.stencilOp(Pt,Ht,Zt),q=Pt,xt=Ht,St=Zt)},setLocked:function(Pt){A=Pt},setClear:function(Pt){Ut!==Pt&&(i.clearStencil(Pt),Ut=Pt)},reset:function(){A=!1,O=null,et=null,D=null,H=null,q=null,xt=null,St=null,Ut=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,d={},f={},p=new WeakMap,g=[],x=null,S=!1,y=null,m=null,R=null,w=null,b=null,L=null,U=null,k=new Qt(0,0,0),B=0,I=!1,P=null,Y=null,J=null,j=null,at=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ut=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=ut>=1):Z.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=ut>=2);let dt=null,$={},ot=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Rt=new le().fromArray(ot),Dt=new le().fromArray(ct);function bt(A,O,et,D){let H=new Uint8Array(4),q=i.createTexture();i.bindTexture(A,q),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<et;xt++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,H):i.texImage2D(O+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,H);return q}let T={};T[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Ci),tt(!1),ht(kl),X(i.CULL_FACE),lt(Jn);function X(A){d[A]!==!0&&(i.enable(A),d[A]=!0)}function st(A){d[A]!==!1&&(i.disable(A),d[A]=!1)}function mt(A,O){return f[A]!==O?(i.bindFramebuffer(A,O),f[A]=O,A===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=O),A===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=O),!0):!1}function W(A,O){let et=g,D=!1;if(A){et=p.get(O),et===void 0&&(et=[],p.set(O,et));let H=A.textures;if(et.length!==H.length||et[0]!==i.COLOR_ATTACHMENT0){for(let q=0,xt=H.length;q<xt;q++)et[q]=i.COLOR_ATTACHMENT0+q;et.length=H.length,D=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,D=!0);D&&i.drawBuffers(et)}function ft(A){return x!==A?(i.useProgram(A),x=A,!0):!1}let yt={[hi]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};yt[Ih]=i.MIN,yt[Ph]=i.MAX;let z={[Dh]:i.ZERO,[Lh]:i.ONE,[Uh]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(A,O,et,D,H,q,xt,St,Ut,Pt){if(A===Jn){S===!0&&(st(i.BLEND),S=!1);return}if(S===!1&&(X(i.BLEND),S=!0),A!==Ah){if(A!==y||Pt!==I){if((m!==hi||b!==hi)&&(i.blendEquation(i.FUNC_ADD),m=hi,b=hi),Pt)switch(A){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}R=null,w=null,L=null,U=null,k.set(0,0,0),B=0,y=A,I=Pt}return}H=H||O,q=q||et,xt=xt||D,(O!==m||H!==b)&&(i.blendEquationSeparate(yt[O],yt[H]),m=O,b=H),(et!==R||D!==w||q!==L||xt!==U)&&(i.blendFuncSeparate(z[et],z[D],z[q],z[xt]),R=et,w=D,L=q,U=xt),(St.equals(k)===!1||Ut!==B)&&(i.blendColor(St.r,St.g,St.b,Ut),k.copy(St),B=Ut),y=A,I=!1}function nt(A,O){A.side===Qe?st(i.CULL_FACE):X(i.CULL_FACE);let et=A.side===Ke;O&&(et=!et),tt(et),A.blending===Ri&&A.transparent===!1?lt(Jn):lt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);let D=A.stencilWrite;a.setTest(D),D&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),vt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(A){P!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),P=A)}function ht(A){A!==Eh?(X(i.CULL_FACE),A!==Y&&(A===kl?i.cullFace(i.BACK):A===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),Y=A}function _t(A){A!==J&&(K&&i.lineWidth(A),J=A)}function vt(A,O,et){A?(X(i.POLYGON_OFFSET_FILL),(j!==O||at!==et)&&(i.polygonOffset(O,et),j=O,at=et)):st(i.POLYGON_OFFSET_FILL)}function At(A){A?X(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function It(A){A===void 0&&(A=i.TEXTURE0+rt-1),dt!==A&&(i.activeTexture(A),dt=A)}function Ft(A,O,et){et===void 0&&(dt===null?et=i.TEXTURE0+rt-1:et=dt);let D=$[et];D===void 0&&(D={type:void 0,texture:void 0},$[et]=D),(D.type!==A||D.texture!==O)&&(dt!==et&&(i.activeTexture(et),dt=et),i.bindTexture(A,O||T[A]),D.type=A,D.texture=O)}function G(){let A=$[dt];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Lt(){try{i.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function E(){try{i.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function l(){try{i.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function u(){try{i.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function _(A){Rt.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),Rt.copy(A))}function M(A){Dt.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),Dt.copy(A))}function v(A,O){let et=h.get(O);et===void 0&&(et=new WeakMap,h.set(O,et));let D=et.get(A);D===void 0&&(D=i.getUniformBlockIndex(O,A.name),et.set(A,D))}function N(A,O){let D=h.get(O).get(A);c.get(O)!==D&&(i.uniformBlockBinding(O,D,A.__bindingPointIndex),c.set(O,D))}function F(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},dt=null,$={},f={},p=new WeakMap,g=[],x=null,S=!1,y=null,m=null,R=null,w=null,b=null,L=null,U=null,k=new Qt(0,0,0),B=0,I=!1,P=null,Y=null,J=null,j=null,at=null,Rt.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:st,bindFramebuffer:mt,drawBuffers:W,useProgram:ft,setBlending:lt,setMaterial:nt,setFlipSided:tt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:vt,setScissorTest:At,activeTexture:It,bindTexture:Ft,unbindTexture:G,compressedTexImage2D:C,compressedTexImage3D:it,texImage2D:l,texImage3D:u,updateUBOMapping:v,uniformBlockBinding:N,texStorage2D:Lt,texStorage3D:E,texSubImage2D:Mt,texSubImage3D:Ct,compressedTexSubImage2D:Tt,compressedTexSubImage3D:zt,scissor:_,viewport:M,reset:F}}function L_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,d=new WeakMap,f,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(G,C){return g?new OffscreenCanvas(G,C):sr("canvas")}function S(G,C,it){let Mt=1,Ct=Ft(G);if((Ct.width>it||Ct.height>it)&&(Mt=it/Math.max(Ct.width,Ct.height)),Mt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Tt=Math.floor(Mt*Ct.width),zt=Math.floor(Mt*Ct.height);f===void 0&&(f=x(Tt,zt));let Lt=C?x(Tt,zt):f;return Lt.width=Tt,Lt.height=zt,Lt.getContext("2d").drawImage(G,0,0,Tt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+Tt+"x"+zt+")."),Lt}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),G;return G}function y(G){return G.generateMipmaps}function m(G){i.generateMipmap(G)}function R(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(G,C,it,Mt,Ct=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Tt=C;if(C===i.RED&&(it===i.FLOAT&&(Tt=i.R32F),it===i.HALF_FLOAT&&(Tt=i.R16F),it===i.UNSIGNED_BYTE&&(Tt=i.R8)),C===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(Tt=i.R8UI),it===i.UNSIGNED_SHORT&&(Tt=i.R16UI),it===i.UNSIGNED_INT&&(Tt=i.R32UI),it===i.BYTE&&(Tt=i.R8I),it===i.SHORT&&(Tt=i.R16I),it===i.INT&&(Tt=i.R32I)),C===i.RG&&(it===i.FLOAT&&(Tt=i.RG32F),it===i.HALF_FLOAT&&(Tt=i.RG16F),it===i.UNSIGNED_BYTE&&(Tt=i.RG8)),C===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(Tt=i.RG8UI),it===i.UNSIGNED_SHORT&&(Tt=i.RG16UI),it===i.UNSIGNED_INT&&(Tt=i.RG32UI),it===i.BYTE&&(Tt=i.RG8I),it===i.SHORT&&(Tt=i.RG16I),it===i.INT&&(Tt=i.RG32I)),C===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(Tt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(Tt=i.RGB16UI),it===i.UNSIGNED_INT&&(Tt=i.RGB32UI),it===i.BYTE&&(Tt=i.RGB8I),it===i.SHORT&&(Tt=i.RGB16I),it===i.INT&&(Tt=i.RGB32I)),C===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(Tt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(Tt=i.RGBA16UI),it===i.UNSIGNED_INT&&(Tt=i.RGBA32UI),it===i.BYTE&&(Tt=i.RGBA8I),it===i.SHORT&&(Tt=i.RGBA16I),it===i.INT&&(Tt=i.RGBA32I)),C===i.RGB&&(it===i.UNSIGNED_INT_5_9_9_9_REV&&(Tt=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=i.R11F_G11F_B10F)),C===i.RGBA){let zt=Ct?nr:re.getTransfer(Mt);it===i.FLOAT&&(Tt=i.RGBA32F),it===i.HALF_FLOAT&&(Tt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(Tt=zt===ce?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function b(G,C){let it;return G?C===null||C===vi||C===ws?it=i.DEPTH24_STENCIL8:C===Ln?it=i.DEPTH32F_STENCIL8:C===Ss&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===vi||C===ws?it=i.DEPTH_COMPONENT24:C===Ln?it=i.DEPTH_COMPONENT32F:C===Ss&&(it=i.DEPTH_COMPONENT16),it}function L(G,C){return y(G)===!0||G.isFramebufferTexture&&G.minFilter!==sn&&G.minFilter!==Rn?Math.log2(Math.max(C.width,C.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?C.mipmaps.length:1}function U(G){let C=G.target;C.removeEventListener("dispose",U),B(C),C.isVideoTexture&&d.delete(C)}function k(G){let C=G.target;C.removeEventListener("dispose",k),P(C)}function B(G){let C=n.get(G);if(C.__webglInit===void 0)return;let it=G.source,Mt=p.get(it);if(Mt){let Ct=Mt[C.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&I(G),Object.keys(Mt).length===0&&p.delete(it)}n.remove(G)}function I(G){let C=n.get(G);i.deleteTexture(C.__webglTexture);let it=G.source,Mt=p.get(it);delete Mt[C.__cacheKey],o.memory.textures--}function P(G){let C=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(C.__webglFramebuffer[Mt]))for(let Ct=0;Ct<C.__webglFramebuffer[Mt].length;Ct++)i.deleteFramebuffer(C.__webglFramebuffer[Mt][Ct]);else i.deleteFramebuffer(C.__webglFramebuffer[Mt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Mt])}else{if(Array.isArray(C.__webglFramebuffer))for(let Mt=0;Mt<C.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(C.__webglFramebuffer[Mt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Mt=0;Mt<C.__webglColorRenderbuffer.length;Mt++)C.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Mt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let it=G.textures;for(let Mt=0,Ct=it.length;Mt<Ct;Mt++){let Tt=n.get(it[Mt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(it[Mt])}n.remove(G)}let Y=0;function J(){Y=0}function j(){let G=Y;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),Y+=1,G}function at(G){let C=[];return C.push(G.wrapS),C.push(G.wrapT),C.push(G.wrapR||0),C.push(G.magFilter),C.push(G.minFilter),C.push(G.anisotropy),C.push(G.internalFormat),C.push(G.format),C.push(G.type),C.push(G.generateMipmaps),C.push(G.premultiplyAlpha),C.push(G.flipY),C.push(G.unpackAlignment),C.push(G.colorSpace),C.join()}function rt(G,C){let it=n.get(G);if(G.isVideoTexture&&At(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&it.__version!==G.version){let Mt=G.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T(it,G,C);return}}else G.isExternalTexture&&(it.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+C)}function K(G,C){let it=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&it.__version!==G.version){T(it,G,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+C)}function ut(G,C){let it=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&it.__version!==G.version){T(it,G,C);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+C)}function Z(G,C){let it=n.get(G);if(G.version>0&&it.__version!==G.version){X(it,G,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+C)}let dt={[ls]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},$={[sn]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ot={[su]:i.NEVER,[hu]:i.ALWAYS,[ru]:i.LESS,[Ql]:i.LEQUAL,[ou]:i.EQUAL,[cu]:i.GEQUAL,[au]:i.GREATER,[lu]:i.NOTEQUAL};function ct(G,C){if(C.type===Ln&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Rn||C.magFilter===ea||C.magFilter===Fr||C.magFilter===yi||C.minFilter===Rn||C.minFilter===ea||C.minFilter===Fr||C.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,dt[C.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,dt[C.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,dt[C.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,$[C.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,$[C.minFilter]),C.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,ot[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===sn||C.minFilter!==Fr&&C.minFilter!==yi||C.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Rt(G,C){let it=!1;G.__webglInit===void 0&&(G.__webglInit=!0,C.addEventListener("dispose",U));let Mt=C.source,Ct=p.get(Mt);Ct===void 0&&(Ct={},p.set(Mt,Ct));let Tt=at(C);if(Tt!==G.__cacheKey){Ct[Tt]===void 0&&(Ct[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),Ct[Tt].usedTimes++;let zt=Ct[G.__cacheKey];zt!==void 0&&(Ct[G.__cacheKey].usedTimes--,zt.usedTimes===0&&I(C)),G.__cacheKey=Tt,G.__webglTexture=Ct[Tt].texture}return it}function Dt(G,C,it){return Math.floor(Math.floor(G/it)/C)}function bt(G,C,it,Mt){let Tt=G.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,it,Mt,C.data);else{Tt.sort((u,_)=>u.start-_.start);let zt=0;for(let u=1;u<Tt.length;u++){let _=Tt[zt],M=Tt[u],v=_.start+_.count,N=Dt(M.start,C.width,4),F=Dt(_.start,C.width,4);M.start<=v+1&&N===F&&Dt(M.start+M.count-1,C.width,4)===N?_.count=Math.max(_.count,M.start+M.count-_.start):(++zt,Tt[zt]=M)}Tt.length=zt+1;let Lt=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),l=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let u=0,_=Tt.length;u<_;u++){let M=Tt[u],v=Math.floor(M.start/4),N=Math.ceil(M.count/4),F=v%C.width,A=Math.floor(v/C.width),O=N,et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,F),i.pixelStorei(i.UNPACK_SKIP_ROWS,A),e.texSubImage2D(i.TEXTURE_2D,0,F,A,O,et,it,Mt,C.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,l)}}function T(G,C,it){let Mt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Mt=i.TEXTURE_3D);let Ct=Rt(G,C),Tt=C.source;e.bindTexture(Mt,G.__webglTexture,i.TEXTURE0+it);let zt=n.get(Tt);if(Tt.version!==zt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+it);let Lt=re.getPrimaries(re.workingColorSpace),E=C.colorSpace===Kn?null:re.getPrimaries(C.colorSpace),l=C.colorSpace===Kn||Lt===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=S(C.image,!1,s.maxTextureSize);u=It(C,u);let _=r.convert(C.format,C.colorSpace),M=r.convert(C.type),v=w(C.internalFormat,_,M,C.colorSpace,C.isVideoTexture);ct(Mt,C);let N,F=C.mipmaps,A=C.isVideoTexture!==!0,O=zt.__version===void 0||Ct===!0,et=Tt.dataReady,D=L(C,u);if(C.isDepthTexture)v=b(C.format===Es,C.type),O&&(A?e.texStorage2D(i.TEXTURE_2D,1,v,u.width,u.height):e.texImage2D(i.TEXTURE_2D,0,v,u.width,u.height,0,_,M,null));else if(C.isDataTexture)if(F.length>0){A&&O&&e.texStorage2D(i.TEXTURE_2D,D,v,F[0].width,F[0].height);for(let H=0,q=F.length;H<q;H++)N=F[H],A?et&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,N.width,N.height,_,M,N.data):e.texImage2D(i.TEXTURE_2D,H,v,N.width,N.height,0,_,M,N.data);C.generateMipmaps=!1}else A?(O&&e.texStorage2D(i.TEXTURE_2D,D,v,u.width,u.height),et&&bt(C,u,_,M)):e.texImage2D(i.TEXTURE_2D,0,v,u.width,u.height,0,_,M,u.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){A&&O&&e.texStorage3D(i.TEXTURE_2D_ARRAY,D,v,F[0].width,F[0].height,u.depth);for(let H=0,q=F.length;H<q;H++)if(N=F[H],C.format!==bn)if(_!==null)if(A){if(et)if(C.layerUpdates.size>0){let xt=ac(N.width,N.height,C.format,C.type);for(let St of C.layerUpdates){let Ut=N.data.subarray(St*xt/N.data.BYTES_PER_ELEMENT,(St+1)*xt/N.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,St,N.width,N.height,1,_,Ut)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,N.width,N.height,u.depth,_,N.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,v,N.width,N.height,u.depth,0,N.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,N.width,N.height,u.depth,_,M,N.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,v,N.width,N.height,u.depth,0,_,M,N.data)}else{A&&O&&e.texStorage2D(i.TEXTURE_2D,D,v,F[0].width,F[0].height);for(let H=0,q=F.length;H<q;H++)N=F[H],C.format!==bn?_!==null?A?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,N.width,N.height,_,N.data):e.compressedTexImage2D(i.TEXTURE_2D,H,v,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?et&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,N.width,N.height,_,M,N.data):e.texImage2D(i.TEXTURE_2D,H,v,N.width,N.height,0,_,M,N.data)}else if(C.isDataArrayTexture)if(A){if(O&&e.texStorage3D(i.TEXTURE_2D_ARRAY,D,v,u.width,u.height,u.depth),et)if(C.layerUpdates.size>0){let H=ac(u.width,u.height,C.format,C.type);for(let q of C.layerUpdates){let xt=u.data.subarray(q*H/u.data.BYTES_PER_ELEMENT,(q+1)*H/u.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,u.width,u.height,1,_,M,xt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,_,M,u.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,v,u.width,u.height,u.depth,0,_,M,u.data);else if(C.isData3DTexture)A?(O&&e.texStorage3D(i.TEXTURE_3D,D,v,u.width,u.height,u.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,_,M,u.data)):e.texImage3D(i.TEXTURE_3D,0,v,u.width,u.height,u.depth,0,_,M,u.data);else if(C.isFramebufferTexture){if(O)if(A)e.texStorage2D(i.TEXTURE_2D,D,v,u.width,u.height);else{let H=u.width,q=u.height;for(let xt=0;xt<D;xt++)e.texImage2D(i.TEXTURE_2D,xt,v,H,q,0,_,M,null),H>>=1,q>>=1}}else if(F.length>0){if(A&&O){let H=Ft(F[0]);e.texStorage2D(i.TEXTURE_2D,D,v,H.width,H.height)}for(let H=0,q=F.length;H<q;H++)N=F[H],A?et&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,_,M,N):e.texImage2D(i.TEXTURE_2D,H,v,_,M,N);C.generateMipmaps=!1}else if(A){if(O){let H=Ft(u);e.texStorage2D(i.TEXTURE_2D,D,v,H.width,H.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_,M,u)}else e.texImage2D(i.TEXTURE_2D,0,v,_,M,u);y(C)&&m(Mt),zt.__version=Tt.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function X(G,C,it){if(C.image.length!==6)return;let Mt=Rt(G,C),Ct=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+it);let Tt=n.get(Ct);if(Ct.version!==Tt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+it);let zt=re.getPrimaries(re.workingColorSpace),Lt=C.colorSpace===Kn?null:re.getPrimaries(C.colorSpace),E=C.colorSpace===Kn||zt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let l=C.isCompressedTexture||C.image[0].isCompressedTexture,u=C.image[0]&&C.image[0].isDataTexture,_=[];for(let q=0;q<6;q++)!l&&!u?_[q]=S(C.image[q],!0,s.maxCubemapSize):_[q]=u?C.image[q].image:C.image[q],_[q]=It(C,_[q]);let M=_[0],v=r.convert(C.format,C.colorSpace),N=r.convert(C.type),F=w(C.internalFormat,v,N,C.colorSpace),A=C.isVideoTexture!==!0,O=Tt.__version===void 0||Mt===!0,et=Ct.dataReady,D=L(C,M);ct(i.TEXTURE_CUBE_MAP,C);let H;if(l){A&&O&&e.texStorage2D(i.TEXTURE_CUBE_MAP,D,F,M.width,M.height);for(let q=0;q<6;q++){H=_[q].mipmaps;for(let xt=0;xt<H.length;xt++){let St=H[xt];C.format!==bn?v!==null?A?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt,0,0,St.width,St.height,v,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt,F,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt,0,0,St.width,St.height,v,N,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt,F,St.width,St.height,0,v,N,St.data)}}}else{if(H=C.mipmaps,A&&O){H.length>0&&D++;let q=Ft(_[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,D,F,q.width,q.height)}for(let q=0;q<6;q++)if(u){A?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,_[q].width,_[q].height,v,N,_[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,F,_[q].width,_[q].height,0,v,N,_[q].data);for(let xt=0;xt<H.length;xt++){let Ut=H[xt].image[q].image;A?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt+1,0,0,Ut.width,Ut.height,v,N,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt+1,F,Ut.width,Ut.height,0,v,N,Ut.data)}}else{A?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,v,N,_[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,F,v,N,_[q]);for(let xt=0;xt<H.length;xt++){let St=H[xt];A?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt+1,0,0,v,N,St.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,xt+1,F,v,N,St.image[q])}}}y(C)&&m(i.TEXTURE_CUBE_MAP),Tt.__version=Ct.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function st(G,C,it,Mt,Ct,Tt){let zt=r.convert(it.format,it.colorSpace),Lt=r.convert(it.type),E=w(it.internalFormat,zt,Lt,it.colorSpace),l=n.get(C),u=n.get(it);if(u.__renderTarget=C,!l.__hasExternalTextures){let _=Math.max(1,C.width>>Tt),M=Math.max(1,C.height>>Tt);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,Tt,E,_,M,C.depth,0,zt,Lt,null):e.texImage2D(Ct,Tt,E,_,M,0,zt,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,Ct,u.__webglTexture,0,_t(C)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,Ct,u.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(G,C,it){if(i.bindRenderbuffer(i.RENDERBUFFER,G),C.depthBuffer){let Mt=C.depthTexture,Ct=Mt&&Mt.isDepthTexture?Mt.type:null,Tt=b(C.stencilBuffer,Ct),zt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=_t(C);vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Tt,C.width,C.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Tt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,G)}else{let Mt=C.textures;for(let Ct=0;Ct<Mt.length;Ct++){let Tt=Mt[Ct],zt=r.convert(Tt.format,Tt.colorSpace),Lt=r.convert(Tt.type),E=w(Tt.internalFormat,zt,Lt,Tt.colorSpace),l=_t(C);it&&vt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,l,E,C.width,C.height):vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,l,E,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,E,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(G,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Mt=n.get(C.depthTexture);Mt.__renderTarget=C,(!Mt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),rt(C.depthTexture,0);let Ct=Mt.__webglTexture,Tt=_t(C);if(C.depthTexture.format===cs)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ct,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ct,0);else if(C.depthTexture.format===Es)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ct,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function ft(G){let C=n.get(G),it=G.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==G.depthTexture){let Mt=G.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Mt){let Ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Mt.removeEventListener("dispose",Ct)};Mt.addEventListener("dispose",Ct),C.__depthDisposeCallback=Ct}C.__boundDepthTexture=Mt}if(G.depthTexture&&!C.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let Mt=G.texture.mipmaps;Mt&&Mt.length>0?W(C.__webglFramebuffer[0],G):W(C.__webglFramebuffer,G)}else if(it){C.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Mt]),C.__webglDepthbuffer[Mt]===void 0)C.__webglDepthbuffer[Mt]=i.createRenderbuffer(),mt(C.__webglDepthbuffer[Mt],G,!1);else{let Ct=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Tt)}}else{let Mt=G.texture.mipmaps;if(Mt&&Mt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),mt(C.__webglDepthbuffer,G,!1);else{let Ct=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(G,C,it){let Mt=n.get(G);C!==void 0&&st(Mt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&ft(G)}function z(G){let C=G.texture,it=n.get(G),Mt=n.get(C);G.addEventListener("dispose",k);let Ct=G.textures,Tt=G.isWebGLCubeRenderTarget===!0,zt=Ct.length>1;if(zt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=C.version,o.memory.textures++),Tt){it.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0){it.__webglFramebuffer[Lt]=[];for(let E=0;E<C.mipmaps.length;E++)it.__webglFramebuffer[Lt][E]=i.createFramebuffer()}else it.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){it.__webglFramebuffer=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)it.__webglFramebuffer[Lt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Lt=0,E=Ct.length;Lt<E;Lt++){let l=n.get(Ct[Lt]);l.__webglTexture===void 0&&(l.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&vt(G)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Ct.length;Lt++){let E=Ct[Lt];it.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[Lt]);let l=r.convert(E.format,E.colorSpace),u=r.convert(E.type),_=w(E.internalFormat,l,u,E.colorSpace,G.isXRRenderTarget===!0),M=_t(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,M,_,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,it.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(it.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,C);for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0)for(let E=0;E<C.mipmaps.length;E++)st(it.__webglFramebuffer[Lt][E],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,E);else st(it.__webglFramebuffer[Lt],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);y(C)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Lt=0,E=Ct.length;Lt<E;Lt++){let l=Ct[Lt],u=n.get(l),_=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(_=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_,u.__webglTexture),ct(_,l),st(it.__webglFramebuffer,G,l,i.COLOR_ATTACHMENT0+Lt,_,0),y(l)&&m(_)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Lt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Mt.__webglTexture),ct(Lt,C),C.mipmaps&&C.mipmaps.length>0)for(let E=0;E<C.mipmaps.length;E++)st(it.__webglFramebuffer[E],G,C,i.COLOR_ATTACHMENT0,Lt,E);else st(it.__webglFramebuffer,G,C,i.COLOR_ATTACHMENT0,Lt,0);y(C)&&m(Lt),e.unbindTexture()}G.depthBuffer&&ft(G)}function lt(G){let C=G.textures;for(let it=0,Mt=C.length;it<Mt;it++){let Ct=C[it];if(y(Ct)){let Tt=R(G),zt=n.get(Ct).__webglTexture;e.bindTexture(Tt,zt),m(Tt),e.unbindTexture()}}}let nt=[],tt=[];function ht(G){if(G.samples>0){if(vt(G)===!1){let C=G.textures,it=G.width,Mt=G.height,Ct=i.COLOR_BUFFER_BIT,Tt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(G),Lt=C.length>1;if(Lt)for(let l=0;l<C.length;l++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+l,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+l,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let E=G.texture.mipmaps;E&&E.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let l=0;l<C.length;l++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[l]);let u=n.get(C[l]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,u,0)}i.blitFramebuffer(0,0,it,Mt,0,0,it,Mt,Ct,i.NEAREST),c===!0&&(nt.length=0,tt.length=0,nt.push(i.COLOR_ATTACHMENT0+l),G.depthBuffer&&G.resolveDepthBuffer===!1&&(nt.push(Tt),tt.push(Tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let l=0;l<C.length;l++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+l,i.RENDERBUFFER,zt.__webglColorRenderbuffer[l]);let u=n.get(C[l]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+l,i.TEXTURE_2D,u,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){let C=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function _t(G){return Math.min(s.maxSamples,G.samples)}function vt(G){let C=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function At(G){let C=o.render.frame;d.get(G)!==C&&(d.set(G,C),G.update())}function It(G,C){let it=G.colorSpace,Mt=G.format,Ct=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||it!==Ii&&it!==Kn&&(re.getTransfer(it)===ce?(Mt!==bn||Ct!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),C}function Ft(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(h.width=G.naturalWidth||G.width,h.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(h.width=G.displayWidth,h.height=G.displayHeight):(h.width=G.width,h.height=G.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.setTexture2D=rt,this.setTexture2DArray=K,this.setTexture3D=ut,this.setTextureCube=Z,this.rebindTextures=yt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=st,this.useMultisampledRTT=vt}function U_(i,t){function e(n,s=Kn){let r,o=re.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===ql)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===na)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Jl)return i.RGB;if(n===bn)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===jl)return i.RG;if(n===aa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===Or||n===Br||n===kr||n===zr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===ua||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===pa)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===_a||n===xa||n===ya||n===va||n===Ma||n===Sa||n===ba||n===wa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Pa||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===La||n===Ua||n===Na||n===Fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:N_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,f=null,p=null,g=null,x=null,S=typeof XRWebGLBinding<"u",y=new vc,m={},R=e.getContextAttributes(),w=null,b=null,L=[],U=[],k=new Nt,B=null,I=new ze;I.viewport=new le;let P=new ze;P.viewport=new le;let Y=[I,P],J=new Wo,j=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let X=L[T];return X===void 0&&(X=new ps,L[T]=X),X.getTargetRaySpace()},this.getControllerGrip=function(T){let X=L[T];return X===void 0&&(X=new ps,L[T]=X),X.getGripSpace()},this.getHand=function(T){let X=L[T];return X===void 0&&(X=new ps,L[T]=X),X.getHandSpace()};function rt(T){let X=U.indexOf(T.inputSource);if(X===-1)return;let st=L[X];st!==void 0&&(st.update(T.inputSource,T.frame,h||o),st.dispatchEvent({type:T.type,data:T.inputSource}))}function K(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ut);for(let T=0;T<L.length;T++){let X=U[T];X!==null&&(U[T]=null,L[T].disconnect(X))}j=null,at=null,y.reset();for(let T in m)delete m[T];t.setRenderTarget(w),g=null,p=null,f=null,s=null,b=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(T){h=T},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ut),R.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(k),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,mt=null,W=null;R.depth&&(W=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=R.stencil?Es:cs,mt=R.stencil?ws:vi);let ft={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ft),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Nn(p.textureWidth,p.textureHeight,{format:bn,type:Dn,depthTexture:new pr(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let st={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new Nn(g.framebufferWidth,g.framebufferHeight,{format:bn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ut(T){for(let X=0;X<T.removed.length;X++){let st=T.removed[X],mt=U.indexOf(st);mt>=0&&(U[mt]=null,L[mt].disconnect(st))}for(let X=0;X<T.added.length;X++){let st=T.added[X],mt=U.indexOf(st);if(mt===-1){for(let ft=0;ft<L.length;ft++)if(ft>=U.length){U.push(st),mt=ft;break}else if(U[ft]===null){U[ft]=st,mt=ft;break}if(mt===-1)break}let W=L[mt];W&&W.connect(st)}}let Z=new Q,dt=new Q;function $(T,X,st){Z.setFromMatrixPosition(X.matrixWorld),dt.setFromMatrixPosition(st.matrixWorld);let mt=Z.distanceTo(dt),W=X.projectionMatrix.elements,ft=st.projectionMatrix.elements,yt=W[14]/(W[10]-1),z=W[14]/(W[10]+1),lt=(W[9]+1)/W[5],nt=(W[9]-1)/W[5],tt=(W[8]-1)/W[0],ht=(ft[8]+1)/ft[0],_t=yt*tt,vt=yt*ht,At=mt/(-tt+ht),It=At*-tt;if(X.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(It),T.translateZ(At),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),W[10]===-1)T.projectionMatrix.copy(X.projectionMatrix),T.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Ft=yt+At,G=z+At,C=_t-It,it=vt+(mt-It),Mt=lt*z/G*Ft,Ct=nt*z/G*Ft;T.projectionMatrix.makePerspective(C,it,Mt,Ct,Ft,G),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function ot(T,X){X===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(X.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let X=T.near,st=T.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(st=y.depthFar)),J.near=P.near=I.near=X,J.far=P.far=I.far=st,(j!==J.near||at!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),j=J.near,at=J.far),J.layers.mask=T.layers.mask|6,I.layers.mask=J.layers.mask&3,P.layers.mask=J.layers.mask&5;let mt=T.parent,W=J.cameras;ot(J,mt);for(let ft=0;ft<W.length;ft++)ot(W[ft],mt);W.length===2?$(J,I,P):J.projectionMatrix.copy(I.projectionMatrix),ct(T,J,mt)};function ct(T,X,st){st===null?T.matrix.copy(X.matrixWorld):(T.matrix.copy(st.matrixWorld),T.matrix.invert(),T.matrix.multiply(X.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(X.projectionMatrix),T.projectionMatrixInverse.copy(X.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=hs*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(T){c=T,p!==null&&(p.fixedFoveation=T),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=T)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function(T){return m[T]};let Rt=null;function Dt(T,X){if(d=X.getViewerPose(h||o),x=X,d!==null){let st=d.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let mt=!1;st.length!==J.cameras.length&&(J.cameras.length=0,mt=!0);for(let z=0;z<st.length;z++){let lt=st[z],nt=null;if(g!==null)nt=g.getViewport(lt);else{let ht=f.getViewSubImage(p,lt);nt=ht.viewport,z===0&&(t.setRenderTargetTextures(b,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(b))}let tt=Y[z];tt===void 0&&(tt=new ze,tt.layers.enable(z),tt.viewport=new le,Y[z]=tt),tt.matrix.fromArray(lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(nt.x,nt.y,nt.width,nt.height),z===0&&(J.matrix.copy(tt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),mt===!0&&J.cameras.push(tt)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let z=f.getDepthInformation(st[0]);z&&z.isValid&&z.texture&&y.init(z,s.renderState)}if(W&&W.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let z=0;z<st.length;z++){let lt=st[z].camera;if(lt){let nt=m[lt];nt||(nt=new mr,m[lt]=nt);let tt=f.getCameraImage(lt);nt.sourceTexture=tt}}}}for(let st=0;st<L.length;st++){let mt=U[st],W=L[st];mt!==null&&W!==void 0&&W.update(mt,X,h||o)}Rt&&Rt(T,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let bt=new Hu;bt.setAnimationLoop(Dt),this.setAnimationLoop=function(T){Rt=T},this.dispose=function(){}}},Vi=new Cn,O_=new pe;function B_(i,t){function e(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,ic(i)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function s(y,m,R,w,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(y,m):m.isMeshToonMaterial?(r(y,m),f(y,m)):m.isMeshPhongMaterial?(r(y,m),d(y,m)):m.isMeshStandardMaterial?(r(y,m),p(y,m),m.isMeshPhysicalMaterial&&g(y,m,b)):m.isMeshMatcapMaterial?(r(y,m),x(y,m)):m.isMeshDepthMaterial?r(y,m):m.isMeshDistanceMaterial?(r(y,m),S(y,m)):m.isMeshNormalMaterial?r(y,m):m.isLineBasicMaterial?(o(y,m),m.isLineDashedMaterial&&a(y,m)):m.isPointsMaterial?c(y,m,R,w):m.isSpriteMaterial?h(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,e(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===Ke&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,e(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===Ke&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,e(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,e(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let R=t.get(m),w=R.envMap,b=R.envMapRotation;w&&(y.envMap.value=w,Vi.copy(b),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),y.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Vi)),y.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,y.aoMapTransform))}function o(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform))}function a(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function c(y,m,R,w){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*R,y.scale.value=w*.5,m.map&&(y.map.value=m.map,e(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function h(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function d(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function f(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function p(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function g(y,m,R){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,m){m.matcap&&(y.matcap.value=m.matcap)}function S(y,m){let R=t.get(m).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,w){let b=w.program;n.uniformBlockBinding(R,b)}function h(R,w){let b=s[R.id];b===void 0&&(x(R),b=d(R),s[R.id]=b,R.addEventListener("dispose",y));let L=w.program;n.updateUBOMapping(R,L);let U=t.render.frame;r[R.id]!==U&&(p(R),r[R.id]=U)}function d(R){let w=f();R.__bindingPointIndex=w;let b=i.createBuffer(),L=R.__size,U=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let w=s[R.id],b=R.uniforms,L=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let U=0,k=b.length;U<k;U++){let B=Array.isArray(b[U])?b[U]:[b[U]];for(let I=0,P=B.length;I<P;I++){let Y=B[I];if(g(Y,U,I,L)===!0){let J=Y.__offset,j=Array.isArray(Y.value)?Y.value:[Y.value],at=0;for(let rt=0;rt<j.length;rt++){let K=j[rt],ut=S(K);typeof K=="number"||typeof K=="boolean"?(Y.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,J+at,Y.__data)):K.isMatrix3?(Y.__data[0]=K.elements[0],Y.__data[1]=K.elements[1],Y.__data[2]=K.elements[2],Y.__data[3]=0,Y.__data[4]=K.elements[3],Y.__data[5]=K.elements[4],Y.__data[6]=K.elements[5],Y.__data[7]=0,Y.__data[8]=K.elements[6],Y.__data[9]=K.elements[7],Y.__data[10]=K.elements[8],Y.__data[11]=0):(K.toArray(Y.__data,at),at+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,Y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(R,w,b,L){let U=R.value,k=w+"_"+b;if(L[k]===void 0)return typeof U=="number"||typeof U=="boolean"?L[k]=U:L[k]=U.clone(),!0;{let B=L[k];if(typeof U=="number"||typeof U=="boolean"){if(B!==U)return L[k]=U,!0}else if(B.equals(U)===!1)return B.copy(U),!0}return!1}function x(R){let w=R.uniforms,b=0,L=16;for(let k=0,B=w.length;k<B;k++){let I=Array.isArray(w[k])?w[k]:[w[k]];for(let P=0,Y=I.length;P<Y;P++){let J=I[P],j=Array.isArray(J.value)?J.value:[J.value];for(let at=0,rt=j.length;at<rt;at++){let K=j[at],ut=S(K),Z=b%L,dt=Z%ut.boundary,$=Z+dt;b+=dt,$!==0&&L-$<ut.storage&&(b+=L-$),J.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=b,b+=ut.storage}}}let U=b%L;return U>0&&(b+=L-U),R.__size=b,R.__cache={},this}function S(R){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function y(R){let w=R.target;w.removeEventListener("dispose",y);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Va=class{constructor(t={}){let{canvas:e=uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=new Uint32Array(4),S=new Int32Array(4),y=null,m=null,R=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1;this._outputColorSpace=ke;let U=0,k=0,B=null,I=-1,P=null,Y=new le,J=new le,j=null,at=new Qt(0),rt=0,K=e.width,ut=e.height,Z=1,dt=null,$=null,ot=new le(0,0,K,ut),ct=new le(0,0,K,ut),Rt=!1,Dt=new ms,bt=!1,T=!1,X=new pe,st=new Q,mt=new le,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function yt(){return B===null?Z:1}let z=n;function lt(V,pt){return e.getContext(V,pt)}try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",H,!1),z===null){let pt="webgl2";if(z=lt(pt,V),z===null)throw lt(pt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let nt,tt,ht,_t,vt,At,It,Ft,G,C,it,Mt,Ct,Tt,zt,Lt,E,l,u,_,M,v,N,F;function A(){nt=new i0(z),nt.init(),v=new U_(z,nt),tt=new Jg(z,nt,t,v),ht=new D_(z,nt),tt.reversedDepthBuffer&&p&&ht.buffers.depth.setReversed(!0),_t=new o0(z),vt=new y_,At=new L_(z,nt,ht,vt,tt,v,_t),It=new Kg(b),Ft=new n0(b),G=new fp(z),N=new Zg(z,G),C=new s0(z,G,_t,N),it=new l0(z,C,G,_t),u=new a0(z,tt,At),Lt=new jg(vt),Mt=new x_(b,It,Ft,nt,tt,N,Lt),Ct=new B_(b,vt),Tt=new M_,zt=new A_(nt),l=new Yg(b,It,Ft,ht,it,g,c),E=new I_(b,it,tt),F=new k_(z,_t,tt,ht),_=new $g(z,nt,_t),M=new r0(z,nt,_t),_t.programs=Mt.programs,b.capabilities=tt,b.extensions=nt,b.properties=vt,b.renderLists=Tt,b.shadowMap=E,b.state=ht,b.info=_t}A();let O=new Mc(b,z);this.xr=O,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let V=nt.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=nt.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(V){V!==void 0&&(Z=V,this.setSize(K,ut,!1))},this.getSize=function(V){return V.set(K,ut)},this.setSize=function(V,pt,wt=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=V,ut=pt,e.width=Math.floor(V*Z),e.height=Math.floor(pt*Z),wt===!0&&(e.style.width=V+"px",e.style.height=pt+"px"),this.setViewport(0,0,V,pt)},this.getDrawingBufferSize=function(V){return V.set(K*Z,ut*Z).floor()},this.setDrawingBufferSize=function(V,pt,wt){K=V,ut=pt,Z=wt,e.width=Math.floor(V*wt),e.height=Math.floor(pt*wt),this.setViewport(0,0,V,pt)},this.getCurrentViewport=function(V){return V.copy(Y)},this.getViewport=function(V){return V.copy(ot)},this.setViewport=function(V,pt,wt,Et){V.isVector4?ot.set(V.x,V.y,V.z,V.w):ot.set(V,pt,wt,Et),ht.viewport(Y.copy(ot).multiplyScalar(Z).round())},this.getScissor=function(V){return V.copy(ct)},this.setScissor=function(V,pt,wt,Et){V.isVector4?ct.set(V.x,V.y,V.z,V.w):ct.set(V,pt,wt,Et),ht.scissor(J.copy(ct).multiplyScalar(Z).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(V){ht.setScissorTest(Rt=V)},this.setOpaqueSort=function(V){dt=V},this.setTransparentSort=function(V){$=V},this.getClearColor=function(V){return V.copy(l.getClearColor())},this.setClearColor=function(){l.setClearColor(...arguments)},this.getClearAlpha=function(){return l.getClearAlpha()},this.setClearAlpha=function(){l.setClearAlpha(...arguments)},this.clear=function(V=!0,pt=!0,wt=!0){let Et=0;if(V){let gt=!1;if(B!==null){let Ot=B.texture.format;gt=Ot===la||Ot===aa||Ot===oa}if(gt){let Ot=B.texture.type,kt=Ot===Dn||Ot===vi||Ot===Ss||Ot===ws||Ot===ia||Ot===sa,Gt=l.getClearColor(),Vt=l.getClearAlpha(),qt=Gt.r,Yt=Gt.g,Wt=Gt.b;kt?(x[0]=qt,x[1]=Yt,x[2]=Wt,x[3]=Vt,z.clearBufferuiv(z.COLOR,0,x)):(S[0]=qt,S[1]=Yt,S[2]=Wt,S[3]=Vt,z.clearBufferiv(z.COLOR,0,S))}else Et|=z.COLOR_BUFFER_BIT}pt&&(Et|=z.DEPTH_BUFFER_BIT),wt&&(Et|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",H,!1),l.dispose(),Tt.dispose(),zt.dispose(),vt.dispose(),It.dispose(),Ft.dispose(),it.dispose(),N.dispose(),F.dispose(),Mt.dispose(),O.dispose(),O.removeEventListener("sessionstart",Zt),O.removeEventListener("sessionend",$t),jt.stop()};function et(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let V=_t.autoReset,pt=E.enabled,wt=E.autoUpdate,Et=E.needsUpdate,gt=E.type;A(),_t.autoReset=V,E.enabled=pt,E.autoUpdate=wt,E.needsUpdate=Et,E.type=gt}function H(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function q(V){let pt=V.target;pt.removeEventListener("dispose",q),xt(pt)}function xt(V){St(V),vt.remove(V)}function St(V){let pt=vt.get(V).programs;pt!==void 0&&(pt.forEach(function(wt){Mt.releaseProgram(wt)}),V.isShaderMaterial&&Mt.releaseShaderCache(V))}this.renderBufferDirect=function(V,pt,wt,Et,gt,Ot){pt===null&&(pt=W);let kt=gt.isMesh&&gt.matrixWorld.determinant()<0,Gt=on(V,pt,wt,Et,gt);ht.setMaterial(Et,kt);let Vt=wt.index,qt=1;if(Et.wireframe===!0){if(Vt=C.getWireframeAttribute(wt),Vt===void 0)return;qt=2}let Yt=wt.drawRange,Wt=wt.attributes.position,ie=Yt.start*qt,de=(Yt.start+Yt.count)*qt;Ot!==null&&(ie=Math.max(ie,Ot.start*qt),de=Math.min(de,(Ot.start+Ot.count)*qt)),Vt!==null?(ie=Math.max(ie,0),de=Math.min(de,Vt.count)):Wt!=null&&(ie=Math.max(ie,0),de=Math.min(de,Wt.count));let Te=de-ie;if(Te<0||Te===1/0)return;N.setup(gt,Et,Gt,wt,Vt);let ye,ge=_;if(Vt!==null&&(ye=G.get(Vt),ge=M,ge.setIndex(ye)),gt.isMesh)Et.wireframe===!0?(ht.setLineWidth(Et.wireframeLinewidth*yt()),ge.setMode(z.LINES)):ge.setMode(z.TRIANGLES);else if(gt.isLine){let Xt=Et.linewidth;Xt===void 0&&(Xt=1),ht.setLineWidth(Xt*yt()),gt.isLineSegments?ge.setMode(z.LINES):gt.isLineLoop?ge.setMode(z.LINE_LOOP):ge.setMode(z.LINE_STRIP)}else gt.isPoints?ge.setMode(z.POINTS):gt.isSprite&&ge.setMode(z.TRIANGLES);if(gt.isBatchedMesh)if(gt._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount,gt._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ge.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let Xt=gt._multiDrawStarts,Me=gt._multiDrawCounts,ae=gt._multiDrawCount,an=Vt?G.get(Vt).bytesPerElement:1,qi=vt.get(Et).currentProgram.getUniforms();for(let ln=0;ln<ae;ln++)qi.setValue(z,"_gl_DrawID",ln),ge.render(Xt[ln]/an,Me[ln])}else if(gt.isInstancedMesh)ge.renderInstances(ie,Te,gt.count);else if(wt.isInstancedBufferGeometry){let Xt=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,Me=Math.min(wt.instanceCount,Xt);ge.renderInstances(ie,Te,Me)}else ge.render(ie,Te)};function Ut(V,pt,wt){V.transparent===!0&&V.side===Qe&&V.forceSinglePass===!1?(V.side=Ke,V.needsUpdate=!0,fe(V,pt,wt),V.side=Zn,V.needsUpdate=!0,fe(V,pt,wt),V.side=Qe):fe(V,pt,wt)}this.compile=function(V,pt,wt=null){wt===null&&(wt=V),m=zt.get(wt),m.init(pt),w.push(m),wt.traverseVisible(function(gt){gt.isLight&&gt.layers.test(pt.layers)&&(m.pushLight(gt),gt.castShadow&&m.pushShadow(gt))}),V!==wt&&V.traverseVisible(function(gt){gt.isLight&&gt.layers.test(pt.layers)&&(m.pushLight(gt),gt.castShadow&&m.pushShadow(gt))}),m.setupLights();let Et=new Set;return V.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let Ot=gt.material;if(Ot)if(Array.isArray(Ot))for(let kt=0;kt<Ot.length;kt++){let Gt=Ot[kt];Ut(Gt,wt,gt),Et.add(Gt)}else Ut(Ot,wt,gt),Et.add(Ot)}),m=w.pop(),Et},this.compileAsync=function(V,pt,wt=null){let Et=this.compile(V,pt,wt);return new Promise(gt=>{function Ot(){if(Et.forEach(function(kt){vt.get(kt).currentProgram.isReady()&&Et.delete(kt)}),Et.size===0){gt(V);return}setTimeout(Ot,10)}nt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Pt=null;function Ht(V){Pt&&Pt(V)}function Zt(){jt.stop()}function $t(){jt.start()}let jt=new Hu;jt.setAnimationLoop(Ht),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(V){Pt=V,O.setAnimationLoop(V),V===null?jt.stop():jt.start()},O.addEventListener("sessionstart",Zt),O.addEventListener("sessionend",$t),this.render=function(V,pt){if(pt!==void 0&&pt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(pt),pt=O.getCamera()),V.isScene===!0&&V.onBeforeRender(b,V,pt,B),m=zt.get(V,w.length),m.init(pt),w.push(m),X.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),Dt.setFromProjectionMatrix(X,An,pt.reversedDepth),T=this.localClippingEnabled,bt=Lt.init(this.clippingPlanes,T),y=Tt.get(V,R.length),y.init(),R.push(y),O.enabled===!0&&O.isPresenting===!0){let Ot=b.xr.getDepthSensingMesh();Ot!==null&&ee(Ot,pt,-1/0,b.sortObjects)}ee(V,pt,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(dt,$),ft=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,ft&&l.addToRenderList(y,V),this.info.render.frame++,bt===!0&&Lt.beginShadows();let wt=m.state.shadowsArray;E.render(wt,V,pt),bt===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Et=y.opaque,gt=y.transmissive;if(m.setupLights(),pt.isArrayCamera){let Ot=pt.cameras;if(gt.length>0)for(let kt=0,Gt=Ot.length;kt<Gt;kt++){let Vt=Ot[kt];ne(Et,gt,V,Vt)}ft&&l.render(V);for(let kt=0,Gt=Ot.length;kt<Gt;kt++){let Vt=Ot[kt];he(y,V,Vt,Vt.viewport)}}else gt.length>0&&ne(Et,gt,V,pt),ft&&l.render(V),he(y,V,pt);B!==null&&k===0&&(At.updateMultisampleRenderTarget(B),At.updateRenderTargetMipmap(B)),V.isScene===!0&&V.onAfterRender(b,V,pt),N.resetDefaultState(),I=-1,P=null,w.pop(),w.length>0?(m=w[w.length-1],bt===!0&&Lt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?y=R[R.length-1]:y=null};function ee(V,pt,wt,Et){if(V.visible===!1)return;if(V.layers.test(pt.layers)){if(V.isGroup)wt=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(pt);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||Dt.intersectsSprite(V)){Et&&mt.setFromMatrixPosition(V.matrixWorld).applyMatrix4(X);let kt=it.update(V),Gt=V.material;Gt.visible&&y.push(V,kt,Gt,wt,mt.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||Dt.intersectsObject(V))){let kt=it.update(V),Gt=V.material;if(Et&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),mt.copy(V.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),mt.copy(kt.boundingSphere.center)),mt.applyMatrix4(V.matrixWorld).applyMatrix4(X)),Array.isArray(Gt)){let Vt=kt.groups;for(let qt=0,Yt=Vt.length;qt<Yt;qt++){let Wt=Vt[qt],ie=Gt[Wt.materialIndex];ie&&ie.visible&&y.push(V,kt,ie,wt,mt.z,Wt)}}else Gt.visible&&y.push(V,kt,Gt,wt,mt.z,null)}}let Ot=V.children;for(let kt=0,Gt=Ot.length;kt<Gt;kt++)ee(Ot[kt],pt,wt,Et)}function he(V,pt,wt,Et){let gt=V.opaque,Ot=V.transmissive,kt=V.transparent;m.setupLightsView(wt),bt===!0&&Lt.setGlobalState(b.clippingPlanes,wt),Et&&ht.viewport(Y.copy(Et)),gt.length>0&&ue(gt,pt,wt),Ot.length>0&&ue(Ot,pt,wt),kt.length>0&&ue(kt,pt,wt),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ne(V,pt,wt,Et){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Et.id]===void 0&&(m.state.transmissionRenderTarget[Et.id]=new Nn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?bs:Dn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let Ot=m.state.transmissionRenderTarget[Et.id],kt=Et.viewport||Y;Ot.setSize(kt.z*b.transmissionResolutionScale,kt.w*b.transmissionResolutionScale);let Gt=b.getRenderTarget(),Vt=b.getActiveCubeFace(),qt=b.getActiveMipmapLevel();b.setRenderTarget(Ot),b.getClearColor(at),rt=b.getClearAlpha(),rt<1&&b.setClearColor(16777215,.5),b.clear(),ft&&l.render(wt);let Yt=b.toneMapping;b.toneMapping=jn;let Wt=Et.viewport;if(Et.viewport!==void 0&&(Et.viewport=void 0),m.setupLightsView(Et),bt===!0&&Lt.setGlobalState(b.clippingPlanes,Et),ue(V,wt,Et),At.updateMultisampleRenderTarget(Ot),At.updateRenderTargetMipmap(Ot),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let de=0,Te=pt.length;de<Te;de++){let ye=pt[de],ge=ye.object,Xt=ye.geometry,Me=ye.material,ae=ye.group;if(Me.side===Qe&&ge.layers.test(Et.layers)){let an=Me.side;Me.side=Ke,Me.needsUpdate=!0,_e(ge,wt,Et,Xt,Me,ae),Me.side=an,Me.needsUpdate=!0,ie=!0}}ie===!0&&(At.updateMultisampleRenderTarget(Ot),At.updateRenderTargetMipmap(Ot))}b.setRenderTarget(Gt,Vt,qt),b.setClearColor(at,rt),Wt!==void 0&&(Et.viewport=Wt),b.toneMapping=Yt}function ue(V,pt,wt){let Et=pt.isScene===!0?pt.overrideMaterial:null;for(let gt=0,Ot=V.length;gt<Ot;gt++){let kt=V[gt],Gt=kt.object,Vt=kt.geometry,qt=kt.group,Yt=kt.material;Yt.allowOverride===!0&&Et!==null&&(Yt=Et),Gt.layers.test(wt.layers)&&_e(Gt,pt,wt,Vt,Yt,qt)}}function _e(V,pt,wt,Et,gt,Ot){V.onBeforeRender(b,pt,wt,Et,gt,Ot),V.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),gt.onBeforeRender(b,pt,wt,Et,V,Ot),gt.transparent===!0&&gt.side===Qe&&gt.forceSinglePass===!1?(gt.side=Ke,gt.needsUpdate=!0,b.renderBufferDirect(wt,pt,Et,gt,V,Ot),gt.side=Zn,gt.needsUpdate=!0,b.renderBufferDirect(wt,pt,Et,gt,V,Ot),gt.side=Qe):b.renderBufferDirect(wt,pt,Et,gt,V,Ot),V.onAfterRender(b,pt,wt,Et,gt,Ot)}function fe(V,pt,wt){pt.isScene!==!0&&(pt=W);let Et=vt.get(V),gt=m.state.lights,Ot=m.state.shadowsArray,kt=gt.state.version,Gt=Mt.getParameters(V,gt.state,Ot,pt,wt),Vt=Mt.getProgramCacheKey(Gt),qt=Et.programs;Et.environment=V.isMeshStandardMaterial?pt.environment:null,Et.fog=pt.fog,Et.envMap=(V.isMeshStandardMaterial?Ft:It).get(V.envMap||Et.environment),Et.envMapRotation=Et.environment!==null&&V.envMap===null?pt.environmentRotation:V.envMapRotation,qt===void 0&&(V.addEventListener("dispose",q),qt=new Map,Et.programs=qt);let Yt=qt.get(Vt);if(Yt!==void 0){if(Et.currentProgram===Yt&&Et.lightsStateVersion===kt)return Ee(V,Gt),Yt}else Gt.uniforms=Mt.getUniforms(V),V.onBeforeCompile(Gt,b),Yt=Mt.acquireProgram(Gt,Vt),qt.set(Vt,Yt),Et.uniforms=Gt.uniforms;let Wt=Et.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Wt.clippingPlanes=Lt.uniform),Ee(V,Gt),Et.needsLights=zs(V),Et.lightsStateVersion=kt,Et.needsLights&&(Wt.ambientLightColor.value=gt.state.ambient,Wt.lightProbe.value=gt.state.probe,Wt.directionalLights.value=gt.state.directional,Wt.directionalLightShadows.value=gt.state.directionalShadow,Wt.spotLights.value=gt.state.spot,Wt.spotLightShadows.value=gt.state.spotShadow,Wt.rectAreaLights.value=gt.state.rectArea,Wt.ltc_1.value=gt.state.rectAreaLTC1,Wt.ltc_2.value=gt.state.rectAreaLTC2,Wt.pointLights.value=gt.state.point,Wt.pointLightShadows.value=gt.state.pointShadow,Wt.hemisphereLights.value=gt.state.hemi,Wt.directionalShadowMap.value=gt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,Wt.spotShadowMap.value=gt.state.spotShadowMap,Wt.spotLightMatrix.value=gt.state.spotLightMatrix,Wt.spotLightMap.value=gt.state.spotLightMap,Wt.pointShadowMap.value=gt.state.pointShadowMap,Wt.pointShadowMatrix.value=gt.state.pointShadowMatrix),Et.currentProgram=Yt,Et.uniformsList=null,Yt}function xe(V){if(V.uniformsList===null){let pt=V.currentProgram.getUniforms();V.uniformsList=Rs.seqWithValue(pt.seq,V.uniforms)}return V.uniformsList}function Ee(V,pt){let wt=vt.get(V);wt.outputColorSpace=pt.outputColorSpace,wt.batching=pt.batching,wt.batchingColor=pt.batchingColor,wt.instancing=pt.instancing,wt.instancingColor=pt.instancingColor,wt.instancingMorph=pt.instancingMorph,wt.skinning=pt.skinning,wt.morphTargets=pt.morphTargets,wt.morphNormals=pt.morphNormals,wt.morphColors=pt.morphColors,wt.morphTargetsCount=pt.morphTargetsCount,wt.numClippingPlanes=pt.numClippingPlanes,wt.numIntersection=pt.numClipIntersection,wt.vertexAlphas=pt.vertexAlphas,wt.vertexTangents=pt.vertexTangents,wt.toneMapping=pt.toneMapping}function on(V,pt,wt,Et,gt){pt.isScene!==!0&&(pt=W),At.resetTextureUnits();let Ot=pt.fog,kt=Et.isMeshStandardMaterial?pt.environment:null,Gt=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ii,Vt=(Et.isMeshStandardMaterial?Ft:It).get(Et.envMap||kt),qt=Et.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,Yt=!!wt.attributes.tangent&&(!!Et.normalMap||Et.anisotropy>0),Wt=!!wt.morphAttributes.position,ie=!!wt.morphAttributes.normal,de=!!wt.morphAttributes.color,Te=jn;Et.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Te=b.toneMapping);let ye=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,ge=ye!==void 0?ye.length:0,Xt=vt.get(Et),Me=m.state.lights;if(bt===!0&&(T===!0||V!==P)){let $e=V===P&&Et.id===I;Lt.setState(Et,V,$e)}let ae=!1;Et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Me.state.version||Xt.outputColorSpace!==Gt||gt.isBatchedMesh&&Xt.batching===!1||!gt.isBatchedMesh&&Xt.batching===!0||gt.isBatchedMesh&&Xt.batchingColor===!0&&gt.colorTexture===null||gt.isBatchedMesh&&Xt.batchingColor===!1&&gt.colorTexture!==null||gt.isInstancedMesh&&Xt.instancing===!1||!gt.isInstancedMesh&&Xt.instancing===!0||gt.isSkinnedMesh&&Xt.skinning===!1||!gt.isSkinnedMesh&&Xt.skinning===!0||gt.isInstancedMesh&&Xt.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&Xt.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&Xt.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&Xt.instancingMorph===!1&&gt.morphTexture!==null||Xt.envMap!==Vt||Et.fog===!0&&Xt.fog!==Ot||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Lt.numPlanes||Xt.numIntersection!==Lt.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Yt||Xt.morphTargets!==Wt||Xt.morphNormals!==ie||Xt.morphColors!==de||Xt.toneMapping!==Te||Xt.morphTargetsCount!==ge)&&(ae=!0):(ae=!0,Xt.__version=Et.version);let an=Xt.currentProgram;ae===!0&&(an=fe(Et,pt,gt));let qi=!1,ln=!1,Gs=!1,Se=an.getUniforms(),xn=Xt.uniforms;if(ht.useProgram(an.program)&&(qi=!0,ln=!0,Gs=!0),Et.id!==I&&(I=Et.id,ln=!0),qi||P!==V){ht.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Se.setValue(z,"projectionMatrix",V.projectionMatrix),Se.setValue(z,"viewMatrix",V.matrixWorldInverse);let en=Se.map.cameraPosition;en!==void 0&&en.setValue(z,st.setFromMatrixPosition(V.matrixWorld)),tt.logarithmicDepthBuffer&&Se.setValue(z,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Et.isMeshPhongMaterial||Et.isMeshToonMaterial||Et.isMeshLambertMaterial||Et.isMeshBasicMaterial||Et.isMeshStandardMaterial||Et.isShaderMaterial)&&Se.setValue(z,"isOrthographic",V.isOrthographicCamera===!0),P!==V&&(P=V,ln=!0,Gs=!0)}if(gt.isSkinnedMesh){Se.setOptional(z,gt,"bindMatrix"),Se.setOptional(z,gt,"bindMatrixInverse");let $e=gt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Se.setValue(z,"boneTexture",$e.boneTexture,At))}gt.isBatchedMesh&&(Se.setOptional(z,gt,"batchingTexture"),Se.setValue(z,"batchingTexture",gt._matricesTexture,At),Se.setOptional(z,gt,"batchingIdTexture"),Se.setValue(z,"batchingIdTexture",gt._indirectTexture,At),Se.setOptional(z,gt,"batchingColorTexture"),gt._colorsTexture!==null&&Se.setValue(z,"batchingColorTexture",gt._colorsTexture,At));let yn=wt.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&u.update(gt,wt,an),(ln||Xt.receiveShadow!==gt.receiveShadow)&&(Xt.receiveShadow=gt.receiveShadow,Se.setValue(z,"receiveShadow",gt.receiveShadow)),Et.isMeshGouraudMaterial&&Et.envMap!==null&&(xn.envMap.value=Vt,xn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Et.isMeshStandardMaterial&&Et.envMap===null&&pt.environment!==null&&(xn.envMapIntensity.value=pt.environmentIntensity),ln&&(Se.setValue(z,"toneMappingExposure",b.toneMappingExposure),Xt.needsLights&&ks(xn,Gs),Ot&&Et.fog===!0&&Ct.refreshFogUniforms(xn,Ot),Ct.refreshMaterialUniforms(xn,Et,Z,ut,m.state.transmissionRenderTarget[V.id]),Rs.upload(z,xe(Xt),xn,At)),Et.isShaderMaterial&&Et.uniformsNeedUpdate===!0&&(Rs.upload(z,xe(Xt),xn,At),Et.uniformsNeedUpdate=!1),Et.isSpriteMaterial&&Se.setValue(z,"center",gt.center),Se.setValue(z,"modelViewMatrix",gt.modelViewMatrix),Se.setValue(z,"normalMatrix",gt.normalMatrix),Se.setValue(z,"modelMatrix",gt.matrixWorld),Et.isShaderMaterial||Et.isRawShaderMaterial){let $e=Et.uniformsGroups;for(let en=0,el=$e.length;en<el;en++){let Si=$e[en];F.update(Si,an),F.bind(Si,an)}}return an}function ks(V,pt){V.ambientLightColor.needsUpdate=pt,V.lightProbe.needsUpdate=pt,V.directionalLights.needsUpdate=pt,V.directionalLightShadows.needsUpdate=pt,V.pointLights.needsUpdate=pt,V.pointLightShadows.needsUpdate=pt,V.spotLights.needsUpdate=pt,V.spotLightShadows.needsUpdate=pt,V.rectAreaLights.needsUpdate=pt,V.hemisphereLights.needsUpdate=pt}function zs(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(V,pt,wt){let Et=vt.get(V);Et.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Et.__autoAllocateDepthBuffer===!1&&(Et.__useRenderToTexture=!1),vt.get(V.texture).__webglTexture=pt,vt.get(V.depthTexture).__webglTexture=Et.__autoAllocateDepthBuffer?void 0:wt,Et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,pt){let wt=vt.get(V);wt.__webglFramebuffer=pt,wt.__useDefaultFramebuffer=pt===void 0};let Vs=z.createFramebuffer();this.setRenderTarget=function(V,pt=0,wt=0){B=V,U=pt,k=wt;let Et=!0,gt=null,Ot=!1,kt=!1;if(V){let Vt=vt.get(V);if(Vt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(z.FRAMEBUFFER,null),Et=!1;else if(Vt.__webglFramebuffer===void 0)At.setupRenderTarget(V);else if(Vt.__hasExternalTextures)At.rebindTextures(V,vt.get(V.texture).__webglTexture,vt.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Wt=V.depthTexture;if(Vt.__boundDepthTexture!==Wt){if(Wt!==null&&vt.has(Wt)&&(V.width!==Wt.image.width||V.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(V)}}let qt=V.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(kt=!0);let Yt=vt.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Yt[pt])?gt=Yt[pt][wt]:gt=Yt[pt],Ot=!0):V.samples>0&&At.useMultisampledRTT(V)===!1?gt=vt.get(V).__webglMultisampledFramebuffer:Array.isArray(Yt)?gt=Yt[wt]:gt=Yt,Y.copy(V.viewport),J.copy(V.scissor),j=V.scissorTest}else Y.copy(ot).multiplyScalar(Z).floor(),J.copy(ct).multiplyScalar(Z).floor(),j=Rt;if(wt!==0&&(gt=Vs),ht.bindFramebuffer(z.FRAMEBUFFER,gt)&&Et&&ht.drawBuffers(V,gt),ht.viewport(Y),ht.scissor(J),ht.setScissorTest(j),Ot){let Vt=vt.get(V.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt.__webglTexture,wt)}else if(kt){let Vt=pt;for(let qt=0;qt<V.textures.length;qt++){let Yt=vt.get(V.textures[qt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,wt,Vt)}}else if(V!==null&&wt!==0){let Vt=vt.get(V.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Vt.__webglTexture,wt)}I=-1},this.readRenderTargetPixels=function(V,pt,wt,Et,gt,Ot,kt,Gt=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=vt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt){ht.bindFramebuffer(z.FRAMEBUFFER,Vt);try{let qt=V.textures[Gt],Yt=qt.format,Wt=qt.type;if(!tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pt>=0&&pt<=V.width-Et&&wt>=0&&wt<=V.height-gt&&(V.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Gt),z.readPixels(pt,wt,Et,gt,v.convert(Yt),v.convert(Wt),Ot))}finally{let qt=B!==null?vt.get(B).__webglFramebuffer:null;ht.bindFramebuffer(z.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(V,pt,wt,Et,gt,Ot,kt,Gt=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=vt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt)if(pt>=0&&pt<=V.width-Et&&wt>=0&&wt<=V.height-gt){ht.bindFramebuffer(z.FRAMEBUFFER,Vt);let qt=V.textures[Gt],Yt=qt.format,Wt=qt.type;if(!tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.bufferData(z.PIXEL_PACK_BUFFER,Ot.byteLength,z.STREAM_READ),V.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Gt),z.readPixels(pt,wt,Et,gt,v.convert(Yt),v.convert(Wt),0);let de=B!==null?vt.get(B).__webglFramebuffer:null;ht.bindFramebuffer(z.FRAMEBUFFER,de);let Te=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fu(z,Te,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ot),z.deleteBuffer(ie),z.deleteSync(Te),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,pt=null,wt=0){let Et=Math.pow(2,-wt),gt=Math.floor(V.image.width*Et),Ot=Math.floor(V.image.height*Et),kt=pt!==null?pt.x:0,Gt=pt!==null?pt.y:0;At.setTexture2D(V,0),z.copyTexSubImage2D(z.TEXTURE_2D,wt,0,0,kt,Gt,gt,Ot),ht.unbindTexture()};let Of=z.createFramebuffer(),Bf=z.createFramebuffer();this.copyTextureToTexture=function(V,pt,wt=null,Et=null,gt=0,Ot=null){Ot===null&&(gt!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ot=gt,gt=0):Ot=0);let kt,Gt,Vt,qt,Yt,Wt,ie,de,Te,ye=V.isCompressedTexture?V.mipmaps[Ot]:V.image;if(wt!==null)kt=wt.max.x-wt.min.x,Gt=wt.max.y-wt.min.y,Vt=wt.isBox3?wt.max.z-wt.min.z:1,qt=wt.min.x,Yt=wt.min.y,Wt=wt.isBox3?wt.min.z:0;else{let yn=Math.pow(2,-gt);kt=Math.floor(ye.width*yn),Gt=Math.floor(ye.height*yn),V.isDataArrayTexture?Vt=ye.depth:V.isData3DTexture?Vt=Math.floor(ye.depth*yn):Vt=1,qt=0,Yt=0,Wt=0}Et!==null?(ie=Et.x,de=Et.y,Te=Et.z):(ie=0,de=0,Te=0);let ge=v.convert(pt.format),Xt=v.convert(pt.type),Me;pt.isData3DTexture?(At.setTexture3D(pt,0),Me=z.TEXTURE_3D):pt.isDataArrayTexture||pt.isCompressedArrayTexture?(At.setTexture2DArray(pt,0),Me=z.TEXTURE_2D_ARRAY):(At.setTexture2D(pt,0),Me=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,pt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,pt.unpackAlignment);let ae=z.getParameter(z.UNPACK_ROW_LENGTH),an=z.getParameter(z.UNPACK_IMAGE_HEIGHT),qi=z.getParameter(z.UNPACK_SKIP_PIXELS),ln=z.getParameter(z.UNPACK_SKIP_ROWS),Gs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ye.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Wt);let Se=V.isDataArrayTexture||V.isData3DTexture,xn=pt.isDataArrayTexture||pt.isData3DTexture;if(V.isDepthTexture){let yn=vt.get(V),$e=vt.get(pt),en=vt.get(yn.__renderTarget),el=vt.get($e.__renderTarget);ht.bindFramebuffer(z.READ_FRAMEBUFFER,en.__webglFramebuffer),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,el.__webglFramebuffer);for(let Si=0;Si<Vt;Si++)Se&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.get(V).__webglTexture,gt,Wt+Si),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.get(pt).__webglTexture,Ot,Te+Si)),z.blitFramebuffer(qt,Yt,kt,Gt,ie,de,kt,Gt,z.DEPTH_BUFFER_BIT,z.NEAREST);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(gt!==0||V.isRenderTargetTexture||vt.has(V)){let yn=vt.get(V),$e=vt.get(pt);ht.bindFramebuffer(z.READ_FRAMEBUFFER,Of),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bf);for(let en=0;en<Vt;en++)Se?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yn.__webglTexture,gt,Wt+en):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yn.__webglTexture,gt),xn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.__webglTexture,Ot,Te+en):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$e.__webglTexture,Ot),gt!==0?z.blitFramebuffer(qt,Yt,kt,Gt,ie,de,kt,Gt,z.COLOR_BUFFER_BIT,z.NEAREST):xn?z.copyTexSubImage3D(Me,Ot,ie,de,Te+en,qt,Yt,kt,Gt):z.copyTexSubImage2D(Me,Ot,ie,de,qt,Yt,kt,Gt);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else xn?V.isDataTexture||V.isData3DTexture?z.texSubImage3D(Me,Ot,ie,de,Te,kt,Gt,Vt,ge,Xt,ye.data):pt.isCompressedArrayTexture?z.compressedTexSubImage3D(Me,Ot,ie,de,Te,kt,Gt,Vt,ge,ye.data):z.texSubImage3D(Me,Ot,ie,de,Te,kt,Gt,Vt,ge,Xt,ye):V.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ot,ie,de,kt,Gt,ge,Xt,ye.data):V.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ot,ie,de,ye.width,ye.height,ge,ye.data):z.texSubImage2D(z.TEXTURE_2D,Ot,ie,de,kt,Gt,ge,Xt,ye);z.pixelStorei(z.UNPACK_ROW_LENGTH,ae),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,an),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qi),z.pixelStorei(z.UNPACK_SKIP_ROWS,ln),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Gs),Ot===0&&pt.generateMipmaps&&z.generateMipmap(Me),ht.unbindTexture()},this.initRenderTarget=function(V){vt.get(V).__webglFramebuffer===void 0&&At.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?At.setTextureCube(V,0):V.isData3DTexture?At.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?At.setTexture2DArray(V,0):At.setTexture2D(V,0),ht.unbindTexture()},this.resetState=function(){U=0,k=0,B=null,ht.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Zu={type:"change"},wc={type:"start"},Ju={type:"end"},Ha=new ds,$u=new Mn,z_=Math.cos(70*Vr.DEG2RAD),Le=new Q,rn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bc=1e-6,Wa=class extends Lr{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:xi.ROTATE,TWO:xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Sn,this._lastTargetPosition=new Q,this._quat=new Sn().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ms,this._sphericalDelta=new Ms,this._scale=1,this._panOffset=new Q,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new Q,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G_.bind(this),this._onPointerDown=V_.bind(this),this._onPointerUp=H_.bind(this),this._onContextMenu=J_.bind(this),this._onMouseWheel=q_.bind(this),this._onKeyDown=Y_.bind(this),this._onTouchStart=Z_.bind(this),this._onTouchMove=$_.bind(this),this._onMouseDown=W_.bind(this),this._onMouseMove=X_.bind(this),this._interceptControlDown=j_.bind(this),this._interceptControlUp=K_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zu),this.update(),this.state=me.NONE}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Le.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let h=new Q(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<z_?this.object.lookAt(this.target):($u.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane($u,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bc||this._lastTargetPosition.distanceToSquared(this.target)>bc?(this.dispatchEvent(Zu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Le.copy(s).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function V_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function G_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function H_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ju),this.state=me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function W_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case _i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case _i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wc)}function X_(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function q_(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(wc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ju))}function Y_(i){this.enabled!==!1&&this._handleKeyDown(i)}function Z_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wc)}function $_(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function J_(i){this.enabled!==!1&&i.preventDefault()}function j_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mn=Xr(Ac(),1);var ju=i=>i*Math.PI/180,Oe=([i,t],[e,n])=>[i+e,t+n],Re=([i,t],[e,n])=>[i-e,t-n],tn=([i,t],e)=>[i*e,t*e],Ye=([i,t],[e,n])=>i*e+t*n,Qu=i=>Math.hypot(...i),dn=(i,t)=>Qu(Re(i,t)),Ps=i=>tn(i,1/(Qu(i)||1)),kn=([i,t])=>[-t,i];function zn([i,t],e){let n=Math.cos(ju(e)),s=Math.sin(ju(e));return[i*n+t*s,t*n-i*s]}function Xa(i){let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=i[n][0]*i[e][1]-i[e][0]*i[n][1];return t/2}var Ds=i=>i.reduce((t,e)=>t+e.reduce((n,s,r)=>n+(r?-1:1)*Math.abs(Xa(s)),0),0);function Ku([i,t],e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[c,h]=e[r];a>t!=h>t&&i<(c-o)*(t-a)/(h-a)+o&&(n=!n)}return n}var qa=(i,t)=>i.some(([e,...n])=>Ku(t,e)&&!n.some(s=>Ku(t,s))),pn=(i,t)=>i.map(e=>e.map(n=>n.map(s=>Oe(t.position,zn(s,t.rotation)))));function tf(i,t,e,n=!1){t.forEach((s,r)=>i[r?"lineTo":"moveTo"](...e(s))),n&&i.closePath()}function ef(i,t,e){i.beginPath();for(let n of t)for(let s of n)tf(i,s,e,!0)}function Ve(i,t,e,n,s,r=1){ef(i,t,e),n&&(i.fillStyle=n,i.fill("evenodd")),s&&(i.strokeStyle=s,i.lineWidth=r,i.stroke())}var Hr=[{id:"alley",name:"Alleyway",width:3,lanes:0,description:"Walking & two-wheelers"},{id:"local",name:"Small road",width:7,lanes:2,description:"2 lanes \xB7 two-way"},{id:"broad",name:"Broad road",width:16,lanes:4,description:"4 lanes \xB7 highway"}];var sf={key:"roads",name:"Roads",minimum:2,closed:!1,valid:i=>i.length>=2&&i.slice(1).every((t,e)=>dn(t,i[e])>.01),create:(i,t,e)=>({id:i,points:t,type:e.id,width:e.width})};function Q_(i){if(i.length<=2)return i;let t=[i[0]],e=i.map((n,s)=>{let r=i[s-1]||n,o=i[s+1]||n;return tn(Ps(Re(o,r)),Math.min(s?dn(r,n):1/0,s<i.length-1?dn(n,o):1/0))});for(let n=1;n<i.length;n++){let s=i[n-1],r=i[n],o=Math.min(56,Math.max(6,Math.ceil(dn(s,r)/3)));for(let a=1;a<=o;a++){let c=a/o,h=1-c;t.push(s.map((d,f)=>d*h*h*(1+2*c)+r[f]*c*c*(1+2*h)+c*h*(h*e[n-1][f]-c*e[n][f])))}}return t}var tx=i=>i.map(t=>Math.round(t*1e5)/1e5);function ex(i){let t=i.sort((n,s)=>n[0]-s[0]||n[1]-s[1]);function e(n){let s=[];for(let r of n){for(;s.length>1;){let o=s.at(-2),a=s.at(-1);if((a[0]-o[0])*(r[1]-o[1])>(a[1]-o[1])*(r[0]-o[0]))break;s.pop()}s.push(r)}return s.pop(),s}return e(t).concat(e(t.reverse()))}var Cc=1,Ic=.1;function nf(i,t){let e=[],n=Array.from({length:32},(r,o)=>[t*Math.cos(o*Math.PI/16),t*Math.sin(o*Math.PI/16)]),s=i.map(r=>n.map(o=>tx(Oe(r,o))));for(let r=1;r<s.length;r++)e.push([ex([...s[r-1],...s[r]])]);return mn.default.union(...e)}var Rc=new WeakMap;function nx(i){if(Rc.has(i))return Rc.get(i);let t=Q_(i.points),e=i.width/2,n={line:t,polys:nf(t,e),outer:i.type==="alley"?null:nf(t,e+Cc)};return Rc.set(i,n),n}function Ya(i){let t=i.land.length?mn.default.union(...i.land.map(h=>[h.points])):[],e=i.roads.map(nx),n=i.roads.map((h,d)=>{let{line:f,polys:p}=e[d];return{...h,line:f,polys:mn.default.intersection(t,p)}}),s=e.length?mn.default.union(...e.map(h=>h.polys)):[],r=s.length?mn.default.intersection(t,s):[],o=(s.length?mn.default.difference(t,s):t).filter(h=>Ds([h])>1e-6),a=e.map(h=>h.outer).filter(Boolean),c=a.length?mn.default.intersection(o,mn.default.union(...a)):[];return ix({land:t,roads:r,plots:o,routes:n,verge:c},i)}function ix(i,t){let e=[],n=[];if(i.verge.length)for(let a of t.objects||[]){let c=t.assets[a.assetKey].silhouette,{footprint:h=[],paths:d=[],driveway:f=[],gates:p=[]}=c.layers,g=[],x=c.depth/2;for(let[S]of[...d,...f])for(let y=1;y<S.length;y++){let[m,R]=S[y-1],[w,b]=S[y];if(Math.abs(R-x)>.001||Math.abs(b-x)>.001||m===w)continue;let L=Oe(a.position,zn([(m+w)/2,x+.02],a.rotation));if(!qa(i.verge,L))continue;let U=x+2*Cc;g.push([[[m,x-.01],[w,x-.01],[w,U],[m,U]]])}n.push(...pn(h,a)),e.push(...pn([...d,...f,...p,...g],a))}let s=e.length?mn.default.intersection(i.verge,mn.default.union(...e)):[],r=mn.default.difference(i.verge,s,...n),o=s.length?mn.default.union(i.roads,s):i.roads;return{...i,footpaths:r,entrances:s,pavement:o}}function sx(i,t,e,n){let s=(r,o,a)=>Ye(kn(Re(o,r)),Re(a,r));return Math.max(i[0],t[0])<Math.min(e[0],n[0])||Math.max(e[0],n[0])<Math.min(i[0],t[0])||Math.max(i[1],t[1])<Math.min(e[1],n[1])||Math.max(e[1],n[1])<Math.min(i[1],t[1])?!1:s(i,t,e)*s(i,t,n)<=0&&s(e,n,i)*s(e,n,t)<=0}function rf(i){let t=i.length;if(t<3||Math.abs(Xa(i))<.1)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];if(dn(n,s)<.001)return!1;for(let r=e+2;r<t;r++)if(!(e===0&&r===t-1)&&sx(n,s,i[r],i[(r+1)%t]))return!1}return!0}var Lc=Xr(Ac(),1);var Pc=new Map;function rx(i){if(!i.id||Pc.has(i.id)||!i.shape||!i.draw)throw Error("Invalid or duplicate category");Pc.set(i.id,i)}function Dc(i){let t=Pc.get(i.category);if(!t)throw Error("Unknown category: "+i.category);return t}function ox(i,t,e){let n=t.record?.plan,s=n?.apartments;if(!s)return;if(n.parking==="basement"){let{drivewayEdge:[o,a]}=t.silhouette.anchors,c=[[o-.32,a-2],[o+.32,a-2],[o+.32,a-5],[o+1.25,a-5],[o,a-7],[o-1.25,a-5],[o-.32,a-5],[o-.32,a-2]];Ve(i,[[c]],e,"#274b67");return}let r=s.bays.map(({x:o,z:a,across:c})=>{let h=c?2.5:1.28,d=c?1.28:2.5;return[[[o-h,a-d],[o+h,a-d],[o+h,a+d],[o-h,a+d],[o-h,a-d]]]});r.length&&Ve(i,r,e,"#759bad","#eefaff",.9)}function ax(i,t,e,{invalid:n=!1,selected:s=!1,card:r=!1}={}){let o=t.silhouette.layers,a=n?"#ff656a":s?"#70ffdf":"#e2faff";Ve(i,o.plot,e,r?"#194e75":n?"#ed37404a":"#1b517635",r?"#cdefff":a,r?1:.75),Ve(i,o.driveway,e,"#98b5c6"),ox(i,t,e),Ve(i,o.paths,e,"#ffc678"),Ve(i,o.house,e,n?"#de4959":"#73bacd"),Ve(i,o.footprint,e,a,"#1c5a7a",.8),o.fence&&Ve(i,o.fence,e,"#b0cadf"),o.gates&&Ve(i,o.gates,e,"#ffa951"),(s||n)&&Ve(i,o.footprint,e,null,a,2)}rx({id:"house",name:"Houses",shape:(i,t)=>t?i.silhouette.layers.plot:i.silhouette.layers.footprint,draw:ax});var of=(i,t,e)=>pn(Dc(i).shape(i,e),t);function Wi(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)for(let[o,a]of r[0])t=Math.min(t,o),e=Math.min(e,a),n=Math.max(n,o),s=Math.max(s,a);return{x:t,z:e,right:n,end:s}}function lx(i,t){return i.x<t.right&&i.right>t.x&&i.z<t.end&&i.end>t.z}function af(i,t){let e=i.assets[t.assetKey],n=of(e,t,i.wholePlots);return{o:t,asset:e,shape:n,box:Wi(n)}}function lf(i,t,e){try{let{shape:n,box:s,o:r}=i;if(!t.some(o=>Ds(Lc.default.difference(n,[o]))<1e-6))return"Stay inside one plot, clear of roads";for(let o of e)if(!(o.o.instanceId===r.instanceId||!lx(s,o.box))&&Ds(Lc.default.intersection(n,o.shape))>1e-6)return"Placements cannot overlap";return""}catch{return"Too close to a boundary. Move slightly and try again."}}var Za=i=>Array.isArray(i)&&i.length===2&&i.every(t=>Number.isFinite(t)&&Math.abs(t)<1e8),cf=i=>Array.isArray(i)&&i.every(t=>Array.isArray(t)&&t.length&&t.every(e=>Array.isArray(e)&&e.length>=3&&e.every(Za)));function hf(i){let t=JSON.parse(i);if(t?.format!=="map-maker"||t.version!==1||t.metadata?.units!=="m"||t.metadata.axes?.join()!=="x,z"||t.metadata.up!=="+Y")throw Error("Expected a Map Maker v1 file in meters");let{landmass:e,roads:n,objects:s,assets:r,wholePlots:o}=t;if(![e,n,s].every(Array.isArray)||!r||typeof r!="object")throw Error("Missing map data");let a={land:e,roads:n,objects:s,assets:r,wholePlots:!!o},c=new Set;function h(p){if(!p||typeof p!="string"||c.has(p))throw Error("Missing or duplicate ID");c.add(p)}for(let p of e)if(h(p.id),!p.points.every(Za)||!rf(p.points))throw Error("Invalid land outline");for(let p of n)if(h(p.id),!p.points.every(Za)||!sf.valid(p.points)||!Hr.some(g=>g.id===p.type)||!Number.isFinite(p.width)||p.width<=0||p.width>200)throw Error("Invalid or unknown road");for(let p of s){h(p.instanceId);let g=r[p.assetKey],x=g?.silhouette;if(!g||g.assetId!==p.assetId||g.seed!==p.seed||g.generatorVersion!==p.generatorVersion||g.category!==p.category||!Za(p.position)||!Number.isFinite(p.rotation)||!x||!Number.isFinite(x.width)||!Number.isFinite(x.depth)||!Object.values(x.layers).every(cf))throw Error("Invalid placement or missing asset");if(!Dc(g).shape(g,a.wholePlots)?.length||!x.layers.plot?.length)throw Error("Missing collision geometry");if(g.category==="house"&&(!g.record?.plan||g.record.id!==p.assetId||x.id!==p.assetId||!["house","paths","driveway","footprint"].every(y=>cf(x.layers[y]))))throw Error("Incomplete house data")}let d=Ya(a),f=s.map(p=>af(a,p));for(let p of f){let g=lf(p,d.plots,f);if(g)throw Error(g)}return a}var $a=.4*Math.PI/2;function Uc(i){return i<=0?[i,-.12]:i>=$a?[.4,-.12-.4-(i-$a)]:[.4*Math.sin(i/.4),-.12-.4*(1-Math.cos(i/.4))]}function uf(i){return[Uc(-i),...Array.from({length:9},(t,e)=>Uc($a*e/8)),Uc($a+i+.1)]}function cx(i,t,e,n){let s=i-t/2,r=i+t/2,o=s-(n.x<i?n.x+n.width/2:-e)-.25,a=(n.x>i?n.x-n.width/2:e)-r-.25;if(Math.min(o,a)>=t/2)return[1,-1].map(f=>({dir:f,start:i-f*t/2,travel:-f*t/2,track:0}));let c=o>a?1:-1,h=Math.max(2,Math.ceil(t/Math.max(o,a))),d=t/h;return Array.from({length:h},(f,p)=>({dir:c,start:i-c*t/2+c*p*d,travel:-c*(p+1)*d,track:p}))}function hx(i,t){return i.station?"concrete":i.apartments?i.apartments.compound?"iron":"none":i.w>=13?t&1?"iron":"cedar":t&1?"rail":"picket"}function Ls(i,t,e,n,s,r){let o=i.fenceStyle??hx(i,t);if(o==="none")return{style:o,runs:[],gates:[],leaves:[]};let a=o==="iron",c=o==="cedar",h=o==="picket",d=o==="concrete",f=a||c||d,p=d?1.58:a?1.48:c?1.37:h?.87:.95,g=d?.28:a?.32:c?.18:.14,x=i.plot[0]/2-.24,S=i.plot[1]/2-.24,y=[],m=[],R=[],w=new oe;w.name="Perimeter",n.add(w);let b=new oe;b.position.z=S,w.add(b);let L=(K,ut,Z,...dt)=>{let $=s(ut,Z,...dt,K);return $.userData.boundary=!0,$};function U(K,ut,Z=!1){let dt=p+(Z?.16:.06),$=g+(Z?.05:0);L(K,"Fence post",d?"stucco":a?"stone":c?"iron":h?"trim":"wood",ut,dt/2,0,$,dt,$),L(K,"Post cap",a?"trim":c?"cedar":"shutter",ut,dt+.025,0,$+.065,.07,$+.065),Z&&(L(K,"Gate collar",f?"iron":"shutter",ut,dt-.12,0,$+.024,.075,$+.024),f&&(L(K,"Gate lantern","gold",ut,dt+.16,0,.13,.2,.13),L(K,"Lantern cap","iron",ut,dt+.275,0,.21,.04,.21)))}function k(K,ut,Z){let dt=Z-ut,$=(ut+Z)/2;if(d)L(K,"Perimeter wall","stucco",$,.74,0,dt,1.48,.18),L(K,"Wall base","shutter",$,.14,0,dt,.28,.2),L(K,"Wall cap","roof",$,1.525,0,dt,.09,.23);else if(a){L(K,"Garden wall","stone",$,.39,0,dt,.78,.22),L(K,"Wall footing","shutter",$,.085,0,dt,.17,.25),L(K,"Coping","trim",$,.8,0,dt,.09,.27);for(let ct of[.93,1.37])L(K,"Iron rail","iron",$,ct,0,dt,.047,.065);let ot=Math.ceil(dt/.24);for(let ct=0;ct<ot;ct++){let Rt=ut+dt*(ct+.5)/ot;L(K,"Baluster","iron",Rt,1.165,0,.046,.66,.046)}}else if(c){for(let ot=0;ot<7;ot++)L(K,"Cedar slat",ot===0||ot===5?"wood":"cedar",$,.16+ot*.184,0,dt,.158,.085);L(K,"Top rail","iron",$,1.33,0,dt,.065,.12)}else if(h){for(let ct of[.24,.63])L(K,"Picket rail","trim",$,ct,-.042,dt,.088,.06);let ot=Math.max(1,Math.round(dt/.235));for(let ct=0;ct<ot;ct++){let Rt=ut+dt*(ct+.5)/ot,Dt=.78+.08*Math.cos((ct+.5)*Math.PI*2/ot);L(K,"Picket","trim",Rt,Dt/2+.035,.01,.128,Dt-.07,.055)}}else for(let ot of[.23,.53,.83])L(K,"Timber rail",ot===.83?"shutter":"cedar",$,ot,0,dt,.145,.086)}function B(K,ut,Z,dt,$,ot){if(!(dt<=0))if(r){let Dt=function(bt,T,X){I(K+ct*bt,ut+Rt*bt,Math.atan2(-T[1],T[0]),X,!1,!1)},ct=Math.round(Math.cos(Z)),Rt=-Math.round(Math.sin(Z));for(let[bt,T]of r.fence([K,ut],[ct,Rt],dt,Dt))I(K+bt*ct,ut+bt*Rt,Z,T-bt,bt>0||$,T<dt||ot)}else I(K,ut,Z,dt,$,ot)}function I(K,ut,Z,dt,$,ot){let ct=new oe;ct.position.set(K,0,ut),ct.rotation.y=Z,w.add(ct);let Rt=Math.max(1,Math.ceil(dt/(f?2.65:2.15)));for(let T=0;T<=Rt;T++){let X=dt*T/Rt;(T===0?$:T!==Rt||ot)&&U(ct,X),T<Rt&&k(ct,X,dt*(T+1)/Rt)}let Dt=Math.round(Math.cos(Z))*dt,bt=-Math.round(Math.sin(Z))*dt;m.push([K,ut,K+Dt,ut+bt,g])}function P(K,ut,Z){let dt=K==="driveway",$=dt&&!i.station,ot=$?cx(ut,Z,x,Y.find(X=>X.kind==="walk")):(dt?[1,-1]:[Math.sign(i.entry)||1]).map(X=>({dir:X,start:ut-X*Z/2})),ct=Z/ot.length,Rt=.062,Dt=g/2+.105,bt=$?ot.at(-1).track*Rt:0,T={kind:K,x:ut,z:$?S-Dt-bt/2:S,width:Z,open:!1,leaves:ot.length,depth:$?bt+.08:.11};y.push(T);for(let X of[-1,1])U(b,ut+X*(Z+g+.05)/2,!0);for(let{dir:X,start:st,travel:mt,track:W}of ot){let ft=new oe;ft.name=K+" gate",ft.position.set(st,0,S),ft.userData={gate:T,dir:X,w:ct,h:p+.12,t:0},w.add(ft),R.push(ft);let yt=$?.28:1,z=(tt,ht,_t,vt,At,It,Ft,G)=>L(ft,tt,ht,X*_t,vt,At*yt,It,Ft,G*yt),lt=f?"iron":h?"shutter":"wood";if($){let tt=-Dt-W*Rt;ft.position.z+=tt,ft.userData.slideDistance=mt,L(b,"Gate track",lt,st+(X*ct+mt)/2,.015,tt,ct+Math.abs(mt),.024,.042);for(let ht of[.064,ct-.064])z("Gate roller",lt,ht,.059,0,.11,.064,.15)}let nt=p-.11;for(let tt of[.064,ct-.064])z("Gate stile",lt,tt,(nt+.16)/2,0,.074,nt,.09);for(let tt of[.19,nt])z("Gate rail",lt,ct/2,tt,-.015,ct-.066,.083,.095);if(d){for(let tt=0;tt<3;tt++)z("Gate bar",tt===2?"accent":"zinc",ct/2,.48+tt*.34,0,ct-.12,.13,.078);z("Reflector","line",ct/2,1.16,.044,.34,.075,.014)}else if(c)for(let tt=0;tt<6;tt++)z("Cedar gate","cedar",ct/2,.32+tt*.165,.018,ct-.19,.137,.065);else if(a||h){let tt=Math.ceil(ct/(a?.21:.19));for(let ht=0;ht<tt;ht++){let _t=(ht+.5)/tt,vt=.11+(ct-.22)*_t,At=$?(st+X*vt-ut)/Z+.5:_t,It=Math.sin(At*Math.PI)*.16,Ft=p+It;z("Gate upright",a?"iron":"trim",vt,(Ft+.09)/2,.046,a?.05:.112,Ft-.09,.05),a&&(z("Brass detail","gold",vt,nt-.18,.047,.072,.072,.072).rotation.z=Math.PI/4)}}else{z("Gate rail","cedar",ct/2,.5,0,ct-.15,.12,.06);let tt=ct-.21,ht=nt-.19;z("Gate brace","shutter",ct/2,(nt+.19)/2,.07,Math.hypot(tt,ht),.085,.055).rotation.z=X*Math.atan2(ht,tt)}(!bt||W===ot.length-1)&&z("Latch",f?"gold":"iron",ct-.105,nt-.095,.098,.12,.085,.07)}}let Y=i.station?[...i.station.entrances]:[{kind:"walk",x:e.pathEdge[0],width:i.apartments?1.98:1.56}];!i.station&&e.drivewayEdge&&Y.push({kind:"driveway",x:e.drivewayEdge[0],width:i.apartments?i.parking==="front"?5.6:3.98:i.garage?i.garage-.34:3.2});let J=i.station?.flow;J?.version===2&&i.station.gated&&Y.push(...J.exits);let j=J?.through?J.exits:[],at=-x;for(let{x:K,width:ut}of[...j].sort((Z,dt)=>Z.x-dt.x))B(at,-S,0,K-ut/2-at,!0,!0),at=K+ut/2;B(at,-S,0,x-at,!0,!0);for(let K of[-x,x])B(K,-S,-Math.PI/2,2*S,!1,!0);if(i.station&&!i.station.gated)return{style:o,runs:m,gates:y,leaves:R};let rt=-x;for(let{kind:K,x:ut,width:Z}of Y.sort((dt,$)=>dt.x-$.x))B(rt,S,0,ut-Z/2-rt,!1,!1),P(K,ut,Z),rt=ut+Z/2;return B(rt,S,0,x-rt,!1,!1),{style:o,runs:m,gates:y,leaves:R}}function ff(i,t,{root:e,box:n,slab:s,face:r,mesh:o,leaf:a,world:c}){let{parking:h,parkX:d,parkZ:f,plot:[p,g],x,z:S,w:y,d:m,entry:R}=i,{bays:w,side:b,premium:L}=i.apartments,U=g/2,k=S+m/2,B=S-m/2,I=x+R;t.frontDoor=[I,k],t.pathEdge=[I,U],d!==null&&(t.parkingEntrance=[d,f],t.drivewayEdge=[d,U]);let P=!1,Y=Ls(i,0,t,e,n,c);function J(...at){let rt=n(...at);return rt.userData.landscape=!0,rt.userData.underground=P,rt}function j(at,rt,K,ut){s("Drive","drive",at,(rt+K)/2,ut,K-rt,.004).userData.underground=P}if(s("Walk","path",I,(k+U)/2,1.78,U-k,.012),!c&&h!=="basement"&&s("Lawn","plot",0,0,p,g,-.02),h==="side"||h==="back"){let at=h==="back"?-b:b,rt=x+at*(y/2+(h==="back"?1.04:.55)),K=k+1.61,ut=h==="back"?B-1.38:B-.15;s("Walk","path",rt,(ut+K+.45)/2,.9,K+.45-ut,.012);let Z=I+at*.89,dt=rt-at*.45;s("Walk","path",(Z+dt)/2,K,Math.abs(dt-Z),.9,.012),h==="back"&&s("Walk","path",rt-at*.495,B-.96,.09,.84,.012)}if(h==="front"&&j(d,f,U,5.45),h==="side"){let at=x+b*(y/2+1.05),rt=d+b*2.9;j((at+rt)/2,B-.6,k+.6,Math.abs(rt-at)),j(d,k+.6,U,3.65)}if(h==="back"){let at=x-b*(y/2+.5),rt=d+b*1.85;j((at+rt)/2,B-11.9,B-.65,Math.abs(rt-at)),j(d,B-.65,U,3.7)}if(h==="basement"){let Z=function(bt,T,X,st){let mt=(bt+X)/2,W=(T+st)/2;s("Lawn","plot",mt,W,X-bt,st-T,-.02),J("Basement soffit","drive",mt,-.13,W,X-bt,.18,st-T)},at=U-2.5,rt=f-6.35,K=2.75,ut=B+4.2,dt=b>0?-p/2:d+1.85,$=b>0?d-1.85:p/2;Z(dt,-U,I-1.4,U),Z(I+1.4,-U,$,U),Z(I-1.4,-U,I+1.4,B),Z(I-1.4,ut,I+1.4,U),Z(Math.min(d+b*1.85,b*p/2),-U,Math.max(d+b*1.85,b*p/2),U),Z(d-1.85,-U,d+1.85,rt),Z(d-1.85,at,d+1.85,U),J("Plot base","stone",0,-1.43,U-.07,p,2.81,.14),J("Plot base","stone",0,-1.43,-U+.07,p,2.81,.14);for(let bt of[-1,1])J("Plot base","stone",bt*(p/2-.07),-1.43,0,.14,2.81,g);P=!0,j(d,at,U,3.7);let ot=r("Ramp","drive",[[d-1.85,.004,at],[d+1.85,.004,at],[d+1.85,-K,f],[d-1.85,-K,f]]);ot.userData.projection="driveway",ot.userData.underground=!0,s("Drive","drive",d,(f+rt)/2,3.7,f-rt,-K).userData.underground=!0;let ct=d-b*1.85,Rt=x-b*y/2,Dt=s("Basement","drive",(ct+Rt)/2,(rt+k)/2,Math.abs(ct-Rt),k-rt,-K);Dt.userData.landscape=!0,Dt.userData.underground=!0;for(let bt of[-1,1]){let T=d+bt*1.92,X=bt===b?rt:f;J("Retaining wall","stucco",T,-1.36,(at+X)/2,.15,2.8,at-X),J("Guard curb","stone",T,.18,(at+rt)/2,.22,.36,at-rt);for(let st of[.62,1.06])J("Ramp rail","iron",T,st,(at+rt)/2,.07,.06,at-rt);for(let st=0;st<=13;st++)J("Guard post","iron",T,.69,at-(at-rt)*st/13,.06,.78,.06)}J("Garage end wall","stucco",(d+b*1.95+Rt)/2,-1.38,rt,Math.abs(d+b*1.95-Rt),2.75,.16),J("Ramp barrier","stone",d,.51,rt,4.01,1.05,.18),J("Garage wall","stucco",Rt,-1.39,(rt+k)/2,.16,2.75,k-rt),J("Garage wall","stucco",(ct+Rt)/2,-1.39,k,Math.abs(ct-Rt),2.75,.16);for(let bt=0;bt<3;bt++){let T=d+b*(.9-bt*.78);for(let X of[-1,1]){let st=J("Turn marker","line",T,-K+.018,f-3+X*.25,.61,.025,.15);st.rotation.y=-b*X*.78}}for(let bt of[-1,1]){let T=I+bt*1.88,X=bt===b?ct:Rt;J("Store room","stone",(T+X)/2,-1.49,B+3.3,Math.abs(T-X),2.53,.15),J("Store return","stone",T,-1.49,B+(m+3.3)/2,.15,2.53,m-3.3),J("Store door","shutter",T-bt*.08,-1.66,k-1.8,.12,2.18,1.26),J("Garage light","gold",I+bt*4.7,-.26,B-5,.32,.065,2.4),J("Garage column","stone",I+bt*1.66,-1.46,B,.32,2.58,.32)}for(let bt=1;bt<17;bt++){let T=.004-(.004+K)*bt/17;J("Traction strip","zinc",d,T+.012,at-bt,3.56,.018,.075).rotation.x=-.16}for(let bt of[-1,1]){let T=J("Ramp arrow","line",d+bt*.22,.014,at+.85,.12,.016,.78);T.rotation.y=bt*.65}for(let bt=-5;bt<=5;bt++)J("Drain grate","iron",d+bt*.31,-K+.01,f,.265,.02,.24)}for(let at of w){let $=function(ot,ct,Rt,Dt,bt,T,X=.016){return J(ot,ct,rt+(ut?Dt*dt:Rt),Z+.01+X/2,K+(ut?Rt:Dt*dt),ut?T:bt,X,ut?bt:T)},{x:rt,z:K,across:ut,y:Z}=at,dt=ut?-b:h==="basement"?1:-1;for(let ot of[-1,1])$("Parking stripe","line",ot*1.3,0,.048,5.08);$("Wheel stop","stone",0,1.86,1.74,.17,.135)}P=!1;for(let at of[-1,1]){let rt=x+at*(y/2-2.16);J("Planter","stone",rt,.205,k+.66,3.16,.41,.82);for(let K=-3;K<=3;K++){let ut=o("Shrub",a,K%2?"leaf":"lime");if(ut.position.set(rt+K*.412,.53,k+.66),ut.scale.set(.39,.32+.085*Math.cos(K*4),.36),L){let Z=o("Bloom",a,K%2?"flower":"gold");Z.position.set(rt+K*.41,.81,k+.75),Z.scale.setScalar(.093)}}if(U-k>4&&!(h==="front"&&at===b)){let K=rt,ut=U-1.95;J("Garden tree","wood",K,1.32,ut,.17,2.64,.17);for(let[Z,dt,$]of[[0,3,1.02],[-.55,2.38,.84],[.52,2.43,.77]]){let ot=o("Shrub",a,Z<0?"leaf":"lime");ot.position.set(K+Z,dt,ut),ot.scale.set($,$*1.23,$)}}}return Y}function df(i,t,e){let{box:n,wall:s,slab:r,profileRoof:o,drain:a,mesh:c,leaf:h}=e,{x:d,z:f,w:p,d:g,entry:x,roofForm:S,blocks:y}=i,{height:m,core:R,premium:w,style:b,storey:L}=i.apartments,U=f+g/2,k=f-g/2,B=d+x,I=ff(i,t,e),P=S==="terrace",Y={...y[0],h:m},J=w?"trim":"shutter";function j($,ot,ct,Rt,Dt,bt,T,X){let st=n($,ot,ct,Rt,Dt,bt,T,X);return st.userData.landscape=!0,st}function at($,ot){let ct=d+$.u,Rt=b===3?3.85:b===2?3.48:3.05,Dt=w?1.47:1.09,bt=U+Dt-.08;n("Balcony floor","trim",ct,ot-.065,U+Dt/2,Rt,.19,Dt),j("Balcony fascia",b===3?"shutter":"stone",ct,ot-.055,bt+.084,Rt,.12,.048);for(let T of[.16,1.08]){j("Handrail","iron",ct,ot+T,bt,Rt-.09,.06,.06);for(let X of[-1,1])j("Return rail","iron",ct+X*(Rt/2-.075),ot+T,(bt+U)/2,.055,.06,Dt-.08)}for(let T of[-1,1])for(let X=0;X<7;X++)j("Baluster","iron",ct+T*(Rt/2-.075),ot+.57,bt-X*(Dt-.1)/7,.044,1.04,.044);if(b===3){j("Privacy panel","shutter",ct,ot+.56,bt,Rt-.12,.87,.075);for(let T=-8;T<=8;T++)j("Screen rib","cedar",ct+T*.21,ot+.56,bt+.065,.095,.84,.058)}else{let T=Math.ceil(Rt/.16);for(let X=0;X<=T;X++)j("Baluster","iron",ct+(X/T-.5)*(Rt-.15),ot+.57,bt,.037,1.04,.037)}if(w){let T=ct+Math.sign($.u)*.92;j("Flower box","accent",T,.83+ot,bt+.125,1.08,.23,.26);for(let X=-2;X<=2;X++){let st=c("Shrub",h,X%2?"lime":"leaf");st.position.set(T+X*.193,ot+1.02,bt+.16),st.scale.set(.177,.15,.14)}}}let rt=2.8,K=k+4.2;function ut($){if($===0&&i.parking!=="basement"){r("Floor","inside",d,f,p,g,0);return}let ot=$===0?"Floor":"Upper floor",ct=$===m?"drive":"inside";for(let Rt of[-1,1]){let Dt=d+Rt*p/2,bt=B+Rt*rt/2;r(ot,ct,(Dt+bt)/2,f,Math.abs(Dt-bt),g,$)}r(ot,ct,B,(K+U)/2,rt,U-K,$)}function Z($,ot){for(let ct=0;ct<9;ct++){let Rt=ot/18;for(let Dt of[-1,1]){let bt=Dt===-1?ct:17-ct;j("Stair tread","floor",B+Dt*.69,$+(bt+.5)*Rt,K-(ct+.5)*.3,1.34,Rt,.3)}}j("Half landing","floor",B,$+ot/2-.09,k+.75,rt,.18,1.5);for(let ct of[-1,1]){let Rt=j("Stair rail","iron",B+ct*.046,$+ot*(ct<0?.25:.75)+.93,K-1.35,.055,.055,Math.hypot(2.7,ot/2));Rt.rotation.x=-ct*Math.atan2(ot/2,2.7);for(let Dt=0;Dt<=4;Dt++)j("Newel","iron",B+ct*.046,$+ot*(ct<0?Dt/8:1-Dt/8)+.46,K-Dt*.675,.053,.94,.053)}}for(let $ of y){for(let ct of["front","back","left","right"])s($,ct);ut($.base),($.base+L<m-.01||P)&&Z($.base,L);for(let ct of[-1,1]){let Rt=B+ct*R/2;for(let[Dt,bt]of[[k,k+4.9],[k+5.95,U]])j("Party wall","stucco",Rt,$.base+L/2,(Dt+bt)/2,.15,L,bt-Dt);j("Unit lintel","stucco",Rt,$.base+2.65,k+5.425,.15,.9,1.05),j("Flat entrance","wood",Rt,$.base+1.1,k+5.425,.08,2.2,1.05),j("Unit handle","gold",Rt-ct*.08,$.base+1,k+5.75,.1,.08,.12)}let ot=$.base;if(ot>0)for(let ct of i.holes.filter(Rt=>Rt.block===$.name&&Rt.room==="balcony"))at(ct,ot);for(let ct of[-1,1]){let Rt=B+ct*(R/2-.18);if(b===2){let Dt=i.holes.find(T=>T.block===$.name&&T.face==="front"&&T.u*ct>1&&["hall","balcony"].includes(T.room)),bt=d+Dt.u+ct*1.79;j("Balcony fin","trim",bt,ot+L/2,U+.73,.15,L,1.49),j("Fin reveal","cedar",bt,ot+L/2,U+1.49,.1,L,.035)}if(j("Portal pier",b===3?"cedar":J,Rt,ot+L/2,U+.12,.33,L,.27),j("Floor course",J,d,ot+.055,f+ct*g/2,p+.16,.14,.17),j("Side course",J,d+ct*p/2,ot+.055,f,.17,.14,g),w){let Dt=d+ct*(p/2-.36);j("Corner pilaster","shutter",Dt,ot+L/2,U+.072,.24,L,.16),j("Window shade","trim",Dt-ct*1.03,ot+2.55,U+.27,2,.11,.6),j("Side shade","trim",d+ct*(p/2+.24),ot+2.55,f+g/2-2.36,.5,.1,1.76)}}if(j("Spandrel","shutter",B,ot+2.82,U+.04,R-.5,.54,.115),b===3)for(let ct=-4;ct<=4;ct++)j("Timber strip","cedar",B+ct*.29,ot+2.82,U+.12,.098,.54,.08)}if(i.parking==="basement"){let $=e.root.children.length;Z(-2.75,2.75);for(let ot of e.root.children.slice($))ot.userData.underground=!0}let dt=b===0?1.07:1.68;n("Lobby canopy","shutter",B,2.59,U+dt/2,R+.12,.19,dt),j("Canopy lip","trim",B,2.59,U+dt,R+.13,.085,.048);for(let $ of[-1,1])j("Sconce","iron",B+$*1.07,1.82,U+.08,.18,.48,.165),j("Entry light","gold",B+$*1.07,1.82,U+.18,.135,.36,.065),w&&j("Canopy support","shutter",B+$*1.64,1.27,U+dt-.16,.14,2.54,.14);if(!P)o(Y,S),r("Ceiling","light",d,f,p,g,m-.01);else{ut(m);for(let ot of[-1,1])n("Parapet","trim",d,m+.51,f+ot*g/2,p+.18,1.02,.18),n("Parapet","trim",d+ot*p/2,m+.51,f,.18,1.02,g),j("Coping","roof",d,m+1.04,f+ot*g/2,p+.3,.095,.28),j("Coping","roof",d+ot*p/2,m+1.04,f,.28,.095,g),j("Stair enclosure","stucco",B+ot*1.65,m+1.23,k+2.85,.13,2.46,5.7),j("Stair return","stucco",B+ot*1.11,m+1.23,k+5.7,1.12,2.46,.14);j("Stair enclosure","stucco",B,m+1.23,k,3.3,2.46,.14),j("Terrace door","accent",B,m+1.08,k+5.7,1.12,2.16,.09),j("Door handle","gold",B+.42,m+1,k+5.81,.08,.09,.14),j("Headwall","stucco",B,m+2.31,k+5.7,1.12,.3,.14),j("Stair cap","roof",B,m+2.5,k+2.85,3.72,.18,6.1);let $=d+p*.285;if(w){for(let ot of[-1,1])for(let ct of[-1,1])j("Pergola post","cedar",$+2*ot,m+1.21,f+1.73*ct,.14,2.42,.14);for(let ot of[-1,1])j("Pergola beam","cedar",$,m+2.45,f+1.73*ot,4.48,.18,.19);for(let ot=-6;ot<=6;ot++)j("Pergola slat","cedar",$+ot*.355,m+2.61,f,.17,.14,4.16)}for(let ot of[-1,1]){j("Seat","cedar",$,m+.44,f+ot*1.16,2.7,.11,.53);for(let ct of[-1,1])j("Seat base","stone",$+ct,m+.19,f+ot*1.16,.22,.38,.44);j("Roof planter","stone",d-p*.31,m+.28,f+ot*2.23,3.4,.56,.92);for(let ct=-3;ct<=3;ct++){let Rt=c("Shrub",h,ct%2?"leaf":"lime");Rt.position.set(d-p*.31+ct*.447,m+.69,f+ot*2.23),Rt.scale.set(.49,.38,.48)}}}for(let $ of["front","back"])if(a(Y,$,-p/2,0),a(Y,$,0,p/2,0,!0),P)for(let ot of[-1,1])j("Scupper","zinc",d+ot*(p/2-.18),m+.04,f+($==="front"?1:-1)*(g/2+.16),.21,.17,.38);if(S==="hip")for(let $ of["left","right"])a(Y,$,-g/2,g/2);return I}var Nc=new Map,Fc={logo:[0,0,1024,248],prices:[0,256,600,540],market:[0,808,704,150],counter:[0,959,680,65],wc:[710,808,300,150],screen:[620,256,396,260],in:[620,684,116,100],out:[740,684,148,100],air:[892,684,130,100],...Object.fromEntries([1,2,3,4].map(i=>[i,[620+(i-1)*100,540,96,128]]))};function ux(i,t){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");function s(a,c,h,d,f="#ffffff",p="900",g="center"){n.font=p+" "+d+"px Arial, sans-serif",n.fillStyle=f,n.textAlign=g,n.textBaseline="middle",n.fillText(a,c,h)}function r(a,c,h,d,f,p,g=!1){n.beginPath(),n.ellipse(a,c,h,d,f,0,2*Math.PI),g?(n.strokeStyle=p,n.lineWidth=13,n.stroke()):(n.fillStyle=p,n.fill())}if(i==="Rush"){for(let a=0;a<3;a++){let c=22+a*60;n.fillStyle=a===2?"white":t,n.beginPath(),n.moveTo(c,201),n.lineTo(c+76,43),n.lineTo(c+124,43),n.lineTo(c+48,201),n.fill()}s("RUSH",620,139,240,"white","italic 900")}else i==="Orbit"?(r(145,124,80,80,0,"white"),r(145,124,136,36,-.52,t,!0),r(237,48,19,19,0,"white"),s("ORBIT",638,137,216)):(r(85,141,82,41,.72,t),r(183,106,97,48,-.91,"white"),s("GROVE",640,137,188));n.fillStyle="#132331",n.fillRect(...Fc.prices);for(let[a,[c,h]]of[["REG","92.9"],["PLUS","97.9"],["DIESEL","89.9"]].entries()){let d=346+a*180;n.fillStyle="#283745",n.fillRect(14,d-77,572,154),s(c,29,d,53,"white","bold","left"),s(h,567,d+6,126,a===2?"#a2ffba":"#ffdc79","bold","right")}s("M A R K E T",352,892,111),s("PAY  \u2022  SNACKS",340,995,64),s("WC",860,893,127),s("IN",678,738,74),s("OUT",814,738,60),s("AIR",957,738,68),n.fillStyle="#0e202c",n.fillRect(...Fc.screen),s("00.00",817,337,95,"#a0f7d1","bold"),s("LITRES",817,452,46);for(let a=1;a<=4;a++)s(a,668+(a-1)*100,610,116);let o=new Pi(e);return o.colorSpace=ke,o.anisotropy=8,o}function pf(i,{mats:t,mesh:e}){let{brand:n}=i.station;return Nc.has(n)||Nc.set(n,ux(n,i.palette.stripe)),t.sign=new In({map:Nc.get(n),alphaTest:.4}),t.sign.name="sign",(s,r,o,a,c,h,d=0)=>{let[f,p,g,x]=Fc[s],S=new Ui(c,h),y=S.attributes.uv;for(let R=0;R<y.count;R++)y.setXY(R,(f+g*y.getX(R))/1024,1-(p+x*(1-y.getY(R)))/1024);let m=e("Sign "+s,S,"sign");return m.position.set(r,o,a),m.rotation.y=d,m.castShadow=!1,m.userData.landscape=!0,m}}function mf({start:i,end:t,center:e,radius:n}){return e?Math.abs(t-i)*n:Math.hypot(t[0]-i[0],t[1]-i[1])}function Oc({start:i,end:t,center:e,radius:n,side:s},r){if(e){let c=i+(t-i)*r;return{angle:c,x:e[0]-s*n*Math.cos(c),z:e[1]-s*n*Math.sin(c)}}let o=t[0]-i[0],a=t[1]-i[1];return{angle:Math.atan2(o,-a),x:i[0]+r*o,z:i[1]+r*a}}function Bc(i,t,e=0){let n=Math.max(0,t);for(let s of i){let r=mf(s);if(n<=r||s===i.at(-1)){let{x:o,z:a,angle:c}=Oc(s,Math.min(1,n/r));return{x:o+e*Math.sin(c),z:a-e*Math.cos(c),angle:c}}n-=r}}function kc(i,t){let e=[],n=0;for(let s of i){let r=mf(s),o=Math.ceil(r/t);for(let a=0;a<o;a++)e.push({...Oc(s,a/o),distance:n+r*a/o});n+=r}return e.push({...Oc(i.at(-1),1),distance:n}),e}function gf(i,{box:t,slab:e,paint:n,detail:s,face:r,mesh:o,leaf:a,label:c}){let{pumps:h,side:d,flow:f,gated:p,entrances:g,bays:x,across:S}=i.station,[y,m]=i.plot,R=m/2,w=y/2,b=Z=>d*(Z-w),L=i.z+i.d/2,U=g.at(-1),k=h.length===4,B=f.through?-R+.55:k?L:-R+.52,I=p?R-.5:R;if(e("Lawn","zinc",0,0,y,m,-.018),e("Drive","drive",b((y+1.18)/2),(B+I)/2,y-2.18,I-B,0),f.through)for(let Z of f.exits)e("Drive","drive",Z.x,-R+.275,Z.width-.4,.55,0);if(p)for(let Z of f.entries?[...f.entries,...f.exits]:g.slice(0,2))e("Drive","drive",Z.x,R-.25,Z.width-.32,.5,0);for(let Z=B+4;Z<I;Z+=4.5)n("Concrete joint","joint",d*.6,Z,y-2.2,.034,.004);for(let Z=-w+4;Z<w-2;Z+=4.4)n("Concrete joint","joint",Z,(I+B)/2,.034,I-B,.005);let P=Math.min(1.68,d*i.x+w-i.w/2-.22),Y=k&&!f.through?d*x.at(-1)+w-1.36:d*i.x+w+i.w/2+(k?4.65:.22),J=1.9;e("Walk","path",U.x,(L+R)/2,1.62,R-L,.025),e("Landing","path",b((Y+P)/2),L+J/2,Y-P,J,.028);function j(Z,dt){s("Footway bollard","shutter",Z,.44,dt,.14,.88,.14),s("Reflector","safety",Z,.73,dt,.15,.09,.15)}let at=p?R-2:R-.3,rt=L+J+.05;if(at>rt){s("Kerb","trim",b(2.5),.068,(rt+at)/2,.14,.136,at-rt);for(let Z=rt+.4;Z<at;Z+=2.45)j(b(2.5),Z)}for(let Z=2.95;Z<Y;Z+=1.85)j(b(Z),L+J-.1);s("Safety kerb","trim",b((Y+2.5)/2),.07,L+J-.03,Y-2.5,.14,.14);for(let Z of x){let dt=f.through?L+4.6:L-1.68;f.through||e("Drive","drive",Z,L-2.14,2.72,4.28,0);for(let $ of[-1,1])n("Bay stripe","line",Z+$*1.31,dt,.085,5.12);s("Wheel stop","safety",Z,.08,dt-1.86,1.74,.16,.2)}function K(Z,dt,$,ot){let ct=b(Z);t("Floor","stucco",ct,.17,dt,$,.34,ot),s("Soil","iron",ct,.34,dt,$-.15,.04,ot-.15);let Rt=Math.max($,ot),Dt=Math.floor(Rt/.93);for(let bt=0;bt<Dt;bt++){let T=o("Shrub",a,bt%3?"leaf":"lime"),X=((bt+.5)/Dt-.5)*Rt;T.position.set(ct+($>ot?X:0),.62,dt+(ot>$?X:0)),T.scale.set($>ot?.59:$*.45,bt%2?.7:.54,ot>$?.59:ot*.46)}}S?K(17.8,-R+1.16,9.4,1.22):f.through?(k||K(3.45,-R+1.17,4.55,1.2),k&&K(14.1,R-6.45,1.75,9.4)):f.lanes?K(f.exits[0].x*d+w-5.5,R-6.1,2.45,8.5):k||K(11.9,R-5,4.15,1.6);function ut({x:Z,z:dt,angle:$}){let ot=Math.sin($),ct=-Math.cos($),Rt=(bt,T)=>[Z+T*ot-bt*ct,.022,dt+T*ct+bt*ot];n("Lane arrow","line",Z-ot*.35,dt-ct*.35,.23,1.54,.021).rotation.y=-$;let Dt=r("Lane arrow","line",[Rt(-.64,.4),Rt(.64,.4),Rt(0,1.26)]);Dt.castShadow=!1,Dt.userData.landscape=!0}for(let[Z,dt]of f.routes.entries()){let $=f.lanes?.[Z],ot=kc(dt,.32);if($&&f.lanes.length>1){let[ct,Rt]=dt[0].start;if(n("Lane number","accent",ct,Rt-1.06,1.24,1.36,.02),c($.pumpId,ct,.029,Rt-1.06,.95,1.24).rotation.x=-Math.PI/2,ut(Bc(dt,2.98)),$.merge){let Dt=Bc(dt,$.yieldAt+3.95);for(let bt=-3;bt<=3;bt++)n("Yield line","line",Dt.x+bt*.38,Dt.z,.25,.23,.018)}}else ut(ot[5]);(!$?.merge||Z===0)&&ut(ot.at(-6));for(let ct of dt)if(ct.center){if($?.merge&&Z>0&&ct===dt.at(-2))continue;let Rt=kc([ct],.85);ut(Rt[Math.floor(Rt.length/2)]);for(let{x:Dt,z:bt,angle:T}of Rt){let X=Math.cos(T)*ct.side,st=Math.sin(T)*ct.side;n("Turning guide","line",Dt+X*1.93,bt+st*1.93,.105,.49,.016).rotation.y=-T}}}for(let{x:Z,z:dt,angle:$,kind:ot}of f.places){let T=function(X,st,mt,W){n(ct?"Queue marking":"Fuel bay",Rt,Z+st*Dt-X*bt,dt+st*bt+X*Dt,mt,W,.016).rotation.y=-$},ct=ot==="queue",Rt=ct?"safety":"line",Dt=Math.sin($),bt=-Math.cos($);for(let X of[-1,1])for(let st of[-1,1])T(X*1.42,st*2.1,.105,1.05),T(X*1.1,st*2.58,.7,.1);ct&&T(0,2.58,1.6,.105)}}function _f(i,t,e){let{box:n,slab:s,mesh:r,root:o,mats:a}=e,{brand:c,pumps:h,sign:d,side:f,canopy:p,entrances:g,bays:x,gated:S,across:y}=i.station,[m,R]=i.plot.map(W=>W/2),{flow:w}=i.station,b=g[0],L=w?.exits[0]||g[1],U=g.at(-1),k=i.z+i.d/2,B=i.blocks[0].name==="Counter",I=pf(i,e),P=c==="Rush",Y=c==="Orbit",J=c==="Grove";for(let W of["stripe","accent","trim"]){let ft=a[W];ft.emissive=ft.color,ft.emissiveIntensity=W==="stripe"?.65:W==="accent"?.24:.09}function j(...W){let ft=n(...W);return ft.userData.landscape=!0,ft}if(Object.assign(t,{frontDoor:[i.x+i.entry,k],pathEdge:[U.x,R],parkingEntrance:w?[w.places[1].x,i.parkZ]:y?[p.x,i.parkZ]:[b.x,p.z],drivewayEdge:[b.x,R],exitEdge:[L.x,L.z??R]}),w){let W=["","second","third","fourth"],ft=w.entries||g.slice(0,w.exits.length);for(let yt=1;yt<ft.length;yt++)t[W[yt]+"DrivewayEdge"]=[ft[yt].x,R];for(let yt=1;yt<w.exits.length;yt++)t[W[yt]+"ExitEdge"]=[w.exits[yt].x,-R]}let at=Ls(i,0,t,o,n,e.world);if(at.gates.length)for(let{x:W,width:ft}of[w?.entries?.at(-1)||b,L]){let yt=W+(w?.entries?f*(W===L.x?-1:1):-Math.sign(W))*(ft/2+.9),z=j("Gate sign","roof",yt,1,R-.12,.9,.64,.09);z.userData.boundary=!0,I(W===L.x?"out":"in",yt,1,R-.065,.8,.56)}function rt(W,ft,yt,z,lt,nt,tt=.012){let ht=s(W,ft,0,0,lt,nt,tt);return ht.position.set(yt,0,z),ht.userData.landscape=!0,ht}w?gf(i,{...e,paint:rt,detail:j,label:I}):K();function K(){s("Lawn","zinc",0,0,2*m,2*R,-.016);let W=S?R-.48:R,ft=B?-R+.5:k;if(s("Drive","drive",f*.5,(ft+W)/2,2*m-2,W-ft,0),S)for(let nt of[b,L])s("Drive","drive",nt.x,R-.24,nt.width-.12,.48,0);s("Walk","path",U.x,(k+R)/2,1.45,R-k,.02);let yt=B?Math.min(f*i.x-i.w/2-.37,-m+1.68):-m+1.65,z=f*i.x+i.w/2+(B?.37:4.78),lt=i.station.layout==="Roadside"?1.4:1.76;s("Landing","path",f*(yt+z)/2,k+lt/2,z-yt,lt,.023);for(let nt=ft+1.9;nt<W;nt+=4.2)rt("Concrete joint","joint",f*.5,nt,2*m-2,.032,.004);for(let nt=-m+4;nt<m-1;nt+=4.5)rt("Concrete joint","joint",nt,(W+ft)/2,.032,W-ft,.005);for(let{x:nt,width:tt}of[b,L]){if(y){let At=i.parkZ;rt("Lane arrow","line",nt-.34,At,1.64,.22);let It=e.face("Lane arrow","line",[[nt+.48,.012,At-.58],[nt+.48,.012,At+.58],[nt+1.21,.012,At]]);It.castShadow=!1,It.userData.landscape=!0;continue}let ht=nt<0?-1:1,_t=R-3;rt("Lane arrow","line",nt,_t-ht*.53,.36,1.96);let vt=e.face("Lane arrow","line",[[nt-.94,.012,_t+ht*.45],[nt+.94,.012,_t+ht*.45],[nt,.012,_t+ht*1.65]]);vt.castShadow=!1,vt.userData.landscape=!0;for(let At of[-1,1])rt("Lane stripe","line",nt+At*(tt/2-.28),_t,.11,4.3)}if(B){let nt=m-1.4,tt=f*(m/2-.1);n("Floor","stucco",tt,.19,-R+1.08,nt,.38,1.1);for(let ht=0;ht<Math.floor(nt);ht++){let _t=r("Shrub",e.leaf,ht%3?"leaf":"lime");_t.position.set(tt+ht-(Math.floor(nt)-1)/2,.65,-R+1.08),_t.scale.set(.64,ht%2?.68:.51,.52)}}for(let nt of x){s("Drive","drive",nt,k-2.13,2.72,4.26,0);for(let tt of[-1,1])rt("Bay stripe","line",nt+tt*1.31,k-1.66,.085,5.16);j("Wheel stop","safety",nt,.08,k-3.5,1.76,.16,.2)}}for(let W of i.blocks){let ft=W.name==="Market",yt=W.z+W.d/2;if(s("Floor","floor",W.x,W.z,W.w,W.d,.006),W.name==="Counter"){fx(W,f,i.station.layout,{...e,detail:j,label:I});continue}for(let lt of["front","back","left","right"])e.wall(W,lt);n("Flat roof","roof",W.x,W.h+.14,W.z,W.w+.38,.3,W.d+.38),j("Roof inset","zinc",W.x,W.h+.3,W.z,W.w-.25,.04,W.d-.26);let z=ft?.85:.6;n("Shop awning","accent",W.x,W.h,yt+.48,W.w+.34,z,1.22),j("Awning piping","stripe",W.x,W.h-z/2+.055,yt+1.1,W.w+.34,.09,.05),I(ft?"market":"wc",ft?W.x+i.entry:W.x,W.h+.04,yt+1.104,ft?3.65:1.08,ft?.67:.46);for(let lt of[-1,1])j("Corner pier",J?"cedar":"roof",W.x+lt*(W.w/2-.11),1.52,yt+.06,.26,3.04,.26),j("Downpipe","zinc",W.x+lt*(W.w/2-.18),W.h/2,yt-W.d-.085,.12,W.h,.12);if(ft){let lt=W.x+f*W.w*.26;j("Roof plant","panel",lt,4,W.z,2,.8,1.34);for(let nt=-3;nt<=3;nt++)j("Intake grille","zinc",lt,4+nt*.09,W.z+.68,1.78,.055,.04);for(let nt of[-1,1]){let tt=W.x+nt*(W.w/2-.37);j("Planter","shutter",tt,.24,yt+.89,.8,.48,.8);let ht=r("Shrub",e.leaf,"leaf");ht.position.set(tt,.74,yt+.89),ht.scale.set(.47,.55,.47)}}}let{x:ut,z:Z}=d,dt=o.children.length;n("Floor","stucco",ut,.16,Z,3.7,.32,1.45),j("Planting bed","iron",ut,.32,Z,3.48,.06,1.24);for(let W=-4;W<=4;W++){let ft=r("Shrub",e.leaf,W%3?"leaf":"lime");ft.position.set(ut+W*.37,.52,Z+.05),ft.scale.set(.4,W%2?.39:.54,.61)}for(let W of[-1,1])j("Pylon standard",J?"cedar":"shutter",ut+W*1.17,1.88,Z,.39,3.3,.44),j("Pylon band","stripe",ut+W*1.17,1.24,Z,.41,.22,.46);n("Price board","roof",ut,5.48,Z,3.28,4.48,.52),n("Brand board","accent",ut,8.16,Z,3.62,1.62,.68),j("Pylon crown","stripe",ut,8.97,Z,3.64,.1,.69),j("Pylon footer","stripe",ut,3.34,Z,3.3,.12,.55);for(let W of[-1,1])I("logo",ut,8.17,Z+W*.35,3.32,.94,W===1?0:Math.PI),I("prices",ut,5.4,Z+W*.275,3.04,3.58,W===1?0:Math.PI);if(w&&B){let W=new oe;W.add(...o.children.slice(dt)),W.scale.setScalar(.81),W.position.set(ut*.19,0,Z*.19),o.add(W)}if(!y&&i.station.layout!=="Corner"&&(!w||h.length>1)){let W=f*(m-1.4),ft=p.z-1;n("Floor","stucco",W,.1,ft,1.6,.2,2.46),j("Air compressor","shutter",W,1,ft,.84,1.6,.77),j("Air cabinet","accent",W,1.91,ft,.97,.72,.84),I("air",W,1.92,ft+.433,.81,.56),I("air",W-f*.5,1.92,ft,.78,.56,-f*Math.PI/2);let yt=new Di([[0,1.46],[-.51,1.26],[-.5,.49],[.48,.48],[.5,1.25],[.23,1.35]].map(([lt,nt])=>new Q(W-f*.48,nt,ft+lt))),z=r("Air hose",new ys(yt,22,.04,6,!1),"safety");z.userData.landscape=!0;for(let lt of[-1,1])j("Guard post","safety",W-f*.56,.63,ft+lt*.97,.14,.86,.14)}let{w:$,d:ot,x:ct=0,z:Rt,yaw:Dt=0}=p,bt=0,T=o.children.length,X=h.map(({x:W,z:ft})=>({x:(W-ct)*Math.cos(Dt)-(ft-Rt)*Math.sin(Dt),z:(W-ct)*Math.sin(Dt)+(ft-Rt)*Math.cos(Dt)}));function st(W,ft,yt,z){let lt=$/2+z,nt=ot/2+z;if(!Y)return n("Canopy",W,0,ft,bt,2*lt,yt,2*nt);let tt=new _s;tt.moveTo(-lt+1,-nt);for(let[_t,vt]of[[lt-1,-nt],[lt,1-nt],[lt,nt-1],[lt-1,nt],[1-lt,nt],[-lt,nt-1],[-lt,1-nt]])tt.lineTo(_t,vt);let ht=r("Chamfered canopy",new Tr(tt,{depth:yt,bevelEnabled:!1}),W);ht.rotation.x=-Math.PI/2,ht.position.set(0,ft-yt/2,bt)}st("trim",4.81,.22,-.09),st("roof",5.02,.22,.015),st("accent",5.57,.91,0),st("stripe",5.14,.1,.032),st(Y?"stripe":"trim",6.04,.1,.055),st("roof",6.115,.06,-.14);for(let W of[-1,1]){if(I("logo",0,5.61,bt+W*(ot/2+.012),3.38,.76,W===1?0:Math.PI),I("logo",W*($/2+.012),5.61,bt,3.38,.76,W*Math.PI/2),P)for(let ft=0;ft<3;ft++)j("Racing stripe",ft===0?"trim":"stripe",W*($/2-1.9+ft*.52),5.6,bt+ot/2+.022,.27,.84,.043).rotation.z=-.46;if(J)for(let ft=0;ft<Math.min(8,Math.floor(($/2-1.8)/.26));ft++)j("Timber fin","cedar",W*($/2-.23-ft*.26),5.58,bt+ot/2+.06,.13,.78,.17)}if(J)for(let W=0;W<Math.floor(ot/2.4);W++){let ft=bt+(W-(Math.floor(ot/2.4)-1)/2)*2.4;j("Solar frame","zinc",0,6.18,ft,$-1,.12,2.1);let yt=Math.floor(($-1)/1.35);for(let z=0;z<yt;z++)j("Solar panel","shutter",(z-(yt-1)/2)*1.35,6.27,ft,1.3,.06,1.99)}else for(let W=1;W<$-1;W++)j("Standing seam","zinc",W-$/2,6.15,bt,.042,.04,ot-.52);for(let[W,ft]of X.entries()){let yt=o.children.length;for(let lt of[-1,1]){rt("Island line","line",lt*1.08,-.32,.1,4.76);for(let nt of[-1,1])rt("Island line","line",lt*.8,-.32+nt*2.38,.66,.1)}dx({x:0,z:0},W+1,{box:n,detail:j,mesh:r,label:I,grove:J,orbit:Y,across:y});let z=new oe;z.position.set(ft.x,0,ft.z),y&&(z.rotation.y=-f*Math.PI/2),z.add(...o.children.slice(yt)),o.add(z)}let mt=new oe;return mt.position.set(ct,0,Rt),mt.rotation.y=Dt,mt.add(...o.children.slice(T)),o.add(mt),at}function fx(i,t,e,{wall:n,box:s,detail:r,label:o}){let{x:a,z:c,w:h,d,h:f}=i,p=c+d/2,g=c-d/2,x=e==="Roadside"||e==="Twin"||e==="Drive-through";if(e==="Roadside")for(let m of[g+.18,p-.18])r("Canopy support","roof",a-t*(h/2-.2),3.7,m,.27,2.03,.27);n(i,"back"),n(i,t===1?"left":"right"),x||n(i,t===1?"right":"left"),s("Counter base","accent",a,.48,p-.21,h,.96,.42),s("Service ledge","trim",a,1,p-.06,h+.15,.1,.78),r("Kick plate","shutter",a,.1,p+.01,h,.2,.04);for(let m of[-1,1])r("Counter post","roof",a+m*(h/2-.08),f/2,p-.07,.16,f,.16);if(x){let m=a+t*(h/2-.2);s("Side counter","accent",m,.48,c-.21,.4,.96,d-.42),s("Return ledge","trim",m+t*.11,1,c-.23,.72,.1,d-.46)}let S=a-t*h*.27,y=a+t*h*.17;r("Register","iron",S,1.13,p-.21,.45,.16,.4),r("Terminal","zinc",S,1.33,p-.13,.5,.32,.1),r("Receipt display","frost",S,1.33,p-.07,.42,.22,.04),r("Shelves","shutter",y,1.2,g+.18,h*.51,2.36,.34);for(let m=0;m<3;m++){let R=1+m*.44,w=Math.floor(h*2.15);r("Shelf","trim",y,R,g+.32,h*.51,.05,.39);for(let b=0;b<w;b++){let L=y+(b-(w-1)/2)*.215,U=["stripe","accent","safety","lime","trim"][(m+Math.floor(b/2))%5];r("Stock",U,L,R+.18,g+.39,.165,.31,.17)}}if(s("Kiosk roof","roof",a,f+.05,c+.23,h+.68,.23,d+.94),s("Counter fascia","accent",a,f,p+.62,h+.7,.56,.19),o("counter",a,f+.02,p+.728,Math.min(h-.4,3.35),.33),r("Serving light","light",a,f-.09,p+.12,h-.32,.08,.16),!x)for(let m=0;m<13;m++){let R=a+h*((m+.5)/13-.5);r("Striped shade",m%2?"trim":"accent",R,2.33,p+.42,h/13,.08,1.03).rotation.x=.24}}function dx({x:i,z:t},e,{box:n,detail:s,mesh:r,label:o,grove:a,orbit:c,across:h}){n("Floor","safety",i,.09,t-.32,1.62,.18,4.08),s("Island curb","drive",i,.19,t-.32,1.56,.08,4.02);let d=t-1.27;if(s("Canopy column",a?"cedar":c?"roof":"trim",i,2.46,d,.52,4.53,.52),s("Column guard","accent",i,.77,d,.6,1.1,.6),c)for(let f of[-1,1])s("Fork brace","accent",i+f*.68,4.14,d,.32,1.87,.45).rotation.z=-f*.83;else s("Capital","roof",i,4.53,d,2.36,.34,.53);for(let f of[-1,1]){s("Canopy light","light",i+f*2.36,4.68,t,.62,.065,1.64),h?(s("Number panel","accent",i+f*.28,3.31,d,.1,.86,.88),o(e,i+f*.34,3.31,d,.5,.68,f*Math.PI/2)):(s("Number panel","accent",i,3.31,d+f*.28,.88,.86,.1),o(e,i,3.31,d+f*.34,.5,.68,f>0?0:Math.PI));for(let p of[t-2,t+1.36]){let g=i+f*.54,x=r("Bollard",new $n(.092,.092,.82,10),"safety");x.position.set(g,.64,p),x.userData.landscape=!0,s("Safety band","iron",g,.88,p,.18,.14,.18)}}s("Dispenser","accent",i,.79,t,.66,1.12,1.03),s("Pump toe","shutter",i,.34,t,.74,.23,1.12),s("Display unit","trim",i,1.67,t,.76,.86,1.09),s("Pump cap","roof",i,2.15,t,.86,.18,1.29),s("Pump trim","stripe",i,2.27,t,.88,.08,1.31),o("logo",i,.91,t+.524,.61,.2);for(let f of[-1,1]){o("screen",i+f*.389,1.79,t,.81,.46,f*Math.PI/2),s("Card slot","iron",i+f*.39,1.41,t,.03,.11,.36);for(let p of[-1,1]){let g=[[.28,2.1,.57],[.48,1.92,.81],[.54,.53,.95],[.43,.47,.72],[.32,1.25,.64]],x=new Di(g.map(([y,m,R])=>new Q(i+f*y,m,t+p*R))),S=r("Fuel hose",new ys(x,18,.032,6,!1),"iron");S.userData.landscape=!0,s("Nozzle",p===1?"lime":"safety",i+f*.32,1.35,t+p*.61,.12,.36,.14).rotation.x=-p*.41}}}function Us(i){let t=i>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function xf(i){let t=i.holes.slice();for(let e of i.blocks.filter(n=>n.name==="Main"||n.base)){let n=t.filter(h=>h.block===e.name&&h.kind==="window"),s=Math.sign(i.yard.door),r=n.find(h=>h.room==="bathroom")||n.filter(h=>h.face==="back"&&h.u*s>0).sort((h,d)=>s*(d.u-h.u))[0];if(!r)continue;t[t.indexOf(r)]={...r,room:"bathroom",w:1.06,h:.8,y:1.43};let o=Math.sign(r.u),a=o>0?"left":"right",c=n.filter(h=>h.face===a);for(let h of c){let d=3+h.w/2-e.d/2;if(o*h.u>=d)continue;let f=o*d;d+h.w/2+.2<=e.d/2&&t.every(g=>g===h||g.block!==e.name||g.face!==a||Math.abs(g.u-f)>=(h.w+g.w)/2+.4)?t[t.indexOf(h)]={...h,u:f}:t.splice(t.indexOf(h),1)}}return t}var zc=i=>Math.round(i*1e5);function px(i,t){let e=[],n=[],s=[],r=new Map,o=new Set,a=new pe,c=new Q;for(let d of i){a.multiplyMatrices(t,d.matrixWorld);let{index:f,attributes:{position:p,uv:g}}=d.geometry,x=f?f.count:p.count,S=[],y=[];for(let m=0;m<p.count;m++){c.fromBufferAttribute(p,m).applyMatrix4(a);let R=[c.x,c.y,c.z].map(zc).join(","),w=g.getX(m),b=g.getY(m);if(d.material.map&&d.geometry.type==="BoxGeometry"){let U=d.geometry.attributes.normal,k=U.getX(m)?d.scale.z:d.scale.x,B=U.getY(m)?d.scale.z:d.scale.y;w*=k,b*=B,["trim","wood","cedar","edge","shutter","accent","panel"].includes(d.material.name)&&(B>k&&([w,b]=[b,w]),w+=d.position.x,b+=d.position.y+d.position.z)}let L=d.material.map?R+":"+zc(w)+","+zc(b):R;r.has(L)||(r.set(L,e.length/3),e.push(c.x,c.y,c.z),n.push(w,b)),S.push(r.get(L)),y.push(R)}for(let m=0;m<x;m+=3){if(d.geometry.type==="BoxGeometry"&&(m>=30&&["Shutter","Casing","Lintel","Mullion","Sash","Upper pane","Raised panel","Inset","Crossbar","Lantern"].includes(d.name)||m>=18&&m<24&&Math.abs(d.position.y-d.scale.y/2)<1e-5))continue;let R=[m,m+1,m+2].map(b=>f?f.getX(b):b),w=R.map(b=>y[b]).sort().join(";");o.has(w)||(o.add(w),s.push(...R.map(b=>S[b])))}}let h=new Ie;return h.setAttribute("position",new se(e,3)),h.setAttribute("uv",new se(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function yf(i,t){let e=new oe,n=new Map,s=new Map,r=new Map,o=new Set,a=0,c=0,h=0,d=0;for(let x of t)x.traverse(S=>o.add(S));function f(x,S,y){S.name=S.material.name+" / "+[...new Set(y.map(R=>R.name))].join(", "),S.userData.parts=y.map(R=>R.name),S.receiveShadow=!0,S.castShadow=y.some(R=>R.castShadow),x.add(S);let m=(S.geometry.index?.count??S.geometry.attributes.position.count)/3*(S.count||1);if(a+=m,y.every(R=>R.userData.boundary))h+=m,d++;else for(let R of y)R.userData.boundary&&(h+=R.geometry.index.count/3);c++}let p=(x,S,y)=>{x.has(S)||x.set(S,[]),x.get(S).push(y)};i.traverse(x=>{!x.isMesh||o.has(x)||(x.userData.underground?p(n,x.material,x):["Bloom","Shrub","Casing","Sash","Mullion","Baluster","Picket"].includes(x.name)?p(r,x.geometry.uuid+x.material.uuid,x):p(s,x.material,x))});for(let x of r.values()){let S=x[0];if(x.length<6){for(let m of x)p(s,m.material,m);continue}let y=new dr(S.geometry,S.material,x.length);x.forEach((m,R)=>y.setMatrixAt(R,m.matrixWorld)),f(e,y,x)}function g(x,S){let y=x.matrixWorld.clone().invert();for(let[m,R]of S)f(x,new Ae(px(R,y),m),R)}if(n.size){let x=new oe;x.name="Basement",x.userData.underground=!0,e.add(x),g(x,n)}g(e,s);for(let x of t){e.attach(x);for(let S of x.userData.garage?x.children:[x]){let y=new Map;for(let m of S.children)p(y,m.material,m);S.clear(),g(S,y)}x.userData.closed=x.quaternion.clone(),x.userData.slideDistance&&(x.userData.origin=x.position.clone()),x.userData.inverse=x.matrixWorld.clone().invert()}return e.updateMatrixWorld(),{root:e,triangles:a,draws:c,fenceTriangles:h,fenceDraws:d}}var mx=Xr(Hc(),1);function gx(i){let t=i.geometry.attributes.position,e=new Q,n=[];for(let o=0;o<t.count;o++)e.fromBufferAttribute(t,o).applyMatrix4(i.matrixWorld),n.push([Math.round(e.x*1e4),Math.round(e.z*1e4)]);n.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);function s(o){let a=[];for(let c of o){for(;a.length>1;){let h=a.at(-2),d=a.at(-1);if((d[0]-h[0])*(c[1]-h[1])>(d[1]-h[1])*(c[0]-h[0]))break;a.pop()}a.push(c)}return a.pop(),a}let r=s(n).concat(s(n.reverse()));return r.length<3?null:[r]}function vf(i){let t={footprint:[],house:[],paths:[],driveway:[],plot:[]};return i.traverse(e=>{if(!e.isMesh||e.userData.boundary||e.userData.landscape||["Boundary","Shrub","Bloom","Paver seam","Concrete joint"].includes(e.name))return;let n=e.userData.projection||{Lawn:"plot",Walk:"paths",Landing:"paths",Drive:"driveway",Floor:"footprint"}[e.name],s=gx(e);s&&t[n||"house"].push(s)}),t.house.push(...t.footprint),t}function Mf(i,t){let{box:e,mesh:n,leaf:s}=t,{door:r,patio:o,shed:a}=i.yard,c=Math.sign(r),h=i.x-r,d=-i.d/2;i.backDoor!==!1&&xx(t,h,d,c,o);let f=i.holes.find(p=>p.block==="Main"&&p.face==="back"&&p.kind==="window"&&p.u*c<0);f&&_x(t,i.x-f.u,d);for(let p of[-1,1])e("Rear corner","trim",i.x+p*(i.w/2-.056),1.55,d,.115,3.1,.12);for(let p=0;p<4;p++){let g=n("Shrub",s,p%2?"lime":"leaf");g.position.set(i.x-c*(i.w*.355+(p-1.5)*.39),.34,d-.54),g.scale.set(.4,.43+p*.08,.43)}i.frontYard||i.sheds||yx(i,t,d,c,a)}function _x({box:i,mesh:t,leaf:e},n,s){i("Window box","shutter",n,.67,s-.22,2.28,.3,.41);for(let r=-4;r<=4;r++){let o=t("Shrub",e,"leaf");o.position.set(n+r*.24,.88,s-.26),o.scale.set(.19,.14,.16);let a=t("Bloom",e,r%2?"flower":"accent");a.position.set(n+r*.24,.98,s-.35),a.scale.setScalar(.095)}}function xx({box:i},t,e,n,s){let r=s==="pergola",o=s==="veranda",a=o?5.4:r?4.3:3.65,c=o?2.35:1.95,h=t+n*(a/2-1.37);for(let f=0;f<10;f++)i("Deck plank",f%3?"wood":"edge",h,.052,e-(f+.5)*c/10,a,.104,c/10-.012);if(i("Deck fascia","wood",h,.065,e-c,a,.13,.09),r||o){for(let f of[-1,1]){let p=h+f*(a/2-.14);i("Porch post","trim",p,1.31,e-c+.12,.15,2.62,.15),i("Post base","shutter",p,.32,e-c+.12,.23,.5,.23),i("Knee brace","trim",p-f*.28,2.35,e-c+.12,.12,.82,.12).rotation.z=f*.78}if(i("Porch beam","trim",h,2.57,e-c+.12,a+.28,.2,.18),r){i("Ledger","wood",h,2.59,e-.08,a,.15,.16);for(let f=-5;f<=5;f++)i("Pergola rafter","wood",h+f*a/10,2.73,e-c/2-.12,.11,.16,c+.3)}else i("Veranda roof","roof",h,2.8,e-c/2-.12,a+.32,.16,c+.3).rotation.x=-.13,i("Drip edge","trim",h,2.63,e-c-.26,a+.4,.13,.11)}else if(s==="canopy")for(let f=-4;f<=4;f++)i("Striped awning",f%2?"trim":"accent",t+f*.23,2.51,e-.61,.23,.1,1.38).rotation.x=-.31;let d=t+n*1.52;i("Garden bench","shutter",d,.54,e-1.28,1.34,.12,.52);for(let f of[-1,1])i("Bench leg","wood",d+f*.51,.3,e-1.28,.12,.43,.4);for(let f of[.78,1])i("Bench back","shutter",d,f,e-1.06,1.34,.18,.075);for(let f of[-1,1])i("Back support","wood",d+f*.54,.8,e-1.02,.08,.61,.09);i("Porch light","gold",t-n*.81,1.83,e-.13,.19,.33,.28),i("Light cap","edge",t-n*.81,2.02,e-.13,.29,.08,.34)}function yx(i,t,e,n,s){let{box:r,mesh:o,leaf:a,slab:c}=t;if(s){let h=n*(i.plot[0]/2-2.2),d=i.rearWing?-i.plot[1]/2+2.1:e-4.42;Ja(s,h,d,n,t);for(let f=0;f<3;f++){let p=c("Garden stone","path",h-n*(1.55+f*.65),d+.13*f,.54,.66,.008);p.userData.projection="paths"}}else{let h=n*(i.plot[0]/2-2.25),d=e-4.15,f=r("Tree trunk","wood",h,1.01,d,.26,2.05,.26);f.userData.landscape=!0;for(let[p,g,x,S]of[[0,2.84,0,1.18],[-.68,2.1,.22,.89],[.66,2.23,-.2,.94],[0,2.04,-.57,.81]]){let y=o("Shrub",a,g>2.3?"lime":"leaf");y.position.set(h+p,g,d+x),y.scale.setScalar(S);for(let m=0;m<4;m++){let R=m*Math.PI/2+g,w=o("Bloom",a,"gold");w.scale.setScalar(.116),w.position.set(h+p+Math.cos(R)*S*.89,g-.16,d+x+Math.sin(R)*S*.89)}}for(let p=-2;p<=2;p++){let g=o("Shrub",a,p%2?"leaf":"lime");g.position.set(h+p*.41,.23,d+.48-.08*p*p),g.scale.set(.36,.36,.37)}}}function Ja(i,t,e,n,{root:s,box:r,face:o,opening:a}){let c=new oe;c.name="Garden shed",s.add(c),c.position.set(t,0,e),c.rotation.y=n===0?Math.PI:-n*Math.PI/2;let h=i==="studio",d=i==="barn",f=h?1.54:d?1.45:1.24,p=h?1.02:1.22,g=2.41,x=d?"accent":h?"shutter":"wall",S=(b,L,...U)=>r(b,L,...U,c),y=(b,L,U)=>o(b,L,U,c);y("Floor","floor",[[-f,0,p],[f,0,p],[f,0,-p],[-f,0,-p]]),S("Shed back",x,0,g/2,-p,2*f,g,.075);for(let b of[-1,1]){S("Shed side",x,b*f,g/2,0,.08,g,2*p);for(let L of[-1,1])S("Corner trim","trim",b*f,g/2,L*p,.135,g,.135);S("Shed casing","trim",b*(f+.052),1.36,0,.08,1.03,1.29),S("Garden glass","glass",b*(f+.103),1.36,0,.035,.83,1.1),S("Sash","trim",b*(f+.14),1.36,0,.05,.055,1.12),S("Mullion","trim",b*(f+.14),1.36,0,.05,.87,.055)}let m=h?-.52:0;for(let[b,L]of[[-f,m-.5],[m+.5,f]])S("Door jamb",x,(b+L)/2,g/2,p,L-b,g,.08);S("Shed header",x,m,(g+2.12)/2,p,1,g-2.12,.08);let R=new oe;R.position.z=p,c.add(R),a({kind:"door",face:"shed",w:1,h:2.12,y:0,u:m},R);let w=h?[[-f,.11],[f,.71]]:d?[[-f,0],[-f*.62,.8],[0,1.14],[f*.62,.8],[f,0]]:[[-f,0],[0,.81],[f,0]];for(let b=1;b<w.length;b++){let[L,U]=w[b-1],[k,B]=w[b];for(let Y of[-1,1]){let J=[[L,g,Y*p],[k,g,Y*p]];B&&J.push([k,g+B,Y*p]),U&&J.push([L,g+U,Y*p]),y("Shed gable",x,J)}let I=Math.atan2(B-U,k-L),P=Math.hypot(k-L,B-U)+.18;S("Shed roof","roof",(L+k)/2,g+(U+B)/2+.025,0,P,.14,2*p+.44).rotation.z=I;for(let Y of[-1,1])S("Shed fascia","trim",(L+k)/2,g+(U+B)/2+.025,Y*(p+.22),P,.17,.06).rotation.z=I}}var Wc=new Map,vx={roof:6.4,wall:5.4,brick:2.4,timber:2.7,grass:8,concrete:3.6,glass:2.7,pebble:2.2,paver:3.6,flagstone:3.6,cobble:2.8,foliage:1},Mx={stucco:"concrete",wall:"wall",roof:"roof",brick:"brick",stone:"brick",cedar:"timber",plot:"grass",wood:"timber",edge:"timber",trim:"timber",accent:"timber",shutter:"timber",panel:"timber",floor:"concrete",drive:"concrete",inside:"timber",leaf:"foliage",lime:"foliage",glass:"glass",joint:"concrete",gold:"timber",flower:"foliage"},Sx=["paver","flagstone","pebble","cobble"];function ja(i,t){let e=i==="path"?Sx[t&3]:Mx[i];if(!e)return{};Wc.has(e)||Wc.set(e,bx(e));let n=Wc.get(e),s={roof:.032,wall:.011,brick:.017,concrete:.007,grass:.009,pebble:.027,paver:.022,flagstone:.026,cobble:.023}[e];return s?{map:n,bumpMap:n,bumpScale:s}:{map:n}}function bx(i){let t=document.createElement("canvas"),e=i==="roof"||i==="wall"?1024:512;t.width=t.height=e;let n=t.getContext("2d"),s=Us(532+i.length),r=(p,...g)=>{n.fillStyle=p,n.fillRect(...g)},o=p=>"rgba(69,42,40,"+p+")";function a(p,g,x=0){n.beginPath(),p.forEach(([S,y],m)=>m?n.lineTo(S,y):n.moveTo(S,y)),x?(n.strokeStyle=g,n.lineWidth=x,n.stroke()):(n.closePath(),n.fillStyle=g,n.fill())}function c(p,g,x,S,y,m=0){n.fillStyle=y,n.beginPath(),n.ellipse(p,g,x,S,m,0,Math.PI*2),n.fill()}function h(p,g,x,S){for(let y of[0,p<x?e:-e])for(let m of[0,g<x?e:-e])p+y>=-x&&p+y<e+x&&g+m>=-x&&g+m<e+x&&S(p+y,g+m)}if(r("#ffffff",0,0,e,e),i==="roof"){let p=e/13,g=e/18;r("#69565b",0,0,e,e);for(let x=0;x<18;x++)for(let S=0;S<13;S++){let y=(S+x%2*.5)*p,m=x*g,R=g-3-s()*4,w=o(.025+s()*.21),b=s()<.115,L=12+s()*(p-40),U=s()<.055;for(let k of y+p>e?[y,y-e]:[y]){let B=[[k+p-1,m+R],[k+L+22,m+R]];b&&B.push([k+L+13,m+R-17],[k+L+5,m+R-8]),B.push([k+L,m+R],[k+1,m+g-5]);let I=[[k+1,m],[k+p-1,m],...B];a(I,"#fffaf4"),a(I,w),r(o(.15),k+1,m,p-2,7),a(B,"#fff3d980",2),U&&a([[k+L,m+R],[k+L+6,m+28],[k+L+1,m+26],[k+L+10,m+7]],o(.8),3.1)}}}else if(i==="wall"||i==="timber"){let p=i==="wall",g=e/(p?26:12);for(let x=0;x<e-.01;x+=g){if(p){r(o(.02+s()*.105),0,x,e,g),r(o(.35),0,x,e,2.8),r(o(.11),0,x+2.8,e,4);let y=s()*e;r(o(.32),y,x,2,g);for(let m of[-1,1])c(y+7*m,x+g*.6,1.8,1.8,o(.54))}for(let y=0;y<26;y++){let m=s()*e,R=x+6+s()*(g-9),w=18+s()*170,b=.035+s()*.115;h(m,R,w,(L,U)=>a([[L,U],[L+w*.4,U+1.6],[L+w*.71,U-.6],[L+w,U]],o(b),1.4))}let S=s()*e;h(S,x+g*.55,25,(y,m)=>{c(y,m,19,4,o(.09)),c(y,m,10,2.7,o(.18)),c(y,m,4,1.8,o(.34))})}}else if(["brick","paver","cobble"].includes(i)){let p=i==="brick",g=i==="cobble",x=e/(p?9:g?11:6),S=e/(p?20:g?15:10);r(p?"#ffe5cd":"#8f8582",0,0,e,e);for(let y=0;y<Math.round(e/S);y++)for(let m=0;m<Math.round(e/x);m++){let R=(m+y%2*.5)*x,w=y*S,b=o((p?.17:.02)+s()*.23),L=g?6:3;for(let U of R+x>e?[R,R-e]:[R]){let k=[[U+L,w+1],[U+x-L,w+1],[U+x-1,w+L],[U+x-2,w+S-L],[U+x-L,w+S-2],[U+L,w+S-2],[U+1,w+S-L],[U+1,w+L]];a(k,"#fff"),a(k,b),a(k.slice(0,3),"#ffffff80",2)}}}else if(i==="pebble"){r("#b9a998",0,0,e,e);let p=["#fff5df","#ede9e4","#aba197","#dad6cf","#bcbac2","#fff","#d8c3ac"];for(let g=0;g<4700;g++){let x=(g<1400?5:2)+s()*(g<1400?11:5),S=x*(.55+s()*.38),y=s()*Math.PI,m=p[Math.floor(s()*p.length)];h(s()*e,s()*e,x+2,(R,w)=>{c(R,w+1,x+1,S+1,"#85796d",y),c(R,w,x,S,m,y),c(R-x*.18,w-S*.31,x*.42,S*.2,"#ffffff70",y)})}}else if(i==="flagstone"){let S=function(y,m){let[R,w]=x[m%7*7+y%7];return[(y+R*.59)*g,(m+w*.59)*g]},g=e/7;r("#968777",0,0,e,e);let x=Array.from({length:49},()=>[s()-.5,s()-.5]);for(let y=0;y<7;y++)for(let m=0;m<7;m++){let R=[S(y,m),S(y+1,m),S(y+1,m+1),S(y,m+1)],w=(y+.5)*g,b=(m+.5)*g,L=R.flatMap(([k,B],I)=>[R[(I+3)%4],R[(I+1)%4]].map(([P,Y])=>{let J=.06+s()*.14;return[(k-w)*(1-J)+(P-w)*J,(B-b)*(1-J)+(Y-b)*J]})),U=["#fff9ea","#e0d9ce","#dadce0","#fff","#c9bdb3","#ece7de"][Math.floor(s()*6)];h(w,b,g,(k,B)=>{let I=L.map(([P,Y])=>[k+P*.94,B+Y*.94]);a(I,U),a(I.slice(0,4),"#ffffffa0",2)})}}else if(i==="glass")for(let p of[50,94,304])for(let g of[-e,0])a([[p+g,0],[p+g+29,0],[p+g+e+29,e],[p+g+e,e]],"#4b79a944");else{let p=i==="grass",g=i==="foliage";for(let x=0;x<(p?0:240);x++){let S=s()*58+10,y=S*(.4+s()*.45),m=s()*Math.PI,R=o(g?.065:.023);h(s()*e,s()*e,S,(w,b)=>c(w,b,S,y,R,m))}for(let x=0;x<(p?2200:1200);x++){let S=s()*e,y=s()*e,m=1+s()*3;p?a([[S-m,y-m],[S,y],[S+m,y-m*1.4]],x%3?"#3b755854":"#fff8bba0",1.2):c(S,y,m,m*.53,o(.04+s()*.17))}}let d=n.getImageData(0,0,e,e);if(i==="grass")for(let p of[4,9,23,57]){let g=Array.from({length:p*p},()=>s()-.5),x=y=>y*y*(3-2*y),S=(y,m)=>g[y%p+m%p*p];for(let y=0;y<e;y++)for(let m=0;m<e;m++){let R=m*p/e,w=y*p/e,b=Math.floor(R),L=Math.floor(w),U=x(R-b),k=x(w-L),B=Y=>S(b,Y)*(1-U)+S(b+1,Y)*U,I=(B(L)*(1-k)+B(L+1)*k)*(p<10?29:14),P=4*(m+y*e);d.data[P]+=I*1.5-5,d.data[P+1]+=I*.7-2,d.data[P+2]-=I*.5}}for(let p=0;p<d.data.length;p+=4){let g=(s()-.5)*(i==="glass"?4:i==="concrete"?34:17);for(let x=0;x<3;x++)d.data[p+x]+=g}n.putImageData(d,0,0);let f=new Pi(t);return f.colorSpace=ke,f.wrapS=f.wrapT=ls,f.repeat.setScalar(1/vx[i]),f.anisotropy=4,f}function Sf(i,t,e,n,s){if(i==="glass"||i==="craftsman"){let r=i==="glass",o=r?.085:.115,a=r?.2:e*.64,c=e-o;for(let h of[o/2,t-o/2])n("Door stile","accent",h,e/2,0,o-.006,e,.09);if(n("Door head","accent",t/2,e-o/2,0,t-2*o+.006,o,.09),n("Door base","accent",t/2,a/2,0,t-2*o+.006,a,.09),n("Door glazing",s,t/2,(a+c)/2,0,t-2*o+.006,c-a,.032),r){n("Kick plate","iron",t/2,.1,.05,t-.02,.14,.015),n("Pull","iron",t-o/2,e*.5,.086,.032,e*.38,.035);for(let h of[.33,.67])n("Pull mount","iron",t-o/2,e*h,.058,.032,.036,.06);return}for(let h of[1,2])n("Door muntin","accent",o+(t-2*o)*h/3,(a+c)/2,0,.035,c-a,.068),n("Recessed panel","accent",t*h/3,a*.47,.05,t*.25,a*.74,.035);n("Door shelf","accent",t/2,a-.045,.069,t-.09,.073,.1)}else if(n("Door leaf","accent",t/2,e/2,0,t-.012,e,.09),i==="plank"){for(let r=1;r<6;r++)n("Board joint","edge",t*r/6,e/2,.046,.012,e-.03,.008);for(let r of[.19,.81])n("Strap hinge","iron",t*.21,e*r,.06,t*.42,.064,.025)}else if(i==="flush")for(let r of[.25,.5,.75])n("Door reveal","iron",t/2,e*r,.047,t-.04,.012,.01);else{n("Upper pane","glass",t/2,1.61,.052,t-.31,.58,.03),n("Crossbar","trim",t/2,1.61,.078,t-.31,.045,.03);for(let r of[.28,.72])n("Raised panel","accent",t*r,.62,.06,t*.32,.87,.045)}n("Brass handle","gold",t-.14,1.03,.115,.085,.095,.13)}function bf(i,t,e,n){if(i!=="picture"){if(i==="grid"){for(let r of[1/3,2/3])n("Sash","trim",0,e*r,.055,t,.042,.055);let s=Math.max(2,Math.round(t/.65));for(let r=1;r<s;r++)n("Mullion","trim",t*(r/s-.5),e/2,.05,.042,e,.06)}else if(i==="casement")n("Mullion","trim",0,e/2,.05,.086,e,.06),n("Casement latch","iron",.025,e*.45,.093,.024,.14,.035);else if(i==="transom")n("Transom","trim",0,e*.77,.055,t,.073,.06);else if(n("Sash","trim",0,e*.57,.055,t,.06,.06),i!=="bathroom")for(let s of t>2?[-1,1]:[0])n("Mullion","trim",t*s/4,e/2,.05,.055,e,.06)}}var Qn=Q,gn=Math.PI,wx=new di,Ns=new gr(1,0);function Ex(i,t,e,n,s,r){let o=Us(t^154849651),a=s-n,c=Math.min(a*.73,i.porch?2.58:1.58),h=a-c,d=-Math.sign(i.entry||1),f=i.parkX===null?i.plot[0]/2-d*e-1:Math.sign(i.parkX-e)===d?Math.abs(i.parkX-e)-(i.garage||3.5)/2-1:i.plot[0]/2-d*e-1,p=d*Math.max(0,Math.min(f,h*(.54+.23*o()),2.45)),g=[[e,n],[e,n+c]];h>4.5?g.push([e+p,n+c+h*.4],[e+p,s-h*.38],[e+p*.46,s-h*.16],[e+p*.46,s]):g.push([e+p,s-Math.max(.4,h*.23)],[e+p,s]);let x=.71;for(let S=1;S<g.length;S++){let[y,m]=g[S-1],[R,w]=g[S],b=[[y-x,.002,m],[y+x,.002,m],[R+x,.002,w],[R-x,.002,w]],L=r("Walk","path",b);L.castShadow=!1,b.forEach(([U,,k],B)=>L.geometry.attributes.uv.setXY(B,U,-k))}return g.at(-1)}function wf(i,t,e){i.yard&&(i={...i,holes:xf(i)});let n=new oe,s=[],r={},o=Us(t^719),a=n,c=(T,X,st)=>new Qt(T).lerp(new Qt(X),st),h={...i.palette,wood:"#764534",edge:"#59383a",brick:"#ad644b",gold:"#ffb52f",frost:"#abcbd0",zinc:"#53616a",glass:"#284451",light:"#211d29",stucco:i.palette.wall,stone:c(i.palette.wall,"#f1deba",.55),cedar:c("#b87547",i.palette.wall,.13),iron:c("#252732",i.palette.shutter,.12),floor:"#615653",inside:"#352d32",path:"#ebd6b6",drive:"#bcb4a7",plot:"#93bb61",line:"#f6f3cd",joint:"#998c79",leaf:"#498557",lime:"#709f43",flower:"#ffe4a0",panel:"#ede1c6"};for(let[T,X]of Object.entries(h)){let st=i.station&&["accent","trim","roof","shutter"].includes(T),mt={color:X,side:Qe,...st?{}:ja(T,t)};r[T]=T==="light"?new In(mt):new pi({...mt,roughness:.92,flatShading:!0}),r[T].name=T}r.clearGlass=new pi({name:"clearGlass",color:"#a9dce8",side:Qe,transparent:!0,depthWrite:!1,opacity:.26,roughness:.18});function d(T,X,st,mt=a){let W=new Ae(X,r[st]);return W.name=T,W.castShadow=!0,W.receiveShadow=!0,mt.add(W),W}function f(T,X,st,mt,W,ft,yt,z,lt){let nt=d(T,wx,X,lt);return nt.position.set(st,mt,W),nt.scale.set(ft,yt,z),nt}function p(T,X,st,mt=a){let W=new Ie,ft=[],yt=new Qn(...st[0]),z=new Qn(...st[1]).sub(yt).normalize(),lt=new Qn().crossVectors(z,new Qn(...st[2]).sub(yt)).normalize().cross(z);for(let nt of st){let tt=new Qn(...nt).sub(yt);ft.push(tt.dot(z),tt.dot(lt))}return W.setAttribute("position",new se(st.flat(),3)),W.setAttribute("uv",new se(ft,2)),W.setIndex(st.length===3?[0,1,2]:[0,1,2,0,2,3]),W.computeVertexNormals(),d(T,W,X,mt)}function g(T,X,st,mt,W){let ft=new Qn(...mt).sub(new Qn(...st)),yt=new Qn(...st).addScaledVector(ft,.5);f(T,X,...yt.toArray(),W,ft.length()+.05,W).quaternion.setFromUnitVectors(new Qn(0,1,0),ft.normalize())}let{w:x,d:S,x:y,parkingSide:m,garage:R,plot:[w,b]}=i,L=b/2,U=3.1,k={};function B(T,X,st,mt,W,ft,yt){let z=p(T,X,[[st-W/2,yt,mt+ft/2],[st+W/2,yt,mt+ft/2],[st+W/2,yt,mt-ft/2],[st-W/2,yt,mt-ft/2]]);return z.castShadow=!1,z}if(i.station){let T=_f(i,k,{root:a,box:f,slab:B,wall:at,mesh:d,leaf:Ns,mats:r,face:p,world:e});return bt(T)}if(i.apartments){let T=df(i,k,{root:a,box:f,slab:B,face:p,wall:at,profileRoof:ut,drain:rt,mesh:d,leaf:Ns,world:e});return bt(T)}let I=y+i.entry,P=S/2+i.entryDepth,Y=P-(i.setback||0);k.frontDoor=[I,Y],k.pathEdge=Ex(i,t,I,Y,L,p),i.parkX!==null&&Object.assign(k,{parkingEntrance:[i.parkX,i.parkZ],drivewayEdge:[i.parkX,L]}),e||B("Lawn","plot",0,0,w,b,-.018);let J=Ls(i,t,k,n,f,e);if(!e&&J.style!=="none")for(let T of[-1,1])B("Boundary","line",0,T*(L-.035),w,.07,-.012),B("Boundary","line",T*(w/2-.035),0,.07,b,-.012);if(i.parkX!==null){B("Drive","drive",i.parkX,(i.parkZ+L)/2,R?R-.5:3.1,L-i.parkZ,.003);for(let T=L-2.6;T>i.parkZ;T-=2.6)B("Concrete joint","joint",i.parkX,T,R?R-.5:3.1,.027,.008);R>5&&B("Concrete joint","joint",i.parkX,(i.parkZ+L)/2,.027,L-i.parkZ,.008)}function j(T,X){let{kind:st,w:mt,h:W,y:ft,u:yt}=T,z=st==="window",lt=st==="garage";function nt(At,It,Ft,G,C,it,Mt,Ct){return f(At,It,yt+Ft,ft+G,C,it,Mt,Ct,X)}for(let At of[-1,1])nt("Casing","trim",At*(mt/2+.052),W/2,.05,.105,W+.14,.14),z&&(T.shutters??(i.shutters&&T.face==="front"))&&nt("Shutter","shutter",At*(mt/2+.245),W/2,.03,.27,W+.06,.1);nt("Lintel","trim",0,W+.07,.055,mt+.29,.14,.16);let tt=T.style??(z?i.windowStyle:lt?i.garageStyle:i.doorStyle),ht=T.clear?"clearGlass":"glass";if(z&&T.room!=="bathroom"&&(tt==="slider"||!tt&&T.room==="balcony")){nt("Sliding glazing",ht,0,W/2,0,mt,W,.04),nt("Meeting rail","trim",0,W/2,.04,.075,W,.09),nt("Slider pull","iron",.12,1,.075,.04,.29,.05);return}if(z){let At=T.room==="bathroom";if(nt("Glazing",At?"frost":ht,0,W/2,0,mt,W,.035),nt("Sill","trim",0,-.055,.095,mt+.35,.12,.25),bf(tt??(At?"bathroom":"sash"),mt,W,nt),At){let It=W+.325;nt("Exhaust frame","trim",0,It,.055,.44,.31,.11),nt("Exhaust duct","iron",0,It,.12,.37,.245,.035);for(let Ft=-2;Ft<=2;Ft++)nt("Vent louver","zinc",0,It+Ft*.048,.16,.375,.026,.09).rotation.x=.36;nt("Rain hood","trim",0,It+.155,.11,.48,.04,.24).rotation.x=.18;return}if((T.awning??(i.awning&&T.face==="front"&&(T.block==="Bay"||!i.bay&&i.w<12)))&&(nt("Canopy","accent",0,W+.16,.34,mt+.38,.09,.83).rotation.x=.34,nt("Valance","accent",0,W+.01,.72,mt+.38,.14,.05),i.yard))for(let It of[-1,1])nt("Canvas stripe","trim",It*(mt/2-.05),W+.17,.34,.095,.095,.835).rotation.x=.34,nt("Valance stripe","trim",It*(mt/2-.05),W+.01,.726,.095,.14,.055);return}let _t=new oe;_t.name=lt?"Garage door":T.face+" door",_t.position.set(yt-mt/2,lt?W:0,0),X.add(_t),s.push(_t),_t.userData={garage:lt,open:!1,t:0,w:mt,h:W};let vt=(At,It,Ft,G,C,it,Mt,Ct)=>f(At,It,Ft,G,C,it,Mt,Ct,_t);if(lt){let It=W/5,Ft=Math.round(mt/.86);for(let G=0;G<5;G++){let C=new oe;if(C.position.set(0,-W+G*It,-.12),_t.add(C),f("Section","panel",mt/2,It/2,0,mt-.015,It-.016,.09,C),tt==="slatted")for(let it of[.25,.75])f("Garage slat","trim",mt/2,It*it,.054,mt-.065,It*.35,.032,C);else for(let it=0;it<Ft;it++)f("Inset",tt==="glass"||G===4?"glass":"trim",(it+.5)*mt/Ft,It/2,.054,mt/Ft-.09,.29,.034,C)}for(let G of[yt-mt/2-.04,yt+mt/2+.04]){let C=uf(W);for(let it=1;it<C.length;it++){let[Mt,Ct]=C[it-1],[Tt,zt]=C[it];f("Door track","zinc",G,W+(Mt+Tt)/2,(Ct+zt)/2,.052,Math.hypot(Tt-Mt,zt-Ct)+.005,.052,X).rotation.x=Math.atan2(zt-Ct,Tt-Mt)}f("Track hanger","zinc",G,(W+.4+3.1)/2,-W,.045,3.1-W-.4,.045,X)}}else(T.motion==="slide-left"||T.motion==="slide-right")&&(_t.position.z=-.2,_t.userData.slideDistance=(T.motion==="slide-left"?-1:1)*mt,nt("Door rail","iron",_t.userData.slideDistance/2,W+.06,-.2,mt*2,.08,.09)),Sf(tt,mt,W,vt,ht)}function at(T,X){let st=new oe;st.name=T.name+" "+X;let mt=["left","right"].includes(X),W=mt?T.d:T.w;st.position.set(T.x+(X==="right"?1:X==="left"?-1:0)*T.w/2,T.base||0,T.z+(X==="front"?1:X==="back"?-1:0)*T.d/2),st.rotation.y={front:0,back:gn,left:-gn/2,right:gn/2}[X],a.add(st);let ft=e?.wall(T,X),yt=i.holes.filter(tt=>tt.block===T.name&&tt.face===X&&!ft?.blocked(tt));if(T.name==="Main"&&X==="back"&&i.rearWing){let tt=i.blocks.find(ht=>ht.name==="Rear wing");yt.push({u:T.x-tt.x,w:tt.w,skip:!0})}if(T.name==="Main"&&X==="front")for(let[tt,ht]of i.intervals)yt.push({u:(tt+ht)/2,w:ht-tt,skip:!0});function z(tt,ht,_t,vt){ht-tt<1e-4||vt-_t<1e-4||(ft?ft.draw(tt,ht,_t,vt,lt):lt(tt,ht,_t,vt))}function lt(tt,ht,_t,vt){let At=i.station?"stucco":i.apartments?i.apartments.style===1?"brick":i.apartments.premium?"stucco":"stone":"wall",Ft=p("Clapboard",At,[[tt,_t,0],[ht,_t,0],[ht,vt,0],[tt,vt,0]],st).geometry.attributes.uv;for(let G=0;G<4;G++)Ft.setXY(G,Ft.getX(G)+tt,Ft.getY(G)+_t);!i.apartments&&_t===0&&f("Foundation",i.station?"shutter":T.base?"trim":"wood",(tt+ht)/2,.11,0,ht-tt,.22,.075,st)}let nt=-W/2;for(let tt of yt.sort((ht,_t)=>ht.u-_t.u)){let ht=tt.u-tt.w/2,_t=tt.u+tt.w/2;z(nt,ht,0,T.h),nt=_t,!tt.skip&&(z(ht,_t,0,tt.y),z(ht,_t,tt.y+tt.h,T.h),j(tt,st))}z(nt,W/2,0,T.h)}function rt(T,X,st,mt,W=0,ft=!1){if(mt-st<1)return;let yt=new oe;yt.rotation.y={front:0,back:gn,left:-gn/2,right:gn/2}[X],yt.position.set(T.x,T.base||0,T.z),a.add(yt);let z=(X==="front"||X==="back"?T.d:T.w)/2,lt=T.h+W,nt=(st+mt)/2,tt=mt-st,ht=i.holes.filter(It=>It.block===T.name&&It.face===X),_t=It=>ht.every(Ft=>Math.abs(It-Ft.u)>Ft.w/2+((Ft.shutters??(i.shutters&&X==="front"))&&Ft.kind==="window"?.47:.26)),vt;for(let It=.18;It<tt/2;It+=.08){let Ft=[st+It,mt-It];if(vt=(ft?Ft.reverse():Ft).find(_t),vt!==void 0)break}if(vt===void 0)return;f("Gutter bed","zinc",nt,lt-.115,z+.35,tt,.04,.18,yt),f("Gutter lip","zinc",nt,lt-.055,z+.43,tt,.14,.035,yt);for(let It of[st,mt])f("End cap","zinc",It,lt-.055,z+.35,.03,.14,.19,yt);function At(It,Ft,G,C){let it=d("Downpipe",new $n(.063,.063,Math.hypot(G-It,C-Ft)+.045,10),"zinc",yt);it.position.set(vt,(It+G)/2,z+(Ft+C)/2),it.rotation.x=Math.atan2(C-Ft,G-It)}f("Outlet","zinc",vt,lt-.17,z+.35,.155,.12,.155,yt),At(lt-.2,.35,lt-.46,.105),At(lt-.46,.105,.29,.105),At(.29,.105,.135,.34);for(let It of[.55,lt-.65])f("Pipe strap","iron",vt,It,z+.085,.155,.052,.18,yt);if(i.apartments)for(let It=3;It<lt-1;It+=3.1)f("Pipe strap","iron",vt,It,z+.085,.155,.052,.18,yt);T.base||f("Splash block","stone",vt,.042,z+.46,.28,.084,.55,yt)}function K(T,X){let st=T.name==="Main",mt=T.name==="Garage";if(X==="cross"||X==="hip")for(let z of[-1,1]){if(st&&R&&z===m||mt&&z!==m)continue;let lt=!st&&!mt&&!T.base;rt(T,z===1?"right":"left",-T.d/2,T.d/2,0,lt?z===-1:z===1)}if(X==="cross")return;let W=T.w/2;if(!st){rt(T,T.name==="Rear wing"?"back":"front",-W,W),T.base&&rt(T,"back",-W,W,0,!0);return}let ft=i.blocks.find(z=>z.name==="Rear wing");if(ft){let z=T.x-ft.x;rt(T,"back",-W,z-ft.w/2-.28),rt(T,"back",z+ft.w/2+.28,W,0,!0)}else rt(T,"back",-W,W,0,i.yard?.door>0);if(X==="shed")return;let yt=-W;for(let[z,lt]of[...i.intervals,[W+.28,W]])rt(T,"front",yt,z-.28,X==="saltbox"?.37:0,yt!==-W),yt=lt+.28}function ut(T,X){i.yard&&K(T,X);let st=X==="cross",mt=(T.base||0)+T.h,W=(st?T.w:T.d)/2,ft=(st?T.d:T.w)/2,yt=Math.min(2.65,W*T.pitch),z=.26,nt={flat:[[-W,0],[W,0]],shed:[[-W,0],[W,Math.min(yt,.95)]],butterfly:[[-W,0],[0,yt],[W,0]],saltbox:[[-W,0],[W*.37,yt],[W,.37]],hip:[[-W,0],[0,yt],[W,0]],gable:[[-W,0],[0,yt],[W,0]],cross:[[-W,0],[0,yt],[W,0]]}[X],tt=(_t,vt,At)=>st?[T.x+_t,mt+vt,T.z+At]:[T.x+At,mt+vt,T.z+_t],ht=X==="hip";for(let _t=1;_t<nt.length;_t++){let[vt,At]=nt[_t-1],[It,Ft]=nt[_t],G=vt===-W?vt-z:vt,C=It===W?It+z:It,it=Lt=>ht&&Lt===0?Math.min(W*.68,ft*.6):0,Mt=tt(G,At,-ft-z+it(vt)),Ct=tt(G,At,ft+z-it(vt)),Tt=tt(C,Ft,ft+z-it(It)),zt=tt(C,Ft,-ft-z+it(It));if(p("Roof profile","roof",[Mt,Ct,Tt,zt]),ht||(g("Rake","edge",Mt,zt,.11),g("Rake","edge",Ct,Tt,.11)),(_t===1||_t===nt.length-1)&&g("Fascia","edge",_t===1?Mt:zt,_t===1?Ct:Tt,.13),!ht&&(At||Ft))for(let Lt of[-ft,ft]){let E=[tt(vt,0,Lt),tt(It,0,Lt)];Ft&&E.push(tt(It,Ft,Lt)),At&&E.push(tt(vt,At,Lt)),p("Roof end","wall",E)}}if(ht)for(let _t of[-1,1])p("Hip end","roof",[tt(-W-z,0,_t*(ft+z)),tt(W+z,0,_t*(ft+z)),tt(0,yt,_t*(ft+z-Math.min(W*.68,ft*.6)))]);for(let[_t,vt]of[nt[0],nt.at(-1)])vt&&p("Eave wall","wall",[tt(_t,0,-ft),tt(_t,0,ft),tt(_t,vt,ft),tt(_t,vt,-ft)])}function Z(T,X,st,mt,W,ft,yt=.27,z=!1,lt=!1){let nt=a.children.length,tt=st+mt*W,ht=mt+yt,_t=st-yt*W,vt=X+yt;p("Gable","wall",[[T-mt,st,X],[T+mt,st,X],[T,tt,X]]);for(let At of[-1,1]){let It=T+At*ht,Ft=ft===null?S/2-(tt-U)/i.pitch:ft,G=ft===null?S/2-(_t-U)/i.pitch:ft;p("Cross roof","roof",[[T,tt,vt],[T,tt,Ft],[It,_t,G],[It,_t,vt]]),g("Bargeboard","edge",[T,tt,vt],[It,_t,vt],.145),g("Eave","wood",[It,_t,G],[It,_t,vt],.13),z&&p("Cheek","wall",[[T+At*mt,st,X],[T+At*mt,U+(S/2-X)*i.pitch,X],[T+At*mt,st,S/2-(st-U)/i.pitch]])}if(ft!==null&&p("Rear gable","wall",[[T-mt,st,ft],[T+mt,st,ft],[T,tt,ft]]),lt){let At=new oe;At.rotation.y=gn;for(let It of a.children.slice(nt))At.add(It);a.add(At)}}for(let T of i.sheds||[])Ja(T.style,T.x,T.z,T.side,{root:a,box:f,face:p,opening:j});if(i.frontYard){let{shedX:T,shedZ:X}=i.frontYard,st=Us(t^5328074)()<.34?0:Math.sign(T);Ja(i.yard.shed,T,X,st,{root:a,box:f,face:p,opening:j}),a=new oe,a.position.z=-i.setback,n.add(a)}for(let T of i.blocks){let X=T.name==="Garage",st=T.name==="Main";for(let mt of["front","back","left","right"])["Entry","Bay"].includes(T.name)&&mt==="back"||T.name==="Rear wing"&&mt==="front"||st&&R&&mt===(m===1?"right":"left")||at(T,mt);B(T.base?"Upper floor":"Floor",X?"floor":"inside",T.x,T.z,T.w,T.d,T.base||0),B("Ceiling","light",T.x,T.z,T.w,T.d,(T.base||0)+T.h-.015),i.roofForm?ut(T,st?i.upper?"flat":i.roofForm:T.base?i.roofForm:X?"cross":T.name==="Rear wing"?"shed":i.roofForm==="flat"?"flat":"cross"):st||Z(T.x,T.z+T.d/2,U,T.w/2,T.pitch,X?T.z-T.d/2:null);for(let mt of[-1,1])f("Corner","trim",T.x+mt*(T.w/2-.053),(T.base||0)+T.h/2,T.z+T.d/2,.11,T.h,.12)}let dt=U+i.pitch*S/2,$=S/2+.36,ot=U-.36*i.pitch,ct=i.hip||0;if(!i.roofForm)for(let T of[-1,1]){let X=y+T*x/2,st=T*$;ct?(p("Main roof","roof",[[X+T*.32,ot,-$],[X+T*.32,ot,$],[X+T*(.32-ct),dt,0]]),f("Fascia","wood",X+T*.32,ot,0,.15,.16,$*2)):p("Main gable","wall",[[X,U,-S/2],[X,U,S/2],[X,dt,0]]),p("Main roof","roof",[[y-x/2-.32+ct,dt,0],[y+x/2+.32-ct,dt,0],[y+x/2+.32,ot,st],[y-x/2-.32,ot,st]]),f("Fascia","wood",y,ot,st,x+.73,.16,.15);for(let mt of[-1,1])g("Rake","edge",[X+T*(.32-ct),dt,0],[X+T*.32,ot,mt*$],.15)}i.roofForm||f("Ridge","edge",y,dt,0,x+.72-2*ct,.12,.14);function Rt(T,X=!1){let st=S*.34,mt=U+(S/2-st)*i.pitch,W=y+T;Z(X?-W:W,st,mt+1.18,1.18,.61,null,.17,!0,X),f("Dormer","wall",W,mt+.59,X?-st:st,2.36,1.18,.08);let ft=new oe;a.add(ft),ft.position.set(W,mt,(X?-1:1)*(st+.06)),X&&(ft.rotation.y=gn),j({kind:"window",face:"dormer",w:1.56,h:.78,y:.19,u:0},ft)}for(let T of i.dormers)Rt(T);if(i.yard?.dormer&&Rt(-Math.sign(i.entry)*x*.21,!0),i.chimney){let T=y+Math.sign(i.entry)*(x/2-.94),X=i.roofForm?U+.46:dt+.18;i.upper||(f("Stack","brick",T,X,-1,.68,2.32,.78),f("Cap","wood",T,X+1.17,-1,.82,.15,.91))}if(i.porch){f("Porch roof","roof",I,2.72,P+.57,3.3,.16,1.28).rotation.x=.19;for(let T of[-1,1])f("Column","trim",I+T*1.37,1.29,P+1,.15,2.58,.15);B("Landing","path",I,P+.6,3.2,1.2,.009)}if(i.roundWindow&&i.roofForm!=="flat"){let T=d("Round attic trim",new $n(.34,.34,.105,16),"trim");T.rotation.x=gn/2,T.position.set(I,3.52,P+.055);let X=d("Round attic pane",new $n(.255,.255,.045,16),"glass");X.rotation.x=gn/2,X.position.set(I,3.52,P+.108);for(let st of[0,gn/2])f("Attic sash","trim",I,3.52,P+.14,.052,.52,.055).rotation.z=st}else i.roofForm!=="flat"&&(f("Attic vent","shutter",I,i.roofForm?3.35:3.53,P+.04,.38,.38,.095).rotation.z=gn/4);if(i.sideDoor&&i.sheds){let T=Math.sign(i.entry),X=y+T*x/2,st=i.sheds.find(mt=>mt.side===T&&mt.z<0);if(st){let mt=(yt,z,lt,nt)=>{B("Service path","path",yt,z,lt,nt,.012).userData.projection="paths"};mt(X+T*.68,0,1.36,1.05);let W=-S/2-2;mt(X+T*.94,(W+.42-.525)/2,.84,-W-.42-.525);let ft=st.x-T*1.8;mt((X+T*.94+ft)/2,W,Math.abs(ft-X-T*.94)+.84,.84),mt(ft,(W+st.z)/2-.42,.84,W-st.z)}}i.yard&&Mf(i,{root:a,box:f,face:p,opening:j,mesh:d,leaf:Ns,slab:B});for(let T of[-1,1])f("Lantern","gold",I+T*.91,1.83,P+.14,.18,.32,.28),f("Lantern hood","edge",I+T*.91,2,P+.14,.25,.09,.32);if(R){let T=i.parkX,X=-S/2;p("Brick lining","brick",[[T-R/2,.01,X+.09],[T+R/2,.01,X+.09],[T+R/2,.85,X+.09],[T-R/2,.85,X+.09]]);let st=T-m*(R/2-.035);p("Brick lining","brick",[[st,.01,X],[st,.01,i.parkZ],[st,2.95,i.parkZ],[st,2.95,X]]),f("Connecting door","wood",T-m*(R/2-.08),1.04,X+2,.11,2.08,1),f("Knob","gold",T-m*(R/2-.17),1,X+2.32,.1,.1,.09);for(let[mt,W]of R>5?[[m*1.3,X+.8],[-m*1.34,i.parkZ-3.2]]:[[0,X+.8]]){f("Workbench","wood",T+mt,.86,W,2,.12,.85);for(let ft of[-1,1])for(let yt of[-1,1])f("Leg","edge",T+mt+ft*.83,.4,W+yt*.31,.1,.8,.1)}}for(let T of i.holes.filter(X=>X.face==="front"&&X.kind==="window")){let X=i.blocks.find(st=>st.name===T.block);if(!X.base)for(let st=-1;st<=1;st++){let mt=X.x+T.u+st*T.w*.35,W=X.z+X.d/2+.62,ft=.42+o()*.21,yt=d("Shrub",Ns,st?"leaf":"lime");yt.scale.set(ft,ft*.82,ft),yt.position.set(mt,ft*.68,W),yt.rotation.y=o()*gn;for(let z=0;z<3;z++){let lt=d("Bloom",Ns,"flower");lt.scale.setScalar(.073),lt.position.set(mt+(z-1)*.21,ft*(1+o()*.24),W+ft*.65)}}}let Dt=J.gates.find(T=>T.kind==="walk");for(let T of[-1,1])for(let X=0;X<3;X++){let st=d("Shrub",Ns,X===0?"lime":"leaf");st.position.set(I+T*(1.13+o()*.19),.23,P+(i.porch?1.4:.38)+X*.42),st.scale.set(.29,.28+o()*.16,.32),Dt&&Dt.z-st.position.z+(i.setback||0)<Dt.width+.35&&Math.abs(st.position.x-Dt.x)<Dt.width/2+.36&&a.remove(st)}for(let T of i.details){let X=f(T.name,T.material,...T.center,...T.size);T.rotation&&X.rotation.set(...T.rotation),X.userData.projection=T.layer||"house"}return bt(J);function bt(T){n.updateMatrixWorld();let X=e?null:vf(n),st=[...s,...T.leaves];return{...yf(n,st),projected:X,anchors:k,mats:r,doors:s,moving:st,fence:T}}}var Fs=Xr(Hc(),1);function Tx(i,t=1/0){if(i.length===1&&t===1/0)return[i];let{x:e,z:n,right:s,end:r}=Wi([i]),o=i.slice(1).map(h=>{let d=Wi([[h]]);return(d.x+d.right)/2}),a=Math.max(t,(s-e)/64);for(let h=e+a;h<s;h+=a)o.push(h);if(!o.length)return[i];let c=[e,...new Set(o.sort((h,d)=>h-d)),s];return c.slice(1).flatMap((h,d)=>{let f=c[d];return Fs.default.intersection(i,[[[f,n],[h,n],[h,r],[f,r],[f,n]]])})}function Wr(i,t,e,n,s,r,o){let a=[],c=[],h=[],d=o===void 0?1/0:16;for(let x of t.flatMap(S=>Tx(S,d))){let S=x.map(R=>R.map(([w,b])=>new Nt(w,b))),y=qn.triangulateShape(S[0],S.slice(1)),m=a.length/3;for(let R of S)for(let w of R)a.push(w.x,n,w.y),c.push(w.x,w.y);for(let[R,w,b]of y)h.push(m+R,m+b,m+w)}if(o!==void 0)for(let x of t)for(let S of x)for(let y=1;y<S.length;y++){let m=S[y-1],R=S[y],w=a.length/3,b=dn(m,R);for(let[L,U]of[m,R])a.push(L,o,U,L,n,U);c.push(0,o,0,n,b,o,b,n),h.push(w,w+1,w+2,w+2,w+1,w+3)}if(!h.length)return;let f=new Ie;f.setAttribute("position",new se(a,3)),f.setAttribute("uv",new se(c,2)),f.setIndex(h),f.computeVertexNormals();let p=new pi({color:s,side:Qe,...ja(r,0)}),g=new Ae(f,p);g.name=e,g.receiveShadow=!0,i.add(g)}function Ax(i,t){let e=[],n=0;for(let s=1;s<i.length;s++){let r=i[s-1],o=i[s],a=dn(r,o),c=Ps(Re(o,r)),h=tn(kn(c),t?.09:.07);for(let d=0;d<a;){let f=(n+d+1e-7)%6,p=t?a:Math.min(a,d+(f<3?3:6)-f);if(t||f<3){let g=Oe(r,tn(c,d)),x=Oe(r,tn(c,p));e.push([[Re(g,h),Re(x,h),Oe(x,h),Oe(g,h),Re(g,h)]])}d=p}n+=a}return e}function Rx(i,t){let e=[],n=[];for(let s of t){let r=Hr.find(a=>a.id===s.type).lanes;if(!r||!s.polys.length)continue;let o=Fs.default.difference(s.polys,...t.filter(a=>a!==s&&a.polys.length).map(a=>a.polys));for(let a=1;a<r;a++){let c=s.line,h=s.width*(a/r-.5),d=c.map((g,x)=>Oe(g,tn(kn(Ps(Re(c[x+1]||g,c[x-1]||g))),h))),f=a===r/2,p=Ax(d,f&&r>2);p.length&&(f?e:n).push(...Fs.default.intersection(o,Fs.default.union(...p)))}}Wr(i,e,"Centre lines",.025,"#ffcc62"),Wr(i,n,"Lane dividers",.025,"#faf5e1")}function Ef(i,t){let e=Ya(i);if(!e.land.length)throw Error("This map has no land. Draw land in Map Maker first.");let n=e.entrances.length?[e.entrances]:[];for(let o of i.objects){let a=i.assets[o.assetKey];(a.record.plan.parking==="basement"||a.record.plan.station)&&n.push(pn(a.silhouette.layers.plot,o))}let s=n.length?Fs.default.difference(e.plots,...n):e.plots;Wr(t,s,"Grass",-.018,"#8ebc62","plot");let r=.006;return Wr(t,e.pavement,"Pavement",r,"#475260","drive"),Wr(t,e.footpaths,"Footpaths",r+Ic,"#c9c7bf","drive",-.018),Rx(t,e.routes),e}var Cx={front:[1,0],right:[0,-1],back:[-1,0],left:[0,1]},Cf=(i,t)=>i.name+"/"+t;function Tf(i,t){return Object.entries(Cx).map(([e,n])=>{let s=zn(n,i.rotation),r=kn(s),o=(n[0]?t.w:t.d)/2,a=Oe(Oe(i.position,zn([t.x,t.z],i.rotation)),tn(r,(n[0]?t.d:t.w)/2));return{id:Cf(t,e),dir:s,out:r,center:a,half:o,base:t.base||0,top:(t.base||0)+t.h}})}function Ix(i,t){let{record:e,silhouette:n}=i.assets[t.assetKey],s=e.plan,r=s.blocks.map(d=>({...d,z:d.z-(s.frontYard?s.setback:0)})),o=r.reduce((d,f)=>d+f.w*f.d,0),a={none:0,rail:1,picket:2,cedar:3,concrete:4,iron:5}[n.fenceStyle]||0,[c,h]=s.plot;return{o:t,area:o,quality:a+(s.apartments?.premium?6:0),radius:Math.hypot(c,h)/2,sides:Tf(t,{x:0,z:0,w:c-.48,d:h-.48,h:2}),fenced:!!n.layers.fence?.length,plot:pn(n.layers.plot,t),floor:pn(n.layers.footprint,t),walls:r.flatMap(d=>Tf(t,d)),contacts:new Map,neighbors:[]}}function Xc(i,t,e,n,s){if(Ye(i.dir,t.dir)>-Math.cos(e*Math.PI/180))return;let r=Re(t.center,i.center),o=Ye(r,i.dir),a=Math.max(-i.half,o-t.half),c=Math.min(i.half,o+t.half);if(!(c-a<.005||Math.abs(Ye(r,i.out)-s)>n))return[a,c]}function Af(i,t,e){let n=!1;for(let s of i.walls)for(let r of t.walls){let o=Math.max(s.base,r.base),a=Math.min(s.top,r.top);if(a-o<.001)continue;let c=Xc(s,r,.002,.002,0);c&&(i.contacts.has(s.id)||i.contacts.set(s.id,[]),i.contacts.get(s.id).push([...c,o-s.base,a-s.base,e]),n=!0)}return n}function Px(i){return{blocked:t=>i.some(([e,n,s,r])=>t.u+t.w/2>e&&t.u-t.w/2<n&&t.y+t.h>s&&t.y<r),draw(t,e,n,s,r){let o=[[t,e,n,s]];for(let[a,c,h,d,f]of i)f&&(o=o.flatMap(([p,g,x,S])=>{if(g<=a||p>=c||S<=h||x>=d)return[[p,g,x,S]];let y=Math.max(p,a),m=Math.min(g,c);return[[p,y,x,S],[m,g,x,S],[y,m,x,h],[y,m,d,S]].filter(([R,w,b,L])=>w-R>1e-4&&L-b>1e-4)}));for(let a of o)r(...a)}}}function Rf(i,t,e,n){let s=[0,e],r=kn(t);for(let o of n)for(let a of o)for(let c=1;c<a.length;c++){let h=Re(a[c-1],i),d=Re(a[c],i),f=Ye(h,r),p=Ye(d,r);if(f>0==p>0)continue;let g=Ye(h,t)+Ye(Re(d,h),t)*f/(f-p);g>0&&g<e&&s.push(g)}return s.sort((o,a)=>o-a),s.slice(1).flatMap((o,a)=>{let c=s[a];return o>c&&qa(n,Oe(i,tn(t,(c+o)/2)))?[[c,o]]:[]})}function Dx(i,t){let e=[],n=0;for(let[s,r]of t.sort((o,a)=>o[0]-a[0]))s-n>.05&&e.push([n,s]),n=Math.max(n,r);return i-n>.05&&e.push([n,i]),e}function If(i,t=[]){let e=i.objects.map(r=>Ix(i,r)).sort((r,o)=>o.area-r.area||o.quality-r.quality||r.o.instanceId.localeCompare(o.o.instanceId)),n=new Set,s=new Map;for(let[r,o]of e.entries())for(let a of e.slice(r+1)){if(dn(o.o.position,a.o.position)>o.radius+a.radius+.5)continue;let c=Af(o,a,!1);Af(a,o,!0);let h=o.o.instanceId+"/"+a.o.instanceId;c&&n.add(h),o.neighbors.push({other:a,loses:!1,joined:c,pair:h}),a.neighbors.push({other:o,loses:!0,joined:c,pair:h})}for(let{o:r,contacts:o,sides:a,neighbors:c}of e)s.set(r.instanceId,{wall(h,d){let f=o.get(Cf(h,d));return f&&Px(f)},fence(h,d,f,p){let g=Oe(r.position,zn(h,r.rotation)),x=zn(d,r.rotation),S=Oe(g,tn(x,f/2)),y=a.find(w=>Math.abs(Ye(x,w.dir))>.999&&Math.abs(Ye(Re(S,w.center),w.out))<.001),m=y?Re(g,tn(y.out,.35)):g,R=Rf(m,x,f,t);for(let{other:w,loses:b,joined:L,pair:U}of c){let k={...y,center:S,half:f/2},B=w.fenced&&y&&b&&w.sides.find(I=>Xc(k,I,1.5,.35,.48));if(B){let I=Xc(k,B,1.5,.35,.48),P=Ye(x,y.dir),[Y,J]=I.map(at=>f/2+P*at).sort((at,rt)=>at-rt),j=[Y<.35?0:Y,J>f-.35?f:J];R.push(j);for(let at of j){let rt=Oe(g,tn(x,at)),K=Ye(Re(B.center,rt),B.out)/Ye(y.out,B.out);K>.02&&p?.(at,zn(y.out,-r.rotation),K)}n.add(U)}R.push(...Rf(g,x,f,L?w.plot:w.floor))}return Dx(f,R)}});return{layouts:s,shared:n}}function Lx(){let i=new Ar(0,1,32,12),t=i.attributes.position,e=[];for(let r=0;r<t.count;r++){let o=Math.hypot(t.getX(r),t.getY(r));e.push(1,1,1,Math.max(0,1-o)**2)}i.setAttribute("color",new se(e,4));let n=new In({color:"#ffc468",transparent:!0,opacity:.62,depthWrite:!1,vertexColors:!0,blending:Ur}),s=new Ae(i,n);return s.rotation.x=-Math.PI/2,s.scale.set(3.6,3.3,1),s}function Pf(i){let t=[],e=[],n;function s(r,o,a){let c=r.emissive.clone(),h=r.emissiveIntensity;t.push(d=>{r.emissive.set(d?o:c),r.emissiveIntensity=d?a:h})}for(let r of i.children)(r.name==="Centre lines"||r.name==="Lane dividers")&&s(r.material,r.material.color,.36);return{add(r,o,a){let{mats:c,anchors:h,root:d}=r,f=o.station?"#ddf5ff":["#ffbd71","#ffda9d","#ffe8bc","#ffcc86"][a&3];s(c.glass,f,.96),s(c.frost,f,.5),s(c.gold,"#ffb449",.6);let p=c.light.color.clone();if(t.push(g=>c.light.color.set(g?f:p)),o.station)for(let{x:g,z:x}of o.station.pumps){let S=new Ir("#fff2de",38,8);S.position.set(g,4,x+.6),d.add(S),e.push(S)}else{let[g,x]=h.frontDoor;n??=Lx();let S=n.clone();S.position.set(g,.033,x+.6),d.add(S),e.push(S)}},set(r){for(let o of t)o(r);for(let o of e)o.visible=r}}}var Ge=i=>document.getElementById(i),Os=new Map,Xi=Ge("message"),ti=Ge("maps"),ei=new Va({antialias:!0,logarithmicDepthBuffer:!0});Ge("scene").append(ei.domElement);ei.shadowMap.enabled=!0;ei.shadowMap.type=Xo;ei.shadowMap.autoUpdate=!1;var Bs=new ur,Ne=new ze(38,1,.08,1e4);Bs.background=new Qt("#92bfce");var _n=new Dr("#fff2d7",2.25);_n.castShadow=!0;_n.shadow.mapSize.set(2048,2048);_n.shadow.normalBias=.06;_n.shadow.bias=-15e-5;var Ka=new Cr("#effaff","#e0dcc5",1.68);Bs.add(_n,_n.target,Ka);var we=new Wa(Ne,ei.domElement);we.minDistance=2;we.maxPolarAngle=Math.PI*.483;we.screenSpacePanning=!1;we.zoomToCursor=!0;var Mi=Ge("overview"),Ue=Mi.getContext("2d"),Ze,qc,Yc,Zc=0,Be=!1;function Lf(i){Be=i,document.body.classList.toggle("night",Be),Ge("time").querySelector("span").textContent=Be?"Day":"Night",Bs.background.set(Be?"#0c182e":"#92bfce"),_n.color.set(Be?"#98baff":"#fff2d7"),_n.intensity=Be?.52:2.25,Ka.color.set(Be?"#86a8fa":"#effaff"),Ka.groundColor.set(Be?"#897dae":"#e0dcc5"),Ka.intensity=Be?.46:1.68,Ze?.lighting.set(Be),tl()}Ge("time").onclick=()=>Lf(!Be);function Ux(){let{box:i,geo:t,footprints:e}=Ze,n=Mi.width,s=Mi.height,r=Math.min((n-30)/(i.right-i.x),(s-30)/(i.end-i.z)),o=(n-(i.x+i.right)*r)/2,a=(s-(i.z+i.end)*r)/2,c=([x,S])=>[o+x*r,a+S*r];Ue.clearRect(0,0,n,s),Ve(Ue,t.land,c,Be?"#315358":"#85b583",Be?"#6a9191":"#bfe1ba",2),Ve(Ue,t.footpaths,c,Be?"#536171":"#c2c5bd"),Ve(Ue,t.pavement,c,Be?"#101e31":"#344c52"),Ve(Ue,e,c,Be?"#ffcf82":"#fff2c3","#fff2c3",1);let{x:h,z:d}=we.target,[f,p]=c([h,d]),g=we.getDistance()*Math.tan(Ne.fov*Math.PI/360)*r;Ue.save(),Ue.translate(f,p),Ue.rotate(-we.getAzimuthalAngle()),Ue.fillStyle="#e0fff94d",Ue.strokeStyle="#fff",Ue.lineWidth=3,Ue.fillRect(-g*Ne.aspect,-g,2*g*Ne.aspect,2*g),Ue.strokeRect(-g*Ne.aspect,-g,2*g*Ne.aspect,2*g),Ue.beginPath(),Ue.arc(0,0,6,0,2*Math.PI),Ue.fillStyle="#183936",Ue.fill(),Ue.stroke(),Ue.restore(),Ze.unproject=(x,S)=>[(x-o)/r,(S-a)/r]}function tl(){qc||(qc=requestAnimationFrame(()=>{qc=0,Ze&&(ei.render(Bs,Ne),Ge("north").firstElementChild.style.transform="rotate("+we.getAzimuthalAngle()+"rad)",Ux())}))}function Uf(){ei.setPixelRatio(Math.min(devicePixelRatio,2)),ei.setSize(innerWidth,innerHeight,!1),Ne.aspect=innerWidth/innerHeight,Ne.updateProjectionMatrix(),tl()}Uf();addEventListener("resize",Uf);we.addEventListener("change",tl);function Qa(i){if(!Ze)return;let t=i==="buildings"&&Ze.footprints.length,e=t?Ze.neighborhood:Ze.box,n=e.right-e.x,s=e.end-e.z,r=t?new Q(-.26,.88,1):new Q(0,1,.035);r.normalize();let o=new Q((e.x+e.right)/2,t?3:0,(e.z+e.end)/2),a=new Q().crossVectors(Ne.up,r).normalize(),c=new Q().crossVectors(r,a),h=Math.tan(Ne.fov*Math.PI/360),d=5;for(let f of[-n/2,n/2])for(let p of[-s/2,s/2])for(let g of t?[-3,Ze.height-3]:[0]){let x=new Q(f,g,p);d=Math.max(d,x.dot(r)+Math.max(Math.abs(x.dot(a))/Ne.aspect,Math.abs(x.dot(c)))/(h*.87))}we.target.copy(o),Ne.position.copy(o).addScaledVector(r,d),we.update();for(let f of["buildings","full"])Ge(f).setAttribute("aria-pressed",f===(t?"buildings":"full"));tl()}for(let i of["buildings","full"])Ge(i).onclick=()=>Qa(i);for(let i of["plus","minus"])Ge(i).onclick=()=>{Ne.position.sub(we.target).multiplyScalar(i==="plus"?.72:1/.72).add(we.target),we.update()};Ge("north").onclick=()=>{let i=Ne.position.sub(we.target);i.set(0,i.y,Math.hypot(i.x,i.z)).add(we.target),we.update()};Mi.onclick=i=>{if(!Ze?.unproject)return;let[t,e]=Ze.unproject(i.offsetX*Mi.width/Mi.clientWidth,i.offsetY*Mi.height/Mi.clientHeight),n=Ne.position.clone().sub(we.target);we.target.set(t,0,e),Ne.position.copy(we.target).add(n.setLength(Math.min(100,n.length()))),we.update()};addEventListener("keydown",i=>{i.ctrlKey||i.altKey||i.metaKey||i.target===ti||(i.key.toLowerCase()==="b"&&Qa("buildings"),i.key.toLowerCase()==="f"&&Qa("full"),!i.repeat&&i.key.toLowerCase()==="n"&&Lf(!Be))});function Df(i){Bs.remove(i);let t=new Set,e=new Set;i.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.isMesh&&(t.add(n.material),e.add(n.geometry))});for(let n of e)n.dispose();for(let n of t)n.dispose()}function Nx(i,t){let e=hf(i.replace(/^\uFEFF/,"")),n=Ef(e,t),s=Wi(n.land),r=Pf(t),{layouts:o,shared:a}=If(e,n.roads),c=[],h=[],d=0;for(let f of e.objects){let{record:p,silhouette:g}=e.assets[f.assetKey],x=wf(p.plan,p.seed,o.get(f.instanceId));r.add(x,p.plan,p.seed),x.root.position.set(f.position[0],0,f.position[1]),x.root.rotation.y=Vr.degToRad(f.rotation),x.root.name=f.assetId,t.add(x.root),d=Math.max(d,...p.plan.blocks.map(S=>(S.base||0)+S.h+3)),c.push(...pn(g.layers.footprint,f)),h.push(...pn(g.layers.plot,f))}return{geo:n,root:t,box:s,footprints:c,height:d,lighting:r,neighborhood:h.length?Wi(h):s,shared:a.size,count:e.objects.length}}async function $c(i){let t=++Zc,e=new oe;Xi.hidden=!1,Xi.classList.remove("error"),Xi.textContent="Building "+i+"\u2026";try{let n=await Os.get(i)();if(await new Promise(g=>requestAnimationFrame(()=>requestAnimationFrame(g))),t!==Zc)return;let s=Nx(n,e);Ze&&Df(Ze.root),Ze=s,Yc=i,Bs.add(e),Ze.lighting.set(Be);let{count:r,geo:o,box:a,neighborhood:c,height:h,shared:d}=Ze,f=Math.max(a.right-a.x,a.end-a.z);we.maxDistance=Math.max(f*6,200),Ne.far=we.maxDistance*3,Ne.updateProjectionMatrix();let p=Math.max(c.right-c.x,c.end-c.z)*.65+h+5;_n.target.position.set((c.x+c.right)/2,0,(c.z+c.end)/2),_n.position.copy(_n.target.position).add(new Q(-.66,1,-.25).multiplyScalar(p*2)),Object.assign(_n.shadow.camera,{left:-p,right:p,top:p,bottom:-p,far:p*5}),_n.shadow.camera.updateProjectionMatrix(),ei.shadowMap.needsUpdate=!0,Ge("buildings").disabled=!r,Ge("stats").textContent=r+" building"+(r===1?"":"s")+"  \xB7  "+o.plots.length+" plot"+(o.plots.length===1?"":"s"),Ge("stats").title=d+" pairs with shared walls",Qa(r?"buildings":"full"),Xi.hidden=!0}catch(n){if(t!==Zc)return;Df(e),Yc&&(ti.value=Yc),Xi.classList.add("error"),Xi.textContent="Cannot open "+i+". "+n.message}}function Nf(){ti.replaceChildren(...Array.from(Os.keys(),i=>new Option(i.replace(/\.json$/i,""),i))),ti.disabled=!Os.size}ti.onchange=()=>$c(ti.value);Ge("open").onclick=()=>Ge("files").click();function Ff(i){let t=Array.from(i).filter(e=>/\.json$/i.test(e.name));if(t.length){for(let e of t)Os.set(e.name,()=>e.text());Nf(),ti.value=t[0].name,$c(ti.value)}}Ge("files").onchange=i=>{Ff(i.target.files),i.target.value=""};addEventListener("dragover",i=>i.preventDefault());addEventListener("drop",i=>{i.preventDefault(),Ff(i.dataTransfer.files)});for(let{name:i,data:t}of window.worldMaps||[])Os.set(i,()=>new TextDecoder().decode(Uint8Array.from(atob(t),e=>e.charCodeAt(0))));Nf();Os.size?$c(ti.value):Xi.textContent="Open a Map Maker JSON file or drop it here.";})();
