(()=>{var C,Lt,Jn,ke,zt,Ve,Bt,Ge,Gt,kt,yt,qn,Ee=Symbol.for("pv"),Ye={},Xe=[],Vn=/^m(i|n|o|s|text|space)$/,wt=Array.isArray,ft=Xe.slice,he=Object.assign;function be(t){t&&t.parentNode&&t.remove()}function Jt(t,e,n){var a,o,i,s={},l=arguments.length;for(i in e)i=="key"?a=e[i]:i=="ref"&&typeof t!="function"?o=e[i]:s[i]=e[i];return l>2&&(s.children=l>3?ft.call(arguments,2):n),Me(t,s,a,o,null)}function Me(t,e,n,a,o){var i={type:t,props:e,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ee,__v:o||++Lt,__i:-1,__u:0};return!o&&C.vnode&&C.vnode(i),i}function Qe(t){return t.children}function Je(t,e){this.props=t,this.context=e,this.__g=0}function we(t,e){if(e==null)return t.__&&we(t.__,t.__i+1);for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;return typeof t.type!="function"||t.props.__P?null:we(t)}function Yn(t){var e,n=t.__v,a=n.__e,o=[],i=[],s=t.__P;s&&((e=he({constructor:Ee},n)).__v=n.__v+1,C.vnode&&C.vnode(e),mt(s,e,n,t.__n,s.namespaceURI,32&n.__u?[a]:null,o,a||we(n),32&n.__u,i),e.__v=n.__v,e.__.__k[e.__i]=e,en(o,e,i),n.__=n.__e=null,e.__e!=a&&qt(e))}function qt(t){if((t=t.__)&&t.__c&&!t.props.__P)return t.__e=null,t.__k.some(function(e){return e&&(t.__e=e.__e)}),qt(t)}function Ft(t){(8&t.__g||(t.__g|=8,ke.push(t),Ve++))&&zt==C.debounceRendering||((zt=C.debounceRendering)||queueMicrotask)(Vt)}function Vt(){try{for(var t,e=1;ke.length;)ke.length>e&&ke.sort(Bt),t=ke.shift(),e=ke.length,8&t.__g&&Yn(t)}finally{(Ve=ke.length)&&(zt||queueMicrotask)(Vt)}}function Yt(t,e,n,a,o,i,s,l,c,y,r){var k,w,p,u,b,_,$=a.__k||Xe,v=e.length;for(c=Xn(n,e,$,c,v),k=0;k<v;k++)(p=n.__k[k])!=null&&(w=~p.__i&&$[p.__i]||Ye,p.__i=k,_=mt(t,p,w,o,i,s,l,c,y,r),u=p.__e,(w.ref!=p.ref||8&w.__u)&&(w.ref&&_t(w.ref,null,p,w),p.ref&&r.push(p.ref,p.__c||u,p)),b=b||u,4&p.__u?(c=Xt(p,c,t,!w.__v),w.__e&&(w.__e=null)):typeof p.type=="function"&&_!==void 0?c=_:u&&(c=u.nextSibling),p.__u&=-21);return n.__e=b,c}function Xn(t,e,n,a,o){var i,s,l,c,y,r,k,w,p,u=n.length,b=u,_=0,$=0,v=t.__k=Array(o);for(i=0;i<o;i++)(s=e[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=v[i]=Me(null,s):wt(s)?s=v[i]=Me(Qe,{children:s}):s.constructor===Ee&&s.__b?s=v[i]=Me(s.type,s.props,s.key,s.ref,s.__v):v[i]=s,c=i+_,s.__=t,s.__b=t.__b+1,l=null,~(y=s.__i=Qn(s,n,c,b))&&(b--,(l=n[y])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,y==c-1?_--:y==c+1?_++:y!=c&&(y>c?_--:_++,$=1)):(~y||(o>u?_--:o<u&&_++),typeof s.type!="function"&&(s.__u|=4))):v[i]=null;if($){for(r=[],k=[],i=0;i<o;i++)if((s=v[i])&&16&s.__u){for(_=0,w=r.length;_<w;)r[p=_+w>>1]<s.__i?_=p+1:w=p;r[_]=s.__i,k[i]=_+1}for(_=r.length;i--;)k[i]&&(k[i]==_?_--:v[i].__u|=4)}if(b)for(i=0;i<u;i++)!(l=n[i])||2&l.__u||(l.__e==a&&(a=we(l)),gt(l,l));return a}function Xt(t,e,n,a){var o,i,s,l;if(typeof t.type=="function"){if(t.props.__P)return e;if(o=t.__k)for(i=0;i<o.length;i++)o[i]&&(o[i].__=t,e=Xt(o[i],e,n,!1));return e}for(e&&!e.parentNode&&(e=we(t))&&!e.parentNode&&(e=null),s=t.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(s!=l&&(!a&&n.moveBefore&&s.parentNode?n.moveBefore(s,e):n.insertBefore(s,e||null)),e=s;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Qn(t,e,n,a){var o,i=t.key,s=t.type,l=e[n],c=l&&!(2&l.__u);if(l===null&&i==null||c&&i==l.key&&s==l.type)return n;if(a>(c?1:0)){for(o=n-1;o>=0;o--)if((l=e[o])&&!(2&l.__u)&&i==l.key&&s==l.type)return o;for(o=n+1;o<e.length;o++)if((l=e[o])&&!(2&l.__u)&&i==l.key&&s==l.type)return o}return-1}function Ht(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function Be(t,e,n,a,o){var i,s;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)n&&e in n||Ht(t.style,e);if(n)for(e in n)a&&n[e]==a[e]||Ht(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),typeof a!="function"&&(a=null),(t.__e||(t.__e={}))[e]=n,n&&a||(s=yt[e]||(yt[e]=ea(e)),(t.__a||(t.__a={}))[e]=kt,i=e!=(e=e.replace(Gt,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,s,i):t.removeEventListener(e,s,i));else{if(o=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function ea(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[Ge]==null)e[Ge]=kt++;else if(e[Ge]<this.__a[t])return;return n(C.event?C.event(e):e)}}}function mt(t,e,n,a,o,i,s,l,c,y){var r,k,w,p,u,b,_,$,v,j,h,g,R,E,T,I,N,A,W=e.type;if(e.constructor!==Ee)return null;128&n.__u&&(c=32&n.__u,r=n.__c.__z)&&(e.__u|=c,k=i=[],r.nodeType==8?l=qe(r,i):i.push(r),l=i[0]||l),(r=C.__b)&&r(e);e:if(typeof W=="function"){w=s.length;try{if($=e.props,v=(r=W.prototype)&&r.render,j=(r=W.contextType)&&a[r.__c],h=r?j?j.props.value:r.__:a,(p=n.__c)?(e.__c=p,2&p.__g&&(p.__g|=1)):(v?e.__c=p=new W($,h):(e.__c=p=new Je($,h),p.constructor=W,p.render=na),j&&j.sub(p),p.state||(p.state={}),p.__n=a,p.__g|=8,p.__h=[],p.__k=[]),v&&(p.__s||(p.__s=p.state),W.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=he({},p.__s)),he(p.__s,W.getDerivedStateFromProps($,p.__s)))),u=p.props,b=p.state,p.__v=e,n.__c){if($!==u&&v&&!W.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps($,h),e.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&p.shouldComponentUpdate($,p.__s,h)===!1){e.__v!=n.__v&&(p.props=$,p.state=p.__s,p.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(U){U&&(U.__=e)}),Xe.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&s.push(p),l=we(n);break e}p.componentWillUpdate&&p.componentWillUpdate($,p.__s,h),v&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(u,b,_)})}else v&&!W.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),v&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=h,p.props=$,p.__P=t,p.__g&=-5,g=C.__r,R=v?25:0;do p.__g&=-9,g&&g(e),r=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&++R<25);v&&(Xe.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(a=he({},a,p.getChildContext())),v&&n.__c&&p.getSnapshotBeforeUpdate&&(_=p.getSnapshotBeforeUpdate(u,b)),E=r&&r.type===Qe&&r.key==null?r.props.children:r,$.__P&&(r=l,o=(t=$.__P).namespaceURI,c=i=null,n.props&&n.props.__P!=t&&(n.__k.some(function(U){U&&gt(U,U)}),n.__k=null),l=n.__k?we(n,0):null),l=Yt(t,wt(E)?E:[E],e,n,a,o,i,s,l,c,y),$.__P&&(e.__e=null,l=r),e.__u&=-161,k&&k.some(be),p.__h.length&&s.push(p),1&p.__g&&(p.__g&=-4)}catch(U){if(s.length=w,e.__v=null,c||i)if(U&&U.then){if(e.__u|=128|c,i){for(~(N=i.indexOf(l||void 0))||(N=i.length);(A=i[N-1])&&A.nodeType==8;)N--;for(;N<i.length;N++)if(A=i[N])if(i[N]=null,T){if(A==I)break}else{if(A.nodeType!=8)break;A.data.startsWith("$s")&&(I=qe(T=A))}}if(!T){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;T=l}(r=qe(T=e.__c.__z||(e.__c.__z=T)))?(e.__e=T,l=r):e.__e=l,l=l&&l.nextSibling}else i&&i.some(be);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),U&&U.then||Qt(e),C.__e(U,e,n)}}else l=e.__e=ta(n.__e,e,n,a,o,i,s,c,y,t);return(r=C.diffed)&&r(e),l}function qe(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Qt(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Qt))}function en(t,e,n){for(var a=0;a<n.length;)_t(n[a++],n[a++],n[a++]);C.__c&&C.__c(e,t),t.some(function(o){try{t=o.__h,o.__h=[],t.some(function(i){i.call(o)})}catch(i){C.__e(i,o.__v)}})}function ta(t,e,n,a,o,i,s,l,c,y){var r,k,w,p,u,b,_,$,v=n.props||Ye,j=e.props,h=e.type;if(h=="svg"?o="http://www.w3.org/2000/svg":h=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i){for(r=0;r<i.length;r++)if((u=i[r])&&(h?u.localName==h:u.nodeType==3)){t=u,i[r]=null;break}}if(!t){if($=y.ownerDocument||document,!h)return $.createTextNode(j);t=$.createElementNS(o,h,j.is?j:y),l&&(C.__m&&C.__m(e,i),l=!1),i=null}if(h){if(y=h=="template"&&t.content||t,i=h=="textarea"&&j.defaultValue!=null?null:i&&ft.call(y.childNodes),!l&&i)for(v={},r=0;r<t.attributes.length;r++)v[(u=t.attributes[r]).name]=u.value;for(r in v)u=v[r],r=="dangerouslySetInnerHTML"?w=u:r=="children"||r in j||r=="value"&&"defaultValue"in j||r=="checked"&&"defaultChecked"in j||Be(t,r,null,u,o);for(r in j)u=j[r],r=="children"?p=u:r=="dangerouslySetInnerHTML"?k=u:r=="value"?b=u:r=="checked"?_=u:l&&typeof u!="function"||v[r]===u||Be(t,r,u,v[r],o);k?(l||w&&(k.__html==w.__html||k.__html==t.innerHTML)||(t.innerHTML=k.__html),e.__k=[]):(w&&(t.textContent=""),(h=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&Vn.test(h))&&(o="http://www.w3.org/1999/xhtml"),Yt(y,wt(p)?p:[p],e,n,a,o,i,s,i?i[0]:n.__k&&we(n,0),l,c),i&&i.some(be)),l&&h!="textarea"||(r="value",h=="progress"&&b==null?t.removeAttribute(r):b==null||b===t[r]&&(h!="progress"||b)||Be(t,r,b,v[r],o),r="checked",_!=null&&_!=t[r]&&Be(t,r,_,v[r],o))}else v===j||l&&t.data==j||(t.data=j);return t}function _t(t,e,n,a){try{typeof t=="function"?e?e.__x=t(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(o){C.__e(o,n)}}function gt(t,e,n){var a,o,i,s;if(C.unmount&&C.unmount(t),!(a=t.ref)||a.current&&a.current!=t.__e||_t(a,null,e,t),a=t.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(l){C.__e(l,e)}a.__P=a.__n=null}if(a=t.__k)for(s=0;s<a.length;s++)a[s]&&gt(a[s],e,typeof t.type!="function"||n&&!t.props.__P);!n&&(a=t.__c)&&(a=a.__z)&&(o=qe(a,i=[]))&&(a==t.__e&&i.some(be),be(o),be(a)),n||be(t.__e),t.__e=t.__c=t.__=null}function na(t,e,n){return this.constructor(t,n)}function tn(t,e){var n,a,o,i;C.__&&C.__(t,e),e.nodeType==9&&(e=e.documentElement),a=(n=t&&32&t.__u)?null:e.__k,e.__k=Me(Qe,{children:[t]}),o=[],i=[],mt(e,e.__k,a||Ye,Ye,e.namespaceURI,a?null:e.firstChild?ft.call(e.childNodes):null,o,a?a.__e:e.firstChild,n,i),en(o,e.__k,i),e.__k.props.children=null}C={__e:function(t,e,n,a){for(var o,i,s;e=e.__;)if((o=e.__c)&&!(1&o.__g)){o.__g|=4;try{if((s=(i=o.constructor)&&i.getDerivedStateFromError)&&o.setState(i.getDerivedStateFromError(t)),o.componentDidCatch&&(o.componentDidCatch(t,a||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(l){t=l}}throw Ve=0,t}},Lt=0,Jn=function(t){return t!=null&&t.constructor===Ee},Je.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=he({},this.state)),typeof t=="function"&&(t=t(he({},n),this.props)),t&&(he(n,t),this.__v&&(e&&this.__k.push(e),Ft(this)))},Je.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),Ft(this))},Je.prototype.render=Qe,ke=[],Ve=0,Bt=function(t,e){return t.__v.__b-e.__v.__b},Ge=Symbol(),Gt=/(PointerCapture)$|Capture$/i,kt=0,yt={},qn=0;var Oe,Z,bt,nn,ht=Object.is,et=0,dn=[],$t=[],K=C,an=K.__b,on=K.__r,sn=K.diffed,rn=K.__c,ln=K.unmount,cn=K.__;function jt(t,e){K.__h&&K.__h(Z,t,et||e),et=0;var n=Z.__H||(Z.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function P(t){return et=1,aa(kn,t)}function aa(t,e,n){var a=jt(Oe++,2);if(a.t=t,!a.__c&&(a.__=[n?n(e):kn(void 0,e),function(i){var s=(a.__N||a.__)[0],l=a.t(s,i);ht(s,l)||(a.__N=[l,a.__[1]],a.__c.setState({}))}],a.__c=Z,!Z.__f)){Z.__f=!0;var o=Z.shouldComponentUpdate;Z.shouldComponentUpdate=function(i,s,l){var c=this.__H;if(!c)return!0;var y=!1,r=this.props!=i;if(c.__.some(function(w){w.__N&&(y=!0,ht(w.__[0],w.__N[0])||(r=!0))}),o){var k=o.call(this,i,s,l);return y?k||r:k}return!y||r}}return a.__}function le(t,e){var n=jt(Oe++,3);!K.__s&&yn(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,Z.__H.__h.push(n))}function zn(t){return et=5,xt(function(){return{current:t}},[])}function xt(t,e){var n=jt(Oe++,7);return yn(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function ia(){var t;do{for(;t=$t.shift();)try{Ue(t)}catch(n){K.__e(n,{__:(t=t.__P)&&t.__v})}for(;t=dn.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(Ue),e.__h.some(vt),e.__h=[]}catch(n){e.__h=[],K.__e(n,t.__v)}}}while($t.length)}K.__b=function(t){Z=null,an&&an(t)},K.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),cn&&cn(t,e)},K.__r=function(t){on&&on(t),Oe=0;var e=(Z=t.__c).__H;e&&(bt==Z?Z.__h=[]:(e.__h.some(Ue),e.__h.some(vt),Oe=0),e.__h=[],e.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),bt=Z},K.diffed=function(t){sn&&sn(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&un(dn.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),bt=Z=null},K.__c=function(t,e){e.some(function(n){try{n.__h.some(Ue),n.__h=n.__h.filter(function(a){return!a.__||vt(a)})}catch(a){n.__h=[function(){throw a}]}}),rn&&rn(t,e)},K.unmount=function(t){ln&&ln(t);var e,n,a=t.__c;a&&a.__H&&(a.__H.__.some(function(o){try{if(o.__P&&o.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}o.__P=n,un($t.push(o))}else Ue(o)}catch(i){e=i}}),a.__H=void 0,e&&K.__e(e,a.__v))};var pn=typeof requestAnimationFrame=="function";function oa(t){var e,n=function(){clearTimeout(a),pn&&cancelAnimationFrame(e),setTimeout(t)},a=setTimeout(n,35);pn&&(e=requestAnimationFrame(n))}function un(t){t!=1&&nn==K.requestAnimationFrame||((nn=K.requestAnimationFrame)||oa)(ia)}function Ue(t){var e=Z,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),Z=e}function vt(t){var e=Z;t.__c=t.__(),Z=e}function yn(t,e){return!t||t.length!=e.length||e.some(function(n,a){return!ht(n,t[a])})}function kn(t,e){return typeof e=="function"?e(t):e}var fn=function(t,e,n,a){var o;e[0]=0;for(var i=1;i<e.length;i++){var s=e[i++],l=e[i]?(e[0]|=s?1:2,n[e[i++]]):e[++i];s===3?a[0]=l:s===4?a[1]=Object.assign(a[1]||{},l):s===5?(a[1]=a[1]||{})[e[++i]]=l:s===6?a[1][e[++i]]+=l+"":s?(o=t.apply(l,fn(t,l,n,["",null])),a.push(o),l[0]?e[0]|=2:(e[i-2]=0,e[i]=o)):a.push(l)}return a},wn=new Map;function mn(t){var e=wn.get(this);return e||(e=new Map,wn.set(this,e)),(e=fn(this,e.get(t)||(e.set(t,e=(function(n){for(var a,o,i=1,s="",l="",c=[0],y=function(w){i===1&&(w||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,w,s):i===3&&(w||s)?(c.push(3,w,s),i=2):i===2&&s==="..."&&w?c.push(4,w,0):i===2&&s&&!w?c.push(5,0,!0,s):i>=5&&((s||!w&&i===5)&&(c.push(i,0,s,o),i=6),w&&(c.push(i,w,0,o),i=6)),s=""},r=0;r<n.length;r++){r&&(i===1&&y(),y(r));for(var k=0;k<n[r].length;k++)a=n[r][k],i===1?a==="<"?(y(),c=[c],i=3):s+=a:i===4?s==="--"&&a===">"?(i=1,s=""):s=a+s[0]:l?a===l?l="":s+=a:a==='"'||a==="'"?l=a:a===">"?(y(),i=1):i&&(a==="="?(i=5,o=s,s=""):a==="/"&&(i<5||n[r][k+1]===">")?(y(),i===3&&(c=c[0]),i=c,(c=c[0]).push(2,0,i),i=0):a===" "||a==="	"||a===`
`||a==="\r"?(y(),i=2):s+=a),i===3&&s==="!--"&&(i=4,c=c[0])}return y(),c})(t)),e),arguments,[])).length>1?e:e[0]}var d=mn.bind(Jt),te={czy:!1},L=(t,e=20)=>d`<svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" dangerouslySetInnerHTML=${{__html:t}}></svg>`,M={slonce:t=>L('<circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path>',t),panel:t=>L('<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',t),obecnosc:t=>L('<rect x="3" y="4" width="18" height="17" rx="2.5"></rect><path d="M8 12.5l3 3 5-6"></path>',t),dzieci:t=>L('<circle cx="9" cy="8" r="3.2"></circle><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"></path><circle cx="17" cy="9.5" r="2.4"></circle><path d="M15.8 14.6c2.3.1 4 1.6 4.6 4.4"></path>',t),rachunki:t=>L('<path d="M6 3h9l4 4v14H6z"></path><path d="M9 8h4M9 12h7M9 16h7"></path>',t),notatki:t=>L('<path d="M9 6h11M9 12h11M9 18h11"></path><circle cx="4.5" cy="6" r="1.2"></circle><circle cx="4.5" cy="12" r="1.2"></circle><circle cx="4.5" cy="18" r="1.2"></circle>',t),raporty:t=>L('<path d="M3 21h18"></path><path d="M6 17v-6M11 17V5M16 17v-9M20 17v-3"></path>',t),dane:t=>L('<path d="M3 11l9-7 9 7v10H3z"></path><path d="M9.5 21v-6h5v6"></path>',t),chmura:t=>L('<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8a4 4 0 0 1 0 8"></path><path d="M12 12v7M9 15l3-3 3 3"></path>',t),wyloguj:t=>L('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"></path><path d="M10 16l-4-4 4-4M6 12h10"></path>',t),wstecz:t=>L('<path d="M15 6l-6 6 6 6"></path>',t),plus:t=>L('<path d="M12 5v14M5 12h14"></path>',t),pelny:t=>L('<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>',t),zwykly:t=>L('<path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4"></path>',t),klodka:t=>L('<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>',t)};function ne({children:t,szer:e,etykieta:n,onZamknij:a}){return d`<div class="zaslona" onClick=${o=>{o.target===o.currentTarget&&a&&a()}}>
    <div class=${"okno"+(e?" szer":"")} role="dialog" aria-modal="true" aria-label=${n||""}>${t}</div>
  </div>`}var _n=()=>{},O=t=>_n(t);function Pt(){let[t,e]=P(null);return le(()=>{let n;_n=a=>{e(a),clearTimeout(n),n=setTimeout(()=>e(null),3200)}},[]),t?d`<div class="toast" role="status">${t}</div>`:null}function ae({maly:t,tytul:e,children:n,prawa:a}){return d`<div class="pasek">
    <div class="lewa">
      <div class="tyt"><small>${t}</small><h1>${e}</h1></div>
      ${n}
    </div>
    ${a}
  </div><span class="rog" aria-hidden="true"></span>`}function De({opcje:t,wartosc:e,onWybierz:n}){return d`<div class="seg">${t.map(([a,o])=>d`<button type="button" class=${e===a?"akt":""} aria-pressed=${e===a} onClick=${()=>n(a)}>${o}</button>`)}</div>`}function We(t){return new Promise(e=>{let n=document.createElement("input");n.type="file",n.accept=t||"",n.onchange=()=>e(n.files&&n.files[0]?n.files[0]:null),n.click()})}var Dt=t=>new Promise((e,n)=>{let a=new FileReader;a.onload=()=>e(String(a.result)),a.onerror=()=>n(a.error),a.readAsText(t)}),sa=()=>{try{return matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches}catch{return!1}};function tt(){let[t,e]=P(!!document.fullscreenElement);le(()=>{let o=()=>e(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",o),()=>document.removeEventListener("fullscreenchange",o)},[]);let n=!!(document.documentElement.requestFullscreen&&document.fullscreenEnabled!==!1)&&!sa();return{jest:t,dostepny:n,przelacz:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{O("Pe\u0142ny ekran nie jest tu dost\u0119pny \u2013 zadzia\u0142a po zainstalowaniu aplikacji")}}}}var nt=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015Bnia","pa\u017Adziernika","listopada","grudnia"],bn=["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017A","lis","gru"],Ke=["niedziela","poniedzia\u0142ek","wtorek","\u015Broda","czwartek","pi\u0105tek","sobota"],fe=t=>String(t).padStart(2,"0"),q=()=>Te(new Date),Te=t=>`${t.getFullYear()}-${fe(t.getMonth()+1)}-${fe(t.getDate())}`,Ie=t=>{let[e,n,a]=t.split("-").map(Number);return new Date(e,n-1,a)};function ce(t){if(!t||typeof t!="string")return"";let e=t.trim(),n=e.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);return n?gn(+n[1],+n[2],+n[3]):(n=e.match(/^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})/),n?gn(+n[3],+n[2],+n[1]):"")}function gn(t,e,n){return t<1990||t>2100||e<1||e>12||n<1||n>31||new Date(t,e-1,n).getMonth()!==e-1?"":`${t}-${fe(e)}-${fe(n)}`}var H=t=>{if(!t)return"";let[e,n,a]=t.split("-");return`${a}.${n}.${e}`},Ne=t=>{let e=new Date(t);return`${fe(e.getDate())}.${fe(e.getMonth()+1)}.${e.getFullYear()}, ${fe(e.getHours())}:${fe(e.getMinutes())}`};function hn(t){if(!t)return null;let e=new Date(t);e.setHours(0,0,0,0);let n=new Date;return n.setHours(0,0,0,0),Math.round((n-e)/864e5)}function at(t){return t===null?"jeszcze nie by\u0142o kopii":t===0?"dzi\u015B":t===1?"wczoraj":t+" dni temu"}function It(t,e=new Date){if(!t)return"";let n=Ie(t),a=e.getFullYear()-n.getFullYear();if((e.getMonth()<n.getMonth()||e.getMonth()===n.getMonth()&&e.getDate()<n.getDate())&&a--,a<0)return"";if(a===1)return"1 rok";let o=a%10,i=a%100;return a+(o>=2&&o<=4&&!(i>=12&&i<=14)?" lata":" lat")}var Nt=t=>t===""||t===null||t===void 0?"":(Number(t)||0).toFixed(2).replace(".",",");function St(t){if(typeof t=="number")return t;let e=String(t||"").replace(/\s/g,"").replace("z\u0142","").replace(",",".");if(e==="")return 0;let n=Number(e);return Number.isFinite(n)?Math.round(n*100)/100:NaN}var V=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),Q=t=>JSON.parse(JSON.stringify(t)),oe=t=>((t.imie||"")+" "+(t.nazwisko||"")).trim(),$n=(t,e)=>(t.nazwisko||"\u017C").localeCompare(e.nazwisko||"\u017C","pl")||(t.imie||"").localeCompare(e.imie||"","pl");function ra(t){let e=(k,w)=>k>>>w|k<<32-w,n=[],a=[],o=0,i={};for(let k=2;o<64;k++)if(!i[k]){for(let w=0;w<313;w+=k)i[w]=k;a[o]=Math.pow(k,.5)*4294967296|0,n[o++]=Math.pow(k,1/3)*4294967296|0}let s=new TextEncoder().encode(t),l=[],c=s.length*8,y=Array.from(s);for(y.push(128);y.length%64!==56;)y.push(0);for(let k=7;k>=0;k--)y.push(k>=4?0:c>>>k*8&255);for(let k=0;k<y.length;k+=4)l.push(y[k]<<24|y[k+1]<<16|y[k+2]<<8|y[k+3]);let r=a.slice(0,8);for(let k=0;k<l.length;k+=16){let w=l.slice(k,k+16),p=r.slice();for(let u=0;u<64;u++){let b=w[u-15],_=w[u-2],$=r[0],v=r[4],j=r[7]+(e(v,6)^e(v,11)^e(v,25))+(v&r[5]^~v&r[6])+n[u]+(w[u]=u<16?w[u]:w[u-16]+(e(b,7)^e(b,18)^b>>>3)+w[u-7]+(e(_,17)^e(_,19)^_>>>10)|0),h=(e($,2)^e($,13)^e($,22))+($&r[1]^$&r[2]^r[1]&r[2]);r=[j+h|0].concat(r),r[4]=r[4]+j|0,r.length=8}r=r.map((u,b)=>u+p[b]|0)}return r.map(k=>(k>>>0).toString(16).padStart(8,"0")).join("")}var pe=(t,e)=>ra(e+":"+t);function Ae(){let t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",e=crypto.getRandomValues(new Uint8Array(8)),n=Array.from(e,a=>t[a%t.length]).join("");return n.slice(0,4)+"-"+n.slice(4)}function ie(t,e,n,a){let o=t%10,i=t%100;return t===1?e:o>=2&&o<=4&&!(i>=12&&i<=14)?n:a}var la="happykids",ca=10,lt=1;function Ze(){return{format:lt,ustawienia:{dane:{nazwa:"Niepubliczny Punkt Przedszkolny Happy Kids",ulica:"",kod:"",miasto:"Wroc\u0142aw",telefon:"",nip:"",email:"",konto:""},logo:null,cennik:{karnet:0,wyzywienie:0,wpisowe:0,ogrzewanie:0,soki:0,przyroda:0,inne:0},cennikDodatkowe:[],ogrzewanie:[1,2,3,4,10,11,12],terminDni:5,zgloszenie:{godz:"8:30",dzien:"pop"},email:{temat:"Rachunek za {miesi\u0105c} \u2013 {dziecko}",tresc:`Dzie\u0144 dobry,
w za\u0142\u0105czniku przesy\u0142amy rachunek za {miesi\u0105c} za pobyt {dziecko} w przedszkolu.
Pozdrawiamy, Happy Kids`}},grupy:[{id:"g1",nazwa:"Grupa 1"}],dzieci:[],obecnosci:{},zatwierdzone:{},rachunki:[],wydarzenia:[],zadania:[],archiwum:{},import:null}}function vn(){return{dostep:{pin:null,sol:"",kod:null},kopia:{ostatnia:null,coDni:7,sposob:null},ostatniaDzienna:null}}var Et=null,B=null,me=null,Ct=0,it=null,Mt=new Set,ot=null;function pa(){return new Promise((t,e)=>{let n=indexedDB.open(la,1);n.onupgradeneeded=()=>{let a=n.result;a.objectStoreNames.contains("dane")||a.createObjectStore("dane"),a.objectStoreNames.contains("kopie")||a.createObjectStore("kopie",{keyPath:"id",autoIncrement:!0})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}function $e(t,e,n){return new Promise((a,o)=>{let i=Et.transaction(t,e),s=i.objectStore(t),l;Promise.resolve(n(s)).then(c=>{l=c}),i.oncomplete=()=>a(l),i.onerror=()=>o(i.error),i.onabort=()=>o(i.error)})}var st=t=>new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)});function ve(){Ct++,Mt.forEach(t=>t(Ct))}async function jn(){Et=await pa();let[t,e]=await $e("dane","readonly",a=>Promise.all([st(a.get("stan")),st(a.get("meta"))]));B=t||Ze(),me=Object.assign(vn(),e||{}),B=xn(B),t||await Se(),e||await rt();try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch{}let n=q();me.ostatniaDzienna!==n&&B.dzieci.length&&(await Ce("Codzienna"),me.ostatniaDzienna=n,await rt()),window.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Se()}),window.addEventListener("pagehide",()=>Se())}function xn(t){let e=Ze(),n=Object.assign({},e,t);return n.ustawienia=Object.assign({},e.ustawienia,t.ustawienia||{}),n.ustawienia.dane=Object.assign({},e.ustawienia.dane,(t.ustawienia||{}).dane||{}),n.ustawienia.cennik=Object.assign({},e.ustawienia.cennik,(t.ustawienia||{}).cennik||{}),n.ustawienia.zgloszenie=Object.assign({},e.ustawienia.zgloszenie,(t.ustawienia||{}).zgloszenie||{}),n.ustawienia.email=Object.assign({},e.ustawienia.email,(t.ustawienia||{}).email||{}),(!Array.isArray(n.grupy)||!n.grupy.length)&&(n.grupy=e.grupy),["dzieci","rachunki","wydarzenia","zadania"].forEach(a=>{Array.isArray(n[a])||(n[a]=[])}),["obecnosci","zatwierdzone","archiwum"].forEach(a=>{(!n[a]||typeof n[a]!="object")&&(n[a]={})}),n.format=lt,n}async function Se(){if(clearTimeout(ot),ot=null,!(!Et||!B))try{await $e("dane","readwrite",t=>{t.put(B,"stan")}),it&&(it=null,ve())}catch(t){it=String(t&&t.message||t),ve()}}async function rt(){await $e("dane","readwrite",t=>{t.put(me,"meta")})}async function je(t,e){e&&await Ce(e);let n=Q(B);t(n),B=n,ve(),clearTimeout(ot),ot=setTimeout(Se,250)}async function _e(t){let e=Q(me);t(e),me=e,ve(),await rt()}async function Re(t,e){e&&await Ce(e),B=xn(t),ve(),await Se()}async function Pn(t){await Ce(t==="wszystko"?"Przed resetem do ustawie\u0144 pocz\u0105tkowych":"Przed usuni\u0119ciem danych przedszkola");let e=Ze();t==="wszystko"?(B=e,me=vn(),await rt()):(e.ustawienia=B.ustawienia,e.grupy=B.grupy,B=e),ve(),await Se()}async function Ce(t){let e={at:Date.now(),opis:t,dane:JSON.stringify(B)};await $e("kopie","readwrite",async i=>{i.add(e)});let n=await Ut(),a=n.slice(ca);a.length&&await $e("kopie","readwrite",i=>{a.forEach(s=>i.delete(s.id))}),ve();let o=n[0];return o?o.id:null}async function Ut(){return(await $e("kopie","readonly",e=>st(e.getAll()))||[]).map(({id:e,at:n,opis:a,dane:o})=>({id:e,at:n,opis:a,rozmiar:o.length})).sort((e,n)=>n.at-e.at)}async function ct(t){let e=await $e("kopie","readonly",n=>st(n.get(t)));if(!e)throw new Error("Nie znaleziono kopii");await Re(JSON.parse(e.dane),"Przed przywr\xF3ceniem kopii z "+new Date(e.at).toLocaleString("pl-PL"))}function Dn(){let[,t]=P(Ct);return le(()=>{let e=n=>t(n);return Mt.add(e),()=>Mt.delete(e)},[]),{stan:B,meta:me,blad:it}}function ua({logo:t}){return d`<div class="marka"><span class="ik">${t?d`<img src=${t} alt="" />`:M.slonce(32)}</span><b>Happy Kids</b></div>`}function da({pin:t,setPin:e,onPelny:n}){let a=o=>{if(o==="\u232B"){e(t.slice(0,-1));return}let i=(t+o).slice(0,4);e(i),i.length===4&&setTimeout(()=>n(i),120)};return d`<div class="klawiatura">
    ${["1","2","3","4","5","6","7","8","9","","0","\u232B"].map(o=>d`<button type="button" class=${o===""?"puste":o==="\u232B"?"przezr":""} aria-label=${o==="\u232B"?"Usu\u0144 cyfr\u0119":o} onClick=${()=>o&&a(o)}>${o}</button>`)}
  </div>`}function za({pin:t,kolor:e}){return d`<div class="kropki">${[0,1,2,3].map(n=>d`<span style=${{background:e==="ok"?"#92e0a8":n<t.length?"#fff":"transparent",boxShadow:"inset 0 0 0 2px "+(e==="ok"?"#92e0a8":e==="blad"?"#e05252":"#aab2bb")}}></span>`)}</div>`}function In({meta:t,logo:e,onZaloguj:n}){let[a,o]=P("wybor"),[i,s]=P(""),[l,c]=P(""),[y,r]=P(""),[k,w]=P(""),[p,u]=P(""),b=new Date,_=t.dostep,$=tt(),v=!!_.pin,j=I=>{s(""),r(""),o(I)},h=I=>{pe(I,_.sol)===_.pin?n("dyrektor"):(s(""),r("Nieprawid\u0142owy PIN \u2013 spr\xF3buj jeszcze raz"))},g=I=>{c(I),s(""),r(""),o("nowy2")},R=async I=>{if(I!==l){s(""),r("PIN-y si\u0119 r\xF3\u017Cni\u0105 \u2013 wpisz jeszcze raz"),o("nowy1");return}let N=V(),A=Ae();await _e(W=>{W.dostep={pin:pe(I,N),sol:N,kod:pe(A.replace("-",""),N)}}),w(A),o("kod")},E=()=>{let I=p.toUpperCase().replace(/[^A-Z0-9]/g,"");pe(I,_.sol)===_.kod?(r(""),u(""),j("nowy1")):r("Nieprawid\u0142owy kod odzyskiwania")},T={pin:"Dyrektor \u2013 wpisz PIN",nowy1:v?"Ustaw nowy PIN (4 cyfry)":"Pierwsze uruchomienie \u2013 ustaw PIN dyrektora",nowy2:"Wpisz PIN jeszcze raz"}[a];return d`<div class="start">
    <div class="gora">
      <${ua} logo=${e} />
      <div class="data"><span>${Ke[b.getDay()]}</span><strong>${b.getDate()}</strong><span>${nt[b.getMonth()]}</span></div>
    </div>

    ${$.dostepny&&d`<button type="button" class="pe-start" onClick=${$.przelacz} aria-label=${$.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"}>${$.jest?M.zwykly(20):M.pelny(20)}<span>${$.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"}</span></button>`}
    ${a==="wybor"&&d`<div class="kafle">
      <button type="button" class="kafel" onClick=${()=>n("nauczyciel")}>
        <span class="ik" style="background:#92e0a8;color:#1f4d33">${M.obecnosc(34)}</span><b>Nauczyciel</b>
      </button>
      <button type="button" class="kafel" onClick=${()=>j(v?"pin":"nowy1")}>
        <span class="ik" style="background:#a9d5f9;color:#1d5f96">${M.klodka(32)}</span><b>Dyrektor</b>
      </button>
    </div>`}

    ${(a==="pin"||a==="nowy1"||a==="nowy2")&&d`<div class="pin">
      <span class="tyt">${T}</span>
      <${za} pin=${i} kolor=${y?"blad":""} />
      <span style=${{minHeight:"20px",fontSize:"13px",color:"#f59e9e"}}>${y}</span>
      <${da} pin=${i} setPin=${I=>{s(I),I.length<4&&y&&a==="pin"&&r("")}} onPelny=${a==="pin"?h:a==="nowy1"?g:R} />
      <div class="linki">
        <button type="button" onClick=${()=>j("wybor")}>← Wróć</button>
        ${a==="pin"&&d`<button type="button" class="nieb" onClick=${()=>{r(""),o("odzysk")}}>Nie pamiętasz PIN-u? Kod odzyskiwania</button>`}
      </div>
    </div>`}

    ${a==="kod"&&d`<div class="pin" style="max-width:560px;text-align:center">
      <span class="tyt">PIN ustawiony. Zapisz kod odzyskiwania</span>
      <span class="kod">${k}</span>
      <span style="font-size:14px;color:#c3c9d0;line-height:1.5">Ten kod pozwoli ustawić nowy PIN, gdy zapomnisz obecnego. Zapisz go na kartce i trzymaj poza tabletem. Nie pokażę go ponownie.</span>
      <button type="button" class="btn ziel" onClick=${()=>n("dyrektor")}>Zapisałem kod – dalej</button>
    </div>`}

    ${a==="odzysk"&&d`<div class="pin">
      <span class="tyt">Wpisz kod odzyskiwania</span>
      <input class="kodin" value=${p} onInput=${I=>u(I.target.value)} placeholder="XXXX-XXXX" maxlength="9" autocomplete="off" />
      <span style=${{minHeight:"20px",fontSize:"13px",color:"#f59e9e"}}>${y}</span>
      <button type="button" class="btn nieb" onClick=${E}>Dalej</button>
      <div class="linki"><button type="button" onClick=${()=>j("pin")}>← Wróć</button></div>
    </div>`}
  </div>`}var ya=[["panel","Panel","#8fb8f5"],["obecnosc","Obecno\u015B\u0107","#92e0a8"],["dzieci","Dzieci","#f7c27a"],["rachunki","Rachunki","#f59e9e"],["notatki","Notatki","#7fd6d6"],["raporty","Raporty","#f5d76e"],["ustawienia","Dane przedszkola","#b8c2cc"]];function Nn({rola:t,aktywny:e,zwiniete:n,onZwin:a,onIdz:o,onWyloguj:i,kopia:s,logo:l}){let c=t==="nauczyciel",y=tt(),r=ya.filter(([k])=>!c||k==="obecnosc");return d`<nav class=${"menu"+(n?" zw":"")} aria-label="Menu główne">
    <div class="logo"><span class="ik">${l?d`<img src=${l} alt="" />`:M.slonce(20)}</span>${!n&&d`<b>Happy Kids</b>`}</div>
    ${r.map(([k,w,p])=>d`<button type="button" class=${"poz"+(e===k?" akt":"")} title=${w} aria-label=${w} aria-current=${e===k?"page":void 0} onClick=${()=>o(k)}>
      <span style=${{color:p,display:"flex"}}>${M[k==="ustawienia"?"dane":k](20)}</span>${!n&&d`<span>${w}</span>`}
    </button>`)}
    ${!c&&d`<button type="button" class="poz dol" title=${s.opis} aria-label=${s.opis} onClick=${()=>o("kopia")} style="font-size:13px">
      <span class="kopia">${M.chmura(22)}<span class="kropka" style=${{background:s.ok?"#3fbf6b":"#e05252"}}></span></span>${!n&&d`<span>${s.krotko}</span>`}
    </button>`}
    ${y.dostepny&&d`<button type="button" class=${"poz"+(c?" dol":"")} title=${y.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"} aria-label=${y.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"} onClick=${y.przelacz} style="font-size:13px">
      ${y.jest?M.zwykly(20):M.pelny(20)}${!n&&d`<span>${y.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"}</span>`}
    </button>`}
    <button type="button" class=${"poz"+(c&&!y.dostepny?" dol":"")} title="Wyloguj" aria-label="Wyloguj" onClick=${i} style="font-size:13px">
      ${M.wyloguj(20)}${!n&&d`<span>${c?"Wyloguj (nauczyciel)":"Wyloguj"}</span>`}
    </button>
    <button type="button" class="poz zwin" title=${n?"Rozwi\u0144 menu":"Zwi\u0144 menu"} aria-label=${n?"Rozwi\u0144 menu":"Zwi\u0144 menu"} onClick=${a}>
      <span style=${{display:"flex",transform:n?"rotate(180deg)":"none"}}>${M.wstecz(18)}</span>${!n&&d`<span>Zwiń menu</span>`}
    </button>
  </nav>`}var ka=["children","staff","announcements","attendance","preschoolData","invoices","events","notes","messages","expenses","subsidies"],Y=t=>Array.isArray(t)?t:[],S=t=>(t==null?"":String(t)).trim(),ue=t=>{let e=Number(t);return Number.isFinite(e)?Math.round(e*100)/100:0};function Sn(t){let e=S(t);if(!e)return{ulica:"",kod:"",miasto:"",kodMiasto:""};let n=e.lastIndexOf(","),a=n>=0?e.slice(0,n).trim():e,o=n>=0?e.slice(n+1).trim():"",i=o.match(/^(\d{2}-\d{3})\s*(.*)$/);return{ulica:a,kod:i?i[1]:"",miasto:i?i[2]:o,kodMiasto:o}}function Cn(t,e){let n;try{n=JSON.parse(t)}catch{return{ok:!1,blad:"To nie jest poprawny plik JSON. Upewnij si\u0119, \u017Ce to plik \u201Edane_przedszkole_\u2026.json\u201D zapisany w starej wersji."}}if(!n||typeof n!="object"||Array.isArray(n))return{ok:!1,blad:"Plik ma nieoczekiwan\u0105 budow\u0119."};if(n.format&&n.ustawienia)return{ok:!1,blad:"To jest kopia z nowej aplikacji \u2013 u\u017Cyj \u201EPrzywr\xF3\u0107 z kopii\u201D."};let a=ka.filter(z=>!(z in n));if(!("children"in n)||!("attendance"in n))return{ok:!1,blad:"To nie wygl\u0105da na plik ze starej wersji (brak listy dzieci lub obecno\u015Bci)."};let o=[],i=[],s=Ze(),l=n.preschoolData||{},c=Sn(l.address),y=s.ustawienia.dane;S(l.name)&&(y.nazwa=S(l.name)),y.ulica=c.ulica,y.kod=c.kod,c.miasto&&(y.miasto=c.miasto),y.telefon=S(l.phone),y.email=S(l.email),y.nip=S(l.nip),y.konto=S(l.bankAccount),typeof l.logoUrl=="string"&&l.logoUrl.startsWith("data:image")&&(s.ustawienia.logo=l.logoUrl);let r=l.priceList||{},k=s.ustawienia.cennik;if(k.karnet=ue(r.tuitionFee),k.wyzywienie=ue(r.mealFeeDaily),k.wpisowe=ue(r.entryFee),k.ogrzewanie=ue(r.heatingFee),k.soki=ue(r.juiceFee),k.przyroda=ue(r.natureFee),k.inne=ue(r.otherFee),Array.isArray(l.heatingMonths)){let z=l.heatingMonths.map(Number).filter(D=>Number.isInteger(D)&&D>=0&&D<=11).map(D=>D+1);s.ustawienia.ogrzewanie=Array.from(new Set(z)).sort((D,G)=>D-G)}let w=["karnet","wyzywienie"].filter(z=>!k[z]),p=Y(l.groups).filter(z=>z&&z.id);p.length&&(s.grupy=p.map(z=>({id:String(z.id),nazwa:S(z.name)||"Grupa"})));let u={},b=Y(n.children).filter(z=>z&&typeof z=="object"),_=[],$=[],v=[],j=[],h={};b.forEach(z=>{let D="d"+V();z.id!==void 0&&(u[String(z.id)]=D);let G=S(z.firstName),J=S(z.lastName),ee=(G+" "+J).trim()||"(bez imienia)",F=z.status!=="inactive",re=ce(z.birthDate),ge=ce(z.dateAdded),Pe=Sn(z.address),Le=[S(z.emergencyContactName),S(z.emergencyContactPhone)].filter(Boolean).join(", "),Bn=z.groupId&&s.grupy.some(Gn=>Gn.id===String(z.groupId))?String(z.groupId):s.grupy[0].id;s.dzieci.push({id:D,imie:G,nazwisko:J,ur:re,grupaId:Bn,aktywne:F,przyjety:ge,odszedl:"",alergie:S(z.allergies),uwagi:S(z.notes),rodzice:[{imie:S(z.parentName),tel:S(z.parentPhone),email:S(z.parentEmail)}],platnik:0,pdf:0,ulica:Pe.ulica,kodMiasto:Pe.kodMiasto,odbior:Le,wpisoweData:ce(z.lastEntryFeePaid)||"",wpisowe2:null,pozycjeStale:[],stareId:z.id!==void 0?String(z.id):null}),F&&!ge&&_.push(ee),F&&!S(z.parentEmail)&&$.push(ee),re||v.push(ee),F||j.push(ee);let Rt=ee.toLowerCase();h[Rt]=(h[Rt]||0)+1});let g=s.dzieci.filter(z=>z.aktywne).length,R=Object.keys(h).filter(z=>h[z]>1),E=s.dzieci.reduce((z,D)=>z+(D.rodzice[0].imie?1:0),0),T={},I=0,N=0,A=0,W=0,U=0,de=0,se=0,m=0,f=[];Y(n.attendance).forEach(z=>{if(!z||typeof z!="object")return;let D=ce(z.date);if(!D){de++;return}let G=z.records&&typeof z.records=="object"?z.records:{},J=new Date(D+"T12:00:00").getDay(),ee=!1;Object.keys(G).forEach(F=>{let re=G[F]||{},ge=u[F];if(re.status==="Nieoznaczony"||!re.status){ge&&W++;return}if(!ge){U++;return}let Pe={s:re.status==="Obecny"?"o":"n"},Le=S(re.comment);Le&&(Pe.k=Le,m++),Pe.s==="o"?N++:(A++,f.push([D,ge])),(T[D]=T[D]||{})[ge]=Pe,ee=!0}),ee&&(I++,(J===0||J===6)&&se++)}),s.obecnosci=T;let x=Object.keys(T).sort(),X={},ze=[],ut=[],dt=[],xe=Y(n.invoices).filter(z=>z&&typeof z=="object").map(z=>{let D=Y(z.items).map(F=>({nazwa:S(F&&F.label),kwota:ue(F&&F.value),opis:S(F&&F.calculation)})),G=ue(z.total),J=S(z.invoiceNumber);J&&(X[J]=(X[J]||0)+1),D.length?Math.abs(D.reduce((F,re)=>F+re.kwota,0)-G)>.01&&ut.push(J||"(bez numeru)"):ze.push(J||"(bez numeru)");let ee=z.childId!==void 0&&z.childId!==null?u[String(z.childId)]:null;return!ee&&!S(z.customPayerName)&&dt.push(J||"(bez numeru)"),{id:"r"+V(),numer:J,dzieckoId:ee||null,platnik:S(z.customPayerName),adresPlatnika:S(z.customPayerAddress),data:ce(z.issueDate),okres:S(z.billingPeriod),pozycje:D,suma:G,status:S(z.status)||"wystawiony",korektaDla:z.correctionForId?String(z.correctionForId):null,stareId:z.id!==void 0?String(z.id):null,archiwum:!0}}),Wt={};xe.forEach(z=>{z.stareId&&(Wt[z.stareId]=z.id)}),xe.forEach(z=>{z.korektaDla&&(z.korektaDla=Wt[z.korektaDla]||null)}),s.rachunki=xe;let Kt=Object.keys(X).filter(z=>X[z]>1),Zn=xe.filter(z=>z.status==="korekta").length,Tt={weekly:"tydzien",monthly:"miesiac",yearly:"rok"},At=0;Y(n.events).forEach(z=>{if(!z||typeof z!="object")return;if(z.linkedPersonType==="child"){At++;return}let D=ce(z.startDate);D&&s.wydarzenia.push({id:"w"+V(),nazwa:S(z.title)||"Wydarzenie",od:D,do:ce(z.endDate)||D,opis:S(z.description),rodzaj:z.linkedPersonType==="staff"?"inne":"wyd",powtarzaj:z.recurring&&Tt[z.recurring.frequency]?Tt[z.recurring.frequency]:"jednorazowo",wyjatki:Y(z.recurring&&z.recurring.exceptions).map(ce).filter(Boolean),przypomnienie:0})});let Rn=z=>Y(z).map(D=>{if(D&&typeof D=="object"){let G=Object.assign({},D);return delete G.password,G}return D});s.archiwum={personel:Rn(n.staff),notatki:Y(n.notes),wydatki:Y(n.expenses),dotacje:Y(n.subsidies),ogloszenia:Y(n.announcements)};let Fn=[["personel","personel"],["notatki","notatki"],["wydatki","wydatki"],["dotacje","dotacje"],["ogloszenia","og\u0142oszenia"]].map(([z,D])=>[D,s.archiwum[z].length]).filter(([,z])=>z>0),Hn=Y(n.messages).length,ye=(z,D=4)=>z.slice(0,D).join(", ")+(z.length>D?` i ${z.length-D} wi\u0119cej`:"");if(a.length&&o.push({typ:"i",t:"W pliku brakuje cz\u0119\u015Bci: "+a.join(", "),d:"Przenios\u0119 to, co jest."}),s.dzieci.length||o.push({typ:"w",t:"Plik nie zawiera \u017Cadnych dzieci",d:"Sprawd\u017A, czy to w\u0142a\u015Bciwy plik."}),_.length&&(o.push({typ:"w",t:`${ye(_)} \u2013 brak daty przyj\u0119cia`,d:"Uzupe\u0142nisz w karcie dziecka. Bez niej dziecko nie pojawi si\u0119 w dzienniku i nie przypomn\u0119 o wpisowym po roku."}),i.push({t:`Uzupe\u0142nij dat\u0119 przyj\u0119cia: ${ye(_,6)}`,cel:"dzieci"})),$.length&&(o.push({typ:"w",t:`${ye($)} \u2013 rodzic bez adresu e-mail`,d:"Rachunek trafi do wydruku, dop\xF3ki nie dopiszesz e-maila."}),i.push({t:`Dopisz e-mail rodzica: ${ye($,6)}`,cel:"dzieci"})),v.length&&o.push({typ:"i",t:`${ye(v)} \u2013 brak daty urodzenia`,d:"Bez niej nie poka\u017C\u0119 urodzin w kalendarzu."}),j.length&&o.push({typ:"i",t:`Nieaktywne dzieci (${j.length}) bez daty odej\u015Bcia`,d:"Stara wersja jej nie zapisywa\u0142a. Mo\u017Cesz dopisa\u0107 w karcie dziecka \u2013 nie jest wymagana."}),R.length&&o.push({typ:"w",t:`Powt\xF3rzone dziecko: ${R.length} ${ie(R.length,"osoba","osoby","os\xF3b")}`,d:"Te same imi\u0119 i nazwisko wi\u0119cej ni\u017C raz \u2013 sprawd\u017A na li\u015Bcie dzieci, czy to nie duplikat."}),U?o.push({typ:"w",t:`${U} ${ie(U,"wpis","wpisy","wpis\xF3w")} obecno\u015Bci dla dzieci, kt\xF3rych nie ma na li\u015Bcie`,d:"Pomin\u0119 je \u2013 prawdopodobnie dzieci usuni\u0119te w starej wersji."}):I&&o.push({typ:"ok",t:"Wszystkie obecno\u015Bci pasuj\u0105 do dzieci z listy",d:W?`Kratki \u201ENieoznaczony\u201D (${W}) przenios\u0119 jako brak wpisu.`:"Brak kratek nieoznaczonych."}),de&&o.push({typ:"w",t:`${de} ${ie(de,"dzie\u0144","dni","dni")} dziennika z b\u0142\u0119dn\u0105 dat\u0105`,d:"Pomin\u0119 je."}),se&&o.push({typ:"i",t:`${se} ${ie(se,"dzie\u0144","dni","dni")} z wpisami w sobot\u0119 lub niedziel\u0119`,d:"Przenios\u0119, ale nie b\u0119d\u0105 liczone do wy\u017Cywienia."}),ze.length&&o.push({typ:"w",t:`Rachunki bez pozycji: ${ye(ze)}`,d:"Przenios\u0119 do archiwum z oznaczeniem \u201Edo sprawdzenia\u201D."}),ut.length&&o.push({typ:"w",t:`Rachunki, w kt\xF3rych suma nie zgadza si\u0119 z pozycjami: ${ye(ut)}`,d:"Przenios\u0119 bez zmian \u2013 sprawd\u017A je w starej wersji."}),dt.length&&o.push({typ:"i",t:`Rachunki bez przypisanego dziecka: ${dt.length}`,d:"Zostan\u0105 w archiwum, ale nie b\u0119d\u0105 widoczne w karcie dziecka."}),Kt.length?o.push({typ:"w",t:`Powt\xF3rzone numery rachunk\xF3w: ${ye(Kt)}`,d:"Przenios\u0119 oba \u2013 w nowej aplikacji numeracja grudnia zacznie si\u0119 od nowa."}):xe.length&&o.push({typ:"ok",t:"Numery rachunk\xF3w bez powt\xF3rze\u0144",d:"Nowe rachunki b\u0119d\u0105 numerowane n/MM/RRRR od 1 w ka\u017Cdym miesi\u0105cu."}),w.length?(o.push({typ:"w",t:"W cenniku brakuje stawki: "+w.map(z=>z==="karnet"?"karnet":"wy\u017Cywienie").join(", "),d:"Uzupe\u0142nisz w Ustawieniach."}),i.push({t:"Uzupe\u0142nij cennik w Ustawieniach",cel:"ustawienia"})):o.push({typ:"ok",t:"Cennik przeniesiony",d:`Karnet ${k.karnet} z\u0142, wy\u017Cywienie ${k.wyzywienie} z\u0142/dzie\u0144 \u2013 sprawd\u017A w Ustawieniach, czy aktualne.`}),p.length>1){let z=new Set(s.dzieci.map(D=>D.grupaId));z.size>1&&o.push({typ:"i",t:`Dzieci s\u0105 w ${z.size} grupach`,d:"Na razie dziennik pokazuje wszystkie dzieci razem."})}let Zt=s.dzieci.filter(z=>z.wpisoweData).length;Zt&&o.push({typ:"ok",t:`Daty wp\u0142aty wpisowego: ${Zt}`,d:"Na ich podstawie przypomn\u0119 o drugiej wp\u0142acie (50%) po roku."});let Ln=o.filter(z=>z.typ==="w").length;return{ok:!0,plik:e,rozmiar:t.length,wynik:s,uwagi:o,zadania:i,ileOstrz:Ln,dniNieob:f,liczby:{dzieci:s.dzieci.length,aktywnych:g,rodzicow:E,dni:I,obecne:N,nieob:A,komentarze:m,rachunki:xe.length,korekt:Zn,wydarzenia:s.wydarzenia.length,pominUr:At,od:x[0]||null,do:x[x.length-1]||null},naPozniej:Fn,wiadomosci:Hn}}function Mn(t,e,n){let a=JSON.parse(JSON.stringify(t.wynik));return e==="u"&&Object.values(a.obecnosci).forEach(o=>Object.values(o).forEach(i=>{i.s==="n"&&(i.s="u")})),a.zadania=t.zadania.map(o=>({id:"z"+V(),t:o.t,cel:o.cel,zrobione:null,zrodlo:"import"})),a.import={plik:t.plik,at:Date.now(),nieob:e,okres:t.liczby.od?H(t.liczby.od)+" \u2013 "+H(t.liczby.do):""},a}function En({stan:t,raport:e,onZamknij:n,onIdz:a}){let[o,i]=P("n"),[s,l]=P("raport"),[c,y]=P(null),r=e.liczby,k=t.dzieci.length>0,w=async()=>{l("pracuje");try{let u=await Ce("Przed importem ze starej wersji");await Re(Mn(e,o)),y(u),l("gotowe")}catch(u){O("Import nie powi\xF3d\u0142 si\u0119: "+u.message),l("raport")}},p=async()=>{try{await ct(c),O("Import cofni\u0119ty \u2013 dane jak przed importem"),n()}catch(u){O("Nie uda\u0142o si\u0119 cofn\u0105\u0107: "+u.message)}};if(s==="gotowe"){let u=e.zadania.length;return d`<${ne} etykieta="Import zakończony">
      <span class="male" style="font-size:12px">Import ze starej wersji · krok 2 z 2</span>
      <div class="ok-pas" style="font-size:16px">Dane przeniesione ✓</div>
      <p>Dzieci: ${r.dzieci}, dni dziennika: ${r.dni}, rachunki: ${r.rachunki} – wszystko jest już w aplikacji. Nieobecności przeniesione jako <strong>${o==="n"?"zg\u0142oszone (ze zwrotem)":"niezg\u0142oszone (bez zwrotu)"}</strong>.</p>
      ${u>0&&d`<p>${u} ${ie(u,"rzecz","rzeczy","rzeczy")} do uzupełnienia dodałem do <strong>Do zrobienia</strong> w Panelu.</p>`}
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${p}>Cofnij import</button>
        <button type="button" class="btn nieb" onClick=${()=>{n(),a("panel")}}>Gotowe</button>
      </div>
    <//>`}return d`<${ne} szer etykieta="Import ze starej wersji">
    <div class="imp-nag">
      <div class="t">
        <span class="male" style="font-size:12px">Import ze starej wersji · krok 1 z 2: sprawdzenie</span>
        <b>${e.plik}</b>
        <span class="male" style="font-size:12px">${Math.round(e.rozmiar/1024)} KB${r.od?" \xB7 dziennik "+H(r.od)+" \u2013 "+H(r.do):""} · nic jeszcze nie zostało zmienione</span>
      </div>
      <span class="znaczek" style=${e.ileOstrz?"background:#fff1d6;color:#8a5a00":"background:#92e0a8;color:#1f4d33"}>
        ${e.ileOstrz?`Plik poprawny \xB7 ${e.ileOstrz} ${ie(e.ileOstrz,"rzecz","rzeczy","rzeczy")} do sprawdzenia`:"Plik poprawny \u2713"}
      </span>
    </div>

    <div class="imp-siatka">
      <div class="imp-kol">
        <span style="font-size:14px;font-weight:600">Przeniosę</span>
        <div class="imp-liczby">
          ${[[r.dzieci,`dzieci (${r.aktywnych} aktywnych${r.dzieci-r.aktywnych?", "+(r.dzieci-r.aktywnych)+" nieaktywne":""})`],[r.rodzicow,"rodzic\xF3w"],[r.dni,"dni w dzienniku"],[r.rachunki,`rachunk\xF3w${r.korekt?" (w tym "+r.korekt+" korekt)":""} \u2013 archiwum`],["\u2713","dane przedszkola, cennik, ogrzewanie"],[r.wydarzenia,"wydarze\u0144 w kalendarzu"]].map(([u,b])=>d`<div class="licznik"><b>${u}</b><span>${b}</span></div>`)}
        </div>
        <div class="licznik" style="gap:4px">
          ${e.naPozniej.length>0&&d`<span style="font-size:12px;font-weight:600;color:#1f2a37">Zachowam na później</span>
          <span style="font-size:12px">${e.naPozniej.map(([u,b])=>u+" ("+b+")").join(", ")} – pokażą się, gdy dodamy te moduły.</span>`}
          <span style="font-size:12px;font-weight:600;color:#1f2a37;margin-top:4px">Pomijam</span>
          <span style="font-size:12px">Wiadomości od rodziców${e.wiadomosci?" ("+e.wiadomosci+")":""}, hasła i konta rodziców${r.pominUr?", wpisy urodzin ("+r.pominUr+") \u2013 urodziny tworz\u0105 si\u0119 same z dat urodzenia":""}.</span>
        </div>
        ${k&&d`<div class="uwaga w"><span class="ik">!</span><span class="tx"><b>W aplikacji są już dane (${t.dzieci.length} dzieci)</b><span>Import je zastąpi. Przed importem zrobię kopię, więc można to cofnąć.</span></span></div>`}
      </div>

      <div class="imp-kol">
        <span style="font-size:14px;font-weight:600">Wynik sprawdzenia</span>
        <div class="uwagi-lista">
          ${e.uwagi.map(u=>d`<div class=${"uwaga "+u.typ}><span class="ik">${u.typ==="w"?"!":u.typ==="ok"?"\u2713":"i"}</span><span class="tx"><b>${u.t}</b><span>${u.d}</span></span></div>`)}
        </div>
        ${r.nieob>0&&d`<div class="wybor-nieob">
          <b>Stara wersja nie rozróżniała nieobecności zgłoszonych i niezgłoszonych (${r.nieob} ${ie(r.nieob,"wpis","wpisy","wpis\xF3w")}). Przenieść je jako:</b>
          <${De} opcje=${[["n","zg\u0142oszone (ze zwrotem)"],["u","niezg\u0142oszone (bez zwrotu)"]]} wartosc=${o} onWybierz=${i} />
          <span class="male">Ma znaczenie dla zwrotu za wyżywienie w najbliższym rachunku. Pojedyncze dni zmienisz potem w dzienniku.</span>
        </div>`}
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:6px;border-top:1px solid #f0f2f5">
      <span class="male" style="font-size:12px">Przed importem zrobię kopię obecnego stanu tabletu – import można cofnąć.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" style="font-weight:400" onClick=${n} disabled=${s==="pracuje"}>Anuluj</button>
        <button type="button" class="btn nieb" style="padding:0 22px" onClick=${w} disabled=${s==="pracuje"||!r.dzieci}>${s==="pracuje"?"Importuj\u0119\u2026":"Importuj dane"}</button>
      </div>
    </div>
  <//>`}function Fe(t){let e=hn(t.kopia.ostatnia),n=t.kopia.coDni,a=e===null||n>0&&e>=n;return{dni:e,zaleglosc:a,ok:!a,opis:e===null?"Kopia zapasowa: jeszcze nie zrobiona":"Kopia zapasowa: ostatnia "+at(e),krotko:e===null?"Brak kopii":"Kopia: "+at(e)}}function wa(t){let e=JSON.stringify({app:"happy-kids",format:lt,zapisano:new Date().toISOString(),dane:t});return{nazwa:`happykids-kopia-${q()}.json`,blob:new Blob([e],{type:"application/json"}),rozmiar:e.length}}function fa(t,e){let n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}function Un({stan:t,meta:e,zakladki:n,onIdz:a}){let[o,i]=P("start"),[s,l]=P(null),[c,y]=P(""),[r,k]=P([]),[w,p]=P(null),[u,b]=P(null),[_,$]=P(""),[v,j]=P(null),[h,g]=P(""),R=async()=>{let f=v;j(null),g("");try{if(await Pn(f),f==="wszystko"){location.reload();return}O("Dane przedszkola usuni\u0119te \u2013 kopia sprzed resetu jest na li\u015Bcie kopii automatycznych")}catch(x){O("Reset nie powi\xF3d\u0142 si\u0119: "+x.message)}},E=Fe(e);le(()=>{Ut().then(k).catch(()=>k([]))},[t]);let T=f=>{try{return!!(navigator.canShare&&navigator.canShare({files:[f]}))}catch{return!1}},I=()=>{l(wa(t)),i("plik")},N=f=>_e(x=>{x.kopia.ostatnia=Date.now(),x.kopia.sposob=f}),A=async()=>{let f=new File([s.blob],s.nazwa,{type:"application/json"});if(T(f))try{await navigator.share({files:[f],title:s.nazwa}),await N("dysk"),y("dysk"),i("gotowe")}catch(x){x&&x.name!=="AbortError"&&O("Nie uda\u0142o si\u0119 udost\u0119pni\u0107: "+x.message)}else fa(s.blob,s.nazwa),await N("plik"),y("plik"),i("gotowe")},W=async()=>{let f=await We("application/json,.json");if(f)try{let x=JSON.parse(await Dt(f));x&&x.app==="happy-kids"&&x.dane?p({typ:"plik",dane:x.dane,nazwa:f.name,zapisano:x.zapisano}):x&&x.children&&x.attendance?O("To plik ze starej wersji \u2013 u\u017Cyj \u201EImport ze starej wersji\u201D."):O("To nie jest plik kopii Happy Kids.")}catch{O("Nie uda\u0142o si\u0119 odczyta\u0107 pliku.")}},U=async()=>{let f=w;p(null);try{f.typ==="plik"?await Re(f.dane,"Przed przywr\xF3ceniem z pliku"):await ct(f.kopia.id),O("Dane przywr\xF3cone")}catch(x){O("Nie uda\u0142o si\u0119 przywr\xF3ci\u0107: "+x.message)}},de=async()=>{let f=await We("application/json,.json");if(f)try{let x=Cn(await Dt(f),f.name);x.ok?b(x):$(x.blad)}catch(x){$("Nie uda\u0142o si\u0119 odczyta\u0107 pliku: "+x.message)}},se=t.dzieci.filter(f=>f.aktywne).length,m=[[String(se),t.dzieci.length>se?`dzieci aktywnych (${t.dzieci.length} razem)`:"dzieci"],[String(Object.keys(t.obecnosci).length),"dni w dzienniku"],[String(t.rachunki.length),"rachunk\xF3w"],["\u2713","ustawienia i cennik"]];return d`<div class="glowna">
    <${ae} maly="Ustawienia" tytul="Kopia zapasowa">${n}<//>
    <div class="tresc">
      <div class="siatka2" style="gap:16px;align-items:start">
        <div class="kol">
          <div class="karta" style="gap:14px;padding:20px">
            <div style="display:flex;align-items:center;gap:14px">
              <span class="kopia-ik" style=${{background:E.ok?"#92e0a8":"#eceff2",color:E.ok?"#1f4d33":"#2f343b"}}>${M.chmura(28)}</span>
              <div style="display:flex;flex-direction:column;gap:2px">
                <span style="font-size:13px;color:#5b6675">Ostatnia kopia${e.kopia.sposob==="plik"?" (plik w Pobranych)":" na Dysku Google"}</span>
                <span style="font-size:20px;font-weight:700">${e.kopia.ostatnia?Ne(e.kopia.ostatnia):"jeszcze nie by\u0142o"}</span>
                ${e.kopia.ostatnia&&d`<span style=${{fontSize:"13px",fontWeight:500,color:E.ok?"#1d6b40":"#c43c3c"}}>${at(E.dni)}</span>`}
              </div>
            </div>
            ${E.zaleglosc&&o!=="gotowe"&&d`<span class="alarm">${e.kopia.ostatnia?`Min\u0119\u0142o ${E.dni} dni od ostatniej kopii \u2013 zr\xF3b kopi\u0119 teraz.`:"Zr\xF3b pierwsz\u0105 kopi\u0119 zapasow\u0105 na Dysk Google."}</span>`}
            ${o==="start"&&d`<button type="button" class="btn nieb" style="height:56px;border-radius:14px;font-size:16px" onClick=${I}>Zrób kopię na Dysk Google</button>`}
            ${o==="plik"&&s&&d`<div style="display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:12px;background:#f8f9fa">
              <span style="font-size:13px;color:#5b6675">Plik gotowy</span>
              <span style="font-size:15px;font-weight:600">${s.nazwa} · ${Math.max(1,Math.round(s.rozmiar/1024))} KB</span>
              <span class="opis">Otworzy się okno udostępniania – wybierz <strong>Dysk Google</strong> i folder „Happy Kids – kopie”.</span>
              <button type="button" class="btn nieb" onClick=${A}>Udostępnij na Dysk Google</button>
            </div>`}
            ${o==="gotowe"&&d`<div class="ok-pas">
              <span>${c==="plik"?"Plik zapisany w Pobranych \u2013 wgraj go na Dysk":"Kopia wys\u0142ana na Dysk \u2713"}</span>
              <button type="button" class="btn maly" style="background:#fff;color:#1f4d33" onClick=${()=>i("start")}>OK</button>
            </div>`}
            <div class="kafelki4">${m.map(([f,x])=>d`<div class="licznik"><b>${f}</b><span>${x}</span></div>`)}</div>
          </div>
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Przypominaj o kopii</span>
            <${De} opcje=${[[3,"co 3 dni"],[7,"co 7 dni"],[14,"co 14 dni"],[0,"nie przypominaj"]]} wartosc=${e.kopia.coDni} onWybierz=${f=>_e(x=>{x.kopia.coDni=f})} />
            <span class="male" style="font-size:12px">Gdy minie ten czas, kropka przy chmurce w menu zmieni się na czerwoną.</span>
          </div>
        </div>

        <div class="kol">
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Przywróć z kopii na Dysku</span>
            <span class="opis">Wybierz plik kopii z Dysku Google. Obecne dane zostaną zastąpione – przedtem aplikacja sama zrobi kopię bieżącego stanu.</span>
            <button type="button" class="btn" onClick=${W}>Wybierz plik kopii…</button>
          </div>
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Import ze starej wersji</span>
            <span class="opis">Plik <strong>dane_przedszkole_….json</strong> z programu HAPPY KIDS BETA. Najpierw sprawdzę plik i pokażę raport – dane przeniosę dopiero po Twoim zatwierdzeniu.</span>
            ${t.import&&d`<span class="male" style="font-size:12px">Ostatni import: ${t.import.plik}, ${Ne(t.import.at)}</span>`}
            <button type="button" class="btn" onClick=${de}>Wybierz plik ze starej wersji…</button>
          </div>
          <div class="karta" style="padding:16px 20px;gap:6px">
            <div class="nagw"><span style="font-size:14px;font-weight:600">Kopie automatyczne na tablecie</span><span class="male">ostatnie 10</span></div>
            <span class="male" style="font-size:12px;margin-bottom:4px">Robione same przed ważnymi zmianami i przy pierwszym otwarciu każdego dnia.</span>
            ${r.length===0&&d`<span class="male" style="font-size:12px">Jeszcze nie ma kopii automatycznych.</span>`}
            ${r.map(f=>d`<div class="wiersz-kopii">
              <span class="co"><b>${f.opis}</b><span>${Ne(f.at)}</span></span>
              <button type="button" class="btn maly" style="color:#1d5f96" onClick=${()=>p({typ:"auto",kopia:f})}>Przywróć</button>
            </div>`)}
          </div>
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Reset aplikacji</span>
            <span class="opis">Przed resetem zrobię kopię automatyczną – można go cofnąć z listy powyżej.</span>
            <div class="siatka2" style="gap:8px">
              <button type="button" class="btn" style="color:#d94848" onClick=${()=>j("dane")}>Usuń dane przedszkola</button>
              <button type="button" class="btn" style="color:#d94848" onClick=${()=>j("wszystko")}>Ustawienia początkowe</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    ${w&&d`<${ne} etykieta="Przywróć dane" onZamknij=${()=>p(null)}>
      <h2>Przywrócić dane z kopii?</h2>
      <p>${w.typ==="plik"?`Plik ${w.nazwa}${w.zapisano?" z "+Ne(w.zapisano):""}.`:`Kopia \u201E${w.kopia.opis}\u201D z ${Ne(w.kopia.at)}.`}</p>
      <p>Wszystkie obecne dane – dzieci, dziennik, rachunki i ustawienia – zostaną zastąpione danymi z kopii. Przed przywróceniem zrobię kopię bieżącego stanu, więc w razie pomyłki można wrócić.</p>
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${()=>p(null)}>Anuluj</button>
        <button type="button" class="btn czer" onClick=${U}>Przywróć</button>
      </div>
    <//>`}
    ${u&&d`<${En} stan=${t} raport=${u} onZamknij=${()=>b(null)} onIdz=${a} />`}
    ${v&&d`<${ne} etykieta="Reset aplikacji" onZamknij=${()=>{j(null),g("")}}>
      <h2>${v==="dane"?"Usun\u0105\u0107 dane przedszkola?":"Przywr\xF3ci\u0107 ustawienia pocz\u0105tkowe?"}</h2>
      <p>${v==="dane"?"Zostan\u0105 usuni\u0119te dzieci, dziennik obecno\u015Bci, rachunki, wydarzenia i lista \u201EDo zrobienia\u201D. Zostaj\u0105: dane przedszkola, cennik, logo i PIN.":"Zostanie usuni\u0119te wszystko \u2013 dzieci, dziennik, rachunki, ustawienia, cennik, logo i PIN. Aplikacja uruchomi si\u0119 jak za pierwszym razem."}</p>
      <p>Przed resetem zrobię kopię automatyczną. Wpisz <strong>USUŃ</strong>, żeby potwierdzić.</p>
      <input value=${h} onInput=${f=>g(f.target.value)} placeholder="USUŃ" autocomplete="off" aria-label="Wpisz USUŃ" />
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${()=>{j(null),g("")}}>Anuluj</button>
        <button type="button" class="btn czer" disabled=${h.trim().toUpperCase()!=="USU\u0143"} onClick=${R}>${v==="dane"?"Usu\u0144 dane":"Resetuj wszystko"}</button>
      </div>
    <//>`}
    ${_&&d`<${ne} etykieta="Nie można zaimportować" onZamknij=${()=>$("")}>
      <h2>Nie można zaimportować tego pliku</h2>
      <p>${_}</p>
      <p>Nic nie zostało zmienione.</p>
      <div class="przyciski"><button type="button" class="btn nieb" onClick=${()=>$("")}>OK</button></div>
    <//>`}
  </div>`}function ma(t,e){let n=Ie(t);return new Date(n.getFullYear()+e,n.getMonth(),n.getDate())}function _a(t,e){let n=[],a=Ie(q()),o=Fe(e);t.dzieci.length||n.push({id:"start",kolor:"#8fb8f5",t:"Dodaj dzieci albo zaimportuj dane ze starej wersji",d:"Dane przedszkola \u2192 Kopia zapasowa \u2192 Import ze starej wersji",cel:"kopia"}),o.zaleglosc&&t.dzieci.length&&n.push({id:"kopia",kolor:"#e05252",t:"Zr\xF3b kopi\u0119 zapasow\u0105 na Dysk Google",d:e.kopia.ostatnia?"Ostatnia "+o.krotko.replace("Kopia: ",""):"Jeszcze nie by\u0142o kopii",cel:"kopia"});let i=t.ustawienia.dane;(!i.ulica||!i.konto||!i.nip)&&n.push({id:"dane",kolor:"#b8c2cc",t:"Uzupe\u0142nij dane przedszkola na rachunek",d:"Brakuje: "+[!i.ulica&&"adresu",!i.nip&&"NIP-u",!i.konto&&"numeru konta"].filter(Boolean).join(", "),cel:"ustawienia"});let s=[];t.dzieci.filter(c=>c.aktywne&&!c.wpisowe2&&(c.wpisoweData||c.przyjety)).forEach(c=>{let y=ma(c.wpisoweData||c.przyjety,1),r=new Date(y);r.setDate(r.getDate()-14);let k=new Date(y);k.setDate(k.getDate()+60),a>=r&&a<=k&&s.push({c,termin:y})});let l=c=>je(y=>{y.dzieci.forEach(r=>{c.includes(r.id)&&(r.wpisowe2=q())})});return s.length>2?n.push({id:"wp",kolor:"#f7c27a",t:`Wpisowe po roku (50%) \u2013 ${s.length} dzieci`,d:s.map(c=>oe(c.c)).join(", "),lista:s.map(c=>({id:c.c.id,t:oe(c.c),d:"rok od wp\u0142aty: "+H(Te(c.termin)),zrobione:()=>l([c.c.id])}))}):s.forEach(({c,termin:y})=>n.push({id:"wp"+c.id,kolor:"#f7c27a",t:"Wpisowe po roku (50%) \u2013 "+oe(c),d:"Rok od wp\u0142aty: "+H(Te(y))+" \xB7 dopisz do rachunku",zrobione:()=>l([c.id])})),t.zadania.filter(c=>!c.zrobione).forEach(c=>n.push({id:c.id,kolor:"#f5c46b",t:c.t,d:c.zrodlo==="import"?"Po imporcie ze starej wersji":"",cel:c.cel,zrobione:()=>je(y=>{let r=y.zadania.find(k=>k.id===c.id);r&&(r.zrobione=q())})})),n}function ga(t){let e=Ie(q()),n=new Date(e);n.setDate(n.getDate()+14);let a=[];return t.dzieci.filter(o=>o.aktywne&&o.ur).forEach(o=>{let i=Ie(o.ur);[e.getFullYear(),e.getFullYear()+1].forEach(s=>{let l=new Date(s,i.getMonth(),i.getDate());l>=e&&l<=n&&a.push({d:l,t:"Urodziny \u2013 "+oe(o),w:s-i.getFullYear()})})}),a.sort((o,i)=>o.d-i.d)}function On({stan:t,meta:e,onIdz:n}){let a=new Date,o=_a(t,e),i=ga(t),[s,l]=P(null);return d`<div class="glowna">
    <${ae} maly="Panel dyrektora" tytul=${`dzie\u0144 dobry :) dzi\u015B jest ${Ke[a.getDay()]} ${a.getDate()} ${nt[a.getMonth()]}`} />
    <div class="tresc">
      <div class="panel">
        <div class="kol">
          <div class="karta">
            <div class="nagw"><span style="font-size:14px;font-weight:600">Do zrobienia</span><span class="male">${o.length||""}</span></div>
            ${o.length===0&&d`<span class="opis">Wszystko zrobione.</span>`}
            ${o.map(c=>d`<div class="zadanie">
              <span class="kr" style=${{background:c.kolor}}></span>
              <span class="tx"><b>${c.t}</b>${c.d&&d`<span>${c.d}</span>`}</span>
              ${c.cel&&d`<button type="button" class="btn maly" style="color:#1d5f96" onClick=${()=>n(c.cel)}>Przejdź</button>`}
              ${c.zrobione&&d`<button type="button" class="btn maly" onClick=${c.zrobione}>Zrobione ✓</button>`}
              ${c.lista&&d`<button type="button" class="btn maly" onClick=${()=>l(s===c.id?null:c.id)}>${s===c.id?"Zwi\u0144":"Poka\u017C"}</button>`}
            </div>
            ${c.lista&&s===c.id&&c.lista.map(y=>d`<div class="zadanie" style="padding-left:22px">
              <span class="tx"><b>${y.t}</b><span>${y.d}</span></span>
              <button type="button" class="btn maly" onClick=${y.zrobione}>Zrobione ✓</button>
            </div>`)}`)}
          </div>
        </div>
        <div class="kol">
          <div class="karta">
            <span class="nag">Nadchodzące · 14 dni</span>
            ${i.length===0&&d`<span class="opis">Brak urodzin w najbliższych dwóch tygodniach.</span>`}
            ${i.map(c=>d`<div class="zadanie">
              <span class="kr" style="background:#f7c27a"></span>
              <span class="tx"><b>${c.t}</b><span>${Ke[c.d.getDay()]} ${H(Te(c.d))} · ${c.w} ${ie(c.w,"rok","lata","lat")}</span></span>
            </div>`)}
          </div>
          <div class="karta" style="align-items:flex-start">
            <span class="nag">Kalendarz</span>
            <span class="opis">Kalendarz z wydarzeniami, dniami wolnymi i przeglądami (gaśnice, piec) dojdzie w kolejnym etapie.${t.wydarzenia.length?` Wydarzenia ze starej wersji (${t.wydarzenia.length}) s\u0105 ju\u017C zapisane.`:""}</span>
          </div>
        </div>
      </div>
    </div>
  </div>`}function He({tytul:t,opis:e,ikona:n}){return d`<div class="glowna">
    <${ae} maly="Happy Kids" tytul=${t} />
    <div class="tresc"><div class="wkrotce">${n}<b>${t} – w następnym etapie</b><span style="max-width:460px;line-height:1.5">${e}</span></div></div>
  </div>`}var ba=t=>({id:null,imie:"",nazwisko:"",ur:"",grupaId:t,aktywne:!0,przyjety:q(),odszedl:"",wpisoweData:"",wpisowe2:null,alergie:"",uwagi:"",rodzice:[{imie:"",tel:"",email:""}],platnik:0,pdf:0,ulica:"",kodMiasto:"",odbior:"",pozycjeStale:[]});function Wn({stan:t}){let[e,n]=P("akt"),[a,o]=P(""),[i,s]=P(null),[l,c]=P(null),[y,r]=P(!1),[k,w]=P(null),[p,u]=P({}),[b,_]=P(!1);te.czy=y;let $=m=>(t.grupy.find(f=>f.id===m)||t.grupy[0]||{nazwa:""}).nazwa,v=(m,f)=>f==="wsz"||f==="akt"&&m.aktywne||f==="nie"&&!m.aktywne,j=xt(()=>t.dzieci.filter(m=>v(m,e)&&(!a||oe(m).toLowerCase().includes(a.toLowerCase()))).sort($n),[t.dzieci,e,a]),h=m=>t.dzieci.filter(f=>v(f,m)).length,g=l||(()=>{let m=i?t.dzieci.find(f=>f.id===i):j[0];return m?Q(m):null})(),R=m=>{y?w(()=>m):m()},E=m=>R(()=>{s(m.id),c(Q(m)),r(!1),u({}),_(!1)}),T=()=>R(()=>{n("akt"),o(""),s(null),c(ba(t.grupy[0].id)),r(!0),u({}),_(!1)}),I=m=>{let f=Q(g);m(f),c(f),r(!0),_(!1)},N=m=>f=>{let x=f.target.value;I(X=>{X[m]=x}),p[m]&&u(Object.assign({},p,{[m]:!1}))},A=(m,f)=>x=>{let X=x.target.value;I(ze=>{ze.rodzice[m][f]=X})},W=async()=>{let m={imie:!g.imie.trim(),nazwisko:!g.nazwisko.trim()};if(m.imie||m.nazwisko)return u(m),O("Wpisz imi\u0119 i nazwisko dziecka"),!1;let f=Q(g);f.imie=f.imie.trim(),f.nazwisko=f.nazwisko.trim();let x=!f.id;return x&&(f.id="d"+V()),await je(X=>{x?X.dzieci.push(f):X.dzieci=X.dzieci.map(ze=>ze.id===f.id?f:ze)}),c(f),s(f.id),r(!1),_(!0),!0},U=()=>{let m=g&&g.id?t.dzieci.find(f=>f.id===g.id):null;c(m?Q(m):null),m||s(null),r(!1),u({})},de=()=>I(m=>{m.aktywne=!m.aktywne,!m.aktywne&&!m.odszedl&&(m.odszedl=q()),m.aktywne&&(m.odszedl="")}),se=g?g.aktywne?g.przyjety?"W dzienniku od "+H(g.przyjety)+(g.odszedl?" do "+H(g.odszedl):"")+".":"Wpisz dat\u0119 przyj\u0119cia, \u017Ceby dziecko pojawi\u0142o si\u0119 w dzienniku.":"Nie pojawia si\u0119 w dzienniku"+(g.odszedl?" od "+H(g.odszedl):"")+". Historia obecno\u015Bci i rachunk\xF3w zostaje.":"";return d`<div class="glowna">
    <${ae} maly=${"Dzieci"+(t.grupy.length===1?" \xB7 grupa "+t.grupy[0].nazwa:"")} tytul=${h("akt")+" aktywnych"}
      prawa=${d`<button type="button" class="btn nieb" onClick=${T}>${M.plus(18)}Dodaj dziecko</button>`}>
      <input type="search" aria-label="Szukaj dziecka" placeholder="Szukaj po imieniu lub nazwisku" value=${a} onInput=${m=>o(m.target.value)} style="width:320px;height:44px;background:#3d434b;color:#fff" />
    <//>
    <div class="tresc" style="overflow:hidden">
      <div class="dzieci">
        <section class="lewa">
          <div class="filtr" role="group" aria-label="Filtr">
            ${[["akt","Aktywne"],["nie","Nieaktywne"],["wsz","Wszystkie"]].map(([m,f])=>d`<button type="button" class=${e===m?"akt":""} aria-pressed=${e===m} onClick=${()=>n(m)}>${f} <span>${h(m)}</span></button>`)}
          </div>
          <div class="lista">
            ${j.length===0&&d`<div class="pusto">${t.dzieci.length?"Brak dzieci pasuj\u0105cych do wyszukiwania.":"Lista jest pusta. Dodaj dziecko albo zaimportuj dane ze starej wersji (Dane przedszkola \u2192 Kopia zapasowa)."}</div>`}
            ${j.map(m=>{let f=m.przyjety&&m.przyjety.slice(0,7)===q().slice(0,7),x=m.aktywne?f?"od "+H(m.przyjety):It(m.ur):m.odszedl?"odesz\u0142o "+H(m.odszedl):"nieaktywne";return d`<button type="button" class=${(g&&g.id===m.id?"akt":"")+(m.aktywne?"":" nieakt")} onClick=${()=>E(m)}><b>${oe(m)||"Bez imienia"}</b><span>${x}</span></button>`})}
          </div>
        </section>

        <section class="prawa">
          ${g?d`
          <div class="naglowek">
            <div style="display:flex;flex-direction:column;min-width:0">
              <span class="male" style="font-size:12px">${g.id?g.aktywne?"Grupa "+$(g.grupaId)+(g.ur?" \xB7 "+It(g.ur):""):"Nieaktywne":"Nowe dziecko \u2013 jeszcze nie zapisane"}</span>
              <h2>${oe(g)||"Nowe dziecko"}</h2>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0">
              ${y&&d`<button type="button" class="btn bialy" onClick=${U}>${g.id?"Cofnij zmiany":"Anuluj"}</button>`}
              ${g.id&&d`<button type="button" class="btn bialy" onClick=${de}>${g.aktywne?"Oznacz jako nieaktywne":"Przywr\xF3\u0107"}</button>`}
              <button type="button" class=${"btn "+(b&&!y?"ziel":"nieb")} onClick=${W} style="padding:0 22px">${b&&!y?"Zapisano \u2713":"Zapisz"}</button>
            </div>
          </div>
          <div class="formularz">
            <div class="kol">
              <div class="karta"><span class="nag">Dziecko</span>
                <div class="siatka2">
                  <label class="pole">Imię<input class=${p.imie?"blad":""} value=${g.imie} onInput=${N("imie")} /></label>
                  <label class="pole">Nazwisko<input class=${p.nazwisko?"blad":""} value=${g.nazwisko} onInput=${N("nazwisko")} /></label>
                  <label class="pole">Data urodzenia<input type="date" value=${g.ur} onInput=${N("ur")} /></label>
                  <label class="pole">Grupa<select value=${g.grupaId} onChange=${N("grupaId")}>${t.grupy.map(m=>d`<option value=${m.id}>${m.nazwa}</option>`)}</select></label>
                </div>
              </div>
              <div class="karta"><span class="nag">Pobyt w przedszkolu</span>
                <div class="siatka2" style="grid-template-columns:repeat(3,minmax(0,1fr))">
                  <label class="pole">Data przyjęcia<input type="date" value=${g.przyjety} onInput=${N("przyjety")} /></label>
                  <label class="pole">Data odejścia<input type="date" value=${g.odszedl} onInput=${N("odszedl")} /></label>
                  <label class="pole">Wpisowe wpłacone<input type="date" value=${g.wpisoweData} onInput=${N("wpisoweData")} /></label>
                </div>
                <span class="opis">${se}</span>
              </div>
              <div class="karta"><span class="nag">Zdrowie</span>
                <label class="pole">Alergie i dieta<textarea rows="2" value=${g.alergie} onInput=${N("alergie")} placeholder="Brak"></textarea></label>
              </div>
              <div class="karta"><span class="nag">Uwagi</span>
                <textarea aria-label="Uwagi" rows="2" value=${g.uwagi} onInput=${N("uwagi")}></textarea>
              </div>
            </div>
            <div class="kol">
              <div class="karta"><span class="nag">Rodzice</span>
                ${g.rodzice.map((m,f)=>d`<div class="rodzic">
                  <div class="gora"><span>Rodzic ${f+1}</span>
                    <div style="display:flex;gap:6px">
                      <button type="button" class=${"przel"+(g.platnik===f?" akt":"")} onClick=${()=>I(x=>{x.platnik=f})}>Płatnik</button>
                      <button type="button" class=${"przel"+(g.pdf===f?" akt":"")} onClick=${()=>I(x=>{x.pdf=f})}>Rachunek na e-mail</button>
                      ${f===1&&d`<button type="button" class="usun-x" aria-label="Usuń drugiego rodzica" onClick=${()=>I(x=>{x.rodzice=x.rodzice.slice(0,1),x.platnik=0,x.pdf=0})}>×</button>`}
                    </div>
                  </div>
                  <div class="siatka2" style="gap:8px">
                    <label class="pole">Imię i nazwisko<input value=${m.imie} onInput=${A(f,"imie")} /></label>
                    <label class="pole">Telefon<input value=${m.tel} onInput=${A(f,"tel")} inputmode="tel" /></label>
                  </div>
                  <label class="pole">E-mail<input value=${m.email} onInput=${A(f,"email")} inputmode="email" type="email" /></label>
                </div>`)}
                ${g.rodzice.length<2&&d`<button type="button" class="btn link" onClick=${()=>I(m=>{m.rodzice.push({imie:"",tel:"",email:""})})}>+ Dodaj drugiego rodzica</button>`}
              </div>
              <div class="karta"><span class="nag">Adres do rachunku</span>
                <div class="siatka2" style="gap:8px">
                  <label class="pole">Ulica i numer<input value=${g.ulica} onInput=${N("ulica")} /></label>
                  <label class="pole">Kod i miasto<input value=${g.kodMiasto} onInput=${N("kodMiasto")} /></label>
                </div>
              </div>
              <div class="karta"><span class="nag">Odbiór i kontakt awaryjny</span>
                <textarea aria-label="Odbiór i kontakt awaryjny" rows="3" value=${g.odbior} onInput=${N("odbior")} placeholder="Kto, kim jest, telefon – np. Halina Zając, babcia, 600 100 300"></textarea>
              </div>
            </div>
          </div>`:d`<div class="puste-duze">Wybierz dziecko z listy albo dodaj nowe.<button type="button" class="btn nieb" onClick=${T}>${M.plus(18)}Dodaj dziecko</button></div>`}
        </section>
      </div>
    </div>
    ${k&&d`<${ne} etykieta="Niezapisane zmiany" onZamknij=${()=>w(null)}>
      <h2>Zapisać zmiany?</h2>
      <p>W karcie ${oe(g)||"nowego dziecka"} są niezapisane zmiany.</p>
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${()=>w(null)}>Wróć</button>
        <button type="button" class="btn" onClick=${()=>{let m=k;w(null),r(!1),m()}}>Nie zapisuj</button>
        <button type="button" class="btn nieb" onClick=${async()=>{let m=k;w(null),await W()&&m()}}>Zapisz</button>
      </div>
    <//>`}
  </div>`}function Kn({meta:t,zakladki:e}){let[n,a]=P(""),[o,i]=P(""),[s,l]=P(""),[c,y]=P(""),r=async()=>{if(!/^\d{4}$/.test(n)){l("PIN musi mie\u0107 4 cyfry");return}if(n!==o){l("PIN-y si\u0119 r\xF3\u017Cni\u0105");return}let w=V(),p=Ae();await _e(u=>{u.dostep={pin:pe(n,w),sol:w,kod:pe(p.replace("-",""),w)}}),a(""),i(""),l(""),y(p),O("PIN zmieniony")},k=async()=>{let w=Ae();await _e(p=>{p.dostep.kod=pe(w.replace("-",""),p.dostep.sol)}),y(w)};return d`<div class="glowna">
    <${ae} maly="Ustawienia" tytul="PIN dyrektora">${e}<//>
    <div class="tresc">
      <div class="siatka3">
        <div class="karta">
          <span class="nag">Zmień PIN</span>
          <span class="opis">PIN chroni dane dzieci, rachunki i ustawienia. Nauczyciel loguje się bez PIN-u i widzi tylko dziennik.</span>
          <div class="siatka2" style="gap:8px">
            <label class="pole">Nowy PIN<input type="password" inputmode="numeric" maxlength="4" value=${n} onInput=${w=>a(w.target.value.replace(/\D/g,""))} /></label>
            <label class="pole">Powtórz PIN<input type="password" inputmode="numeric" maxlength="4" value=${o} onInput=${w=>i(w.target.value.replace(/\D/g,""))} /></label>
          </div>
          ${s&&d`<span style="font-size:13px;color:#d94848">${s}</span>`}
          <button type="button" class="btn nieb" onClick=${r}>Zapisz nowy PIN</button>
        </div>
        <div class="karta">
          <span class="nag">Kod odzyskiwania</span>
          <span class="opis">Pozwala ustawić nowy PIN, gdy zapomnisz obecnego. Po zmianie PIN-u powstaje nowy kod – stary przestaje działać.</span>
          ${c?d`<div style="display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:12px;background:#f8f9fa">
              <span class="male">Nowy kod – zapisz go teraz, nie pokażę go ponownie</span>
              <span style="font-size:26px;font-weight:700;letter-spacing:3px">${c}</span>
            </div>`:d`<button type="button" class="btn" onClick=${k}>Utwórz nowy kod odzyskiwania</button>`}
        </div>
        <div class="karta">
          <span class="nag">Wylogowanie</span>
          <span class="opis">Dyrektor jest wylogowywany automatycznie po 5 minutach bez dotykania ekranu. Nauczyciel nie jest wylogowywany.</span>
        </div>
      </div>
    </div>
  </div>`}var Ot=[["karnet","Karnet (czesne)","Co miesi\u0105c"],["wyzywienie","Wy\u017Cywienie","Stawka dzienna \xB7 z g\xF3ry za dni pracuj\u0105ce, zwrot za zg\u0142oszone nieobecno\u015Bci"],["wpisowe","Wpisowe","100% przy przyj\u0119ciu \xB7 po roku druga wp\u0142ata 50%"],["ogrzewanie","Ogrzewanie","W zaznaczonych miesi\u0105cach"],["soki","Soki","Za ka\u017Cd\u0105 \u015Brod\u0119 w miesi\u0105cu"],["przyroda","Przyroda","Co miesi\u0105c"],["inne","Inne","Co miesi\u0105c"]];function Tn(t){let e=Q(t.ustawienia),n={};return Ot.forEach(([a])=>{n[a]=Nt(e.cennik[a])}),{dane:e.dane,logo:e.logo,ceny:n,dodatkowe:(e.cennikDodatkowe||[]).map(a=>({id:a.id,nazwa:a.nazwa,kwota:Nt(a.kwota)})),ogrzewanie:e.ogrzewanie.slice(),termin:String(e.terminDni),godz:e.zgloszenie.godz,dzien:e.zgloszenie.dzien,temat:e.email.temat,tresc:e.email.tresc,grupa:t.grupy[0].nazwa}}function ha(t){return new Promise((e,n)=>{let a=new FileReader;a.onload=()=>{let o=new Image;o.onload=()=>{let s=Math.min(1,800/Math.max(o.width,o.height)),l=document.createElement("canvas");l.width=Math.round(o.width*s),l.height=Math.round(o.height*s);let c=l.getContext("2d"),y=/jpe?g/i.test(t.type);y&&(c.fillStyle="#fff",c.fillRect(0,0,l.width,l.height)),c.drawImage(o,0,0,l.width,l.height),e(y?l.toDataURL("image/jpeg",.9):l.toDataURL("image/png"))},o.onerror=()=>n(new Error("Nie uda\u0142o si\u0119 odczyta\u0107 obrazka")),o.src=a.result},a.onerror=()=>n(a.error),a.readAsDataURL(t)})}function $a({stan:t}){let[e,n]=P(()=>Tn(t)),[a,o]=P(!1),[i,s]=P(!1),[l,c]=P({});te.czy=a;let y=u=>{let b=Q(e);u(b),n(b),o(!0),s(!1)},r=u=>b=>{let _=b.target.value;y($=>{$.dane[u]=_})},k=u=>b=>{let _=b.target.value;y($=>{$[u]=_})},w=async()=>{let u={},b={};Ot.forEach(([h])=>{let g=St(e.ceny[h]);Number.isNaN(g)||g<0?u[h]=!0:b[h]=g});let _=e.dodatkowe.map(h=>({id:h.id,nazwa:h.nazwa.trim(),kwota:St(h.kwota)}));_.forEach(h=>{(Number.isNaN(h.kwota)||h.kwota<0)&&(u[h.id]=!0),h.nazwa||(u["n"+h.id]=!0)});let $=parseInt(e.termin,10);if($>=0&&$<=60||(u.termin=!0),/^\d{1,2}:\d{2}$/.test(e.godz.trim())||(u.godz=!0),Object.keys(u).length){c(u),O("Popraw zaznaczone pola");return}c({});let j=JSON.stringify([t.ustawienia.cennik,t.ustawienia.cennikDodatkowe])!==JSON.stringify([b,_]);await je(h=>{let g=h.ustawienia;g.dane=Object.assign({},e.dane),g.logo=e.logo,g.cennik=b,g.cennikDodatkowe=_,g.ogrzewanie=e.ogrzewanie.slice().sort((R,E)=>R-E),g.terminDni=$,g.zgloszenie={godz:e.godz.trim(),dzien:e.dzien},g.email={temat:e.temat,tresc:e.tresc},h.grupy[0].nazwa=e.grupa.trim()||h.grupy[0].nazwa},j?"Przed zmian\u0105 cennika":"Przed zmian\u0105 ustawie\u0144"),o(!1),s(!0)},p=async()=>{let u=await We("image/png,image/jpeg,image/webp");if(u)try{let b=await ha(u);y(_=>{_.logo=b})}catch(b){O(b.message)}};return d`<div class="glowna">
    <${ae} maly="Ustawienia" tytul="Dane przedszkola i cennik" prawa=${d`<div style="display:flex;gap:8px">
      ${a&&d`<button type="button" class="btn" style="background:#3d434b;color:#c3c9d0;font-weight:500" onClick=${()=>{n(Tn(t)),o(!1),c({})}}>Cofnij zmiany</button>`}
      <button type="button" class=${"btn "+(i&&!a?"ziel":"nieb")} style="padding:0 22px" onClick=${w}>${i&&!a?"Zapisano \u2713":"Zapisz"}</button></div>`}>
      ${pt}
    <//>
    <div class="tresc">
      <div class="siatka3">
        <div class="karta">
          <span class="nag">Dane na rachunek</span>
          <label class="pole">Nazwa<input value=${e.dane.nazwa} onInput=${r("nazwa")} /></label>
          <label class="pole">Ulica i numer<input value=${e.dane.ulica} onInput=${r("ulica")} placeholder="Uzupełnij" /></label>
          <div class="siatka2" style="gap:8px">
            <label class="pole">Kod pocztowy<input value=${e.dane.kod} onInput=${r("kod")} placeholder="00-000" inputmode="numeric" /></label>
            <label class="pole">Miasto<input value=${e.dane.miasto} onInput=${r("miasto")} /></label>
            <label class="pole">Telefon<input value=${e.dane.telefon} onInput=${r("telefon")} placeholder="Uzupełnij" inputmode="tel" /></label>
            <label class="pole">NIP<input value=${e.dane.nip} onInput=${r("nip")} placeholder="000-000-00-00" inputmode="numeric" /></label>
          </div>
          <label class="pole">E-mail (nadawca rachunków)<input value=${e.dane.email} onInput=${r("email")} placeholder="Uzupełnij" inputmode="email" /></label>
          <label class="pole">Numer konta<input value=${e.dane.konto} onInput=${r("konto")} placeholder="PL 00 0000 0000 0000 0000 0000 0000" inputmode="numeric" /></label>
          <div style="display:flex;align-items:center;gap:12px;margin-top:2px">
            <span class="logo-pod">${e.logo?d`<img src=${e.logo} alt="Logo" />`:M.slonce(30)}</span>
            <div style="display:flex;flex-direction:column;gap:6px">
              <span class="male" style="font-size:12px">Logo na rachunku i ekranie startowym</span>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn link" onClick=${p}>${e.logo?"Zmie\u0144 logo":"Wybierz plik z logo"}</button>
                ${e.logo&&d`<button type="button" class="btn link" style="color:#5b6675" onClick=${()=>y(u=>{u.logo=null})}>Usuń</button>`}
              </div>
            </div>
          </div>
          <label class="pole">Nazwa grupy<input value=${e.grupa} onInput=${k("grupa")} /></label>
        </div>

        <div class="karta" style="gap:6px">
          <span class="nag">Cennik</span>
          ${Ot.map(([u,b,_])=>d`<div class="cennik-wiersz">
            <div class="n"><b>${b}</b><span class="male">${_}</span></div>
            <div class="kwota"><input class=${l[u]?"blad":""} aria-label=${b+" \u2013 kwota"} value=${e.ceny[u]} placeholder="0,00" inputmode="decimal" onInput=${$=>{let v=$.target.value;y(j=>{j.ceny[u]=v})}} /><span>zł</span></div>
          </div>`)}
          ${e.dodatkowe.map((u,b)=>d`<div class="cennik-wiersz">
            <div class="n"><input class=${l["n"+u.id]?"blad":""} aria-label="Nazwa pozycji" value=${u.nazwa} placeholder="Nazwa pozycji" onInput=${_=>{let $=_.target.value;y(v=>{v.dodatkowe[b].nazwa=$})}} /><span class="male">Co miesiąc</span></div>
            <div class="kwota"><input class=${l[u.id]?"blad":""} aria-label="Kwota" value=${u.kwota} placeholder="0,00" inputmode="decimal" onInput=${_=>{let $=_.target.value;y(v=>{v.dodatkowe[b].kwota=$})}} /><span>zł</span></div>
            <button type="button" class="usun-x" aria-label="Usuń pozycję" onClick=${()=>y(_=>{_.dodatkowe.splice(b,1)})}>×</button>
          </div>`)}
          <button type="button" class="btn link" onClick=${()=>y(u=>{u.dodatkowe.push({id:"p"+V(),nazwa:"",kwota:""})})}>+ Dodaj pozycję</button>
        </div>

        <div class="kol">
          <div class="karta">
            <div class="nagw"><span class="nag" style="font-size:14px;font-weight:600">Ogrzewanie</span><span class="male">${e.ogrzewanie.length} z 12 miesięcy</span></div>
            <span class="opis">Zaznacz miesiące, w których do rachunku dolicza się ogrzewanie.</span>
            <div class="miesiace">${bn.map((u,b)=>{let _=e.ogrzewanie.includes(b+1);return d`<button type="button" class=${_?"akt":""} aria-pressed=${_} onClick=${()=>y($=>{$.ogrzewanie=_?$.ogrzewanie.filter(v=>v!==b+1):$.ogrzewanie.concat([b+1])})}>${u}</button>`})}</div>
          </div>
          <div class="karta">
            <span class="nag">Rachunki</span>
            <div class="siatka2" style="gap:8px">
              <label class="pole">Termin płatności (dni)<input class=${l.termin?"blad":""} value=${e.termin} onInput=${k("termin")} inputmode="numeric" /></label>
              <div class="pole" style="display:flex;flex-direction:column;gap:4px;font-size:11px;color:#5b6675">Numer rachunku<span style="display:flex;align-items:center;height:38px;padding:0 12px;border-radius:10px;background:#f8f9fa;font-size:14px;color:#1f2a37">1/${String(new Date().getMonth()+1).padStart(2,"0")}/${new Date().getFullYear()}</span></div>
            </div>
            <span class="male">Numeracja zaczyna się od 1 w każdym miesiącu.</span>
            <div style="display:grid;grid-template-columns:90px minmax(0,1fr);gap:8px;align-items:end">
              <label class="pole">Zgłoszenie do<input class=${l.godz?"blad":""} value=${e.godz} onInput=${k("godz")} inputmode="numeric" /></label>
              <${De} opcje=${[["pop","dnia poprzedniego"],["ten","tego samego dnia"]]} wartosc=${e.dzien} onWybierz=${u=>y(b=>{b.dzien=u})} />
            </div>
            <span class="male">Nieobecność zgłoszona w terminie daje zwrot za wyżywienie w następnym rachunku. Nauczyciel potwierdza w dzienniku.</span>
          </div>
          <div class="karta" style="gap:8px">
            <span class="nag">E-mail do rodzica</span>
            <label class="pole">Temat<input value=${e.temat} onInput=${k("temat")} /></label>
            <label class="pole">Treść<textarea rows="3" value=${e.tresc} onInput=${k("tresc")}></textarea></label>
            <span class="male">{miesiąc} i {dziecko} zostaną zamienione na właściwe nazwy.</span>
          </div>
        </div>
      </div>
    </div>
  </div>`}var pt=null;function An({stan:t,meta:e,zakladka:n,onZakladka:a,onIdz:o}){return pt=d`<div class="zakladki" role="tablist" aria-label="Ustawienia">
    ${[["dane","Dane przedszkola i cennik"],["kopia","Kopia zapasowa"],["dostep","PIN dyrektora"]].map(([i,s],l)=>d`
      ${l>0&&d`<span class="kreska" aria-hidden="true"></span>`}
      <button type="button" role="tab" aria-selected=${n===i} class=${n===i?"akt":""} onClick=${()=>a(i)}>${s}</button>`)}
  </div>`,n==="kopia"?d`<${Un} stan=${t} meta=${e} zakladki=${pt} onIdz=${o} />`:n==="dostep"?d`<${Kn} meta=${e} zakladki=${pt} />`:d`<${$a} stan=${t} />`}var va=300*1e3,ja=(t,e)=>{try{let n=localStorage.getItem(t);return n===null?e:JSON.parse(n)}catch{return e}},xa=(t,e)=>{try{localStorage.setItem(t,JSON.stringify(e))}catch{}};function Pa(){let{stan:t,meta:e,blad:n}=Dn(),[a,o]=P(null),[i,s]=P("panel"),[l,c]=P("dane"),[y,r]=P(()=>ja("hk-menu-zwiniete",!0)),[k,w]=P(null),p=zn(Date.now());le(()=>{if(a!=="dyrektor")return;let h=()=>{p.current=Date.now()},g=["pointerdown","keydown","touchstart","wheel"];g.forEach(E=>window.addEventListener(E,h,{passive:!0})),p.current=Date.now();let R=setInterval(()=>{Date.now()-p.current>va&&(te.czy=!1,w(null),o(null))},1e4);return()=>{g.forEach(E=>window.removeEventListener(E,h)),clearInterval(R)}},[a]);let u=h=>{te.czy?w(()=>h):h()},b=h=>u(()=>{te.czy=!1,h==="kopia"?(s("ustawienia"),c("kopia")):h==="ustawienia"?(s("ustawienia"),c("dane")):s(h)}),_=()=>u(()=>{te.czy=!1,o(null)}),$=h=>{o(h),s(h==="nauczyciel"?"obecnosc":"panel"),c("dane")};if(!a)return d`<${In} meta=${e} logo=${t.ustawienia.logo} onZaloguj=${$} /><${Pt} />`;let v=Fe(e),j;return a==="nauczyciel"||i==="obecnosc"?j=d`<${He} tytul="Dziennik obecności" ikona=${d`<span style="color:#92e0a8">${M.obecnosc(48)}</span>`} opis="Zaznaczanie obecności, widoki dzień / tydzień / miesiąc i zatwierdzanie miesiąca – kolejny etap budowy. Dane z dziennika starej wersji są już zapisane, jeśli zrobiłeś import." />`:i==="panel"?j=d`<${On} stan=${t} meta=${e} onIdz=${b} />`:i==="dzieci"?j=d`<${Wn} stan=${t} />`:i==="ustawienia"?j=d`<${An} stan=${t} meta=${e} zakladka=${l} onZakladka=${h=>u(()=>{te.czy=!1,c(h)})} onIdz=${b} />`:i==="rachunki"?j=d`<${He} tytul="Rachunki" ikona=${d`<span style="color:#f59e9e">${M.rachunki(48)}</span>`} opis="Przygotowanie rachunków, PDF, wysyłka przez Gmail i korekty – kolejny etap. Rachunki ze starej wersji są zapisane jako archiwum." />`:i==="notatki"?j=d`<${He} tytul="Notatki" ikona=${d`<span style="color:#7fd6d6">${M.notatki(48)}</span>`} opis="Notatki z przypomnieniami – w dalszej kolejności." />`:j=d`<${He} tytul="Raporty" ikona=${d`<span style="color:#f5d76e">${M.raporty(48)}</span>`} opis="Raporty finansowe, frekwencja i zestawienia dla księgowej – w dalszej kolejności." />`,d`<div class="uklad">
    <${Nn} rola=${a} aktywny=${a==="nauczyciel"?"obecnosc":i} zwiniete=${y} logo=${t.ustawienia.logo}
      onZwin=${()=>{r(!y),xa("hk-menu-zwiniete",!y)}} onIdz=${b} onWyloguj=${_} kopia=${v} />
    ${j}
  </div>
  ${n&&d`<div class="bladzapisu">Nie udało się zapisać danych na tablecie: ${n}</div>`}
  ${k&&d`<${ne} etykieta="Niezapisane zmiany" onZamknij=${()=>w(null)}>
    <h2>Masz niezapisane zmiany</h2>
    <p>Jeśli wyjdziesz teraz, zmiany na tym ekranie przepadną.</p>
    <div class="przyciski">
      <button type="button" class="btn nieb" onClick=${()=>w(null)}>Zostań i zapisz</button>
      <button type="button" class="btn" style="font-weight:400" onClick=${()=>{let h=k;w(null),te.czy=!1,h()}}>Wyjdź bez zapisywania</button>
    </div>
  <//>`}
  <${Pt} />`}async function Da(){let t=document.getElementById("app");try{await jn(),tn(d`<${Pa} />`,t)}catch(e){t.innerHTML='<div style="padding:40px;font-family:Poppins,sans-serif"><h2>Nie uda\u0142o si\u0119 uruchomi\u0107 aplikacji</h2><p>'+String(e&&e.message||e)+"</p><p>Sprawd\u017A, czy przegl\u0105darka pozwala zapisywa\u0107 dane (tryb incognito ich nie zapisuje).</p></div>"}"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("sw.js").catch(()=>{})}Da();})();
