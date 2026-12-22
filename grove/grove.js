(()=>{var sd=Object.create;var oh=Object.defineProperty;var rd=Object.getOwnPropertyDescriptor;var od=Object.getOwnPropertyNames;var ad=Object.getPrototypeOf,cd=Object.prototype.hasOwnProperty;var ld=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var hd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of od(t))!cd.call(i,s)&&s!==e&&oh(i,s,{get:()=>t[s],enumerable:!(n=rd(t,s))||n.enumerable});return i};var ud=(i,t,e)=>(e=i!=null?sd(ad(i)):{},hd(t||!i||!i.__esModule?oh(e,"default",{value:i,enumerable:!0}):e,i));var Hf=ld((nh,ih)=>{(function(i,t){typeof nh=="object"&&typeof ih<"u"?ih.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(nh,(function(){"use strict";function i(j,M){var S={label:0,sent:function(){if(B[0]&1)throw B[1];return B[1]},trys:[],ops:[]},D,W,B,it;return it={next:ut(0),throw:ut(1),return:ut(2)},typeof Symbol=="function"&&(it[Symbol.iterator]=function(){return this}),it;function ut(rt){return function(Tt){return G([rt,Tt])}}function G(rt){if(D)throw new TypeError("Generator is already executing.");for(;S;)try{if(D=1,W&&(B=rt[0]&2?W.return:rt[0]?W.throw||((B=W.return)&&B.call(W),0):W.next)&&!(B=B.call(W,rt[1])).done)return B;switch(W=0,B&&(rt=[rt[0]&2,B.value]),rt[0]){case 0:case 1:B=rt;break;case 4:return S.label++,{value:rt[1],done:!1};case 5:S.label++,W=rt[1],rt=[0];continue;case 7:rt=S.ops.pop(),S.trys.pop();continue;default:if(B=S.trys,!(B=B.length>0&&B[B.length-1])&&(rt[0]===6||rt[0]===2)){S=0;continue}if(rt[0]===3&&(!B||rt[1]>B[0]&&rt[1]<B[3])){S.label=rt[1];break}if(rt[0]===6&&S.label<B[1]){S.label=B[1],B=rt;break}if(B&&S.label<B[2]){S.label=B[2],S.ops.push(rt);break}B[2]&&S.ops.pop(),S.trys.pop();continue}rt=M.call(j,S)}catch(Tt){rt=[6,Tt],W=0}finally{D=B=0}if(rt[0]&5)throw rt[1];return{value:rt[0]?rt[1]:void 0,done:!0}}}var t=(function(){function j(M,S){this.next=null,this.key=M,this.data=S,this.left=null,this.right=null}return j})();function e(j,M){return j>M?1:j<M?-1:0}function n(j,M,S){for(var D=new t(null,null),W=D,B=D;;){var it=S(j,M.key);if(it<0){if(M.left===null)break;if(S(j,M.left.key)<0){var ut=M.left;if(M.left=ut.right,ut.right=M,M=ut,M.left===null)break}B.left=M,B=M,M=M.left}else if(it>0){if(M.right===null)break;if(S(j,M.right.key)>0){var ut=M.right;if(M.right=ut.left,ut.left=M,M=ut,M.right===null)break}W.right=M,W=M,M=M.right}else break}return W.right=M.left,B.left=M.right,M.left=D.right,M.right=D.left,M}function s(j,M,S,D){var W=new t(j,M);if(S===null)return W.left=W.right=null,W;S=n(j,S,D);var B=D(j,S.key);return B<0?(W.left=S.left,W.right=S,S.left=null):B>=0&&(W.right=S.right,W.left=S,S.right=null),W}function r(j,M,S){var D=null,W=null;if(M){M=n(j,M,S);var B=S(M.key,j);B===0?(D=M.left,W=M.right):B<0?(W=M.right,M.right=null,D=M):(D=M.left,M.left=null,W=M)}return{left:D,right:W}}function o(j,M,S){return M===null?j:(j===null||(M=n(j.key,M,S),M.left=j),M)}function a(j,M,S,D,W){if(j){D(""+M+(S?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+W(j)+`
`);var B=M+(S?"    ":"\u2502   ");j.left&&a(j.left,B,!1,D,W),j.right&&a(j.right,B,!0,D,W)}}var l=(function(){function j(M){M===void 0&&(M=e),this._root=null,this._size=0,this._comparator=M}return j.prototype.insert=function(M,S){return this._size++,this._root=s(M,S,this._root,this._comparator)},j.prototype.add=function(M,S){var D=new t(M,S);this._root===null&&(D.left=D.right=null,this._size++,this._root=D);var W=this._comparator,B=n(M,this._root,W),it=W(M,B.key);return it===0?this._root=B:(it<0?(D.left=B.left,D.right=B,B.left=null):it>0&&(D.right=B.right,D.left=B,B.right=null),this._size++,this._root=D),this._root},j.prototype.remove=function(M){this._root=this._remove(M,this._root,this._comparator)},j.prototype._remove=function(M,S,D){var W;if(S===null)return null;S=n(M,S,D);var B=D(M,S.key);return B===0?(S.left===null?W=S.right:(W=n(M,S.left,D),W.right=S.right),this._size--,W):S},j.prototype.pop=function(){var M=this._root;if(M){for(;M.left;)M=M.left;return this._root=n(M.key,this._root,this._comparator),this._root=this._remove(M.key,this._root,this._comparator),{key:M.key,data:M.data}}return null},j.prototype.findStatic=function(M){for(var S=this._root,D=this._comparator;S;){var W=D(M,S.key);if(W===0)return S;W<0?S=S.left:S=S.right}return null},j.prototype.find=function(M){return this._root&&(this._root=n(M,this._root,this._comparator),this._comparator(M,this._root.key)!==0)?null:this._root},j.prototype.contains=function(M){for(var S=this._root,D=this._comparator;S;){var W=D(M,S.key);if(W===0)return!0;W<0?S=S.left:S=S.right}return!1},j.prototype.forEach=function(M,S){for(var D=this._root,W=[],B=!1;!B;)D!==null?(W.push(D),D=D.left):W.length!==0?(D=W.pop(),M.call(S,D),D=D.right):B=!0;return this},j.prototype.range=function(M,S,D,W){for(var B=[],it=this._comparator,ut=this._root,G;B.length!==0||ut;)if(ut)B.push(ut),ut=ut.left;else{if(ut=B.pop(),G=it(ut.key,S),G>0)break;if(it(ut.key,M)>=0&&D.call(W,ut))return this;ut=ut.right}return this},j.prototype.keys=function(){var M=[];return this.forEach(function(S){var D=S.key;return M.push(D)}),M},j.prototype.values=function(){var M=[];return this.forEach(function(S){var D=S.data;return M.push(D)}),M},j.prototype.min=function(){return this._root?this.minNode(this._root).key:null},j.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},j.prototype.minNode=function(M){if(M===void 0&&(M=this._root),M)for(;M.left;)M=M.left;return M},j.prototype.maxNode=function(M){if(M===void 0&&(M=this._root),M)for(;M.right;)M=M.right;return M},j.prototype.at=function(M){for(var S=this._root,D=!1,W=0,B=[];!D;)if(S)B.push(S),S=S.left;else if(B.length>0){if(S=B.pop(),W===M)return S;W++,S=S.right}else D=!0;return null},j.prototype.next=function(M){var S=this._root,D=null;if(M.right){for(D=M.right;D.left;)D=D.left;return D}for(var W=this._comparator;S;){var B=W(M.key,S.key);if(B===0)break;B<0?(D=S,S=S.left):S=S.right}return D},j.prototype.prev=function(M){var S=this._root,D=null;if(M.left!==null){for(D=M.left;D.right;)D=D.right;return D}for(var W=this._comparator;S;){var B=W(M.key,S.key);if(B===0)break;B<0?S=S.left:(D=S,S=S.right)}return D},j.prototype.clear=function(){return this._root=null,this._size=0,this},j.prototype.toList=function(){return h(this._root)},j.prototype.load=function(M,S,D){S===void 0&&(S=[]),D===void 0&&(D=!1);var W=M.length,B=this._comparator;if(D&&m(M,S,0,W-1,B),this._root===null)this._root=c(M,S,0,W),this._size=W;else{var it=d(this.toList(),u(M,S),B);W=this._size+W,this._root=f({head:it},0,W)}return this},j.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(j.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(j.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),j.prototype.toString=function(M){M===void 0&&(M=function(D){return String(D.key)});var S=[];return a(this._root,"",!0,function(D){return S.push(D)},M),S.join("")},j.prototype.update=function(M,S,D){var W=this._comparator,B=r(M,this._root,W),it=B.left,ut=B.right;W(M,S)<0?ut=s(S,D,ut,W):it=s(S,D,it,W),this._root=o(it,ut,W)},j.prototype.split=function(M){return r(M,this._root,this._comparator)},j.prototype[Symbol.iterator]=function(){var M,S,D;return i(this,function(W){switch(W.label){case 0:M=this._root,S=[],D=!1,W.label=1;case 1:return D?[3,6]:M===null?[3,2]:(S.push(M),M=M.left,[3,5]);case 2:return S.length===0?[3,4]:(M=S.pop(),[4,M]);case 3:return W.sent(),M=M.right,[3,5];case 4:D=!0,W.label=5;case 5:return[3,1];case 6:return[2]}})},j})();function c(j,M,S,D){var W=D-S;if(W>0){var B=S+Math.floor(W/2),it=j[B],ut=M[B],G=new t(it,ut);return G.left=c(j,M,S,B),G.right=c(j,M,B+1,D),G}return null}function u(j,M){for(var S=new t(null,null),D=S,W=0;W<j.length;W++)D=D.next=new t(j[W],M[W]);return D.next=null,S.next}function h(j){for(var M=j,S=[],D=!1,W=new t(null,null),B=W;!D;)M?(S.push(M),M=M.left):S.length>0?(M=B=B.next=S.pop(),M=M.right):D=!0;return B.next=null,W.next}function f(j,M,S){var D=S-M;if(D>0){var W=M+Math.floor(D/2),B=f(j,M,W),it=j.head;return it.left=B,j.head=j.head.next,it.right=f(j,W+1,S),it}return null}function d(j,M,S){for(var D=new t(null,null),W=D,B=j,it=M;B!==null&&it!==null;)S(B.key,it.key)<0?(W.next=B,B=B.next):(W.next=it,it=it.next),W=W.next;return B!==null?W.next=B:it!==null&&(W.next=it),D.next}function m(j,M,S,D,W){if(!(S>=D)){for(var B=j[S+D>>1],it=S-1,ut=D+1;;){do it++;while(W(j[it],B)<0);do ut--;while(W(j[ut],B)>0);if(it>=ut)break;var G=j[it];j[it]=j[ut],j[ut]=G,G=M[it],M[it]=M[ut],M[ut]=G}m(j,M,S,ut,W),m(j,M,ut+1,D,W)}}let _=(j,M)=>j.ll.x<=M.x&&M.x<=j.ur.x&&j.ll.y<=M.y&&M.y<=j.ur.y,p=(j,M)=>{if(M.ur.x<j.ll.x||j.ur.x<M.ll.x||M.ur.y<j.ll.y||j.ur.y<M.ll.y)return null;let S=j.ll.x<M.ll.x?M.ll.x:j.ll.x,D=j.ur.x<M.ur.x?j.ur.x:M.ur.x,W=j.ll.y<M.ll.y?M.ll.y:j.ll.y,B=j.ur.y<M.ur.y?j.ur.y:M.ur.y;return{ll:{x:S,y:W},ur:{x:D,y:B}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let v=g*g,y=(j,M)=>{if(-g<j&&j<g&&-g<M&&M<g)return 0;let S=j-M;return S*S<v*j*M?0:j<M?-1:1};class x{constructor(){this.reset()}reset(){this.xRounder=new w,this.yRounder=new w}round(M,S){return{x:this.xRounder.round(M),y:this.yRounder.round(S)}}}class w{constructor(){this.tree=new l,this.round(0)}round(M){let S=this.tree.add(M),D=this.tree.prev(S);if(D!==null&&y(S.key,D.key)===0)return this.tree.remove(M),D.key;let W=this.tree.next(S);return W!==null&&y(S.key,W.key)===0?(this.tree.remove(M),W.key):M}}let R=new x,P=11102230246251565e-32,I=134217729,b=(3+8*P)*P;function A(j,M,S,D,W){let B,it,ut,G,rt=M[0],Tt=D[0],st=0,ft=0;Tt>rt==Tt>-rt?(B=rt,rt=M[++st]):(B=Tt,Tt=D[++ft]);let pt=0;if(st<j&&ft<S)for(Tt>rt==Tt>-rt?(it=rt+B,ut=B-(it-rt),rt=M[++st]):(it=Tt+B,ut=B-(it-Tt),Tt=D[++ft]),B=it,ut!==0&&(W[pt++]=ut);st<j&&ft<S;)Tt>rt==Tt>-rt?(it=B+rt,G=it-B,ut=B-(it-G)+(rt-G),rt=M[++st]):(it=B+Tt,G=it-B,ut=B-(it-G)+(Tt-G),Tt=D[++ft]),B=it,ut!==0&&(W[pt++]=ut);for(;st<j;)it=B+rt,G=it-B,ut=B-(it-G)+(rt-G),rt=M[++st],B=it,ut!==0&&(W[pt++]=ut);for(;ft<S;)it=B+Tt,G=it-B,ut=B-(it-G)+(Tt-G),Tt=D[++ft],B=it,ut!==0&&(W[pt++]=ut);return(B!==0||pt===0)&&(W[pt++]=B),pt}function T(j,M){let S=M[0];for(let D=1;D<j;D++)S+=M[D];return S}function F(j){return new Float64Array(j)}let O=(3+16*P)*P,X=(2+12*P)*P,$=(9+64*P)*P*P,N=F(4),Z=F(8),z=F(12),J=F(16),k=F(4);function K(j,M,S,D,W,B,it){let ut,G,rt,Tt,st,ft,pt,Pt,Lt,Ht,zt,ne,fe,xe,ge,Te,We,Re,Ne=j-W,je=S-W,Fe=M-B,Je=D-B;xe=Ne*Je,ft=I*Ne,pt=ft-(ft-Ne),Pt=Ne-pt,ft=I*Je,Lt=ft-(ft-Je),Ht=Je-Lt,ge=Pt*Ht-(xe-pt*Lt-Pt*Lt-pt*Ht),Te=Fe*je,ft=I*Fe,pt=ft-(ft-Fe),Pt=Fe-pt,ft=I*je,Lt=ft-(ft-je),Ht=je-Lt,We=Pt*Ht-(Te-pt*Lt-Pt*Lt-pt*Ht),zt=ge-We,st=ge-zt,N[0]=ge-(zt+st)+(st-We),ne=xe+zt,st=ne-xe,fe=xe-(ne-st)+(zt-st),zt=fe-Te,st=fe-zt,N[1]=fe-(zt+st)+(st-Te),Re=ne+zt,st=Re-ne,N[2]=ne-(Re-st)+(zt-st),N[3]=Re;let dn=T(4,N),bi=X*it;if(dn>=bi||-dn>=bi||(st=j-Ne,ut=j-(Ne+st)+(st-W),st=S-je,rt=S-(je+st)+(st-W),st=M-Fe,G=M-(Fe+st)+(st-B),st=D-Je,Tt=D-(Je+st)+(st-B),ut===0&&G===0&&rt===0&&Tt===0)||(bi=$*it+b*Math.abs(dn),dn+=Ne*Tt+Je*ut-(Fe*rt+je*G),dn>=bi||-dn>=bi))return dn;xe=ut*Je,ft=I*ut,pt=ft-(ft-ut),Pt=ut-pt,ft=I*Je,Lt=ft-(ft-Je),Ht=Je-Lt,ge=Pt*Ht-(xe-pt*Lt-Pt*Lt-pt*Ht),Te=G*je,ft=I*G,pt=ft-(ft-G),Pt=G-pt,ft=I*je,Lt=ft-(ft-je),Ht=je-Lt,We=Pt*Ht-(Te-pt*Lt-Pt*Lt-pt*Ht),zt=ge-We,st=ge-zt,k[0]=ge-(zt+st)+(st-We),ne=xe+zt,st=ne-xe,fe=xe-(ne-st)+(zt-st),zt=fe-Te,st=fe-zt,k[1]=fe-(zt+st)+(st-Te),Re=ne+zt,st=Re-ne,k[2]=ne-(Re-st)+(zt-st),k[3]=Re;let Ja=A(4,N,4,k,Z);xe=Ne*Tt,ft=I*Ne,pt=ft-(ft-Ne),Pt=Ne-pt,ft=I*Tt,Lt=ft-(ft-Tt),Ht=Tt-Lt,ge=Pt*Ht-(xe-pt*Lt-Pt*Lt-pt*Ht),Te=Fe*rt,ft=I*Fe,pt=ft-(ft-Fe),Pt=Fe-pt,ft=I*rt,Lt=ft-(ft-rt),Ht=rt-Lt,We=Pt*Ht-(Te-pt*Lt-Pt*Lt-pt*Ht),zt=ge-We,st=ge-zt,k[0]=ge-(zt+st)+(st-We),ne=xe+zt,st=ne-xe,fe=xe-(ne-st)+(zt-st),zt=fe-Te,st=fe-zt,k[1]=fe-(zt+st)+(st-Te),Re=ne+zt,st=Re-ne,k[2]=ne-(Re-st)+(zt-st),k[3]=Re;let Ka=A(Ja,Z,4,k,z);xe=ut*Tt,ft=I*ut,pt=ft-(ft-ut),Pt=ut-pt,ft=I*Tt,Lt=ft-(ft-Tt),Ht=Tt-Lt,ge=Pt*Ht-(xe-pt*Lt-Pt*Lt-pt*Ht),Te=G*rt,ft=I*G,pt=ft-(ft-G),Pt=G-pt,ft=I*rt,Lt=ft-(ft-rt),Ht=rt-Lt,We=Pt*Ht-(Te-pt*Lt-Pt*Lt-pt*Ht),zt=ge-We,st=ge-zt,k[0]=ge-(zt+st)+(st-We),ne=xe+zt,st=ne-xe,fe=xe-(ne-st)+(zt-st),zt=fe-Te,st=fe-zt,k[1]=fe-(zt+st)+(st-Te),Re=ne+zt,st=Re-ne,k[2]=ne-(Re-st)+(zt-st),k[3]=Re;let $a=A(Ka,z,4,k,J);return J[$a-1]}function et(j,M,S,D,W,B){let it=(M-B)*(S-W),ut=(j-W)*(D-B),G=it-ut,rt=Math.abs(it+ut);return Math.abs(G)>=O*rt?G:-K(j,M,S,D,W,B,rt)}let mt=(j,M)=>j.x*M.y-j.y*M.x,ot=(j,M)=>j.x*M.x+j.y*M.y,yt=(j,M,S)=>{let D=et(j.x,j.y,M.x,M.y,S.x,S.y);return D>0?-1:D<0?1:0},E=j=>Math.sqrt(ot(j,j)),V=(j,M,S)=>{let D={x:M.x-j.x,y:M.y-j.y},W={x:S.x-j.x,y:S.y-j.y};return mt(W,D)/E(W)/E(D)},at=(j,M,S)=>{let D={x:M.x-j.x,y:M.y-j.y},W={x:S.x-j.x,y:S.y-j.y};return ot(W,D)/E(W)/E(D)},lt=(j,M,S)=>M.y===0?null:{x:j.x+M.x/M.y*(S-j.y),y:S},tt=(j,M,S)=>M.x===0?null:{x:S,y:j.y+M.y/M.x*(S-j.x)},q=(j,M,S,D)=>{if(M.x===0)return tt(S,D,j.x);if(D.x===0)return tt(j,M,S.x);if(M.y===0)return lt(S,D,j.y);if(D.y===0)return lt(j,M,S.y);let W=mt(M,D);if(W==0)return null;let B={x:S.x-j.x,y:S.y-j.y},it=mt(B,M)/W,ut=mt(B,D)/W,G=j.x+ut*M.x,rt=S.x+it*D.x,Tt=j.y+ut*M.y,st=S.y+it*D.y,ft=(G+rt)/2,pt=(Tt+st)/2;return{x:ft,y:pt}};class ht{static compare(M,S){let D=ht.comparePoints(M.point,S.point);return D!==0?D:(M.point!==S.point&&M.link(S),M.isLeft!==S.isLeft?M.isLeft?1:-1:_t.compare(M.segment,S.segment))}static comparePoints(M,S){return M.x<S.x?-1:M.x>S.x?1:M.y<S.y?-1:M.y>S.y?1:0}constructor(M,S){M.events===void 0?M.events=[this]:M.events.push(this),this.point=M,this.isLeft=S}link(M){if(M.point===this.point)throw new Error("Tried to link already linked events");let S=M.point.events;for(let D=0,W=S.length;D<W;D++){let B=S[D];this.point.events.push(B),B.point=this.point}this.checkForConsuming()}checkForConsuming(){let M=this.point.events.length;for(let S=0;S<M;S++){let D=this.point.events[S];if(D.segment.consumedBy===void 0)for(let W=S+1;W<M;W++){let B=this.point.events[W];B.consumedBy===void 0&&D.otherSE.point.events===B.otherSE.point.events&&D.segment.consume(B.segment)}}}getAvailableLinkedEvents(){let M=[];for(let S=0,D=this.point.events.length;S<D;S++){let W=this.point.events[S];W!==this&&!W.segment.ringOut&&W.segment.isInResult()&&M.push(W)}return M}getLeftmostComparator(M){let S=new Map,D=W=>{let B=W.otherSE;S.set(W,{sine:V(this.point,M.point,B.point),cosine:at(this.point,M.point,B.point)})};return(W,B)=>{S.has(W)||D(W),S.has(B)||D(B);let{sine:it,cosine:ut}=S.get(W),{sine:G,cosine:rt}=S.get(B);return it>=0&&G>=0?ut<rt?1:ut>rt?-1:0:it<0&&G<0?ut<rt?-1:ut>rt?1:0:G<it?-1:G>it?1:0}}}let U=0;class _t{static compare(M,S){let D=M.leftSE.point.x,W=S.leftSE.point.x,B=M.rightSE.point.x,it=S.rightSE.point.x;if(it<D)return 1;if(B<W)return-1;let ut=M.leftSE.point.y,G=S.leftSE.point.y,rt=M.rightSE.point.y,Tt=S.rightSE.point.y;if(D<W){if(G<ut&&G<rt)return 1;if(G>ut&&G>rt)return-1;let st=M.comparePoint(S.leftSE.point);if(st<0)return 1;if(st>0)return-1;let ft=S.comparePoint(M.rightSE.point);return ft!==0?ft:-1}if(D>W){if(ut<G&&ut<Tt)return-1;if(ut>G&&ut>Tt)return 1;let st=S.comparePoint(M.leftSE.point);if(st!==0)return st;let ft=M.comparePoint(S.rightSE.point);return ft<0?1:ft>0?-1:1}if(ut<G)return-1;if(ut>G)return 1;if(B<it){let st=S.comparePoint(M.rightSE.point);if(st!==0)return st}if(B>it){let st=M.comparePoint(S.rightSE.point);if(st<0)return 1;if(st>0)return-1}if(B!==it){let st=rt-ut,ft=B-D,pt=Tt-G,Pt=it-W;if(st>ft&&pt<Pt)return 1;if(st<ft&&pt>Pt)return-1}return B>it?1:B<it||rt<Tt?-1:rt>Tt?1:M.id<S.id?-1:M.id>S.id?1:0}constructor(M,S,D,W){this.id=++U,this.leftSE=M,M.segment=this,M.otherSE=S,this.rightSE=S,S.segment=this,S.otherSE=M,this.rings=D,this.windings=W}static fromRing(M,S,D){let W,B,it,ut=ht.comparePoints(M,S);if(ut<0)W=M,B=S,it=1;else if(ut>0)W=S,B=M,it=-1;else throw new Error(`Tried to create degenerate segment at [${M.x}, ${M.y}]`);let G=new ht(W,!0),rt=new ht(B,!1);return new _t(G,rt,[D],[it])}replaceRightSE(M){this.rightSE=M,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let M=this.leftSE.point.y,S=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:M<S?M:S},ur:{x:this.rightSE.point.x,y:M>S?M:S}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(M){return M.x===this.leftSE.point.x&&M.y===this.leftSE.point.y||M.x===this.rightSE.point.x&&M.y===this.rightSE.point.y}comparePoint(M){if(this.isAnEndpoint(M))return 0;let S=this.leftSE.point,D=this.rightSE.point,W=this.vector();if(S.x===D.x)return M.x===S.x?0:M.x<S.x?1:-1;let B=(M.y-S.y)/W.y,it=S.x+B*W.x;if(M.x===it)return 0;let ut=(M.x-S.x)/W.x,G=S.y+ut*W.y;return M.y===G?0:M.y<G?-1:1}getIntersection(M){let S=this.bbox(),D=M.bbox(),W=p(S,D);if(W===null)return null;let B=this.leftSE.point,it=this.rightSE.point,ut=M.leftSE.point,G=M.rightSE.point,rt=_(S,ut)&&this.comparePoint(ut)===0,Tt=_(D,B)&&M.comparePoint(B)===0,st=_(S,G)&&this.comparePoint(G)===0,ft=_(D,it)&&M.comparePoint(it)===0;if(Tt&&rt)return ft&&!st?it:!ft&&st?G:null;if(Tt)return st&&B.x===G.x&&B.y===G.y?null:B;if(rt)return ft&&it.x===ut.x&&it.y===ut.y?null:ut;if(ft&&st)return null;if(ft)return it;if(st)return G;let pt=q(B,this.vector(),ut,M.vector());return pt===null||!_(W,pt)?null:R.round(pt.x,pt.y)}split(M){let S=[],D=M.events!==void 0,W=new ht(M,!0),B=new ht(M,!1),it=this.rightSE;this.replaceRightSE(B),S.push(B),S.push(W);let ut=new _t(W,it,this.rings.slice(),this.windings.slice());return ht.comparePoints(ut.leftSE.point,ut.rightSE.point)>0&&ut.swapEvents(),ht.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),D&&(W.checkForConsuming(),B.checkForConsuming()),S}swapEvents(){let M=this.rightSE;this.rightSE=this.leftSE,this.leftSE=M,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let S=0,D=this.windings.length;S<D;S++)this.windings[S]*=-1}consume(M){let S=this,D=M;for(;S.consumedBy;)S=S.consumedBy;for(;D.consumedBy;)D=D.consumedBy;let W=_t.compare(S,D);if(W!==0){if(W>0){let B=S;S=D,D=B}if(S.prev===D){let B=S;S=D,D=B}for(let B=0,it=D.rings.length;B<it;B++){let ut=D.rings[B],G=D.windings[B],rt=S.rings.indexOf(ut);rt===-1?(S.rings.push(ut),S.windings.push(G)):S.windings[rt]+=G}D.rings=null,D.windings=null,D.consumedBy=S,D.leftSE.consumedBy=S.leftSE,D.rightSE.consumedBy=S.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let M=this.prev.consumedBy||this.prev;this._beforeState=M.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let M=this.beforeState();this._afterState={rings:M.rings.slice(0),windings:M.windings.slice(0),multiPolys:[]};let S=this._afterState.rings,D=this._afterState.windings,W=this._afterState.multiPolys;for(let ut=0,G=this.rings.length;ut<G;ut++){let rt=this.rings[ut],Tt=this.windings[ut],st=S.indexOf(rt);st===-1?(S.push(rt),D.push(Tt)):D[st]+=Tt}let B=[],it=[];for(let ut=0,G=S.length;ut<G;ut++){if(D[ut]===0)continue;let rt=S[ut],Tt=rt.poly;if(it.indexOf(Tt)===-1)if(rt.isExterior)B.push(Tt);else{it.indexOf(Tt)===-1&&it.push(Tt);let st=B.indexOf(rt.poly);st!==-1&&B.splice(st,1)}}for(let ut=0,G=B.length;ut<G;ut++){let rt=B[ut].multiPoly;W.indexOf(rt)===-1&&W.push(rt)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let M=this.beforeState().multiPolys,S=this.afterState().multiPolys;switch(nt.type){case"union":{let D=M.length===0,W=S.length===0;this._isInResult=D!==W;break}case"intersection":{let D,W;M.length<S.length?(D=M.length,W=S.length):(D=S.length,W=M.length),this._isInResult=W===nt.numMultiPolys&&D<W;break}case"xor":{let D=Math.abs(M.length-S.length);this._isInResult=D%2===1;break}case"difference":{let D=W=>W.length===1&&W[0].isSubject;this._isInResult=D(M)!==D(S);break}default:throw new Error(`Unrecognized operation type found ${nt.type}`)}return this._isInResult}}class ct{constructor(M,S,D){if(!Array.isArray(M)||M.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=S,this.isExterior=D,this.segments=[],typeof M[0][0]!="number"||typeof M[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let W=R.round(M[0][0],M[0][1]);this.bbox={ll:{x:W.x,y:W.y},ur:{x:W.x,y:W.y}};let B=W;for(let it=1,ut=M.length;it<ut;it++){if(typeof M[it][0]!="number"||typeof M[it][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let G=R.round(M[it][0],M[it][1]);G.x===B.x&&G.y===B.y||(this.segments.push(_t.fromRing(B,G,this)),G.x<this.bbox.ll.x&&(this.bbox.ll.x=G.x),G.y<this.bbox.ll.y&&(this.bbox.ll.y=G.y),G.x>this.bbox.ur.x&&(this.bbox.ur.x=G.x),G.y>this.bbox.ur.y&&(this.bbox.ur.y=G.y),B=G)}(W.x!==B.x||W.y!==B.y)&&this.segments.push(_t.fromRing(B,W,this))}getSweepEvents(){let M=[];for(let S=0,D=this.segments.length;S<D;S++){let W=this.segments[S];M.push(W.leftSE),M.push(W.rightSE)}return M}}class Y{constructor(M,S){if(!Array.isArray(M))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ct(M[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let D=1,W=M.length;D<W;D++){let B=new ct(M[D],this,!1);B.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=B.bbox.ll.x),B.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=B.bbox.ll.y),B.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=B.bbox.ur.x),B.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=B.bbox.ur.y),this.interiorRings.push(B)}this.multiPoly=S}getSweepEvents(){let M=this.exteriorRing.getSweepEvents();for(let S=0,D=this.interiorRings.length;S<D;S++){let W=this.interiorRings[S].getSweepEvents();for(let B=0,it=W.length;B<it;B++)M.push(W[B])}return M}}class xt{constructor(M,S){if(!Array.isArray(M))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof M[0][0][0]=="number"&&(M=[M])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let D=0,W=M.length;D<W;D++){let B=new Y(M[D],this);B.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=B.bbox.ll.x),B.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=B.bbox.ll.y),B.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=B.bbox.ur.x),B.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=B.bbox.ur.y),this.polys.push(B)}this.isSubject=S}getSweepEvents(){let M=[];for(let S=0,D=this.polys.length;S<D;S++){let W=this.polys[S].getSweepEvents();for(let B=0,it=W.length;B<it;B++)M.push(W[B])}return M}}class At{static factory(M){let S=[];for(let D=0,W=M.length;D<W;D++){let B=M[D];if(!B.isInResult()||B.ringOut)continue;let it=null,ut=B.leftSE,G=B.rightSE,rt=[ut],Tt=ut.point,st=[];for(;it=ut,ut=G,rt.push(ut),ut.point!==Tt;)for(;;){let ft=ut.getAvailableLinkedEvents();if(ft.length===0){let Lt=rt[0].point,Ht=rt[rt.length-1].point;throw new Error(`Unable to complete output ring starting at [${Lt.x}, ${Lt.y}]. Last matching segment found ends at [${Ht.x}, ${Ht.y}].`)}if(ft.length===1){G=ft[0].otherSE;break}let pt=null;for(let Lt=0,Ht=st.length;Lt<Ht;Lt++)if(st[Lt].point===ut.point){pt=Lt;break}if(pt!==null){let Lt=st.splice(pt)[0],Ht=rt.splice(Lt.index);Ht.unshift(Ht[0].otherSE),S.push(new At(Ht.reverse()));continue}st.push({index:rt.length,point:ut.point});let Pt=ut.getLeftmostComparator(it);G=ft.sort(Pt)[0].otherSE;break}S.push(new At(rt))}return S}constructor(M){this.events=M;for(let S=0,D=M.length;S<D;S++)M[S].segment.ringOut=this;this.poly=null}getGeom(){let M=this.events[0].point,S=[M];for(let rt=1,Tt=this.events.length-1;rt<Tt;rt++){let st=this.events[rt].point,ft=this.events[rt+1].point;yt(st,M,ft)!==0&&(S.push(st),M=st)}if(S.length===1)return null;let D=S[0],W=S[1];yt(D,M,W)===0&&S.shift(),S.push(S[0]);let B=this.isExteriorRing()?1:-1,it=this.isExteriorRing()?0:S.length-1,ut=this.isExteriorRing()?S.length:-1,G=[];for(let rt=it;rt!=ut;rt+=B)G.push([S[rt].x,S[rt].y]);return G}isExteriorRing(){if(this._isExteriorRing===void 0){let M=this.enclosingRing();this._isExteriorRing=M?!M.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let M=this.events[0];for(let W=1,B=this.events.length;W<B;W++){let it=this.events[W];ht.compare(M,it)>0&&(M=it)}let S=M.segment.prevInResult(),D=S?S.prevInResult():null;for(;;){if(!S)return null;if(!D)return S.ringOut;if(D.ringOut!==S.ringOut)return D.ringOut.enclosingRing()!==S.ringOut?S.ringOut:S.ringOut.enclosingRing();S=D.prevInResult(),D=S?S.prevInResult():null}}}class gt{constructor(M){this.exteriorRing=M,M.poly=this,this.interiorRings=[]}addInterior(M){this.interiorRings.push(M),M.poly=this}getGeom(){let M=[this.exteriorRing.getGeom()];if(M[0]===null)return null;for(let S=0,D=this.interiorRings.length;S<D;S++){let W=this.interiorRings[S].getGeom();W!==null&&M.push(W)}return M}}class St{constructor(M){this.rings=M,this.polys=this._composePolys(M)}getGeom(){let M=[];for(let S=0,D=this.polys.length;S<D;S++){let W=this.polys[S].getGeom();W!==null&&M.push(W)}return M}_composePolys(M){let S=[];for(let D=0,W=M.length;D<W;D++){let B=M[D];if(!B.poly)if(B.isExteriorRing())S.push(new gt(B));else{let it=B.enclosingRing();it.poly||S.push(new gt(it)),it.poly.addInterior(B)}}return S}}class Et{constructor(M){let S=arguments.length>1&&arguments[1]!==void 0?arguments[1]:_t.compare;this.queue=M,this.tree=new l(S),this.segments=[]}process(M){let S=M.segment,D=[];if(M.consumedBy)return M.isLeft?this.queue.remove(M.otherSE):this.tree.remove(S),D;let W=M.isLeft?this.tree.add(S):this.tree.find(S);if(!W)throw new Error(`Unable to find segment #${S.id} [${S.leftSE.point.x}, ${S.leftSE.point.y}] -> [${S.rightSE.point.x}, ${S.rightSE.point.y}] in SweepLine tree.`);let B=W,it=W,ut,G;for(;ut===void 0;)B=this.tree.prev(B),B===null?ut=null:B.key.consumedBy===void 0&&(ut=B.key);for(;G===void 0;)it=this.tree.next(it),it===null?G=null:it.key.consumedBy===void 0&&(G=it.key);if(M.isLeft){let rt=null;if(ut){let st=ut.getIntersection(S);if(st!==null&&(S.isAnEndpoint(st)||(rt=st),!ut.isAnEndpoint(st))){let ft=this._splitSafely(ut,st);for(let pt=0,Pt=ft.length;pt<Pt;pt++)D.push(ft[pt])}}let Tt=null;if(G){let st=G.getIntersection(S);if(st!==null&&(S.isAnEndpoint(st)||(Tt=st),!G.isAnEndpoint(st))){let ft=this._splitSafely(G,st);for(let pt=0,Pt=ft.length;pt<Pt;pt++)D.push(ft[pt])}}if(rt!==null||Tt!==null){let st=null;rt===null?st=Tt:Tt===null?st=rt:st=ht.comparePoints(rt,Tt)<=0?rt:Tt,this.queue.remove(S.rightSE),D.push(S.rightSE);let ft=S.split(st);for(let pt=0,Pt=ft.length;pt<Pt;pt++)D.push(ft[pt])}D.length>0?(this.tree.remove(S),D.push(M)):(this.segments.push(S),S.prev=ut)}else{if(ut&&G){let rt=ut.getIntersection(G);if(rt!==null){if(!ut.isAnEndpoint(rt)){let Tt=this._splitSafely(ut,rt);for(let st=0,ft=Tt.length;st<ft;st++)D.push(Tt[st])}if(!G.isAnEndpoint(rt)){let Tt=this._splitSafely(G,rt);for(let st=0,ft=Tt.length;st<ft;st++)D.push(Tt[st])}}}this.tree.remove(S)}return D}_splitSafely(M,S){this.tree.remove(M);let D=M.rightSE;this.queue.remove(D);let W=M.split(S);return W.push(D),M.consumedBy===void 0&&this.tree.add(M),W}}let bt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,L=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class C{run(M,S,D){nt.type=M,R.reset();let W=[new xt(S,!0)];for(let st=0,ft=D.length;st<ft;st++)W.push(new xt(D[st],!1));if(nt.numMultiPolys=W.length,nt.type==="difference"){let st=W[0],ft=1;for(;ft<W.length;)p(W[ft].bbox,st.bbox)!==null?ft++:W.splice(ft,1)}if(nt.type==="intersection")for(let st=0,ft=W.length;st<ft;st++){let pt=W[st];for(let Pt=st+1,Lt=W.length;Pt<Lt;Pt++)if(p(pt.bbox,W[Pt].bbox)===null)return[]}let B=new l(ht.compare);for(let st=0,ft=W.length;st<ft;st++){let pt=W[st].getSweepEvents();for(let Pt=0,Lt=pt.length;Pt<Lt;Pt++)if(B.insert(pt[Pt]),B.size>bt)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let it=new Et(B),ut=B.size,G=B.pop();for(;G;){let st=G.key;if(B.size===ut){let pt=st.segment;throw new Error(`Unable to pop() ${st.isLeft?"left":"right"} SweepEvent [${st.point.x}, ${st.point.y}] from segment #${pt.id} [${pt.leftSE.point.x}, ${pt.leftSE.point.y}] -> [${pt.rightSE.point.x}, ${pt.rightSE.point.y}] from queue.`)}if(B.size>bt)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(it.segments.length>L)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let ft=it.process(st);for(let pt=0,Pt=ft.length;pt<Pt;pt++){let Lt=ft[pt];Lt.consumedBy===void 0&&B.insert(Lt)}ut=B.size,G=B.pop()}R.reset();let rt=At.factory(it.segments);return new St(rt).getGeom()}}let nt=new C;var Dt={union:function(j){for(var M=arguments.length,S=new Array(M>1?M-1:0),D=1;D<M;D++)S[D-1]=arguments[D];return nt.run("union",j,S)},intersection:function(j){for(var M=arguments.length,S=new Array(M>1?M-1:0),D=1;D<M;D++)S[D-1]=arguments[D];return nt.run("intersection",j,S)},xor:function(j){for(var M=arguments.length,S=new Array(M>1?M-1:0),D=1;D<M;D++)S[D-1]=arguments[D];return nt.run("xor",j,S)},difference:function(j){for(var M=arguments.length,S=new Array(M>1?M-1:0),D=1;D<M;D++)S[D-1]=arguments[D];return nt.run("difference",j,S)}};return Dt}))});var Ws=i=>i/.9;var tc={units:"m",coordinateUnits:"scene",unitsPerMetre:.9};var xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,Bc=1,Bh=2;var zc=1,Go=2,Fn=3,qn=0,Ze=1,Ae=2,Jn=0,Ii=1,kc=2,Vc=3,Hc=4,zh=5,fi=100,kh=101,Vh=102,Hh=103,Gh=104,Wh=200,Xh=201,qh=202,Yh=203,go=204,_o=205,Zh=206,jh=207,Jh=208,Kh=209,$h=210,Qh=211,tu=212,eu=213,nu=214,Wo=0,Xo=1,qo=2,Pi=3,Yo=4,Zo=5,jo=6,Jo=7,Gc=0,iu=1,su=2,Kn=0,ru=1,ou=2,au=3,cu=4,lu=5,hu=6,uu=7;var Wc=300,Gi=301,Wi=302,Ko=303,$o=304,Nr=306,Pn=1e3,In=1001,gs=1002,ze=1003,Qo=1004;var Xi=1005;var ke=1006,Cs=1007;var hn=1008;var An=1009,Xc=1010,qc=1011,Is=1012,ta=1013,vi=1014,Rn=1015,Ps=1016,ea=1017,na=1018,Ds=1020,Yc=35902,Zc=35899,jc=1021,Jc=1022,tn=1023,_s=1026,Ls=1027,ia=1028,sa=1029,Kc=1030,ra=1031;var oa=1033,Fr=33776,Or=33777,Br=33778,zr=33779,aa=35840,ca=35841,la=35842,ha=35843,ua=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,_a=37811,xa=37812,ya=37813,va=37814,Ma=37815,ba=37816,Sa=37817,wa=37818,Ta=37819,Ea=37820,Aa=37821,Ra=36492,Ca=36494,Ia=36495,Pa=36283,Da=36284,La=36285,Ua=36286;var Di=2300,xs=2301,mo=2302,Ac=2400,Rc=2401,Cc=2402;var fu=3200,du=3201;var $c=0,pu=1,Cn="",_e="srgb",Li="srgb-linear",ir="linear",ce="srgb";var Ri=7680;var Ic=519,mu=512,gu=513,_u=514,Qc=515,xu=516,yu=517,vu=518,Mu=519,Pc=35044;var tl="300 es",Sn=2e3,sr=2001;var Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,Qs=Math.PI/180,ys=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function el(i,t){return(i%t+t)%t}function fd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function dd(i,t,e){return i!==t?(e-i)/(t-i):0}function tr(i,t,e){return(1-e)*i+e*t}function pd(i,t,e,n){return tr(i,t,1-Math.exp(-e*n))}function md(i,t=1){return t-Math.abs(el(i,t*2)-t)}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function vd(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(ah=i);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bd(i){return i*Qs}function Sd(i){return i*ys}function wd(i){return(i&i-1)===0&&i!==0}function Td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $n={DEG2RAD:Qs,RAD2DEG:ys,generateUUID:qi,clamp:Kt,euclideanModulo:el,mapLinear:fd,inverseLerp:dd,lerp:tr,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:xd,randFloat:yd,randFloatSpread:vd,seededRandom:Md,degToRad:bd,radToDeg:Sd,isPowerOfTwo:wd,ceilPowerOfTwo:Td,floorPowerOfTwo:Ed,setQuaternionFromProperEuler:Ad,normalize:qe,denormalize:ps},Ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==m){let p=1-a,g=l*f+c*d+u*m+h*_,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let w=Math.sqrt(y),R=Math.atan2(w,g*v);p=Math.sin(p*R)/w,a=Math.sin(a*R)/w}let x=a*v;if(l=l*p+f*x,c=c*p+d*x,u=u*p+m*x,h=h*p+_*x,p===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-a*d,t[e+2]=c*m+u*d+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new Q,ch=new Qe,Zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],v=s[1],y=s[4],x=s[7],w=s[2],R=s[5],P=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*p+a*y+l*R,r[6]=o*g+a*x+l*P,r[1]=c*_+u*v+h*w,r[4]=c*p+u*y+h*R,r[7]=c*g+u*x+h*P,r[2]=f*_+d*v+m*w,r[5]=f*p+d*y+m*R,r[8]=f*g+d*x+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Zt;function nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){let i=rr("canvas");return i.style.display="block",i}var lh={};function vs(i){i in lh||(lh[i]=!0,console.warn(i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Li]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),i}var se=Rd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Ms=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=rr("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,di=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ic(s[o].image)):r.push(ic(s[o]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ms.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,sc=new Q,Ve=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=ke,o=hn,a=tn,l=An,c=i.DEFAULT_ANISOTROPY,u=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=qi(),this.name="",this.source=new di(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case gs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case gs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Wc;Ve.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(d+1)/2,w=(g+1)/2,R=(u+f)/4,P=(h+_)/4,I=(m+p)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=P/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=P/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new di(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Xr.subVectors(this.max,Xs),ns.subVectors(t.a,Xs),is.subVectors(t.b,Xs),ss.subVectors(t.c,Xs),ri.subVectors(is,ns),oi.subVectors(ss,is),wi.subVectors(ns,ss);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-wi.z,wi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,wi.z,0,-wi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-wi.y,wi.x,0];return!rc(e,ns,is,ss,Xr)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,ns,is,ss,Xr))?!1:(qr.crossVectors(ri,oi),e=[qr.x,qr.y,qr.z],rc(e,ns,is,ss,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],vn=new Q,Wr=new an,ns=new Q,is=new Q,ss=new Q,ri=new Q,oi=new Q,wi=new Q,Xs=new Q,Xr=new Q,qr=new Q,Ti=new Q;function rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Pd=new an,qs=new Q,oc=new Q,Yn=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(oc)),this.expandByPoint(qs.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vn=new Q,ac=new Q,Yr=new Q,ai=new Q,cc=new Q,Zr=new Q,lc=new Q,Ui=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yr),a=ai.dot(this.direction),l=-ai.dot(Yr),c=ai.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ac).addScaledVector(Yr,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),Zr.subVectors(n,t),lc.crossVectors(cc,Zr);let o=this.direction.dot(lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);let l=a*this.direction.dot(Zr.crossVectors(ai,Zr));if(l<0)return null;let c=a*this.direction.dot(cc.cross(ai));if(c<0||l+c>o)return null;let u=-a*ai.dot(lc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,m,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,m,_,p)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,m=c*u,_=c*h;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,m=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ld)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ci.crossVectors(n,rn),ci.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ci.crossVectors(n,rn)),ci.normalize(),jr.crossVectors(rn,ci),s[0]=ci.x,s[4]=jr.x,s[8]=rn.x,s[1]=ci.y,s[5]=jr.y,s[9]=rn.y,s[2]=ci.z,s[6]=jr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],y=n[7],x=n[11],w=n[15],R=s[0],P=s[4],I=s[8],b=s[12],A=s[1],T=s[5],F=s[9],O=s[13],X=s[2],$=s[6],N=s[10],Z=s[14],z=s[3],J=s[7],k=s[11],K=s[15];return r[0]=o*R+a*A+l*X+c*z,r[4]=o*P+a*T+l*$+c*J,r[8]=o*I+a*F+l*N+c*k,r[12]=o*b+a*O+l*Z+c*K,r[1]=u*R+h*A+f*X+d*z,r[5]=u*P+h*T+f*$+d*J,r[9]=u*I+h*F+f*N+d*k,r[13]=u*b+h*O+f*Z+d*K,r[2]=m*R+_*A+p*X+g*z,r[6]=m*P+_*T+p*$+g*J,r[10]=m*I+_*F+p*N+g*k,r[14]=m*b+_*O+p*Z+g*K,r[3]=v*R+y*A+x*X+w*z,r[7]=v*P+y*T+x*$+w*J,r[11]=v*I+y*F+x*N+w*k,r[15]=v*b+y*O+x*Z+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15];return m*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+p*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+g*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],v=h*p*c-_*f*c+_*l*d-a*p*d-h*l*g+a*f*g,y=m*f*c-u*p*c-m*l*d+o*p*d+u*l*g-o*f*g,x=u*_*c-m*h*c+m*a*d-o*_*d-u*a*g+o*h*g,w=m*h*l-u*_*l-m*a*f+o*_*f+u*a*p-o*h*p,R=e*v+n*y+s*x+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=v*P,t[1]=(_*f*r-h*p*r-_*s*d+n*p*d+h*s*g-n*f*g)*P,t[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*g+n*l*g)*P,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*P,t[4]=y*P,t[5]=(u*p*r-m*f*r+m*s*d-e*p*d-u*s*g+e*f*g)*P,t[6]=(m*l*r-o*p*r-m*s*c+e*p*c+o*s*g-e*l*g)*P,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=x*P,t[9]=(m*h*r-u*_*r-m*n*d+e*_*d+u*n*g-e*h*g)*P,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*g+e*a*g)*P,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*P,t[12]=w*P,t[13]=(u*_*s-m*h*s+m*n*f-e*_*f-u*n*p+e*h*p)*P,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*p-e*a*p)*P,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,_=o*u,p=o*h,g=a*h,v=l*c,y=l*u,x=l*h,w=n.x,R=n.y,P=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+x)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(d-x)*R,s[5]=(1-(f+g))*R,s[6]=(p+v)*R,s[7]=0,s[8]=(m+y)*P,s[9]=(p-v)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,u=1/o,h=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Sn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Sn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===sr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Sn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Sn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===sr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new Q,Mn=new oe,Dd=new Q(0,0,0),Ld=new Q(1,1,1),ci=new Q,jr=new Q,rn=new Q,fh=new oe,dh=new Qe,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,ph=new Q,os=new Qe,Hn=new oe,Jr=new Q,Ys=new Q,Nd=new Q,Fd=new Qe,mh=new Q(1,0,0),gh=new Q(0,1,0),_h=new Q(0,0,1),xh={type:"added"},Od={type:"removed"},as={type:"childadded",child:null},hc={type:"childremoved",child:null},Ue=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new wn,n=new Qe,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ys,Jr,this.up):Hn.lookAt(Jr,Ys,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Hn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new Q(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new Q,Gn=new Q,uc=new Q,Wn=new Q,cs=new Q,ls=new Q,yh=new Q,fc=new Q,dc=new Q,pc=new Q,mc=new be,gc=new be,_c=new be,ui=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Gn.subVectors(n,e),uc.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Gn),l=bn.dot(uc),c=Gn.dot(Gn),u=Gn.dot(uc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),_c.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Gn.subVectors(t,e),bn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),bn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),ls.subVectors(r,n),fc.subVectors(t,n);let l=cs.dot(fc),c=ls.dot(fc);if(l<=0&&c<=0)return e.copy(n);dc.subVectors(t,s);let u=cs.dot(dc),h=ls.dot(dc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(cs,o);pc.subVectors(t,r);let d=cs.dot(pc),m=ls.dot(pc);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ls,a);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return yh.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(yh,a);let g=1/(p+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=el(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return se.workingToColorSpace(Be.copy(this),t),Math.round(Kt(Be.r*255,0,255))*65536+Math.round(Kt(Be.g*255,0,255))*256+Math.round(Kt(Be.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=_e){se.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Kr);let n=tr(li.h,Kr.h,e),s=tr(li.s,Kr.s,e),r=tr(li.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Gt;Gt.NAMES=wu;var Bd=0,Un=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Ii,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=_o,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zn=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new Q,$r=new Ut,zd=0,le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var cr=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,gn=new oe,yc=new Ue,hs=new Q,on=new an,Zs=new an,De=new Q,pe=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nl(t)?lr:cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(on.min,Zs.min),on.expandByPoint(De),De.addVectors(on.max,Zs.max),on.expandByPoint(De)):(on.expandByPoint(Zs.min),on.expandByPoint(Zs.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)De.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),De.add(hs)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new Q,l[I]=new Q;let c=new Q,u=new Q,h=new Q,f=new Ut,d=new Ut,m=new Ut,_=new Q,p=new Q;function g(I,b,A){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,A),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(T),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(T),a[I].add(_),a[b].add(_),a[A].add(_),l[I].add(p),l[b].add(p),l[A].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,b=v.length;I<b;++I){let A=v[I],T=A.start,F=A.count;for(let O=T,X=T+F;O<X;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new Q,x=new Q,w=new Q,R=new Q;function P(I){w.fromBufferAttribute(s,I),R.copy(w);let b=a[I];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(R,b);let T=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,T)}for(let I=0,b=v.length;I<b;++I){let A=v[I],T=A.start,F=A.count;for(let O=T,X=T+F;O<X;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,h=new Q;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new le(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new oe,Ei=new Ui,Qr=new Yn,Mh=new Q,to=new Q,eo=new Q,no=new Q,vc=new Q,io=new Q,bh=new Q,so=new Q,we=class extends Ue{constructor(t=new pe,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(vc.fromBufferAttribute(h,t),o?io.addScaledVector(vc,u):io.addScaledVector(vc.sub(e),u))}e.add(io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Qr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Qr,Mh)===null||Ei.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(vh.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,w=y;x<w;x+=3){let R=a.getX(x),P=a.getX(x+1),I=a.getX(x+2);s=ro(this,g,t,n,c,u,h,R,P,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=ro(this,o,t,n,c,u,h,v,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,w=y;x<w;x+=3){let R=x,P=x+1,I=x+2;s=ro(this,g,t,n,c,u,h,R,P,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=p,y=p+1,x=p+2;s=ro(this,o,t,n,c,u,h,v,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qn,a),l===null)return null;so.copy(a),so.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:i}}function ro(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,to),i.getVertexPosition(l,eo),i.getVertexPosition(c,no);let u=Vd(i,t,e,n,to,eo,no,bh);if(u){let h=new Q;ui.getBarycoord(bh,to,eo,no,h),s&&(u.uv=ui.getInterpolatedAttribute(s,a,l,c,h,new Ut)),r&&(u.uv1=ui.getInterpolatedAttribute(r,a,l,c,h,new Ut)),o&&(u.normal=ui.getInterpolatedAttribute(o,a,l,c,h,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Q,materialIndex:0};ui.getNormal(to,eo,no,f.normal),u.face=f,u.barycoord=h}return u}var Nn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function m(_,p,g,v,y,x,w,R,P,I,b){let A=x/P,T=w/I,F=x/2,O=w/2,X=R/2,$=P+1,N=I+1,Z=0,z=0,J=new Q;for(let k=0;k<N;k++){let K=k*T-O;for(let et=0;et<$;et++){let mt=et*A-F;J[_]=mt*v,J[p]=K*y,J[g]=X,c.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[g]=R>0?1:-1,u.push(J.x,J.y,J.z),h.push(et/P),h.push(1-k/I),Z+=1}}for(let k=0;k<I;k++)for(let K=0;K<P;K++){let et=f+K+$*k,mt=f+K+$*(k+1),ot=f+(K+1)+$*(k+1),yt=f+(K+1)+$*k;l.push(et,mt,yt),l.push(mt,ot,yt),z+=6}a.addGroup(d,z,b),d+=z,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Tu={clone:Yi,merge:He},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new Q,Sh=new Ut,wh=new Ut,$e=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,wh),e.subVectors(wh,Sh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,vo=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new $e(us,fs,t,e);r.layers=this.layers,this.add(r);let o=new $e(us,fs,t,e);o.layers=this.layers,this.add(o);let a=new $e(us,fs,t,e);a.layers=this.layers,this.add(a);let l=new $e(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new $e(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ur=class extends Ve{constructor(t=[],e=Gi,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mo=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Jn});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===hn&&(e.minFilter=ke),new vo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qt=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var pi=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ni=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ze,u=ze,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new oe,Th=new oe,oo=[],Eh=new an,qd=new oe,js=new we,Js=new Yn,dr=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Eh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Js.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Th.multiplyMatrices(n,ds),js.matrixWorld=Th,js.raycast(t,oo);for(let o=0,a=oo.length;o<a;o++){let l=oo[o];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,ia,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mc=new Q,Yd=new Q,Zd=new Zt,_n=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Yn,jd=new Ut(.5,.5),ao=new Q,Ss=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-m,w-v).normalize(),s[1].setComponents(c+o,d+u,g+m,w+v).normalize(),s[2].setComponents(c+a,d+h,g+_,w+y).normalize(),s[3].setComponents(c-a,d-h,g-_,w-y).normalize(),n)s[4].setComponents(l,f,p,x).normalize(),s[5].setComponents(c-l,d-f,g-p,w-x).normalize();else if(s[4].setComponents(c-l,d-f,g-p,w-x).normalize(),e===Sn)s[5].setComponents(c+l,d+f,g+p,w+x).normalize();else if(e===sr)s[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=jd.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fi=class extends Un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bo=new Q,So=new Q,Ah=new oe,Ks=new Ui,co=new Yn,bc=new Q,Rh=new Q,ws=class extends Ue{constructor(t=new pe,e=new Fi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bo.fromBufferAttribute(e,s-1),So.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bo.distanceTo(So);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;Ah.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(Ah);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=u.getX(_),v=u.getX(_+1),y=lo(this,t,Ks,l,g,v,_);y&&e.push(y)}if(this.isLineLoop){let _=u.getX(m-1),p=u.getX(d),g=lo(this,t,Ks,l,_,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=lo(this,t,Ks,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=lo(this,t,Ks,l,m-1,d,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(bo.fromBufferAttribute(a,s),So.fromBufferAttribute(a,r),e.distanceSqToSegment(bo,So,bc,Rh)>n)return;bc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bc);if(!(c<t.near||c>t.far))return{distance:c,point:Rh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ch=new Q,Ih=new Q,wo=class extends ws{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ch.fromBufferAttribute(e,s),Ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ch.distanceTo(Ih);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oi=class extends Ve{constructor(t,e,n,s,r,o,a,l,c,u,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var jn=class extends Ve{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pr=class extends Ve{constructor(t,e,n=vi,s,r,o,a=ze,l=ze,c,u=_s,h=1){if(u!==_s&&u!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new di(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mr=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ye=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,_=[],p=n/2,g=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function v(){let x=new Q,w=new Q,R=0,P=(e-t)/n;for(let I=0;I<=r;I++){let b=[],A=I/r,T=A*(e-t)+t;for(let F=0;F<=s;F++){let O=F/s,X=O*l+a,$=Math.sin(X),N=Math.cos(X);w.x=T*$,w.y=-A*n+p,w.z=T*N,h.push(w.x,w.y,w.z),x.set($,P,N).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-A),b.push(m++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let A=_[b][I],T=_[b+1][I],F=_[b+1][I+1],O=_[b][I+1];(t>0||b!==0)&&(u.push(A,T,O),R+=3),(e>0||b!==r-1)&&(u.push(T,F,O),R+=3)}c.addGroup(g,R,0),g+=R}function y(x){let w=m,R=new Ut,P=new Q,I=0,b=x===!0?t:e,A=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let T=m;for(let F=0;F<=s;F++){let X=F/s*l+a,$=Math.cos(X),N=Math.sin(X);P.x=b*N,P.y=p*A,P.z=b*$,h.push(P.x,P.y,P.z),f.push(0,A,0),R.x=$*.5+.5,R.y=N*.5*A+.5,d.push(R.x,R.y),m++}for(let F=0;F<s;F++){let O=w+F,X=T+F;x===!0?u.push(X,X+1,O):u.push(X+1,X,O),I+=3}c.addGroup(g,I,x===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gr=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new Q,x=new Q,w=new Q;for(let R=0;R<e.length;R+=3)d(e[R+0],y),d(e[R+1],x),d(e[R+2],w),l(y,x,w,v)}function l(v,y,x,w){let R=w+1,P=[];for(let I=0;I<=R;I++){P[I]=[];let b=v.clone().lerp(x,I/R),A=y.clone().lerp(x,I/R),T=R-I;for(let F=0;F<=T;F++)F===0&&I===R?P[I][F]=b:P[I][F]=b.clone().lerp(A,F/T)}for(let I=0;I<R;I++)for(let b=0;b<2*(R-I)-1;b++){let A=Math.floor(b/2);b%2===0?(f(P[I][A+1]),f(P[I+1][A]),f(P[I][A])):(f(P[I][A+1]),f(P[I+1][A+1]),f(P[I+1][A]))}}function c(v){let y=new Q;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let v=new Q;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(x,1-w)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],w=o[v+4],R=Math.max(y,x,w),P=Math.min(y,x,w);R>.9&&P<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){let v=new Q,y=new Q,x=new Q,w=new Q,R=new Ut,P=new Ut,I=new Ut;for(let b=0,A=0;b<r.length;b+=9,A+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),R.set(o[A+0],o[A+1]),P.set(o[A+2],o[A+3]),I.set(o[A+4],o[A+5]),w.copy(v).add(y).add(x).divideScalar(3);let T=p(w);_(R,A+0,v,T),_(P,A+2,y,T),_(I,A+4,x,T)}}function _(v,y,x,w){w<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},_r=class i extends To{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new Q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],o=[],a=new Q,l=new oe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new Q)}r[0]=new Q,o[0]=new Q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ts=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends Ts{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ho=new Q,Sc=new sl,wc=new sl,Tc=new sl,Bi=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),c=ho);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ho),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Sc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,p),wc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,p),Tc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),wc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Tc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Sc.calc(l),wc.calc(l),Tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ph(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Jd(i,t){let e=1-i;return e*e*t}function Kd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function er(i,t,e,n){return Jd(i,t)+Kd(i,e)+$d(i,n)}function Qd(i,t){let e=1-i;return e*e*e*t}function tp(i,t){let e=1-i;return 3*e*e*i*t}function ep(i,t){return 3*(1-i)*i*i*t}function np(i,t){return i*i*i*t}function nr(i,t,e,n,s){return Qd(i,t)+tp(i,e)+ep(i,n)+np(i,s)}var xr=class extends cn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends cn{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends cn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends cn{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends cn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends cn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ph(a,l.x,c.x,u.x,h.x),Ph(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Bi,CubicBezierCurve:xr,CubicBezierCurve3:Ao,EllipseCurve:Ts,LineCurve:yr,LineCurve3:Ro,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Mr,SplineCurve:br}),Io=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Co[s.type]().fromJSON(s))}return this}},Sr=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ts(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mi=class extends Sr{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sr().fromJSON(s))}return this}};function ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Eu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=cp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return wr(r,o,e,a,l,c,0),o}function Eu(i,t,e,n,s){let r;if(s===yp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Dh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Dh(o/n|0,i[o],i[o+1],r);return r&&Es(r,r.next)&&(Er(r),r=r.next),r}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||Me(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rp(i,n,s,r):sp(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=op(zi(i),t),wr(i,t,e,n,s,r,2)):o===2&&ap(i,t,e,n,s,r):wr(zi(i),t,e,n,s,r,1);break}}}function sp(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&$s(s,a,r,l,o,c,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),_=Math.max(a,l,c),p=Math.max(u,h,f),g=Dc(d,m,t,e,n),v=Dc(_,p,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&$s(a,u,l,h,c,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=_&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&$s(a,u,l,h,c,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&$s(a,u,l,h,c,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&$s(a,u,l,h,c,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function op(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Es(n,s)&&Ru(n,e,e.next,s)&&Tr(n,s)&&Tr(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return zi(e)}function ap(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gp(o,a)){let l=Cu(o,a);o=zi(o,o.next),l=zi(l,l.next),wr(o,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Eu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mp(c))}s.sort(lp);for(let r=0;r<s.length;r++)e=hp(s[r],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hp(i,t){let e=up(i,t);if(!e)return t;let n=Cu(e,i);return zi(n,n.next),zi(e,e.next)}function up(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Es(i,e))return e;do{if(Es(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Tr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&fp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function fp(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function dp(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pp(s)}function pp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Au(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $s(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Au(i,t,e,n,s,r,o,a)}function gp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_p(i,t)&&(Tr(i,t)&&Tr(t,i)&&xp(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Es(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Es(i,t){return i.x===t.x&&i.y===t.y}function Ru(i,t,e,n){let s=fo(Me(i,t,e)),r=fo(Me(i,t,n)),o=fo(Me(e,n,i)),a=fo(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||o===0&&uo(e,i,n)||a===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function _p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ru(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function xp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cu(i,t){let e=Lc(i.i,i.x,i.y),n=Lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dh(i,t,e,n){let s=Lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uc=class{static triangulate(t,e,n=2){return ip(t,e,n)}},Ci=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lh(t),Uh(n,t);let o=t.length;e.forEach(Lh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Uh(n,e[l]);let a=Uc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ki=class i extends pe{constructor(t=new mi([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:vp,y,x=!1,w,R,P,I;g&&(y=g.getSpacedPoints(u),x=!0,f=!1,w=g.computeFrenetFrames(u,!1),R=new Q,P=new Q,I=new Q),f||(p=0,d=0,m=0,_=0);let b=a.extractPoints(c),A=b.shape,T=b.holes;if(!Ci.isClockWise(A)){A=A.reverse();for(let _t=0,ct=T.length;_t<ct;_t++){let Y=T[_t];Ci.isClockWise(Y)&&(T[_t]=Y.reverse())}}function O(_t){let Y=10000000000000001e-36,xt=_t[0];for(let At=1;At<=_t.length;At++){let gt=At%_t.length,St=_t[gt],Et=St.x-xt.x,bt=St.y-xt.y,L=Et*Et+bt*bt,C=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(xt.x),Math.abs(xt.y)),nt=Y*C*C;if(L<=nt){_t.splice(gt,1),At--;continue}xt=St}}O(A),T.forEach(O);let X=T.length,$=A;for(let _t=0;_t<X;_t++){let ct=T[_t];A=A.concat(ct)}function N(_t,ct,Y){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(ct,Y)}let Z=A.length;function z(_t,ct,Y){let xt,At,gt,St=_t.x-ct.x,Et=_t.y-ct.y,bt=Y.x-_t.x,L=Y.y-_t.y,C=St*St+Et*Et,nt=St*L-Et*bt;if(Math.abs(nt)>Number.EPSILON){let dt=Math.sqrt(C),It=Math.sqrt(bt*bt+L*L),wt=ct.x-Et/dt,Ft=ct.y+St/dt,Dt=Y.x-L/It,j=Y.y+bt/It,M=((Dt-wt)*L-(j-Ft)*bt)/(St*L-Et*bt);xt=wt+St*M-_t.x,At=Ft+Et*M-_t.y;let S=xt*xt+At*At;if(S<=2)return new Ut(xt,At);gt=Math.sqrt(S/2)}else{let dt=!1;St>Number.EPSILON?bt>Number.EPSILON&&(dt=!0):St<-Number.EPSILON?bt<-Number.EPSILON&&(dt=!0):Math.sign(Et)===Math.sign(L)&&(dt=!0),dt?(xt=-Et,At=St,gt=Math.sqrt(C)):(xt=St,At=Et,gt=Math.sqrt(C/2))}return new Ut(xt/gt,At/gt)}let J=[];for(let _t=0,ct=$.length,Y=ct-1,xt=_t+1;_t<ct;_t++,Y++,xt++)Y===ct&&(Y=0),xt===ct&&(xt=0),J[_t]=z($[_t],$[Y],$[xt]);let k=[],K,et=J.concat();for(let _t=0,ct=X;_t<ct;_t++){let Y=T[_t];K=[];for(let xt=0,At=Y.length,gt=At-1,St=xt+1;xt<At;xt++,gt++,St++)gt===At&&(gt=0),St===At&&(St=0),K[xt]=z(Y[xt],Y[gt],Y[St]);k.push(K),et=et.concat(K)}let mt;if(p===0)mt=Ci.triangulateShape($,T);else{let _t=[],ct=[];for(let Y=0;Y<p;Y++){let xt=Y/p,At=d*Math.cos(xt*Math.PI/2),gt=m*Math.sin(xt*Math.PI/2)+_;for(let St=0,Et=$.length;St<Et;St++){let bt=N($[St],J[St],gt);lt(bt.x,bt.y,-At),xt===0&&_t.push(bt)}for(let St=0,Et=X;St<Et;St++){let bt=T[St];K=k[St];let L=[];for(let C=0,nt=bt.length;C<nt;C++){let dt=N(bt[C],K[C],gt);lt(dt.x,dt.y,-At),xt===0&&L.push(dt)}xt===0&&ct.push(L)}}mt=Ci.triangulateShape(_t,ct)}let ot=mt.length,yt=m+_;for(let _t=0;_t<Z;_t++){let ct=f?N(A[_t],et[_t],yt):A[_t];x?(P.copy(w.normals[0]).multiplyScalar(ct.x),R.copy(w.binormals[0]).multiplyScalar(ct.y),I.copy(y[0]).add(P).add(R),lt(I.x,I.y,I.z)):lt(ct.x,ct.y,0)}for(let _t=1;_t<=u;_t++)for(let ct=0;ct<Z;ct++){let Y=f?N(A[ct],et[ct],yt):A[ct];x?(P.copy(w.normals[_t]).multiplyScalar(Y.x),R.copy(w.binormals[_t]).multiplyScalar(Y.y),I.copy(y[_t]).add(P).add(R),lt(I.x,I.y,I.z)):lt(Y.x,Y.y,h/u*_t)}for(let _t=p-1;_t>=0;_t--){let ct=_t/p,Y=d*Math.cos(ct*Math.PI/2),xt=m*Math.sin(ct*Math.PI/2)+_;for(let At=0,gt=$.length;At<gt;At++){let St=N($[At],J[At],xt);lt(St.x,St.y,h+Y)}for(let At=0,gt=T.length;At<gt;At++){let St=T[At];K=k[At];for(let Et=0,bt=St.length;Et<bt;Et++){let L=N(St[Et],K[Et],xt);x?lt(L.x,L.y+y[u-1].y,y[u-1].x+Y):lt(L.x,L.y,h+Y)}}}E(),V();function E(){let _t=s.length/3;if(f){let ct=0,Y=Z*ct;for(let xt=0;xt<ot;xt++){let At=mt[xt];tt(At[2]+Y,At[1]+Y,At[0]+Y)}ct=u+p*2,Y=Z*ct;for(let xt=0;xt<ot;xt++){let At=mt[xt];tt(At[0]+Y,At[1]+Y,At[2]+Y)}}else{for(let ct=0;ct<ot;ct++){let Y=mt[ct];tt(Y[2],Y[1],Y[0])}for(let ct=0;ct<ot;ct++){let Y=mt[ct];tt(Y[0]+Z*u,Y[1]+Z*u,Y[2]+Z*u)}}n.addGroup(_t,s.length/3-_t,0)}function V(){let _t=s.length/3,ct=0;at($,ct),ct+=$.length;for(let Y=0,xt=T.length;Y<xt;Y++){let At=T[Y];at(At,ct),ct+=At.length}n.addGroup(_t,s.length/3-_t,1)}function at(_t,ct){let Y=_t.length;for(;--Y>=0;){let xt=Y,At=Y-1;At<0&&(At=_t.length-1);for(let gt=0,St=u+p*2;gt<St;gt++){let Et=Z*gt,bt=Z*(gt+1),L=ct+xt+Et,C=ct+At+Et,nt=ct+At+bt,dt=ct+xt+bt;q(L,C,nt,dt)}}}function lt(_t,ct,Y){l.push(_t),l.push(ct),l.push(Y)}function tt(_t,ct,Y){ht(_t),ht(ct),ht(Y);let xt=s.length/3,At=v.generateTopUV(n,s,xt-3,xt-2,xt-1);U(At[0]),U(At[1]),U(At[2])}function q(_t,ct,Y,xt){ht(_t),ht(ct),ht(xt),ht(ct),ht(Y),ht(xt);let At=s.length/3,gt=v.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);U(gt[0]),U(gt[1]),U(gt[3]),U(gt[1]),U(gt[2]),U(gt[3])}function ht(_t){s.push(l[_t*3+0]),s.push(l[_t*3+1]),s.push(l[_t*3+2])}function U(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Co[s.type]().fromJSON(s)),new i(n,t.options)}},vp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Ut(r,o),new Ut(a,l),new Ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ut(o,1-l),new Ut(c,1-h),new Ut(f,1-m),new Ut(_,1-g)]:[new Ut(a,1-l),new Ut(u,1-h),new Ut(d,1-m),new Ut(p,1-g)]}};function Mp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var En=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let v=g*f-o;for(let y=0;y<c;y++){let x=y*h-r;m.push(x,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let y=v+c*g,x=v+c*(g+1),w=v+1+c*(g+1),R=v+1+c*g;d.push(y,x,R),d.push(x,w,R)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ar=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new Q,m=new Ut;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let v=g+p,y=v,x=v+n+1,w=v+n+2,R=v+1;a.push(y,x,R),a.push(x,w,R)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var As=class i extends pe{constructor(t=new Mr(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,l=new Q,c=new Ut,u=new Q,h=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),g()}function p(y){u=t.getPointAt(y/e,u);let x=o.normals[y],w=o.binormals[y];for(let R=0;R<=s;R++){let P=R/s*Math.PI*2,I=Math.sin(P),b=-Math.cos(P);l.x=b*x.x+I*w.x,l.y=b*x.y+I*w.y,l.z=b*x.z+I*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let w=(s+1)*(y-1)+(x-1),R=(s+1)*y+(x-1),P=(s+1)*y+x,I=(s+1)*(y-1)+x;m.push(w,R,I),m.push(R,P,I)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Rr=class extends Un{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var xn=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Po=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function po(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,a=2*e-n;break;case Cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:o=t,l=2*n-e;break;case Cc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*_+.5*m,x=d*p-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+v*o[c+w]+y*o[l+w]+x*o[h+w];return r}},Uo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},No=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Di:e=this.InterpolantFactoryMethodDiscrete;break;case xs:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Di;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=xs;var gi=class extends ln{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Di;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="color";var Oo=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="number";var Bo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cr=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends ln{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Di;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var ko=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Iu=new ko,Vo=class{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pr=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new oe,Nh=new Q,Fh=new Q,Nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hi=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends Nc{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Fc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ho=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rl="\\[\\]\\.:\\/",Sp=new RegExp("["+rl+"]","g"),ol="[^"+rl+"]",wp="[^"+rl.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",ol),Ep=/(WCOD+)?/.source.replace("WCOD",wp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Cp=new RegExp("^"+Tp+Ep+Ap+Rp+"$"),Ip=["material","materials","bones","map"],Oc=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(t){let e=Cp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Oc;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var Rs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lr=class extends wo{constructor(t=10,e=10,n=4473924,s=8947848){n=new Gt(n),s=new Gt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=e;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let _=f===r?n:s;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}let u=new pe;u.setAttribute("position",new Jt(l,3)),u.setAttribute("color",new Jt(c,3));let h=new Fi({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ur=class extends Dn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function al(i,t,e,n){let s=Pp(n);switch(e){case jc:return i*t;case ia:return i*t/s.components*s.byteLength;case sa:return i*t/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case ra:return i*t*2/s.components*s.byteLength;case Jc:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case oa:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ha:return Math.max(i,16)*Math.max(t,8)/4;case aa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pa:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pp(i){switch(i){case An:case Xc:return{byteLength:1,components:1};case Is:case qc:case Ps:return{byteLength:2,components:1};case ea:case na:return{byteLength:2,components:4};case vi:case ta:case Rn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dp(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:kp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Kp,color_fragment:$p,color_pars_fragment:Qp,color_pars_vertex:tm,color_vertex:em,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:cm,colorspace_fragment:lm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:_m,fog_fragment:xm,fog_pars_fragment:ym,gradientmap_pars_fragment:vm,lightmap_pars_fragment:Mm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Dm,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:km,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:jm,normal_fragment_begin:Jm,normal_fragment_maps:Km,normal_pars_fragment:$m,normal_pars_vertex:Qm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:c0,project_vertex:l0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:_0,skinbase_vertex:x0,skinning_pars_vertex:y0,skinning_vertex:v0,skinnormal_vertex:M0,specularmap_fragment:b0,specularmap_pars_fragment:S0,tonemapping_fragment:w0,tonemapping_pars_fragment:T0,transmission_fragment:E0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:I0,worldpos_vertex:P0,background_vert:D0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:z0,distanceRGBA_vert:k0,distanceRGBA_frag:V0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:Z0,meshlambert_frag:j0,meshmatcap_vert:J0,meshmatcap_frag:K0,meshnormal_vert:$0,meshnormal_frag:Q0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:cg,shadow_frag:lg,sprite_vert:hg,sprite_frag:ug},Ot={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:He([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:He([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:He([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:He([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:He([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:He([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:He([Ot.points,Ot.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:He([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:He([Ot.common,Ot.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:He([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:He([Ot.sprite,Ot.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:He([Ot.common,Ot.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:He([Ot.lights,Ot.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};On.physical={uniforms:He([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Na={r:0,b:0,g:0},Zi=new wn,fg=new oe;function dg(i,t,e,n,s,r,o){let a=new Gt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,w=m(y);w===null?g(a,l):w&&w.isColor&&(g(w,1),x=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){let w=m(x);w&&(w.isCubeTexture||w.mapping===Nr)?(u===void 0&&(u=new we(new Nn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Yi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Zi)),u.material.toneMapped=se.getTransfer(w.colorSpace)!==ce,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new we(new En(2,2),new Tn({name:"BackgroundMaterial",uniforms:Yi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(w.colorSpace)!==ce,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,x){y.getRGB(Na,il(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:_,addToRenderList:p,dispose:v}}function pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,T,F,O,X){let $=!1,N=h(O,F,T);r!==N&&(r=N,c(r.object)),$=d(A,O,F,X),$&&m(A,O,F,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(A,T,F,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,T,F){let O=F.wireframe===!0,X=n[A.id];X===void 0&&(X={},n[A.id]=X);let $=X[T.id];$===void 0&&($={},X[T.id]=$);let N=$[O];return N===void 0&&(N=f(l()),$[O]=N),N}function f(A){let T=[],F=[],O=[];for(let X=0;X<e;X++)T[X]=0,F[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:O,object:A,attributes:{},index:null}}function d(A,T,F,O){let X=r.attributes,$=T.attributes,N=0,Z=F.getAttributes();for(let z in Z)if(Z[z].location>=0){let k=X[z],K=$[z];if(K===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),k===void 0||k.attribute!==K||K&&k.data!==K.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function m(A,T,F,O){let X={},$=T.attributes,N=0,Z=F.getAttributes();for(let z in Z)if(Z[z].location>=0){let k=$[z];k===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(k=A.instanceColor));let K={};K.attribute=k,k&&k.data&&(K.data=k.data),X[z]=K,N++}r.attributes=X,r.attributesNum=N,r.index=O}function _(){let A=r.newAttributes;for(let T=0,F=A.length;T<F;T++)A[T]=0}function p(A){g(A,0)}function g(A,T){let F=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;F[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),X[A]!==T&&(i.vertexAttribDivisor(A,T),X[A]=T)}function v(){let A=r.newAttributes,T=r.enabledAttributes;for(let F=0,O=T.length;F<O;F++)T[F]!==A[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function y(A,T,F,O,X,$,N){N===!0?i.vertexAttribIPointer(A,T,F,X,$):i.vertexAttribPointer(A,T,F,O,X,$)}function x(A,T,F,O){_();let X=O.attributes,$=F.getAttributes(),N=T.defaultAttributeValues;for(let Z in $){let z=$[Z];if(z.location>=0){let J=X[Z];if(J===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let k=J.normalized,K=J.itemSize,et=t.get(J);if(et===void 0)continue;let mt=et.buffer,ot=et.type,yt=et.bytesPerElement,E=ot===i.INT||ot===i.UNSIGNED_INT||J.gpuType===ta;if(J.isInterleavedBufferAttribute){let V=J.data,at=V.stride,lt=J.offset;if(V.isInstancedInterleavedBuffer){for(let tt=0;tt<z.locationSize;tt++)g(z.location+tt,V.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let tt=0;tt<z.locationSize;tt++)y(z.location+tt,K/z.locationSize,ot,k,at*yt,(lt+K/z.locationSize*tt)*yt,E)}else{if(J.isInstancedBufferAttribute){for(let V=0;V<z.locationSize;V++)g(z.location+V,J.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let V=0;V<z.locationSize;V++)p(z.location+V);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let V=0;V<z.locationSize;V++)y(z.location+V,K/z.locationSize,ot,k,K*yt,K/z.locationSize*V*yt,E)}}else if(N!==void 0){let k=N[Z];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(z.location,k);break;case 3:i.vertexAttrib3fv(z.location,k);break;case 4:i.vertexAttrib4fv(z.location,k);break;default:i.vertexAttrib1fv(z.location,k)}}}}v()}function w(){I();for(let A in n){let T=n[A];for(let F in T){let O=T[F];for(let X in O)u(O[X].object),delete O[X];delete T[F]}delete n[A]}}function R(A){if(n[A.id]===void 0)return;let T=n[A.id];for(let F in T){let O=T[F];for(let X in O)u(O[X].object),delete O[X];delete T[F]}delete n[A.id]}function P(A){for(let T in n){let F=n[T];if(F[A.id]===void 0)continue;let O=F[A.id];for(let X in O)u(O[X].object),delete O[X];delete F[A.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function mg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==tn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let I=P===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==An&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Rn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:R}}function _g(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,y=v*4,x=g.clippingState||null;l.value=x,x=u(m,f,y,d);for(let w=0;w!==y;++w)x[w]=e[w];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function xg(i){let t=new WeakMap;function e(o,a){return a===Ko?o.mapping=Gi:a===$o&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ko||a===$o)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ns=4,Pu=[.125,.215,.35,.446,.526,.582],Ki=20,cl=new Hi,Du=new Gt,ll=null,hl=0,ul=0,fl=!1,Ji=(1+Math.sqrt(5))/2,Us=1/Ji,Lu=[new Q(-Ji,Us,0),new Q(Ji,Us,0),new Q(-Us,0,Ji),new Q(Us,0,Ji),new Q(0,Ji,-Us),new Q(0,Ji,Us),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],yg=new Q,Ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=yg}=r;ll=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,hl,ul),this._renderer.xr.enabled=fl,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:Ps,format:tn,colorSpace:Li,depthBuffer:!1},s=Uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=Mg(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,cl)}_sceneToCubeUV(t,e,n,s,r){let l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Du),h.toneMapping=Kn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Zn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),p=new we(new Nn,_),g=!1,v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,g=!0):(_.color.copy(Du),g=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;Fa(s,x*w,y>2?w:0,w,w),h.setRenderTarget(s),g&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gi||t.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Fa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,cl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new we(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),_=r/m,p=isFinite(r)?1+Math.floor(u*_):Ki;p>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);let g=[],v=0;for(let P=0;P<Ki;++P){let I=P/_,b=Math.exp(-I*I/2);g.push(b),P===0?v+=b:P<p&&(v+=2*b)}for(let P=0;P<g.length;P++)g[P]=g[P]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let x=this._sizeLods[s],w=3*x*(s>y-Ns?s-y+Ns:0),R=4*(this._cubeSize-x);Fa(e,w,R,3*x,2*x),l.setRenderTarget(e),l.render(h,cl)}};function vg(i){let t=[],e=[],n=[],s=i,r=i-Ns+1+Pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ns?l=Pu[o-i+Ns-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,p=2,g=1,v=new Float32Array(_*m*d),y=new Float32Array(p*m*d),x=new Float32Array(g*m*d);for(let R=0;R<d;R++){let P=R%3*2/3-1,I=R>2?0:-1,b=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];v.set(b,_*m*R),y.set(f,p*m*R);let A=[R,R,R,R,R,R];x.set(A,g*m*R)}let w=new pe;w.setAttribute("position",new le(v,_)),w.setAttribute("uv",new le(y,p)),w.setAttribute("faceIndex",new le(x,g)),t.push(w),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uu(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mg(i,t,e){let n=new Float32Array(Ki),s=new Q(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Nu(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Fu(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function bg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ko||l===$o,u=l===Gi||l===Wi;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ba(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ba(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Sg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wg(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,m=h.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let y=0,x=v.length;y<x;y+=3){let w=v[y+0],R=v[y+1],P=v[y+2];f.push(w,R,R,P,P,w)}}else if(m!==void 0){let v=m.array;_=m.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let w=y+0,R=y+1,P=y+2;f.push(w,R,R,P,P,w)}}else return;let p=new(nl(f)?lr:cr)(f,1);p.version=_;let g=r.get(h);g&&t.remove(g),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Tg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,n,1)}function h(f,d,m,_){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],_[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let g=0;for(let v=0;v<m;v++)g+=d[v]*_[v];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Eg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let R=new Float32Array(x*w*4*h),P=new or(R,x,w,h);P.type=Rn,P.needsUpdate=!0;let I=y*4;for(let A=0;A<h;A++){let T=p[A],F=g[A],O=v[A],X=x*w*4*A;for(let $=0;$<T.count;$++){let N=$*I;d===!0&&(s.fromBufferAttribute(T,$),R[X+N+0]=s.x,R[X+N+1]=s.y,R[X+N+2]=s.z,R[X+N+3]=0),m===!0&&(s.fromBufferAttribute(F,$),R[X+N+4]=s.x,R[X+N+5]=s.y,R[X+N+6]=s.z,R[X+N+7]=0),_===!0&&(s.fromBufferAttribute(O,$),R[X+N+8]=s.x,R[X+N+9]=s.y,R[X+N+10]=s.z,R[X+N+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new Ut(x,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ef=new Ve,Ou=new pr(1,1),nf=new or,sf=new yo,rf=new ur,Bu=[],zu=[],ku=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ka(i,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),Ie(e,n)}}function Ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Ie(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),Ie(e,n)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Qc,r=Ou):r=ef,e.setTexture2D(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sf,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rf,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nf,s)}function Zg(i){switch(i){case 5126:return Cg;case 35664:return Ig;case 35665:return Pg;case 35666:return Dg;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function jg(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Kg(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function $g(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t_(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e_(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n_(i,t){i.uniform1iv(this.addr,t)}function i_(i,t){i.uniform2iv(this.addr,t)}function s_(i,t){i.uniform3iv(this.addr,t)}function r_(i,t){i.uniform4iv(this.addr,t)}function o_(i,t){i.uniform1uiv(this.addr,t)}function a_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function l_(i,t){i.uniform4uiv(this.addr,t)}function h_(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ef,r[o])}function u_(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sf,r[o])}function f_(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rf,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nf,r[o])}function p_(i){switch(i){case 5126:return jg;case 35664:return Jg;case 35665:return Kg;case 35666:return $g;case 35674:return Qg;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}},ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dl=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function m_(i,t,e){let n=i.name,s=n.length;for(dl.lastIndex=0;;){let r=dl.exec(n),o=dl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gu(e,c===void 0?new pl(a,i,t):new ml(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new gl(a),Gu(e,h)),e=h}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);m_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g_=37297,__=0;function x_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xu=new Zt;function y_(i){se._getMatrix(Xu,se.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x_(i.getShaderSource(t),a)}else return r}function v_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M_(i,t){let e;switch(t){case ru:e="Linear";break;case ou:e="Reinhard";break;case au:e="Cineon";break;case cu:e="ACESFilmic";break;case hu:e="AgX";break;case uu:e="Neutral";break;case lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oa=new Q;function b_(){se.getLuminanceCoefficients(Oa);let i=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function w_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function Yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(E_,R_)}var A_=new Map;function R_(i,t){let e=$t[t];if(e===void 0){let n=A_.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(i){return i.replace(C_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function P_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Go?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function D_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function U_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gc:t="ENVMAP_BLENDING_MULTIPLY";break;case iu:t="ENVMAP_BLENDING_MIX";break;case su:t="ENVMAP_BLENDING_ADD";break}return t}function N_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=P_(e),c=D_(e),u=L_(e),h=U_(e),f=N_(e),d=S_(e),m=w_(r),_=s.createProgram(),p,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(p=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Kn?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,v_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=_l(o),o=Yu(o,e),o=Zu(o,e),a=_l(a),a=Yu(a,e),a=Zu(a,e),o=ju(o),a=ju(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+p+o,x=v+g+a,w=Wu(s,s.VERTEX_SHADER,y),R=Wu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,w),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",X=s.getShaderInfoLog(R)||"",$=F.trim(),N=O.trim(),Z=X.trim(),z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,R);else{let k=qu(s,w,"vertex"),K=qu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+$+`
`+k+`
`+K)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(N===""||Z==="")&&(J=!1);J&&(T.diagnostics={runnable:z,programLog:$,vertexShader:{log:N,prefix:p},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(w),s.deleteShader(R),I=new Fs(s,_),b=T_(s,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,g_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}var O_=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yl(t),e.set(t,n)),n}},yl=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(i,t,e,n,s,r,o){let a=new ar,l=new xl,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,A,T,F,O){let X=F.fog,$=O.geometry,N=b.isMeshStandardMaterial?F.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),z=Z&&Z.mapping===Nr?Z.image.height:null,J=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let k=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,K=k!==void 0?k.length:0,et=0;$.morphAttributes.position!==void 0&&(et=1),$.morphAttributes.normal!==void 0&&(et=2),$.morphAttributes.color!==void 0&&(et=3);let mt,ot,yt,E;if(J){let zt=On[J];mt=zt.vertexShader,ot=zt.fragmentShader}else mt=b.vertexShader,ot=b.fragmentShader,l.update(b),yt=l.getVertexShaderID(b),E=l.getFragmentShaderID(b);let V=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),lt=O.isInstancedMesh===!0,tt=O.isBatchedMesh===!0,q=!!b.map,ht=!!b.matcap,U=!!Z,_t=!!b.aoMap,ct=!!b.lightMap,Y=!!b.bumpMap,xt=!!b.normalMap,At=!!b.displacementMap,gt=!!b.emissiveMap,St=!!b.metalnessMap,Et=!!b.roughnessMap,bt=b.anisotropy>0,L=b.clearcoat>0,C=b.dispersion>0,nt=b.iridescence>0,dt=b.sheen>0,It=b.transmission>0,wt=bt&&!!b.anisotropyMap,Ft=L&&!!b.clearcoatMap,Dt=L&&!!b.clearcoatNormalMap,j=L&&!!b.clearcoatRoughnessMap,M=nt&&!!b.iridescenceMap,S=nt&&!!b.iridescenceThicknessMap,D=dt&&!!b.sheenColorMap,W=dt&&!!b.sheenRoughnessMap,B=!!b.specularMap,it=!!b.specularColorMap,ut=!!b.specularIntensityMap,G=It&&!!b.transmissionMap,rt=It&&!!b.thicknessMap,Tt=!!b.gradientMap,st=!!b.alphaMap,ft=b.alphaTest>0,pt=!!b.alphaHash,Pt=!!b.extensions,Lt=Kn;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let Ht={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:mt,fragmentShader:ot,defines:b.defines,customVertexShaderID:yt,customFragmentShaderID:E,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:tt,batchingColor:tt&&O._colorsTexture!==null,instancing:lt,instancingColor:lt&&O.instanceColor!==null,instancingMorph:lt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Li,alphaToCoverage:!!b.alphaToCoverage,map:q,matcap:ht,envMap:U,envMapMode:U&&Z.mapping,envMapCubeUVHeight:z,aoMap:_t,lightMap:ct,bumpMap:Y,normalMap:xt,displacementMap:f&&At,emissiveMap:gt,normalMapObjectSpace:xt&&b.normalMapType===pu,normalMapTangentSpace:xt&&b.normalMapType===$c,metalnessMap:St,roughnessMap:Et,anisotropy:bt,anisotropyMap:wt,clearcoat:L,clearcoatMap:Ft,clearcoatNormalMap:Dt,clearcoatRoughnessMap:j,dispersion:C,iridescence:nt,iridescenceMap:M,iridescenceThicknessMap:S,sheen:dt,sheenColorMap:D,sheenRoughnessMap:W,specularMap:B,specularColorMap:it,specularIntensityMap:ut,transmission:It,transmissionMap:G,thicknessMap:rt,gradientMap:Tt,opaque:b.transparent===!1&&b.blending===Ii&&b.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:pt,combine:b.combine,mapUv:q&&_(b.map.channel),aoMapUv:_t&&_(b.aoMap.channel),lightMapUv:ct&&_(b.lightMap.channel),bumpMapUv:Y&&_(b.bumpMap.channel),normalMapUv:xt&&_(b.normalMap.channel),displacementMapUv:At&&_(b.displacementMap.channel),emissiveMapUv:gt&&_(b.emissiveMap.channel),metalnessMapUv:St&&_(b.metalnessMap.channel),roughnessMapUv:Et&&_(b.roughnessMap.channel),anisotropyMapUv:wt&&_(b.anisotropyMap.channel),clearcoatMapUv:Ft&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:M&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:S&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:D&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:W&&_(b.sheenRoughnessMap.channel),specularMapUv:B&&_(b.specularMap.channel),specularColorMapUv:it&&_(b.specularColorMap.channel),specularIntensityMapUv:ut&&_(b.specularIntensityMap.channel),transmissionMapUv:G&&_(b.transmissionMap.channel),thicknessMapUv:rt&&_(b.thicknessMap.channel),alphaMapUv:st&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(xt||bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(q||st),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:et,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:q&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:gt&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ae,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function g(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)A.push(T),A.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(v(A,b),y(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function v(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function y(b,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let A=m[b.type],T;if(A){let F=On[A];T=Tu.clone(F.uniforms)}else T=b.uniforms;return T}function w(b,A){let T;for(let F=0,O=u.length;F<O;F++){let X=u[F];if(X.cacheKey===A){T=X,++T.usedTimes;break}}return T===void 0&&(T=new F_(i,A,b,r),u.push(T)),T}function R(b){if(--b.usedTimes===0){let A=u.indexOf(b);u[A]=u[u.length-1],u.pop(),b.destroy()}}function P(b){l.remove(b)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:w,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:I}}function z_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $u(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,_,p){let g=i[t];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:p},i[t]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=m,g.renderOrder=h.renderOrder,g.z=_,g.group=p),t++,g}function a(h,f,d,m,_,p){let g=o(h,f,d,m,_,p);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(h,f,d,m,_,p){let g=o(h,f,d,m,_,p);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(h,f){e.length>1&&e.sort(h||k_),n.length>1&&n.sort(f||Ku),s.length>1&&s.sort(f||Ku)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function V_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $u,i.set(n,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new Gt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var W_=0;function X_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q_(i){let t=new H_,e=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let s=new Q,r=new oe,o=new oe;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,v=0,y=0,x=0,w=0,R=0,P=0;c.sort(X_);for(let b=0,A=c.length;b<A;b++){let T=c[b],F=T.color,O=T.intensity,X=T.distance,$=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=F.r*O,h+=F.g*O,f+=F.b*O;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],O);P++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z=T.shadow,z=e.get(T);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=T.shadow.matrix,v++}n.directional[d]=N,d++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(F).multiplyScalar(O),N.distance=X,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[_]=N;let Z=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,Z.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[_]=Z.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=$,x++}_++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(F).multiplyScalar(O),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=N,p++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let Z=T.shadow,z=e.get(T);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,z.shadowCameraNear=Z.camera.near,z.shadowCameraFar=Z.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=T.shadow.matrix,y++}n.point[m]=N,m++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(O),N.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[g]=N,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==g||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==w||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,I.directionalLength=d,I.pointLength=m,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=g,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=w,I.numLightProbes=P,n.version=W_++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0,p=u.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){let y=c[g];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function Qu(i){let t=new q_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qu(i),t.set(s,[a])):r>=o.length?(a=new Qu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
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
}`;function J_(i,t,e){let n=new Ss,s=new Ut,r=new Ut,o=new be,a=new Po({depthPacking:du}),l=new Do,c={},u=e.maxTextureSize,h={[qn]:Ze,[Ze]:qn,[Ae]:Ae},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Z_,fragmentShader:j_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new pe;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let g=this.type;this.render=function(R,P,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let b=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=g!==Fn&&this.type===Fn,X=g===Fn&&this.type!==Fn;for(let $=0,N=R.length;$<N;$++){let Z=R[$],z=Z.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();if(s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y)),z.map===null||O===!0||X===!0){let K=this.type!==Fn?{minFilter:ze,magFilter:ze}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,K),z.map.texture.name=Z.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let k=z.getViewportCount();for(let K=0;K<k;K++){let et=z.getViewport(K);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(o),z.updateMatrices(Z,K),n=z.getFrustum(),x(P,I,z.camera,Z,this.type)}z.isPointLightShadow!==!0&&this.type===Fn&&v(z,I),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(b,A,T)};function v(R,P){let I=t.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,I,f,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,I,d,_,null)}function y(R,P,I,b){let A=null,T=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)A=T;else if(A=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let F=A.uuid,O=P.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let $=X[O];$===void 0&&($=A.clone(),X[O]=$,P.addEventListener("dispose",w)),A=$}if(A.visible=P.visible,A.wireframe=P.wireframe,b===Fn?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:h[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=I}return A}function x(R,P,I,b,A){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===Fn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let O=t.update(R),X=R.material;if(Array.isArray(X)){let $=O.groups;for(let N=0,Z=$.length;N<Z;N++){let z=$[N],J=X[z.materialIndex];if(J&&J.visible){let k=y(R,J,b,A);R.onBeforeShadow(i,R,P,I,O,k,z),i.renderBufferDirect(I,null,O,k,R,z),R.onAfterShadow(i,R,P,I,O,k,z)}}}else if(X.visible){let $=y(R,X,b,A);R.onBeforeShadow(i,R,P,I,O,$,null),i.renderBufferDirect(I,null,O,$,R,null),R.onAfterShadow(i,R,P,I,O,$,null)}}let F=R.children;for(let O=0,X=F.length;O<X;O++)x(F[O],P,I,b,A)}function w(R){R.target.removeEventListener("dispose",w);for(let I in c){let b=c[I],A=R.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}var K_={[Wo]:Xo,[qo]:jo,[Yo]:Jo,[Pi]:Zo,[Xo]:Wo,[jo]:qo,[Jo]:Yo,[Zo]:Pi};function $_(i,t){function e(){let G=!1,rt=new be,Tt=null,st=new be(0,0,0,0);return{setMask:function(ft){Tt!==ft&&!G&&(i.colorMask(ft,ft,ft,ft),Tt=ft)},setLocked:function(ft){G=ft},setClear:function(ft,pt,Pt,Lt,Ht){Ht===!0&&(ft*=Lt,pt*=Lt,Pt*=Lt),rt.set(ft,pt,Pt,Lt),st.equals(rt)===!1&&(i.clearColor(ft,pt,Pt,Lt),st.copy(rt))},reset:function(){G=!1,Tt=null,st.set(-1,0,0,0)}}}function n(){let G=!1,rt=!1,Tt=null,st=null,ft=null;return{setReversed:function(pt){if(rt!==pt){let Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),rt=pt;let Lt=ft;ft=null,this.setClear(Lt)}},getReversed:function(){return rt},setTest:function(pt){pt?V(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(pt){Tt!==pt&&!G&&(i.depthMask(pt),Tt=pt)},setFunc:function(pt){if(rt&&(pt=K_[pt]),st!==pt){switch(pt){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=pt}},setLocked:function(pt){G=pt},setClear:function(pt){ft!==pt&&(rt&&(pt=1-pt),i.clearDepth(pt),ft=pt)},reset:function(){G=!1,Tt=null,st=null,ft=null,rt=!1}}}function s(){let G=!1,rt=null,Tt=null,st=null,ft=null,pt=null,Pt=null,Lt=null,Ht=null;return{setTest:function(zt){G||(zt?V(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(zt){rt!==zt&&!G&&(i.stencilMask(zt),rt=zt)},setFunc:function(zt,ne,fe){(Tt!==zt||st!==ne||ft!==fe)&&(i.stencilFunc(zt,ne,fe),Tt=zt,st=ne,ft=fe)},setOp:function(zt,ne,fe){(pt!==zt||Pt!==ne||Lt!==fe)&&(i.stencilOp(zt,ne,fe),pt=zt,Pt=ne,Lt=fe)},setLocked:function(zt){G=zt},setClear:function(zt){Ht!==zt&&(i.clearStencil(zt),Ht=zt)},reset:function(){G=!1,rt=null,Tt=null,st=null,ft=null,pt=null,Pt=null,Lt=null,Ht=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,_=!1,p=null,g=null,v=null,y=null,x=null,w=null,R=null,P=new Gt(0,0,0),I=0,b=!1,A=null,T=null,F=null,O=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=Z>=2);let J=null,k={},K=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),mt=new be().fromArray(K),ot=new be().fromArray(et);function yt(G,rt,Tt,st){let ft=new Uint8Array(4),pt=i.createTexture();i.bindTexture(G,pt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<Tt;Pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(rt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return pt}let E={};E[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),E[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),E[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Pi),Y(!1),xt(Bc),V(i.CULL_FACE),_t(Jn);function V(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function at(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function lt(G,rt){return h[G]!==rt?(i.bindFramebuffer(G,rt),h[G]=rt,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=rt),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function tt(G,rt){let Tt=d,st=!1;if(G){Tt=f.get(rt),Tt===void 0&&(Tt=[],f.set(rt,Tt));let ft=G.textures;if(Tt.length!==ft.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Pt=ft.length;pt<Pt;pt++)Tt[pt]=i.COLOR_ATTACHMENT0+pt;Tt.length=ft.length,st=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,st=!0);st&&i.drawBuffers(Tt)}function q(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let ht={[fi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};ht[Hh]=i.MIN,ht[Gh]=i.MAX;let U={[Wh]:i.ZERO,[Xh]:i.ONE,[qh]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Jh]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[Yh]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[Kh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Qh]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[nu]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(G,rt,Tt,st,ft,pt,Pt,Lt,Ht,zt){if(G===Jn){_===!0&&(at(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),G!==zh){if(G!==p||zt!==b){if((g!==fi||x!==fi)&&(i.blendEquation(i.FUNC_ADD),g=fi,x=fi),zt)switch(G){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,w=null,R=null,P.set(0,0,0),I=0,p=G,b=zt}return}ft=ft||rt,pt=pt||Tt,Pt=Pt||st,(rt!==g||ft!==x)&&(i.blendEquationSeparate(ht[rt],ht[ft]),g=rt,x=ft),(Tt!==v||st!==y||pt!==w||Pt!==R)&&(i.blendFuncSeparate(U[Tt],U[st],U[pt],U[Pt]),v=Tt,y=st,w=pt,R=Pt),(Lt.equals(P)===!1||Ht!==I)&&(i.blendColor(Lt.r,Lt.g,Lt.b,Ht),P.copy(Lt),I=Ht),p=G,b=!1}function ct(G,rt){G.side===Ae?at(i.CULL_FACE):V(i.CULL_FACE);let Tt=G.side===Ze;rt&&(Tt=!Tt),Y(Tt),G.blending===Ii&&G.transparent===!1?_t(Jn):_t(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let st=G.stencilWrite;a.setTest(st),st&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function xt(G){G!==Oh?(V(i.CULL_FACE),G!==T&&(G===Bc?i.cullFace(i.BACK):G===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),T=G}function At(G){G!==F&&(N&&i.lineWidth(G),F=G)}function gt(G,rt,Tt){G?(V(i.POLYGON_OFFSET_FILL),(O!==rt||X!==Tt)&&(i.polygonOffset(rt,Tt),O=rt,X=Tt)):at(i.POLYGON_OFFSET_FILL)}function St(G){G?V(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function Et(G){G===void 0&&(G=i.TEXTURE0+$-1),J!==G&&(i.activeTexture(G),J=G)}function bt(G,rt,Tt){Tt===void 0&&(J===null?Tt=i.TEXTURE0+$-1:Tt=J);let st=k[Tt];st===void 0&&(st={type:void 0,texture:void 0},k[Tt]=st),(st.type!==G||st.texture!==rt)&&(J!==Tt&&(i.activeTexture(Tt),J=Tt),i.bindTexture(G,rt||E[G]),st.type=G,st.texture=rt)}function L(){let G=k[J];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function M(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function S(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function D(G){mt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),mt.copy(G))}function W(G){ot.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ot.copy(G))}function B(G,rt){let Tt=c.get(rt);Tt===void 0&&(Tt=new WeakMap,c.set(rt,Tt));let st=Tt.get(G);st===void 0&&(st=i.getUniformBlockIndex(rt,G.name),Tt.set(G,st))}function it(G,rt){let st=c.get(rt).get(G);l.get(rt)!==st&&(i.uniformBlockBinding(rt,st,G.__bindingPointIndex),l.set(rt,st))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,k={},h={},f=new WeakMap,d=[],m=null,_=!1,p=null,g=null,v=null,y=null,x=null,w=null,R=null,P=new Gt(0,0,0),I=0,b=!1,A=null,T=null,F=null,O=null,X=null,mt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:at,bindFramebuffer:lt,drawBuffers:tt,useProgram:q,setBlending:_t,setMaterial:ct,setFlipSided:Y,setCullFace:xt,setLineWidth:At,setPolygonOffset:gt,setScissorTest:St,activeTexture:Et,bindTexture:bt,unbindTexture:L,compressedTexImage2D:C,compressedTexImage3D:nt,texImage2D:M,texImage3D:S,updateUBOMapping:B,uniformBlockBinding:it,texStorage2D:Dt,texStorage3D:j,texSubImage2D:dt,texSubImage3D:It,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ft,scissor:D,viewport:W,reset:ut}}function Q_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return d?new OffscreenCanvas(L,C):rr("canvas")}function _(L,C,nt){let dt=1,It=bt(L);if((It.width>nt||It.height>nt)&&(dt=nt/Math.max(It.width,It.height)),dt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let wt=Math.floor(dt*It.width),Ft=Math.floor(dt*It.height);h===void 0&&(h=m(wt,Ft));let Dt=C?m(wt,Ft):h;return Dt.width=wt,Dt.height=Ft,Dt.getContext("2d").drawImage(L,0,0,wt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+It.width+"x"+It.height+") to ("+wt+"x"+Ft+")."),Dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+It.width+"x"+It.height+")."),L;return L}function p(L){return L.generateMipmaps}function g(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,C,nt,dt,It=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt=C;if(C===i.RED&&(nt===i.FLOAT&&(wt=i.R32F),nt===i.HALF_FLOAT&&(wt=i.R16F),nt===i.UNSIGNED_BYTE&&(wt=i.R8)),C===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(wt=i.R8UI),nt===i.UNSIGNED_SHORT&&(wt=i.R16UI),nt===i.UNSIGNED_INT&&(wt=i.R32UI),nt===i.BYTE&&(wt=i.R8I),nt===i.SHORT&&(wt=i.R16I),nt===i.INT&&(wt=i.R32I)),C===i.RG&&(nt===i.FLOAT&&(wt=i.RG32F),nt===i.HALF_FLOAT&&(wt=i.RG16F),nt===i.UNSIGNED_BYTE&&(wt=i.RG8)),C===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(wt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(wt=i.RG16UI),nt===i.UNSIGNED_INT&&(wt=i.RG32UI),nt===i.BYTE&&(wt=i.RG8I),nt===i.SHORT&&(wt=i.RG16I),nt===i.INT&&(wt=i.RG32I)),C===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(wt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(wt=i.RGB16UI),nt===i.UNSIGNED_INT&&(wt=i.RGB32UI),nt===i.BYTE&&(wt=i.RGB8I),nt===i.SHORT&&(wt=i.RGB16I),nt===i.INT&&(wt=i.RGB32I)),C===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(wt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(wt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(wt=i.RGBA32UI),nt===i.BYTE&&(wt=i.RGBA8I),nt===i.SHORT&&(wt=i.RGBA16I),nt===i.INT&&(wt=i.RGBA32I)),C===i.RGB&&(nt===i.UNSIGNED_INT_5_9_9_9_REV&&(wt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(wt=i.R11F_G11F_B10F)),C===i.RGBA){let Ft=It?ir:se.getTransfer(dt);nt===i.FLOAT&&(wt=i.RGBA32F),nt===i.HALF_FLOAT&&(wt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(wt=Ft===ce?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(wt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(wt=i.RGB5_A1)}return(wt===i.R16F||wt===i.R32F||wt===i.RG16F||wt===i.RG32F||wt===i.RGBA16F||wt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function x(L,C){let nt;return L?C===null||C===vi||C===Ds?nt=i.DEPTH24_STENCIL8:C===Rn?nt=i.DEPTH32F_STENCIL8:C===Is&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===vi||C===Ds?nt=i.DEPTH_COMPONENT24:C===Rn?nt=i.DEPTH_COMPONENT32F:C===Is&&(nt=i.DEPTH_COMPONENT16),nt}function w(L,C){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==ze&&L.minFilter!==ke?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function R(L){let C=L.target;C.removeEventListener("dispose",R),I(C),C.isVideoTexture&&u.delete(C)}function P(L){let C=L.target;C.removeEventListener("dispose",P),A(C)}function I(L){let C=n.get(L);if(C.__webglInit===void 0)return;let nt=L.source,dt=f.get(nt);if(dt){let It=dt[C.__cacheKey];It.usedTimes--,It.usedTimes===0&&b(L),Object.keys(dt).length===0&&f.delete(nt)}n.remove(L)}function b(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let nt=L.source,dt=f.get(nt);delete dt[C.__cacheKey],o.memory.textures--}function A(L){let C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(C.__webglFramebuffer[dt]))for(let It=0;It<C.__webglFramebuffer[dt].length;It++)i.deleteFramebuffer(C.__webglFramebuffer[dt][It]);else i.deleteFramebuffer(C.__webglFramebuffer[dt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[dt])}else{if(Array.isArray(C.__webglFramebuffer))for(let dt=0;dt<C.__webglFramebuffer.length;dt++)i.deleteFramebuffer(C.__webglFramebuffer[dt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let dt=0;dt<C.__webglColorRenderbuffer.length;dt++)C.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[dt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let nt=L.textures;for(let dt=0,It=nt.length;dt<It;dt++){let wt=n.get(nt[dt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(nt[dt])}n.remove(L)}let T=0;function F(){T=0}function O(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function X(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function $(L,C){let nt=n.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){let dt=L.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(nt,L,C);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+C)}function N(L,C){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){E(nt,L,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+C)}function Z(L,C){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){E(nt,L,C);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+C)}function z(L,C){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){V(nt,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+C)}let J={[Pn]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},k={[ze]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Xi]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Cs]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},K={[mu]:i.NEVER,[Mu]:i.ALWAYS,[gu]:i.LESS,[Qc]:i.LEQUAL,[_u]:i.EQUAL,[vu]:i.GEQUAL,[xu]:i.GREATER,[yu]:i.NOTEQUAL};function et(L,C){if(C.type===Rn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ke||C.magFilter===Cs||C.magFilter===Xi||C.magFilter===hn||C.minFilter===ke||C.minFilter===Cs||C.minFilter===Xi||C.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,J[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,J[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,J[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,k[C.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,k[C.minFilter]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ze||C.minFilter!==Xi&&C.minFilter!==hn||C.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function mt(L,C){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",R));let dt=C.source,It=f.get(dt);It===void 0&&(It={},f.set(dt,It));let wt=X(C);if(wt!==L.__cacheKey){It[wt]===void 0&&(It[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),It[wt].usedTimes++;let Ft=It[L.__cacheKey];Ft!==void 0&&(It[L.__cacheKey].usedTimes--,Ft.usedTimes===0&&b(C)),L.__cacheKey=wt,L.__webglTexture=It[wt].texture}return nt}function ot(L,C,nt){return Math.floor(Math.floor(L/nt)/C)}function yt(L,C,nt,dt){let wt=L.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,nt,dt,C.data);else{wt.sort((S,D)=>S.start-D.start);let Ft=0;for(let S=1;S<wt.length;S++){let D=wt[Ft],W=wt[S],B=D.start+D.count,it=ot(W.start,C.width,4),ut=ot(D.start,C.width,4);W.start<=B+1&&it===ut&&ot(W.start+W.count-1,C.width,4)===it?D.count=Math.max(D.count,W.start+W.count-D.start):(++Ft,wt[Ft]=W)}wt.length=Ft+1;let Dt=i.getParameter(i.UNPACK_ROW_LENGTH),j=i.getParameter(i.UNPACK_SKIP_PIXELS),M=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let S=0,D=wt.length;S<D;S++){let W=wt[S],B=Math.floor(W.start/4),it=Math.ceil(W.count/4),ut=B%C.width,G=Math.floor(B/C.width),rt=it,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,ut,G,rt,Tt,nt,dt,C.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,M)}}function E(L,C,nt){let dt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(dt=i.TEXTURE_3D);let It=mt(L,C),wt=C.source;e.bindTexture(dt,L.__webglTexture,i.TEXTURE0+nt);let Ft=n.get(wt);if(wt.version!==Ft.__version||It===!0){e.activeTexture(i.TEXTURE0+nt);let Dt=se.getPrimaries(se.workingColorSpace),j=C.colorSpace===Cn?null:se.getPrimaries(C.colorSpace),M=C.colorSpace===Cn||Dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let S=_(C.image,!1,s.maxTextureSize);S=Et(C,S);let D=r.convert(C.format,C.colorSpace),W=r.convert(C.type),B=y(C.internalFormat,D,W,C.colorSpace,C.isVideoTexture);et(dt,C);let it,ut=C.mipmaps,G=C.isVideoTexture!==!0,rt=Ft.__version===void 0||It===!0,Tt=wt.dataReady,st=w(C,S);if(C.isDepthTexture)B=x(C.format===Ls,C.type),rt&&(G?e.texStorage2D(i.TEXTURE_2D,1,B,S.width,S.height):e.texImage2D(i.TEXTURE_2D,0,B,S.width,S.height,0,D,W,null));else if(C.isDataTexture)if(ut.length>0){G&&rt&&e.texStorage2D(i.TEXTURE_2D,st,B,ut[0].width,ut[0].height);for(let ft=0,pt=ut.length;ft<pt;ft++)it=ut[ft],G?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,D,W,it.data):e.texImage2D(i.TEXTURE_2D,ft,B,it.width,it.height,0,D,W,it.data);C.generateMipmaps=!1}else G?(rt&&e.texStorage2D(i.TEXTURE_2D,st,B,S.width,S.height),Tt&&yt(C,S,D,W)):e.texImage2D(i.TEXTURE_2D,0,B,S.width,S.height,0,D,W,S.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){G&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,B,ut[0].width,ut[0].height,S.depth);for(let ft=0,pt=ut.length;ft<pt;ft++)if(it=ut[ft],C.format!==tn)if(D!==null)if(G){if(Tt)if(C.layerUpdates.size>0){let Pt=al(it.width,it.height,C.format,C.type);for(let Lt of C.layerUpdates){let Ht=it.data.subarray(Lt*Pt/it.data.BYTES_PER_ELEMENT,(Lt+1)*Pt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Lt,it.width,it.height,1,D,Ht)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,S.depth,D,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,B,it.width,it.height,S.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,S.depth,D,W,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,B,it.width,it.height,S.depth,0,D,W,it.data)}else{G&&rt&&e.texStorage2D(i.TEXTURE_2D,st,B,ut[0].width,ut[0].height);for(let ft=0,pt=ut.length;ft<pt;ft++)it=ut[ft],C.format!==tn?D!==null?G?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,D,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,B,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,D,W,it.data):e.texImage2D(i.TEXTURE_2D,ft,B,it.width,it.height,0,D,W,it.data)}else if(C.isDataArrayTexture)if(G){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,B,S.width,S.height,S.depth),Tt)if(C.layerUpdates.size>0){let ft=al(S.width,S.height,C.format,C.type);for(let pt of C.layerUpdates){let Pt=S.data.subarray(pt*ft/S.data.BYTES_PER_ELEMENT,(pt+1)*ft/S.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,S.width,S.height,1,D,W,Pt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,D,W,S.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,S.width,S.height,S.depth,0,D,W,S.data);else if(C.isData3DTexture)G?(rt&&e.texStorage3D(i.TEXTURE_3D,st,B,S.width,S.height,S.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,D,W,S.data)):e.texImage3D(i.TEXTURE_3D,0,B,S.width,S.height,S.depth,0,D,W,S.data);else if(C.isFramebufferTexture){if(rt)if(G)e.texStorage2D(i.TEXTURE_2D,st,B,S.width,S.height);else{let ft=S.width,pt=S.height;for(let Pt=0;Pt<st;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,B,ft,pt,0,D,W,null),ft>>=1,pt>>=1}}else if(ut.length>0){if(G&&rt){let ft=bt(ut[0]);e.texStorage2D(i.TEXTURE_2D,st,B,ft.width,ft.height)}for(let ft=0,pt=ut.length;ft<pt;ft++)it=ut[ft],G?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,D,W,it):e.texImage2D(i.TEXTURE_2D,ft,B,D,W,it);C.generateMipmaps=!1}else if(G){if(rt){let ft=bt(S);e.texStorage2D(i.TEXTURE_2D,st,B,ft.width,ft.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,D,W,S)}else e.texImage2D(i.TEXTURE_2D,0,B,D,W,S);p(C)&&g(dt),Ft.__version=wt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function V(L,C,nt){if(C.image.length!==6)return;let dt=mt(L,C),It=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let wt=n.get(It);if(It.version!==wt.__version||dt===!0){e.activeTexture(i.TEXTURE0+nt);let Ft=se.getPrimaries(se.workingColorSpace),Dt=C.colorSpace===Cn?null:se.getPrimaries(C.colorSpace),j=C.colorSpace===Cn||Ft===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let M=C.isCompressedTexture||C.image[0].isCompressedTexture,S=C.image[0]&&C.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!M&&!S?D[pt]=_(C.image[pt],!0,s.maxCubemapSize):D[pt]=S?C.image[pt].image:C.image[pt],D[pt]=Et(C,D[pt]);let W=D[0],B=r.convert(C.format,C.colorSpace),it=r.convert(C.type),ut=y(C.internalFormat,B,it,C.colorSpace),G=C.isVideoTexture!==!0,rt=wt.__version===void 0||dt===!0,Tt=It.dataReady,st=w(C,W);et(i.TEXTURE_CUBE_MAP,C);let ft;if(M){G&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,ut,W.width,W.height);for(let pt=0;pt<6;pt++){ft=D[pt].mipmaps;for(let Pt=0;Pt<ft.length;Pt++){let Lt=ft[Pt];C.format!==tn?B!==null?G?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt,0,0,Lt.width,Lt.height,B,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt,ut,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt,0,0,Lt.width,Lt.height,B,it,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt,ut,Lt.width,Lt.height,0,B,it,Lt.data)}}}else{if(ft=C.mipmaps,G&&rt){ft.length>0&&st++;let pt=bt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,ut,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(S){G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,B,it,D[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,D[pt].width,D[pt].height,0,B,it,D[pt].data);for(let Pt=0;Pt<ft.length;Pt++){let Ht=ft[Pt].image[pt].image;G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt+1,0,0,Ht.width,Ht.height,B,it,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt+1,ut,Ht.width,Ht.height,0,B,it,Ht.data)}}else{G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,B,it,D[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,B,it,D[pt]);for(let Pt=0;Pt<ft.length;Pt++){let Lt=ft[Pt];G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt+1,0,0,B,it,Lt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt+1,ut,B,it,Lt.image[pt])}}}p(C)&&g(i.TEXTURE_CUBE_MAP),wt.__version=It.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function at(L,C,nt,dt,It,wt){let Ft=r.convert(nt.format,nt.colorSpace),Dt=r.convert(nt.type),j=y(nt.internalFormat,Ft,Dt,nt.colorSpace),M=n.get(C),S=n.get(nt);if(S.__renderTarget=C,!M.__hasExternalTextures){let D=Math.max(1,C.width>>wt),W=Math.max(1,C.height>>wt);It===i.TEXTURE_3D||It===i.TEXTURE_2D_ARRAY?e.texImage3D(It,wt,j,D,W,C.depth,0,Ft,Dt,null):e.texImage2D(It,wt,j,D,W,0,Ft,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),gt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,It,S.__webglTexture,0,At(C)):(It===i.TEXTURE_2D||It>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&It<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,It,S.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(L,C,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let dt=C.depthTexture,It=dt&&dt.isDepthTexture?dt.type:null,wt=x(C.stencilBuffer,It),Ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=At(C);gt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,wt,C.width,C.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,wt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,wt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,L)}else{let dt=C.textures;for(let It=0;It<dt.length;It++){let wt=dt[It],Ft=r.convert(wt.format,wt.colorSpace),Dt=r.convert(wt.type),j=y(wt.internalFormat,Ft,Dt,wt.colorSpace),M=At(C);nt&&gt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,M,j,C.width,C.height):gt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,M,j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=n.get(C.depthTexture);dt.__renderTarget=C,(!dt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),$(C.depthTexture,0);let It=dt.__webglTexture,wt=At(C);if(C.depthTexture.format===_s)gt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,It,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,It,0);else if(C.depthTexture.format===Ls)gt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,It,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,It,0);else throw new Error("Unknown depthTexture format")}function q(L){let C=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let dt=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),dt){let It=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,dt.removeEventListener("dispose",It)};dt.addEventListener("dispose",It),C.__depthDisposeCallback=It}C.__boundDepthTexture=dt}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");let dt=L.texture.mipmaps;dt&&dt.length>0?tt(C.__webglFramebuffer[0],L):tt(C.__webglFramebuffer,L)}else if(nt){C.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[dt]),C.__webglDepthbuffer[dt]===void 0)C.__webglDepthbuffer[dt]=i.createRenderbuffer(),lt(C.__webglDepthbuffer[dt],L,!1);else{let It=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=C.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,wt)}}else{let dt=L.texture.mipmaps;if(dt&&dt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),lt(C.__webglDepthbuffer,L,!1);else{let It=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,wt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(L,C,nt){let dt=n.get(L);C!==void 0&&at(dt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&q(L)}function U(L){let C=L.texture,nt=n.get(L),dt=n.get(C);L.addEventListener("dispose",P);let It=L.textures,wt=L.isWebGLCubeRenderTarget===!0,Ft=It.length>1;if(Ft||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=C.version,o.memory.textures++),wt){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(C.mipmaps&&C.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let j=0;j<C.mipmaps.length;j++)nt.__webglFramebuffer[Dt][j]=i.createFramebuffer()}else nt.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<C.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let Dt=0,j=It.length;Dt<j;Dt++){let M=n.get(It[Dt]);M.__webglTexture===void 0&&(M.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&gt(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<It.length;Dt++){let j=It[Dt];nt.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);let M=r.convert(j.format,j.colorSpace),S=r.convert(j.type),D=y(j.internalFormat,M,S,j.colorSpace,L.isXRRenderTarget===!0),W=At(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,D,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),et(i.TEXTURE_CUBE_MAP,C);for(let Dt=0;Dt<6;Dt++)if(C.mipmaps&&C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)at(nt.__webglFramebuffer[Dt][j],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,j);else at(nt.__webglFramebuffer[Dt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(C)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let Dt=0,j=It.length;Dt<j;Dt++){let M=It[Dt],S=n.get(M),D=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,S.__webglTexture),et(D,M),at(nt.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0+Dt,D,0),p(M)&&g(D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,dt.__webglTexture),et(Dt,C),C.mipmaps&&C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)at(nt.__webglFramebuffer[j],L,C,i.COLOR_ATTACHMENT0,Dt,j);else at(nt.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,Dt,0);p(C)&&g(Dt),e.unbindTexture()}L.depthBuffer&&q(L)}function _t(L){let C=L.textures;for(let nt=0,dt=C.length;nt<dt;nt++){let It=C[nt];if(p(It)){let wt=v(L),Ft=n.get(It).__webglTexture;e.bindTexture(wt,Ft),g(wt),e.unbindTexture()}}}let ct=[],Y=[];function xt(L){if(L.samples>0){if(gt(L)===!1){let C=L.textures,nt=L.width,dt=L.height,It=i.COLOR_BUFFER_BIT,wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(L),Dt=C.length>1;if(Dt)for(let M=0;M<C.length;M++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let j=L.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let M=0;M<C.length;M++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(It|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(It|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[M]);let S=n.get(C[M]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0)}i.blitFramebuffer(0,0,nt,dt,0,0,nt,dt,It,i.NEAREST),l===!0&&(ct.length=0,Y.length=0,ct.push(i.COLOR_ATTACHMENT0+M),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ct.push(wt),Y.push(wt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let M=0;M<C.length;M++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[M]);let S=n.get(C[M]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.TEXTURE_2D,S,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function At(L){return Math.min(s.maxSamples,L.samples)}function gt(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function St(L){let C=o.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Et(L,C){let nt=L.colorSpace,dt=L.format,It=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Li&&nt!==Cn&&(se.getTransfer(nt)===ce?(dt!==tn||It!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),C}function bt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=ht,this.setupRenderTarget=U,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=at,this.useMultisampledRTT=gt}function tx(i,t){function e(n,s=Cn){let r,o=se.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===ta)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===tn)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===ia)return i.RED;if(n===sa)return i.RED_INTEGER;if(n===Kc)return i.RG;if(n===ra)return i.RG_INTEGER;if(n===oa)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===ya||n===va||n===Ma||n===ba||n===Sa||n===wa||n===Ta||n===Ea||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===Da||n===La||n===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:ex,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new vl,g={},v=e.getContextAttributes(),y=null,x=null,w=[],R=[],P=new Ut,I=null,b=new $e;b.viewport=new be;let A=new $e;A.viewport=new be;let T=[b,A],F=new Ho,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let V=w[E];return V===void 0&&(V=new bs,w[E]=V),V.getTargetRaySpace()},this.getControllerGrip=function(E){let V=w[E];return V===void 0&&(V=new bs,w[E]=V),V.getGripSpace()},this.getHand=function(E){let V=w[E];return V===void 0&&(V=new bs,w[E]=V),V.getHandSpace()};function $(E){let V=R.indexOf(E.inputSource);if(V===-1)return;let at=w[V];at!==void 0&&(at.update(E.inputSource,E.frame,c||o),at.dispatchEvent({type:E.type,data:E.inputSource}))}function N(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Z);for(let E=0;E<w.length;E++){let V=R[E];V!==null&&(R[E]=null,w[E].disconnect(V))}O=null,X=null,p.reset();for(let E in g)delete g[E];t.setRenderTarget(y),d=null,f=null,h=null,s=null,x=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,lt=null,tt=null;v.depth&&(tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?Ls:_s,lt=v.stencil?Ds:vi);let q={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(q),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ln(f.textureWidth,f.textureHeight,{format:tn,type:An,depthTexture:new pr(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ln(d.framebufferWidth,d.framebufferHeight,{format:tn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(E){for(let V=0;V<E.removed.length;V++){let at=E.removed[V],lt=R.indexOf(at);lt>=0&&(R[lt]=null,w[lt].disconnect(at))}for(let V=0;V<E.added.length;V++){let at=E.added[V],lt=R.indexOf(at);if(lt===-1){for(let q=0;q<w.length;q++)if(q>=R.length){R.push(at),lt=q;break}else if(R[q]===null){R[q]=at,lt=q;break}if(lt===-1)break}let tt=w[lt];tt&&tt.connect(at)}}let z=new Q,J=new Q;function k(E,V,at){z.setFromMatrixPosition(V.matrixWorld),J.setFromMatrixPosition(at.matrixWorld);let lt=z.distanceTo(J),tt=V.projectionMatrix.elements,q=at.projectionMatrix.elements,ht=tt[14]/(tt[10]-1),U=tt[14]/(tt[10]+1),_t=(tt[9]+1)/tt[5],ct=(tt[9]-1)/tt[5],Y=(tt[8]-1)/tt[0],xt=(q[8]+1)/q[0],At=ht*Y,gt=ht*xt,St=lt/(-Y+xt),Et=St*-Y;if(V.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Et),E.translateZ(St),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),tt[10]===-1)E.projectionMatrix.copy(V.projectionMatrix),E.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let bt=ht+St,L=U+St,C=At-Et,nt=gt+(lt-Et),dt=_t*U/L*bt,It=ct*U/L*bt;E.projectionMatrix.makePerspective(C,nt,dt,It,bt,L),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function K(E,V){V===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(V.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let V=E.near,at=E.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(at=p.depthFar)),F.near=A.near=b.near=V,F.far=A.far=b.far=at,(O!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,X=F.far),F.layers.mask=E.layers.mask|6,b.layers.mask=F.layers.mask&3,A.layers.mask=F.layers.mask&5;let lt=E.parent,tt=F.cameras;K(F,lt);for(let q=0;q<tt.length;q++)K(tt[q],lt);tt.length===2?k(F,b,A):F.projectionMatrix.copy(b.projectionMatrix),et(E,F,lt)};function et(E,V,at){at===null?E.matrix.copy(V.matrixWorld):(E.matrix.copy(at.matrixWorld),E.matrix.invert(),E.matrix.multiply(V.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(V.projectionMatrix),E.projectionMatrixInverse.copy(V.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=ys*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(E){l=E,f!==null&&(f.fixedFoveation=E),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=E)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(E){return g[E]};let mt=null;function ot(E,V){if(u=V.getViewerPose(c||o),m=V,u!==null){let at=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let lt=!1;at.length!==F.cameras.length&&(F.cameras.length=0,lt=!0);for(let U=0;U<at.length;U++){let _t=at[U],ct=null;if(d!==null)ct=d.getViewport(_t);else{let xt=h.getViewSubImage(f,_t);ct=xt.viewport,U===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Y=T[U];Y===void 0&&(Y=new $e,Y.layers.enable(U),Y.viewport=new be,T[U]=Y),Y.matrix.fromArray(_t.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(_t.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ct.x,ct.y,ct.width,ct.height),U===0&&(F.matrix.copy(Y.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),lt===!0&&F.cameras.push(Y)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let U=h.getDepthInformation(at[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(tt&&tt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let U=0;U<at.length;U++){let _t=at[U].camera;if(_t){let ct=g[_t];ct||(ct=new mr,g[_t]=ct);let Y=h.getCameraImage(_t);ct.sourceTexture=Y}}}}for(let at=0;at<w.length;at++){let lt=R[at],tt=w[at];lt!==null&&tt!==void 0&&tt.update(lt,V,c||o)}mt&&mt(E,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}let yt=new tf;yt.setAnimationLoop(ot),this.setAnimationLoop=function(E){mt=E},this.dispose=function(){}}},ji=new wn,ix=new oe;function sx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,il(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ze&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ze&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),p.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(ji)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(m(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",p));let w=y.program;n.updateUBOMapping(v,w);let R=t.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function u(v){let y=h();v.__bindingPointIndex=y;let x=i.createBuffer(),w=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,P=x.length;R<P;R++){let I=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,A=I.length;b<A;b++){let T=I[b];if(d(T,R,b,w)===!0){let F=T.__offset,O=Array.isArray(T.value)?T.value:[T.value],X=0;for(let $=0;$<O.length;$++){let N=O[$],Z=_(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+X,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,x,w){let R=v.value,P=y+"_"+x;if(w[P]===void 0)return typeof R=="number"||typeof R=="boolean"?w[P]=R:w[P]=R.clone(),!0;{let I=w[P];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return w[P]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function m(v){let y=v.uniforms,x=0,w=16;for(let P=0,I=y.length;P<I;P++){let b=Array.isArray(y[P])?y[P]:[y[P]];for(let A=0,T=b.length;A<T;A++){let F=b[A],O=Array.isArray(F.value)?F.value:[F.value];for(let X=0,$=O.length;X<$;X++){let N=O[X],Z=_(N),z=x%w,J=z%Z.boundary,k=z+J;x+=J,k!==0&&w-k<Z.storage&&(x+=w-k),F.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=Z.storage}}}let R=x%w;return R>0&&(x+=w-R),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var za=class{constructor(t={}){let{canvas:e=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),p=null,g=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=_e;let R=0,P=0,I=null,b=-1,A=null,T=new be,F=new be,O=null,X=new Gt(0),$=0,N=e.width,Z=e.height,z=1,J=null,k=null,K=new be(0,0,N,Z),et=new be(0,0,N,Z),mt=!1,ot=new Ss,yt=!1,E=!1,V=new oe,at=new Q,lt=new be,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function ht(){return I===null?z:1}let U=n;function _t(H,vt){return e.getContext(H,vt)}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let vt="webgl2";if(U=_t(vt,H),U===null)throw _t(vt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let ct,Y,xt,At,gt,St,Et,bt,L,C,nt,dt,It,wt,Ft,Dt,j,M,S,D,W,B,it,ut;function G(){ct=new Sg(U),ct.init(),B=new tx(U,ct),Y=new gg(U,ct,t,B),xt=new $_(U,ct),Y.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),At=new Eg(U),gt=new z_,St=new Q_(U,ct,xt,gt,Y,B,At),Et=new xg(x),bt=new bg(x),L=new Dp(U),it=new pg(U,L),C=new wg(U,L,At,it),nt=new Rg(U,C,L,At),S=new Ag(U,Y,St),Dt=new _g(gt),dt=new B_(x,Et,bt,ct,Y,it,Dt),It=new sx(x,gt),wt=new V_,Ft=new Y_(ct),M=new dg(x,Et,bt,xt,nt,d,l),j=new J_(x,nt,Y),ut=new rx(U,At,Y,xt),D=new mg(U,ct,At),W=new Tg(U,ct,At),At.programs=dt.programs,x.capabilities=Y,x.extensions=ct,x.properties=gt,x.renderLists=wt,x.shadowMap=j,x.state=xt,x.info=At}G();let rt=new Ml(x,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let H=ct.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=ct.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(H){H!==void 0&&(z=H,this.setSize(N,Z,!1))},this.getSize=function(H){return H.set(N,Z)},this.setSize=function(H,vt,Rt=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=H,Z=vt,e.width=Math.floor(H*z),e.height=Math.floor(vt*z),Rt===!0&&(e.style.width=H+"px",e.style.height=vt+"px"),this.setViewport(0,0,H,vt)},this.getDrawingBufferSize=function(H){return H.set(N*z,Z*z).floor()},this.setDrawingBufferSize=function(H,vt,Rt){N=H,Z=vt,z=Rt,e.width=Math.floor(H*Rt),e.height=Math.floor(vt*Rt),this.setViewport(0,0,H,vt)},this.getCurrentViewport=function(H){return H.copy(T)},this.getViewport=function(H){return H.copy(K)},this.setViewport=function(H,vt,Rt,Ct){H.isVector4?K.set(H.x,H.y,H.z,H.w):K.set(H,vt,Rt,Ct),xt.viewport(T.copy(K).multiplyScalar(z).round())},this.getScissor=function(H){return H.copy(et)},this.setScissor=function(H,vt,Rt,Ct){H.isVector4?et.set(H.x,H.y,H.z,H.w):et.set(H,vt,Rt,Ct),xt.scissor(F.copy(et).multiplyScalar(z).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(H){xt.setScissorTest(mt=H)},this.setOpaqueSort=function(H){J=H},this.setTransparentSort=function(H){k=H},this.getClearColor=function(H){return H.copy(M.getClearColor())},this.setClearColor=function(){M.setClearColor(...arguments)},this.getClearAlpha=function(){return M.getClearAlpha()},this.setClearAlpha=function(){M.setClearAlpha(...arguments)},this.clear=function(H=!0,vt=!0,Rt=!0){let Ct=0;if(H){let Mt=!1;if(I!==null){let Nt=I.texture.format;Mt=Nt===oa||Nt===ra||Nt===sa}if(Mt){let Nt=I.texture.type,Bt=Nt===An||Nt===vi||Nt===Is||Nt===Ds||Nt===ea||Nt===na,Vt=M.getClearColor(),kt=M.getClearAlpha(),qt=Vt.r,Yt=Vt.g,Wt=Vt.b;Bt?(m[0]=qt,m[1]=Yt,m[2]=Wt,m[3]=kt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=qt,_[1]=Yt,_[2]=Wt,_[3]=kt,U.clearBufferiv(U.COLOR,0,_))}else Ct|=U.COLOR_BUFFER_BIT}vt&&(Ct|=U.DEPTH_BUFFER_BIT),Rt&&(Ct|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),M.dispose(),wt.dispose(),Ft.dispose(),gt.dispose(),Et.dispose(),bt.dispose(),nt.dispose(),it.dispose(),ut.dispose(),dt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",fe),rt.removeEventListener("sessionend",xe),ge.stop()};function Tt(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let H=At.autoReset,vt=j.enabled,Rt=j.autoUpdate,Ct=j.needsUpdate,Mt=j.type;G(),At.autoReset=H,j.enabled=vt,j.autoUpdate=Rt,j.needsUpdate=Ct,j.type=Mt}function ft(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function pt(H){let vt=H.target;vt.removeEventListener("dispose",pt),Pt(vt)}function Pt(H){Lt(H),gt.remove(H)}function Lt(H){let vt=gt.get(H).programs;vt!==void 0&&(vt.forEach(function(Rt){dt.releaseProgram(Rt)}),H.isShaderMaterial&&dt.releaseShaderCache(H))}this.renderBufferDirect=function(H,vt,Rt,Ct,Mt,Nt){vt===null&&(vt=tt);let Bt=Mt.isMesh&&Mt.matrixWorld.determinant()<0,Vt=bi(H,vt,Rt,Ct,Mt);xt.setMaterial(Ct,Bt);let kt=Rt.index,qt=1;if(Ct.wireframe===!0){if(kt=C.getWireframeAttribute(Rt),kt===void 0)return;qt=2}let Yt=Rt.drawRange,Wt=Rt.attributes.position,ee=Yt.start*qt,he=(Yt.start+Yt.count)*qt;Nt!==null&&(ee=Math.max(ee,Nt.start*qt),he=Math.min(he,(Nt.start+Nt.count)*qt)),kt!==null?(ee=Math.max(ee,0),he=Math.min(he,kt.count)):Wt!=null&&(ee=Math.max(ee,0),he=Math.min(he,Wt.count));let Se=he-ee;if(Se<0||Se===1/0)return;it.setup(Mt,Ct,Vt,Rt,kt);let me,de=D;if(kt!==null&&(me=L.get(kt),de=W,de.setIndex(me)),Mt.isMesh)Ct.wireframe===!0?(xt.setLineWidth(Ct.wireframeLinewidth*ht()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(Mt.isLine){let Xt=Ct.linewidth;Xt===void 0&&(Xt=1),xt.setLineWidth(Xt*ht()),Mt.isLineSegments?de.setMode(U.LINES):Mt.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else Mt.isPoints?de.setMode(U.POINTS):Mt.isSprite&&de.setMode(U.TRIANGLES);if(Mt.isBatchedMesh)if(Mt._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(Mt._multiDrawStarts,Mt._multiDrawCounts,Mt._multiDrawCount,Mt._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))de.renderMultiDraw(Mt._multiDrawStarts,Mt._multiDrawCounts,Mt._multiDrawCount);else{let Xt=Mt._multiDrawStarts,ye=Mt._multiDrawCounts,re=Mt._multiDrawCount,nn=kt?L.get(kt).bytesPerElement:1,ts=gt.get(Ct).currentProgram.getUniforms();for(let sn=0;sn<re;sn++)ts.setValue(U,"_gl_DrawID",sn),de.render(Xt[sn]/nn,ye[sn])}else if(Mt.isInstancedMesh)de.renderInstances(ee,Se,Mt.count);else if(Rt.isInstancedBufferGeometry){let Xt=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,ye=Math.min(Rt.instanceCount,Xt);de.renderInstances(ee,Se,ye)}else de.render(ee,Se)};function Ht(H,vt,Rt){H.transparent===!0&&H.side===Ae&&H.forceSinglePass===!1?(H.side=Ze,H.needsUpdate=!0,Fe(H,vt,Rt),H.side=qn,H.needsUpdate=!0,Fe(H,vt,Rt),H.side=Ae):Fe(H,vt,Rt)}this.compile=function(H,vt,Rt=null){Rt===null&&(Rt=H),g=Ft.get(Rt),g.init(vt),y.push(g),Rt.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(vt.layers)&&(g.pushLight(Mt),Mt.castShadow&&g.pushShadow(Mt))}),H!==Rt&&H.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(vt.layers)&&(g.pushLight(Mt),Mt.castShadow&&g.pushShadow(Mt))}),g.setupLights();let Ct=new Set;return H.traverse(function(Mt){if(!(Mt.isMesh||Mt.isPoints||Mt.isLine||Mt.isSprite))return;let Nt=Mt.material;if(Nt)if(Array.isArray(Nt))for(let Bt=0;Bt<Nt.length;Bt++){let Vt=Nt[Bt];Ht(Vt,Rt,Mt),Ct.add(Vt)}else Ht(Nt,Rt,Mt),Ct.add(Nt)}),g=y.pop(),Ct},this.compileAsync=function(H,vt,Rt=null){let Ct=this.compile(H,vt,Rt);return new Promise(Mt=>{function Nt(){if(Ct.forEach(function(Bt){gt.get(Bt).currentProgram.isReady()&&Ct.delete(Bt)}),Ct.size===0){Mt(H);return}setTimeout(Nt,10)}ct.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let zt=null;function ne(H){zt&&zt(H)}function fe(){ge.stop()}function xe(){ge.start()}let ge=new tf;ge.setAnimationLoop(ne),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(H){zt=H,rt.setAnimationLoop(H),H===null?ge.stop():ge.start()},rt.addEventListener("sessionstart",fe),rt.addEventListener("sessionend",xe),this.render=function(H,vt){if(vt!==void 0&&vt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),vt.parent===null&&vt.matrixWorldAutoUpdate===!0&&vt.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(vt),vt=rt.getCamera()),H.isScene===!0&&H.onBeforeRender(x,H,vt,I),g=Ft.get(H,y.length),g.init(vt),y.push(g),V.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),ot.setFromProjectionMatrix(V,Sn,vt.reversedDepth),E=this.localClippingEnabled,yt=Dt.init(this.clippingPlanes,E),p=wt.get(H,v.length),p.init(),v.push(p),rt.enabled===!0&&rt.isPresenting===!0){let Nt=x.xr.getDepthSensingMesh();Nt!==null&&Te(Nt,vt,-1/0,x.sortObjects)}Te(H,vt,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(J,k),q=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,q&&M.addToRenderList(p,H),this.info.render.frame++,yt===!0&&Dt.beginShadows();let Rt=g.state.shadowsArray;j.render(Rt,H,vt),yt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ct=p.opaque,Mt=p.transmissive;if(g.setupLights(),vt.isArrayCamera){let Nt=vt.cameras;if(Mt.length>0)for(let Bt=0,Vt=Nt.length;Bt<Vt;Bt++){let kt=Nt[Bt];Re(Ct,Mt,H,kt)}q&&M.render(H);for(let Bt=0,Vt=Nt.length;Bt<Vt;Bt++){let kt=Nt[Bt];We(p,H,kt,kt.viewport)}}else Mt.length>0&&Re(Ct,Mt,H,vt),q&&M.render(H),We(p,H,vt);I!==null&&P===0&&(St.updateMultisampleRenderTarget(I),St.updateRenderTargetMipmap(I)),H.isScene===!0&&H.onAfterRender(x,H,vt),it.resetDefaultState(),b=-1,A=null,y.pop(),y.length>0?(g=y[y.length-1],yt===!0&&Dt.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Te(H,vt,Rt,Ct){if(H.visible===!1)return;if(H.layers.test(vt.layers)){if(H.isGroup)Rt=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(vt);else if(H.isLight)g.pushLight(H),H.castShadow&&g.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||ot.intersectsSprite(H)){Ct&&lt.setFromMatrixPosition(H.matrixWorld).applyMatrix4(V);let Bt=nt.update(H),Vt=H.material;Vt.visible&&p.push(H,Bt,Vt,Rt,lt.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||ot.intersectsObject(H))){let Bt=nt.update(H),Vt=H.material;if(Ct&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),lt.copy(H.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),lt.copy(Bt.boundingSphere.center)),lt.applyMatrix4(H.matrixWorld).applyMatrix4(V)),Array.isArray(Vt)){let kt=Bt.groups;for(let qt=0,Yt=kt.length;qt<Yt;qt++){let Wt=kt[qt],ee=Vt[Wt.materialIndex];ee&&ee.visible&&p.push(H,Bt,ee,Rt,lt.z,Wt)}}else Vt.visible&&p.push(H,Bt,Vt,Rt,lt.z,null)}}let Nt=H.children;for(let Bt=0,Vt=Nt.length;Bt<Vt;Bt++)Te(Nt[Bt],vt,Rt,Ct)}function We(H,vt,Rt,Ct){let Mt=H.opaque,Nt=H.transmissive,Bt=H.transparent;g.setupLightsView(Rt),yt===!0&&Dt.setGlobalState(x.clippingPlanes,Rt),Ct&&xt.viewport(T.copy(Ct)),Mt.length>0&&Ne(Mt,vt,Rt),Nt.length>0&&Ne(Nt,vt,Rt),Bt.length>0&&Ne(Bt,vt,Rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Re(H,vt,Rt,Ct){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Ct.id]===void 0&&(g.state.transmissionRenderTarget[Ct.id]=new Ln(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Ps:An,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Nt=g.state.transmissionRenderTarget[Ct.id],Bt=Ct.viewport||T;Nt.setSize(Bt.z*x.transmissionResolutionScale,Bt.w*x.transmissionResolutionScale);let Vt=x.getRenderTarget(),kt=x.getActiveCubeFace(),qt=x.getActiveMipmapLevel();x.setRenderTarget(Nt),x.getClearColor(X),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),q&&M.render(Rt);let Yt=x.toneMapping;x.toneMapping=Kn;let Wt=Ct.viewport;if(Ct.viewport!==void 0&&(Ct.viewport=void 0),g.setupLightsView(Ct),yt===!0&&Dt.setGlobalState(x.clippingPlanes,Ct),Ne(H,Rt,Ct),St.updateMultisampleRenderTarget(Nt),St.updateRenderTargetMipmap(Nt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Se=vt.length;he<Se;he++){let me=vt[he],de=me.object,Xt=me.geometry,ye=me.material,re=me.group;if(ye.side===Ae&&de.layers.test(Ct.layers)){let nn=ye.side;ye.side=Ze,ye.needsUpdate=!0,je(de,Rt,Ct,Xt,ye,re),ye.side=nn,ye.needsUpdate=!0,ee=!0}}ee===!0&&(St.updateMultisampleRenderTarget(Nt),St.updateRenderTargetMipmap(Nt))}x.setRenderTarget(Vt,kt,qt),x.setClearColor(X,$),Wt!==void 0&&(Ct.viewport=Wt),x.toneMapping=Yt}function Ne(H,vt,Rt){let Ct=vt.isScene===!0?vt.overrideMaterial:null;for(let Mt=0,Nt=H.length;Mt<Nt;Mt++){let Bt=H[Mt],Vt=Bt.object,kt=Bt.geometry,qt=Bt.group,Yt=Bt.material;Yt.allowOverride===!0&&Ct!==null&&(Yt=Ct),Vt.layers.test(Rt.layers)&&je(Vt,vt,Rt,kt,Yt,qt)}}function je(H,vt,Rt,Ct,Mt,Nt){H.onBeforeRender(x,vt,Rt,Ct,Mt,Nt),H.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),Mt.onBeforeRender(x,vt,Rt,Ct,H,Nt),Mt.transparent===!0&&Mt.side===Ae&&Mt.forceSinglePass===!1?(Mt.side=Ze,Mt.needsUpdate=!0,x.renderBufferDirect(Rt,vt,Ct,Mt,H,Nt),Mt.side=qn,Mt.needsUpdate=!0,x.renderBufferDirect(Rt,vt,Ct,Mt,H,Nt),Mt.side=Ae):x.renderBufferDirect(Rt,vt,Ct,Mt,H,Nt),H.onAfterRender(x,vt,Rt,Ct,Mt,Nt)}function Fe(H,vt,Rt){vt.isScene!==!0&&(vt=tt);let Ct=gt.get(H),Mt=g.state.lights,Nt=g.state.shadowsArray,Bt=Mt.state.version,Vt=dt.getParameters(H,Mt.state,Nt,vt,Rt),kt=dt.getProgramCacheKey(Vt),qt=Ct.programs;Ct.environment=H.isMeshStandardMaterial?vt.environment:null,Ct.fog=vt.fog,Ct.envMap=(H.isMeshStandardMaterial?bt:Et).get(H.envMap||Ct.environment),Ct.envMapRotation=Ct.environment!==null&&H.envMap===null?vt.environmentRotation:H.envMapRotation,qt===void 0&&(H.addEventListener("dispose",pt),qt=new Map,Ct.programs=qt);let Yt=qt.get(kt);if(Yt!==void 0){if(Ct.currentProgram===Yt&&Ct.lightsStateVersion===Bt)return dn(H,Vt),Yt}else Vt.uniforms=dt.getUniforms(H),H.onBeforeCompile(Vt,x),Yt=dt.acquireProgram(Vt,kt),qt.set(kt,Yt),Ct.uniforms=Vt.uniforms;let Wt=Ct.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Wt.clippingPlanes=Dt.uniform),dn(H,Vt),Ct.needsLights=Ka(H),Ct.lightsStateVersion=Bt,Ct.needsLights&&(Wt.ambientLightColor.value=Mt.state.ambient,Wt.lightProbe.value=Mt.state.probe,Wt.directionalLights.value=Mt.state.directional,Wt.directionalLightShadows.value=Mt.state.directionalShadow,Wt.spotLights.value=Mt.state.spot,Wt.spotLightShadows.value=Mt.state.spotShadow,Wt.rectAreaLights.value=Mt.state.rectArea,Wt.ltc_1.value=Mt.state.rectAreaLTC1,Wt.ltc_2.value=Mt.state.rectAreaLTC2,Wt.pointLights.value=Mt.state.point,Wt.pointLightShadows.value=Mt.state.pointShadow,Wt.hemisphereLights.value=Mt.state.hemi,Wt.directionalShadowMap.value=Mt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=Mt.state.directionalShadowMatrix,Wt.spotShadowMap.value=Mt.state.spotShadowMap,Wt.spotLightMatrix.value=Mt.state.spotLightMatrix,Wt.spotLightMap.value=Mt.state.spotLightMap,Wt.pointShadowMap.value=Mt.state.pointShadowMap,Wt.pointShadowMatrix.value=Mt.state.pointShadowMatrix),Ct.currentProgram=Yt,Ct.uniformsList=null,Yt}function Je(H){if(H.uniformsList===null){let vt=H.currentProgram.getUniforms();H.uniformsList=Fs.seqWithValue(vt.seq,H.uniforms)}return H.uniformsList}function dn(H,vt){let Rt=gt.get(H);Rt.outputColorSpace=vt.outputColorSpace,Rt.batching=vt.batching,Rt.batchingColor=vt.batchingColor,Rt.instancing=vt.instancing,Rt.instancingColor=vt.instancingColor,Rt.instancingMorph=vt.instancingMorph,Rt.skinning=vt.skinning,Rt.morphTargets=vt.morphTargets,Rt.morphNormals=vt.morphNormals,Rt.morphColors=vt.morphColors,Rt.morphTargetsCount=vt.morphTargetsCount,Rt.numClippingPlanes=vt.numClippingPlanes,Rt.numIntersection=vt.numClipIntersection,Rt.vertexAlphas=vt.vertexAlphas,Rt.vertexTangents=vt.vertexTangents,Rt.toneMapping=vt.toneMapping}function bi(H,vt,Rt,Ct,Mt){vt.isScene!==!0&&(vt=tt),St.resetTextureUnits();let Nt=vt.fog,Bt=Ct.isMeshStandardMaterial?vt.environment:null,Vt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Li,kt=(Ct.isMeshStandardMaterial?bt:Et).get(Ct.envMap||Bt),qt=Ct.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Yt=!!Rt.attributes.tangent&&(!!Ct.normalMap||Ct.anisotropy>0),Wt=!!Rt.morphAttributes.position,ee=!!Rt.morphAttributes.normal,he=!!Rt.morphAttributes.color,Se=Kn;Ct.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=x.toneMapping);let me=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,de=me!==void 0?me.length:0,Xt=gt.get(Ct),ye=g.state.lights;if(yt===!0&&(E===!0||H!==A)){let Xe=H===A&&Ct.id===b;Dt.setState(Ct,H,Xe)}let re=!1;Ct.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ye.state.version||Xt.outputColorSpace!==Vt||Mt.isBatchedMesh&&Xt.batching===!1||!Mt.isBatchedMesh&&Xt.batching===!0||Mt.isBatchedMesh&&Xt.batchingColor===!0&&Mt.colorTexture===null||Mt.isBatchedMesh&&Xt.batchingColor===!1&&Mt.colorTexture!==null||Mt.isInstancedMesh&&Xt.instancing===!1||!Mt.isInstancedMesh&&Xt.instancing===!0||Mt.isSkinnedMesh&&Xt.skinning===!1||!Mt.isSkinnedMesh&&Xt.skinning===!0||Mt.isInstancedMesh&&Xt.instancingColor===!0&&Mt.instanceColor===null||Mt.isInstancedMesh&&Xt.instancingColor===!1&&Mt.instanceColor!==null||Mt.isInstancedMesh&&Xt.instancingMorph===!0&&Mt.morphTexture===null||Mt.isInstancedMesh&&Xt.instancingMorph===!1&&Mt.morphTexture!==null||Xt.envMap!==kt||Ct.fog===!0&&Xt.fog!==Nt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Dt.numPlanes||Xt.numIntersection!==Dt.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Yt||Xt.morphTargets!==Wt||Xt.morphNormals!==ee||Xt.morphColors!==he||Xt.toneMapping!==Se||Xt.morphTargetsCount!==de)&&(re=!0):(re=!0,Xt.__version=Ct.version);let nn=Xt.currentProgram;re===!0&&(nn=Fe(Ct,vt,Mt));let ts=!1,sn=!1,Gs=!1,ve=nn.getUniforms(),pn=Xt.uniforms;if(xt.useProgram(nn.program)&&(ts=!0,sn=!0,Gs=!0),Ct.id!==b&&(b=Ct.id,sn=!0),ts||A!==H){xt.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",H.projectionMatrix),ve.setValue(U,"viewMatrix",H.matrixWorldInverse);let Ke=ve.map.cameraPosition;Ke!==void 0&&Ke.setValue(U,at.setFromMatrixPosition(H.matrixWorld)),Y.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(Ct.isMeshPhongMaterial||Ct.isMeshToonMaterial||Ct.isMeshLambertMaterial||Ct.isMeshBasicMaterial||Ct.isMeshStandardMaterial||Ct.isShaderMaterial)&&ve.setValue(U,"isOrthographic",H.isOrthographicCamera===!0),A!==H&&(A=H,sn=!0,Gs=!0)}if(Mt.isSkinnedMesh){ve.setOptional(U,Mt,"bindMatrix"),ve.setOptional(U,Mt,"bindMatrixInverse");let Xe=Mt.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ve.setValue(U,"boneTexture",Xe.boneTexture,St))}Mt.isBatchedMesh&&(ve.setOptional(U,Mt,"batchingTexture"),ve.setValue(U,"batchingTexture",Mt._matricesTexture,St),ve.setOptional(U,Mt,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",Mt._indirectTexture,St),ve.setOptional(U,Mt,"batchingColorTexture"),Mt._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",Mt._colorsTexture,St));let mn=Rt.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&S.update(Mt,Rt,nn),(sn||Xt.receiveShadow!==Mt.receiveShadow)&&(Xt.receiveShadow=Mt.receiveShadow,ve.setValue(U,"receiveShadow",Mt.receiveShadow)),Ct.isMeshGouraudMaterial&&Ct.envMap!==null&&(pn.envMap.value=kt,pn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Ct.isMeshStandardMaterial&&Ct.envMap===null&&vt.environment!==null&&(pn.envMapIntensity.value=vt.environmentIntensity),sn&&(ve.setValue(U,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&Ja(pn,Gs),Nt&&Ct.fog===!0&&It.refreshFogUniforms(pn,Nt),It.refreshMaterialUniforms(pn,Ct,z,Z,g.state.transmissionRenderTarget[H.id]),Fs.upload(U,Je(Xt),pn,St)),Ct.isShaderMaterial&&Ct.uniformsNeedUpdate===!0&&(Fs.upload(U,Je(Xt),pn,St),Ct.uniformsNeedUpdate=!1),Ct.isSpriteMaterial&&ve.setValue(U,"center",Mt.center),ve.setValue(U,"modelViewMatrix",Mt.modelViewMatrix),ve.setValue(U,"normalMatrix",Mt.normalMatrix),ve.setValue(U,"modelMatrix",Mt.matrixWorld),Ct.isShaderMaterial||Ct.isRawShaderMaterial){let Xe=Ct.uniformsGroups;for(let Ke=0,Qa=Xe.length;Ke<Qa;Ke++){let Si=Xe[Ke];ut.update(Si,nn),ut.bind(Si,nn)}}return nn}function Ja(H,vt){H.ambientLightColor.needsUpdate=vt,H.lightProbe.needsUpdate=vt,H.directionalLights.needsUpdate=vt,H.directionalLightShadows.needsUpdate=vt,H.pointLights.needsUpdate=vt,H.pointLightShadows.needsUpdate=vt,H.spotLights.needsUpdate=vt,H.spotLightShadows.needsUpdate=vt,H.rectAreaLights.needsUpdate=vt,H.hemisphereLights.needsUpdate=vt}function Ka(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(H,vt,Rt){let Ct=gt.get(H);Ct.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,Ct.__autoAllocateDepthBuffer===!1&&(Ct.__useRenderToTexture=!1),gt.get(H.texture).__webglTexture=vt,gt.get(H.depthTexture).__webglTexture=Ct.__autoAllocateDepthBuffer?void 0:Rt,Ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,vt){let Rt=gt.get(H);Rt.__webglFramebuffer=vt,Rt.__useDefaultFramebuffer=vt===void 0};let $a=U.createFramebuffer();this.setRenderTarget=function(H,vt=0,Rt=0){I=H,R=vt,P=Rt;let Ct=!0,Mt=null,Nt=!1,Bt=!1;if(H){let kt=gt.get(H);if(kt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(U.FRAMEBUFFER,null),Ct=!1;else if(kt.__webglFramebuffer===void 0)St.setupRenderTarget(H);else if(kt.__hasExternalTextures)St.rebindTextures(H,gt.get(H.texture).__webglTexture,gt.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Wt=H.depthTexture;if(kt.__boundDepthTexture!==Wt){if(Wt!==null&&gt.has(Wt)&&(H.width!==Wt.image.width||H.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(H)}}let qt=H.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Bt=!0);let Yt=gt.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(Yt[vt])?Mt=Yt[vt][Rt]:Mt=Yt[vt],Nt=!0):H.samples>0&&St.useMultisampledRTT(H)===!1?Mt=gt.get(H).__webglMultisampledFramebuffer:Array.isArray(Yt)?Mt=Yt[Rt]:Mt=Yt,T.copy(H.viewport),F.copy(H.scissor),O=H.scissorTest}else T.copy(K).multiplyScalar(z).floor(),F.copy(et).multiplyScalar(z).floor(),O=mt;if(Rt!==0&&(Mt=$a),xt.bindFramebuffer(U.FRAMEBUFFER,Mt)&&Ct&&xt.drawBuffers(H,Mt),xt.viewport(T),xt.scissor(F),xt.setScissorTest(O),Nt){let kt=gt.get(H.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt.__webglTexture,Rt)}else if(Bt){let kt=vt;for(let qt=0;qt<H.textures.length;qt++){let Yt=gt.get(H.textures[qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,Rt,kt)}}else if(H!==null&&Rt!==0){let kt=gt.get(H.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kt.__webglTexture,Rt)}b=-1},this.readRenderTargetPixels=function(H,vt,Rt,Ct,Mt,Nt,Bt,Vt=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=gt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Bt!==void 0&&(kt=kt[Bt]),kt){xt.bindFramebuffer(U.FRAMEBUFFER,kt);try{let qt=H.textures[Vt],Yt=qt.format,Wt=qt.type;if(!Y.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}vt>=0&&vt<=H.width-Ct&&Rt>=0&&Rt<=H.height-Mt&&(H.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Vt),U.readPixels(vt,Rt,Ct,Mt,B.convert(Yt),B.convert(Wt),Nt))}finally{let qt=I!==null?gt.get(I).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(H,vt,Rt,Ct,Mt,Nt,Bt,Vt=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=gt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Bt!==void 0&&(kt=kt[Bt]),kt)if(vt>=0&&vt<=H.width-Ct&&Rt>=0&&Rt<=H.height-Mt){xt.bindFramebuffer(U.FRAMEBUFFER,kt);let qt=H.textures[Vt],Yt=qt.format,Wt=qt.type;if(!Y.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ee),U.bufferData(U.PIXEL_PACK_BUFFER,Nt.byteLength,U.STREAM_READ),H.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Vt),U.readPixels(vt,Rt,Ct,Mt,B.convert(Yt),B.convert(Wt),0);let he=I!==null?gt.get(I).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,he);let Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Su(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Nt),U.deleteBuffer(ee),U.deleteSync(Se),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,vt=null,Rt=0){let Ct=Math.pow(2,-Rt),Mt=Math.floor(H.image.width*Ct),Nt=Math.floor(H.image.height*Ct),Bt=vt!==null?vt.x:0,Vt=vt!==null?vt.y:0;St.setTexture2D(H,0),U.copyTexSubImage2D(U.TEXTURE_2D,Rt,0,0,Bt,Vt,Mt,Nt),xt.unbindTexture()};let nd=U.createFramebuffer(),id=U.createFramebuffer();this.copyTextureToTexture=function(H,vt,Rt=null,Ct=null,Mt=0,Nt=null){Nt===null&&(Mt!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Nt=Mt,Mt=0):Nt=0);let Bt,Vt,kt,qt,Yt,Wt,ee,he,Se,me=H.isCompressedTexture?H.mipmaps[Nt]:H.image;if(Rt!==null)Bt=Rt.max.x-Rt.min.x,Vt=Rt.max.y-Rt.min.y,kt=Rt.isBox3?Rt.max.z-Rt.min.z:1,qt=Rt.min.x,Yt=Rt.min.y,Wt=Rt.isBox3?Rt.min.z:0;else{let mn=Math.pow(2,-Mt);Bt=Math.floor(me.width*mn),Vt=Math.floor(me.height*mn),H.isDataArrayTexture?kt=me.depth:H.isData3DTexture?kt=Math.floor(me.depth*mn):kt=1,qt=0,Yt=0,Wt=0}Ct!==null?(ee=Ct.x,he=Ct.y,Se=Ct.z):(ee=0,he=0,Se=0);let de=B.convert(vt.format),Xt=B.convert(vt.type),ye;vt.isData3DTexture?(St.setTexture3D(vt,0),ye=U.TEXTURE_3D):vt.isDataArrayTexture||vt.isCompressedArrayTexture?(St.setTexture2DArray(vt,0),ye=U.TEXTURE_2D_ARRAY):(St.setTexture2D(vt,0),ye=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,vt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,vt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,vt.unpackAlignment);let re=U.getParameter(U.UNPACK_ROW_LENGTH),nn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=U.getParameter(U.UNPACK_SKIP_PIXELS),sn=U.getParameter(U.UNPACK_SKIP_ROWS),Gs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);let ve=H.isDataArrayTexture||H.isData3DTexture,pn=vt.isDataArrayTexture||vt.isData3DTexture;if(H.isDepthTexture){let mn=gt.get(H),Xe=gt.get(vt),Ke=gt.get(mn.__renderTarget),Qa=gt.get(Xe.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,Ke.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Si=0;Si<kt;Si++)ve&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(H).__webglTexture,Mt,Wt+Si),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(vt).__webglTexture,Nt,Se+Si)),U.blitFramebuffer(qt,Yt,Bt,Vt,ee,he,Bt,Vt,U.DEPTH_BUFFER_BIT,U.NEAREST);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Mt!==0||H.isRenderTargetTexture||gt.has(H)){let mn=gt.get(H),Xe=gt.get(vt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,nd),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,id);for(let Ke=0;Ke<kt;Ke++)ve?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,Mt,Wt+Ke):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,Mt),pn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,Nt,Se+Ke):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,Nt),Mt!==0?U.blitFramebuffer(qt,Yt,Bt,Vt,ee,he,Bt,Vt,U.COLOR_BUFFER_BIT,U.NEAREST):pn?U.copyTexSubImage3D(ye,Nt,ee,he,Se+Ke,qt,Yt,Bt,Vt):U.copyTexSubImage2D(ye,Nt,ee,he,qt,Yt,Bt,Vt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pn?H.isDataTexture||H.isData3DTexture?U.texSubImage3D(ye,Nt,ee,he,Se,Bt,Vt,kt,de,Xt,me.data):vt.isCompressedArrayTexture?U.compressedTexSubImage3D(ye,Nt,ee,he,Se,Bt,Vt,kt,de,me.data):U.texSubImage3D(ye,Nt,ee,he,Se,Bt,Vt,kt,de,Xt,me):H.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Nt,ee,he,Bt,Vt,de,Xt,me.data):H.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Nt,ee,he,me.width,me.height,de,me.data):U.texSubImage2D(U.TEXTURE_2D,Nt,ee,he,Bt,Vt,de,Xt,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),U.pixelStorei(U.UNPACK_SKIP_ROWS,sn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gs),Nt===0&&vt.generateMipmaps&&U.generateMipmap(ye),xt.unbindTexture()},this.initRenderTarget=function(H){gt.get(H).__webglFramebuffer===void 0&&St.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?St.setTextureCube(H,0):H.isData3DTexture?St.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?St.setTexture2DArray(H,0):St.setTexture2D(H,0),xt.unbindTexture()},this.resetState=function(){R=0,P=0,I=null,xt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var of={type:"change"},Tl={type:"start"},cf={type:"end"},Va=new Ui,af=new _n,ox=Math.cos(70*$n.DEG2RAD),Pe=new Q,en=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wl=1e-6,Ha=class extends Ur{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xi.ROTATE,MIDDLE:xi.DOLLY,RIGHT:xi.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Qe,this._lastTargetPosition=new Q,this._quat=new Qe().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rs,this._sphericalDelta=new Rs,this._scale=1,this._panOffset=new Q,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new Q,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cx.bind(this),this._onPointerDown=ax.bind(this),this._onPointerUp=lx.bind(this),this._onContextMenu=gx.bind(this),this._onMouseWheel=fx.bind(this),this._onKeyDown=dx.bind(this),this._onTouchStart=px.bind(this),this._onTouchMove=mx.bind(this),this._onMouseDown=hx.bind(this),this._onMouseMove=ux.bind(this),this._interceptControlDown=_x.bind(this),this._interceptControlUp=xx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=ue.NONE}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Va.origin.copy(this.object.position),Va.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Va.direction))<ox?this.object.lookAt(this.target):(af.setFromNormalAndCoplanarPoint(this.object.up,this.target),Va.intersectPlane(af,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wl||this._lastTargetPosition.distanceToSquared(this.target)>wl?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?en/60*this.autoRotateSpeed*t:en/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ax(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function cx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function lx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cf),this.state=ue.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ue.DOLLY;break;case xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}break;case xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Tl)}function ux(i){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(i.preventDefault(),this.dispatchEvent(Tl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cf))}function dx(i){this.enabled!==!1&&this._handleKeyDown(i)}function px(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case yi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ue.TOUCH_ROTATE;break;case yi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ue.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Tl)}function mx(i){switch(this._trackPointer(i),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ue.NONE}}function gx(i){this.enabled!==!1&&i.preventDefault()}function _x(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lf={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},$i=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new Cl(t)}),this.register(function(t){return new Il(t)}),this.register(function(t){return new Ul(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Fl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new Pl(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Hl(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,e,n,s){let r=new Rl,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(t,e,s).catch(n)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,s,r,e)})}},te={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},El="KHR_mesh_quantization",un={};un[ze]=te.NEAREST;un[Qo]=te.NEAREST_MIPMAP_NEAREST;un[Xi]=te.NEAREST_MIPMAP_LINEAR;un[ke]=te.LINEAR;un[Cs]=te.LINEAR_MIPMAP_NEAREST;un[hn]=te.LINEAR_MIPMAP_LINEAR;un[In]=te.CLAMP_TO_EDGE;un[Pn]=te.REPEAT;un[gs]=te.MIRRORED_REPEAT;var hf={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},yx=new Gt,uf=12,vx=1179937895,Mx=2,ff=8,bx=1313821514,Sx=5130562;function Vr(i,t){return i.length===t.length&&i.every(function(e,n){return e===t[n]})}function wx(i){return new TextEncoder().encode(i).buffer}function Tx(i){return Vr(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Ex(i,t,e){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+e;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=$n.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function pf(i){return Math.ceil(i/4)*4}function Al(i,t=0){let e=pf(i.byteLength);if(e!==i.byteLength){let n=new Uint8Array(e);if(n.set(new Uint8Array(i)),t!==0)for(let s=i.byteLength;s<e;s++)n[s]=t;return n.buffer}return i}function df(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Ax(i,t){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),i.convertToBlob({type:t,quality:e})}else return new Promise(e=>i.toBlob(e,t))}var Rl=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,e,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(l);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let f=new FileReader;f.readAsArrayBuffer(c),f.onloadend=function(){let d=Al(f.result),m=new DataView(new ArrayBuffer(ff));m.setUint32(0,d.byteLength,!0),m.setUint32(4,Sx,!0);let _=Al(wx(JSON.stringify(o)),32),p=new DataView(new ArrayBuffer(ff));p.setUint32(0,_.byteLength,!0),p.setUint32(4,bx,!0);let g=new ArrayBuffer(uf),v=new DataView(g);v.setUint32(0,vx,!0),v.setUint32(4,Mx,!0);let y=uf+p.byteLength+_.byteLength+m.byteLength+d.byteLength;v.setUint32(8,y,!0);let x=new Blob([g,p,_,m,d],{type:"application/octet-stream"}),w=new FileReader;w.readAsArrayBuffer(x),w.onloadend=function(){e(w.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(c),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,e(o)}}else e(o)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(t.userData));if(n.includeCustomExtensions&&r.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(let o in r.gltfExtensions)e.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(e.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(t,s)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;let n=new Q;for(let s=0,r=t.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(t,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){let e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);let n=t.clone(),s=new Q;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return e.attributesNormalized.set(t,n),n}applyTextureTransform(t,e){let n=!1,s={};(e.offset.x!==0||e.offset.y!==0)&&(s.offset=e.offset.toArray(),n=!0),e.rotation!==0&&(s.rotation=e.rotation,n=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(s.scale=e.repeat.toArray(),n=!0),n&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,e){if(t===e)return t;function n(d){return d.colorSpace===_e?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}t instanceof Oi&&(t=await this.decompressTextureAsync(t)),e instanceof Oi&&(e=await this.decompressTextureAsync(e));let s=t?t.image:null,r=e?e.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),l=df();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let u=c.getImageData(0,0,o,a);if(s){c.drawImage(s,0,0,o,a);let d=n(t),m=c.getImageData(0,0,o,a).data;for(let _=2;_<m.length;_+=4)u.data[_]=d(m[_]/256)*256}if(r){c.drawImage(r,0,0,o,a);let d=n(e),m=c.getImageData(0,0,o,a).data;for(let _=1;_<m.length;_+=4)u.data[_]=d(m[_]/256)*256}c.putImageData(u,0,0);let f=(t||e).clone();return f.source=new di(l),f.colorSpace=Cn,f.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(t,e=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,e)}processBuffer(t){let e=this.json,n=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),n.push(t),0}processBufferView(t,e,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(e){case te.BYTE:case te.UNSIGNED_BYTE:a=1;break;case te.SHORT:case te.UNSIGNED_SHORT:a=2;break;default:a=4}let l=t.itemSize*a;r===te.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=pf(s*l),u=new DataView(new ArrayBuffer(c)),h=0;for(let m=n;m<n+s;m++){for(let _=0;_<t.itemSize;_++){let p;t.itemSize>4?p=t.array[m*t.itemSize+_]:(_===0?p=t.getX(m):_===1?p=t.getY(m):_===2?p=t.getZ(m):_===3&&(p=t.getW(m)),t.normalized===!0&&(p=$n.normalize(p,t.array))),e===te.FLOAT?u.setFloat32(h,p,!0):e===te.INT?u.setInt32(h,p,!0):e===te.UNSIGNED_INT?u.setUint32(h,p,!0):e===te.SHORT?u.setInt16(h,p,!0):e===te.UNSIGNED_SHORT?u.setUint16(h,p,!0):e===te.BYTE?u.setInt8(h,p):e===te.UNSIGNED_BYTE&&u.setUint8(h,p),h+=a}h%l!==0&&(h+=l-h%l)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(f.target=r),r===te.ARRAY_BUFFER&&(f.byteStride=l),this.byteOffset+=c,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){let e=this,n=e.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){let o=Al(r.result),a={buffer:e.processBuffer(o),byteOffset:e.byteOffset,byteLength:o.byteLength};e.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(t,e,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(t.array.constructor===Float32Array)a=te.FLOAT;else if(t.array.constructor===Int32Array)a=te.INT;else if(t.array.constructor===Uint32Array)a=te.UNSIGNED_INT;else if(t.array.constructor===Int16Array)a=te.SHORT;else if(t.array.constructor===Uint16Array)a=te.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)a=te.BYTE;else if(t.array.constructor===Uint8Array)a=te.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=t.count),s===0)return null;let l=Ex(t,n,s),c;e!==void 0&&(c=t===e.index?te.ELEMENT_ARRAY_BUFFER:te.ARRAY_BUFFER);let u=this.processBufferView(t,a,n,s,c),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:l.max,min:l.min,type:o[t.itemSize]};return t.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(t,e,n,s="image/png"){if(t!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(t)||o.images.set(t,{});let u=o.images.get(t),h=s+":flipY/"+n.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=df();d.width=Math.min(t.width,l.maxTextureSize),d.height=Math.min(t.height,l.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(n===!0&&(m.translate(0,d.height),m.scale(1,-1)),t.data!==void 0){e!==tn&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>l.maxTextureSize||t.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);let p=new Uint8ClampedArray(t.height*t.width*4);for(let g=0;g<p.length;g+=4)p[g+0]=t.data[g+0],p[g+1]=t.data[g+1],p[g+2]=t.data[g+2],p[g+3]=t.data[g+3];m.putImageData(new ImageData(p,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)m.drawImage(t,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(Ax(d,s).then(p=>r.processBufferViewImage(p)).then(p=>{f.bufferView=p})):f.uri=Ms.getDataURL(d,s);let _=a.images.push(f)-1;return u[h]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){let e=this.json;e.samplers||(e.samplers=[]);let n={magFilter:un[t.magFilter],minFilter:un[t.minFilter],wrapS:un[t.wrapS],wrapT:un[t.wrapT]};return e.samplers.push(n)-1}async processTextureAsync(t){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(t))return s.textures.get(t);r.textures||(r.textures=[]),t instanceof Oi&&(t=await this.decompressTextureAsync(t,n.maxTextureSize));let o=t.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(t),source:this.processImage(t.image,t.format,t.flipY,o)};t.name&&(a.name=t.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(t,a)});let l=r.textures.push(a)-1;return s.textures.set(t,l),l}async processMaterialAsync(t){let e=this.cache,n=this.json;if(e.materials.has(t))return e.materials.get(t);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let s={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=t.color.toArray().concat([t.opacity]);if(Vr(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),t.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=t.metalness,s.pbrMetallicRoughness.roughnessFactor=t.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){let a=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),s.pbrMetallicRoughness.metallicRoughnessTexture=l}if(t.map){let a={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(a,t.map),s.pbrMetallicRoughness.baseColorTexture=a}if(t.emissive){let a=t.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=t.emissive.toArray()),t.emissiveMap){let c={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(c,t.emissiveMap),s.emissiveTexture=c}}if(t.normalMap){let a={index:await this.processTextureAsync(t.normalMap),texCoord:t.normalMap.channel};t.normalScale&&t.normalScale.x!==1&&(a.scale=t.normalScale.x),this.applyTextureTransform(a,t.normalMap),s.normalTexture=a}if(t.aoMap){let a={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(a.strength=t.aoMapIntensity),this.applyTextureTransform(a,t.aoMap),s.occlusionTexture=a}t.transparent?s.alphaMode="BLEND":t.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=t.alphaTest),t.side===Ae&&(s.doubleSided=!0),t.name!==""&&(s.name=t.name),this.serializeUserData(t,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(t,s)});let o=n.materials.push(s)-1;return e.materials.set(t,o),o}async processMeshAsync(t){let e=this.cache,n=this.json,s=[t.geometry.uuid];if(Array.isArray(t.material))for(let x=0,w=t.material.length;x<w;x++)s.push(t.material[x].uuid);else s.push(t.material.uuid);let r=s.join(":");if(e.meshes.has(r))return e.meshes.get(r);let o=t.geometry,a;t.isLineSegments?a=te.LINES:t.isLineLoop?a=te.LINE_LOOP:t.isLine?a=te.LINE_STRIP:t.isPoints?a=te.POINTS:a=t.material.wireframe?te.LINES:te.TRIANGLES;let l={},c={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let x in o.attributes){if(x.slice(0,5)==="morph")continue;let w=o.attributes[x];if(x=f[x]||x.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)||(x="_"+x),e.attributes.has(this.getUID(w))){c[x]=e.attributes.get(this.getUID(w));continue}m=null;let P=w.array;x==="JOINTS_0"&&!(P instanceof Uint16Array)&&!(P instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=new le(new Uint16Array(P),w.itemSize,w.normalized)):(P instanceof Uint32Array||P instanceof Int32Array)&&!x.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),m=$i.Utils.toFloat32BufferAttribute(w));let I=this.processAccessor(m||w,o);I!==null&&(x.startsWith("_")||this.detectMeshQuantization(x,w),c[x]=I,e.attributes.set(this.getUID(w),I))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(c).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){let x=[],w=[],R={};if(t.morphTargetDictionary!==void 0)for(let P in t.morphTargetDictionary)R[t.morphTargetDictionary[P]]=P;for(let P=0;P<t.morphTargetInfluences.length;++P){let I={},b=!1;for(let A in o.morphAttributes){if(A!=="position"&&A!=="normal"){b||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),b=!0);continue}let T=o.morphAttributes[A][P],F=A.toUpperCase(),O=o.attributes[A];if(e.attributes.has(this.getUID(T,!0))){I[F]=e.attributes.get(this.getUID(T,!0));continue}let X=T.clone();if(!o.morphTargetsRelative)for(let $=0,N=T.count;$<N;$++)for(let Z=0;Z<T.itemSize;Z++)Z===0&&X.setX($,T.getX($)-O.getX($)),Z===1&&X.setY($,T.getY($)-O.getY($)),Z===2&&X.setZ($,T.getZ($)-O.getZ($)),Z===3&&X.setW($,T.getW($)-O.getW($));I[F]=this.processAccessor(X,o),e.attributes.set(this.getUID(O,!0),I[F])}h.push(I),x.push(t.morphTargetInfluences[P]),t.morphTargetDictionary!==void 0&&w.push(R[P])}l.weights=x,w.length>0&&(l.extras={},l.extras.targetNames=w)}let _=Array.isArray(t.material);if(_&&o.groups.length===0)return null;let p=!1;if(_&&o.index===null){let x=[];for(let w=0,R=o.attributes.position.count;w<R;w++)x[w]=w;o.setIndex(x),p=!0}let g=_?t.material:[t.material],v=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,w=v.length;x<w;x++){let R={mode:a,attributes:c};if(this.serializeUserData(o,R),h.length>0&&(R.targets=h),o.index!==null){let I=this.getUID(o.index);(v[x].start!==void 0||v[x].count!==void 0)&&(I+=":"+v[x].start+":"+v[x].count),e.attributes.has(I)?R.indices=e.attributes.get(I):(R.indices=this.processAccessor(o.index,o,v[x].start,v[x].count),e.attributes.set(I,R.indices)),R.indices===null&&delete R.indices}let P=await this.processMaterialAsync(g[v[x].materialIndex]);P!==null&&(R.material=P),u.push(R)}p===!0&&o.setIndex(null),l.primitives=u,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(t,l)});let y=n.meshes.push(l)-1;return e.meshes.set(r,y),y}detectMeshQuantization(t,e){if(this.extensionsUsed[El])return;let n;switch(e.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}e.normalized&&(n+=" normalized");let s=t.split("_",1)[0];lf[s]&&lf[s].includes(n)&&(this.extensionsUsed[El]=!0,this.extensionsRequired[El]=!0)}processCamera(t){let e=this.json;e.cameras||(e.cameras=[]);let n=t.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:t.right*2,ymag:t.top*2,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:s.perspective={aspectRatio:t.aspect,yfov:$n.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(s.name=t.type),e.cameras.push(s)-1}processAnimation(t,e){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),t=$i.Utils.mergeMorphTargetTracks(t.clone(),e);let r=t.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let u=r[c],h=ae.parseTrackName(u.name),f=ae.findNode(e,h.nodeName),d=hf[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,_=u.values.length/u.times.length;d===hf.morphTargetInfluences&&(_/=f.morphTargetInfluences.length);let p;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",_/=3):u.getInterpolation()===Di?p="STEP":p="LINEAR",a.push({input:this.processAccessor(new le(u.times,m)),output:this.processAccessor(new le(u.values,_)),interpolation:p}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let l={name:t.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(t,l),n.animations.push(l),n.animations.length-1}processSkin(t){let e=this.json,n=this.nodeMap,s=e.nodes[n.get(t)],r=t.skeleton;if(r===void 0)return null;let o=t.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new oe;for(let h=0;h<r.bones.length;++h)a.push(n.get(r.bones[h])),c.copy(r.boneInverses[h]),c.multiply(t.bindMatrix).toArray(l,h*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new le(l,16)),joints:a,skeleton:n.get(o)}),s.skin=e.skins.length-1}async processNodeAsync(t){let e=this.json,n=this.options,s=this.nodeMap;e.nodes||(e.nodes=[]);let r={};if(n.trs){let a=t.quaternion.toArray(),l=t.position.toArray(),c=t.scale.toArray();Vr(a,[0,0,0,1])||(r.rotation=a),Vr(l,[0,0,0])||(r.translation=l),Vr(c,[1,1,1])||(r.scale=c)}else t.matrixAutoUpdate&&t.updateMatrix(),Tx(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){let a=await this.processMeshAsync(t);a!==null&&(r.mesh=a)}else t.isCamera&&(r.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let o=e.nodes.push(r)-1;if(s.set(t,o),t.children.length>0){let a=[];for(let l=0,c=t.children.length;l<c;l++){let u=t.children[l];if(u.visible||n.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(t,r)}),o}async processSceneAsync(t){let e=this.json,n=this.options;e.scenes||(e.scenes=[],e.scene=0);let s={};t.name!==""&&(s.name=t.name),e.scenes.push(s);let r=[];for(let o=0,a=t.children.length;o<a;o++){let l=t.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(t,s)}async processObjectsAsync(t){let e=new pi;e.name="AuxScene";for(let n=0;n<t.length;n++)e.children.push(t[n]);await this.processSceneAsync(e)}async processInputAsync(t){let e=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(t)});let n=[];for(let s=0;s<t.length;s++)t[s]instanceof pi?await this.processSceneAsync(t[s]):n.push(t[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<e.animations.length;++s)this.processAnimation(e.animations[s],t[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(t)})}async _invokeAllAsync(t){for(let e=0,n=this.plugins.length;e<n;e++)await t(this.plugins[e])}},Cl=class{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),e.extensions=e.extensions||{},e.extensions[this.name]={light:a.length-1}}},Il=class{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,e){if(!t.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},s[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}},Pl=class{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){let o={index:await n.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};n.applyTextureTransform(o,t.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){let o={index:await n.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),n.applyTextureTransform(o,t.clearcoatNormalMap),r.clearcoatNormalTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Dl=class{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=t.dispersion,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Ll=class{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){let o={index:await n.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};n.applyTextureTransform(o,t.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1],t.iridescenceThicknessMap){let o={index:await n.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};n.applyTextureTransform(o,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Ul=class{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){let o={index:await n.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};n.applyTextureTransform(o,t.transmissionMap),r.transmissionTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Nl=class{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){let o={index:await n.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};n.applyTextureTransform(o,t.thicknessMap),r.thicknessTexture=o}t.attenuationDistance!==1/0&&(r.attenuationDistance=t.attenuationDistance),r.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Fl=class{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Ol=class{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(yx)&&!t.specularIntensityMap&&!t.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.specularIntensityMap){let o={index:await n.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};n.applyTextureTransform(o,t.specularIntensityMap),r.specularTexture=o}if(t.specularColorMap){let o={index:await n.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};n.applyTextureTransform(o,t.specularColorMap),r.specularColorTexture=o}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Bl=class{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.sheenRoughnessMap){let o={index:await n.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};n.applyTextureTransform(o,t.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(t.sheenColorMap){let o={index:await n.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};n.applyTextureTransform(o,t.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},zl=class{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.anisotropyMap){let o={index:await n.processTextureAsync(t.anisotropyMap)};n.applyTextureTransform(o,t.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},kl=class{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Vl=class{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.bumpMap){let o={index:await n.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};n.applyTextureTransform(o,t.bumpMap),r.bumpTexture=o}r.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Hl=class{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;let n=this.writer,s=t,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),l=new oe,c=new Q,u=new Qe,h=new Q;for(let d=0;d<s.count;d++)s.getMatrixAt(d,l),l.decompose(c,u,h),c.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:n.processAccessor(new le(r,3)),ROTATION:n.processAccessor(new le(o,4)),SCALE:n.processAccessor(new le(a,3))};s.instanceColor&&(f._COLOR_0=n.processAccessor(s.instanceColor)),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:f},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};$i.Utils={insertKeyframe:function(i,t){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=t;for(let l=0;l<n;l++)r[l]=0;a=0}else if(t<i.times[0]){if(Math.abs(i.times[0]-t)<.001)return 0;s[0]=t,s.set(i.times,1),r.set(o.evaluate(t),0),r.set(i.values,n),a=0}else if(t>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-t)<.001)return i.times.length-1;s[s.length-1]=t,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(t),i.values.length),a=s.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-t)<.001)return l;if(i.times[l]<t&&i.times[l+1]>t){s.set(i.times.slice(0,l+1),0),s[l+1]=t,s.set(i.times.slice(l+1),l+2),r.set(i.values.slice(0,(l+1)*n),0),r.set(o.evaluate(t),(l+1)*n),r.set(i.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,t){let e=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=ae.parseTrackName(o.name),l=ae.findNode(t,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){e.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(xs)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(n[l.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(c*h.times.length);for(let m=0;m<h.times.length;m++)d[m*c+u]=h.values[m];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,n[l.uuid]=h,e.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=n[l.uuid];for(let d=0;d<h.times.length;d++)h.values[d*c+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let m=this.insertKeyframe(h,o.times[d]);h.values[m*c+u]=o.values[d]}}return i.tracks=e,i},toFloat32BufferAttribute:function(i){let t=new le(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let e=0,n=i.count;e<n;e++)for(let s=0;s<i.itemSize;s++)t.setComponent(e,s,i.getComponent(e,s));return t}};globalThis.houseTypes=new Map;globalThis.registerHouseType=i=>{if(!/^[a-z][a-z0-9-]*$/.test(i.slug)||!Number.isSafeInteger(i.number)||i.number<1||!i.name||typeof i.plan!="function"||![3,4].includes(i.count)||houseTypes.has(i.slug)||[...houseTypes.values()].some(t=>t.number===i.number))throw Error("Invalid or duplicate house type: "+i.slug);houseTypes.set(i.slug,i)};var Rx=[[["Lane cottage",8.8,7.1,"cross"],["Long bungalow",9.7,6.3,"gable"],["Garden studio",8.2,7.7,"shed"],["Pocket courtyard",9.1,6.7,"flat","court"]],[["Hillside ranch",12,8,"saltbox"],["Gabled farmhouse",10,9.7,"cross"],["Patio modern",11.9,7.9,"flat","court"],["Bay cottage",11.8,8.6,"hip","bay"]],[["Ridge retreat",14,10,"gable"],["Courtyard ranch",14.5,9.5,"hip","court"],["Garden craftsman",13.6,10.6,"hip","bay"],["Deep farmhouse",12.8,11.3,"cross"]],[["Orchard lodge",17,11.7,"gable","court"],["Low country estate",17.8,11.4,"saltbox","bay"],["Terrace villa",16.6,12,"hip","bay"],["Hipped homestead",16.4,12.2,"hip","court"]]],Cx=[["Two-story carriage house",13.8,10,"cross","bay","full"],["Two-story terrace villa",15,9.8,"flat","court","terrace"],["Two-story orchard manor",14.6,10.1,"hip",null,"offset"]];registerHouseType({number:1,slug:"suburban",name:"Suburban",count:4,area:i=>i.blocks.reduce((t,e)=>t+(e.name==="Garage"?0:e.w*e.d),0),viable(i){if(!["gable","cross","hip","flat","saltbox","shed"].includes(i.roofForm)||i.roofForm==="shed"&&i.d>8.5||i.w/i.d>1.65||i.d<6||i.garage>i.w*.5)return!1;let t=-i.w/2;for(let[e,n]of i.intervals){if(e-t>10)return!1;t=n}return i.w/2-t>10?!1:i.partitionGuides.every(e=>e.front&&e.back)},exits(i,t){let n=(t[1]-i.d)/2-i.setback>=5&&(i.w*i.d>=90||!!i.yard.shed),s=(t[0]-i.w-i.garage)/2,r=n&&!!i.estateSheds&&s>=2&&Math.sign(i.yard.door)===Math.sign(i.entry);return{backDoor:n,sideDoor:r}},finish(i){for(let t of i.holes)t.kind==="door"&&t.face==="front"&&i.doorStyle==="glass"&&i.w>=12&&(t.motion=i.entry>0?"slide-left":"slide-right"),t.kind==="door"&&t.face!=="front"&&(t.style=t.face==="back"?"glass":"flush"),t.kind==="window"&&(t.room==="bathroom"||t.face==="front"&&i.pictureWindow&&t.w>2)&&(t.style="picture");i.partitionGuides=i.blocks.filter(t=>t.name==="Main"||t.base).map(t=>{function e(n){let s=i.holes.filter(a=>a.block===t.name&&a.face===n).map(a=>[n==="front"?a.u:-a.u,a.w/2]);if(!t.base&&n==="front")for(let[a,l]of i.intervals)s.push([(a+l)/2,(l-a)/2]);let r=[];for(let a=-t.w/2+2.8;a<=t.w/2-2.8;a+=.1)s.every(([l,c])=>Math.abs(a-l)>=c+.15)&&r.push(a);function o(a,l){let c=(t.w/2-a)/l;if(c<2.8-1e-6||c>6)return null;if(l===1)return[];for(let u of r.filter(h=>h-a>=2.8-1e-6&&h-a<=6).sort((h,f)=>Math.abs(h-a-c)-Math.abs(f-a-c))){let h=o(u,l-1);if(h)return[u,...h]}return null}for(let a=Math.floor(t.w/2.8);a>=2;a--){let l=o(-t.w/2,a);if(l)return l}return null}return{block:t.name,front:e("front"),back:e("back")}})},plan({slot:i,random:t,batchRandom:e,seed:n}){function s(z){for(let J=z.length-1;J>0;J--){let k=Math.floor(e()*(J+1));[z[k],z[J]]=[z[J],z[k]]}return z}let r=Math.floor(e()*4294967296),o=()=>{r=r+2654435769|0;let z=Math.imul(r^r>>>16,569420461);return z=Math.imul(z^z>>>15,1935289751),((z^z>>>15)>>>0)/4294967296},a=z=>z[Math.floor(o()*z.length)],l=o()<.5?-1:1,c=o()<.5?-1:1,u=[l,c,-l,-c][i],h=s([["#bdab89","#795748","#dfd7c2","#935747","#635047"],["#90a79b","#53565c","#ded8c8","#9c594c","#415856"],["#c5baa1","#485956","#e0daca","#965642","#475958"],["#7897ab","#454c55","#dfd8c8","#ae8251","#3f525c"],["#bb9780","#605654","#dfd4c0","#4e766f","#4c5657"],["#aaa1a2","#514f52","#ded7c5","#854e4f","#4b525e"]])[i],f=s(["gable","studio","barn"]),d=i===3&&o()<.34,[m,_,p,g,v,y]=a(d?Cx:Rx[i]),x=o(),w=o(),R=i===0&&x<.33?4.35:0,P=!d&&(R||x>.57)?f[0]:null,I=d?[f[0],f[1]]:null,b=d&&o()<.48,A=s(["pergola","canopy","deck","veranda"])[i],T=s([-1,1,-1,1])[i],F=s([!0,!0,!1,!1])[i],O=_+t()*.55,X=p+t()*.5,$=!R&&!b&&w>[.79,.51,.5,.38][i]?i>=2&&O>=13&&w>.7?6.5:3.9:0,N=u*Math.min(O/2-(i===3&&!d?4.85:1.94),O*(.17+t()*(i>=2?.085:.18))),Z=-u*(O/2-2.11);return{fenceStyle:O>=13?n&1?"iron":"cedar":n&1?"rail":"picket",doorStyle:s(["classic","craftsman","flush","plank","glass"])[i],windowStyle:s(["sash","grid","casement","transom"])[i],garageStyle:g==="flat"?"glass":a(["panelled","slatted"]),pictureWindow:i>=2,colors:h,roundWindow:F,parking:$?"garage":"none",setback:R,roofForm:g,upper:y,title:m,estateSheds:I,frontEstateShed:b,yard:{door:T*O*(.09+t()*.05),shed:P,patio:A},w:O,d:X,pitch:.42+t()*.19,entry:N,entryDepth:v==="court"?2.65+t():1.2+t()*1.2,bay:v==="bay"||v==="court"&&i>0?{x:Z,w:3.9,depth:v==="court"?2.8+t():1.3+t()}:null,garage:$,parkingSide:-u,garageDepth:i===3?1.1:.6,dormers:[],chimney:t()>.23,shutters:t()>.28,awning:i===0||t()>.78,porch:i===1||i===3||t()>.67}}});function Ge(i){let t=i>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}var Ix=[["#ffdb8d","#ad5232","#fff1c9","#be4032","#655049"],["#a9d4bd","#505671","#fff5dc","#e65b55","#315768"],["#ffecd2","#984835","#fff9e8","#227577","#36676c"],["#a7c3d7","#39485e","#fff5df","#e4a132","#394e65"],["#e7ac83","#555366","#fff0d1","#397066","#365857"],["#f4da9b","#925036","#fff3d5","#af3426","#655040"]],Px=i=>Math.imul(i,2246822507);function Gl(i){let t=i.holes.slice();for(let e of i.blocks.filter(n=>n.name==="Main"||n.base)){let n=t.filter(c=>c.block===e.name&&c.kind==="window"),s=Math.sign(i.yard.door),r=n.find(c=>c.room==="bathroom")||n.filter(c=>c.face==="back"&&c.u*s>0).sort((c,u)=>s*(u.u-c.u))[0];if(!r)continue;t[t.indexOf(r)]={...r,room:"bathroom",w:1.06,h:.8,y:1.43};let o=Math.sign(r.u),a=o>0?"left":"right",l=n.filter(c=>c.face===a);for(let c of l){let u=3+c.w/2-e.d/2;if(o*c.u>=u)continue;let h=o*u;u+c.w/2+.2<=e.d/2&&t.every(d=>d===c||d.block!==e.name||d.face!==a||Math.abs(d.u-h)>=(c.w+d.w)/2+.4)?t[t.indexOf(c)]={...c,u:h}:t.splice(t.indexOf(c),1)}}return t}function mf(i,t,e,n=0,s=!1){let r=Ge(t+Math.imul(n,2654435761)),o=K=>K[Math.floor(r()*K.length)],a=Ge(t-Px(e)),l=i.plan({random:r,pick:o,slot:e,batchRandom:a,seed:t,noFence:s});if(l.apartments||l.station||l.site||l.shop)return s&&(l.fenceStyle="none"),l;let[c,u,h,f,d]=l.colors||Ix[o(i.palettes||[0,1,2,3,4,5])],{w:m,d:_,entry:p,entryDepth:g,bay:v,garage:y,parkingSide:x}=l,w=y||(l.parking==="none"?0:3.5),R=l.estateSheds||l.rearWing&&l.yard.shed?19:l.setback?17:15,P=[m+w+5,_+(l.roofForm?R:13)];i.exits&&Object.assign(l,i.exits(l,P));let I=-x*w/2,b=_/2,A=[],T=[];function F(K,et,mt,ot,yt,E,V="x"){let at={name:K,x:et,z:mt,w:ot,d:yt,pitch:E,axis:V,h:3.1};return A.push(at),at}function O(K,et,mt,ot="window",yt=1.45){T.push({block:K.name,face:et,u:mt,kind:ot,w:yt,h:ot==="window"?1.26:ot==="garage"?2.4:2.12,y:ot==="window"?.91:0})}let X=F("Main",I,0,m,_,l.pitch),$=F("Entry",I+p,b+g/2,3.35,g,.82,"z");O($,"front",0,"door",1.06);let N=[[p-1.675,p+1.675]];if(v){let K=F("Bay",I+v.x,b+v.depth/2,v.w,v.depth,.57,"z");O(K,"front",0,"window",v.w*.58),N.push([v.x-v.w/2,v.x+v.w/2])}let Z=-m/2;for(let[K,et]of[...N.sort((mt,ot)=>mt[0]-ot[0]),[m/2,m/2]]){let mt=K-Z,ot=Math.max(1,Math.round(mt/4));if(mt>2)for(let yt=0;yt<ot;yt++){let E=Z+mt*(yt+.5)/ot,V=yt===(p<Z?0:ot-1),at=l.pictureWindow?ot===1?2.15:V?2.85:1.8:2.55;O(X,"front",E,"window",Math.min(at,mt/ot-.95))}Z=et}l.backDoor!==!1?O(X,"back",l.yard?.door??.45,"door",.96):O(X,"back",l.yard?.door??.45,"window",1.05);for(let K of[-1,1]){if(l.yard){let mt=K===Math.sign(l.yard.door);O(X,"back",K*m*(mt?.355:.27),"window",mt?1.24:Math.min(3.1,m*.28)),mt&&Object.assign(T.at(-1),{h:.97,y:1.2})}else O(X,"back",K*m*.31,"window",2.05);let et=K===1?"right":"left";y&&K===x||(O(X,et,-_*.29),O(X,et,_*.29),K!==x&&l.sideDoor!==!1&&O(X,et,0,"door",.96))}let z=w?I+x*(m+w)/2:null,J=y?b+l.garageDepth:w?b-4.6:null;if(y){let K=F("Garage",z,J-(_+l.garageDepth)/2,y,_+l.garageDepth,.43,"z");O(K,"front",0,"garage",y-.8),O(K,x===1?"right":"left",0),O(K,"back",0)}if(l.rearWing){let{w:K,depth:et}=l.rearWing,mt=Math.sign(l.yard.door),ot=-mt*(m/2-K/2-.15),yt=F("Rear wing",I-ot,-b-et/2,K,et,.39);for(let E=T.length-1;E>=0;E--){let V=T[E];V.block==="Main"&&V.face==="back"&&Math.abs(V.u-ot)<(V.w+K)/2+.2&&T.splice(E,1)}O(yt,"back",0,"window",Math.min(2.65,K-.7))}if(l.upper){let K=l.upper==="full",et=Math.sign(p),mt=F("Upper floor",I+et*(K?0:m*.11),l.upper==="terrace"?-_*.13:_*.04,m*(K?.93:.68),_*(K?.87:.59),l.pitch);mt.base=3.1,mt.h=2.76;for(let ot of["front","back","left","right"]){let yt=["front","back"].includes(ot)?mt.w:mt.d,E=Math.floor(yt/2.8);for(let V=0;V<E;V++)O(mt,ot,yt*((V+.5)/E-.5),"window",1.3)}}let k={...l,x:I,blocks:A,holes:T,intervals:N,parkX:z,parkZ:J,plot:P,palette:{wall:c,roof:u,trim:h,accent:f,shutter:d},details:[]};if(l.setback){let K=Math.sign(p),et=k.plot[1]/2,mt=-K*(k.plot[0]/2-2.15);k.frontYard={shedX:mt,shedZ:et-2.45}}if(l.estateSheds){let[K,et]=k.plot,mt=[-Math.sign(p),Math.sign(p)];k.sheds=l.estateSheds.map((ot,yt)=>{let E=yt===0&&l.frontEstateShed;return{style:ot,side:mt[yt],x:mt[yt]*(K/2-2.5),z:(E?1:-1)*(et/2-2.6)}})}return l.yard&&(k.holes=Gl(k)),i.finish?.(k,{random:r,pick:o}),s&&(k.fenceStyle="none"),k}var Ga=.4*Math.PI/2;function Wl(i){return i<=0?[i,-.12]:i>=Ga?[.4,-.12-.4-(i-Ga)]:[.4*Math.sin(i/.4),-.12-.4*(1-Math.cos(i/.4))]}function gf(i){return[Wl(-i),...Array.from({length:9},(t,e)=>Wl(Ga*e/8)),Wl(Ga+i+.1)]}var ti=.19,zs=.18,Wa={wall:ti*24,timber:2.8,roof:zs*18,brick:2.4,stone:3.2,plaster:3.7,cement:4.5,aggregate:5.8,metal:2.1,membrane:3.6},Dx={wall:.009,timber:.004,roof:.012,brick:.012,stone:.016,plaster:.003,cement:.004,aggregate:.009,metal:7e-4,membrane:.005},Bs=new Map,Le=i=>Math.max(0,Math.min(1,i)),_f=i=>i*i*(3-2*i);function Xl(i,t,e,n){let s=new Float32Array(i*i),r=Float32Array.from({length:t*e},()=>n()-.5);for(let o=0;o<i;o++){let a=o*e/i,l=Math.floor(a),c=_f(a-l),u=l*t,h=(l+1)%e*t;for(let f=0;f<i;f++){let d=f*t/i,m=Math.floor(d),_=(m+1)%t,p=_f(d-m);s[f+o*i]=((1-p)*r[u+m]+p*r[u+_])*(1-c)+((1-p)*r[h+m]+p*r[h+_])*c}}return s}function Lx(i){let t=i==="wall"||i==="timber",e=i==="roof",n=i==="brick",s=i==="stone",r=i==="metal",o=i==="wall"||e?1024:512,a=Ge(1327+i.charCodeAt(0)*37+i.length),l=Xl(o,5,5,a),c=Xl(o,t?9:31,t?107:31,a),u=Xl(o,t?19:121,t?359:121,a),h=new Uint8ClampedArray(o*o*4),f=new Uint8ClampedArray(o*o*4),d=e?18:n?24:s?12:24,m=e?11:n?10:s?6:1,_=Array.from({length:d*m},()=>a()-.5),p=Array.from({length:d},()=>a()),g=_.map(()=>a()-.5),v=_.map(()=>a()-.5);for(let P=0;P<o;P++)for(let I=0;I<o;I++){let b=I+P*o,A=I/o,T=P/o,F=l[b],O=c[b],X=u[b],$=a()-.5,N=226+F*27+O*15+X*14+$*22,Z=F*8+O*4,z=.5+X*.18+$*.15,J=.89+O*.1,k=-1,K=1,et=0;if(t){let mt=Math.floor(T*d),ot=T*d-mt,yt=Math.abs(A-p[mt]),E=Math.min(yt,1-yt)*Wa[i],V=Le(1-Math.hypot((E-.22)*10,(ot-.46)*5)),at=Math.sin(Math.PI*2*(T*135+O*.62+F*.78+V*.65)),lt=Le((Math.abs(O+X*.34)-.31)*4);if(N=233+F*18+O*26+X*35+$*16+at*5-V*48-lt*25,Z+=lt*14,z=.53+X*.26+at*.07+$*.11,J=.87+lt*.08+X*.074,z-=.27*Le((-X-.24)*5),i==="wall"){k=mt;let tt=Le((ot-.77)/.23);N+=_[mt]*37-54*tt*tt,et=Le(1-Math.abs(ot-.046)*32);let q=Math.max(Le((.009-E)*180),Le((ot-.924)*18));ot<.048&&(N+=14),Math.hypot(E-.032,(ot-.23)*ti)<.006&&(N*=.52),z+=.17*(1-ot)-.58*q+.06*et,K=1-q*.55}else{let tt=Le((-X-.28)*6)*Le((O+.08)*5);K=1-tt*.32,z-=tt*.15,et=Le((X-.27)*5)}}else if(e||n||s){let mt=T*d+(s?X*.032:0),ot=Math.floor(mt),yt=mt-ot,E=(ot+d)%d,V=A*m+E%2*.5+(s?p[E]*.62+O*.066:0);k=E*m+(Math.floor(V)+m)%m;let at=V-Math.floor(V),lt=_[k],tt=Math.min(at,1-at)*Wa[i]/m;if(Z+=lt*10,e){let q=Le((.005-tt)*250),ht=Le((yt-.92)*19);N=217+lt*41+F*26+O*21+X*28+$*43,N-=33*yt**5+24*q+19*ht,yt<.047&&(N+=20),et=Le(1-Math.abs(yt-.045)*25),z=.56+X*.2+$*.16-q*.43-ht*.48+.08*et,K=1-.53*Math.max(q,ht)}else{let q=Math.min(yt,1-yt)*Wa[i]/d,ht=Le((Math.min(tt,q)-.003+X*.004)*(s?92:180));N=(s?154:185)+ht*((s?66:32)+lt*49+O*23)+F*21+X*26+$*28,Z+=(s?2:6)*ht,z=.12+ht*(.55+lt*.14+X*.2)+$*.11,K=.78+.22*ht,n&&(h[4*b+1]=N*(.96-ht*.32),h[4*b+2]=N*(.91-ht*.43))}}else if(i==="aggregate")N=213+F*16+O*16+X*39+$*69,z=.5+X*.28+$*.39,Z*=.42;else if(i==="membrane"){let mt=Le(1-Math.abs(A*4%1-.5)*74);N-=mt*61,z-=mt*.34,K-=mt*.23}else r?(N=245+F*12+O*10+X*11+$*9,z=.5+X*.11+$*.08,J=.47+O*.28+X*.12):i==="plaster"&&(N+=9+X*12,z+=$*.19);k>=0&&(Z+=g[k]*17,J+=_[k]*.062),h[4*b]=N+Z,n||(h[4*b+1]=N+(k<0?0:v[k]*12),h[4*b+2]=N-Z),J+=F*.045+X*.06+$*.032-et*.071,f[4*b]=255*z,f[4*b+1]=255*(r?J:Math.max(.75,Math.min(.95,J))),f[4*b+2]=255*K,f[4*b+3]=h[4*b+3]=255}let y=o-1;for(let P=0;P<o;P++)for(let I=0;I<o;I++){let b=(I+P*o)*4,A=(f[4*((I+3&y)+o*P)]+f[4*((I-3&y)+o*P)]+f[4*(I+o*(P-3&y))]+f[4*(I+o*(P+3&y))])*.25,T=Math.max(0,A-f[b]-14);f[b+2]*=1-Math.min(.35,T*.0028)}function x(P){let I=new Ni(new Uint8Array(P.buffer),o,o);return I.wrapS=I.wrapT=Pn,I.repeat.setScalar(1/Wa[i]),I.generateMipmaps=!0,I.minFilter=hn,I.magFilter=ke,I.anisotropy=4,I.needsUpdate=!0,I}let w=x(h),R=x(f);return w.colorSpace=_e,{map:w,bumpMap:R,bumpScale:Dx[i],roughnessMap:R,roughness:1}}function Qi(i){return Bs.has(i)||Bs.set(i,Lx(i)),Bs.get(i)}function xf(i,t,e){let n=new Gt(t);if(e){if(["roof","accent","stripe"].includes(i)){let{h:s,s:r,l:o}=n.getHSL({});n.setHSL(s,r*.81,o*.92)}return n}if(i==="roof"||i==="accent"||i==="shutter"){let s=n.getHSL({});n.setHSL(s.h,s.s*(i==="roof"?.39:.75),s.l*(i==="roof"?.91:.95))}return n}function Ux(){let t=new Uint8ClampedArray(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=s/256,o=n/256,a=4*(s+256*n),l=Math.min(r,1-r,o,1-o),c=.32+.68*Le(l*23),u=r+.008*Math.sin(o*5+r*21),h=Le((.135-Math.min(u,1-u))*90),f=.68+.24*Math.cos(u*161)+.08*Math.sin(u*302),d=(170+47*o+9*Math.sin(12*r+o))*(1-.29*Le((o-.86)*9));for(let m=0;m<3;m++)t[a+m]=c*(d+h*f*(m===0?143:m===1?98:55));t[a+3]=255}let e=new Ni(new Uint8Array(t.buffer),256,256);return e.generateMipmaps=!0,e.minFilter=hn,e.magFilter=ke,e.colorSpace=_e,e.needsUpdate=!0,e}function yf(){Bs.has("glass")||Bs.set("glass",Ux());let i=Bs.get("glass");return{map:i,emissiveMap:i,roughness:.092,metalness:0,envMapIntensity:1.65}}var ql=new Map,Nx={grass:8,concrete:3.6,pebble:2.2,paver:3.6,flagstone:3.6,cobble:2.8},Fx=["paver","flagstone","pebble","cobble"],vf={stucco:"plaster",wall:"wall",roof:"roof",brick:"brick",stone:"stone",cedar:"timber",wood:"timber",edge:"timber",trim:"timber",accent:"timber",shutter:"timber",panel:"metal",floor:"cement",inside:"timber",joint:"cement",iron:"metal",zinc:"metal",safety:"metal",stripe:"metal"};function Mf(i,t){if(vf[i])return Qi(vf[i]);let e=i==="path"?Fx[t&3]:i==="plot"?"grass":i==="drive"?"concrete":null;if(!e)return{};ql.has(e)||ql.set(e,Ox(e));let n=ql.get(e),s={concrete:.007,grass:.009,pebble:.016,paver:.016,flagstone:.018,cobble:.017}[e];return{map:n,bumpMap:n,bumpScale:s}}function Hr(i){i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     float cavity = texelRoughness.b;
     diffuseColor.rgb *= cavity;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
     reflectedLight.directSpecular *= cavity;
     reflectedLight.indirectSpecular *= cavity;`)}function ei(i,t,e){let n=i*9.71+t*37.39+e*15.13,s=.96+.082*Math.sin(n*13.19),r=.035*Math.sin(n*5.29),o=.027*Math.cos(n*8.37);return[s+r,s+o,s-r]}function Ox(i){let t=document.createElement("canvas"),e=512;t.width=t.height=e;let n=t.getContext("2d"),s=Ge(532+i.length),r=(f,...d)=>{n.fillStyle=f,n.fillRect(...d)},o=f=>"rgba(69,42,40,"+f+")";function a(f,d,m=0){n.beginPath(),f.forEach(([_,p],g)=>g?n.lineTo(_,p):n.moveTo(_,p)),m?(n.strokeStyle=d,n.lineWidth=m,n.stroke()):(n.closePath(),n.fillStyle=d,n.fill())}function l(f,d,m,_,p,g=0){n.fillStyle=p,n.beginPath(),n.ellipse(f,d,m,_,g,0,Math.PI*2),n.fill()}function c(f,d,m,_){for(let p of[0,f<m?e:-e])for(let g of[0,d<m?e:-e])f+p>=-m&&f+p<e+m&&d+g>=-m&&d+g<e+m&&_(f+p,d+g)}if(r("#ffffff",0,0,e,e),i==="paver"||i==="cobble"){let f=i==="cobble",d=e/(f?11:6),m=e/(f?15:10);r("#8f8582",0,0,e,e);for(let _=0;_<Math.round(e/m);_++)for(let p=0;p<Math.round(e/d);p++){let g=(p+_%2*.5)*d,v=_*m,y=o(.02+s()*.23),x=f?6:3;for(let w of g+d>e?[g,g-e]:[g]){let R=[[w+x,v+1],[w+d-x,v+1],[w+d-1,v+x],[w+d-2,v+m-x],[w+d-x,v+m-2],[w+x,v+m-2],[w+1,v+m-x],[w+1,v+x]];a(R,"#fff"),a(R,y),a(R.slice(0,3),"#ffffff80",2)}}}else if(i==="pebble"){r("#b9a998",0,0,e,e);let f=["#fff5df","#ede9e4","#aba197","#dad6cf","#bcbac2","#fff","#d8c3ac"];for(let d=0;d<4700;d++){let m=(d<1400?5:2)+s()*(d<1400?11:5),_=m*(.55+s()*.38),p=s()*Math.PI,g=f[Math.floor(s()*f.length)];c(s()*e,s()*e,m+2,(v,y)=>{l(v,y+1,m+1,_+1,"#85796d",p),l(v,y,m,_,g,p),l(v-m*.18,y-_*.31,m*.42,_*.2,"#ffffff70",p)})}}else if(i==="flagstone"){let _=function(p,g){let[v,y]=m[g%7*7+p%7];return[(p+v*.59)*d,(g+y*.59)*d]},d=e/7;r("#968777",0,0,e,e);let m=Array.from({length:49},()=>[s()-.5,s()-.5]);for(let p=0;p<7;p++)for(let g=0;g<7;g++){let v=[_(p,g),_(p+1,g),_(p+1,g+1),_(p,g+1)],y=(p+.5)*d,x=(g+.5)*d,w=v.flatMap(([P,I],b)=>[v[(b+3)%4],v[(b+1)%4]].map(([A,T])=>{let F=.06+s()*.14;return[(P-y)*(1-F)+(A-y)*F,(I-x)*(1-F)+(T-x)*F]})),R=["#fff9ea","#e0d9ce","#dadce0","#fff","#c9bdb3","#ece7de"][Math.floor(s()*6)];c(y,x,d,(P,I)=>{let b=w.map(([A,T])=>[P+A*.94,I+T*.94]);a(b,R),a(b.slice(0,4),"#ffffffa0",2)})}}else{let f=i==="grass";for(let d=0;d<(f?0:240);d++){let m=s()*58+10,_=m*(.4+s()*.45),p=s()*Math.PI,g=o(.023);c(s()*e,s()*e,m,(v,y)=>l(v,y,m,_,g,p))}for(let d=0;d<(f?2200:1200);d++){let m=s()*e,_=s()*e,p=1+s()*3;f?a([[m-p,_-p],[m,_],[m+p,_-p*1.4]],d%3?"#3b755854":"#fff8bba0",1.2):l(m,_,p,p*.53,o(.04+s()*.17))}}let u=n.getImageData(0,0,e,e);if(i==="grass")for(let f of[4,9,23,57]){let d=Array.from({length:f*f},()=>s()-.5),m=p=>p*p*(3-2*p),_=(p,g)=>d[p%f+g%f*f];for(let p=0;p<e;p++)for(let g=0;g<e;g++){let v=g*f/e,y=p*f/e,x=Math.floor(v),w=Math.floor(y),R=m(v-x),P=m(y-w),I=T=>_(x,T)*(1-R)+_(x+1,T)*R,b=(I(w)*(1-P)+I(w+1)*P)*(f<10?29:14),A=4*(g+p*e);u.data[A]+=b*1.5-5,u.data[A+1]+=b*.7-2,u.data[A+2]-=b*.5}}for(let f=0;f<u.data.length;f+=4){let d=(s()-.5)*(i==="concrete"?34:17);for(let m=0;m<3;m++)u.data[f+m]+=d}n.putImageData(u,0,0);let h=new jn(t);return h.colorSpace=_e,h.wrapS=h.wrapT=Pn,h.repeat.setScalar(1/Nx[i]),h.anisotropy=4,h}function Bx(i,t,e,n){let s=i-t/2,r=i+t/2,o=s-(n.x<i?n.x+n.width/2:-e)-.25,a=(n.x>i?n.x-n.width/2:e)-r-.25;if(Math.min(o,a)>=t/2)return[1,-1].map(h=>({dir:h,start:i-h*t/2,travel:-h*t/2,track:0}));let l=o>a?1:-1,c=Math.max(2,Math.ceil(t/Math.max(o,a))),u=t/c;return Array.from({length:c},(h,f)=>({dir:l,start:i-l*t/2+l*f*u,travel:-l*(f+1)*u,track:f}))}function zx(i,t){return i.station?"concrete":i.apartments?i.apartments.compound?"iron":"none":i.w>=13?t&1?"iron":"cedar":t&1?"rail":"picket"}function ks(i,t,e,n,s,r){let o=i.fenceStyle??zx(i,t);if(o==="none")return{style:o,runs:[],gates:[],leaves:[]};let a=o==="iron",l=o==="cedar",c=o==="picket",u=o==="concrete",h=a||l||u,f=u?1.58:a?1.48:l?1.37:c?.87:.95,d=u?.28:a?.32:l?.18:.14,m=i.plot[0]/2-.24,_=i.plot[1]/2-.24,p=[],g=[],v=[],y=new Qt;y.name="Perimeter",n.add(y);let x=new Qt;x.position.z=_,y.add(x);let w=(N,Z,z,...J)=>{let k=s(Z,z,...J,N);if(["Cedar slat","Picket","Timber rail","Picket rail"].includes(Z)){let{x:K,y:et,z:mt}=k.position;k.userData.tint=ei(K+N.position.x,et,mt+N.position.z+(t&255))}return k.userData.boundary=!0,k};function R(N,Z,z=!1){let J=f+(z?.16:.06),k=d+(z?.05:0);w(N,"Fence post",u?"stucco":a?"stone":l?"iron":c?"trim":"wood",Z,J/2,0,k,J,k),w(N,"Post cap",a?"trim":l?"cedar":"shutter",Z,J+.025,0,k+.065,.07,k+.065),z&&(w(N,"Gate collar",h?"iron":"shutter",Z,J-.12,0,k+.024,.075,k+.024),h&&(w(N,"Gate lantern","gold",Z,J+.16,0,.13,.2,.13),w(N,"Lantern cap","iron",Z,J+.275,0,.21,.04,.21)))}function P(N,Z,z){let J=z-Z,k=(Z+z)/2;if(u)w(N,"Perimeter wall","stucco",k,.74,0,J,1.48,.18),w(N,"Wall base","shutter",k,.14,0,J,.28,.2),w(N,"Wall cap","roof",k,1.525,0,J,.09,.23);else if(a){w(N,"Garden wall","stone",k,.39,0,J,.78,.22),w(N,"Wall footing","shutter",k,.085,0,J,.17,.25),w(N,"Coping","trim",k,.8,0,J,.09,.27);for(let et of[.93,1.37])w(N,"Iron rail","iron",k,et,0,J,.047,.065);let K=Math.ceil(J/.24);for(let et=0;et<K;et++){let mt=Z+J*(et+.5)/K;w(N,"Baluster","iron",mt,1.165,0,.046,.66,.046)}}else if(l){for(let K=0;K<7;K++)w(N,"Cedar slat",K===0||K===5?"wood":"cedar",k,.16+K*.184,0,J,.158,.085);w(N,"Top rail","iron",k,1.33,0,J,.065,.12)}else if(c){for(let et of[.24,.63])w(N,"Picket rail","trim",k,et,-.042,J,.088,.06);let K=Math.max(1,Math.round(J/.235));for(let et=0;et<K;et++){let mt=Z+J*(et+.5)/K,ot=.78+.08*Math.cos((et+.5)*Math.PI*2/K);w(N,"Picket","trim",mt,ot/2+.035,.01,.128,ot-.07,.055)}}else for(let K of[.23,.53,.83])w(N,"Timber rail",K===.83?"shutter":"cedar",k,K,0,J,.145,.086)}function I(N,Z,z,J,k,K){if(!(J<=0))if(r){let ot=function(yt,E,V){b(N+et*yt,Z+mt*yt,Math.atan2(-E[1],E[0]),V,!1,!1)},et=Math.round(Math.cos(z)),mt=-Math.round(Math.sin(z));for(let[yt,E]of r.fence([N,Z],[et,mt],J,ot))b(N+yt*et,Z+yt*mt,z,E-yt,yt>0||k,E<J||K)}else b(N,Z,z,J,k,K)}function b(N,Z,z,J,k,K){let et=new Qt;et.position.set(N,0,Z),et.rotation.y=z,y.add(et);let mt=Math.max(1,Math.ceil(J/(h?2.65:2.15)));for(let E=0;E<=mt;E++){let V=J*E/mt;(E===0?k:E!==mt||K)&&R(et,V),E<mt&&P(et,V,J*(E+1)/mt)}let ot=Math.round(Math.cos(z))*J,yt=-Math.round(Math.sin(z))*J;g.push([N,Z,N+ot,Z+yt,d])}function A(N,Z,z){let J=N==="driveway",k=J&&!i.station,K=k?Bx(Z,z,m,T.find(V=>V.kind==="walk")):(J?[1,-1]:[Math.sign(i.entry)||1]).map(V=>({dir:V,start:Z-V*z/2})),et=z/K.length,mt=.062,ot=d/2+.105,yt=k?K.at(-1).track*mt:0,E={kind:N,x:Z,z:k?_-ot-yt/2:_,width:z,open:!1,leaves:K.length,depth:k?yt+.08:.11};p.push(E);for(let V of[-1,1])R(x,Z+V*(z+d+.05)/2,!0);for(let{dir:V,start:at,travel:lt,track:tt}of K){let q=new Qt;q.name=N+" gate",q.position.set(at,0,_),q.userData={gate:E,dir:V,w:et,h:f+.12,t:0},y.add(q),v.push(q);let ht=k?.28:1,U=(Y,xt,At,gt,St,Et,bt,L)=>w(q,Y,xt,V*At,gt,St*ht,Et,bt,L*ht),_t=h?"iron":c?"shutter":"wood";if(k){let Y=-ot-tt*mt;q.position.z+=Y,q.userData.slideDistance=lt,w(x,"Gate track",_t,at+(V*et+lt)/2,.015,Y,et+Math.abs(lt),.024,.042);for(let xt of[.064,et-.064])U("Gate roller",_t,xt,.059,0,.11,.064,.15)}let ct=f-.11;for(let Y of[.064,et-.064])U("Gate stile",_t,Y,(ct+.16)/2,0,.074,ct,.09);for(let Y of[.19,ct])U("Gate rail",_t,et/2,Y,-.015,et-.066,.083,.095);if(u){for(let Y=0;Y<3;Y++)U("Gate bar",Y===2?"accent":"zinc",et/2,.48+Y*.34,0,et-.12,.13,.078);U("Reflector","line",et/2,1.16,.044,.34,.075,.014)}else if(l)for(let Y=0;Y<6;Y++)U("Cedar gate","cedar",et/2,.32+Y*.165,.018,et-.19,.137,.065);else if(a||c){let Y=Math.ceil(et/(a?.21:.19));for(let xt=0;xt<Y;xt++){let At=(xt+.5)/Y,gt=.11+(et-.22)*At,St=k?(at+V*gt-Z)/z+.5:At,Et=Math.sin(St*Math.PI)*.16,bt=f+Et;U("Gate upright",a?"iron":"trim",gt,(bt+.09)/2,.046,a?.05:.112,bt-.09,.05),a&&(U("Brass detail","gold",gt,ct-.18,.047,.072,.072,.072).rotation.z=Math.PI/4)}}else{U("Gate rail","cedar",et/2,.5,0,et-.15,.12,.06);let Y=et-.21,xt=ct-.19;U("Gate brace","shutter",et/2,(ct+.19)/2,.07,Math.hypot(Y,xt),.085,.055).rotation.z=V*Math.atan2(xt,Y)}(!yt||tt===K.length-1)&&U("Latch",h?"gold":"iron",et-.105,ct-.095,.098,.12,.085,.07)}}let T=i.station?[...i.station.entrances]:[{kind:"walk",x:e.pathEdge[0],width:i.apartments?1.98:1.56}];!i.station&&e.drivewayEdge&&T.push({kind:"driveway",x:e.drivewayEdge[0],width:i.apartments?i.parking==="front"?5.6:3.98:i.garage?i.garage-.34:3.2});let F=i.station?.flow;F?.version===2&&i.station.gated&&T.push(...F.exits);let O=F?.through?F.exits:[],X=-m;for(let{x:N,width:Z}of[...O].sort((z,J)=>z.x-J.x))I(X,-_,0,N-Z/2-X,!0,!0),X=N+Z/2;I(X,-_,0,m-X,!0,!0);for(let N of[-m,m])I(N,-_,-Math.PI/2,2*_,!1,!0);if(i.station&&!i.station.gated)return{style:o,runs:g,gates:p,leaves:v};let $=-m;for(let{kind:N,x:Z,width:z}of T.sort((J,k)=>J.x-k.x))I($,_,0,Z-z/2-$,!1,!1),A(N,Z,z),$=Z+z/2;return I($,_,0,m-$,!1,!1),{style:o,runs:g,gates:p,leaves:v}}function bf(i,t,{root:e,box:n,slab:s,face:r,world:o}){let{parking:a,parkX:l,parkZ:c,plot:[u,h],x:f,z:d,w:m,d:_,entry:p}=i,{bays:g,side:v}=i.apartments,y=h/2,x=d+_/2,w=d-_/2,R=f+p;t.frontDoor=[R,x],t.pathEdge=[R,y],l!==null&&(t.parkingEntrance=[l,c],t.drivewayEdge=[l,y]);let P=!1,I=ks(i,0,t,e,n,o);function b(...T){let F=n(...T);return F.userData.landscape=!0,F.userData.underground=P,F}function A(T,F,O,X){s("Drive","drive",T,(F+O)/2,X,O-F,.004).userData.underground=P}if(s("Walk","path",R,(x+y)/2,1.78,y-x,.012),!o&&a!=="basement"&&s("Lawn","plot",0,0,u,h,-.02),a==="side"||a==="back"){let T=a==="back"?-v:v,F=f+T*(m/2+(a==="back"?1.04:.55)),O=x+1.61,X=a==="back"?w-1.38:w-.15;s("Walk","path",F,(X+O+.45)/2,.9,O+.45-X,.012);let $=R+T*.89,N=F-T*.45;s("Walk","path",($+N)/2,O,Math.abs(N-$),.9,.012),a==="back"&&s("Walk","path",F-T*.495,w-.96,.09,.84,.012)}if(a==="front"&&A(l,c,y,5.45),a==="side"){let T=f+v*(m/2+1.05),F=l+v*2.9;A((T+F)/2,w-.6,x+.6,Math.abs(F-T)),A(l,x+.6,y,3.65)}if(a==="back"){let T=f-v*(m/2+.5),F=l+v*1.85;A((T+F)/2,w-11.9,w-.65,Math.abs(F-T)),A(l,w-.65,y,3.7)}if(a==="basement"){let $=function(et,mt,ot,yt){let E=(et+ot)/2,V=(mt+yt)/2;s("Lawn","plot",E,V,ot-et,yt-mt,-.02),b("Basement soffit","drive",E,-.13,V,ot-et,.18,yt-mt)},T=y-2.5,F=c-6.35,O=2.75,X=w+4.2,N=v>0?-u/2:l+1.85,Z=v>0?l-1.85:u/2;$(N,-y,R-1.4,y),$(R+1.4,-y,Z,y),$(R-1.4,-y,R+1.4,w),$(R-1.4,X,R+1.4,y),$(Math.min(l+v*1.85,v*u/2),-y,Math.max(l+v*1.85,v*u/2),y),$(l-1.85,-y,l+1.85,F),$(l-1.85,T,l+1.85,y),b("Plot base","stone",0,-1.43,y-.07,u,2.81,.14),b("Plot base","stone",0,-1.43,-y+.07,u,2.81,.14);for(let et of[-1,1])b("Plot base","stone",et*(u/2-.07),-1.43,0,.14,2.81,h);P=!0,A(l,T,y,3.7);let z=r("Ramp","drive",[[l-1.85,.004,T],[l+1.85,.004,T],[l+1.85,-O,c],[l-1.85,-O,c]]);z.userData.projection="driveway",z.userData.underground=!0,s("Drive","drive",l,(c+F)/2,3.7,c-F,-O).userData.underground=!0;let J=l-v*1.85,k=f-v*m/2,K=s("Basement","drive",(J+k)/2,(F+x)/2,Math.abs(J-k),x-F,-O);K.userData.landscape=!0,K.userData.underground=!0;for(let et of[-1,1]){let mt=l+et*1.92,ot=et===v?F:c;b("Retaining wall","stucco",mt,-1.36,(T+ot)/2,.15,2.8,T-ot),b("Guard curb","stone",mt,.18,(T+F)/2,.22,.36,T-F);for(let yt of[.62,1.06])b("Ramp rail","iron",mt,yt,(T+F)/2,.07,.06,T-F);for(let yt=0;yt<=13;yt++)b("Guard post","iron",mt,.69,T-(T-F)*yt/13,.06,.78,.06)}b("Garage end wall","stucco",(l+v*1.95+k)/2,-1.38,F,Math.abs(l+v*1.95-k),2.75,.16),b("Ramp barrier","stone",l,.51,F,4.01,1.05,.18),b("Garage wall","stucco",k,-1.39,(F+x)/2,.16,2.75,x-F),b("Garage wall","stucco",(J+k)/2,-1.39,x,Math.abs(J-k),2.75,.16);for(let et=0;et<3;et++){let mt=l+v*(.9-et*.78);for(let ot of[-1,1]){let yt=b("Turn marker","line",mt,-O+.018,c-3+ot*.25,.61,.025,.15);yt.rotation.y=-v*ot*.78}}for(let et of[-1,1]){let mt=R+et*1.88,ot=et===v?J:k;b("Store room","stone",(mt+ot)/2,-1.49,w+3.3,Math.abs(mt-ot),2.53,.15),b("Store return","stone",mt,-1.49,w+(_+3.3)/2,.15,2.53,_-3.3),b("Store door","shutter",mt-et*.08,-1.66,x-1.8,.12,2.18,1.26),b("Garage light","gold",R+et*4.7,-.26,w-5,.32,.065,2.4),b("Garage column","stone",R+et*1.66,-1.46,w,.32,2.58,.32)}for(let et=1;et<17;et++){let mt=.004-(.004+O)*et/17;b("Traction strip","zinc",l,mt+.012,T-et,3.56,.018,.075).rotation.x=-.16}for(let et of[-1,1]){let mt=b("Ramp arrow","line",l+et*.22,.014,T+.85,.12,.016,.78);mt.rotation.y=et*.65}for(let et=-5;et<=5;et++)b("Drain grate","iron",l+et*.31,-O+.01,c,.265,.02,.24)}for(let T of g){let Z=function(z,J,k,K,et,mt,ot=.016){return b(z,J,F+(X?K*N:k),$+.01+ot/2,O+(X?k:K*N),X?mt:et,ot,X?et:mt)},{x:F,z:O,across:X,y:$}=T,N=X?-v:a==="basement"?1:-1;for(let z of[-1,1])Z("Parking stripe","line",z*1.3,0,.048,5.08);Z("Wheel stop","stone",0,1.86,1.74,.17,.135)}P=!1;for(let T of[-1,1]){let F=f+T*(m/2-2.16);b("Planter","stone",F,.205,x+.66,3.16,.41,.82),b("Gravel","plot",F,.413,x+.66,3,.015,.69);for(let O of[-1,1])b("Stone rim","stone",F,.44,x+.66+O*.375,3.18,.08,.09)}return I}function Sf(i,t,e){let{box:n,wall:s,slab:r,profileRoof:o,drain:a}=e,{x:l,z:c,w:u,d:h,entry:f,roofForm:d,blocks:m}=i,{height:_,core:p,premium:g,style:v,storey:y}=i.apartments,x=c+h/2,w=c-h/2,R=l+f,P=bf(i,t,e),I=d==="terrace",b={...m[0],h:_},A=g?"trim":"shutter";function T(z,J,k,K,et,mt,ot,yt){let E=n(z,J,k,K,et,mt,ot,yt);return E.userData.landscape=!0,E}function F(z,J){let k=l+z.u,K=v===3?3.85:v===2?3.48:3.05,et=g?1.47:1.09,mt=x+et-.08;n("Balcony floor","trim",k,J-.065,x+et/2,K,.19,et),T("Balcony fascia",v===3?"shutter":"stone",k,J-.055,mt+.084,K,.12,.048),T("Balcony nosing","zinc",k,J+.012,mt+.08,K+.035,.039,.085),T("Rail cap",g?"cedar":"zinc",k,J+1.124,mt,K-.05,.046,.088);for(let ot of[-1,1]){let yt=k+ot*(K/2-.21);T("Balcony bracket","iron",yt,J-.198,x+et*.42,.093,.082,et*.84),T("Bracket return","iron",yt,J-.35,x+.26,.08,.072,.627).rotation.x=-.56,T("Railing foot","iron",k+ot*(K/2-.075),J+.055,mt,.123,.066,.13)}for(let ot of[.16,1.08]){T("Handrail","iron",k,J+ot,mt,K-.09,.06,.06);for(let yt of[-1,1])T("Return rail","iron",k+yt*(K/2-.075),J+ot,(mt+x)/2,.055,.06,et-.08)}for(let ot of[-1,1])for(let yt=0;yt<7;yt++)T("Baluster","iron",k+ot*(K/2-.075),J+.57,mt-yt*(et-.1)/7,.044,1.04,.044);if(v===3){T("Privacy panel","shutter",k,J+.56,mt,K-.12,.87,.075);for(let ot=-8;ot<=8;ot++)T("Screen rib","cedar",k+ot*.21,J+.56,mt+.065,.095,.84,.058)}else{let ot=Math.ceil(K/.16);for(let yt=0;yt<=ot;yt++)T("Baluster","iron",k+(yt/ot-.5)*(K-.15),J+.57,mt,.037,1.04,.037)}if(g){let ot=k+Math.sign(z.u)*.92;T("Flower box","accent",ot,.83+J,mt+.125,1.08,.23,.26),T("Box liner","inside",ot,.947+J,mt+.125,.99,.01,.19);for(let yt of[-1,1])T("Box strap","iron",ot+yt*.36,.83+J,mt+.26,.036,.24,.025)}}let O=2.8,X=w+4.2;function $(z){if(z===0&&i.parking!=="basement"){r("Floor","inside",l,c,u,h,0);return}let J=z===0?"Floor":"Upper floor",k=z===_?"drive":"inside";for(let K of[-1,1]){let et=l+K*u/2,mt=R+K*O/2;r(J,k,(et+mt)/2,c,Math.abs(et-mt),h,z)}r(J,k,R,(X+x)/2,O,x-X,z)}function N(z,J){for(let k=0;k<9;k++){let K=J/18;for(let et of[-1,1]){let mt=et===-1?k:17-k;T("Stair tread","floor",R+et*.69,z+(mt+.5)*K,X-(k+.5)*.3,1.34,K,.3)}}T("Half landing","floor",R,z+J/2-.09,w+.75,O,.18,1.5);for(let k of[-1,1]){let K=T("Stair rail","iron",R+k*.046,z+J*(k<0?.25:.75)+.93,X-1.35,.055,.055,Math.hypot(2.7,J/2));K.rotation.x=-k*Math.atan2(J/2,2.7);for(let et=0;et<=4;et++)T("Newel","iron",R+k*.046,z+J*(k<0?et/8:1-et/8)+.46,X-et*.675,.053,.94,.053)}}for(let z of m){for(let k of["front","back","left","right"])s(z,k);$(z.base),(z.base+y<_-.01||I)&&N(z.base,y);for(let k of[-1,1]){let K=R+k*p/2;for(let[et,mt]of[[w,w+4.9],[w+5.95,x]])T("Party wall","stucco",K,z.base+y/2,(et+mt)/2,.15,y,mt-et);T("Unit lintel","stucco",K,z.base+2.65,w+5.425,.15,.9,1.05),T("Flat entrance","wood",K,z.base+1.1,w+5.425,.08,2.2,1.05),T("Unit handle","gold",K-k*.08,z.base+1,w+5.75,.1,.08,.12)}let J=z.base;if(J>0)for(let k of i.holes.filter(K=>K.block===z.name&&K.room==="balcony"))F(k,J);for(let k of[-1,1]){let K=R+k*(p/2-.18);if(v===2){let et=i.holes.find(ot=>ot.block===z.name&&ot.face==="front"&&ot.u*k>1&&["hall","balcony"].includes(ot.room)),mt=l+et.u+k*1.79;T("Balcony fin","trim",mt,J+y/2,x+.73,.15,y,1.49),T("Fin reveal","cedar",mt,J+y/2,x+1.49,.1,y,.035)}if(T("Portal pier",v===3?"cedar":A,K,J+y/2,x+.12,.33,y,.27),T("Floor course",A,l,J+.055,c+k*h/2,u+.16,.14,.17),T("Side course",A,l+k*u/2,J+.055,c,.17,.14,h),g){let et=l+k*(u/2-.36);T("Corner pilaster","shutter",et,J+y/2,x+.072,.24,y,.16),T("Window shade","trim",et-k*1.03,J+2.55,x+.27,2,.11,.6),T("Side shade","trim",l+k*(u/2+.24),J+2.55,c+h/2-2.36,.5,.1,1.76)}}if(T("Spandrel","shutter",R,J+2.82,x+.04,p-.5,.54,.115),T("Spandrel flashing","zinc",R,J+2.57,x+.124,p-.33,.042,.098),v===3)for(let k=-4;k<=4;k++)T("Timber strip","cedar",R+k*.29,J+2.82,x+.12,.098,.54,.08)}if(i.parking==="basement"){let z=e.root.children.length;N(-2.75,2.75);for(let J of e.root.children.slice(z))J.userData.underground=!0}let Z=v===0?1.07:1.68;n("Lobby canopy","shutter",R,2.59,x+Z/2,p+.12,.19,Z),T("Canopy lip","trim",R,2.59,x+Z,p+.13,.085,.048),T("Entrance strip light","gold",R,2.49,x+Z-.17,p-.55,.026,.093);for(let z of[-1,1])T("Sconce","iron",R+z*1.07,1.82,x+.08,.18,.48,.165),T("Entry light","gold",R+z*1.07,1.82,x+.18,.135,.36,.065),g&&T("Canopy support","shutter",R+z*1.64,1.27,x+Z-.16,.14,2.54,.14);if(!I)o(b,d),r("Ceiling","light",l,c,u,h,_-.01);else{$(_);for(let J of[-1,1])n("Parapet","trim",l,_+.51,c+J*h/2,u+.18,1.02,.18),n("Parapet","trim",l+J*u/2,_+.51,c,.18,1.02,h),T("Coping","membrane",l,_+1.04,c+J*h/2,u+.3,.095,.28),T("Coping","membrane",l+J*u/2,_+1.04,c,.28,.095,h),T("Parapet flashing","zinc",l,_+.938,c+J*(h/2+.093),u+.18,.043,.04),T("Parapet flashing","zinc",l+J*(u/2+.093),_+.938,c,.04,.043,h),T("Stair enclosure","stucco",R+J*1.65,_+1.23,w+2.85,.13,2.46,5.7),T("Stair return","stucco",R+J*1.11,_+1.23,w+5.7,1.12,2.46,.14);T("Stair enclosure","stucco",R,_+1.23,w,3.3,2.46,.14),T("Terrace door","accent",R,_+1.08,w+5.7,1.12,2.16,.09),T("Door handle","gold",R+.42,_+1,w+5.81,.08,.09,.14),T("Headwall","stucco",R,_+2.31,w+5.7,1.12,.3,.14),T("Stair cap","membrane",R,_+2.5,w+2.85,3.72,.18,6.1);let z=l+u*.285;if(g){for(let J of[-1,1])for(let k of[-1,1])T("Pergola post","cedar",z+2*J,_+1.21,c+1.73*k,.14,2.42,.14);for(let J of[-1,1])T("Pergola beam","cedar",z,_+2.45,c+1.73*J,4.48,.18,.19);for(let J=-6;J<=6;J++)T("Pergola slat","cedar",z+J*.355,_+2.61,c,.17,.14,4.16)}for(let J of[-1,1]){T("Seat","cedar",z,_+.44,c+J*1.16,2.7,.11,.53);for(let k of[-1,1])T("Seat base","stone",z+k,_+.19,c+J*1.16,.22,.38,.44);T("Roof planter","stone",l-u*.31,_+.28,c+J*2.23,3.4,.56,.92),T("Gravel","plot",l-u*.31,_+.566,c+J*2.23,3.24,.02,.76);for(let k of[-1,1])T("Stone rim","stone",l-u*.31,_+.59,c+J*2.23+k*.42,3.42,.08,.09)}}for(let z of["front","back"])if(a(b,z,-u/2,0),a(b,z,0,u/2,0,!0),I)for(let J of[-1,1])T("Scupper","zinc",l+J*(u/2-.18),_+.04,c+(z==="front"?1:-1)*(h/2+.16),.21,.17,.38);if(d==="hip")for(let z of["left","right"])a(b,z,-h/2,h/2);return P}var kx={A:[[[0,0],[.5,1],[1,0]],[[.2,.39],[.8,.39]]],E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.8,.5]]],I:[[[.5,0],[.5,1]]],L:[[[0,1],[0,0],[1,0]]],M:[[[0,0],[0,1],[.5,.35],[1,1],[1,0]]],N:[[[0,0],[0,1],[1,0],[1,1]]],O:[Array.from({length:21},(i,t)=>[.5+.5*Math.cos(t*Math.PI/10),.5+.5*Math.sin(t*Math.PI/10)])],R:[[[0,0],[0,1],[.74,1],[1,.83],[1,.63],[.74,.5],[0,.5]],[[.5,.5],[1,0]]],S:[[[1,.87],[.8,1],[.2,1],[0,.84],[0,.65],[.2,.54],[.8,.46],[1,.35],[1,.16],[.8,0],[.2,0],[0,.13]]],U:[[[0,1],[0,.22],[.18,.04],[.5,0],[.82,.04],[1,.22],[1,1]]]};function Xa(i,t,e,n,s,r,o){function a(u,h,f,d,m,_){for(let p=1;p<u.length;p++){let[g,v]=u[p-1],[y,x]=u[p],w=(y-g)*d,R=(x-v)*m;i("Inlay",o,h+(g+y)*d/2,f+(v+x)*m/2,s,Math.hypot(w,R)+.006,_,.034).rotation.z=Math.atan2(R,w)}}let l=e-(t.length-1)*r*.59+r*.28;for(let[u,h]of[...t.toUpperCase()].entries())for(let f of kx[h])a(f,l+u*r*1.18,n-r/2,r*.72,r,r*.083);let c=l-r*1.15;if(t==="Muse"){a([[-.66,0],[0,.64],[.66,0],[0,-.64],[-.66,0]],c,n,r,r,.022),a([[0,-.64],[0,.64]],c,n,r,r,.019);return}if(t==="Lune"){let u=(h,f)=>Array.from({length:17},(d,m)=>{let _=Math.PI*(h+(f-h)*m/16);return[.58*Math.cos(_),.58*Math.sin(_)]});a(u(.36,1.64),c,n,r,r,.045),a(u(.64,1.36),c+r*.49,n,r,r,.027);return}if(t==="Iris"){for(let u of[-1,1])a([[0,-.55],[.6*u,.1],[.57*u,.45],[0,0],[0,.69]],c,n,r,r,.023);return}for(let u of[[[-1,.24],[-.58,.7],[.58,.7],[1,.24],[0,-.78],[-1,.24],[1,.24]],[[-.43,.24],[0,.7],[.43,.24],[0,-.78],[-.43,.24]]])a(u,c,n,r*.6,r*.72,.022)}function wf(i,{root:t,box:e,slab:n,face:s,mats:r,doors:o,anchors:a,world:l}){let{w:c,d:u,z:h,entry:f,shop:d,plot:[m,_]}=i,{style:p,panels:g,flutes:v}=d,{h:y}=i.blocks[0],x=h+u/2,w=h-u/2,R=-c/2,P=c/2,[I,b,...A]=i.holes,T=i.floorPlans[0],F=T.doors[0],[O,,X,$]=T.rooms[1].rect,N=y+.15,Z=(ot,yt,E,V,at,lt,tt,q)=>e(ot,yt,E,V,x+at,lt,tt,q),z="gold";r.gold.metalness=.36,r.gold.roughness=.31,r.clearGlass.opacity=.18,r.floor.color.set("#e3d7cb"),r.floor.roughness=.39,a.frontDoor=[f,x],a.pathEdge=[f,_/2],a.backDoor=[-b.u,w],l||n("Lawn","plot",0,0,m,_,-.018),n("Floor","floor",0,h,c,u,.024),n("Walk","drive",0,(x+_/2)/2,m,_/2-x,.011),n("Walk","drive",0,(w-_/2)/2,m,w+_/2,.011);for(let ot of[-1,1])n("Walk","drive",ot*(m+c)/4,h,(m-c)/2,u,.011),e("Solid return","stucco",ot*(c/2-.09),y/2,h-.01,.18,y,u-.34),e("Skirting","stone",ot*(c/2-.08),.145,h,.2,.29,u);let J=Math.ceil(m/1.1);for(let ot=1;ot<J;ot++)n("Paver seam","joint",m*(ot/J-.5),(x+_/2)/2,.012,_/2-x,.013);function k(ot,yt,E,V,at,lt=!1,tt=!1){let q=new Qt;q.name=ot,q.position.set(yt+(tt?1:-1)*V/2,0,E),tt&&(q.rotation.y=Math.PI),q.userData={open:!1,t:0,w:V,h:at},t.add(q),o.push(q);let ht=(U,_t,ct,Y,xt,At,gt,St)=>e(U,_t,ct,Y,xt,At,gt,St,q);if(lt){q.userData.automatic=!0,q.userData.slideDistance=f<0?V:-V,ht("Sliding glass","clearGlass",V/2,at/2,0,V-.075,at-.09,.012).castShadow=!1;for(let U of[.025,V-.025])ht("Edge rail","accent",U,at/2,0,.05,at,.052);for(let U of[.065,at-.045])ht("Shoe","accent",V/2,U,0,V,.09,.056);for(let U of[.88,.94])ht("Visibility band","trim",V/2,U,.009,V-.1,.019,.003)}else{ht("Flush panel","accent",V/2,at/2+.012,0,V-.012,at-.024,.064);for(let U of[-1,1])ht("Lock plate","iron",V-.13,1.01,U*.041,.078,.21,.02),ht("Lever",z,V-.18,1.02,U*.079,.16,.032,.06)}}function K(ot,yt,E,V,at,lt,tt){let q=V-at/2,ht=V+at/2;e("Wall",tt,(ot+q)/2,y/2,E,q-ot,y,.16),e("Wall",tt,(yt+ht)/2,y/2,E,yt-ht,y,.16),e("Lintel",tt,V,(lt+y)/2,E,at,y-lt,.16);for(let U of[q,ht])e("Jamb","trim",U,lt/2,E,.053,lt,.21);e("Head","trim",V,lt+.025,E,at+.05,.06,.21)}if(K(R,P,w+.08,-b.u,b.w,b.h,"stucco"),k("Rear door",-b.u,w+.08,b.w,b.h,!1,!0),e("Service hood","roof",-b.u,b.h+.19,w-.2,1.31,.082,.49),K(O,X,$,F.x,F.w,2.12,"trim"),k("Staff door",F.x,$,F.w,2.12),X<P||O>R){let ot=X<P?X:O;e("Staff return","trim",ot,y/2,(w+$)/2,.16,y,$-w)}let et=R;for(let ot of[I,...A].sort((yt,E)=>yt.u-E.u)){let yt=ot.u-ot.w/2,E=ot.u+ot.w/2,V=ot.y+ot.h;Z("Pier","stucco",(et+yt)/2,y/2,-.09,yt-et,y,.18),Z("Spandrel","stucco",ot.u,(V+y)/2,-.09,ot.w,y-V,.18),et=E;for(let tt of[yt,E])Z("Reveal","accent",tt,V/2,-.046,.065,V,.137);if(ot===I)continue;Z("Dado","stone",ot.u,ot.y/2,-.08,ot.w,ot.y,.22),Z("Sill",z,ot.u,ot.y,.01,ot.w+.06,.045,.14),Z("Head","accent",ot.u,V,-.04,ot.w,.06,.12);let at=s("Show window","clearGlass",[[yt,ot.y,x-.048],[E,ot.y,x-.048],[E,V,x-.048],[yt,V,x-.048]]);at.castShadow=!1;let lt=ot.w>2?g:1;for(let tt=1;tt<lt;tt++){let q=yt+tt*ot.w/lt;Z("Mullion","accent",q,(ot.y+V)/2,-.04,.05,ot.h,.09),Z("Brass fillet",z,q,(ot.y+V)/2,.008,.014,ot.h,.009)}}Z("Pier","stucco",(et+P)/2,y/2,-.09,P-et,y,.18),k("Automatic entrance",f,x-.25,I.w,I.h,!0),Z("Door motor","accent",f,2.39,.025,I.w+.13,.14,.136),Z("Sensor","iron",f,2.38,.106,.16,.061,.045),Z("Threshold",z,f,.028,-.115,I.w,.02,.35),e("Ceiling","trim",0,y+.052,h,c,.104,u),n("Roof skin","membrane",0,h,c,u,N);for(let ot of[-1,1]){e("Parapet","stucco",ot*(c/2-.085),N+.064,h,.17,.22,u),e("Coping","roof",ot*(c/2-.085),N+.19,h,.22,.045,u+.04),e("Parapet","stucco",0,N+.064,h+ot*(u/2-.085),c-.34,.22,.17),e("Coping","roof",0,N+.19,h+ot*(u/2-.085),c-.35,.045,.22);let yt=ot*(c/2-.28);e("Downpipe","zinc",yt,N/2,w-.06,.078,N,.085),e("Outlet","roof",yt,N-.03,w-.064,.16,.19,.16);for(let E of[.36,N-.39])e("Band","iron",yt,E,w-.055,.102,.038,.116)}let mt=(ot,yt,E)=>{for(let V=0;V<v;V++)Z("Fluting","trim",ot+yt*((V+.5)/v-.5),E/2,.063,yt/v*.51,E,.108)};if(p==="Ora"){let ot=A[0],yt=ot.w/g;for(let E=0;E<g;E++){let V=ot.u-ot.w/2+(E+.5)*yt;for(let at=0;at<24;at++){let lt=_t=>[V-yt/2*Math.cos(Math.PI*_t/24),1.93+.57*Math.sin(Math.PI*_t/24)],[tt,q]=lt(at),[ht,U]=lt(at+1);s("Arched spandrel","stucco",[[tt,q,x+.024],[ht,U,x+.024],[ht,2.53,x+.024],[tt,2.53,x+.024]]),Z("Arch bead",z,(tt+ht)/2,(q+U)/2,.042,Math.hypot(ht-tt,U-q)+.008,.048,.046).rotation.z=Math.atan2(U-q,ht-tt)}}Z("Shop awning","trim",f,2.55,.32,2.06,.108,.73),Z("Cornice",z,0,N+.08,.06,c+.06,.053,.16),mt(R+.31,.44,2.53),Xa(e,p,0,2.92,x+.045,.34,"accent")}else if(p==="Muse"){for(let ot=0;ot<3;ot++){let yt=c-1.35*ot;Z("Parapet","stucco",0,N+.14*ot,.035,yt,.26,.23),Z("Cap",z,0,N+.134+.14*ot,.046,yt+.04,.033,.26)}for(let ot of[-1,1])mt(ot*(c/2-.2),.34,N);Z("Canopy","accent",0,2.55,.23,c-.48,.105,.57),Z("Ribbon",z,0,2.54,.52,c-.48,.026,.022),Xa(e,p,0,2.96,x+.166,.37,"accent")}else if(p==="Lune"){let ot=v*3;for(let yt=0;yt<ot;yt++){let E=(c-.4)*((yt+.5)/ot-.5),V=(c-.4)/ot;Z("Canvas",yt%2?"trim":"stucco",E,2.62,.36,V,.064,.82).rotation.x=.24,Z("Hem",yt%2?"trim":"stucco",E,2.465,.75,V,.123,.044)}Z("Cornice","trim",0,N+.025,.07,c+.08,.17,.24),Z("Pinstripe",z,0,N-.064,.08,c+.08,.027,.244),Xa(e,p,.4,2.98,x+.04,.32,"accent")}else{let ot=I.w+.39;for(let E of[-1,1])Z("Portal","accent",f+E*(ot/2-.076),N/2+.2,.19,.152,N+.4,.46);Z("Portal","accent",f,N+.32,.19,ot,.16,.46),Z("Brand board","accent",f,(N+2.43)/2,.19,ot-.29,N-2.02,.42),Xa(e,p,f,(N+2.6)/2,x+.422,.235,z);let yt=f-ot/2;Z("Canopy","trim",(R+yt)/2,2.62,.22,yt-R,.13,.51),mt(R+.24,.35,N);for(let E=0;E<3;E++)Z("Pinstripe",z,(R+yt)/2,2.9+E*.083,.035,yt-R,.025,.078)}return{style:"none",runs:[],gates:[],leaves:[]}}var Yl=new Map,Zl={logo:[0,0,1024,248],prices:[0,256,600,540],market:[0,808,704,150],counter:[0,959,680,65],wc:[710,808,300,150],screen:[620,256,396,260],in:[620,684,116,100],out:[740,684,148,100],air:[892,684,130,100],...Object.fromEntries([1,2,3,4].map(i=>[i,[620+(i-1)*100,540,96,128]]))};function Vx(i,t){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");function s(a,l,c,u,h="#ffffff",f="900",d="center"){n.font=f+" "+u+"px Arial, sans-serif",n.fillStyle=h,n.textAlign=d,n.textBaseline="middle",n.fillText(a,l,c)}function r(a,l,c,u,h,f,d=!1){n.beginPath(),n.ellipse(a,l,c,u,h,0,2*Math.PI),d?(n.strokeStyle=f,n.lineWidth=13,n.stroke()):(n.fillStyle=f,n.fill())}if(i==="Rush"){for(let a=0;a<3;a++){let l=22+a*60;n.fillStyle=a===2?"white":t,n.beginPath(),n.moveTo(l,201),n.lineTo(l+76,43),n.lineTo(l+124,43),n.lineTo(l+48,201),n.fill()}s("RUSH",620,139,240,"white","italic 900")}else i==="Orbit"?(r(145,124,80,80,0,"white"),r(145,124,136,36,-.52,t,!0),r(237,48,19,19,0,"white"),s("ORBIT",638,137,216)):(r(85,141,82,41,.72,t),r(183,106,97,48,-.91,"white"),s("GROVE",640,137,188));n.fillStyle="#132331",n.fillRect(...Zl.prices);for(let[a,[l,c]]of[["REG","92.9"],["PLUS","97.9"],["DIESEL","89.9"]].entries()){let u=346+a*180;n.fillStyle="#283745",n.fillRect(14,u-77,572,154),s(l,29,u,53,"white","bold","left"),s(c,567,u+6,126,a===2?"#a2ffba":"#ffdc79","bold","right")}s("M A R K E T",352,892,111),s("PAY  \u2022  SNACKS",340,995,64),s("WC",860,893,127),s("IN",678,738,74),s("OUT",814,738,60),s("AIR",957,738,68),n.fillStyle="#0e202c",n.fillRect(...Zl.screen),s("00.00",817,337,95,"#a0f7d1","bold"),s("LITRES",817,452,46);for(let a=1;a<=4;a++)s(a,668+(a-1)*100,610,116);let o=new jn(e);return o.colorSpace=_e,o.anisotropy=8,o}function Tf(i,{mats:t,mesh:e}){let{brand:n}=i.station;return Yl.has(n)||Yl.set(n,Vx(n,i.palette.stripe)),t.sign=new Zn({map:Yl.get(n),alphaTest:.4}),t.sign.name="sign",(s,r,o,a,l,c,u=0)=>{let[h,f,d,m]=Zl[s],_=new En(l,c),p=_.attributes.uv;for(let v=0;v<p.count;v++)p.setXY(v,(h+d*p.getX(v))/1024,1-(f+m*(1-p.getY(v)))/1024);let g=e("Sign "+s,_,"sign");return g.position.set(r,o,a),g.rotation.y=u,g.castShadow=!1,g.userData.landscape=!0,g}}function Ef({start:i,end:t,center:e,radius:n}){return e?Math.abs(t-i)*n:Math.hypot(t[0]-i[0],t[1]-i[1])}function jl({start:i,end:t,center:e,radius:n,side:s},r){if(e){let l=i+(t-i)*r;return{angle:l,x:e[0]-s*n*Math.cos(l),z:e[1]-s*n*Math.sin(l)}}let o=t[0]-i[0],a=t[1]-i[1];return{angle:Math.atan2(o,-a),x:i[0]+r*o,z:i[1]+r*a}}function Jl(i,t,e=0){let n=Math.max(0,t);for(let s of i){let r=Ef(s);if(n<=r||s===i.at(-1)){let{x:o,z:a,angle:l}=jl(s,Math.min(1,n/r));return{x:o+e*Math.sin(l),z:a-e*Math.cos(l),angle:l}}n-=r}}function Kl(i,t){let e=[],n=0;for(let s of i){let r=Ef(s),o=Math.ceil(r/t);for(let a=0;a<o;a++)e.push({...jl(s,a/o),distance:n+r*a/o});n+=r}return e.push({...jl(i.at(-1),1),distance:n}),e}function Af(i,{box:t,slab:e,paint:n,detail:s,face:r,label:o}){let{pumps:a,side:l,flow:c,gated:u,entrances:h,bays:f,across:d}=i.station,[m,_]=i.plot,p=_/2,g=m/2,v=N=>l*(N-g),y=i.z+i.d/2,x=h.at(-1),w=a.length===4,R=c.through?-p+.55:w?y:-p+.52,P=u?p-.5:p;if(e("Lawn","zinc",0,0,m,_,-.018),e("Drive","drive",v((m+1.18)/2),(R+P)/2,m-2.18,P-R,0),c.through)for(let N of c.exits)e("Drive","drive",N.x,-p+.275,N.width-.4,.55,0);if(u)for(let N of c.entries?[...c.entries,...c.exits]:h.slice(0,2))e("Drive","drive",N.x,p-.25,N.width-.32,.5,0);for(let N=R+4;N<P;N+=4.5)n("Concrete joint","joint",l*.6,N,m-2.2,.034,.004);for(let N=-g+4;N<g-2;N+=4.4)n("Concrete joint","joint",N,(P+R)/2,.034,P-R,.005);let I=Math.min(1.68,l*i.x+g-i.w/2-.22),b=w&&!c.through?l*f.at(-1)+g-1.36:l*i.x+g+i.w/2+(w?4.65:.22),A=1.9;e("Walk","path",x.x,(y+p)/2,1.62,p-y,.025),e("Landing","path",v((b+I)/2),y+A/2,b-I,A,.028);function T(N,Z){s("Footway bollard","shutter",N,.44,Z,.14,.88,.14),s("Reflector","safety",N,.73,Z,.15,.09,.15)}let F=u?p-2:p-.3,O=y+A+.05;if(F>O){s("Kerb","trim",v(2.5),.068,(O+F)/2,.14,.136,F-O);for(let N=O+.4;N<F;N+=2.45)T(v(2.5),N)}for(let N=2.95;N<b;N+=1.85)T(v(N),y+A-.1);s("Safety kerb","trim",v((b+2.5)/2),.07,y+A-.03,b-2.5,.14,.14);for(let N of f){let Z=c.through?y+4.6:y-1.68;c.through||e("Drive","drive",N,y-2.14,2.72,4.28,0);for(let z of[-1,1])n("Bay stripe","line",N+z*1.31,Z,.085,5.12);s("Wheel stop","safety",N,.08,Z-1.86,1.74,.16,.2)}function X(N,Z,z,J){let k=v(N);t("Floor","stucco",k,.17,Z,z,.34,J),s("Gravel","plot",k,.34,Z,z-.15,.04,J-.15);for(let K of[-1,1])s("Kerb cap","drive",k,.369,Z+K*(J/2-.06),z,.092,.12),s("Kerb cap","drive",k+K*(z/2-.06),.369,Z,.12,.092,J-.24)}d?X(17.8,-p+1.16,9.4,1.22):c.through?(w||X(3.45,-p+1.17,4.55,1.2),w&&X(14.1,p-6.45,1.75,9.4)):c.lanes?X(c.exits[0].x*l+g-5.5,p-6.1,2.45,8.5):w||X(11.9,p-5,4.15,1.6);function $({x:N,z:Z,angle:z}){let J=Math.sin(z),k=-Math.cos(z),K=(mt,ot)=>[N+ot*J-mt*k,.022,Z+ot*k+mt*J];n("Lane arrow","line",N-J*.35,Z-k*.35,.23,1.54,.021).rotation.y=-z;let et=r("Lane arrow","line",[K(-.64,.4),K(.64,.4),K(0,1.26)]);et.castShadow=!1,et.userData.landscape=!0}for(let[N,Z]of c.routes.entries()){let z=c.lanes?.[N],J=Kl(Z,.32);if(z&&c.lanes.length>1){let[k,K]=Z[0].start;if(n("Lane number","accent",k,K-1.06,1.24,1.36,.02),o(z.pumpId,k,.029,K-1.06,.95,1.24).rotation.x=-Math.PI/2,$(Jl(Z,2.98)),z.merge){let et=Jl(Z,z.yieldAt+3.95);for(let mt=-3;mt<=3;mt++)n("Yield line","line",et.x+mt*.38,et.z,.25,.23,.018)}}else $(J[5]);(!z?.merge||N===0)&&$(J.at(-6));for(let k of Z)if(k.center){if(z?.merge&&N>0&&k===Z.at(-2))continue;let K=Kl([k],.85);$(K[Math.floor(K.length/2)]);for(let{x:et,z:mt,angle:ot}of K){let yt=Math.cos(ot)*k.side,E=Math.sin(ot)*k.side;n("Turning guide","line",et+yt*1.93,mt+E*1.93,.105,.49,.016).rotation.y=-ot}}}for(let{x:N,z:Z,angle:z,kind:J}of c.places){let ot=function(yt,E,V,at){n(k?"Queue marking":"Fuel bay",K,N+E*et-yt*mt,Z+E*mt+yt*et,V,at,.016).rotation.y=-z},k=J==="queue",K=k?"safety":"line",et=Math.sin(z),mt=-Math.cos(z);for(let yt of[-1,1])for(let E of[-1,1])ot(yt*1.42,E*2.1,.105,1.05),ot(yt*1.1,E*2.58,.7,.1);k&&ot(0,2.58,1.6,.105)}}function Rf(i,t,e){let{box:n,slab:s,mesh:r,root:o,mats:a}=e,{brand:l,pumps:c,sign:u,side:h,canopy:f,entrances:d,bays:m,gated:_,across:p}=i.station,[g,v]=i.plot.map(q=>q/2),{flow:y}=i.station,x=d[0],w=y?.exits[0]||d[1],R=d.at(-1),P=i.z+i.d/2,I=i.blocks[0].name==="Counter",b=Tf(i,e);a.glass.userData.commercial=!0;let A=l==="Rush",T=l==="Orbit",F=l==="Grove";for(let q of["stripe","accent","trim"]){let ht=a[q];ht.emissive=ht.color,ht.emissiveIntensity=q==="stripe"?.33:q==="accent"?.08:.025}function O(...q){let ht=n(...q);return ht.userData.landscape=!0,ht}if(Object.assign(t,{frontDoor:[i.x+i.entry,P],pathEdge:[R.x,v],parkingEntrance:y?[y.places[1].x,i.parkZ]:p?[f.x,i.parkZ]:[x.x,f.z],drivewayEdge:[x.x,v],exitEdge:[w.x,w.z??v]}),y){let q=["","second","third","fourth"],ht=y.entries||d.slice(0,y.exits.length);for(let U=1;U<ht.length;U++)t[q[U]+"DrivewayEdge"]=[ht[U].x,v];for(let U=1;U<y.exits.length;U++)t[q[U]+"ExitEdge"]=[y.exits[U].x,-v]}let X=ks(i,0,t,o,n,e.world);if(X.gates.length)for(let{x:q,width:ht}of[y?.entries?.at(-1)||x,w]){let U=q+(y?.entries?h*(q===w.x?-1:1):-Math.sign(q))*(ht/2+.9),_t=O("Gate sign","roof",U,1,v-.12,.9,.64,.09);_t.userData.boundary=!0,b(q===w.x?"out":"in",U,1,v-.065,.8,.56)}function $(q,ht,U,_t,ct,Y,xt=.012){let At=s(q,ht,0,0,ct,Y,xt);return At.position.set(U,0,_t),At.userData.landscape=!0,At}y?Af(i,{...e,paint:$,detail:O,label:b}):N();function N(){s("Lawn","zinc",0,0,2*g,2*v,-.016);let q=_?v-.48:v,ht=I?-v+.5:P;if(s("Drive","drive",h*.5,(ht+q)/2,2*g-2,q-ht,0),_)for(let Y of[x,w])s("Drive","drive",Y.x,v-.24,Y.width-.12,.48,0);s("Walk","path",R.x,(P+v)/2,1.45,v-P,.02);let U=I?Math.min(h*i.x-i.w/2-.37,-g+1.68):-g+1.65,_t=h*i.x+i.w/2+(I?.37:4.78),ct=i.station.layout==="Roadside"?1.4:1.76;s("Landing","path",h*(U+_t)/2,P+ct/2,_t-U,ct,.023);for(let Y=ht+1.9;Y<q;Y+=4.2)$("Concrete joint","joint",h*.5,Y,2*g-2,.032,.004);for(let Y=-g+4;Y<g-1;Y+=4.5)$("Concrete joint","joint",Y,(q+ht)/2,.032,q-ht,.005);for(let{x:Y,width:xt}of[x,w]){if(p){let Et=i.parkZ;$("Lane arrow","line",Y-.34,Et,1.64,.22);let bt=e.face("Lane arrow","line",[[Y+.48,.012,Et-.58],[Y+.48,.012,Et+.58],[Y+1.21,.012,Et]]);bt.castShadow=!1,bt.userData.landscape=!0;continue}let At=Y<0?-1:1,gt=v-3;$("Lane arrow","line",Y,gt-At*.53,.36,1.96);let St=e.face("Lane arrow","line",[[Y-.94,.012,gt+At*.45],[Y+.94,.012,gt+At*.45],[Y,.012,gt+At*1.65]]);St.castShadow=!1,St.userData.landscape=!0;for(let Et of[-1,1])$("Lane stripe","line",Y+Et*(xt/2-.28),gt,.11,4.3)}if(I){let Y=g-1.4,xt=h*(g/2-.1);n("Floor","stucco",xt,.19,-v+1.08,Y,.38,1.1),O("Gravel","plot",xt,.383,-v+1.08,Y-.16,.012,.94)}for(let Y of m){s("Drive","drive",Y,P-2.13,2.72,4.26,0);for(let xt of[-1,1])$("Bay stripe","line",Y+xt*1.31,P-1.66,.085,5.16);O("Wheel stop","safety",Y,.08,P-3.5,1.76,.16,.2)}}for(let q of i.blocks){let ht=q.name==="Market",U=q.z+q.d/2;if(s("Floor","floor",q.x,q.z,q.w,q.d,.006),q.name==="Counter"){Hx(q,h,i.station.layout,{...e,detail:O,label:b});continue}for(let ct of["front","back","left","right"])e.wall(q,ct);n("Flat roof","roof",q.x,q.h+.14,q.z,q.w+.38,.3,q.d+.38),O("Roof inset","zinc",q.x,q.h+.3,q.z,q.w-.25,.04,q.d-.26);let _t=ht?.85:.6;n("Shop awning","accent",q.x,q.h,U+.48,q.w+.34,_t,1.22),O("Awning piping","stripe",q.x,q.h-_t/2+.055,U+1.1,q.w+.34,.09,.05),b(ht?"market":"wc",ht?q.x+i.entry:q.x,q.h+.04,U+1.104,ht?3.65:1.08,ht?.67:.46);for(let ct of[-1,1])O("Corner pier",F?"cedar":"roof",q.x+ct*(q.w/2-.11),1.52,U+.06,.26,3.04,.26),O("Downpipe","zinc",q.x+ct*(q.w/2-.18),q.h/2,U-q.d-.085,.12,q.h,.12);if(ht){let ct=q.x+h*q.w*.26;O("Roof plant","panel",ct,4,q.z,2,.8,1.34);for(let Y=-3;Y<=3;Y++)O("Intake grille","zinc",ct,4+Y*.09,q.z+.68,1.78,.055,.04);for(let Y of[-1,1]){let xt=q.x+Y*(q.w/2-.37);O("Planter","shutter",xt,.24,U+.89,.8,.48,.8),O("Gravel","plot",xt,.484,U+.89,.69,.014,.69)}}}let{x:Z,z}=u,J=o.children.length;n("Floor","stucco",Z,.16,z,3.7,.32,1.45),O("Plinth","iron",Z,.32,z,3.48,.06,1.24),O("Gravel","plot",Z,.353,z,3.34,.012,1.1);for(let q of[-1,1])O("Pylon standard",F?"cedar":"shutter",Z+q*1.17,1.88,z,.39,3.3,.44),O("Pylon band","stripe",Z+q*1.17,1.24,z,.41,.22,.46);n("Price board","roof",Z,5.48,z,3.28,4.48,.52),n("Brand board","accent",Z,8.16,z,3.62,1.62,.68),O("Pylon crown","stripe",Z,8.97,z,3.64,.1,.69),O("Pylon footer","stripe",Z,3.34,z,3.3,.12,.55);for(let q of[-1,1])O("Pylon reveal","zinc",Z+q*1.596,5.46,z,.084,4.17,.577),O("Pylon shoe","zinc",Z+q*1.17,.455,z,.586,.214,.61),b("logo",Z,8.17,z+q*.35,3.32,.94,q===1?0:Math.PI),b("prices",Z,5.4,z+q*.275,3.04,3.58,q===1?0:Math.PI);if(y&&I){let q=new Qt;q.add(...o.children.slice(J)),q.scale.setScalar(.81),q.position.set(Z*.19,0,z*.19),o.add(q)}if(!p&&i.station.layout!=="Corner"&&(!y||c.length>1)){let q=h*(g-1.4),ht=f.z-1;n("Floor","stucco",q,.1,ht,1.6,.2,2.46),O("Air compressor","shutter",q,1,ht,.84,1.6,.77),O("Air cabinet","accent",q,1.91,ht,.97,.72,.84),b("air",q,1.92,ht+.433,.81,.56),b("air",q-h*.5,1.92,ht,.78,.56,-h*Math.PI/2);let U=new Bi([[0,1.46],[-.51,1.26],[-.5,.49],[.48,.48],[.5,1.25],[.23,1.35]].map(([ct,Y])=>new Q(q-h*.48,Y,ht+ct))),_t=r("Air hose",new As(U,22,.04,6,!1),"safety");_t.userData.landscape=!0;for(let ct of[-1,1])O("Guard post","safety",q-h*.56,.63,ht+ct*.97,.14,.86,.14)}let{w:k,d:K,x:et=0,z:mt,yaw:ot=0}=f,yt=0,E=o.children.length,V=c.map(({x:q,z:ht})=>({x:(q-et)*Math.cos(ot)-(ht-mt)*Math.sin(ot),z:(q-et)*Math.sin(ot)+(ht-mt)*Math.cos(ot)}));function at(q,ht,U,_t){let ct=k/2+_t,Y=K/2+_t;if(!T)return n("Canopy",q,0,ht,yt,2*ct,U,2*Y);let xt=new mi;xt.moveTo(-ct+1,-Y);for(let[gt,St]of[[ct-1,-Y],[ct,1-Y],[ct,Y-1],[ct-1,Y],[1-ct,Y],[-ct,Y-1],[-ct,1-Y]])xt.lineTo(gt,St);let At=r("Chamfered canopy",new ki(xt,{depth:U,bevelEnabled:!1}),q);At.rotation.x=-Math.PI/2,At.position.set(0,ht-U/2,yt)}at("trim",4.81,.22,-.09),at("roof",5.02,.22,.015),at("accent",5.57,.91,0),at("stripe",5.14,.1,.032),at(T?"stripe":"trim",6.04,.1,.055),at("roof",6.115,.06,-.14);let lt=T?1.06:.09;for(let q of[-1,1]){let ht=k-2*lt,U=K-2*lt;O("Fascia fold","zinc",0,4.963,q*(K/2+.016),ht,.038,.054),O("Fascia fold","zinc",q*(k/2+.016),4.963,0,.054,.038,U);for(let _t=2.17;_t<ht/2-.24;_t+=2.21)for(let ct of[-1,1])O("Panel joint","roof",_t*ct,5.592,q*(K/2+.003),.019,.794,.014);for(let _t=2.17;_t<U/2-.24;_t+=2.21)for(let ct of[-1,1])O("Panel joint","roof",q*(k/2+.003),5.592,_t*ct,.014,.794,.019);O("Canopy flashing","zinc",0,6.15,q*(K/2-.2),ht,.086,.12),O("Canopy flashing","zinc",q*(k/2-.2),6.15,0,.12,.086,U)}for(let q=1;q<K-1;q++)O("Soffit seam","zinc",0,4.695,q-K/2,k-2*lt,.015,.028);for(let q of[-1,1]){if(b("logo",0,5.61,yt+q*(K/2+.012),3.38,.76,q===1?0:Math.PI),b("logo",q*(k/2+.012),5.61,yt,3.38,.76,q*Math.PI/2),A)for(let ht=0;ht<3;ht++)O("Racing stripe",ht===0?"trim":"stripe",q*(k/2-1.9+ht*.52),5.6,yt+K/2+.022,.27,.84,.043).rotation.z=-.46;if(F)for(let ht=0;ht<Math.min(8,Math.floor((k/2-1.8)/.26));ht++)O("Timber fin","cedar",q*(k/2-.23-ht*.26),5.58,yt+K/2+.06,.13,.78,.17)}if(F)for(let q=0;q<Math.floor(K/2.4);q++){let ht=yt+(q-(Math.floor(K/2.4)-1)/2)*2.4;O("Solar frame","zinc",0,6.18,ht,k-1,.12,2.1);let U=Math.floor((k-1)/1.35);for(let _t=0;_t<U;_t++){let ct=(_t-(U-1)/2)*1.35;O("Solar panel","shutter",ct,6.27,ht,1.3,.06,1.99);for(let Y=-2;Y<=2;Y++)O("Cell busbar","zinc",ct,6.302,ht+Y*.335,1.28,.008,.012);O("Cell busbar","zinc",ct,6.302,ht,.014,.008,1.97)}}else for(let q=1;q<k-1;q++)O("Standing seam","zinc",q-k/2,6.15,yt,.042,.04,K-.52);for(let[q,ht]of V.entries()){let U=o.children.length;for(let ct of[-1,1]){$("Island line","line",ct*1.08,-.32,.1,4.76);for(let Y of[-1,1])$("Island line","line",ct*.8,-.32+Y*2.38,.66,.1)}Gx({x:0,z:0},q+1,{box:n,detail:O,mesh:r,label:b,grove:F,orbit:T,across:p});let _t=new Qt;_t.position.set(ht.x,0,ht.z),p&&(_t.rotation.y=-h*Math.PI/2),_t.add(...o.children.slice(U)),o.add(_t)}let tt=new Qt;return tt.position.set(et,0,mt),tt.rotation.y=ot,tt.add(...o.children.slice(E)),o.add(tt),X}function Hx(i,t,e,{wall:n,box:s,detail:r,label:o}){let{x:a,z:l,w:c,d:u,h}=i,f=l+u/2,d=l-u/2,m=e==="Roadside"||e==="Twin"||e==="Drive-through";if(e==="Roadside")for(let g of[d+.18,f-.18])r("Canopy support","roof",a-t*(c/2-.2),3.7,g,.27,2.03,.27);n(i,"back"),n(i,t===1?"left":"right"),m||n(i,t===1?"right":"left"),s("Counter base","accent",a,.48,f-.21,c,.96,.42),s("Service ledge","trim",a,1,f-.06,c+.15,.1,.78),r("Kick plate","shutter",a,.1,f+.01,c,.2,.04);for(let g of[-1,1])r("Counter post","roof",a+g*(c/2-.08),h/2,f-.07,.16,h,.16);if(m){let g=a+t*(c/2-.2);s("Side counter","accent",g,.48,l-.21,.4,.96,u-.42),s("Return ledge","trim",g+t*.11,1,l-.23,.72,.1,u-.46)}let _=a-t*c*.27,p=a+t*c*.17;r("Register","iron",_,1.13,f-.21,.45,.16,.4),r("Terminal","zinc",_,1.33,f-.13,.5,.32,.1),r("Receipt display","frost",_,1.33,f-.07,.42,.22,.04),r("Shelves","shutter",p,1.2,d+.18,c*.51,2.36,.34);for(let g=0;g<3;g++){let v=1+g*.44,y=Math.floor(c*2.15);r("Shelf","trim",p,v,d+.32,c*.51,.05,.39);for(let x=0;x<y;x++){let w=p+(x-(y-1)/2)*.215,R=["stripe","accent","safety","lime","trim"][(g+Math.floor(x/2))%5];r("Stock",R,w,v+.18,d+.39,.165,.31,.17)}}if(s("Kiosk roof","roof",a,h+.05,l+.23,c+.68,.23,u+.94),s("Counter fascia","accent",a,h,f+.62,c+.7,.56,.19),o("counter",a,h+.02,f+.728,Math.min(c-.4,3.35),.33),r("Serving light","light",a,h-.09,f+.12,c-.32,.08,.16),!m)for(let g=0;g<13;g++){let v=a+c*((g+.5)/13-.5);r("Striped shade",g%2?"trim":"accent",v,2.33,f+.42,c/13,.08,1.03).rotation.x=.24}}function Gx({x:i,z:t},e,{box:n,detail:s,mesh:r,label:o,grove:a,orbit:l,across:c}){n("Floor","safety",i,.09,t-.32,1.62,.18,4.08),s("Island curb","drive",i,.19,t-.32,1.56,.08,4.02);let u=t-1.27;s("Canopy column",a?"cedar":l?"roof":"trim",i,2.46,u,.52,4.53,.52),s("Column guard","accent",i,.77,u,.6,1.1,.6),s("Column shoe","iron",i,.284,u,.74,.116,.74),s("Guard collar","zinc",i,1.323,u,.635,.065,.635);for(let h of[-1,1])for(let f of[-1,1])s("Anchor bolt","zinc",i+h*.321,.36,u+f*.321,.053,.056,.053);if(l)for(let h of[-1,1])s("Fork brace","accent",i+h*.68,4.14,u,.32,1.87,.45).rotation.z=-h*.83;else s("Capital","roof",i,4.53,u,2.36,.34,.53);for(let h of[-1,1]){s("Canopy light","light",i+h*2.36,4.68,t,.62,.065,1.64),s("Lamp housing","iron",i+h*2.36,4.698,t,.73,.074,1.75),c?(s("Number panel","accent",i+h*.28,3.31,u,.1,.86,.88),o(e,i+h*.34,3.31,u,.5,.68,h*Math.PI/2)):(s("Number panel","accent",i,3.31,u+h*.28,.88,.86,.1),o(e,i,3.31,u+h*.34,.5,.68,h>0?0:Math.PI));for(let f of[t-2,t+1.36]){let d=i+h*.54,m=r("Bollard",new Ye(.092,.092,.82,10),"safety");m.position.set(d,.64,f),m.userData.landscape=!0;for(let[_,p,g,v,y]of[["Safety band","iron",.096,.88,.135],["Post foot","zinc",.132,.258,.071]]){let x=r(_,new Ye(g,g,y,10),p);x.position.set(d,v,f),x.userData.landscape=!0}}}s("Dispenser","accent",i,.79,t,.66,1.12,1.03),s("Pump toe","shutter",i,.34,t,.74,.23,1.12),s("Display unit","trim",i,1.67,t,.76,.86,1.09),s("Pump waist","zinc",i,1.252,t,.775,.077,1.12),s("Pump cap","roof",i,2.15,t,.86,.18,1.29),s("Pump trim","stripe",i,2.27,t,.88,.08,1.31),o("logo",i,.91,t+.524,.61,.2);for(let h of[-1,1]){s("Display bezel","iron",i+h*.381,1.79,t,.014,.515,.875),o("screen",i+h*.395,1.79,t,.81,.46,h*Math.PI/2),s("Card slot","iron",i+h*.39,1.41,t,.03,.11,.36),s("Receipt slot","zinc",i+h*.408,1.42,t,.023,.035,.286);for(let f=-2;f<=2;f++)s("Cabinet vent","iron",i+h*.332,.62+f*.051,t,.018,.021,.61);for(let f of[-1,1])s("Grade key",f>0?"safety":"lime",i+h*.396,1.415,t+f*.305,.048,.091,.151),s("Hose socket","zinc",i+h*.28,2.092,t+f*.572,.143,.137,.159),s("Nozzle cradle","iron",i+h*.32,1.36,t+f*.55,.177,.431,.145);for(let f of[-1,1]){let d=[[.28,2.1,.57],[.48,1.92,.81],[.54,.53,.95],[.43,.47,.72],[.32,1.25,.64]],m=new Bi(d.map(([p,g,v])=>new Q(i+h*p,g,t+f*v))),_=r("Fuel hose",new As(m,18,.032,6,!1),"iron");_.userData.landscape=!0,s("Nozzle",f===1?"lime":"safety",i+h*.32,1.35,t+f*.61,.12,.36,.14).rotation.x=-f*.41}}}function If(i){for(let[t,e,n,s=0]of[["soil","#ad8966","aggregate"],["sand","#e8bb73","aggregate"],["gravel","#92928e","aggregate"],["steel","#53616b","metal",.58],["oxide","#995131","metal",.36],["safety","#f36d1d","metal",.15],["yellow","#ffbf17","metal",.18],["white","#e4e3d7","metal",.16],["seal","#232828","membrane"],["poly","#178d91","plaster"],["sole","#93735a","timber"]]){let r=new xn({name:t,color:e,metalness:s,side:Ae,...Qi(n),vertexColors:!0});r.onBeforeCompile=Hr,i[t]=r}}var Cf=new Q(0,1,0);function ie(i,t=i.root){function e(l,c,...u){return i.box(l,c,...u,t)}function n(l,c,u,h,f,d=f){let m=new Q(...u),_=new Q(...h),p=e(l,c,...m.clone().lerp(_,.5).toArray(),f,m.distanceTo(_),d);return p.quaternion.setFromUnitVectors(Cf,_.sub(m).normalize()),p}function s(l,c,u,h,f,d=10,m=!1){let _=new Q(...u),p=new Q(...h),g=new Ye(f,f,_.distanceTo(p),d,1,m),v=i.mesh(l,g,c,t);return v.position.lerpVectors(_,p,.5),v.quaternion.setFromUnitVectors(Cf,p.sub(_).normalize()),v}function r(l,c,u,h,f=0){let d=new Qt;return d.name=l,d.position.set(c,u,h),d.rotation.y=f,t.add(d),d}function o(l,c,u){return i.face(l,c,u,t)}function a(l,c,u){return i.mesh(l,u,c,t)}return{box:e,beam:n,rod:s,group:r,face:o,mesh:a}}function Pf({mats:i,mesh:t},e){let n=document.createElement("canvas");n.width=1024,n.height=512;let s=n.getContext("2d"),r="#f5f3df",o="#16222b",a="#ffbe13";function l(f,d,m,_,p){s.fillStyle=p,s.fillRect(f,d,m,_)}function c(f,d,m,_,p=r){s.font="bold "+_+"px Arial, sans-serif",s.fillStyle=p,s.textBaseline="top",s.fillText(f,d,m)}let u={};for(let[f,d]of e.containers.entries()){let m=f*128;c("GTU  "+d.serial+"  "+d.serial%10,8,m+2,50),c(d.length>6?"42G1":"22G1",8,m+64,45),c("IC  87",252,m+66,37),u[d.serial]=[0,m,480,126]}u.weight=[520,0,490,244],["MAX GROSS     30 480 KG","TARE                 3 800 KG","PAYLOAD         26 680 KG","CU. CAP.             67.7 M\xB3"].forEach((f,d)=>c(f,530,12+57*d,34)),u.hazard=[0,265,185,170],s.beginPath(),s.moveTo(92,270),s.lineTo(177,427),s.lineTo(7,427),s.closePath(),s.fillStyle=a,s.fill(),s.lineWidth=6,s.strokeStyle=o,s.stroke(),c("!",74,314,97,o),u.site=[206,272,500,224],l(208,274,496,220,r),l(216,282,480,83,o),c("SITE ACCESS",242,286,63),c("HARD HATS REQUIRED",231,378,38,o),l(216,438,480,44,a);for(let f=0;f<9;f++){s.beginPath();for(let[d,m]of[[0,0],[26,0],[9,44],[-17,44]])s.lineTo(234+54*f+d,438+m);s.closePath(),s.fillStyle=o,s.fill()}u.wc=[735,270,268,157],l(738,273,262,151,r),l(746,281,246,135,o),c("WC",776,289,110);let h=new jn(n);return h.colorSpace=_e,h.anisotropy=4,i.stencil=new xn({name:"stencil",map:h,alphaTest:.42,roughness:.72}),i.stencil.addEventListener("dispose",()=>h.dispose()),(f,d,m,_,p,g,v,y=0)=>{let[x,w,R,P]=u[d],I=new En(g,v),b=I.attributes.uv;for(let T=0;T<b.count;T++)b.setXY(T,(x+R*b.getX(T))/1024,1-(w+P*(1-b.getY(T)))/512);let A=t("Stencil "+d,I,"stencil",f);A.position.set(m,_,p),A.rotation.y=y,A.castShadow=!1}}var Wx=2.331,Xx=1.0971;function Df(i,t){let{x:e,y:n,z:s,length:r,paint:o,serial:a}=t,l=ie(i).group("Freight container "+a,e,n,s,t.yaw||0),{box:c,rod:u,face:h,group:f}=ie(i,l),d=Xx,m=r/2,_=Wx,p=Ge(a);function g(v,y,x,w){let R=y/x;for(let P=0;P<x;P++){let I=-y/2+P*R,b=[[0,0],[.36,0],[.5,.039],[.86,.039],[1,0]];for(let A=1;A<b.length;A++){let[T,F]=b[A-1],[O,X]=b[A],$=I+T*R,N=I+O*R,Z=h(v,o,[w($,F,0),w(N,X,0),w(N,X,1),w($,F,1)]),z=[1,1.12,.74,.65,.96][A]*(.95+.08*p());Z.userData.tint=[z,z,z]}}}for(let v of[-1,1]){g("Fluted side wall",r-.22,Math.round((r-.22)/.246),(y,x,w)=>[v*(d-.03-x),.115+(_-.21)*w,y]);for(let y of[!1,!0])c("Side rail",o,v*(d-.05),y?_-.055:.076,0,.1,y?.094:.146,r-.23),c("End header",o,0,y?_-.054:.075,v*(m-.043),2*d-.18,y?.098:.134,.086);for(let y of[-1,1]){let x=v*(d-.061),w=y*(m-.068);c("Corner post",o,x,_/2,w,.12,_-.15,.13);for(let R of[.063,_-.063])c("Corner casting",o,x,R,w,.13,.126,.147),c("Twistlock socket","seal",x,R,w+y*.075,.064,.065,.004),c("Lifting slot","seal",x+v*.066,R,w,.004,.056,.076),c("Stack socket","seal",x,R+(R>.2?.064:-.064),w,.058,.003,.091),c("Casting wear","oxide",x+v*.065,R-.049,w,.006,.013,.094);c("Breather vent",o,v*(d-.014),_-.26,y*(m-.38),.048,.152,.21);for(let R=-1;R<=1;R++)c("Vent slot","steel",v*(d+.011),_-.26+.033*R,y*(m-.38),.006,.011,.15)}for(let y of[-1,1])c("Fork pocket","seal",v*(d+.001),.084,y*.92,.005,.077,.305),c("Pocket sill","zinc",v*(d+.005),.04,y*.92,.007,.014,.32);for(let y=-m+.42;y<m-.2;y+=1.37){let x=v*(d-.086);c("Tie-down base","steel",x,.185,y,.045,.073,.196);for(let w of[-1,1])u("Tie-down eye","zinc",[x,.18,y+w*.076],[x-v*.05,.233,y+w*.051],.012,6);u("Tie-down eye","zinc",[x-v*.05,.233,y-.051],[x-v*.05,.233,y+.051],.012,6)}for(let y=0;y<24;y++){let x=y<9,w=p()<.5?-1:1;c("Scuffed enamel",p()<.6?"oxide":"zinc",v*(d+.002),x?.2+p()*(_-.42):y%2?.053:_-.027,x?w*(m-.055):(p()-.5)*(r-.55),.005,x?.018+p()*.088:.008,x?.011:.03+p()*.124)}i.mark(l,"hazard",v*(d-.026),.48,m-.54,.18,.159,v*Math.PI/2)}g("Rear wall",d*2-.224,9,(v,y,x)=>[v,.114+x*(_-.214),-m+.025+y]),g("Pressed roof",r-.2,Math.round(r/.31),(v,y,x)=>[(x-.5)*(2*d-.12),_-.017-y,v]),c("Container subfloor","iron",0,.116,0,2.043,.048,r-.11);for(let v=0;v<10;v++)c("Cargo floor","sole",(v-4.5)*.203,.113,0,.201,.069,r-.11);c("Threshold","zinc",0,.138,m-.048,1.97,.025,.136),i.mark(l,"hazard",.56,.45,-m-.002,.177,.163,Math.PI);for(let v of[-1,1]){let y=-v,x=.985,w=_-.27,R=f("Cargo door "+a+(v<0?" L":" R"),v*x,.151,m+.014);R.userData={cargo:!0,w:x,h:w,dir:y,t:0,open:!1,swing:-Math.PI*.61},i.doors.push(R);let P=ie(i,R),I=(b,A,T,F,O,X,$,N)=>P.box(b,A,y*T,F,O,X,$,N);for(let b of[.014,.969])I("Rubber weather seal","seal",b,w/2,-.018,.026,w,.077);for(let b of[.016,w-.016])I("Rubber weather seal","seal",.49,b,-.018,.959,.032,.077);I("Leaf skin",o,.49,w/2,-.01,.942,w-.05,.05);for(let b=0;b<4;b++)I("Pressed door field",o,.49,.28+b*.499,.026,.843,.342,.042),I("Field return",o,.49,.101+b*.499,.018,.834,.022,.023).rotation.x=-.56,I("Inner stiffener",o,.49,.108+b*.499,-.055,.89,.066,.041);for(let b of[.057,.924])I("Door stile",o,b,w/2,-.009,.053,w-.06,.113);for(let b of[.155,.697,1.38,1.91])u("Hinge knuckle","zinc",[v*.998,b+.09,m+.039],[v*.998,b+.206,m+.039],.023),I("Hinge strap","steel",.067,b,.042,.173,.06,.023),I("Hinge bolt","zinc",.139,b,.061,.019,.019,.017);for(let b of[.192,.79]){let A=y*b;P.rod("Lock rod","zinc",[A,-.025,.086],[A,w+.035,.086],.018,12);for(let F of[.02,.49,1.02,1.53,w-.021])I("Rod keeper","steel",b,F,.06,.107,.075,.058),I("Guide collar","zinc",b,F,.089,.059,.048,.052);for(let F of[.008,w-.004])I("Locking cam","zinc",b,F,.079,.111,.058,.059);let T=b<.5?1:-1;I("Swing handle","zinc",b+.12*T,.779,.126,.264,.033,.033),I("Latch bracket","steel",b+.214*T,.78,.101,.063,.125,.088),I("Handle grip","seal",b+.245*T,.779,.128,.075,.038,.037)}if(v>0)i.mark(R,a,y*.49,1.804,.051,.51,.139),i.mark(R,"weight",y*.49,1.278,.051,.453,.226),i.mark(R,"hazard",y*.49,.289,.051,.197,.175);else{I("Inspection plate","zinc",.488,.21,.054,.295,.17,.01);for(let b=0;b<6;b++)I("Plate engraving","steel",.49,.158+b*.021,.061,.219,.007,.003);i.mark(R,"hazard",y*.49,1.307,.05,.21,.184)}}return l}var Gr=new Q;function yn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Gr.copy(t),Gr[n]=0,Gr.normalize();let c=.5*o/(o+a),u=1-Gr.angleTo(i)/l;return Math.sign(Gr[e])===1?u*c:a/(o+a)+c+c*(1-u)}var qa=class i extends Nn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Q,c=new Q,u=new Q(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,_=new Q,p=.5/o;for(let g=0,v=0;g<h.length;g+=3,v+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),d[v+0]=yn(_,c,"z","y",r,n),d[v+1]=1-yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-yn(_,c,"z","y",r,n),d[v+1]=1-yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-yn(_,c,"x","z",r,t),d[v+1]=yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-yn(_,c,"x","z",r,t),d[v+1]=1-yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-yn(_,c,"x","y",r,t),d[v+1]=1-yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=yn(_,c,"x","y",r,t),d[v+1]=1-yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function $l(i,t,e,n,s,r=!1){let o=ie(i).group(n+" stock",t,0,e,(r?Math.PI/2:0)+(s()-.5)*.075),{box:a,rod:l,mesh:c}=ie(i,o);for(let u of[-1,1])a("Dunnage","wood",u*1.44,.076,0,.21,.152,1.29);if(n==="Timber"){let u=5+Math.floor(s()*4);for(let h=0;h<u;h++)for(let f=-2;f<=2;f++){let d=4.44+s()*.21;a("Sawn timber","trim",s()*.09,.209+h*.11,f*.225,d,.108,.217)}for(let h of[-1.44,1.44]){a("Packing band","iron",h,.157+u*.11,0,.046,.009,1.14);for(let f of[-1,1])a("Packing band","iron",h,.154+u*.055,f*.565,.046,u*.11+.006,.013)}}else if(n==="Pipe"){let u=new Ar(.121,.148,20);for(let h=0;h<3;h++)for(let f=0;f<4-h;f++){let d=.3+h*.256,m=(f-(3-h)/2)*.296,_=2.31+s()*.17;l("Steel pipe","zinc",[-_,d,m],[_,d,m],.148,20,!0),l("Pipe bore","iron",[-_,d,m],[_,d,m],.121,20,!0);for(let p of[-1,1]){let g=c("Cut pipe rim","zinc",u);g.position.set(p*_,d,m),g.rotation.y=p*Math.PI/2,l("Pipe band","safety",[p*(_-.17),d,m],[p*(_-.115),d,m],.15,20,!0)}}for(let h of[-1,1])for(let f of[-1.44,1.44])a("Chock","trim",f,.245,h*.59,.198,.18,.112)}else{for(let u=0;u<5;u++)for(let h=0;h<13-u;h++){let f=.187+u*.055,d=(h-(12-u)/2)*.064;l("Deformed iron bar",(h+u)%4?"oxide":"iron",[-2.55-s()*.23,f,d],[2.55+s()*.23,f,d],.031,7)}for(let u of[-1.86,0,1.86]){a("Bundle strap","zinc",u,.439,0,.048,.019,.61);for(let h of[-1,1])a("Bundle strap","zinc",u,.29,h*.37,.048,.332,.02).rotation.x=-h*.43}}}function Bn(i,t,e,n,s,r=0){let o=ie(i).group("Packing case",t,e,n,r),{box:a,beam:l}=ie(i,o),c=s/2;for(let u=0;u<5;u++){let h=(u-2)*.184*s;a("Box lid","trim",h,s-.043,0,.18*s,.075,s*.91);for(let f of[-1,1])a("Crate slat","trim",h,c,f*(c-.066),.178*s,s-.066,.046),a("Crate end","wood",f*(c-.063),c,h,.046,s-.066,.18*s)}for(let u of[-1,1]){for(let h of[-1,1]){a("Case post","wood",u*(c-.052),c,h*(c-.05),.096,s,.096),a("Case batten","wood",0,c+h*(c-.052),u*(c-.022),s,.104,.045);for(let f of[-1,1])a("Nail","iron",f*(c-.052),c+h*(c-.046),u*c,.02,.02,.009)}l("Packing brace","wood",[-c+.07,.076,u*(c-.021)],[c-.07,s-.076,u*(c-.021)],.087,.047)}}function Lf(i,t,e,n,s){let r=ie(i).group("Shovel",t,e,n,s);r.rotation.x=-.28;let{face:o,rod:a}=ie(i,r),l=[[-.13,.316],[-.14,.126],[-.096,.046],[0,0],[.096,.046],[.14,.126],[.13,.316]];for(let c=1;c<l.length;c++)o("Spade blade","zinc",[[0,.29,.054],[...l[c-1],0],[...l[c],0]]);a("Shovel socket","steel",[0,.146,.04],[0,.422,0],.036),a("Ash handle","trim",[0,.38,0],[0,1.19,0],.022);for(let c of[-1,1])a("D grip","safety",[0,1.165,0],[c*.083,1.326,0],.017);a("D grip","seal",[-.093,1.326,0],[.093,1.326,0],.023)}function qx(i,t,e,n){let s=ie(i).group("Pickaxe",t,e,n);s.rotation.x=-.31;let{box:r,rod:o,mesh:a}=ie(i,s);o("Hickory handle","trim",[0,0,0],[0,1.04,0],.026),o("Pick grip","seal",[0,.033,0],[0,.306,0],.029),r("Pick eye","steel",0,.967,0,.133,.098,.094);for(let l of[-1,1]){let c=a("Forged pick","iron",new gr(.061,.34,7));c.position.set(l*.181,.932,0),c.rotation.z=-l*1.773}}function Ql(i,t,e){let n=ie(i).group("Saw bench",t,0,e),{box:s,rod:r,face:o}=ie(i,n);for(let a of[-1,1]){for(let l of[-1,1])s("Trestle","wood",a*.94,.398,l*.31,.116,.836,.104).rotation.x=-l*.279;s("Trestle brace","trim",a*.94,.34,0,.082,.092,.72),s("Work top","trim",0,.842,a*.238,2.58,.099,.465)}o("Saw blade","zinc",[[-.87,.901,-.18],[-.19,.901,-.18],[-.19,.901,.003],[-.87,.901,-.105]]);for(let a=0;a<22;a++){let l=-.87+a*.03,c=-.105+a*.00475;o("Saw tooth","steel",[[l,.903,c],[l+.029,.903,c+.005],[l+.009,.903,c+.022]])}for(let a of[-.174,.014])s("Saw handle","safety",-.099,.916,a,.247,.047,.047);for(let a of[-.194,.008])s("Saw grip","safety",a,.916,-.08,.045,.048,.206);r("Hammer handle","trim",[.45,.916,-.273],[.72,.916,.22],.022),s("Hammer head","steel",.71,.929,.205,.229,.068,.069).rotation.y=.51,Lf(i,t-.7,0,e+.782,-.18),qx(i,t+.47,0,e+.777)}function Uf(i,t){let{x:e,z:n,drop:s}=t;Bn(i,e-.94,-s,n+.42,.81,.156),Lf(i,e-.93,-s,n+1.108,.095);let{box:r}=ie(i);for(let o=0;o<4;o++)r("Form board","trim",e+1.11,-s+.04+.079*o,n+.54,.226,.078,1.91).rotation.y=-.23+.053*o}function zn(i,t,e,n,s=1){let r=ie(i).group("Cable drum",t,e,n);r.scale.setScalar(s);let{rod:o}=ie(i,r);for(let a of[.048,.893])o("Plywood flange","trim",[0,a-.048,0],[0,a+.048,0],.612,24),o("Axle hole","seal",[0,a+.047,0],[0,a+.052,0],.095,12);for(let a=0;a<15;a++)o("Wound cable",a===3||a===11?"safety":"seal",[0,.096+a*.05,0],[0,.144+a*.05,0],.494,24);for(let a=0;a<6;a++){let l=.287*Math.cos(a*Math.PI/3),c=.287*Math.sin(a*Math.PI/3);o("Drum bolt","steel",[l,.941,c],[l,.964,c],.032,6)}}function th(i,t,e,n){let s=ie(i).group("Cement pallet",t,0,e,n()*.22),{box:r,mesh:o}=ie(i,s);for(let c of[-1,0,1])r("Pallet bearer","wood",c*.595,.074,0,.136,.148,1.36);for(let c=-3;c<=3;c++)r("Pallet slat","trim",0,.172,.194*c,1.376,.048,.164);let a=new qa(.666,.162,.324,1,.067),l=4+Math.floor(n()*4);for(let c=0;c<l;c++)for(let u=0;u<8&&!(c===l-1&&u>4);u++){let h=(u%2-.5)*.67,f=(Math.floor(u/2)-1.5)*.335,d=c%2?f:h,m=c%2?h:f,_=.274+.154*c,p=o("Cement sack","white",a);p.position.set(d,_,m),p.rotation.y=c%2?Math.PI/2:0,p.userData.tint=[.87,.745,.543];for(let g of[-1,1]){let v=r("Bag print","oxide",d,_,m,.052,.118,.326);v.rotation.y=p.rotation.y,v.translateX(g*.168)}}}function Nf(i,t,e){let n=ie(i).group("Portable toilet",t,0,e),{box:s,rod:r}=ie(i,n);s("Toilet skid","seal",0,.071,0,1.084,.142,1.146),s("Cabin back","poly",0,1.073,-.513,1.033,1.9,.076);for(let c of[-1,1]){s("Cabin side","poly",c*.486,1.064,0,.075,1.89,1.072);for(let u of[-1,1])s("Corner rib","poly",c*.486,1.085,u*.492,.118,1.946,.123);for(let u=-2;u<=2;u++)s("Moulded rib","poly",c*.516,.962,u*.153,.065,1.38,.073);for(let u=0;u<4;u++)s("Cabin vent","seal",c*.527,1.762+u*.055,0,.011,.028,.646)}s("Cabin canopy","white",0,2.058,0,1.173,.157,1.219),s("Roof crown","white",0,2.148,0,1.014,.073,1.057),r("Vent pipe","seal",[.32,.58,-.341],[.32,2.301,-.341],.052),s("Holding tank","steel",0,.334,-.282,.851,.386,.404);let o=r("Seat","white",[0,.527,-.182],[0,.581,-.182],.205,18);o.scale.z=1.25;let a=ie(i).group("Cabin door",t-.424,.145,e+.538);a.userData={w:.849,h:1.816,t:0,open:!1,swing:-1.74},i.doors.push(a);let l=ie(i,a);l.box("Moulded door","poly",.424,.909,0,.84,1.807,.076),l.box("Door recess","poly",.42,.899,.047,.69,1.656,.04),l.box("Latch","seal",.744,.944,.09,.078,.204,.062),l.box("Vacant tab","white",.745,1.002,.125,.055,.037,.015);for(let c=0;c<3;c++)l.box("Air slit","steel",.42,1.574+c*.051,.069,.41,.026,.009);i.mark(a,"wc",.42,1.243,.071,.408,.24)}function Ff(i,t,e){let{x:n,z:s,w:r,d:o,rise:a,bays:l,floors:c}=t,u=ie(i).group("Steel frame",n,0,s),{box:h,beam:f,rod:d,face:m}=ie(i,u),_=-r/2,p=r/2,g=-o/2,v=o/2,y=O=>.145+O*a,x=y(c),w=r/l,R=p-1.42,P=1.46,I=2.25,b=-2.25,A=R-P/2,T=R+P/2;function F(O,X,$,N,Z){let z=X===N,J=Math.hypot($-O,N-X);function k(K,et,mt,ot){h(K,"roof",(O+$)/2,et,(X+N)/2,z?J:mt,ot,z?mt:J)}k("Girder web",Z,.041,.235);for(let K of[-1,1])k("Beam flange",Z+K*.117,.188,.029)}h("Raft foundation","drive",0,.071,0,r+.52,.142,o+.52);for(let O=0;O<=l;O++)for(let X of[g,0,v]){let $=_+O*w,N=x+(O<=1&&X>=0?2.92:.61+e()*.58);h("Column base","steel",$,.17,X,.478,.059,.478);for(let Z of[-1,1]){for(let z of[-1,1])d("Anchor nut","zinc",[$+Z*.171,.192,X+z*.163],[$+Z*.171,.236,X+z*.163],.033,6);h("Column flange","roof",$,N/2,X+Z*.111,.207,N,.033)}h("Column web","roof",$,N/2,X,.037,N,.202);for(let Z=1;Z<=c;Z++){let z=y(Z);h("Splice plate","steel",$,z+.132,X,.238,.34,.279);for(let J of[-1,1])for(let k of[.055,.202])h("Splice bolt","zinc",$+J*.065,z+k,X,.038,.038,.304)}}for(let O=0;O<l;O++){let X=_+O*w+.11,$=X+w-.22;f("Cross brace","steel",[X,.34,g+.029],[$,y(1)-.28,g+.029],.073,.059),f("Cross brace","steel",[$,.34,g-.029],[X,y(1)-.28,g-.029],.073,.059)}for(let O of[g,0])for(let X of[-1,1]){let $=_+X*.055;f("Braced bay","roof",[$,.3,O+(X>0?.17:o/2-.17)],[$,y(1)-.26,O+(X>0?o/2-.17:.17)],.094,.1)}for(let O=1;O<=c;O++){let N=function(k,K,et,mt){let ot=Math.ceil((mt-et)/.257),yt=(mt-et)/ot;m("Deck lining","sole",[[k,X-.009,mt],[K,X-.009,mt],[K,X-.009,et],[k,X-.009,et]]);for(let E=0;E<ot;E++){let V=et+(E+.5)*yt;h("Rough timber deck","trim",(k+K)/2,X-.032,V,K-k,.064,yt-.009),E%3===1&&h("Floor joist","wood",(k+K)/2,X-.129,V,K-k,.139,.096)}},X=y(O),$=y(O-1);for(let k=0;k<=l;k++)F(_+k*w,g,_+k*w,v,X-.21);for(let k of[g,v])F(_,k,p,k,X-.21);F(_,0,A,0,X-.21),F(T,0,p,0,X-.21);for(let k of[A,T])F(k,b,k,I,X-.211);if(O===c){N(_+w,p,g,b);for(let k=0;k<=6;k++){let K=_+w*k/6;h("Exposed joist","wood",K,X-.147,(g+b)/2,.106,.171,b-g)}h("Header","wood",_+w/2,X-.154,b,w,.174,.121)}else N(_,p,g,b);N(_,p,I,v),N(_,A,b,I),N(T,p,b,I);for(let k of[b,I])h("Trimmer joist","wood",R,X-.136,k,P,.15,.106);let Z=16,z=(I-b)/Z,J=a/Z;for(let k=0;k<Z;k++){let K=$+J*(k+1),et=I-z*(k+.5);h("Temporary tread","trim",R,K-.035,et,P-.14,.07,z+.012),(!k||k===Z-1)&&h("Step marker","yellow",R,K+.002,et+z*.38,P-.15,.006,.055)}for(let k of[-1,1]){let K=R+k*(P/2-.12);f("Stair stringer","wood",[K,$+.015,I],[K,X-.008,b],.108,.145);for(let et=0;et<=4;et++){let mt=et/4;h("Handrail post","wood",K,$+a*mt+.48,I-(I-b)*mt,.076,1.02,.076)}for(let et of[.56,.973])f("Stair rail","trim",[K,$+et,I],[K,X+et,b],.075,.082);for(let et of[b,0,I])h("Well post","wood",K,X+.46,et,.076,.92,.076);for(let et of[.48,.91])h("Well guard","trim",K,X+et,0,.072,.081,I-b)}for(let k of[-1,1]){for(let K=0;K<5;K++)h("Edge post","safety",k*p,X+.49,g+K*o/4,.055,.98,.055);for(let K of[.51,.95])h("Temporary rail","yellow",k*p,X+K,0,.052,.057,o),h("Temporary rail","yellow",0,X+K,k*v,r,.057,.052);for(let K=0;K<l;K++)h("Edge post","safety",_+(K+.5)*w,X+.49,k*v,.055,.98,.055)}if(O===c){for(let k of[_,_+w])F(k,0,k,v,X+2.79);F(_,v,_+w,v,X+2.79),zn(i,n+_+1.37,X,s+v-1.31,.92),Bn(i,n+_+2.78,X,s+v-1.26,.89,.25);for(let k=0;k<7;k++)h("Unlaid plank","trim",_+2.41,X+.042+Math.floor(k/3)*.086,-1.32+k%3*.254,3.63,.082,.24).rotation.y=(e()-.5)*.046}else O%2&&(Bn(i,n+_+1.13,X,s+2.16,1.06,-.083),Bn(i,n+_+2.48,X,s+2.32,.91,.176),zn(i,n+_+1.61,X,s-.97))}}function Of(i,t,e,n=!1){let s=[],r=[],o=[],a=[],l=n?t:t+1;for(let u=0;u<=i;u++)for(let h=0;h<l;h++){let[f,d,m,_]=e(h/t,u/i,h,u);if(s.push(f,d,m),r.push(f,m),o.push(_,_,_),u===0||!h&&!n)continue;let p=u*l+h,g=u*l+(h+l-1)%l;a.push(g-l,p-l,g,p-l,p,g)}let c=new pe;for(let[u,h,f]of[["position",s,3],["uv",r,2],["color",o,3]])c.setAttribute(u,new Jt(h,f));return c.setIndex(a),c.computeVertexNormals(),c}function Bf(i,t,e){let{pit:n,yard:s}=t.site,[r,o]=t.plot.map(x=>x/2),{box:a,mesh:l,face:c,rod:u}=ie(i);function h(x,w,R){let P=[];function I(A,T){let F=Math.ceil((T-A)/.32);for(let O=0;O<F;O++)P.push(A+(T-A)*O/F)}let b=n?[-R,x-w/2,x-w/2+n.run,x+w/2-n.run,x+w/2,R]:[-R,R];for(let A=1;A<b.length;A++)I(b[A-1],b[A]);return[...P,R]}let f=h(n?.x,n?.w,r),d=h(n?.z,n?.d,o).reverse(),m=Of(d.length-1,f.length-1,(x,w,R,P)=>{let I=f[R],b=d[P],A=n?Math.min(n.w/2-Math.abs(I-n.x),n.d/2-Math.abs(b-n.z)):0,T=n?Math.max(0,Math.min(1,A/n.run)):0,F=T*T*(3-2*T),O=.09*Math.cos(23*T+Math.sin(b*1.6+I))*Math.sin(T*Math.PI),X=.97-F*.26+O+.07*Math.sin(I*2+b)*Math.cos(b*.73)+.12*(e()-.5);return[I,n?-n.drop*F:0,b,X]});l("Graded earth","soil",m).castShadow=!1;for(let x of[-1,1])a("Plot edge","soil",0,-.033,x*(o-.007),2*r,.065,.014),a("Plot edge","soil",x*(r-.007),-.033,0,.014,.065,2*o);for(let x of[-1,1])for(let w=0;w<24;w++){let R=o-.24-w*.27,P=(s?.entry??0)+x*.89+.255*Math.sin(R*.61),I=a("Tyre tread","soil",P,.002,R,.31,.003,.085);I.rotation.y=x*.33+.13*Math.cos(R*.61);let b=.61+.26*e();I.userData.tint=[b,b,b]}if(!n)return;let{x:_,z:p,w:g,d:v,drop:y}=n;for(let x of[-1,1])for(let w of[-1,1]){let R=_+x*(g/2+.13),P=p+w*(v/2+.13);a("Survey stake","trim",R,.416,P,.053,.832,.053),a("Stake paint","safety",R,.808,P,.059,.14,.059),c("Pennant","yellow",[[R,.78,P],[R,.61,P],[R-x*.285,.719,P+.025]]),w===1&&u("Set-out line","white",[R,.58,P],[R,.58,p-v/2-.13],.009,5)}u("Set-out line","yellow",[_-g/2-.13,.58,p-v/2-.13],[_+g/2+.13,.58,p-v/2-.13],.009,5);for(let x of[-1,1]){let w=_+x*((g-2*n.run)/2-.64),R=p-1.14;a("Pad footing","drive",w,.125-y,R,1.04,.25,1.08);for(let P of[-1,1])for(let I of[-1,1])u("Starter bar","oxide",[w+P*.21,.23-y,R+I*.21],[w+P*.21,1.52-y,R+I*.21],.024,8),a("Rebar cap","safety",w+P*.21,1.52-y,R+I*.21,.074,.064,.074);for(let P=0;P<5;P++)for(let I of[-1,1])a("Cage tie","iron",w,.35+P*.205-y,R+I*.238,.487,.023,.023),a("Cage tie","iron",w+I*.238,.35+P*.205-y,R,.023,.023,.487)}}function eh(i,t,e,n,s,r){let{mesh:o}=ie(i),a=s==="gravel",l=r()*Math.PI*2,c=n*(a?.65:.73),u=r()*.33-.18;function h(d,m){let _=d*Math.PI*2,p=Math.sin(3*_+l)+.6*Math.sin(7*_-l)+.45*Math.sin(11*_),g=n*m*(1+.066*p),v=c*(1-Math.pow(m,1.23))*(1+.034*p*m);return[t+g*Math.sin(_)+u*(1-m),v,e+.86*g*Math.cos(_)]}o(a?"Gravel heap":"Sand heap",s,Of(15,48,(d,m)=>{let _=1-m*.999,[p,g,v]=h(d,_),y=a?.107:.048;return[p,g-.025+(r()-.5)*y*Math.sin(Math.PI*_),v,.84+.18*r()+.06*m]},!0));let f=new _r(1,0);for(let d=0;d<(a?154:26);d++){let m=r(),_=d%4?r()*.9+.1:1+r()*.16,[p,g,v]=h(m,_),y=.03+r()*(a?.089:.038),x=o("Loose aggregate",s,f);x.position.set(p,Math.max(.009,g-.016),v),x.scale.set(y,y*.72,y*1.28),x.rotation.set(r(),r()*5,r());let w=.45+r()*.78;x.userData.tint=[w,w,w]}}function Yx(i,t){let e=t.fenceStyle,n=[],s={style:e,runs:n,gates:[],leaves:[]};if(e==="none")return s;let[r,o]=t.plot.map(c=>c/2-.24),a=t.site.yard?.entry??0;function l(c,u,h,f,d=!1){let m=Math.ceil(f/3.4),_=f/m,p=d?.87:1.52,g=ie(i).group("Temporary fence",c,0,u,h),{box:v,beam:y}=ie(i,g);n.push([c,u,c+Math.cos(h)*f,u-Math.sin(h)*f,.09]);for(let x=0;x<=m;x++){let w=x*_;if(v("Fence foot","floor",w,.078,0,.225,.156,.411),v("Site post","zinc",w,p/2,0,.057,p,.062),v("Post marker","safety",w,p,0,.066,.086,.077),!x)continue;let R=w-_/2;for(let P of[.24,p-.06])v("Site rail","zinc",R,P,0,_,.051,.051);if(d){v("Safety barrier","safety",R,.556,0,_-.12,.22,.062);for(let P=-2;P<=2;P++)v("Reflector","white",R+P*Math.min(.5,_*.17),.556,.034,.176,.206,.012).rotation.z=-.35}else{for(let P=1;P<12;P++)v("Wire infill","steel",w-_*P/12,p*.55,0,.012,p-.28,.012);for(let P of[.52,.84,1.16])v("Wire tie","steel",R,P,0,_,.013,.014);x%3===0&&y("Panel brace","zinc",[w-_,.24,0],[w,p-.06,0],.041)}}}l(-r,-o,0,2*r);for(let c of[-1,1])l(c*r,-o,-Math.PI/2,2*o);return l(-r,o,0,r+a-2.42,!0),l(a+2.42,o,0,r-a-2.42,!0),s}function Zx(i,t){let{side:e,yard:n}=t.site,s=t.plot[1]/2,r=n?.entry??0,{box:o,rod:a}=ie(i),l=r-e*3.46,c=s-.45;for(let h of[-1,1])o("Notice post","wood",l+h*.574,.848,c,.092,1.696,.084);o("Site notice","steel",l,1.317,c,1.637,.758,.088),i.mark(i.root,"site",l,1.317,c+.046,1.596,.72);for(let h of[-1,1])for(let f=0;f<3;f++){let d=r+h*(1.99-f*.19),m=s-1-f*1.28;o("Cone foot","seal",d,.034,m,.368,.068,.368).rotation.y=f*.179;for(let[_,p,g,v,y]of[[.068,.5,.152,.018,"safety"],[.27,.1,.101,.074,"white"]])i.mesh("Traffic cone",new Ye(v,g,p,12),y).position.set(d,_+p/2,m)}let u=r+e*2.83;o("Floodlight base","steel",u,.104,s-1,.51,.208,.488),a("Light stand","zinc",[u,.2,s-1],[u,3.44,s-1],.044),o("Light yoke","steel",u,3.4,s-1,1.12,.054,.094);for(let h of[-1,1])o("Site light","safety",u+h*.309,3.605,s-1,.46,.292,.18).rotation.x=-.537,o("Lamp lens","light",u+h*.309,3.565,s-1.086,.407,.235,.014).rotation.x=-.537;i.anchors.frontDoor=[u,s-1],i.anchors.pathEdge=[r,s]}function jx(){let i={plot:[],house:[],footprint:[],paths:[],driveway:[],excavation:[],bed:[],stock:[]};function t(e,n,s,r,o){i[e].push([[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,l])=>[Math.round((n+a*r/2)*1e4),Math.round((s+l*o/2)*1e4)])])}return{layers:i,rect:t}}function zf(i,t,e){let{site:n,plot:s}=i,{frame:r,pit:o,containers:a,yard:l}=n,c=Ge(t^398706),{layers:u,rect:h}=jx();h("plot",0,0,...s),If(e.mats),e.mark=Pf(e,n),Bf(e,i,c),o&&(h("excavation",o.x,o.z,o.w,o.d),h("bed",o.x,o.z,o.w-2*o.run,o.d-2*o.run),Uf(e,o)),r&&(h("footprint",r.x,r.z,r.w+.52,r.d+.52),Ff(e,r,c));for(let f of a)Df(e,f),f.y||h("footprint",f.x,f.z,...f.yaw?[f.length+.24,2.2]:[2.2,f.length+.24]);for(let{x:f,z:d}of n.toilets)Nf(e,f,d),h("footprint",f,d,1.16,1.21);if(l)for(let{kind:f,x:d,z:m,w:_,d:p,radius:g,turn:v}of l.items)g?eh(e,d,m,g,f,c):f==="Bench"?Ql(e,d,m-.15):f==="Reels"?(zn(e,d,0,m-.64),zn(e,d,0,m+.72,.85)):f==="Cement"?th(e,d,m,c):f==="Crate"?(Bn(e,d,0,m,.947,(c()-.5)*.194),c()<.42&&Bn(e,d,.945,m,.836,.046)):$l(e,d,m,f,c,v),h("stock",d,m,_,p);else Jx(e,i,c,h);return u.house.push(...u.footprint),Zx(e,i),{boundary:Yx(e,i),projected:u}}function Jx(i,t,e,n){let{side:s,containers:r,frame:o,pit:a}=t.site,[l,c]=t.plot.map(f=>f/2),u=["Timber","Pipe","Rebar"];for(let f=2;f>0;f--){let d=Math.floor(e()*(f+1));[u[f],u[d]]=[u[d],u[f]]}for(let[f,d]of u.entries()){let m=s*(5.16+e()*.18),_=c-5.58+f*1.74;$l(i,m,_,d,e),n("stock",m,_,5.5,1.39)}for(let[f,d]of["sand","gravel"].entries()){let m=-s*(4.43+f*3.98),_=c-4.73+f*(r.length>1?1.67:.74),p=1.56+e()*.26;eh(i,m,_,p,d,e),n("stock",m,_,p*2,p*1.74)}let h=s*(l-1.75);if(Ql(i,h,c-2.63),n("stock",h,c-2.56,2.57,1.34),o&&a){let f=s*10.26;th(i,f,c-2.24,e),zn(i,f+s*1.36,0,c-3.11),zn(i,f+s*1.49,0,c-1.79,.84),n("stock",f+s*.75,c-2.49,3.02,2.38)}else{let f=-s*(l-1.39);zn(i,f,0,-5.31),zn(i,f,0,-3.97,.85),n("stock",f,-4.64,1.24,2.62)}for(let f=0;f<4;f++){let d=-s*((r.length>1?10.98:5.21)+1.18*f),m=c-1.36-e()*.25;Bn(i,d,0,m,.947,(e()-.5)*.194),(f===1||f===3&&e()>.47)&&Bn(i,d,.945,m,.836,.046),n("stock",d,m,.97,.97)}}var kf=i=>Math.round(i*1e5);function Kx(i,t){let e=[],n=[],s=[],r=[],o=new Map,a=new Set,l=new Map;for(let p of i)for(let[g,v]of Object.entries(p.geometry.attributes))["position","normal","uv"].includes(g)||l.has(g)||l.set(g,{size:v.itemSize,values:[]});i[0].material.vertexColors&&!l.has("color")&&l.set("color",{size:3,values:[]});let c=new oe,u=new Zt,h=new Q,f=new Q,d=new oe,m=new Q;for(let p of i){c.multiplyMatrices(t,p.matrixWorld),u.getNormalMatrix(c);let g=p.geometry.type==="BoxGeometry";g&&d.extractRotation(c),p.geometry.attributes.normal||p.geometry.computeVertexNormals();let{index:v,attributes:y}=p.geometry,{position:x,uv:w,normal:R}=y,P=v?v.count:x.count,I=[],b=[];for(let A=0;A<x.count;A++){h.fromBufferAttribute(x,A).applyMatrix4(c),f.fromBufferAttribute(R,A).applyNormalMatrix(u),g&&f.addScaledVector(m.fromBufferAttribute(x,A).transformDirection(d),.058).normalize();let T=[h.x,h.y,h.z].map(kf).join(","),F=w?.getX(A)??0,O=w?.getY(A)??0;if(p.material.name==="glass")(!["Glazing","Sliding glazing","Garden glass"].includes(p.name)||p.material.userData.commercial)&&(F=.25+.5*F);else if(p.material.map&&g){let $=R.getX(A)?p.scale.z:p.scale.x,N=R.getY(A)?p.scale.z:p.scale.y;F*=$,O*=N,["trim","wood","cedar","edge","shutter","accent","panel"].includes(p.material.name)&&(N>$&&([F,O]=[O,F]),F+=p.position.x,O+=p.position.y+p.position.z)}let X=T+":"+[f.x,f.y,f.z,F,O].map(kf).join(",");for(let[$,N]of l){let Z=y[$],z=[];for(let J=0;J<N.size;J++){let K=Z?Z.getComponent(A,J):$==="color"||$==="roughness"?1:0;$==="color"&&J<3&&p.userData.tint&&(K*=p.userData.tint[J]),z.push(K)}N.current=z,X+=":"+z.join(",")}if(!o.has(X)){o.set(X,e.length/3),e.push(h.x,h.y,h.z),s.push(F,O),n.push(f.x,f.y,f.z);for(let $ of l.values())$.values.push(...$.current)}I.push(o.get(X)),b.push(T)}for(let A=0;A<P;A+=3){if(p.geometry.type==="BoxGeometry"&&(A>=30&&["Shutter","Casing","Lintel","Mullion","Sash","Upper pane","Raised panel","Inset","Crossbar","Lantern"].includes(p.name)||A>=18&&A<24&&Math.abs(p.position.y-p.scale.y/2)<1e-5))continue;let T=[A,A+1,A+2].map(O=>v?v.getX(O):O),F=T.map(O=>b[O]).sort().join(";");a.has(F)||(a.add(F),r.push(...T.map(O=>I[O])))}}let _=new pe;_.setAttribute("position",new Jt(e,3)),_.setAttribute("uv",new Jt(s,2)),_.setAttribute("normal",new Jt(n,3));for(let[p,{size:g,values:v}]of l)_.setAttribute(p,new Jt(v,g));return _.setIndex(r),_}function Vf(i,t){let e=new Qt,n=new Map,s=new Map,r=new Map,o=new Set,a=0,l=0,c=0,u=0;for(let m of t)m.traverse(_=>o.add(_));function h(m,_,p){_.name=_.material.name+" / "+[...new Set(p.map(v=>v.name))].join(", "),_.userData.parts=p.map(v=>v.name),_.receiveShadow=!0,_.castShadow=p.some(v=>v.castShadow),m.add(_);let g=(_.geometry.index?.count??_.geometry.attributes.position.count)/3*(_.count||1);if(a+=g,p.every(v=>v.userData.boundary))c+=g,u++;else for(let v of p)v.userData.boundary&&(c+=v.geometry.index.count/3);l++}let f=(m,_,p)=>{m.has(_)||m.set(_,[]),m.get(_).push(p)};i.traverse(m=>{!m.isMesh||o.has(m)||(m.userData.underground?f(n,m.material,m):["Casing","Sash","Mullion","Baluster","Picket"].includes(m.name)?f(r,m.geometry.uuid+m.material.uuid,m):f(s,m.material,m))});for(let m of r.values()){let _=m[0];if(m.length<6){for(let v of m)f(s,v.material,v);continue}let p=_.geometry;if(_.material.vertexColors&&!p.attributes.color){p=p.clone();let v=new Float32Array(p.attributes.position.count*3).fill(1);p.setAttribute("color",new le(v,3))}let g=new dr(p,_.material,m.length);m.forEach((v,y)=>{g.setMatrixAt(y,v.matrixWorld),v.userData.tint&&g.setColorAt(y,new Gt(...v.userData.tint))}),h(e,g,m)}function d(m,_){let p=m.matrixWorld.clone().invert();for(let[g,v]of _)h(m,new we(Kx(v,p),g),v)}if(n.size){let m=new Qt;m.name="Basement",m.userData.underground=!0,e.add(m),d(m,n)}d(e,s);for(let m of t){e.attach(m);for(let _ of m.userData.garage?m.children:[m]){let p=new Map;for(let g of _.children)f(p,g.material,g);_.clear(),d(_,p)}m.userData.closed=m.quaternion.clone(),m.userData.slideDistance&&(m.userData.origin=m.position.clone()),m.userData.inverse=m.matrixWorld.clone().invert()}return e.updateMatrixWorld(),{root:e,triangles:a,draws:l,fenceTriangles:c,fenceDraws:u}}var $x=ud(Hf(),1);function Qx(i){let t=i.geometry.attributes.position,e=new Q,n=[];for(let o=0;o<t.count;o++)e.fromBufferAttribute(t,o).applyMatrix4(i.matrixWorld),n.push([Math.round(e.x*1e4),Math.round(e.z*1e4)]);n.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);function s(o){let a=[];for(let l of o){for(;a.length>1;){let c=a.at(-2),u=a.at(-1);if((u[0]-c[0])*(l[1]-c[1])>(u[1]-c[1])*(l[0]-c[0]))break;a.pop()}a.push(l)}return a.pop(),a}let r=s(n).concat(s(n.reverse()));return r.length<3?null:[r]}function Gf(i){let t={footprint:[],house:[],paths:[],driveway:[],plot:[]};return i.traverse(e=>{if(!e.isMesh||e.userData.boundary||e.userData.landscape||["Boundary","Shrub","Bloom","Paver seam","Concrete joint"].includes(e.name))return;let n=e.userData.projection||{Lawn:"plot",Walk:"paths",Landing:"paths",Drive:"driveway",Floor:"footprint"}[e.name],s=Qx(e);s&&t[n||"house"].push(s)}),t.house.push(...t.footprint),t}function Wf(i,t){let{box:e}=t,{door:n,patio:s,shed:r}=i.yard,o=Math.sign(n),a=i.x-n,l=-i.d/2;i.backDoor!==!1&&ey(t,a,l,o,s);let c=i.holes.find(u=>u.block==="Main"&&u.face==="back"&&u.kind==="window"&&u.u*o<0);c&&ty(t,i.x-c.u,l);for(let u of[-1,1])e("Rear corner","trim",i.x+u*(i.w/2-.056),1.55,l,.115,3.1,.12);!i.frontYard&&!i.sheds&&r&&ny(i,t,l,o,r)}function ty({box:i},t,e){i("Window box","shutter",t,.67,e-.22,2.28,.3,.41),i("Box liner","inside",t,.823,e-.22,2.17,.01,.32).userData.landscape=!0;for(let n of[-1,1])i("Box strap","iron",t+n*.79,.67,e-.43,.049,.31,.025).userData.landscape=!0,i("Box bracket","iron",t+n*.79,.5,e-.22,.05,.04,.43).userData.landscape=!0}function ey({box:i},t,e,n,s){let r=s==="pergola",o=s==="veranda",a=o?5.4:r?4.3:3.65,l=o?2.35:1.95,c=t+n*(a/2-1.37);for(let h=0;h<10;h++){let f=i("Deck plank","wood",c,.052,e-(h+.5)*l/10,a,.104,l/10-.012);f.userData.tint=ei(t,h,e)}if(i("Deck fascia","wood",c,.065,e-l,a,.13,.09),r||o){for(let h of[-1,1]){let f=c+h*(a/2-.14);i("Porch post","trim",f,1.31,e-l+.12,.15,2.62,.15),i("Post base","shutter",f,.32,e-l+.12,.23,.5,.23),i("Knee brace","trim",f-h*.28,2.35,e-l+.12,.12,.82,.12).rotation.z=h*.78}if(i("Porch beam","trim",c,2.57,e-l+.12,a+.28,.2,.18),r){i("Ledger","wood",c,2.59,e-.08,a,.15,.16);for(let h=-5;h<=5;h++)i("Pergola rafter","wood",c+h*a/10,2.73,e-l/2-.12,.11,.16,l+.3)}else i("Veranda roof","roof",c,2.8,e-l/2-.12,a+.32,.16,l+.3).rotation.x=-.13,i("Drip edge","trim",c,2.63,e-l-.26,a+.4,.13,.11)}else if(s==="canopy")for(let h=-4;h<=4;h++)i("Striped awning",h%2?"trim":"accent",t+h*.23,2.51,e-.61,.23,.1,1.38).rotation.x=-.31;let u=t+n*1.52;i("Garden bench","shutter",u,.54,e-1.28,1.34,.12,.52);for(let h of[-1,1])i("Bench leg","wood",u+h*.51,.3,e-1.28,.12,.43,.4);for(let h of[.78,1])i("Bench back","shutter",u,h,e-1.06,1.34,.18,.075);for(let h of[-1,1])i("Back support","wood",u+h*.54,.8,e-1.02,.08,.61,.09);i("Porch light","gold",t-n*.81,1.83,e-.13,.19,.33,.28),i("Light cap","edge",t-n*.81,2.02,e-.13,.29,.08,.34)}function ny(i,t,e,n,s){let r=n*(i.plot[0]/2-2.2),o=i.rearWing?-i.plot[1]/2+2.1:e-4.42;Ya(s,r,o,n,t);for(let a=0;a<3;a++){let l=t.slab("Garden stone","path",r-n*(1.55+a*.65),o+.13*a,.54,.66,.008);l.userData.projection="paths"}}function Ya(i,t,e,n,{root:s,box:r,face:o,opening:a}){let l=new Qt;l.name="Garden shed",s.add(l),l.position.set(t,0,e),l.rotation.y=n===0?Math.PI:-n*Math.PI/2;let c=i==="studio",u=i==="barn",h=c?1.54:u?1.45:1.24,f=c?1.02:1.22,d=2.41,m=u?"accent":c?"shutter":"wall",_=(x,w,...R)=>r(x,w,...R,l),p=(x,w,R)=>o(x,w,R,l);p("Floor","floor",[[-h,0,f],[h,0,f],[h,0,-f],[-h,0,-f]]),_("Shed back",m,0,d/2,-f,2*h,d,.075);for(let x of[-1,1]){_("Shed side",m,x*h,d/2,0,.08,d,2*f);for(let w of[-1,1])_("Corner trim","trim",x*h,d/2,w*f,.135,d,.135);_("Shed casing","trim",x*(h+.052),1.36,0,.08,1.03,1.29),_("Garden glass","glass",x*(h+.103),1.36,0,.035,.83,1.1),_("Sash","trim",x*(h+.14),1.36,0,.05,.055,1.12),_("Mullion","trim",x*(h+.14),1.36,0,.05,.87,.055)}let g=c?-.52:0;for(let[x,w]of[[-h,g-.5],[g+.5,h]])_("Door jamb",m,(x+w)/2,d/2,f,w-x,d,.08);_("Shed header",m,g,(d+2.12)/2,f,1,d-2.12,.08);let v=new Qt;v.position.z=f,l.add(v),a({kind:"door",face:"shed",w:1,h:2.12,y:0,u:g},v);let y=c?[[-h,.11],[h,.71]]:u?[[-h,0],[-h*.62,.8],[0,1.14],[h*.62,.8],[h,0]]:[[-h,0],[0,.81],[h,0]];for(let x=1;x<y.length;x++){let[w,R]=y[x-1],[P,I]=y[x];for(let T of[-1,1]){let F=[[w,d,T*f],[P,d,T*f]];I&&F.push([P,d+I,T*f]),R&&F.push([w,d+R,T*f]),p("Shed gable",m,F)}let b=Math.atan2(I-R,P-w),A=Math.hypot(P-w,I-R)+.18;_("Shed roof","roof",(w+P)/2,d+(R+I)/2+.025,0,A,.14,2*f+.44).rotation.z=b;for(let T of[-1,1])_("Shed fascia","trim",(w+P)/2,d+(R+I)/2+.025,T*(f+.22),A,.17,.06).rotation.z=b}}function Xf(){let i=[],t=[],e=[],n=[];function s(o,a,l,c,u,h){let f=i.length/3;i.push(...o,...a),t.push(l,c,l+o.distanceTo(a),c);for(let d=0;d<2;d++)for(let m of h)n.push(u*m);f&&(e.push(f-2,f-1,f),o.distanceToSquared(a)>1e-10&&e.push(f,f-1,f+1))}function r(){let o=new pe;o.setAttribute("position",new Jt(i,3)),o.setAttribute("uv",new Jt(t,2)),o.setAttribute("color",new Jt(n,3)),o.setIndex(e);let a=o.toNonIndexed();return a.computeVertexNormals(),a}return{row:s,geometry:r}}function iy(i,t){let e=i.geometry.attributes.position,n=e.getX(0),s=e.getX(1),r=e.getY(0),o=e.getY(2),{row:a,geometry:l}=Xf(),{x:c,z:u}=i.parent.position,h=Math.sin(c*23+u*13+(t&255))*3,f=p=>Math.floor((p+1e-5)/ti);function d(p,g,v,y){a(new Q(n,p,g),new Q(s,p,g),n+h,p,v,ei(c,y,u+h))}let m=p=>.004+.018*(1-(p/ti-f(p)));d(r,m(r),1,f(r));for(let p=f(r)+1;p*ti<o-1e-5;p++)d(p*ti,.004,.9,p-1),d(p*ti,.022,1,p);let _=Math.floor((o-1e-5)/ti);return d(o,_<f(o)?.004:m(o),1,_),l()}function sy(i,t){let e=i.geometry.attributes.position,n=p=>new Q().fromBufferAttribute(e,p),s=e.getY(0)>e.getY(2),r=n(s?3:0),o=n(s?2:1),a=n(s?1:2),l=n(s?0:e.count-1),c=o.clone().sub(r).normalize(),u=l.clone().sub(r).dot(c),h=Math.sqrt(Math.max(0,l.distanceToSquared(r)-u*u)),{row:f,geometry:d}=Xf(),m=Math.cos(r.x*11+r.z*7+(t&255))*2;function _(p,g,v){let y=p/h,x=r.clone().lerp(l,y),w=o.clone().lerp(a,y);x.y+=g,w.y+=g,f(x,w,m+y*u,p,v,ei(r.x,Math.floor((p-.001)/zs),r.z+m))}_(0,.023,1);for(let p=1;p*zs<h-.001;p++)_(p*zs,.007,.89),_(p*zs,.023,.68);return _(h,.01,1),d()}var ry=new Set(["Balcony floor","Lobby canopy","Seat","Parapet","Coping","Planter","Canopy","Column guard","Canopy column","Island curb","Display unit","Dispenser","Pump cap","Pump toe","Price board","Brand board","Air cabinet","Service ledge","Counter base","Shop awning","Roof plant","Wheel stop","Kiosk roof","Cap","Post shoe"]);function oy(i){let{x:t,y:e,z:n}=i.scale,s=Math.min(.032,t*.15,e*.18,n*.15),r=new mi,o=t/2-s,a=n/2-s;r.moveTo(-o,-a),r.lineTo(o,-a),r.lineTo(o,a),r.lineTo(-o,a),r.closePath();let l=new ki(r,{depth:e-2*s,bevelSize:s,bevelThickness:s,bevelSegments:1});l.translate(0,0,s-e/2).rotateX(-Math.PI/2);let{normal:c,position:u}=l.attributes,h=new Map;for(let f=0;f<u.count;f++){let d=new Q().fromBufferAttribute(u,f).toArray().map(m=>Math.round(m*1e5)).join(",");h.has(d)||h.set(d,[]),h.get(d).push([f,new Q().fromBufferAttribute(c,f)])}for(let f of h.values())for(let[d,m]of f){let _=m.clone();for(let[,p]of f)m.dot(p)>.64&&_.addScaledVector(p,.12);c.setXYZ(d,..._.normalize().toArray())}i.scale.setScalar(1),i.updateMatrixWorld(!0),i.geometry=l}function qf(i,t){i.traverse(e=>{e.isMesh&&(!e.userData.boundary&&ry.has(e.name)&&e.geometry.type==="BoxGeometry"&&oy(e),e.name==="Clapboard"&&e.material.name==="wall"&&(e.geometry=iy(e,t)),(e.name==="Roof profile"||e.name==="Hip end")&&e.material.name==="roof"&&(e.geometry=sy(e,t)))})}function Yf(i,t,e,n,s){if(i==="glass"||i==="craftsman"){let r=i==="glass",o=r?.085:.115,a=r?.2:e*.64,l=e-o;for(let c of[o/2,t-o/2])n("Door stile","accent",c,e/2,0,o-.006,e,.09);if(n("Door head","accent",t/2,e-o/2,0,t-2*o+.006,o,.09),n("Door base","accent",t/2,a/2,0,t-2*o+.006,a,.09),n("Door glazing",s,t/2,(a+l)/2,0,t-2*o+.006,l-a,.032),r){n("Kick plate","iron",t/2,.1,.05,t-.02,.14,.015),n("Pull","iron",t-o/2,e*.5,.086,.032,e*.38,.035);for(let c of[.33,.67])n("Pull mount","iron",t-o/2,e*c,.058,.032,.036,.06);return}for(let c of[1,2])n("Door muntin","accent",o+(t-2*o)*c/3,(a+l)/2,0,.035,l-a,.068),n("Recessed panel","accent",t*c/3,a*.47,.05,t*.25,a*.74,.035);n("Door shelf","accent",t/2,a-.045,.069,t-.09,.073,.1)}else if(n("Door leaf","accent",t/2,e/2,0,t-.012,e,.09),i==="plank"){for(let r=1;r<6;r++)n("Board joint","edge",t*r/6,e/2,.046,.012,e-.03,.008);for(let r of[.19,.81])n("Strap hinge","iron",t*.21,e*r,.06,t*.42,.064,.025)}else if(i==="flush")for(let r of[.25,.5,.75])n("Door reveal","iron",t/2,e*r,.047,t-.04,.012,.01);else{n("Upper pane","glass",t/2,1.61,.052,t-.31,.58,.03),n("Crossbar","trim",t/2,1.61,.078,t-.31,.045,.03);for(let r of[.28,.72])n("Raised panel","accent",t*r,.62,.06,t*.32,.87,.045)}n("Brass handle","gold",t-.14,1.03,.115,.085,.095,.13)}function Zf(i,t,e,n){if(i!=="picture"){if(i==="grid"){for(let r of[1/3,2/3])n("Sash","trim",0,e*r,.055,t,.042,.055);let s=Math.max(2,Math.round(t/.65));for(let r=1;r<s;r++)n("Mullion","trim",t*(r/s-.5),e/2,.05,.042,e,.06)}else if(i==="casement")n("Mullion","trim",0,e/2,.05,.086,e,.06),n("Casement latch","iron",.025,e*.45,.093,.024,.14,.035);else if(i==="transom")n("Transom","trim",0,e*.77,.055,t,.073,.06);else if(n("Sash","trim",0,e*.57,.055,t,.06,.06),i!=="bathroom")for(let s of t>2?[-1,1]:[0])n("Mullion","trim",t*s/4,e/2,.05,.055,e,.06)}}var ni=Q,fn=Math.PI,ay=new Nn;function cy(i,t,e,n,s,r){let o=Ge(t^154849651),a=s-n,l=Math.min(a*.73,i.porch?2.58:1.58),c=a-l,u=-Math.sign(i.entry||1),h=i.parkX===null?i.plot[0]/2-u*e-1:Math.sign(i.parkX-e)===u?Math.abs(i.parkX-e)-(i.garage||3.5)/2-1:i.plot[0]/2-u*e-1,f=u*Math.max(0,Math.min(h,c*(.54+.23*o()),2.45)),d=[[e,n],[e,n+l]];c>4.5?d.push([e+f,n+l+c*.4],[e+f,s-c*.38],[e+f*.46,s-c*.16],[e+f*.46,s]):d.push([e+f,s-Math.max(.4,c*.23)],[e+f,s]);let m=.71;for(let _=1;_<d.length;_++){let[p,g]=d[_-1],[v,y]=d[_],x=[[p-m,.002,g],[p+m,.002,g],[v+m,.002,y],[v-m,.002,y]],w=r("Walk","path",x);w.castShadow=!1,x.forEach(([R,,P],I)=>w.geometry.attributes.uv.setXY(I,R,-P))}return d.at(-1)}function jf(i,t,e){i.yard&&(i={...i,holes:Gl(i)});let n=new Qt,s=[],r={},o=n,a=(E,V,at)=>new Gt(E).lerp(new Gt(V),at),l={...i.palette,wood:"#846c56",edge:"#5c5147",brick:"#b5a496",gold:"#dfbf8b",frost:"#a8aca9",zinc:"#858784",glass:"#696b69",light:"#292b2c",stucco:i.palette.wall,stone:a(i.palette.wall,"#b0aa9c",.83),cedar:a("#a77b55",i.palette.wall,.04),iron:"#3e4446",floor:"#736e68",inside:"#55473c",path:"#b4aa99",drive:"#b2b3af",plot:"#b4ac98",line:"#eeeade",joint:"#746f66",leaf:"#498557",lime:"#649046",flower:"#ffe4a0",panel:"#c5beb0"};if(!i.station&&!i.apartments&&!i.site){let E=new Gt(i.palette.wall),{h:V,s:at,l:lt}=E.getHSL({});l.wall=E.setHSL(V,Math.min(lt>.54?.17:.36,at),Math.min(.48,lt))}let c={iron:.63,zinc:.64,accent:.24,roof:.28,trim:.23,shutter:.3,panel:.33,safety:.24};for(let[E,V]of Object.entries(l)){let at=i.station&&["accent","trim","roof","shutter","lime"].includes(E)||i.site&&["accent","roof","shutter"].includes(E),lt=i.shop&&E==="trim"?"plaster":i.shop&&E==="accent"||at?"metal":E==="plot"?"aggregate":E==="drive"?"cement":i.apartments&&E==="trim"?"plaster":i.apartments&&E==="shutter"?"metal":null,tt={color:xf(E,V,i.station||i.site),side:Ae},q=at||["zinc","iron","panel","safety"].includes(E)?c[E]||.2:0;r[E]=E==="light"?new Zn(tt):new xn({...tt,roughness:E==="frost"?.52:.89,metalness:q,...E==="glass"?yf():lt?Qi(lt):Mf(E,t)}),r[E].name=E,r[E].vertexColors=["roof","wall","cedar","wood","edge","trim","shutter","accent"].includes(E),r[E].roughnessMap&&(r[E].onBeforeCompile=Hr)}!i.station&&!i.site&&(r.membrane=new xn({name:"membrane",side:Ae,...Qi("membrane")}),r.membrane.onBeforeCompile=Hr,r.membrane.color=r.roof.color),r.clearGlass=new xn({name:"clearGlass",color:"#a9dce8",side:Ae,transparent:!0,depthWrite:!1,opacity:.24,roughness:.075});function u(E,V,at,lt=o){let tt=new we(V,r[at]);return tt.name=E,tt.castShadow=!0,tt.receiveShadow=!0,lt.add(tt),tt}function h(E,V,at,lt,tt,q,ht,U,_t){let ct=u(E,ay,V,_t);return ct.position.set(at,lt,tt),ct.scale.set(q,ht,U),!i.station&&ct.material.vertexColors&&(!i.site||["wood","trim","edge","cedar"].includes(V))&&(ct.userData.tint=ei(at,lt,tt+(t&255))),ct}function f(E){return E.userData.landscape=!0,E}function d(E,V,at,lt=o){let tt=new pe,q=[],ht=new ni(...at[0]),U=new ni(...at[1]).sub(ht).normalize(),_t=new ni().crossVectors(U,new ni(...at[2]).sub(ht)).normalize().cross(U);for(let ct of at){let Y=new ni(...ct).sub(ht);q.push(Y.dot(U),Y.dot(_t))}return tt.setAttribute("position",new Jt(at.flat(),3)),tt.setAttribute("uv",new Jt(q,2)),tt.setIndex(at.length===3?[0,1,2]:[0,1,2,0,2,3]),tt.computeVertexNormals(),u(E,tt,V,lt)}function m(E,V,at,lt,tt){let q=new ni(...lt).sub(new ni(...at)),ht=new ni(...at).addScaledVector(q,.5),U=h(E,V,...ht.toArray(),tt,q.length()+.05,tt);return U.quaternion.setFromUnitVectors(new ni(0,1,0),q.normalize()),U}let{w:_,d:p,x:g,parkingSide:v,garage:y,plot:[x,w]}=i,R=w/2,P=3.1,I={};function b(E,V,at,lt,tt,q,ht){let U=d(E,V,[[at-tt/2,ht,lt+q/2],[at+tt/2,ht,lt+q/2],[at+tt/2,ht,lt-q/2],[at-tt/2,ht,lt-q/2]]);return U.castShadow=!1,U}if(i.shop){let E=wf(i,{root:o,box:h,slab:b,face:d,mats:r,doors:s,anchors:I,world:e});return yt(E)}if(i.site){let{boundary:E,projected:V}=zf(i,t,{root:o,box:h,mesh:u,face:d,mats:r,doors:s,anchors:I,world:e});return yt(E,V)}if(i.station){let E=Rf(i,I,{root:o,box:h,slab:b,wall:$,mesh:u,mats:r,face:d,world:e});return yt(E)}if(i.apartments){let E=Sf(i,I,{root:o,box:h,slab:b,face:d,wall:$,profileRoof:z,drain:N,world:e});return yt(E)}let A=g+i.entry,T=p/2+i.entryDepth,F=T-(i.setback||0);I.frontDoor=[A,F],I.pathEdge=cy(i,t,A,F,R,d),i.parkX!==null&&Object.assign(I,{parkingEntrance:[i.parkX,i.parkZ],drivewayEdge:[i.parkX,R]}),e||b("Lawn","plot",0,0,x,w,-.018);let O=ks(i,t,I,n,h,e);if(!e&&O.style!=="none")for(let E of[-1,1])b("Boundary","line",0,E*(R-.035),x,.07,-.012),b("Boundary","line",E*(x/2-.035),0,.07,w,-.012);if(i.parkX!==null){b("Drive","drive",i.parkX,(i.parkZ+R)/2,y?y-.5:3.1,R-i.parkZ,.003);for(let E=R-2.6;E>i.parkZ;E-=2.6)b("Concrete joint","joint",i.parkX,E,y?y-.5:3.1,.027,.008);y>5&&b("Concrete joint","joint",i.parkX,(i.parkZ+R)/2,.027,R-i.parkZ,.008)}function X(E,V){let{kind:at,w:lt,h:tt,y:q,u:ht}=E,U=at==="window",_t=at==="garage";function ct(Et,bt,L,C,nt,dt,It,wt){return h(Et,bt,ht+L,q+C,nt,dt,It,wt,V)}function Y(...Et){return f(ct(...Et))}if(U){let Et=(bt,L,C)=>[ht+bt,L+E.y,C];for(let bt of[-1,1]){let L=bt*lt/2,C=L-bt*.055;f(d("Sash bevel","trim",[Et(L,0,.081),Et(C,.055,.021),Et(C,tt-.055,.021),Et(L,tt,.081)],V));let nt=bt===1?tt:0,dt=nt-bt*.055;f(d("Sash bevel","trim",[Et(-lt/2,nt,.081),Et(lt/2,nt,.081),Et(lt/2-.055,dt,.021),Et(.055-lt/2,dt,.021)],V))}}else{Y("Threshold","zinc",0,.014,-.036,lt,.028,.24);for(let Et of[-1,1])Y("Door lining","wood",Et*(lt/2+.026),tt/2,-.103,.052,tt,.19)}for(let Et of[-1,1])if(ct("Casing","trim",Et*(lt/2+.052),tt/2,.05,.105,tt+.14,.14),U&&(E.shutters??(i.shutters&&E.face==="front"))){let bt=Et*(lt/2+.245);ct("Shutter","shutter",bt,tt/2,.03,.27,tt+.06,.1);for(let C of[-1,1])Y("Shutter stile","shutter",bt+C*.117,tt/2,.095,.036,tt+.06,.047);let L=Math.ceil(tt/.091);for(let C=0;C<L;C++){let nt=q+tt*C/L,dt=nt+tt/L,It=[[ht+bt-.103,nt,.12],[ht+bt+.103,nt,.12],[ht+bt+.103,dt,.081],[ht+bt-.103,dt,.081]];f(d("Shutter louver","shutter",It,V))}for(let C of[.09,.91])Y("Shutter hinge","iron",bt-Et*.081,tt*C,.125,.124,.032,.018)}ct("Lintel","trim",0,tt+.07,.055,lt+.29,.14,.16),Y("Drip cap",i.station?"zinc":"trim",0,tt+.155,.079,lt+.34,.042,.206).rotation.x=.11;let xt=E.style??(U?i.windowStyle:_t?i.garageStyle:i.doorStyle),At=E.clear?"clearGlass":"glass";if(U&&E.room!=="bathroom"&&(xt==="slider"||!xt&&E.room==="balcony")){ct("Sliding glazing",At,0,tt/2,0,lt,tt,.04),ct("Meeting rail","trim",0,tt/2,.04,.075,tt,.09),ct("Slider pull","iron",.12,1,.075,.04,.29,.05);return}if(U){let Et=E.room==="bathroom";if(ct("Glazing",Et?"frost":At,0,tt/2,0,lt,tt,.035),ct("Sill","trim",0,-.055,.095,lt+.35,.12,.25),Y("Sill apron","trim",0,-.142,.058,lt+.18,.063,.1),Zf(xt??(Et?"bathroom":"sash"),lt,tt,ct),Et){let bt=tt+.325;ct("Exhaust frame","trim",0,bt,.055,.44,.31,.11),ct("Exhaust duct","iron",0,bt,.12,.37,.245,.035);for(let L=-2;L<=2;L++)ct("Vent louver","zinc",0,bt+L*.048,.16,.375,.026,.09).rotation.x=.36;ct("Rain hood","trim",0,bt+.155,.11,.48,.04,.24).rotation.x=.18;return}if((E.awning??(i.awning&&E.face==="front"&&(E.block==="Bay"||!i.bay&&i.w<12)))&&(ct("Canopy","accent",0,tt+.16,.34,lt+.38,.09,.83).rotation.x=.34,ct("Valance","accent",0,tt+.01,.72,lt+.38,.14,.05),i.yard))for(let bt of[-1,1])ct("Canvas stripe","trim",bt*(lt/2-.05),tt+.17,.34,.095,.095,.835).rotation.x=.34,ct("Valance stripe","trim",bt*(lt/2-.05),tt+.01,.726,.095,.14,.055);return}let gt=new Qt;gt.name=_t?"Garage door":E.face+" door",gt.position.set(ht-lt/2,_t?tt:0,0),V.add(gt),s.push(gt),gt.userData={garage:_t,open:!1,t:0,w:lt,h:tt};let St=(Et,bt,L,C,nt,dt,It,wt)=>h(Et,bt,L,C,nt,dt,It,wt,gt);if(_t){let bt=tt/5,L=Math.round(lt/.86);for(let C=0;C<5;C++){let nt=new Qt;if(nt.position.set(0,-tt+C*bt,-.12),gt.add(nt),h("Section","panel",lt/2,bt/2,0,lt-.015,bt-.016,.09,nt),xt==="slatted")for(let dt of[.25,.75])h("Garage slat","trim",lt/2,bt*dt,.054,lt-.065,bt*.35,.032,nt);else for(let dt=0;dt<L;dt++){let It=xt==="glass"||C===4;h("Inset",It?"glass":"trim",(dt+.5)*lt/L,bt/2,.054,lt/L-.09,.29,.034,nt),It||f(h("Field panel","panel",(dt+.5)*lt/L,bt/2,.075,lt/L-.19,.192,.029,nt))}}for(let C of[ht-lt/2-.04,ht+lt/2+.04]){let nt=gf(tt);for(let dt=1;dt<nt.length;dt++){let[It,wt]=nt[dt-1],[Ft,Dt]=nt[dt];h("Door track","zinc",C,tt+(It+Ft)/2,(wt+Dt)/2,.052,Math.hypot(Ft-It,Dt-wt)+.005,.052,V).rotation.x=Math.atan2(Dt-wt,Ft-It)}h("Track hanger","zinc",C,(tt+.4+3.1)/2,-tt,.045,3.1-tt-.4,.045,V)}}else(E.motion==="slide-left"||E.motion==="slide-right")&&(gt.position.z=-.2,gt.userData.slideDistance=(E.motion==="slide-left"?-1:1)*lt,ct("Door rail","iron",gt.userData.slideDistance/2,tt+.06,-.2,lt*2,.08,.09)),Yf(xt,lt,tt,St,At),xt!=="glass"&&(f(St("Handle plate","gold",lt-.14,1.035,.054,.073,.22,.018)),f(St("Lever","gold",lt-.209,1.052,.167,.174,.034,.036)))}function $(E,V){let at=new Qt;at.name=E.name+" "+V;let lt=["left","right"].includes(V),tt=lt?E.d:E.w;at.position.set(E.x+(V==="right"?1:V==="left"?-1:0)*E.w/2,E.base||0,E.z+(V==="front"?1:V==="back"?-1:0)*E.d/2),at.rotation.y={front:0,back:fn,left:-fn/2,right:fn/2}[V],o.add(at);let q=e?.wall(E,V),ht=i.holes.filter(Y=>Y.block===E.name&&Y.face===V&&!q?.blocked(Y));if(E.name==="Main"&&V==="back"&&i.rearWing){let Y=i.blocks.find(xt=>xt.name==="Rear wing");ht.push({u:E.x-Y.x,w:Y.w,skip:!0})}if(E.name==="Main"&&V==="front")for(let[Y,xt]of i.intervals)ht.push({u:(Y+xt)/2,w:xt-Y,skip:!0});function U(Y,xt,At,gt){xt-Y<1e-4||gt-At<1e-4||(q?q.draw(Y,xt,At,gt,_t):_t(Y,xt,At,gt))}function _t(Y,xt,At,gt){let St=i.station?"stucco":i.apartments?i.apartments.style===1?"brick":i.apartments.premium?"stucco":"stone":"wall",bt=d("Clapboard",St,[[Y,At,0],[xt,At,0],[xt,gt,0],[Y,gt,0]],at).geometry.attributes.uv;for(let L=0;L<4;L++)bt.setXY(L,bt.getX(L)+Y,bt.getY(L)+At);!i.apartments&&At===0&&h("Foundation",i.station?"shutter":E.base?"trim":"stone",(Y+xt)/2,.11,0,xt-Y,.22,.075,at)}let ct=-tt/2;for(let Y of ht.sort((xt,At)=>xt.u-At.u)){let xt=Y.u-Y.w/2,At=Y.u+Y.w/2;U(ct,xt,0,E.h),ct=At,!Y.skip&&(U(xt,At,0,Y.y),U(xt,At,Y.y+Y.h,E.h),X(Y,at))}U(ct,tt/2,0,E.h)}function N(E,V,at,lt,tt=0,q=!1){if(lt-at<1)return;let ht=new Qt;ht.rotation.y={front:0,back:fn,left:-fn/2,right:fn/2}[V],ht.position.set(E.x,E.base||0,E.z),o.add(ht);let U=(V==="front"||V==="back"?E.d:E.w)/2,_t=E.h+tt,ct=(at+lt)/2,Y=lt-at,xt=i.holes.filter(Et=>Et.block===E.name&&Et.face===V),At=Et=>xt.every(bt=>Math.abs(Et-bt.u)>bt.w/2+((bt.shutters??(i.shutters&&V==="front"))&&bt.kind==="window"?.47:.26)),gt;for(let Et=.18;Et<Y/2;Et+=.08){let bt=[at+Et,lt-Et];if(gt=(q?bt.reverse():bt).find(At),gt!==void 0)break}if(gt===void 0)return;h("Gutter bed","zinc",ct,_t-.115,U+.35,Y,.04,.18,ht),h("Gutter lip","zinc",ct,_t-.055,U+.43,Y,.14,.035,ht);for(let Et of[at,lt])h("End cap","zinc",Et,_t-.055,U+.35,.03,.14,.19,ht);function St(Et,bt,L,C){let nt=u("Downpipe",new Ye(.063,.063,Math.hypot(L-Et,C-bt)+.045,10),"zinc",ht);nt.position.set(gt,(Et+L)/2,U+(bt+C)/2),nt.rotation.x=Math.atan2(C-bt,L-Et)}h("Outlet","zinc",gt,_t-.17,U+.35,.155,.12,.155,ht),St(_t-.2,.35,_t-.46,.105),St(_t-.46,.105,.29,.105),St(.29,.105,.135,.34);for(let Et of[.55,_t-.65])h("Pipe strap","iron",gt,Et,U+.085,.155,.052,.18,ht);if(i.apartments)for(let Et=3;Et<_t-1;Et+=3.1)h("Pipe strap","iron",gt,Et,U+.085,.155,.052,.18,ht);E.base||h("Splash block","stone",gt,.042,U+.46,.28,.084,.55,ht)}function Z(E,V){let at=E.name==="Main",lt=E.name==="Garage";if(V==="cross"||V==="hip")for(let U of[-1,1]){if(at&&y&&U===v||lt&&U!==v)continue;let _t=!at&&!lt&&!E.base;N(E,U===1?"right":"left",-E.d/2,E.d/2,0,_t?U===-1:U===1)}if(V==="cross")return;let tt=E.w/2;if(!at){N(E,E.name==="Rear wing"?"back":"front",-tt,tt),E.base&&N(E,"back",-tt,tt,0,!0);return}let q=i.blocks.find(U=>U.name==="Rear wing");if(q){let U=E.x-q.x;N(E,"back",-tt,U-q.w/2-.28),N(E,"back",U+q.w/2+.28,tt,0,!0)}else N(E,"back",-tt,tt,0,i.yard?.door>0);if(V==="shed")return;let ht=-tt;for(let[U,_t]of[...i.intervals,[tt+.28,tt]])N(E,"front",ht,U-.28,V==="saltbox"?.37:0,ht!==-tt),ht=_t+.28}function z(E,V){i.yard&&Z(E,V);let at=V==="cross",lt=(E.base||0)+E.h,tt=(at?E.w:E.d)/2,q=(at?E.d:E.w)/2,ht=Math.min(2.65,tt*E.pitch),U=.26,ct={flat:[[-tt,0],[tt,0]],shed:[[-tt,0],[tt,Math.min(ht,.95)]],butterfly:[[-tt,0],[0,ht],[tt,0]],saltbox:[[-tt,0],[tt*.37,ht],[tt,.37]],hip:[[-tt,0],[0,ht],[tt,0]],gable:[[-tt,0],[0,ht],[tt,0]],cross:[[-tt,0],[0,ht],[tt,0]]}[V],Y=(bt,L,C)=>at?[E.x+bt,lt+L,E.z+C]:[E.x+C,lt+L,E.z+bt],xt=V==="hip",At=bt=>xt&&bt===0?Math.min(tt*.68,q*.6):0,gt=([bt,L,C])=>[bt,L-.095,C];function St(bt,L){d(bt,V==="flat"?"membrane":"roof",L),f(d("Soffit","wood",L.map(gt)));for(let C=0;C<L.length;C++){let nt=L[C],dt=L[(C+1)%L.length];f(d("Roof decking","edge",[nt,dt,gt(dt),gt(nt)]))}}function Et(bt,L){let C=d(bt,"wall",L),nt=C.geometry.attributes.uv;for(let dt=0;dt<L.length;dt++){let[It,wt,Ft]=L[dt];nt.setXY(dt,wt-lt,at?It:Ft)}}if(ct.length===3){let[bt,L]=ct[1],C=q+U-At(bt);f(m("Ridge roll","edge",Y(bt,L+.025,-C),Y(bt,L+.025,C),.116))}for(let bt=1;bt<ct.length;bt++){let[L,C]=ct[bt-1],[nt,dt]=ct[bt],It=L===-tt?L-U:L,wt=nt===tt?nt+U:nt,Ft=Y(It,C,-q-U+At(L)),Dt=Y(It,C,q+U-At(L)),j=Y(wt,dt,q+U-At(nt)),M=Y(wt,dt,-q-U+At(nt));if(St("Roof profile",[Ft,Dt,j,M]),xt)f(m("Hip roll","edge",Ft,M,.104)),f(m("Hip roll","edge",Dt,j,.104));else{m("Rake","trim",Ft,M,.11),m("Rake","trim",Dt,j,.11);for(let[S,D]of[[Ft,M],[Dt,j]])f(m("Barge return","trim",gt(S),gt(D),.088))}if(m("Fascia","trim",bt===1?Ft:M,bt===1?Dt:j,.13),ct.length===2&&f(m("Fascia","trim",M,j,.13)),!xt&&(C||dt))for(let S of[-q,q]){let D=[Y(L,0,S),Y(nt,0,S)];dt&&D.push(Y(nt,dt,S)),C&&D.push(Y(L,C,S)),Et("Roof end",D),f(m("Gable skirt","trim",Y(L,0,S),Y(nt,0,S),.074))}}if(xt)for(let bt of[-1,1]){let L=Y(-tt-U,0,bt*(q+U)),C=Y(tt+U,0,bt*(q+U));St("Hip end",[L,C,Y(0,ht,bt*(q+U-At(0)))]),f(m("Fascia","trim",L,C,.13))}for(let[bt,L]of[ct[0],ct.at(-1)])L&&Et("Eave wall",[Y(bt,0,-q),Y(bt,0,q),Y(bt,L,q),Y(bt,L,-q)])}function J(E,V,at,lt,tt,q,ht=.27,U=!1,_t=!1){let ct=o.children.length,Y=at+lt*tt,xt=lt+ht,At=at-ht*tt,gt=V+ht;d("Gable","wall",[[E-lt,at,V],[E+lt,at,V],[E,Y,V]]);for(let St of[-1,1]){let Et=E+St*xt,bt=q===null?p/2-(Y-P)/i.pitch:q,L=q===null?p/2-(At-P)/i.pitch:q;d("Cross roof","roof",[[E,Y,gt],[E,Y,bt],[Et,At,L],[Et,At,gt]]),m("Bargeboard","edge",[E,Y,gt],[Et,At,gt],.145),m("Eave","wood",[Et,At,L],[Et,At,gt],.13),U&&d("Cheek","wall",[[E+St*lt,at,V],[E+St*lt,P+(p/2-V)*i.pitch,V],[E+St*lt,at,p/2-(at-P)/i.pitch]])}if(q!==null&&d("Rear gable","wall",[[E-lt,at,q],[E+lt,at,q],[E,Y,q]]),_t){let St=new Qt;St.rotation.y=fn;for(let Et of o.children.slice(ct))St.add(Et);o.add(St)}}for(let E of i.sheds||[])Ya(E.style,E.x,E.z,E.side,{root:o,box:h,face:d,opening:X});if(i.frontYard){let{shedX:E,shedZ:V}=i.frontYard,at=Ge(t^5328074)()<.34?0:Math.sign(E);Ya(i.yard.shed,E,V,at,{root:o,box:h,face:d,opening:X}),o=new Qt,o.position.z=-i.setback,n.add(o)}for(let E of i.blocks){let V=E.name==="Garage",at=E.name==="Main";for(let lt of["front","back","left","right"])["Entry","Bay"].includes(E.name)&&lt==="back"||E.name==="Rear wing"&&lt==="front"||at&&y&&lt===(v===1?"right":"left")||$(E,lt);b(E.base?"Upper floor":"Floor",V?"floor":"inside",E.x,E.z,E.w,E.d,E.base||0),b("Ceiling","light",E.x,E.z,E.w,E.d,(E.base||0)+E.h-.015),i.roofForm?z(E,at?i.upper?"flat":i.roofForm:E.base?i.roofForm:V?"cross":E.name==="Rear wing"?"shed":i.roofForm==="flat"?"flat":"cross"):at||J(E.x,E.z+E.d/2,P,E.w/2,E.pitch,V?E.z-E.d/2:null);for(let lt of[-1,1])h("Corner","trim",E.x+lt*(E.w/2-.053),(E.base||0)+E.h/2,E.z+E.d/2,.11,E.h,.12)}let k=P+i.pitch*p/2,K=p/2+.36,et=P-.36*i.pitch,mt=i.hip||0;if(!i.roofForm)for(let E of[-1,1]){let V=g+E*_/2,at=E*K;mt?(d("Main roof","roof",[[V+E*.32,et,-K],[V+E*.32,et,K],[V+E*(.32-mt),k,0]]),h("Fascia","wood",V+E*.32,et,0,.15,.16,K*2)):d("Main gable","wall",[[V,P,-p/2],[V,P,p/2],[V,k,0]]),d("Main roof","roof",[[g-_/2-.32+mt,k,0],[g+_/2+.32-mt,k,0],[g+_/2+.32,et,at],[g-_/2-.32,et,at]]),h("Fascia","wood",g,et,at,_+.73,.16,.15);for(let lt of[-1,1])m("Rake","edge",[V+E*(.32-mt),k,0],[V+E*.32,et,lt*K],.15)}i.roofForm||h("Ridge","edge",g,k,0,_+.72-2*mt,.12,.14);function ot(E,V=!1){let at=p*.34,lt=P+(p/2-at)*i.pitch,tt=g+E;J(V?-tt:tt,at,lt+1.18,1.18,.61,null,.17,!0,V),h("Dormer","wall",tt,lt+.59,V?-at:at,2.36,1.18,.08);let q=new Qt;o.add(q),q.position.set(tt,lt,(V?-1:1)*(at+.06)),V&&(q.rotation.y=fn),X({kind:"window",face:"dormer",w:1.56,h:.78,y:.19,u:0},q)}for(let E of i.dormers)ot(E);if(i.yard?.dormer&&ot(-Math.sign(i.entry)*_*.21,!0),i.chimney){let E=g+Math.sign(i.entry)*(_/2-.94),V=Math.min(2.65,p/2*i.pitch),at={flat:0,shed:.67,hip:1.05,cross:1.05,saltbox:V*.69,gable:V},lt=i.roofForm?P+Math.max(.46,(at[i.roofForm]||0)-.22):k+.18;if(!i.upper){let tt=lt+1.17;h("Stack","brick",E,(tt+P-.42)/2,-1,.68,tt-P+.42,.78),f(h("Corbel","brick",E,tt-.2,-1,.755,.13,.86)),h("Cap","stone",E,tt,-1,.82,.15,.91);for(let q of[-1,1]){let ht=E+q*.167;f(h("Flue","brick",ht,tt+.197,-1,.244,.26,.284)),f(h("Flue lip","stone",ht,tt+.32,-1,.28,.075,.32)),f(h("Flue throat","iron",ht,tt+.359,-1,.19,.007,.23))}}}if(i.porch){h("Porch roof","roof",A,2.72,T+.57,3.3,.16,1.28).rotation.x=.19,f(h("Porch header","wood",A,2.48,T+1,3.18,.17,.16));for(let E of[-1,1]){let V=A+E*1.37;h("Column","trim",V,1.29,T+1,.15,2.58,.15),f(h("Post shoe","stone",V,.245,T+1,.27,.48,.27));for(let at of[.51,2.36])f(h("Post collar","trim",V,at,T+1,.246,.084,.246));f(m("Porch brace","wood",[V,1.99,T+1],[V-E*.42,2.43,T+1],.092))}b("Landing","path",A,T+.6,3.2,1.2,.009)}if(i.roundWindow&&i.roofForm!=="flat"){let E=u("Round attic trim",new Ye(.34,.34,.105,16),"trim");E.rotation.x=fn/2,E.position.set(A,3.52,T+.055);let V=u("Round attic pane",new Ye(.255,.255,.045,16),"glass");V.rotation.x=fn/2,V.position.set(A,3.52,T+.108);for(let at of[0,fn/2])h("Attic sash","trim",A,3.52,T+.14,.052,.52,.055).rotation.z=at}else if(i.roofForm!=="flat"){let E=i.roofForm?3.35:3.53;h("Attic vent","trim",A,E,T+.04,.38,.38,.095).rotation.z=fn/4,f(h("Vent opening","iron",A,E,T+.09,.304,.304,.025)).rotation.z=fn/4;for(let V=-2;V<=2;V++)f(h("Vent blade","shutter",A,E+V*.066,T+.115,.39-Math.abs(V)*.12,.032,.067)).rotation.x=.38}if(i.sideDoor&&i.sheds){let E=Math.sign(i.entry),V=g+E*_/2,at=i.sheds.find(lt=>lt.side===E&&lt.z<0);if(at){let lt=(ht,U,_t,ct)=>{b("Service path","path",ht,U,_t,ct,.012).userData.projection="paths"};lt(V+E*.68,0,1.36,1.05);let tt=-p/2-2;lt(V+E*.94,(tt+.42-.525)/2,.84,-tt-.42-.525);let q=at.x-E*1.8;lt((V+E*.94+q)/2,tt,Math.abs(q-V-E*.94)+.84,.84),lt(q,(tt+at.z)/2-.42,.84,tt-at.z)}}i.yard&&Wf(i,{root:o,box:h,face:d,opening:X,slab:b});for(let E of[-1,1]){h("Lantern","gold",A+E*.91,1.83,T+.14,.18,.32,.28),h("Lantern hood","edge",A+E*.91,2,T+.14,.25,.09,.32),f(h("Lantern foot","iron",A+E*.91,1.66,T+.14,.219,.059,.29));for(let V of[-.086,.086])f(h("Lantern frame","iron",A+E*.91+V,1.83,T+.277,.023,.32,.026))}if(y){let E=i.parkX,V=-p/2;d("Brick lining","brick",[[E-y/2,.01,V+.09],[E+y/2,.01,V+.09],[E+y/2,.85,V+.09],[E-y/2,.85,V+.09]]);let at=E-v*(y/2-.035);d("Brick lining","brick",[[at,.01,V],[at,.01,i.parkZ],[at,2.95,i.parkZ],[at,2.95,V]]),h("Connecting door","wood",E-v*(y/2-.08),1.04,V+2,.11,2.08,1),h("Knob","gold",E-v*(y/2-.17),1,V+2.32,.1,.1,.09);for(let[lt,tt]of y>5?[[v*1.3,V+.8],[-v*1.34,i.parkZ-3.2]]:[[0,V+.8]]){h("Workbench","wood",E+lt,.86,tt,2,.12,.85);for(let q of[-1,1])for(let ht of[-1,1])h("Leg","edge",E+lt+q*.83,.4,tt+ht*.31,.1,.8,.1)}}for(let E of i.details){let V=h(E.name,E.material,...E.center,...E.size);E.rotation&&V.rotation.set(...E.rotation),V.userData.projection=E.layer||"house"}return yt(O);function yt(E,V){n.updateMatrixWorld();let at=e?null:V??Gf(n);qf(n,t);let lt=[...s,...E.leaves];return{...Vf(n,lt),projected:at,anchors:I,mats:r,doors:s,moving:lt,fence:E}}}var Mi={Oak:[8,.49,.31,.051,.64,1462846,8698184],Maple:[7,.36,.3,.055,.85,2317366,11914051],Birch:[10,.24,.32,.035,.57,4354104,13359447],Poplar:[13,.135,.18,.029,.67,2381111,10012245],Willow:[8,.4,.29,.068,.23,3629883,12373078],Pine:[11,.24,.12,.046,.32,1260601,5868900]},ly=new Map,Za=i=>ly.get(i)??i;var si=Q,ii=new si(0,1,0),Vs=Math.PI*2,Hs=i=>new si(Math.cos(i),0,Math.sin(i)),Jf=new Map;function sh(i){let t=new i.constructor(i.length*2);return t.set(i),t}function Kf(i,t){let e=Jf.get(i)||{p:new Float32Array(32768),c:new Float32Array(32768),i:new Uint32Array(65536)};Jf.set(i,e);let{p:n,c:s,i:r}=e,o=0,a=0,l=0;return{get highest(){return l},vertex(c,u,h=1){return o+3>n.length&&(e.p=n=sh(n),e.c=s=sh(s)),n[o]=c.x,n[o+1]=c.y,n[o+2]=c.z,l=Math.max(l,n[o+1]),s[o]=u.r*h,s[o+1]=u.g*h,s[o+2]=u.b*h,o+=3,o/3-1},face(c,u,h,f,d,m){a+6>r.length&&(e.i=r=sh(r)),r[a++]=c,r[a++]=u,r[a++]=h,f!==void 0&&(r[a++]=f,r[a++]=d,r[a++]=m)},finish(){if(!a)return;let c=new pe;c.setAttribute("position",new le(n.slice(0,o),3)),c.setAttribute("color",new le(s.slice(0,o),3));let u=o/3>65535?Uint32Array:Uint16Array;c.setIndex(new le(new u(r.subarray(0,a)),1)),c.computeVertexNormals();let h=new xn({name:i,vertexColors:!0,side:Ae,roughness:.88}),f=new we(c,h);f.name=i,f.castShadow=f.receiveShadow=!0,t.add(f)}}}function $f(i){let{family:t,seed:e,height:n,spread:s,density:r,size:o,season:a}=i,[,l,c,u,h,f,d]=Mi[t],m=Za(t),_=m==="Pine",p=m==="Willow",g=m==="Poplar",v=m==="Birch",y=a==="Autumn"&&!_,x=new Gt(y?m==="Maple"?9444121:10175521:f),w=new Gt(y?m==="Maple"?16737061:16764473:d),R=new Gt(v?14539207:_?6767158:7491642),P=new Qt;P.name=t+" "+e;let I=Kf("Bark",P),b=Kf("Leaves",P),A=Ge(e),T=Ge(e^334498),F=()=>A()-.5,O=A()*Vs,X=Hs(A()*Vs).multiplyScalar((.03+.11*A())*(_||g?.4:1)),$=l*s*(.89+A()*.22);function N(gt,St,Et=6,bt=null){let L=Hs(O),C=Array.from({length:Et},(nt,dt)=>.91+.11*Math.sin(dt*13+O));gt.forEach((nt,dt)=>{let It=bt&&nt.y<.0625?ii:gt[Math.min(dt+1,gt.length-1)].clone().sub(gt[Math.max(dt-1,0)]).normalize(),wt=It.clone().cross(L).normalize();L=wt.clone().cross(It);let Ft=v&&dt>0&&St[dt]<.005?new Gt(6443849):R,Dt=bt&&!dt?I.vertex(nt,R):null,j;for(let M=0;M<Et;M++){let S=M*Vs/Et,D=St[dt]*(.6+.4*C[M]);if(bt){let it=nt.y/tt,ut=0;for(let G of bt){let rt=S-G.angle-G.turn*it/(1+it);ut+=G.size*Math.exp((Math.cos(rt)-1)/G.variance-it/G.rise)}D+=tt*(.24*Math.exp(-it*2.8)+ut)}let W=nt.clone().addScaledVector(L,Math.cos(S)*D).addScaledVector(wt,Math.sin(S)*D),B=I.vertex(W,Ft,C[M]*(.72+.36*nt.y));if(M||(j=B),dt){let it=j+(M+1)%Et;I.face(B-Et,it-Et,B,B,it-Et,it)}M>=2&&(!dt&&!bt&&I.face(j,B,B-1),dt===gt.length-1&&I.face(j,B-1,B))}if(bt&&!dt)for(let M=0;M<Et;M++)I.face(Dt,j+(M+1)%Et,j+M)})}let Z=new si,z=new si,J=new si,k=new Gt,K=new si,et=new si,mt=new si,ot=m==="Maple"?[[.34,.94],[.5,.55],[.66,1],[.63,.32]]:p||_?[[.42,1]]:[[.23,.84],[.54,1],[.77,.57]];function yt(gt,St,Et,bt,L){Z.set(Math.cos(St),0,Math.sin(St)).multiplyScalar(Math.cos(Et)).addScaledVector(ii,Math.sin(Et)),z.set(Math.cos(St+Math.PI/2),0,Math.sin(St+Math.PI/2)).applyAxisAngle(Z,(T()-.5)*1.45),J.crossVectors(z,Z),k.copy(x).lerp(w,Math.min(1,Math.max(0,L+T()*.44-.25))),K.copy(gt).addScaledVector(Z,bt).addScaledVector(ii,-.15*bt);let C=b.vertex(gt,k,.52);et.copy(gt).lerp(K,.44).addScaledVector(ii,.14*bt);let nt=b.vertex(et,k,1.17),dt=b.vertex(K,k);for(let It of[-1,1]){let wt=C;for(let[Ft,Dt]of ot){mt.copy(gt).lerp(K,Ft).addScaledVector(z,It*bt*h*Dt*.5).addScaledVector(ii,.09*bt).addScaledVector(J,-.06*bt);let j=b.vertex(mt,k,It===1?.84:.68);It===1?b.face(wt,j,nt):b.face(wt,nt,j),wt=j}It===1?b.face(wt,dt,nt):b.face(wt,nt,dt)}}let E=u*o;function V(gt,St,Et){if(!r)return;let bt=Math.ceil(17*r*(St/u)**2),L=T()*Vs;for(let C=0;C<bt;C++){let nt=L+C*2.39996+T()*.33,dt=2*(C+T())/bt-1,It=St*(.56+.49*Math.sqrt(T())),wt=gt.clone().addScaledVector(Hs(nt),It*Math.sqrt(1-dt*dt)).addScaledVector(ii,dt*It*Et);yt(wt,nt+T()-.5,dt*1.15-.34+T()*.63,E*(.74+.58*T()),.41+.35*dt+.18*(gt.y-.6))}}let at=[],lt=[],tt=(_||g||v?.014:.027)*(.87+.26*A()),q=16;for(let gt=0;gt<=q;gt++){let St=gt/q;at.push(new si(0,St,0).addScaledVector(X,St).addScaledVector(Hs(O+St*7),Math.sin(St*4)*.019)),lt.push(tt*(1-.94*St)**.79)}let ht=Array.from({length:12},()=>A()),U=3+Math.floor(ht[0]*3),_t=Array.from({length:U},(gt,St)=>({angle:Vs*(St+.65*ht[1+St])/U,size:(.38+.83*ht[6+St])*(v||g?.68:1),variance:.042+.069*ht[11-St],rise:.38+.65*ht[5-St],turn:.65*(ht[7+St]-.5)})),ct=[0,.025,.075,.16,.3,.52,.78];N([...ct.map(gt=>at[1].clone().multiplyScalar(gt)),...at.slice(1)],[...ct.map(gt=>$n.lerp(tt,lt[1],gt)),...lt.slice(1)],40,_t);let Y=_?47:g?24:v?16:p?12:11,xt=2.4+F()*.27;for(let gt=0;gt<Y;gt++){let St=(gt+A()*.52)/Y,Et=O+gt*xt+F()*.56,bt=Math.floor(q*(c+St*(.94-c))),L=at[bt],C=Hs(Et),nt=Hs(Et+Vs/4),dt=$*(_?1-.93*St:g?.79-.34*St:Math.sqrt(1-St*St)*(.92+.1*Math.sin(St*5)))*(.74+.32*A()),It=(_?.035:g?.24:p?.31:.18)+F()*(_?.06:.15),wt=L.clone().addScaledVector(C,dt).setY(Math.min(1,L.y+It)),Ft=L.clone().lerp(wt,.42).addScaledVector(nt,dt*F()*.48);Ft.y+=_?-.024:p?.06:F()*.097;let Dt=Ft.clone().lerp(wt,.53).addScaledVector(C,.045*dt),j=lt[bt]*(_?.34:.71);N([L,Ft,Dt,wt],[j,j*.73,j*.47,.001],8);let M=_?9:p?7:g?4:6;for(let S=0;S<M;S++){let D=(S+1)/M,W=S%2?1:-1,B=D<.5?L.clone().lerp(Ft,D*2):Ft.clone().lerp(Dt,(D-.5)*2),it=B.clone().lerp(wt,.24+.19*A()).addScaledVector(nt,W*dt*(.12+.23*A())*(1-.62*D));if(it.y+=_?.01+A()*.024:(.025+A()*.095)*(1-.47*St),S===M-1?it.copy(wt):N([B,B.clone().lerp(it,.5).addScaledVector(ii,.014),it],[j*.43,j*.26,9e-4],5),p){let ut=Math.min(it.y-1.28*E,(.19+.37*A())*(1-.38*St));V(it,.065,.7);let G=it.clone().addScaledVector(C,.045).addScaledVector(ii,-ut*.26),rt=G.clone().addScaledVector(ii,-ut*.74);N([it,G,rt],[.002,.0013,4e-4],4);for(let Tt=0;Tt<100*r;Tt++){let st=T(),ft=st<.26?it.clone().lerp(G,st/.26):G.clone().lerp(rt,(st-.26)/.74);yt(ft,Tt*2.4,-.46-T()*.87,E*(.69+T()*.55),.68-.35*st)}}else if(_)for(let ut=0;ut<34*r;ut++){let G=B.clone().lerp(it,T());yt(G,Et+(T()-.5)*3.8,T()*1.22-.37,E*(.55+.6*T())*(1-.48*St),.18+.52*T())}else V(it,(g?.064:v?.078:.121)*(.74+.52*A())*(1-.25*St),g?1.5:.81)}}if(_)for(let gt=0;gt<260*r;gt++){let St=T()*2.5,Et=Math.floor(St),bt=gt*2.4,L=at[q-Et].clone().lerp(at[q-Et-1],St-Et);yt(L,bt,1.18-.36*St+T()*.22,E*(.6+.48*St),.32+.26*T())}else V(at[q],g?.063:.09,1);I.finish(),b.finish();let At=n/Math.max(I.highest,b.highest);for(let gt of P.children){let St=gt.geometry.attributes.position;for(let Et=0;Et<St.count;Et++)St.getY(Et)<0&&St.setY(Et,0);gt.geometry.scale(At,At,At),gt.geometry.computeBoundingBox()}return P.userData={...i},P}var rh="grove.trees.1";function Qf(i){let t=i?.record,e=i?.silhouette?.layers;return i?.category==="tree"&&i.generatorVersion===1&&t&&i.seed===t.seed&&Number.isInteger(t.seed)&&t.seed>=0&&t.seed<=4294967295&&Object.hasOwn(Mi,t.family)&&["Summer","Autumn"].includes(t.season)&&[["height",2,24],["spread",.6,1.5],["density",0,1.5],["size",.6,1.6]].every(([n,s,r])=>Number.isFinite(t[n])&&t[n]>=s&&t[n]<=r)&&i.assetId===t.family+"-"+t.seed&&["width","depth"].every(n=>Number.isFinite(i.silhouette[n])&&i.silhouette[n]>0)&&["plot","footprint"].every(n=>e?.[n]?.length===1&&e[n][0]?.length===1&&e[n][0][0]?.length===49&&Array.isArray(e[n][0][0])&&e[n][0][0].every(s=>Array.isArray(s)&&s.length===2&&s.every(Number.isFinite)))}function td(i){let t=i.userData,e=t.seed,n=t.family+"-"+e,s=Array(48).fill(.01),r=Math.PI/24;for(let l of i.children){let c=l.geometry.attributes.position;for(let u=0;u<c.count;u++){let h=c.getX(u)*i.scale.x,f=c.getZ(u)*i.scale.z,d=(48+Math.round(Math.atan2(f,h)/r))%48;s[d]=Math.max(s[d],Math.hypot(h,f))}}let o=s.map((l,c)=>{let u=Math.max(l,s[(c+1)%48],s[(c+47)%48])*1.004;return[u*Math.cos(c*r),u*Math.sin(c*r)]});o.push(o[0]);let a=l=>2*Math.max(...o.map(c=>Math.abs(c[l])));return{category:"tree",generatorVersion:1,record:t,seed:e,assetId:n,silhouette:{...tc,id:n,width:a(0),depth:a(1),layers:{plot:[[o]],footprint:[[o]]}}}}var jt=i=>document.getElementById(i);function ja(){try{return JSON.parse(localStorage.getItem(rh)||"[]").filter(i=>Qf(i.asset))}catch{return[]}}if(location.hash==="#map-catalogue"){document.body.hidden=!0;let i=()=>parent.postMessage({channel:"grove/1",items:ja()},"*");i(),addEventListener("storage",i),addEventListener("message",t=>{t.source===parent&&t.data==="refresh"&&i()})}else hy();function hy(){let i=new za({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(2,devicePixelRatio)),i.shadowMap.enabled=!0,i.shadowMap.type=Go,i.shadowMap.autoUpdate=!1,jt("view").append(i.domElement);let t=new pi,e=new Hi(-1,1,1,-1,.01,400),n=new Ha(e,i.domElement);n.maxPolarAngle=Math.PI*.5;let s=new Dr(16773581,2.45);s.position.set(-30,48,25),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.normalBias=.013,s.shadow.bias=-25e-5,t.add(s,new Pr(15990015,14931391,1.65));let r=new we(new En(300,300),new Rr({opacity:.19}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0;let o=new Lr(70*.9,70,7902596,7902596);o.material.transparent=!0,o.material.opacity=.13,t.add(r,o);let a="Oak",l,c,u,h=!1,f,d,m,_=["M17 31V18M7 24C-2 22 1 12 6 12C4 4 12 3 15 5C20 -1 30 5 28 11C37 15 32 25 26 24Z","M17 2L26 9L25 12L32 18L27 25L17 27L6 24L2 17L10 11L9 8Z","M13 25Q4 22 10 14Q6 10 13 7Q16 -3 22 6Q29 10 25 15Q32 22 21 24Z","M17 2Q22 1 23 19Q23 27 17 28Q9 27 11 18Q12 3 17 2","M2 28Q0 3 17 4Q33 3 32 28L26 22L25 26L20 17L12 20L9 27L7 21Z","M17 1L25 13H22L29 21H25L32 28H2L9 21H5L12 13H9Z"];Object.keys(Mi).forEach(T=>{let F=["Oak","Maple","Birch","Poplar","Willow","Pine"].indexOf(Za(T)),O=document.createElement("button");O.innerHTML='<svg viewBox="0 0 34 35"><path d="'+_[F]+'"/><path d="M16 34L17 14L19 34" fill="#574936"/></svg>'+T,O.onclick=()=>{a=T,g()},jt("families").append(O)});let p=[["height","Height",2,24,.1],["spread","Crown width",.6,1.5,.05],["density","Foliage density",0,1.5,.05],["size","Leaf size",.6,1.6,.05]];for(let[T,F,O,X,$]of p)jt("sliders").insertAdjacentHTML("beforeend",'<label for="'+T+'">'+F+'<output id="'+T+'Value"></output></label><input type="range" id="'+T+'" min="'+O+'" max="'+X+'" step="'+$+'">'),jt(T).oninput=()=>{cancelAnimationFrame(d),d=requestAnimationFrame(P)};function g(){for(let[T]of p)jt(T).value=T==="height"?Mi[a][0]:1;jt("season").value="Summer",P()}let v=0,y;function x(){v||(v=requestAnimationFrame(()=>{v=0,i.render(t,e)}))}n.addEventListener("change",x);function w(){let T=f.clone();u?.visible&&T.expandByObject(u);let F=T.getCenter(new Q),O=T.getSize(new Q),X=jt("view").clientWidth,$=jt("view").clientHeight,N=Math.max((h?O.z:O.y+O.z*.16)*.69,(O.x+(h?0:O.z*.3))*.61*$/X);if(Object.assign(e,{left:-N*X/$,right:N*X/$,top:N,bottom:-N,zoom:1}),e.updateProjectionMatrix(),n.target.copy(F),e.position.copy(F).add(h?new Q(0,90,.001):new Q(15,14,85)),n.enableRotate=!h,h&&!m){let z=R().silhouette.layers.plot[0][0].map(([J,k])=>new Q(J,l.userData.height+.01,k));m=new ws(new pe().setFromPoints(z),new Fi({color:2385231})),t.add(m)}m&&(m.visible=h),n.update(),x()}function R(){return c??=td(l)}function P(){jt("status").textContent="";let T=Math.min(4294967295,Math.max(0,Math.floor(+jt("seed").value)));jt("seed").value=T;let F={family:a,seed:T,season:jt("season").value};for(let[N]of p)F[N]=+jt(N).value,jt(N+"Value").value=N==="height"?Ws(F[N]).toFixed(1)+" m":Math.round(F[N]*100)+"%";for(let N of jt("families").children)N.classList.toggle("on",N.textContent===a);if(!l||Object.keys(F).some(N=>N!=="height"&&l.userData[N]!==F[N])){if(l){t.remove(l);for(let N of l.children)N.geometry.dispose(),N.material.dispose()}l=$f(F),y=F.height,t.add(l)}else l.scale.setScalar(F.height/y),l.userData=F;c=null,m&&(t.remove(m),m.geometry.dispose(),m.material.dispose(),m=null),f=new an().setFromObject(l);let X=f.max.x-f.min.x;jt("title").textContent=a+" \xB7 "+T,jt("stats").textContent=Ws(F.height).toFixed(1)+" m tall\u3000\xD7\u3000"+Ws(X).toFixed(1)+" m wide\u3000\xB7\u3000"+l.children.reduce((N,Z)=>N+Z.geometry.index.count/3,0).toLocaleString()+" triangles",u&&(u.position.x=f.max.x+u.userData.offset);let $=u?.visible?Math.max(36,f.max.x+28):Math.max(F.height,X)*1.15;Object.assign(s.shadow.camera,{left:-$,right:$,top:$,bottom:-$}),s.shadow.camera.updateProjectionMatrix(),i.shadowMap.needsUpdate=!0,w()}jt("reset").onclick=g,jt("random").onclick=()=>{jt("seed").value=crypto.getRandomValues(new Uint32Array(1))[0],P()},jt("season").onchange=jt("seed").onchange=P;for(let T of["top","orbit"])jt(T).onclick=()=>{h=T==="top",jt("top").classList.toggle("on",h),jt("orbit").classList.toggle("on",!h),w()};jt("fit").onclick=w,jt("house").onclick=()=>{u||(u=jf(mf(houseTypes.get("suburban"),21,0),21).root,u.userData.offset=1-new an().setFromObject(u).min.x,u.visible=!1,t.add(u)),u.visible=!u.visible,jt("house").classList.toggle("on",u.visible),P()};function I(T,F){let O=document.createElement("a");O.href=URL.createObjectURL(T),O.download=l.userData.family+"-"+l.userData.seed+"."+F,O.click(),setTimeout(()=>URL.revokeObjectURL(O.href),5e3)}function b(){let T=l.clone();return T.scale.multiplyScalar(1/.9),T}jt("glb").onclick=async()=>{try{I(new Blob([await new $i().parseAsync(b(),{binary:!0})]),"glb")}catch(T){jt("status").textContent=T.message}},jt("json").onclick=()=>I(new Blob([JSON.stringify(R())],{type:"application/json"}),"json");function A(){jt("saved").replaceChildren(new Option("Choose tree\u2026",""),...ja().map(({asset:T},F)=>new Option(T.assetId+" \xB7 "+Ws(T.record.height).toFixed(1)+" m",F)))}jt("saved").onchange=()=>{if(jt("saved").value==="")return;let T=ja()[+jt("saved").value]?.asset.record;if(T){a=T.family;for(let F of Object.keys(T))jt(F)&&(jt(F).value=T[F]);P()}},jt("save").onclick=()=>{try{let T=R(),F=ja().filter(O=>O.asset.assetId!==T.assetId);F.unshift({asset:T}),localStorage.setItem(rh,JSON.stringify(F)),A(),jt("status").textContent="Saved. In Map Maker, open Assets \u2192 Trees."}catch{jt("status").textContent="Storage unavailable. Import Tree JSON in Map Maker."}},A(),g(),new ResizeObserver(()=>{i.setSize(jt("view").clientWidth,jt("view").clientHeight,!1),w()}).observe(jt("view"))}})();
