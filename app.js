(()=>{var R,Dn,Za,Ne,Gt,Dt,Pn,vt,Mn,Yt,Jt,Ta,lt=Symbol.for("pv"),Pt={},Mt=[],Aa=/^m(i|n|o|s|text|space)$/,qt=Array.isArray,Vt=Mt.slice,He=Object.assign;function Be(t){t&&t.parentNode&&t.remove()}function In(t,e,n){var a,i,o,s={},l=arguments.length;for(o in e)o=="key"?a=e[o]:o=="ref"&&typeof t!="function"?i=e[o]:s[o]=e[o];return l>2&&(s.children=l>3?Vt.call(arguments,2):n),rt(t,s,a,i,null)}function rt(t,e,n,a,i){var o={type:t,props:e,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:lt,__v:i||++Dn,__i:-1,__u:0};return!i&&R.vnode&&R.vnode(o),o}function It(t){return t.children}function jt(t,e){this.props=t,this.context=e,this.__g=0}function Se(t,e){if(e==null)return t.__&&Se(t.__,t.__i+1);for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;return typeof t.type!="function"||t.props.__P?null:Se(t)}function Ra(t){var e,n=t.__v,a=n.__e,i=[],o=[],s=t.__P;s&&((e=He({constructor:lt},n)).__v=n.__v+1,R.vnode&&R.vnode(e),Xt(s,e,n,t.__n,s.namespaceURI,32&n.__u?[a]:null,i,a||Se(n),32&n.__u,o),e.__v=n.__v,e.__.__k[e.__i]=e,Wn(i,e,o),n.__=n.__e=null,e.__e!=a&&Cn(e))}function Cn(t){if((t=t.__)&&t.__c&&!t.props.__P)return t.__e=null,t.__k.some(function(e){return e&&(t.__e=e.__e)}),Cn(t)}function jn(t){(8&t.__g||(t.__g|=8,Ne.push(t),Dt++))&&Gt==R.debounceRendering||((Gt=R.debounceRendering)||queueMicrotask)(Nn)}function Nn(){try{for(var t,e=1;Ne.length;)Ne.length>e&&Ne.sort(Pn),t=Ne.shift(),e=Ne.length,8&t.__g&&Ra(t)}finally{(Dt=Ne.length)&&(Gt||queueMicrotask)(Nn)}}function Sn(t,e,n,a,i,o,s,l,u,w,r){var k,y,p,d,_,b,v=a.__k||Mt,x=e.length;for(u=Fa(n,e,v,u,x),k=0;k<x;k++)(p=n.__k[k])!=null&&(y=~p.__i&&v[p.__i]||Pt,p.__i=k,b=Xt(t,p,y,i,o,s,l,u,w,r),d=p.__e,(y.ref!=p.ref||8&y.__u)&&(y.ref&&Qt(y.ref,null,p,y),p.ref&&r.push(p.ref,p.__c||d,p)),_=_||d,4&p.__u?(u=En(p,u,t,!y.__v),y.__e&&(y.__e=null)):typeof p.type=="function"&&b!==void 0?u=b:d&&(u=d.nextSibling),p.__u&=-21);return n.__e=_,u}function Fa(t,e,n,a,i){var o,s,l,u,w,r,k,y,p,d=n.length,_=d,b=0,v=0,x=t.__k=Array(i);for(o=0;o<i;o++)(s=e[o])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=x[o]=rt(null,s):qt(s)?s=x[o]=rt(It,{children:s}):s.constructor===lt&&s.__b?s=x[o]=rt(s.type,s.props,s.key,s.ref,s.__v):x[o]=s,u=o+b,s.__=t,s.__b=t.__b+1,l=null,~(w=s.__i=Ba(s,n,u,_))&&(_--,(l=n[w])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,w==u-1?b--:w==u+1?b++:w!=u&&(w>u?b--:b++,v=1)):(~w||(i>d?b--:i<d&&b++),typeof s.type!="function"&&(s.__u|=4))):x[o]=null;if(v){for(r=[],k=[],o=0;o<i;o++)if((s=x[o])&&16&s.__u){for(b=0,y=r.length;b<y;)r[p=b+y>>1]<s.__i?b=p+1:y=p;r[b]=s.__i,k[o]=b+1}for(b=r.length;o--;)k[o]&&(k[o]==b?b--:x[o].__u|=4)}if(_)for(o=0;o<d;o++)!(l=n[o])||2&l.__u||(l.__e==a&&(a=Se(l)),en(l,l));return a}function En(t,e,n,a){var i,o,s,l;if(typeof t.type=="function"){if(t.props.__P)return e;if(i=t.__k)for(o=0;o<i.length;o++)i[o]&&(i[o].__=t,e=En(i[o],e,n,!1));return e}for(e&&!e.parentNode&&(e=Se(t))&&!e.parentNode&&(e=null),s=t.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(s!=l&&(!a&&n.moveBefore&&s.parentNode?n.moveBefore(s,e):n.insertBefore(s,e||null)),e=s;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Ba(t,e,n,a){var i,o=t.key,s=t.type,l=e[n],u=l&&!(2&l.__u);if(l===null&&o==null||u&&o==l.key&&s==l.type)return n;if(a>(u?1:0)){for(i=n-1;i>=0;i--)if((l=e[i])&&!(2&l.__u)&&o==l.key&&s==l.type)return i;for(i=n+1;i<e.length;i++)if((l=e[i])&&!(2&l.__u)&&o==l.key&&s==l.type)return i}return-1}function xn(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function $t(t,e,n,a,i){var o,s;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)n&&e in n||xn(t.style,e);if(n)for(e in n)a&&n[e]==a[e]||xn(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),typeof a!="function"&&(a=null),(t.__e||(t.__e={}))[e]=n,n&&a||(s=Jt[e]||(Jt[e]=Ha(e)),(t.__a||(t.__a={}))[e]=Yt,o=e!=(e=e.replace(Mn,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,s,o):t.removeEventListener(e,s,o));else{if(i=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function Ha(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[vt]==null)e[vt]=Yt++;else if(e[vt]<this.__a[t])return;return n(R.event?R.event(e):e)}}}function Xt(t,e,n,a,i,o,s,l,u,w){var r,k,y,p,d,_,b,v,x,I,m,$,C,E,O,N,W,A,Z=e.type;if(e.constructor!==lt)return null;128&n.__u&&(u=32&n.__u,r=n.__c.__z)&&(e.__u|=u,k=o=[],r.nodeType==8?l=xt(r,o):o.push(r),l=o[0]||l),(r=R.__b)&&r(e);e:if(typeof Z=="function"){y=s.length;try{if(v=e.props,x=(r=Z.prototype)&&r.render,I=(r=Z.contextType)&&a[r.__c],m=r?I?I.props.value:r.__:a,(p=n.__c)?(e.__c=p,2&p.__g&&(p.__g|=1)):(x?e.__c=p=new Z(v,m):(e.__c=p=new jt(v,m),p.constructor=Z,p.render=Ga),I&&I.sub(p),p.state||(p.state={}),p.__n=a,p.__g|=8,p.__h=[],p.__k=[]),x&&(p.__s||(p.__s=p.state),Z.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=He({},p.__s)),He(p.__s,Z.getDerivedStateFromProps(v,p.__s)))),d=p.props,_=p.state,p.__v=e,n.__c){if(v!==d&&x&&!Z.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(v,m),e.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&p.shouldComponentUpdate(v,p.__s,m)===!1){e.__v!=n.__v&&(p.props=v,p.state=p.__s,p.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(K){K&&(K.__=e)}),Mt.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&s.push(p),l=Se(n);break e}p.componentWillUpdate&&p.componentWillUpdate(v,p.__s,m),x&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(d,_,b)})}else x&&!Z.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),x&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=m,p.props=v,p.__P=t,p.__g&=-5,$=R.__r,C=x?25:0;do p.__g&=-9,$&&$(e),r=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&++C<25);x&&(Mt.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(a=He({},a,p.getChildContext())),x&&n.__c&&p.getSnapshotBeforeUpdate&&(b=p.getSnapshotBeforeUpdate(d,_)),E=r&&r.type===It&&r.key==null?r.props.children:r,v.__P&&(r=l,i=(t=v.__P).namespaceURI,u=o=null,n.props&&n.props.__P!=t&&(n.__k.some(function(K){K&&en(K,K)}),n.__k=null),l=n.__k?Se(n,0):null),l=Sn(t,qt(E)?E:[E],e,n,a,i,o,s,l,u,w),v.__P&&(e.__e=null,l=r),e.__u&=-161,k&&k.some(Be),p.__h.length&&s.push(p),1&p.__g&&(p.__g&=-4)}catch(K){if(s.length=y,e.__v=null,u||o)if(K&&K.then){if(e.__u|=128|u,o){for(~(W=o.indexOf(l||void 0))||(W=o.length);(A=o[W-1])&&A.nodeType==8;)W--;for(;W<o.length;W++)if(A=o[W])if(o[W]=null,O){if(A==N)break}else{if(A.nodeType!=8)break;A.data.startsWith("$s")&&(N=xt(O=A))}}if(!O){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;O=l}(r=xt(O=e.__c.__z||(e.__c.__z=O)))?(e.__e=O,l=r):e.__e=l,l=l&&l.nextSibling}else o&&o.some(Be);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),K&&K.then||On(e),R.__e(K,e,n)}}else l=e.__e=La(n.__e,e,n,a,i,o,s,u,w,t);return(r=R.diffed)&&r(e),l}function xt(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function On(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(On))}function Wn(t,e,n){for(var a=0;a<n.length;)Qt(n[a++],n[a++],n[a++]);R.__c&&R.__c(e,t),t.some(function(i){try{t=i.__h,i.__h=[],t.some(function(o){o.call(i)})}catch(o){R.__e(o,i.__v)}})}function La(t,e,n,a,i,o,s,l,u,w){var r,k,y,p,d,_,b,v,x=n.props||Pt,I=e.props,m=e.type;if(m=="svg"?i="http://www.w3.org/2000/svg":m=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o){for(r=0;r<o.length;r++)if((d=o[r])&&(m?d.localName==m:d.nodeType==3)){t=d,o[r]=null;break}}if(!t){if(v=w.ownerDocument||document,!m)return v.createTextNode(I);t=v.createElementNS(i,m,I.is?I:w),l&&(R.__m&&R.__m(e,o),l=!1),o=null}if(m){if(w=m=="template"&&t.content||t,o=m=="textarea"&&I.defaultValue!=null?null:o&&Vt.call(w.childNodes),!l&&o)for(x={},r=0;r<t.attributes.length;r++)x[(d=t.attributes[r]).name]=d.value;for(r in x)d=x[r],r=="dangerouslySetInnerHTML"?y=d:r=="children"||r in I||r=="value"&&"defaultValue"in I||r=="checked"&&"defaultChecked"in I||$t(t,r,null,d,i);for(r in I)d=I[r],r=="children"?p=d:r=="dangerouslySetInnerHTML"?k=d:r=="value"?_=d:r=="checked"?b=d:l&&typeof d!="function"||x[r]===d||$t(t,r,d,x[r],i);k?(l||y&&(k.__html==y.__html||k.__html==t.innerHTML)||(t.innerHTML=k.__html),e.__k=[]):(y&&(t.textContent=""),(m=="foreignObject"||i=="http://www.w3.org/1998/Math/MathML"&&Aa.test(m))&&(i="http://www.w3.org/1999/xhtml"),Sn(w,qt(p)?p:[p],e,n,a,i,o,s,o?o[0]:n.__k&&Se(n,0),l,u),o&&o.some(Be)),l&&m!="textarea"||(r="value",m=="progress"&&_==null?t.removeAttribute(r):_==null||_===t[r]&&(m!="progress"||_)||$t(t,r,_,x[r],i),r="checked",b!=null&&b!=t[r]&&$t(t,r,b,x[r],i))}else x===I||l&&t.data==I||(t.data=I);return t}function Qt(t,e,n,a){try{typeof t=="function"?e?e.__x=t(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(i){R.__e(i,n)}}function en(t,e,n){var a,i,o,s;if(R.unmount&&R.unmount(t),!(a=t.ref)||a.current&&a.current!=t.__e||Qt(a,null,e,t),a=t.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(l){R.__e(l,e)}a.__P=a.__n=null}if(a=t.__k)for(s=0;s<a.length;s++)a[s]&&en(a[s],e,typeof t.type!="function"||n&&!t.props.__P);!n&&(a=t.__c)&&(a=a.__z)&&(i=xt(a,o=[]))&&(a==t.__e&&o.some(Be),Be(i),Be(a)),n||Be(t.__e),t.__e=t.__c=t.__=null}function Ga(t,e,n){return this.constructor(t,n)}function Kn(t,e){var n,a,i,o;R.__&&R.__(t,e),e.nodeType==9&&(e=e.documentElement),a=(n=t&&32&t.__u)?null:e.__k,e.__k=rt(It,{children:[t]}),i=[],o=[],Xt(e,e.__k,a||Pt,Pt,e.namespaceURI,a?null:e.firstChild?Vt.call(e.childNodes):null,i,a?a.__e:e.firstChild,n,o),Wn(i,e.__k,o),e.__k.props.children=null}R={__e:function(t,e,n,a){for(var i,o,s;e=e.__;)if((i=e.__c)&&!(1&i.__g)){i.__g|=4;try{if((s=(o=i.constructor)&&o.getDerivedStateFromError)&&i.setState(o.getDerivedStateFromError(t)),i.componentDidCatch&&(i.componentDidCatch(t,a||{}),s=1),s&&8&i.__g)return void(i.__g|=2)}catch(l){t=l}}throw Dt=0,t}},Dn=0,Za=function(t){return t!=null&&t.constructor===lt},jt.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=He({},this.state)),typeof t=="function"&&(t=t(He({},n),this.props)),t&&(He(n,t),this.__v&&(e&&this.__k.push(e),jn(this)))},jt.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),jn(this))},jt.prototype.render=It,Ne=[],Dt=0,Pn=function(t,e){return t.__v.__b-e.__v.__b},vt=Symbol(),Mn=/(PointerCapture)$|Capture$/i,Yt=0,Jt={},Ta=0;var pt,Y,tn,Un,nn=Object.is,Ct=0,Gn=[],an=[],G=R,Zn=G.__b,Tn=G.__r,An=G.diffed,Rn=G.__c,Fn=G.unmount,Bn=G.__;function sn(t,e){G.__h&&G.__h(Y,t,Ct||e),Ct=0;var n=Y.__H||(Y.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function P(t){return Ct=1,Ja(qn,t)}function Ja(t,e,n){var a=sn(pt++,2);if(a.t=t,!a.__c&&(a.__=[n?n(e):qn(void 0,e),function(o){var s=(a.__N||a.__)[0],l=a.t(s,o);nn(s,l)||(a.__N=[l,a.__[1]],a.__c.setState({}))}],a.__c=Y,!Y.__f)){Y.__f=!0;var i=Y.shouldComponentUpdate;Y.shouldComponentUpdate=function(o,s,l){var u=this.__H;if(!u)return!0;var w=!1,r=this.props!=o;if(u.__.some(function(y){y.__N&&(w=!0,nn(y.__[0],y.__N[0])||(r=!0))}),i){var k=i.call(this,o,s,l);return w?k||r:k}return!w||r}}return a.__}function je(t,e){var n=sn(pt++,3);!G.__s&&Yn(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,Y.__H.__h.push(n))}function Jn(t){return Ct=5,dt(function(){return{current:t}},[])}function dt(t,e){var n=sn(pt++,7);return Yn(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function Ya(){var t;do{for(;t=an.shift();)try{ct(t)}catch(n){G.__e(n,{__:(t=t.__P)&&t.__v})}for(;t=Gn.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(ct),e.__h.some(on),e.__h=[]}catch(n){e.__h=[],G.__e(n,t.__v)}}}while(an.length)}G.__b=function(t){Y=null,Zn&&Zn(t)},G.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Bn&&Bn(t,e)},G.__r=function(t){Tn&&Tn(t),pt=0;var e=(Y=t.__c).__H;e&&(tn==Y?Y.__h=[]:(e.__h.some(ct),e.__h.some(on),pt=0),e.__h=[],e.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),tn=Y},G.diffed=function(t){An&&An(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Ln(Gn.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),tn=Y=null},G.__c=function(t,e){e.some(function(n){try{n.__h.some(ct),n.__h=n.__h.filter(function(a){return!a.__||on(a)})}catch(a){n.__h=[function(){throw a}]}}),Rn&&Rn(t,e)},G.unmount=function(t){Fn&&Fn(t);var e,n,a=t.__c;a&&a.__H&&(a.__H.__.some(function(i){try{if(i.__P&&i.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}i.__P=n,Ln(an.push(i))}else ct(i)}catch(o){e=o}}),a.__H=void 0,e&&G.__e(e,a.__v))};var Hn=typeof requestAnimationFrame=="function";function qa(t){var e,n=function(){clearTimeout(a),Hn&&cancelAnimationFrame(e),setTimeout(t)},a=setTimeout(n,35);Hn&&(e=requestAnimationFrame(n))}function Ln(t){t!=1&&Un==G.requestAnimationFrame||((Un=G.requestAnimationFrame)||qa)(Ya)}function ct(t){var e=Y,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),Y=e}function on(t){var e=Y;t.__c=t.__(),Y=e}function Yn(t,e){return!t||t.length!=e.length||e.some(function(n,a){return!nn(n,t[a])})}function qn(t,e){return typeof e=="function"?e(t):e}var Xn=function(t,e,n,a){var i;e[0]=0;for(var o=1;o<e.length;o++){var s=e[o++],l=e[o]?(e[0]|=s?1:2,n[e[o++]]):e[++o];s===3?a[0]=l:s===4?a[1]=Object.assign(a[1]||{},l):s===5?(a[1]=a[1]||{})[e[++o]]=l:s===6?a[1][e[++o]]+=l+"":s?(i=t.apply(l,Xn(t,l,n,["",null])),a.push(i),l[0]?e[0]|=2:(e[o-2]=0,e[o]=i)):a.push(l)}return a},Vn=new Map;function Qn(t){var e=Vn.get(this);return e||(e=new Map,Vn.set(this,e)),(e=Xn(this,e.get(t)||(e.set(t,e=(function(n){for(var a,i,o=1,s="",l="",u=[0],w=function(y){o===1&&(y||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,y,s):o===3&&(y||s)?(u.push(3,y,s),o=2):o===2&&s==="..."&&y?u.push(4,y,0):o===2&&s&&!y?u.push(5,0,!0,s):o>=5&&((s||!y&&o===5)&&(u.push(o,0,s,i),o=6),y&&(u.push(o,y,0,i),o=6)),s=""},r=0;r<n.length;r++){r&&(o===1&&w(),w(r));for(var k=0;k<n[r].length;k++)a=n[r][k],o===1?a==="<"?(w(),u=[u],o=3):s+=a:o===4?s==="--"&&a===">"?(o=1,s=""):s=a+s[0]:l?a===l?l="":s+=a:a==='"'||a==="'"?l=a:a===">"?(w(),o=1):o&&(a==="="?(o=5,i=s,s=""):a==="/"&&(o<5||n[r][k+1]===">")?(w(),o===3&&(u=u[0]),o=u,(u=u[0]).push(2,0,o),o=0):a===" "||a==="	"||a===`
`||a==="\r"?(w(),o=2):s+=a),o===3&&s==="!--"&&(o=4,u=u[0])}return w(),u})(t)),e),arguments,[])).length>1?e:e[0]}var c=Qn.bind(In),fe={czy:!1},ie=(t,e=20)=>c`<svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" dangerouslySetInnerHTML=${{__html:t}}></svg>`,U={slonce:t=>ie('<circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path>',t),panel:t=>ie('<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',t),obecnosc:t=>ie('<rect x="3" y="4" width="18" height="17" rx="2.5"></rect><path d="M8 12.5l3 3 5-6"></path>',t),dzieci:t=>ie('<circle cx="9" cy="8" r="3.2"></circle><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"></path><circle cx="17" cy="9.5" r="2.4"></circle><path d="M15.8 14.6c2.3.1 4 1.6 4.6 4.4"></path>',t),rachunki:t=>ie('<path d="M6 3h9l4 4v14H6z"></path><path d="M9 8h4M9 12h7M9 16h7"></path>',t),notatki:t=>ie('<path d="M9 6h11M9 12h11M9 18h11"></path><circle cx="4.5" cy="6" r="1.2"></circle><circle cx="4.5" cy="12" r="1.2"></circle><circle cx="4.5" cy="18" r="1.2"></circle>',t),raporty:t=>ie('<path d="M3 21h18"></path><path d="M6 17v-6M11 17V5M16 17v-9M20 17v-3"></path>',t),dane:t=>ie('<path d="M3 11l9-7 9 7v10H3z"></path><path d="M9.5 21v-6h5v6"></path>',t),chmura:t=>ie('<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8a4 4 0 0 1 0 8"></path><path d="M12 12v7M9 15l3-3 3 3"></path>',t),wyloguj:t=>ie('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"></path><path d="M10 16l-4-4 4-4M6 12h10"></path>',t),wstecz:t=>ie('<path d="M15 6l-6 6 6 6"></path>',t),plus:t=>ie('<path d="M12 5v14M5 12h14"></path>',t),pelny:t=>ie('<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>',t),zwykly:t=>ie('<path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4"></path>',t),klodka:t=>ie('<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>',t)};function se({children:t,szer:e,etykieta:n,onZamknij:a}){return c`<div class="zaslona" onClick=${i=>{i.target===i.currentTarget&&a&&a()}}>
    <div class=${"okno"+(e?" szer":"")} role="dialog" aria-modal="true" aria-label=${n||""}>${t}</div>
  </div>`}var ea=()=>{},B=t=>ea(t);function rn(){let[t,e]=P(null);return je(()=>{let n;ea=a=>{e(a),clearTimeout(n),n=setTimeout(()=>e(null),3200)}},[]),t?c`<div class="toast" role="status">${t}</div>`:null}function me({maly:t,tytul:e,children:n,prawa:a}){return c`<div class="pasek">
    <div class="lewa">
      <div class="tyt"><small>${t}</small><h1>${e}</h1></div>
      ${n}
    </div>
    ${a}
  </div><span class="rog" aria-hidden="true"></span>`}function et({opcje:t,wartosc:e,onWybierz:n}){return c`<div class="seg">${t.map(([a,i])=>c`<button type="button" class=${e===a?"akt":""} aria-pressed=${e===a} onClick=${()=>n(a)}>${i}</button>`)}</div>`}function ut(t){return new Promise(e=>{let n=document.createElement("input");n.type="file",n.accept=t||"",n.onchange=()=>e(n.files&&n.files[0]?n.files[0]:null),n.click()})}var ln=t=>new Promise((e,n)=>{let a=new FileReader;a.onload=()=>e(String(a.result)),a.onerror=()=>n(a.error),a.readAsText(t)}),Va=()=>{try{return matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches}catch{return!1}};function Nt(){let[t,e]=P(!!document.fullscreenElement);je(()=>{let i=()=>e(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",i),()=>document.removeEventListener("fullscreenchange",i)},[]);let n=!!(document.documentElement.requestFullscreen&&document.fullscreenEnabled!==!1)&&!Va();return{jest:t,dostepny:n,przelacz:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{B("Pe\u0142ny ekran nie jest tu dost\u0119pny \u2013 zadzia\u0142a po zainstalowaniu aplikacji")}}}}var xe=["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017Adziernik","listopad","grudzie\u0144"],Oe=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015Bnia","pa\u017Adziernika","listopada","grudnia"],cn=["styczniu","lutym","marcu","kwietniu","maju","czerwcu","lipcu","sierpniu","wrze\u015Bniu","pa\u017Adzierniku","listopadzie","grudniu"],na=["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017A","lis","gru"],We=["niedziela","poniedzia\u0142ek","wtorek","\u015Broda","czwartek","pi\u0105tek","sobota"],Ee=t=>String(t).padStart(2,"0"),ne=()=>ge(new Date),ge=t=>`${t.getFullYear()}-${Ee(t.getMonth()+1)}-${Ee(t.getDate())}`,H=t=>{let[e,n,a]=t.split("-").map(Number);return new Date(e,n-1,a)};function De(t){if(!t||typeof t!="string")return"";let e=t.trim(),n=e.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);return n?ta(+n[1],+n[2],+n[3]):(n=e.match(/^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})/),n?ta(+n[3],+n[2],+n[1]):"")}function ta(t,e,n){return t<1990||t>2100||e<1||e>12||n<1||n>31||new Date(t,e-1,n).getMonth()!==e-1?"":`${t}-${Ee(e)}-${Ee(n)}`}var L=t=>{if(!t)return"";let[e,n,a]=t.split("-");return`${a}.${n}.${e}`},tt=t=>{let e=new Date(t);return`${Ee(e.getDate())}.${Ee(e.getMonth()+1)}.${e.getFullYear()}, ${Ee(e.getHours())}:${Ee(e.getMinutes())}`};function aa(t){if(!t)return null;let e=new Date(t);e.setHours(0,0,0,0);let n=new Date;return n.setHours(0,0,0,0),Math.round((n-e)/864e5)}function St(t){return t===null?"jeszcze nie by\u0142o kopii":t===0?"dzi\u015B":t===1?"wczoraj":t+" dni temu"}function pn(t,e=new Date){if(!t)return"";let n=H(t),a=e.getFullYear()-n.getFullYear();if((e.getMonth()<n.getMonth()||e.getMonth()===n.getMonth()&&e.getDate()<n.getDate())&&a--,a<0)return"";if(a===1)return"1 rok";let i=a%10,o=a%100;return a+(i>=2&&i<=4&&!(o>=12&&o<=14)?" lata":" lat")}var ia=t=>(Number(t)||0).toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g," ")+" z\u0142",dn=t=>t===""||t===null||t===void 0?"":(Number(t)||0).toFixed(2).replace(".",",");function un(t){if(typeof t=="number")return t;let e=String(t||"").replace(/\s/g,"").replace("z\u0142","").replace(",",".");if(e==="")return 0;let n=Number(e);return Number.isFinite(n)?Math.round(n*100)/100:NaN}var ae=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),ue=t=>JSON.parse(JSON.stringify(t)),Q=t=>((t.imie||"")+" "+(t.nazwisko||"")).trim(),zt=(t,e)=>(t.nazwisko||"\u017C").localeCompare(e.nazwisko||"\u017C","pl")||(t.imie||"").localeCompare(e.imie||"","pl");function Xa(t){let e=(k,y)=>k>>>y|k<<32-y,n=[],a=[],i=0,o={};for(let k=2;i<64;k++)if(!o[k]){for(let y=0;y<313;y+=k)o[y]=k;a[i]=Math.pow(k,.5)*4294967296|0,n[i++]=Math.pow(k,1/3)*4294967296|0}let s=new TextEncoder().encode(t),l=[],u=s.length*8,w=Array.from(s);for(w.push(128);w.length%64!==56;)w.push(0);for(let k=7;k>=0;k--)w.push(k>=4?0:u>>>k*8&255);for(let k=0;k<w.length;k+=4)l.push(w[k]<<24|w[k+1]<<16|w[k+2]<<8|w[k+3]);let r=a.slice(0,8);for(let k=0;k<l.length;k+=16){let y=l.slice(k,k+16),p=r.slice();for(let d=0;d<64;d++){let _=y[d-15],b=y[d-2],v=r[0],x=r[4],I=r[7]+(e(x,6)^e(x,11)^e(x,25))+(x&r[5]^~x&r[6])+n[d]+(y[d]=d<16?y[d]:y[d-16]+(e(_,7)^e(_,18)^_>>>3)+y[d-7]+(e(b,17)^e(b,19)^b>>>10)|0),m=(e(v,2)^e(v,13)^e(v,22))+(v&r[1]^v&r[2]^r[1]&r[2]);r=[I+m|0].concat(r),r[4]=r[4]+I|0,r.length=8}r=r.map((d,_)=>d+p[_]|0)}return r.map(k=>(k>>>0).toString(16).padStart(8,"0")).join("")}var Pe=(t,e)=>Xa(e+":"+t);function yt(){let t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",e=crypto.getRandomValues(new Uint8Array(8)),n=Array.from(e,a=>t[a%t.length]).join("");return n.slice(0,4)+"-"+n.slice(4)}function re(t,e,n,a){let i=t%10,o=t%100;return t===1?e:i>=2&&i<=4&&!(o>=12&&o<=14)?n:a}var Qa="happykids",ei=10,Ut=1;function kt(){return{format:Ut,ustawienia:{dane:{nazwa:"Niepubliczny Punkt Przedszkolny Happy Kids",ulica:"",kod:"",miasto:"Wroc\u0142aw",telefon:"",nip:"",email:"",konto:""},logo:null,cennik:{karnet:0,wyzywienie:0,wpisowe:0,ogrzewanie:0,soki:0,przyroda:0,inne:0},cennikDodatkowe:[],ogrzewanie:[1,2,3,4,10,11,12],terminDni:5,zgloszenie:{godz:"8:30",dzien:"pop"},email:{temat:"Rachunek za {miesi\u0105c} \u2013 {dziecko}",tresc:`Dzie\u0144 dobry,
w za\u0142\u0105czniku przesy\u0142amy rachunek za {miesi\u0105c} za pobyt {dziecko} w przedszkolu.
Pozdrawiamy, Happy Kids`}},grupy:[{id:"g1",nazwa:"Grupa 1"}],dzieci:[],obecnosci:{},zatwierdzone:{},rachunki:[],wydarzenia:[],zadania:[],archiwum:{},import:null}}function oa(){return{dostep:{pin:null,sol:"",kod:null},kopia:{ostatnia:null,coDni:7,sposob:null},ostatniaDzienna:null}}var kn=null,oe=null,Ke=null,zn=0,Et=null,yn=new Set,Ot=null;function ti(){return new Promise((t,e)=>{let n=indexedDB.open(Qa,1);n.onupgradeneeded=()=>{let a=n.result;a.objectStoreNames.contains("dane")||a.createObjectStore("dane"),a.objectStoreNames.contains("kopie")||a.createObjectStore("kopie",{keyPath:"id",autoIncrement:!0})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}function Le(t,e,n){return new Promise((a,i)=>{let o=kn.transaction(t,e),s=o.objectStore(t),l;Promise.resolve(n(s)).then(u=>{l=u}),o.oncomplete=()=>a(l),o.onerror=()=>i(o.error),o.onabort=()=>i(o.error)})}var Wt=t=>new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)});function Ge(){zn++,yn.forEach(t=>t(zn))}async function sa(){kn=await ti();let[t,e]=await Le("dane","readonly",a=>Promise.all([Wt(a.get("stan")),Wt(a.get("meta"))]));oe=t||kt(),Ke=Object.assign(oa(),e||{}),oe=ra(oe),t||await nt(),e||await Kt();try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch{}let n=ne();Ke.ostatniaDzienna!==n&&oe.dzieci.length&&(await at("Codzienna"),Ke.ostatniaDzienna=n,await Kt()),window.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&nt()}),window.addEventListener("pagehide",()=>nt())}function ra(t){let e=kt(),n=Object.assign({},e,t);return n.ustawienia=Object.assign({},e.ustawienia,t.ustawienia||{}),n.ustawienia.dane=Object.assign({},e.ustawienia.dane,(t.ustawienia||{}).dane||{}),n.ustawienia.cennik=Object.assign({},e.ustawienia.cennik,(t.ustawienia||{}).cennik||{}),n.ustawienia.zgloszenie=Object.assign({},e.ustawienia.zgloszenie,(t.ustawienia||{}).zgloszenie||{}),n.ustawienia.email=Object.assign({},e.ustawienia.email,(t.ustawienia||{}).email||{}),(!Array.isArray(n.grupy)||!n.grupy.length)&&(n.grupy=e.grupy),["dzieci","rachunki","wydarzenia","zadania"].forEach(a=>{Array.isArray(n[a])||(n[a]=[])}),["obecnosci","zatwierdzone","archiwum"].forEach(a=>{(!n[a]||typeof n[a]!="object")&&(n[a]={})}),n.format=Ut,n}async function nt(){if(clearTimeout(Ot),Ot=null,!(!kn||!oe))try{await Le("dane","readwrite",t=>{t.put(oe,"stan")}),Et&&(Et=null,Ge())}catch(t){Et=String(t&&t.message||t),Ge()}}async function Kt(){await Le("dane","readwrite",t=>{t.put(Ke,"meta")})}async function ze(t,e){e&&await at(e);let n=ue(oe);t(n),oe=n,Ge(),clearTimeout(Ot),Ot=setTimeout(nt,250)}async function Ue(t){let e=ue(Ke);t(e),Ke=e,Ge(),await Kt()}async function wt(t,e){e&&await at(e),oe=ra(t),Ge(),await nt()}async function la(t){await at(t==="wszystko"?"Przed resetem do ustawie\u0144 pocz\u0105tkowych":"Przed usuni\u0119ciem danych przedszkola");let e=kt();t==="wszystko"?(oe=e,Ke=oa(),await Kt()):(e.ustawienia=oe.ustawienia,e.grupy=oe.grupy,oe=e),Ge(),await nt()}async function at(t){let e={at:Date.now(),opis:t,dane:JSON.stringify(oe)};await Le("kopie","readwrite",async o=>{o.add(e)});let n=await wn(),a=n.slice(ei);a.length&&await Le("kopie","readwrite",o=>{a.forEach(s=>o.delete(s.id))}),Ge();let i=n[0];return i?i.id:null}async function wn(){return(await Le("kopie","readonly",e=>Wt(e.getAll()))||[]).map(({id:e,at:n,opis:a,dane:i})=>({id:e,at:n,opis:a,rozmiar:i.length})).sort((e,n)=>n.at-e.at)}async function Zt(t){let e=await Le("kopie","readonly",n=>Wt(n.get(t)));if(!e)throw new Error("Nie znaleziono kopii");await wt(JSON.parse(e.dane),"Przed przywr\xF3ceniem kopii z "+new Date(e.at).toLocaleString("pl-PL"))}function ca(){let[,t]=P(zn);return je(()=>{let e=n=>t(n);return yn.add(e),()=>yn.delete(e)},[]),{stan:oe,meta:Ke,blad:Et}}function ni({logo:t}){return c`<div class="marka"><span class="ik">${t?c`<img src=${t} alt="" />`:U.slonce(32)}</span><b>Happy Kids</b></div>`}function ai({pin:t,setPin:e,onPelny:n}){let a=i=>{if(i==="\u232B"){e(t.slice(0,-1));return}let o=(t+i).slice(0,4);e(o),o.length===4&&setTimeout(()=>n(o),120)};return c`<div class="klawiatura">
    ${["1","2","3","4","5","6","7","8","9","","0","\u232B"].map(i=>c`<button type="button" class=${i===""?"puste":i==="\u232B"?"przezr":""} aria-label=${i==="\u232B"?"Usu\u0144 cyfr\u0119":i} onClick=${()=>i&&a(i)}>${i}</button>`)}
  </div>`}function ii({pin:t,kolor:e}){return c`<div class="kropki">${[0,1,2,3].map(n=>c`<span style=${{background:e==="ok"?"#92e0a8":n<t.length?"#fff":"transparent",boxShadow:"inset 0 0 0 2px "+(e==="ok"?"#92e0a8":e==="blad"?"#e05252":"#aab2bb")}}></span>`)}</div>`}function pa({meta:t,logo:e,onZaloguj:n}){let[a,i]=P("wybor"),[o,s]=P(""),[l,u]=P(""),[w,r]=P(""),[k,y]=P(""),[p,d]=P(""),_=new Date,b=t.dostep,v=Nt(),x=!!b.pin,I=N=>{s(""),r(""),i(N)},m=N=>{Pe(N,b.sol)===b.pin?n("dyrektor"):(s(""),r("Nieprawid\u0142owy PIN \u2013 spr\xF3buj jeszcze raz"))},$=N=>{u(N),s(""),r(""),i("nowy2")},C=async N=>{if(N!==l){s(""),r("PIN-y si\u0119 r\xF3\u017Cni\u0105 \u2013 wpisz jeszcze raz"),i("nowy1");return}let W=ae(),A=yt();await Ue(Z=>{Z.dostep={pin:Pe(N,W),sol:W,kod:Pe(A.replace("-",""),W)}}),y(A),i("kod")},E=()=>{let N=p.toUpperCase().replace(/[^A-Z0-9]/g,"");Pe(N,b.sol)===b.kod?(r(""),d(""),I("nowy1")):r("Nieprawid\u0142owy kod odzyskiwania")},O={pin:"Dyrektor \u2013 wpisz PIN",nowy1:x?"Ustaw nowy PIN (4 cyfry)":"Pierwsze uruchomienie \u2013 ustaw PIN dyrektora",nowy2:"Wpisz PIN jeszcze raz"}[a];return c`<div class="start">
    <div class="gora">
      <${ni} logo=${e} />
      <div class="data"><span>${We[_.getDay()]}</span><strong>${_.getDate()}</strong><span>${Oe[_.getMonth()]}</span></div>
    </div>

    ${v.dostepny&&c`<button type="button" class="pe-start" onClick=${v.przelacz} aria-label=${v.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"}>${v.jest?U.zwykly(20):U.pelny(20)}<span>${v.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"}</span></button>`}
    ${a==="wybor"&&c`<div class="kafle">
      <button type="button" class="kafel" onClick=${()=>n("nauczyciel")}>
        <span class="ik" style="background:#92e0a8;color:#1f4d33">${U.obecnosc(34)}</span><b>Nauczyciel</b>
      </button>
      <button type="button" class="kafel" onClick=${()=>I(x?"pin":"nowy1")}>
        <span class="ik" style="background:#a9d5f9;color:#1d5f96">${U.klodka(32)}</span><b>Dyrektor</b>
      </button>
    </div>`}

    ${(a==="pin"||a==="nowy1"||a==="nowy2")&&c`<div class="pin">
      <span class="tyt">${O}</span>
      <${ii} pin=${o} kolor=${w?"blad":""} />
      <span style=${{minHeight:"20px",fontSize:"13px",color:"#f59e9e"}}>${w}</span>
      <${ai} pin=${o} setPin=${N=>{s(N),N.length<4&&w&&a==="pin"&&r("")}} onPelny=${a==="pin"?m:a==="nowy1"?$:C} />
      <div class="linki">
        <button type="button" onClick=${()=>I("wybor")}>← Wróć</button>
        ${a==="pin"&&c`<button type="button" class="nieb" onClick=${()=>{r(""),i("odzysk")}}>Nie pamiętasz PIN-u? Kod odzyskiwania</button>`}
      </div>
    </div>`}

    ${a==="kod"&&c`<div class="pin" style="max-width:560px;text-align:center">
      <span class="tyt">PIN ustawiony. Zapisz kod odzyskiwania</span>
      <span class="kod">${k}</span>
      <span style="font-size:14px;color:#c3c9d0;line-height:1.5">Ten kod pozwoli ustawić nowy PIN, gdy zapomnisz obecnego. Zapisz go na kartce i trzymaj poza tabletem. Nie pokażę go ponownie.</span>
      <button type="button" class="btn ziel" onClick=${()=>n("dyrektor")}>Zapisałem kod – dalej</button>
    </div>`}

    ${a==="odzysk"&&c`<div class="pin">
      <span class="tyt">Wpisz kod odzyskiwania</span>
      <input class="kodin" value=${p} onInput=${N=>d(N.target.value)} placeholder="XXXX-XXXX" maxlength="9" autocomplete="off" />
      <span style=${{minHeight:"20px",fontSize:"13px",color:"#f59e9e"}}>${w}</span>
      <button type="button" class="btn nieb" onClick=${E}>Dalej</button>
      <div class="linki"><button type="button" onClick=${()=>I("pin")}>← Wróć</button></div>
    </div>`}
  </div>`}var oi=[["panel","Panel","#8fb8f5"],["obecnosc","Obecno\u015B\u0107","#92e0a8"],["dzieci","Dzieci","#f7c27a"],["rachunki","Rachunki","#f59e9e"],["notatki","Notatki","#7fd6d6"],["raporty","Raporty","#f5d76e"],["ustawienia","Dane przedszkola","#b8c2cc"]];function da({rola:t,aktywny:e,zwiniete:n,onZwin:a,onIdz:i,onWyloguj:o,kopia:s,logo:l}){let u=t==="nauczyciel",w=Nt(),r=oi.filter(([k])=>!u||k==="obecnosc");return c`<nav class=${"menu"+(n?" zw":"")} aria-label="Menu główne">
    <div class="logo"><span class="ik">${l?c`<img src=${l} alt="" />`:U.slonce(20)}</span>${!n&&c`<b>Happy Kids</b>`}</div>
    ${r.map(([k,y,p])=>c`<button type="button" class=${"poz"+(e===k?" akt":"")} title=${y} aria-label=${y} aria-current=${e===k?"page":void 0} onClick=${()=>i(k)}>
      <span style=${{color:p,display:"flex"}}>${U[k==="ustawienia"?"dane":k](20)}</span>${!n&&c`<span>${y}</span>`}
    </button>`)}
    ${!u&&c`<button type="button" class="poz dol" title=${s.opis} aria-label=${s.opis} onClick=${()=>i("kopia")} style="font-size:13px">
      <span class="kopia">${U.chmura(22)}<span class="kropka" style=${{background:s.ok?"#3fbf6b":"#e05252"}}></span></span>${!n&&c`<span>${s.krotko}</span>`}
    </button>`}
    ${w.dostepny&&c`<button type="button" class=${"poz"+(u?" dol":"")} title=${w.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"} aria-label=${w.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"} onClick=${w.przelacz} style="font-size:13px">
      ${w.jest?U.zwykly(20):U.pelny(20)}${!n&&c`<span>${w.jest?"Zwyk\u0142y ekran":"Pe\u0142ny ekran"}</span>`}
    </button>`}
    <button type="button" class=${"poz"+(u&&!w.dostepny?" dol":"")} title="Wyloguj" aria-label="Wyloguj" onClick=${o} style="font-size:13px">
      ${U.wyloguj(20)}${!n&&c`<span>${u?"Wyloguj (nauczyciel)":"Wyloguj"}</span>`}
    </button>
    <button type="button" class="poz zwin" title=${n?"Rozwi\u0144 menu":"Zwi\u0144 menu"} aria-label=${n?"Rozwi\u0144 menu":"Zwi\u0144 menu"} onClick=${a}>
      <span style=${{display:"flex",transform:n?"rotate(180deg)":"none"}}>${U.wstecz(18)}</span>${!n&&c`<span>Zwiń menu</span>`}
    </button>
  </nav>`}var si=["children","staff","announcements","attendance","preschoolData","invoices","events","notes","messages","expenses","subsidies"],pe=t=>Array.isArray(t)?t:[],T=t=>(t==null?"":String(t)).trim(),Me=t=>{let e=Number(t);return Number.isFinite(e)?Math.round(e*100)/100:0};function ua(t){let e=T(t);if(!e)return{ulica:"",kod:"",miasto:"",kodMiasto:""};let n=e.lastIndexOf(","),a=n>=0?e.slice(0,n).trim():e,i=n>=0?e.slice(n+1).trim():"",o=i.match(/^(\d{2}-\d{3})\s*(.*)$/);return{ulica:a,kod:o?o[1]:"",miasto:o?o[2]:i,kodMiasto:i}}function za(t,e){let n;try{n=JSON.parse(t)}catch{return{ok:!1,blad:"To nie jest poprawny plik JSON. Upewnij si\u0119, \u017Ce to plik \u201Edane_przedszkole_\u2026.json\u201D zapisany w starej wersji."}}if(!n||typeof n!="object"||Array.isArray(n))return{ok:!1,blad:"Plik ma nieoczekiwan\u0105 budow\u0119."};if(n.format&&n.ustawienia)return{ok:!1,blad:"To jest kopia z nowej aplikacji \u2013 u\u017Cyj \u201EPrzywr\xF3\u0107 z kopii\u201D."};let a=si.filter(z=>!(z in n));if(!("children"in n)||!("attendance"in n))return{ok:!1,blad:"To nie wygl\u0105da na plik ze starej wersji (brak listy dzieci lub obecno\u015Bci)."};let i=[],o=[],s=kt(),l=n.preschoolData||{},u=ua(l.address),w=s.ustawienia.dane;T(l.name)&&(w.nazwa=T(l.name)),w.ulica=u.ulica,w.kod=u.kod,u.miasto&&(w.miasto=u.miasto),w.telefon=T(l.phone),w.email=T(l.email),w.nip=T(l.nip),w.konto=T(l.bankAccount),typeof l.logoUrl=="string"&&l.logoUrl.startsWith("data:image")&&(s.ustawienia.logo=l.logoUrl);let r=l.priceList||{},k=s.ustawienia.cennik;if(k.karnet=Me(r.tuitionFee),k.wyzywienie=Me(r.mealFeeDaily),k.wpisowe=Me(r.entryFee),k.ogrzewanie=Me(r.heatingFee),k.soki=Me(r.juiceFee),k.przyroda=Me(r.natureFee),k.inne=Me(r.otherFee),Array.isArray(l.heatingMonths)){let z=l.heatingMonths.map(Number).filter(S=>Number.isInteger(S)&&S>=0&&S<=11).map(S=>S+1);s.ustawienia.ogrzewanie=Array.from(new Set(z)).sort((S,J)=>S-J)}let y=["karnet","wyzywienie"].filter(z=>!k[z]),p=pe(l.groups).filter(z=>z&&z.id);p.length&&(s.grupy=p.map(z=>({id:String(z.id),nazwa:T(z.name)||"Grupa"})));let d={},_=pe(n.children).filter(z=>z&&typeof z=="object"),b=[],v=[],x=[],I=[],m={};_.forEach(z=>{let S="d"+ae();z.id!==void 0&&(d[String(z.id)]=S);let J=T(z.firstName),ee=T(z.lastName),ce=(J+" "+ee).trim()||"(bez imienia)",q=z.status!=="inactive",ke=De(z.birthDate),we=De(z.dateAdded),_e=ua(z.address),Qe=[T(z.emergencyContactName),T(z.emergencyContactPhone)].filter(Boolean).join(", "),ot=z.groupId&&s.grupy.some(_t=>_t.id===String(z.groupId))?String(z.groupId):s.grupy[0].id;s.dzieci.push({id:S,imie:J,nazwisko:ee,ur:ke,grupaId:ot,aktywne:q,przyjety:we,odszedl:"",alergie:T(z.allergies),uwagi:T(z.notes),rodzice:[{imie:T(z.parentName),tel:T(z.parentPhone),email:T(z.parentEmail)}],platnik:0,pdf:0,ulica:_e.ulica,kodMiasto:_e.kodMiasto,odbior:Qe,wpisoweData:De(z.lastEntryFeePaid)||"",wpisowe2:null,pozycjeStale:[],stareId:z.id!==void 0?String(z.id):null}),q&&!we&&b.push(ce),q&&!T(z.parentEmail)&&v.push(ce),ke||x.push(ce),q||I.push(ce);let Ce=ce.toLowerCase();m[Ce]=(m[Ce]||0)+1});let $=s.dzieci.filter(z=>z.aktywne).length,C=Object.keys(m).filter(z=>m[z]>1),E=s.dzieci.reduce((z,S)=>z+(S.rodzice[0].imie?1:0),0),O={},N=0,W=0,A=0,Z=0,K=0,le=0,ye=0,h=0,g=[];pe(n.attendance).forEach(z=>{if(!z||typeof z!="object")return;let S=De(z.date);if(!S){le++;return}let J=z.records&&typeof z.records=="object"?z.records:{},ee=new Date(S+"T12:00:00").getDay(),ce=!1;Object.keys(J).forEach(q=>{let ke=J[q]||{},we=d[q];if(ke.status==="Nieoznaczony"||!ke.status){we&&Z++;return}if(!we){K++;return}let _e={s:ke.status==="Obecny"?"o":"n"},Qe=T(ke.comment);Qe&&(_e.k=Qe,h++),_e.s==="o"?W++:(A++,g.push([S,we])),(O[S]=O[S]||{})[we]=_e,ce=!0}),ce&&(N++,(ee===0||ee===6)&&ye++)}),s.obecnosci=O,s.dzieci.filter(z=>!z.aktywne).forEach(z=>{let S=Object.keys(O).filter(J=>O[J][z.id]).sort();S.length&&(z.odszedl=S[S.length-1])});let M=Object.keys(O).sort(),X={},de=[],Re=[],qe=[],Ie=pe(n.invoices).filter(z=>z&&typeof z=="object").map(z=>{let S=pe(z.items).map(q=>({nazwa:T(q&&q.label),kwota:Me(q&&q.value),opis:T(q&&q.calculation)})),J=Me(z.total),ee=T(z.invoiceNumber);ee&&(X[ee]=(X[ee]||0)+1),S.length?Math.abs(S.reduce((q,ke)=>q+ke.kwota,0)-J)>.01&&Re.push(ee||"(bez numeru)"):de.push(ee||"(bez numeru)");let ce=z.childId!==void 0&&z.childId!==null?d[String(z.childId)]:null;return!ce&&!T(z.customPayerName)&&qe.push(ee||"(bez numeru)"),{id:"r"+ae(),numer:ee,dzieckoId:ce||null,platnik:T(z.customPayerName),adresPlatnika:T(z.customPayerAddress),data:De(z.issueDate),okres:T(z.billingPeriod),pozycje:S,suma:J,status:T(z.status)||"wystawiony",korektaDla:z.correctionForId?String(z.correctionForId):null,stareId:z.id!==void 0?String(z.id):null,archiwum:!0}}),mt={};Ie.forEach(z=>{z.stareId&&(mt[z.stareId]=z.id)}),Ie.forEach(z=>{z.korektaDla&&(z.korektaDla=mt[z.korektaDla]||null)}),s.rachunki=Ie;let Ve=Object.keys(X).filter(z=>X[z]>1),Bt=Ie.filter(z=>z.status==="korekta").length,gt={weekly:"tydzien",monthly:"miesiac",yearly:"rok"},Fe=0;pe(n.events).forEach(z=>{if(!z||typeof z!="object")return;if(z.linkedPersonType==="child"){Fe++;return}let S=De(z.startDate);S&&s.wydarzenia.push({id:"w"+ae(),nazwa:T(z.title)||"Wydarzenie",od:S,do:De(z.endDate)||S,opis:T(z.description),rodzaj:z.linkedPersonType==="staff"?"inne":"wyd",powtarzaj:z.recurring&&gt[z.recurring.frequency]?gt[z.recurring.frequency]:"jednorazowo",wyjatki:pe(z.recurring&&z.recurring.exceptions).map(De).filter(Boolean),przypomnienie:0})});let Xe=z=>pe(z).map(S=>{if(S&&typeof S=="object"){let J=Object.assign({},S);return delete J.password,J}return S});s.archiwum={personel:Xe(n.staff),notatki:pe(n.notes),wydatki:pe(n.expenses),dotacje:pe(n.subsidies),ogloszenia:pe(n.announcements)};let bt=[["personel","personel"],["notatki","notatki"],["wydatki","wydatki"],["dotacje","dotacje"],["ogloszenia","og\u0142oszenia"]].map(([z,S])=>[S,s.archiwum[z].length]).filter(([,z])=>z>0),ht=pe(n.messages).length,be=(z,S=4)=>z.slice(0,S).join(", ")+(z.length>S?` i ${z.length-S} wi\u0119cej`:"");if(a.length&&i.push({typ:"i",t:"W pliku brakuje cz\u0119\u015Bci: "+a.join(", "),d:"Przenios\u0119 to, co jest."}),s.dzieci.length||i.push({typ:"w",t:"Plik nie zawiera \u017Cadnych dzieci",d:"Sprawd\u017A, czy to w\u0142a\u015Bciwy plik."}),b.length&&(i.push({typ:"w",t:`${be(b)} \u2013 brak daty przyj\u0119cia`,d:"Uzupe\u0142nisz w karcie dziecka. Bez niej dziecko nie pojawi si\u0119 w dzienniku i nie przypomn\u0119 o wpisowym po roku."}),o.push({t:`Uzupe\u0142nij dat\u0119 przyj\u0119cia: ${be(b,6)}`,cel:"dzieci"})),v.length&&(i.push({typ:"w",t:`${be(v)} \u2013 rodzic bez adresu e-mail`,d:"Rachunek trafi do wydruku, dop\xF3ki nie dopiszesz e-maila."}),o.push({t:`Dopisz e-mail rodzica: ${be(v,6)}`,cel:"dzieci"})),x.length&&i.push({typ:"i",t:`${be(x)} \u2013 brak daty urodzenia`,d:"Bez niej nie poka\u017C\u0119 urodzin w kalendarzu."}),I.length&&i.push({typ:"i",t:`Nieaktywne dzieci (${I.length}) \u2013 stara wersja nie zapisywa\u0142a daty odej\u015Bcia`,d:"Wpisz\u0119 dat\u0119 ostatniego wpisu w dzienniku. Mo\u017Cesz j\u0105 poprawi\u0107 w karcie dziecka."}),C.length&&i.push({typ:"w",t:`Powt\xF3rzone dziecko: ${C.length} ${re(C.length,"osoba","osoby","os\xF3b")}`,d:"Te same imi\u0119 i nazwisko wi\u0119cej ni\u017C raz \u2013 sprawd\u017A na li\u015Bcie dzieci, czy to nie duplikat."}),K?i.push({typ:"w",t:`${K} ${re(K,"wpis","wpisy","wpis\xF3w")} obecno\u015Bci dla dzieci, kt\xF3rych nie ma na li\u015Bcie`,d:"Pomin\u0119 je \u2013 prawdopodobnie dzieci usuni\u0119te w starej wersji."}):N&&i.push({typ:"ok",t:"Wszystkie obecno\u015Bci pasuj\u0105 do dzieci z listy",d:Z?`Kratki \u201ENieoznaczony\u201D (${Z}) przenios\u0119 jako brak wpisu.`:"Brak kratek nieoznaczonych."}),le&&i.push({typ:"w",t:`${le} ${re(le,"dzie\u0144","dni","dni")} dziennika z b\u0142\u0119dn\u0105 dat\u0105`,d:"Pomin\u0119 je."}),ye&&i.push({typ:"i",t:`${ye} ${re(ye,"dzie\u0144","dni","dni")} z wpisami w sobot\u0119 lub niedziel\u0119`,d:"Przenios\u0119, ale nie b\u0119d\u0105 liczone do wy\u017Cywienia."}),de.length&&i.push({typ:"w",t:`Rachunki bez pozycji: ${be(de)}`,d:"Przenios\u0119 do archiwum z oznaczeniem \u201Edo sprawdzenia\u201D."}),Re.length&&i.push({typ:"w",t:`Rachunki, w kt\xF3rych suma nie zgadza si\u0119 z pozycjami: ${be(Re)}`,d:"Przenios\u0119 bez zmian \u2013 sprawd\u017A je w starej wersji."}),qe.length&&i.push({typ:"i",t:`Rachunki bez przypisanego dziecka: ${qe.length}`,d:"Zostan\u0105 w archiwum, ale nie b\u0119d\u0105 widoczne w karcie dziecka."}),Ve.length?i.push({typ:"w",t:`Powt\xF3rzone numery rachunk\xF3w: ${be(Ve)}`,d:"Przenios\u0119 oba \u2013 w nowej aplikacji numeracja grudnia zacznie si\u0119 od nowa."}):Ie.length&&i.push({typ:"ok",t:"Numery rachunk\xF3w bez powt\xF3rze\u0144",d:"Nowe rachunki b\u0119d\u0105 numerowane n/MM/RRRR od 1 w ka\u017Cdym miesi\u0105cu."}),y.length?(i.push({typ:"w",t:"W cenniku brakuje stawki: "+y.map(z=>z==="karnet"?"karnet":"wy\u017Cywienie").join(", "),d:"Uzupe\u0142nisz w Ustawieniach."}),o.push({t:"Uzupe\u0142nij cennik w Ustawieniach",cel:"ustawienia"})):i.push({typ:"ok",t:"Cennik przeniesiony",d:`Karnet ${k.karnet} z\u0142, wy\u017Cywienie ${k.wyzywienie} z\u0142/dzie\u0144 \u2013 sprawd\u017A w Ustawieniach, czy aktualne.`}),p.length>1){let z=new Set(s.dzieci.map(S=>S.grupaId));z.size>1&&i.push({typ:"i",t:`Dzieci s\u0105 w ${z.size} grupach`,d:"Na razie dziennik pokazuje wszystkie dzieci razem."})}let he=s.dzieci.filter(z=>z.wpisoweData).length;he&&i.push({typ:"ok",t:`Daty wp\u0142aty wpisowego: ${he}`,d:"Na ich podstawie przypomn\u0119 o drugiej wp\u0142acie (50%) po roku."});let Ht=i.filter(z=>z.typ==="w").length;return{ok:!0,plik:e,rozmiar:t.length,wynik:s,uwagi:i,zadania:o,ileOstrz:Ht,dniNieob:g,liczby:{dzieci:s.dzieci.length,aktywnych:$,rodzicow:E,dni:N,obecne:W,nieob:A,komentarze:h,rachunki:Ie.length,korekt:Bt,wydarzenia:s.wydarzenia.length,pominUr:Fe,od:M[0]||null,do:M[M.length-1]||null},naPozniej:bt,wiadomosci:ht}}function ya(t,e,n){let a=JSON.parse(JSON.stringify(t.wynik));return e==="u"&&Object.values(a.obecnosci).forEach(i=>Object.values(i).forEach(o=>{o.s==="n"&&(o.s="u")})),a.zadania=t.zadania.map(i=>({id:"z"+ae(),t:i.t,cel:i.cel,zrobione:null,zrodlo:"import"})),a.import={plik:t.plik,at:Date.now(),nieob:e,okres:t.liczby.od?L(t.liczby.od)+" \u2013 "+L(t.liczby.do):""},a}function ka({stan:t,raport:e,onZamknij:n,onIdz:a}){let[i,o]=P("n"),[s,l]=P("raport"),[u,w]=P(null),r=e.liczby,k=t.dzieci.length>0,y=async()=>{l("pracuje");try{let d=await at("Przed importem ze starej wersji");await wt(ya(e,i)),w(d),l("gotowe")}catch(d){B("Import nie powi\xF3d\u0142 si\u0119: "+d.message),l("raport")}},p=async()=>{try{await Zt(u),B("Import cofni\u0119ty \u2013 dane jak przed importem"),n()}catch(d){B("Nie uda\u0142o si\u0119 cofn\u0105\u0107: "+d.message)}};if(s==="gotowe"){let d=e.zadania.length;return c`<${se} etykieta="Import zakończony">
      <span class="male" style="font-size:12px">Import ze starej wersji · krok 2 z 2</span>
      <div class="ok-pas" style="font-size:16px">Dane przeniesione ✓</div>
      <p>Dzieci: ${r.dzieci}, dni dziennika: ${r.dni}, rachunki: ${r.rachunki} – wszystko jest już w aplikacji. Nieobecności przeniesione jako <strong>${i==="n"?"zg\u0142oszone (ze zwrotem)":"niezg\u0142oszone (bez zwrotu)"}</strong>.</p>
      ${d>0&&c`<p>${d} ${re(d,"rzecz","rzeczy","rzeczy")} do uzupełnienia dodałem do <strong>Do zrobienia</strong> w Panelu.</p>`}
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${p}>Cofnij import</button>
        <button type="button" class="btn nieb" onClick=${()=>{n(),a("panel")}}>Gotowe</button>
      </div>
    <//>`}return c`<${se} szer etykieta="Import ze starej wersji">
    <div class="imp-nag">
      <div class="t">
        <span class="male" style="font-size:12px">Import ze starej wersji · krok 1 z 2: sprawdzenie</span>
        <b>${e.plik}</b>
        <span class="male" style="font-size:12px">${Math.round(e.rozmiar/1024)} KB${r.od?" \xB7 dziennik "+L(r.od)+" \u2013 "+L(r.do):""} · nic jeszcze nie zostało zmienione</span>
      </div>
      <span class="znaczek" style=${e.ileOstrz?"background:#fff1d6;color:#8a5a00":"background:#92e0a8;color:#1f4d33"}>
        ${e.ileOstrz?`Plik poprawny \xB7 ${e.ileOstrz} ${re(e.ileOstrz,"rzecz","rzeczy","rzeczy")} do sprawdzenia`:"Plik poprawny \u2713"}
      </span>
    </div>

    <div class="imp-siatka">
      <div class="imp-kol">
        <span style="font-size:14px;font-weight:600">Przeniosę</span>
        <div class="imp-liczby">
          ${[[r.dzieci,`dzieci (${r.aktywnych} aktywnych${r.dzieci-r.aktywnych?", "+(r.dzieci-r.aktywnych)+" nieaktywne":""})`],[r.rodzicow,"rodzic\xF3w"],[r.dni,"dni w dzienniku"],[r.rachunki,`rachunk\xF3w${r.korekt?" (w tym "+r.korekt+" korekt)":""} \u2013 archiwum`],["\u2713","dane przedszkola, cennik, ogrzewanie"],[r.wydarzenia,"wydarze\u0144 w kalendarzu"]].map(([d,_])=>c`<div class="licznik"><b>${d}</b><span>${_}</span></div>`)}
        </div>
        <div class="licznik" style="gap:4px">
          ${e.naPozniej.length>0&&c`<span style="font-size:12px;font-weight:600;color:#1f2a37">Zachowam na później</span>
          <span style="font-size:12px">${e.naPozniej.map(([d,_])=>d+" ("+_+")").join(", ")} – pokażą się, gdy dodamy te moduły.</span>`}
          <span style="font-size:12px;font-weight:600;color:#1f2a37;margin-top:4px">Pomijam</span>
          <span style="font-size:12px">Wiadomości od rodziców${e.wiadomosci?" ("+e.wiadomosci+")":""}, hasła i konta rodziców${r.pominUr?", wpisy urodzin ("+r.pominUr+") \u2013 urodziny tworz\u0105 si\u0119 same z dat urodzenia":""}.</span>
        </div>
        ${k&&c`<div class="uwaga w"><span class="ik">!</span><span class="tx"><b>W aplikacji są już dane (${t.dzieci.length} dzieci)</b><span>Import je zastąpi. Przed importem zrobię kopię, więc można to cofnąć.</span></span></div>`}
      </div>

      <div class="imp-kol">
        <span style="font-size:14px;font-weight:600">Wynik sprawdzenia</span>
        <div class="uwagi-lista">
          ${e.uwagi.map(d=>c`<div class=${"uwaga "+d.typ}><span class="ik">${d.typ==="w"?"!":d.typ==="ok"?"\u2713":"i"}</span><span class="tx"><b>${d.t}</b><span>${d.d}</span></span></div>`)}
        </div>
        ${r.nieob>0&&c`<div class="wybor-nieob">
          <b>Stara wersja nie rozróżniała nieobecności zgłoszonych i niezgłoszonych (${r.nieob} ${re(r.nieob,"wpis","wpisy","wpis\xF3w")}). Przenieść je jako:</b>
          <${et} opcje=${[["n","zg\u0142oszone (ze zwrotem)"],["u","niezg\u0142oszone (bez zwrotu)"]]} wartosc=${i} onWybierz=${o} />
          <span class="male">Ma znaczenie dla zwrotu za wyżywienie w najbliższym rachunku. Pojedyncze dni zmienisz potem w dzienniku.</span>
        </div>`}
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:6px;border-top:1px solid #f0f2f5">
      <span class="male" style="font-size:12px">Przed importem zrobię kopię obecnego stanu tabletu – import można cofnąć.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" style="font-weight:400" onClick=${n} disabled=${s==="pracuje"}>Anuluj</button>
        <button type="button" class="btn nieb" style="padding:0 22px" onClick=${y} disabled=${s==="pracuje"||!r.dzieci}>${s==="pracuje"?"Importuj\u0119\u2026":"Importuj dane"}</button>
      </div>
    </div>
  <//>`}function ft(t){let e=aa(t.kopia.ostatnia),n=t.kopia.coDni,a=e===null||n>0&&e>=n;return{dni:e,zaleglosc:a,ok:!a,opis:e===null?"Kopia zapasowa: jeszcze nie zrobiona":"Kopia zapasowa: ostatnia "+St(e),krotko:e===null?"Brak kopii":"Kopia: "+St(e)}}function ri(t){let e=JSON.stringify({app:"happy-kids",format:Ut,zapisano:new Date().toISOString(),dane:t});return{nazwa:`happykids-kopia-${ne()}.json`,blob:new Blob([e],{type:"application/json"}),rozmiar:e.length}}function li(t,e){let n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}function wa({stan:t,meta:e,zakladki:n,onIdz:a}){let[i,o]=P("start"),[s,l]=P(null),[u,w]=P(""),[r,k]=P([]),[y,p]=P(null),[d,_]=P(null),[b,v]=P(""),[x,I]=P(null),[m,$]=P(""),C=async()=>{let g=x;I(null),$("");try{if(await la(g),g==="wszystko"){location.reload();return}B("Dane przedszkola usuni\u0119te \u2013 kopia sprzed resetu jest na li\u015Bcie kopii automatycznych")}catch(M){B("Reset nie powi\xF3d\u0142 si\u0119: "+M.message)}},E=ft(e);je(()=>{wn().then(k).catch(()=>k([]))},[t]);let O=g=>{try{return!!(navigator.canShare&&navigator.canShare({files:[g]}))}catch{return!1}},N=()=>{l(ri(t)),o("plik")},W=g=>Ue(M=>{M.kopia.ostatnia=Date.now(),M.kopia.sposob=g}),A=async()=>{let g=new File([s.blob],s.nazwa,{type:"application/json"});if(O(g))try{await navigator.share({files:[g],title:s.nazwa}),await W("dysk"),w("dysk"),o("gotowe")}catch(M){M&&M.name!=="AbortError"&&B("Nie uda\u0142o si\u0119 udost\u0119pni\u0107: "+M.message)}else li(s.blob,s.nazwa),await W("plik"),w("plik"),o("gotowe")},Z=async()=>{let g=await ut("application/json,.json");if(g)try{let M=JSON.parse(await ln(g));M&&M.app==="happy-kids"&&M.dane?p({typ:"plik",dane:M.dane,nazwa:g.name,zapisano:M.zapisano}):M&&M.children&&M.attendance?B("To plik ze starej wersji \u2013 u\u017Cyj \u201EImport ze starej wersji\u201D."):B("To nie jest plik kopii Happy Kids.")}catch{B("Nie uda\u0142o si\u0119 odczyta\u0107 pliku.")}},K=async()=>{let g=y;p(null);try{g.typ==="plik"?await wt(g.dane,"Przed przywr\xF3ceniem z pliku"):await Zt(g.kopia.id),B("Dane przywr\xF3cone")}catch(M){B("Nie uda\u0142o si\u0119 przywr\xF3ci\u0107: "+M.message)}},le=async()=>{let g=await ut("application/json,.json");if(g)try{let M=za(await ln(g),g.name);M.ok?_(M):v(M.blad)}catch(M){v("Nie uda\u0142o si\u0119 odczyta\u0107 pliku: "+M.message)}},ye=t.dzieci.filter(g=>g.aktywne).length,h=[[String(ye),t.dzieci.length>ye?`dzieci aktywnych (${t.dzieci.length} razem)`:"dzieci"],[String(Object.keys(t.obecnosci).length),"dni w dzienniku"],[String(t.rachunki.length),"rachunk\xF3w"],["\u2713","ustawienia i cennik"]];return c`<div class="glowna">
    <${me} maly="Ustawienia" tytul="Kopia zapasowa">${n}<//>
    <div class="tresc">
      <div class="siatka2" style="gap:16px;align-items:start">
        <div class="kol">
          <div class="karta" style="gap:14px;padding:20px">
            <div style="display:flex;align-items:center;gap:14px">
              <span class="kopia-ik" style=${{background:E.ok?"#92e0a8":"#eceff2",color:E.ok?"#1f4d33":"#2f343b"}}>${U.chmura(28)}</span>
              <div style="display:flex;flex-direction:column;gap:2px">
                <span style="font-size:13px;color:#5b6675">Ostatnia kopia${e.kopia.sposob==="plik"?" (plik w Pobranych)":" na Dysku Google"}</span>
                <span style="font-size:20px;font-weight:700">${e.kopia.ostatnia?tt(e.kopia.ostatnia):"jeszcze nie by\u0142o"}</span>
                ${e.kopia.ostatnia&&c`<span style=${{fontSize:"13px",fontWeight:500,color:E.ok?"#1d6b40":"#c43c3c"}}>${St(E.dni)}</span>`}
              </div>
            </div>
            ${E.zaleglosc&&i!=="gotowe"&&c`<span class="alarm">${e.kopia.ostatnia?`Min\u0119\u0142o ${E.dni} dni od ostatniej kopii \u2013 zr\xF3b kopi\u0119 teraz.`:"Zr\xF3b pierwsz\u0105 kopi\u0119 zapasow\u0105 na Dysk Google."}</span>`}
            ${i==="start"&&c`<button type="button" class="btn nieb" style="height:56px;border-radius:14px;font-size:16px" onClick=${N}>Zrób kopię na Dysk Google</button>`}
            ${i==="plik"&&s&&c`<div style="display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:12px;background:#f8f9fa">
              <span style="font-size:13px;color:#5b6675">Plik gotowy</span>
              <span style="font-size:15px;font-weight:600">${s.nazwa} · ${Math.max(1,Math.round(s.rozmiar/1024))} KB</span>
              <span class="opis">Otworzy się okno udostępniania – wybierz <strong>Dysk Google</strong> i folder „Happy Kids – kopie”.</span>
              <button type="button" class="btn nieb" onClick=${A}>Udostępnij na Dysk Google</button>
            </div>`}
            ${i==="gotowe"&&c`<div class="ok-pas">
              <span>${u==="plik"?"Plik zapisany w Pobranych \u2013 wgraj go na Dysk":"Kopia wys\u0142ana na Dysk \u2713"}</span>
              <button type="button" class="btn maly" style="background:#fff;color:#1f4d33" onClick=${()=>o("start")}>OK</button>
            </div>`}
            <div class="kafelki4">${h.map(([g,M])=>c`<div class="licznik"><b>${g}</b><span>${M}</span></div>`)}</div>
          </div>
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Przypominaj o kopii</span>
            <${et} opcje=${[[3,"co 3 dni"],[7,"co 7 dni"],[14,"co 14 dni"],[0,"nie przypominaj"]]} wartosc=${e.kopia.coDni} onWybierz=${g=>Ue(M=>{M.kopia.coDni=g})} />
            <span class="male" style="font-size:12px">Gdy minie ten czas, kropka przy chmurce w menu zmieni się na czerwoną.</span>
          </div>
        </div>

        <div class="kol">
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Przywróć z kopii na Dysku</span>
            <span class="opis">Wybierz plik kopii z Dysku Google. Obecne dane zostaną zastąpione – przedtem aplikacja sama zrobi kopię bieżącego stanu.</span>
            <button type="button" class="btn" onClick=${Z}>Wybierz plik kopii…</button>
          </div>
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Import ze starej wersji</span>
            <span class="opis">Plik <strong>dane_przedszkole_….json</strong> z programu HAPPY KIDS BETA. Najpierw sprawdzę plik i pokażę raport – dane przeniosę dopiero po Twoim zatwierdzeniu.</span>
            ${t.import&&c`<span class="male" style="font-size:12px">Ostatni import: ${t.import.plik}, ${tt(t.import.at)}</span>`}
            <button type="button" class="btn" onClick=${le}>Wybierz plik ze starej wersji…</button>
          </div>
          <div class="karta" style="padding:16px 20px;gap:6px">
            <div class="nagw"><span style="font-size:14px;font-weight:600">Kopie automatyczne na tablecie</span><span class="male">ostatnie 10</span></div>
            <span class="male" style="font-size:12px;margin-bottom:4px">Robione same przed ważnymi zmianami i przy pierwszym otwarciu każdego dnia.</span>
            ${r.length===0&&c`<span class="male" style="font-size:12px">Jeszcze nie ma kopii automatycznych.</span>`}
            ${r.map(g=>c`<div class="wiersz-kopii">
              <span class="co"><b>${g.opis}</b><span>${tt(g.at)}</span></span>
              <button type="button" class="btn maly" style="color:#1d5f96" onClick=${()=>p({typ:"auto",kopia:g})}>Przywróć</button>
            </div>`)}
          </div>
          <div class="karta" style="padding:16px 20px">
            <span class="nag">Reset aplikacji</span>
            <span class="opis">Przed resetem zrobię kopię automatyczną – można go cofnąć z listy powyżej.</span>
            <div class="siatka2" style="gap:8px">
              <button type="button" class="btn" style="color:#d94848" onClick=${()=>I("dane")}>Usuń dane przedszkola</button>
              <button type="button" class="btn" style="color:#d94848" onClick=${()=>I("wszystko")}>Ustawienia początkowe</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    ${y&&c`<${se} etykieta="Przywróć dane" onZamknij=${()=>p(null)}>
      <h2>Przywrócić dane z kopii?</h2>
      <p>${y.typ==="plik"?`Plik ${y.nazwa}${y.zapisano?" z "+tt(y.zapisano):""}.`:`Kopia \u201E${y.kopia.opis}\u201D z ${tt(y.kopia.at)}.`}</p>
      <p>Wszystkie obecne dane – dzieci, dziennik, rachunki i ustawienia – zostaną zastąpione danymi z kopii. Przed przywróceniem zrobię kopię bieżącego stanu, więc w razie pomyłki można wrócić.</p>
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${()=>p(null)}>Anuluj</button>
        <button type="button" class="btn czer" onClick=${K}>Przywróć</button>
      </div>
    <//>`}
    ${d&&c`<${ka} stan=${t} raport=${d} onZamknij=${()=>_(null)} onIdz=${a} />`}
    ${x&&c`<${se} etykieta="Reset aplikacji" onZamknij=${()=>{I(null),$("")}}>
      <h2>${x==="dane"?"Usun\u0105\u0107 dane przedszkola?":"Przywr\xF3ci\u0107 ustawienia pocz\u0105tkowe?"}</h2>
      <p>${x==="dane"?"Zostan\u0105 usuni\u0119te dzieci, dziennik obecno\u015Bci, rachunki, wydarzenia i lista \u201EDo zrobienia\u201D. Zostaj\u0105: dane przedszkola, cennik, logo i PIN.":"Zostanie usuni\u0119te wszystko \u2013 dzieci, dziennik, rachunki, ustawienia, cennik, logo i PIN. Aplikacja uruchomi si\u0119 jak za pierwszym razem."}</p>
      <p>Przed resetem zrobię kopię automatyczną. Wpisz <strong>USUŃ</strong>, żeby potwierdzić.</p>
      <input value=${m} onInput=${g=>$(g.target.value)} placeholder="USUŃ" autocomplete="off" aria-label="Wpisz USUŃ" />
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${()=>{I(null),$("")}}>Anuluj</button>
        <button type="button" class="btn czer" disabled=${m.trim().toUpperCase()!=="USU\u0143"} onClick=${C}>${x==="dane"?"Usu\u0144 dane":"Resetuj wszystko"}</button>
      </div>
    <//>`}
    ${b&&c`<${se} etykieta="Nie można zaimportować" onZamknij=${()=>v("")}>
      <h2>Nie można zaimportować tego pliku</h2>
      <p>${b}</p>
      <p>Nic nie zostało zmienione.</p>
      <div class="przyciski"><button type="button" class="btn nieb" onClick=${()=>v("")}>OK</button></div>
    <//>`}
  </div>`}function ci(t,e){let n=H(t);return new Date(n.getFullYear()+e,n.getMonth(),n.getDate())}function pi(t,e){let n=[],a=H(ne()),i=ft(e);t.dzieci.length||n.push({id:"start",kolor:"#8fb8f5",t:"Dodaj dzieci albo zaimportuj dane ze starej wersji",d:"Dane przedszkola \u2192 Kopia zapasowa \u2192 Import ze starej wersji",cel:"kopia"}),i.zaleglosc&&t.dzieci.length&&n.push({id:"kopia",kolor:"#e05252",t:"Zr\xF3b kopi\u0119 zapasow\u0105 na Dysk Google",d:e.kopia.ostatnia?"Ostatnia "+i.krotko.replace("Kopia: ",""):"Jeszcze nie by\u0142o kopii",cel:"kopia"});let o=new Date(a.getFullYear(),a.getMonth()-1,1),s=`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}`;!t.zatwierdzone[s]&&Object.keys(t.obecnosci).some(r=>r.startsWith(s))&&n.push({id:"zatw",kolor:"#92e0a8",t:`Zatwierd\u017A ${xe[o.getMonth()]} w dzienniku`,d:"Potrzebne do rachunk\xF3w za "+xe[a.getMonth()],cel:"obecnosc"});let l=t.ustawienia.dane;(!l.ulica||!l.konto||!l.nip)&&n.push({id:"dane",kolor:"#b8c2cc",t:"Uzupe\u0142nij dane przedszkola na rachunek",d:"Brakuje: "+[!l.ulica&&"adresu",!l.nip&&"NIP-u",!l.konto&&"numeru konta"].filter(Boolean).join(", "),cel:"ustawienia"});let u=[];t.dzieci.filter(r=>r.aktywne&&!r.wpisowe2&&(r.wpisoweData||r.przyjety)).forEach(r=>{let k=ci(r.wpisoweData||r.przyjety,1),y=new Date(k);y.setDate(y.getDate()-14);let p=new Date(k);p.setDate(p.getDate()+60),a>=y&&a<=p&&u.push({c:r,termin:k})});let w=r=>ze(k=>{k.dzieci.forEach(y=>{r.includes(y.id)&&(y.wpisowe2=ne())})});return u.length>2?n.push({id:"wp",kolor:"#f7c27a",t:`Wpisowe po roku (50%) \u2013 ${u.length} dzieci`,d:u.map(r=>Q(r.c)).join(", "),lista:u.map(r=>({id:r.c.id,t:Q(r.c),d:"rok od wp\u0142aty: "+L(ge(r.termin)),zrobione:()=>w([r.c.id])}))}):u.forEach(({c:r,termin:k})=>n.push({id:"wp"+r.id,kolor:"#f7c27a",t:"Wpisowe po roku (50%) \u2013 "+Q(r),d:"Rok od wp\u0142aty: "+L(ge(k))+" \xB7 dopisz do rachunku",zrobione:()=>w([r.id])})),t.zadania.filter(r=>!r.zrobione).forEach(r=>n.push({id:r.id,kolor:"#f5c46b",t:r.t,d:r.d||(r.zrodlo==="import"?"Po imporcie ze starej wersji":""),cel:r.cel,zrobione:()=>ze(k=>{let y=k.zadania.find(p=>p.id===r.id);y&&(y.zrobione=ne())})})),n}function di(t){let e=H(ne()),n=new Date(e);n.setDate(n.getDate()+14);let a=[];return t.dzieci.filter(i=>i.aktywne&&i.ur).forEach(i=>{let o=H(i.ur);[e.getFullYear(),e.getFullYear()+1].forEach(s=>{let l=new Date(s,o.getMonth(),o.getDate());l>=e&&l<=n&&a.push({d:l,t:"Urodziny \u2013 "+Q(i),w:s-o.getFullYear()})})}),a.sort((i,o)=>i.d-o.d)}function fa({stan:t,meta:e,onIdz:n}){let a=new Date,i=pi(t,e),o=di(t),[s,l]=P(null);return c`<div class="glowna">
    <${me} maly="Panel dyrektora" tytul=${`dzie\u0144 dobry :) dzi\u015B jest ${We[a.getDay()]} ${a.getDate()} ${Oe[a.getMonth()]}`} />
    <div class="tresc">
      <div class="panel">
        <div class="kol">
          <div class="karta">
            <div class="nagw"><span style="font-size:14px;font-weight:600">Do zrobienia</span><span class="male">${i.length||""}</span></div>
            ${i.length===0&&c`<span class="opis">Wszystko zrobione.</span>`}
            ${i.map(u=>c`<div class="zadanie">
              <span class="kr" style=${{background:u.kolor}}></span>
              <span class="tx"><b>${u.t}</b>${u.d&&c`<span>${u.d}</span>`}</span>
              ${u.cel&&c`<button type="button" class="btn maly" style="color:#1d5f96" onClick=${()=>n(u.cel)}>Przejdź</button>`}
              ${u.zrobione&&c`<button type="button" class="btn maly" onClick=${u.zrobione}>Zrobione ✓</button>`}
              ${u.lista&&c`<button type="button" class="btn maly" onClick=${()=>l(s===u.id?null:u.id)}>${s===u.id?"Zwi\u0144":"Poka\u017C"}</button>`}
            </div>
            ${u.lista&&s===u.id&&u.lista.map(w=>c`<div class="zadanie" style="padding-left:22px">
              <span class="tx"><b>${w.t}</b><span>${w.d}</span></span>
              <button type="button" class="btn maly" onClick=${w.zrobione}>Zrobione ✓</button>
            </div>`)}`)}
          </div>
        </div>
        <div class="kol">
          <div class="karta">
            <span class="nag">Nadchodzące · 14 dni</span>
            ${o.length===0&&c`<span class="opis">Brak urodzin w najbliższych dwóch tygodniach.</span>`}
            ${o.map(u=>c`<div class="zadanie">
              <span class="kr" style="background:#f7c27a"></span>
              <span class="tx"><b>${u.t}</b><span>${We[u.d.getDay()]} ${L(ge(u.d))} · ${u.w} ${re(u.w,"rok","lata","lat")}</span></span>
            </div>`)}
          </div>
          <div class="karta" style="align-items:flex-start">
            <span class="nag">Kalendarz</span>
            <span class="opis">Kalendarz z wydarzeniami, dniami wolnymi i przeglądami (gaśnice, piec) dojdzie w kolejnym etapie.${t.wydarzenia.length?` Wydarzenia ze starej wersji (${t.wydarzenia.length}) s\u0105 ju\u017C zapisane.`:""}</span>
          </div>
        </div>
      </div>
    </div>
  </div>`}function Tt({tytul:t,opis:e,ikona:n}){return c`<div class="glowna">
    <${me} maly="Happy Kids" tytul=${t} />
    <div class="tresc"><div class="wkrotce">${n}<b>${t} – w następnym etapie</b><span style="max-width:460px;line-height:1.5">${e}</span></div></div>
  </div>`}var ui=t=>({id:null,imie:"",nazwisko:"",ur:"",grupaId:t,aktywne:!0,przyjety:ne(),odszedl:"",wpisoweData:"",wpisowe2:null,alergie:"",uwagi:"",rodzice:[{imie:"",tel:"",email:""}],platnik:0,pdf:0,ulica:"",kodMiasto:"",odbior:"",pozycjeStale:[]});function ma({stan:t}){let[e,n]=P("akt"),[a,i]=P(""),[o,s]=P(null),[l,u]=P(null),[w,r]=P(!1),[k,y]=P(null),[p,d]=P({}),[_,b]=P(!1);fe.czy=w;let v=h=>(t.grupy.find(g=>g.id===h)||t.grupy[0]||{nazwa:""}).nazwa,x=(h,g)=>g==="wsz"||g==="akt"&&h.aktywne||g==="nie"&&!h.aktywne,I=dt(()=>t.dzieci.filter(h=>x(h,e)&&(!a||Q(h).toLowerCase().includes(a.toLowerCase()))).sort(zt),[t.dzieci,e,a]),m=h=>t.dzieci.filter(g=>x(g,h)).length,$=l||(()=>{let h=o?t.dzieci.find(g=>g.id===o):I[0];return h?ue(h):null})(),C=h=>{w?y(()=>h):h()},E=h=>C(()=>{s(h.id),u(ue(h)),r(!1),d({}),b(!1)}),O=()=>C(()=>{n("akt"),i(""),s(null),u(ui(t.grupy[0].id)),r(!0),d({}),b(!1)}),N=h=>{let g=ue($);h(g),u(g),r(!0),b(!1)},W=h=>g=>{let M=g.target.value;N(X=>{X[h]=M}),p[h]&&d(Object.assign({},p,{[h]:!1}))},A=(h,g)=>M=>{let X=M.target.value;N(de=>{de.rodzice[h][g]=X})},Z=async()=>{let h={imie:!$.imie.trim(),nazwisko:!$.nazwisko.trim()};if(h.imie||h.nazwisko)return d(h),B("Wpisz imi\u0119 i nazwisko dziecka"),!1;let g=ue($);g.imie=g.imie.trim(),g.nazwisko=g.nazwisko.trim();let M=!g.id;return M&&(g.id="d"+ae()),await ze(X=>{M?X.dzieci.push(g):X.dzieci=X.dzieci.map(de=>de.id===g.id?g:de)}),u(g),s(g.id),r(!1),b(!0),!0},K=()=>{let h=$&&$.id?t.dzieci.find(g=>g.id===$.id):null;u(h?ue(h):null),h||s(null),r(!1),d({})},le=()=>N(h=>{h.aktywne=!h.aktywne,!h.aktywne&&!h.odszedl&&(h.odszedl=ne()),h.aktywne&&(h.odszedl="")}),ye=$?$.aktywne?$.przyjety?"W dzienniku od "+L($.przyjety)+($.odszedl?" do "+L($.odszedl):"")+".":"Wpisz dat\u0119 przyj\u0119cia, \u017Ceby dziecko pojawi\u0142o si\u0119 w dzienniku.":"Nie pojawia si\u0119 w dzienniku"+($.odszedl?" od "+L($.odszedl):"")+". Historia obecno\u015Bci i rachunk\xF3w zostaje.":"";return c`<div class="glowna">
    <${me} maly=${"Dzieci"+(t.grupy.length===1?" \xB7 grupa "+t.grupy[0].nazwa:"")} tytul=${m("akt")+" aktywnych"}
      prawa=${c`<button type="button" class="btn nieb" onClick=${O}>${U.plus(18)}Dodaj dziecko</button>`}>
      <input type="search" aria-label="Szukaj dziecka" placeholder="Szukaj po imieniu lub nazwisku" value=${a} onInput=${h=>i(h.target.value)} style="width:320px;height:44px;background:#3d434b;color:#fff" />
    <//>
    <div class="tresc" style="overflow:hidden">
      <div class="dzieci">
        <section class="lewa">
          <div class="filtr" role="group" aria-label="Filtr">
            ${[["akt","Aktywne"],["nie","Nieaktywne"],["wsz","Wszystkie"]].map(([h,g])=>c`<button type="button" class=${e===h?"akt":""} aria-pressed=${e===h} onClick=${()=>n(h)}>${g} <span>${m(h)}</span></button>`)}
          </div>
          <div class="lista">
            ${I.length===0&&c`<div class="pusto">${t.dzieci.length?"Brak dzieci pasuj\u0105cych do wyszukiwania.":"Lista jest pusta. Dodaj dziecko albo zaimportuj dane ze starej wersji (Dane przedszkola \u2192 Kopia zapasowa)."}</div>`}
            ${I.map(h=>{let g=h.przyjety&&h.przyjety.slice(0,7)===ne().slice(0,7),M=h.aktywne?g?"od "+L(h.przyjety):pn(h.ur):h.odszedl?"odesz\u0142o "+L(h.odszedl):"nieaktywne";return c`<button type="button" class=${($&&$.id===h.id?"akt":"")+(h.aktywne?"":" nieakt")} onClick=${()=>E(h)}><b>${Q(h)||"Bez imienia"}</b><span>${M}</span></button>`})}
          </div>
        </section>

        <section class="prawa">
          ${$?c`
          <div class="naglowek">
            <div style="display:flex;flex-direction:column;min-width:0">
              <span class="male" style="font-size:12px">${$.id?$.aktywne?"Grupa "+v($.grupaId)+($.ur?" \xB7 "+pn($.ur):""):"Nieaktywne":"Nowe dziecko \u2013 jeszcze nie zapisane"}</span>
              <h2>${Q($)||"Nowe dziecko"}</h2>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0">
              ${w&&c`<button type="button" class="btn bialy" onClick=${K}>${$.id?"Cofnij zmiany":"Anuluj"}</button>`}
              ${$.id&&c`<button type="button" class="btn bialy" onClick=${le}>${$.aktywne?"Oznacz jako nieaktywne":"Przywr\xF3\u0107"}</button>`}
              <button type="button" class=${"btn "+(_&&!w?"ziel":"nieb")} onClick=${Z} style="padding:0 22px">${_&&!w?"Zapisano \u2713":"Zapisz"}</button>
            </div>
          </div>
          <div class="formularz">
            <div class="kol">
              <div class="karta"><span class="nag">Dziecko</span>
                <div class="siatka2">
                  <label class="pole">Imię<input class=${p.imie?"blad":""} value=${$.imie} onInput=${W("imie")} /></label>
                  <label class="pole">Nazwisko<input class=${p.nazwisko?"blad":""} value=${$.nazwisko} onInput=${W("nazwisko")} /></label>
                  <label class="pole">Data urodzenia<input type="date" value=${$.ur} onInput=${W("ur")} /></label>
                  <label class="pole">Grupa<select value=${$.grupaId} onChange=${W("grupaId")}>${t.grupy.map(h=>c`<option value=${h.id}>${h.nazwa}</option>`)}</select></label>
                </div>
              </div>
              <div class="karta"><span class="nag">Pobyt w przedszkolu</span>
                <div class="siatka2" style="grid-template-columns:repeat(3,minmax(0,1fr))">
                  <label class="pole">Data przyjęcia<input type="date" value=${$.przyjety} onInput=${W("przyjety")} /></label>
                  <label class="pole">Data odejścia<input type="date" value=${$.odszedl} onInput=${W("odszedl")} /></label>
                  <label class="pole">Wpisowe wpłacone<input type="date" value=${$.wpisoweData} onInput=${W("wpisoweData")} /></label>
                </div>
                <span class="opis">${ye}</span>
              </div>
              <div class="karta"><span class="nag">Zdrowie</span>
                <label class="pole">Alergie i dieta<textarea rows="2" value=${$.alergie} onInput=${W("alergie")} placeholder="Brak"></textarea></label>
              </div>
              <div class="karta"><span class="nag">Uwagi</span>
                <textarea aria-label="Uwagi" rows="2" value=${$.uwagi} onInput=${W("uwagi")}></textarea>
              </div>
            </div>
            <div class="kol">
              <div class="karta"><span class="nag">Rodzice</span>
                ${$.rodzice.map((h,g)=>c`<div class="rodzic">
                  <div class="gora"><span>Rodzic ${g+1}</span>
                    <div style="display:flex;gap:6px">
                      <button type="button" class=${"przel"+($.platnik===g?" akt":"")} onClick=${()=>N(M=>{M.platnik=g})}>Płatnik</button>
                      <button type="button" class=${"przel"+($.pdf===g?" akt":"")} onClick=${()=>N(M=>{M.pdf=g})}>Rachunek na e-mail</button>
                      ${g===1&&c`<button type="button" class="usun-x" aria-label="Usuń drugiego rodzica" onClick=${()=>N(M=>{M.rodzice=M.rodzice.slice(0,1),M.platnik=0,M.pdf=0})}>×</button>`}
                    </div>
                  </div>
                  <div class="siatka2" style="gap:8px">
                    <label class="pole">Imię i nazwisko<input value=${h.imie} onInput=${A(g,"imie")} /></label>
                    <label class="pole">Telefon<input value=${h.tel} onInput=${A(g,"tel")} inputmode="tel" /></label>
                  </div>
                  <label class="pole">E-mail<input value=${h.email} onInput=${A(g,"email")} inputmode="email" type="email" /></label>
                </div>`)}
                ${$.rodzice.length<2&&c`<button type="button" class="btn link" onClick=${()=>N(h=>{h.rodzice.push({imie:"",tel:"",email:""})})}>+ Dodaj drugiego rodzica</button>`}
              </div>
              <div class="karta"><span class="nag">Adres do rachunku</span>
                <div class="siatka2" style="gap:8px">
                  <label class="pole">Ulica i numer<input value=${$.ulica} onInput=${W("ulica")} /></label>
                  <label class="pole">Kod i miasto<input value=${$.kodMiasto} onInput=${W("kodMiasto")} /></label>
                </div>
              </div>
              <div class="karta"><span class="nag">Odbiór i kontakt awaryjny</span>
                <textarea aria-label="Odbiór i kontakt awaryjny" rows="3" value=${$.odbior} onInput=${W("odbior")} placeholder="Kto, kim jest, telefon – np. Halina Zając, babcia, 600 100 300"></textarea>
              </div>
            </div>
          </div>`:c`<div class="puste-duze">Wybierz dziecko z listy albo dodaj nowe.<button type="button" class="btn nieb" onClick=${O}>${U.plus(18)}Dodaj dziecko</button></div>`}
        </section>
      </div>
    </div>
    ${k&&c`<${se} etykieta="Niezapisane zmiany" onZamknij=${()=>y(null)}>
      <h2>Zapisać zmiany?</h2>
      <p>W karcie ${Q($)||"nowego dziecka"} są niezapisane zmiany.</p>
      <div class="przyciski">
        <button type="button" class="btn" style="font-weight:400" onClick=${()=>y(null)}>Wróć</button>
        <button type="button" class="btn" onClick=${()=>{let h=k;y(null),r(!1),h()}}>Nie zapisuj</button>
        <button type="button" class="btn nieb" onClick=${async()=>{let h=k;y(null),await Z()&&h()}}>Zapisz</button>
      </div>
    <//>`}
  </div>`}function zi(t){let e=t%19,n=Math.floor(t/100),a=t%100,i=Math.floor(n/4),o=n%4,s=Math.floor((n+8)/25),l=Math.floor((n-s+1)/3),u=(19*e+n-i-l+15)%30,w=Math.floor(a/4),r=a%4,k=(32+2*o+2*w-u-r)%7,y=Math.floor((e+11*u+22*k)/451),p=Math.floor((u+k-7*y+114)/31),d=(u+k-7*y+114)%31+1;return new Date(t,p-1,d)}var fn={};function yi(t){if(fn[t])return fn[t];let e={},n=(o,s,l)=>{e[`${t}-${String(o).padStart(2,"0")}-${String(s).padStart(2,"0")}`]=l};n(1,1,"Nowy Rok"),n(1,6,"Trzech Kr\xF3li"),n(5,1,"\u015Awi\u0119to Pracy"),n(5,3,"\u015Awi\u0119to Konstytucji 3 Maja"),n(8,15,"Wniebowzi\u0119cie NMP"),n(11,1,"Wszystkich \u015Awi\u0119tych"),n(11,11,"\u015Awi\u0119to Niepodleg\u0142o\u015Bci"),t>=2025&&n(12,24,"Wigilia"),n(12,25,"Bo\u017Ce Narodzenie"),n(12,26,"Bo\u017Ce Narodzenie (drugi dzie\u0144)");let a=zi(t),i=o=>{let s=new Date(a);return s.setDate(s.getDate()+o),ge(s)};return e[i(0)]="Wielkanoc",e[i(1)]="Poniedzia\u0142ek Wielkanocny",e[i(49)]="Zielone \u015Awi\u0105tki",e[i(60)]="Bo\u017Ce Cia\u0142o",fn[t]=e,e}function ga(t){let e={};return(t.wydarzenia||[]).filter(n=>n.rodzaj==="wolny").forEach(n=>{let a=H(n.od),i=H(n.do||n.od);for(let o=new Date(a);o<=i;o.setDate(o.getDate()+1))e[ge(o)]=n.nazwa||"Dzie\u0144 wolny"}),e}function mn(t,e){return yi(+t.slice(0,4))[t]||e&&e[t]||""}var gn=t=>{let e=H(t).getDay();return e===0||e===6},Je=(t,e)=>!gn(t)&&!mn(t,e);function bn(t,e){let n=[],a=new Date(t,e-1,1);for(;a.getMonth()===e-1;)n.push(ge(a)),a.setDate(a.getDate()+1);return n}function Ze(t,e){let n=H(t);return n.setDate(n.getDate()+e),ge(n)}function ba(t){let e=H(t),n=(e.getDay()+6)%7;return e.setDate(e.getDate()-n),ge(e)}var ha=["Nd","Pn","Wt","\u015Ar","Cz","Pt","So"],hn={o:"obecny",n:"nieobecny \xB7 zg\u0142oszona",u:"nieobecny \xB7 niezg\u0142oszona","":"brak wpisu"},Rt="#92e0a8",_a="#27a65a",$e="#e05252",Ye=t=>t==="n"||t==="u",it=t=>t.slice(0,7),Ae=t=>t.charAt(0).toUpperCase()+t.slice(1),$a=t=>{let e=H(t);return e.getDate()+" "+Oe[e.getMonth()].slice(0,3)},Te=t=>xe[+t.slice(5,7)-1],At=(t,e)=>!!t.przyjety&&t.przyjety<=e&&(t.odszedl?e<=t.odszedl:t.aktywne);function _n(t,e){let n=t;for(let a=0;a<40&&!Je(n,e);a++)n=Ze(n,-1);return n}function ki(t){if(t.length<=15)return[t];let e=Math.ceil(t.length/10),n=[],a=0;for(let i=0;i<e;i++){let o=Math.floor(t.length/e)+(i<t.length%e?1:0);n.push(t.slice(a,a+o)),a+=o}return n}function va(t,e,n){let a={o:0,n:0,u:0};return Object.keys(t.obecnosci).forEach(i=>{if(!i.startsWith(e))return;let o=t.obecnosci[i][n];o&&a[o.s]!==void 0&&a[o.s]++}),a}function ja({stan:t,rola:e}){let n=ne(),a=dt(()=>ga(t),[t.wydarzenia]),[i,o]=P("dzien"),[s,l]=P(()=>_n(n,a)),[u,w]=P(0),[r,k]=P(null),[y,p]=P(""),[d,_]=P({}),[b,v]=P(null),x=e==="dyrektor",I=t.ustawienia,m=it(s),$=f=>!!t.zatwierdzone[it(f)],C=!!t.zatwierdzone[m],E=(f,j)=>(t.obecnosci[j]||{})[f]||null,[O,N]=[+m.slice(0,4),+m.slice(5,7)],W=bn(O,N).filter(f=>!gn(f)),A=ba(s),Z=[0,1,2,3,4].map(f=>Ze(A,f)),K=i==="dzien"?[s]:i==="tydzien"?Z:W,le=K[0],ye=K[K.length-1],h=(f,j,D)=>!!f.przyjety&&f.przyjety<=D&&(f.odszedl?f.odszedl>=j:f.aktywne),g=t.dzieci.filter(f=>h(f,le,ye)).sort(zt),M=t.dzieci.filter(f=>f.aktywne&&!f.przyjety).length,X=i==="dzien"?[g]:ki(g),de=Math.min(u,X.length-1),Re=X[de]||[],qe=f=>f.reduce((j,D)=>j+W.filter(F=>F<=n&&Je(F,a)&&At(D,F)&&!E(D.id,F)).length,0),Ie=f=>{if(i==="dzien"){let j=s;for(let D=0;D<40&&(j=Ze(j,f),!Je(j,a));D++);if(j>n)return;l(j)}else if(i==="tydzien"){let j=Ze(A,7*f);if(j>n)return;l(j<n&&Ze(j,4)>=n?_n(n,a):j)}else{let j=new Date(O,N-1+f,1),D=`${j.getFullYear()}-${String(j.getMonth()+1).padStart(2,"0")}`;if(D>it(n))return;l(D===it(n)?_n(n,a):`${D}-01`)}w(0)},mt=i==="dzien"?(()=>{let f=s;for(let j=0;j<40&&(f=Ze(f,1),!Je(f,a));j++);return f<=n})():i==="tydzien"?Ze(A,7)<=n:m<it(n),Ve=H(s),Bt=i==="dzien"?Ae(We[Ve.getDay()])+", "+Ve.getDate()+" "+Oe[Ve.getMonth()]:i==="tydzien"?$a(Z[0])+" \u2013 "+$a(Z[4]):Ae(xe[N-1])+" "+O,gt=W.filter(f=>f<=n&&Je(f,a)),Fe=0,Xe=0,bt=0,ht=0;g.forEach(f=>gt.forEach(j=>{if(!At(f,j))return;let D=E(f.id,j);if(!D){bt++;return}D.s==="o"?Fe++:Ye(D.s)&&Xe++,D.k&&ht++}));let be=Fe+Xe?Math.round(100*Fe/(Fe+Xe)):0,he=g.filter(f=>At(f,s)),Ht=he.filter(f=>(E(f.id,s)||{}).s==="o").length,z=he.filter(f=>!E(f.id,s)).length,S=(f,j)=>{let D=mn(j,a);if(D)return{typ:"wolne",wol:D};if(j>n)return{typ:"przyszly"};if(!At(f,j))return{typ:"poza"};let F=E(f.id,j);return{typ:"dzien",s:F?F.s:"",k:F&&F.k?F.k:""}},J=(f,j,D)=>Q(f)+", "+L(j)+": "+hn[D.s]+(D.k?" \u2013 "+D.k:""),ee=(f,j)=>k({c:f,iso:j}),ce=he.length<=16?4:he.length<=25?5:6,q=c`<div class="dz-kafle" style=${{gridTemplateColumns:`repeat(${ce}, minmax(0,1fr))`}}>
    ${he.length===0&&c`<div class="dz-pusto">${t.dzieci.length?"Tego dnia \u017Cadne dziecko nie jest w przedszkolu.":"Brak dzieci. Dyrektor dodaje je w zak\u0142adce Dzieci."}</div>`}
    ${he.map(f=>{let j=S(f,s),D=j.s,F=D==="o"?{background:"#fff",color:_a}:D==="n"?{background:$e,color:"#fff"}:D==="u"?{background:"#fff",boxShadow:"inset 0 0 0 3px "+$e}:{background:"#fff",boxShadow:"inset 0 0 0 2px #b9c1ca"};return c`<button type="button" class="dz-kafel" style=${{background:D==="o"?Rt:"#fff",boxShadow:D===""?"inset 0 0 0 2px #e4e8ec":"none"}} aria-label=${J(f,s,j)} onClick=${()=>ee(f,s)}>
        ${j.k&&c`<span class="dz-rog" aria-hidden="true">!</span>`}
        <span class="dz-kn">
          <span class="dz-ini" style=${{boxShadow:"inset 0 0 0 2px "+(D==="o"?"rgba(31,77,51,0.45)":D===""?"#c9d1d9":"#b9c1ca"),color:D===""?"#8a96a3":"#374151"}}>${(f.imie[0]||"")+(f.nazwisko[0]||"")}</span>
          <span class="dz-im" style=${{color:D===""?"#8a96a3":"#1f2a37"}}>${Q(f)}</span>
        </span>
        ${j.k&&c`<span class="dz-kom">${j.k}</span>`}
        <span class="dz-st" style=${{color:D===""?"#8a96a3":"#374151"}}>
          <span class="dz-kw" style=${F}>${D==="o"?c`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>`:D===""?c`<span style="width:10px;height:2px;border-radius:1px;background:#9aa4ae"></span>`:null}</span>${hn[D]}
        </span>
      </button>`})}
  </div>`,ke=(f,j)=>{let D=[];f.forEach((V,st)=>{j&&st>0&&H(V).getDay()===1&&(D.push({spacer:!0}),D.push({spacer:!0})),D.push({d:V})});let F=(j?"178px ":"200px ")+D.map(V=>V.spacer?"7px":"minmax(0,1fr)").join(" ");return c`<div class=${"dz-siatka"+(j?" m":"")} style=${{gridTemplateColumns:F,gridTemplateRows:`34px repeat(${Re.length||1}, minmax(0,1fr))`}}>
      <div class="dz-gl dz-pierwsza">Dziecko</div>
      ${D.map(V=>V.spacer?c`<div class="dz-weekend" aria-hidden="true"></div>`:c`<div class=${"dz-gl"+(V.d===n?" dzis":"")} style=${j?"text-align:center":""}>
        ${j?c`<span class="wd">${ha[H(V.d).getDay()]}</span><span class="dd">${H(V.d).getDate()}</span>`:`${ha[H(V.d).getDay()]} ${H(V.d).getDate()}.${H(V.d).getMonth()+1}`}
      </div>`)}
      ${Re.length===0&&c`<div class="dz-pusto" style="grid-column:1/-1">${t.dzieci.length?"W tym okresie \u017Cadne dziecko nie by\u0142o w przedszkolu.":"Brak dzieci."}</div>`}
      ${Re.map(V=>{let st=f.map(ve=>S(V,ve)),Oa=st.filter(ve=>ve.s==="o").length,Wa=st.filter(ve=>ve.typ==="dzien"&&ve.s!=="").length,Ka=0;return c`<div class="dz-imie">${Q(V)}${j&&c`<span>${Oa}/${Wa}</span>`}</div>
          ${D.map(ve=>{if(ve.spacer)return c`<div class="dz-weekend" aria-hidden="true"></div>`;let Lt=ve.d,te=st[Ka++];if(te.typ==="wolne")return c`<div class="dz-k wolne" title=${te.wol}>${!j&&c`<span>${te.wol}</span>`}</div>`;if(te.typ==="przyszly")return c`<div class="dz-k przyszly"><span class="kreska"></span></div>`;if(te.typ==="poza")return c`<div class="dz-k poza"></div>`;let Ua=te.s==="o"?Rt:"#fff";return c`<button type="button" class="dz-k" style=${{background:Ua,boxShadow:te.s===""?"inset 0 0 0 2px #b9c1ca":"none"}} aria-label=${J(V,Lt,te)} title=${J(V,Lt,te)} onClick=${()=>ee(V,Lt)}>
              ${Ye(te.s)&&c`<span class="kropka" style=${{background:te.s==="u"?"#fff":$e}}></span>`}
              ${!j&&te.s!==""&&c`<span class="tx">${hn[te.s]}</span>`}
              ${!j&&te.k&&c`<span class="tx kom">${te.k}</span>`}
              ${te.k&&c`<span class=${"dz-r"+(j?" maly":"")} aria-hidden="true">!</span>`}
            </button>`})}`})}
    </div>`},we=t.dzieci.filter(f=>h(f,`${m}-01`,bn(O,N).slice(-1)[0])).sort(zt),_e=qe(we),Qe=m===it(n)&&W.some(f=>f>n&&Je(f,a)),ot=t.ostatnieZatw&&t.ostatnieZatw[m],Ce=ot?we.map(f=>{let j=va(t,m,f.id),D=ot[f.id]||{o:0,n:0,u:0};if(D.n===j.n&&D.o===j.o&&D.u===j.u)return null;let F=-(j.n-D.n)*(I.cennik.wyzywienie||0);return{c:f,bylo:D,teraz:j,roznica:F}}).filter(Boolean):[],_t=new Date(O,N,1).getMonth(),Ma=(_t===8?"we ":"w ")+cn[_t],Ia=async()=>{let f={};we.forEach(D=>{f[D.id]=va(t,m,D.id)});let j=Ce.filter(D=>(d[D.c.id]||"kor")==="kor").length;await ze(D=>{D.zatwierdzone[m]={at:Date.now()},D.ostatnieZatw=D.ostatnieZatw||{},D.ostatnieZatw[m]=f,D.zmianyPoZatw=D.zmianyPoZatw||[],Ce.forEach(F=>D.zmianyPoZatw.push({id:"zm"+ae(),mies:m,dzieckoId:F.c.id,bylo:F.bylo,jest:F.teraz,roznica:F.roznica,decyzja:d[F.c.id]||"kor",at:Date.now(),zalatwione:!1})),D.zadania=D.zadania.filter(F=>F.cel!=="zatw:"+m)},"Przed zatwierdzeniem: "+Te(m)),v({ileKor:j,ileNast:Ce.length-j}),_({}),p("gotowe")},Ca=async()=>{await ze(f=>{delete f.zatwierdzone[m]},"Przed ponownym otwarciem: "+Te(m)),p(""),B(Ae(Te(m))+" otwarty ponownie \u2013 po zmianach zatwierd\u017A go jeszcze raz")},vn=(f,j)=>c`<button type="button" class="dz-nav" aria-label=${f<0?"Wcze\u015Bniej":"P\xF3\u017Aniej"} disabled=${!j} onClick=${()=>Ie(f)}>${f<0?U.wstecz(18):c`<span style="display:flex;transform:rotate(180deg)">${U.wstecz(18)}</span>`}</button>`,Na=c`<div class="pasek">
    <div class="lewa">
      <div style="display:flex;align-items:center;gap:12px">
        ${vn(-1,!0)}
        <div class="tyt" style="min-width:250px;text-align:center"><small>Dziennik obecności</small><h1>${Bt}</h1></div>
        ${vn(1,mt)}
      </div>
      <div class="zakladki" role="group" aria-label="Widok">
        ${[["dzien","Dzie\u0144"],["tydzien","Tydzie\u0144"],["miesiac","Miesi\u0105c"]].map(([f,j],D)=>c`${D>0&&c`<span class="kreska" aria-hidden="true"></span>`}<button type="button" class=${i===f?"akt":""} aria-pressed=${i===f} onClick=${()=>{o(f),w(0)}}>${j}</button>`)}
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:10px">
      ${C&&c`<span class="dz-zatw">${U.klodka(16)}${Ae(Te(m))} zatwierdzony</span>`}
      ${C&&x&&c`<button type="button" class="btn" style="background:#3d434b;color:#fff;font-size:13px;font-weight:500" onClick=${()=>p("otworz")}>Otwórz ponownie</button>`}
      ${!C&&x&&c`<button type="button" class="btn nieb" onClick=${()=>p("zatw")}>${U.klodka(16)}Zatwierdź ${Te(m)}</button>`}
    </div>
  </div><span class="rog" aria-hidden="true"></span>`,Sa=i==="dzien"?c`
      <span class="lg"><span class="lk" style="background:#fff;box-shadow:inset 0 0 0 1px #dfe4e9;color:${_a}"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg></span>obecny</span>
      <span class="lg"><span class="lk" style="background:${$e}"></span>nieobecny · zgłoszona</span>
      <span class="lg"><span class="lk" style="background:#fff;box-shadow:inset 0 0 0 2px ${$e}"></span>niezgłoszona</span>
      <span class="lg"><span class="lk" style="background:#fff;box-shadow:inset 0 0 0 1.5px #b9c1ca"><span style="width:6px;height:1.5px;background:#9aa4ae"></span></span>brak wpisu</span>
      <span class="lg"><span class="lrog"></span>komentarz</span>`:c`
      <span class="lg"><span class="lk" style="background:${Rt}"></span>obecny</span>
      <span class="lg"><span class="lk kolo" style="background:${$e}"></span>nieobecny · zgłoszona</span>
      <span class="lg"><span class="lk kolo" style="background:#fff;box-shadow:inset 0 0 0 2px ${$e}"></span>niezgłoszona</span>
      <span class="lg"><span class="lk" style="background:#fff;box-shadow:inset 0 0 0 2px #b9c1ca"></span>brak wpisu</span>
      <span class="lg"><span class="lk" style="background:#fff;box-shadow:inset 0 0 0 1px #e1e5ea"></span>dzień przyszły</span>
      <span class="lg"><span class="lk" style="background:#f3f5f7"></span>święto</span>
      ${i==="miesiac"&&c`<span class="lg"><span style="display:flex;gap:2px"><span style="width:4px;height:12px;border-radius:2px;background:#eceff2"></span><span style="width:4px;height:12px;border-radius:2px;background:#eceff2"></span></span>sobota, niedziela</span>`}
      <span class="lg"><span class="lk" style="width:16px;background:#111827"></span>dziś</span>
      <span class="lg"><span class="lrog"></span>komentarz</span>`,Ea=c`
    ${i!=="miesiac"&&c`<span>Obecni ${L(s).slice(0,5)}: <strong>${Ht} z ${he.length}</strong></span><span>Bez wpisu: <strong>${z}</strong></span>`}
    ${i==="miesiac"&&c`<span>Nieobecności: <strong>${Xe}</strong></span><span>Bez wpisu: <strong>${bt}</strong></span><span>Komentarze: <strong>${ht}</strong></span>`}
    <span>Frekwencja ${N===9?"we":"w"} ${cn[N-1]}: <strong>${be}%</strong></span>`;return c`<div class="glowna">
    ${Na}
    <div class="dz-tresc">
      ${M>0&&x&&c`<div class="dz-info">${M} ${re(M,"dziecko nie ma","dzieci nie ma","dzieci nie ma")} daty przyjęcia, więc ${M===1?"nie pojawia si\u0119":"nie pojawiaj\u0105 si\u0119"} w dzienniku – uzupełnij w zakładce Dzieci.</div>`}
      ${X.length>1&&c`<div class="dz-strony" role="tablist" aria-label="Strony dziennika">
        ${X.map((f,j)=>{let D=qe(f);return c`<button type="button" role="tab" aria-selected=${j===de} class=${j===de?"akt":""} onClick=${()=>w(j)}>
          <span class="nr">${j+1}</span><span>${f[0].nazwisko} – ${f[f.length-1].nazwisko}</span><span class="ile">${f.length} dzieci</span>
          ${D>0?c`<span class="braki">${D}</span>`:c`<span class="ok" aria-label="Uzupełnione"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg></span>`}
        </button>`})}
      </div>`}
      <div class="dz-obszar">${i==="dzien"?q:ke(K,i==="miesiac")}</div>
      <div class="dz-dol"><div class="lgs">${Sa}</div><div class="sts">${Ea}</div></div>
    </div>

    ${r&&c`<${wi} stan=${t} c=${r.c} iso=${r.iso} rola=${e} zablok=${$(r.iso)} onZamknij=${()=>k(null)} />`}

    ${y==="otworz"&&c`<${se} etykieta="Otwórz ponownie" onZamknij=${()=>p("")}>
      <h2>Otworzyć ponownie ${Te(m)}?</h2>
      <p>Zmiana obecności może zmienić kwoty na wystawionych rachunkach. Po ponownym zatwierdzeniu pokażę, których dzieci to dotyczy, i zapytam, co zrobić.</p>
      <div class="przyciski"><button type="button" class="btn" style="font-weight:400" onClick=${()=>p("")}>Anuluj</button><button type="button" class="btn nieb" onClick=${Ca}>Otwórz ponownie</button></div>
    <//>`}

    ${y==="zatw"&&c`<div class="zaslona"><div class="okno" style="max-width:640px" role="dialog" aria-modal="true" aria-label="Zatwierdź miesiąc">
      <h2>Zatwierdź ${Te(m)} ${O}</h2>
      ${Qe&&c`<p class="dz-uw">Miesiąc jeszcze trwa – zostały dni pracujące po dzisiejszym. Zwykle zatwierdza się go po ostatnim dniu.</p>`}
      ${_e>0&&c`<p class="dz-uw">Uwaga: ${_e} ${re(_e,"kratka","kratki","kratek")} bez wpisu. Rachunek liczy tylko zgłoszone nieobecności, więc brak wpisu nie da zwrotu.</p>`}
      ${Ce.length>0?c`<p>Od poprzedniego zatwierdzenia zmieniły się wpisy. Wybierz, co zrobić z każdą zmianą:</p>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:320px;overflow-y:auto">
          ${Ce.map(f=>{let j=d[f.c.id]||"kor";return c`<div class="dz-zmiana">
            <span class="t"><b>${Q(f.c)}</b><span>zgłoszone nieobecności ${f.bylo.n} → ${f.teraz.n} · obecne ${f.bylo.o} → ${f.teraz.o}</span></span>
            <span class="kw">${f.roznica===0?"0,00 z\u0142":(f.roznica>0?"+":"\u2212")+ia(Math.abs(f.roznica))}</span>
            <div class="filtr" style="height:40px;flex-shrink:0">
              <button type="button" class=${j==="kor"?"akt":""} style="height:34px;padding:0 10px;font-size:12px" onClick=${()=>_(Object.assign({},d,{[f.c.id]:"kor"}))}>Korekta rachunku</button>
              <button type="button" class=${j==="nast"?"akt":""} style="height:34px;padding:0 10px;font-size:12px" onClick=${()=>_(Object.assign({},d,{[f.c.id]:"nast"}))}>Rozlicz ${Ma}</button>
            </div>
          </div>`})}
        </div>`:c`<p>${ot?"Od poprzedniego zatwierdzenia nic si\u0119 nie zmieni\u0142o \u2013 kwoty na rachunkach bez zmian.":"Po zatwierdzeniu wpisy w tym miesi\u0105cu zostan\u0105 zablokowane. Komentarze mo\u017Cna dopisywa\u0107 zawsze. Na tej podstawie policz\u0119 zwroty za wy\u017Cywienie w nast\u0119pnym rachunku."}</p>`}
      <div class="przyciski"><button type="button" class="btn" style="font-weight:400" onClick=${()=>p("")}>Anuluj</button><button type="button" class="btn nieb" onClick=${Ia}>Zatwierdź</button></div>
    </div></div>`}

    ${y==="gotowe"&&c`<${se} etykieta="Zatwierdzono" onZamknij=${()=>p("")}>
      <h2>${Ae(Te(m))} zatwierdzony</h2>
      ${b&&b.ileKor+b.ileNast>0?c`<p>Korekty rachunków do zrobienia: <strong>${b.ileKor}</strong><br />Do rozliczenia w następnym rachunku: <strong>${b.ileNast}</strong></p><p style="font-size:13px;color:#5b6675">Zapamiętałem te decyzje – zostaną użyte w module rachunków.</p>`:c`<p>Wpisy są zablokowane. Komentarze można nadal dopisywać.</p>`}
      <div class="przyciski"><button type="button" class="btn nieb" onClick=${()=>p("")}>OK</button></div>
    <//>`}
  </div>`}function wi({stan:t,c:e,iso:n,rola:a,zablok:i,onZamknij:o}){let s=(t.obecnosci[n]||{})[e.id]||null,l=s?s.s:"",[u,w]=P(l),[r,k]=P(s&&s.k?s.k:""),y=a==="dyrektor",p=H(n),d=t.ustawienia,_=u==="u",b=_&&!r.trim(),v=C=>!i||Ye(l)&&Ye(C)&&y,x=async C=>{let E=C===void 0?u:C,O=r.trim();if(E==="u"&&!O){B("Nieobecno\u015B\u0107 niezg\u0142oszona wymaga komentarza");return}let N=O!==(s&&s.k?s.k:""),W=E!==l;if(!N&&!W){o();return}await ze(A=>{let Z=A.obecnosci[n]=A.obecnosci[n]||{};if(E===""&&!O)delete Z[e.id];else{let K={s:E===""?"":E};O&&(K.k=O);let le=Z[e.id]||{};i?K.po=ne():le.po&&!N&&!W&&(K.po=le.po),Z[e.id]=K,K.s===""&&!O&&delete Z[e.id]}Object.keys(Z).length||delete A.obecnosci[n],i&&!y&&N&&Ye(l)&&A.zadania.push({id:"z"+ae(),t:`Sprawd\u017A rodzaj nieobecno\u015Bci: ${Q(e)}, ${L(n)}`,d:"Nauczyciel dopisa\u0142: \u201E"+O+"\u201D",cel:"obecnosc",zrobione:null,zrodlo:"dziennik"})}),o()},I=C=>{if(v(C)){if(C==="u"){w("u");return}if(i){w(C);return}x(C)}},m=async()=>{await ze(C=>{let E=C.obecnosci[n];E&&(delete E[e.id],Object.keys(E).length||delete C.obecnosci[n])}),o()},$=Ye(l)&&!y?`${Ae(xe[p.getMonth()])} jest zatwierdzony. Rodzaj nieobecno\u015Bci zmienia dyrektor \u2013 dopisz komentarz (np. \u201Emama wyja\u015Bni\u0142a\u201D), a sprawa trafi do jego \u201EDo zrobienia\u201D.`:Ye(l)?`${Ae(xe[p.getMonth()])} jest zatwierdzony. Mo\u017Cesz zmieni\u0107 rodzaj nieobecno\u015Bci (zg\u0142oszona / niezg\u0142oszona) \u2013 zmiana wp\u0142ynie na zwrot w nast\u0119pnym rachunku.`:`${Ae(xe[p.getMonth()])} jest zatwierdzony. Obecno\u015B\u0107 zmieni dyrektor po \u201EOtw\xF3rz ponownie\u201D. Komentarz mo\u017Cesz dopisa\u0107 zawsze.`;return c`<div class="zaslona" onClick=${C=>{C.target===C.currentTarget&&o()}}>
    <div class="okno" style="max-width:440px;gap:16px" role="dialog" aria-modal="true" aria-label="Obecność i komentarz">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
        <div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:18px;font-weight:600">${Q(e)}</span><span style="font-size:13px;color:#5b6675">${We[p.getDay()]}, ${p.getDate()} ${Oe[p.getMonth()]} ${p.getFullYear()}</span></div>
        <button type="button" class="usun-x" style="width:44px;height:44px;margin:-8px -8px 0 0;background:transparent;font-size:22px" aria-label="Zamknij" onClick=${o}>×</button>
      </div>
      <div class="siatka2" style="gap:8px">
        ${[["o","Obecny"],["","Brak wpisu"],["n","Nieobecny \xB7 zg\u0142oszona"],["u","Nieobecny \xB7 niezg\u0142oszona"]].map(([C,E])=>{let O=v(C),N=C==="o"?{background:Rt,borderRadius:"5px",width:"16px",height:"16px"}:C===""?{background:"#fff",boxShadow:"inset 0 0 0 2px #b9c1ca",borderRadius:"5px",width:"16px",height:"16px"}:{background:C==="u"?"#fff":$e,boxShadow:"inset 0 0 0 2.5px "+$e,borderRadius:"50%",width:"14px",height:"14px"};return c`<button type="button" class=${"dz-status"+(u===C?" akt":"")} aria-disabled=${!O} style=${{opacity:O||u===C?1:.4,cursor:O?"pointer":"default"}} onClick=${()=>I(C)}><span style=${Object.assign({display:"block",flexShrink:0},N)}></span>${E}</button>`})}
      </div>
      <span style="font-size:12px;color:#4b5563;margin-top:-4px">Termin zgłoszenia: do ${d.zgloszenie.godz} ${d.zgloszenie.dzien==="pop"?"dnia poprzedniego":"tego samego dnia"}. Zwrot za wyżywienie przysługuje tylko za zgłoszone nieobecności.</span>
      ${i&&c`<div class="dz-blok">${U.klodka(16)}<span>${$}</span></div>`}
      <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;color:#5b6675">${_?"Komentarz \u2013 wymagany: dlaczego bez zwrotu?":"Komentarz"}
        <textarea rows="3" value=${r} onInput=${C=>k(C.target.value)} style=${{minHeight:"84px",padding:"10px 12px",borderRadius:"12px",boxShadow:b?"inset 0 0 0 2px "+$e:"none"}}></textarea>
      </label>
      ${s&&s.po&&c`<span style="margin-top:-8px;font-size:12px;color:#5b6675">Zmieniono ${L(s.po).slice(0,5)}, po zatwierdzeniu</span>`}
      <div style="display:flex;justify-content:flex-end;align-items:center;gap:10px">
        ${!i&&s&&c`<button type="button" class="btn" style="background:transparent;color:#b4521f;font-weight:400" onClick=${m}>Wyczyść wpis</button>`}
        <button type="button" class="btn nieb" style="padding:0 22px" disabled=${b} onClick=${()=>x()}>Zapisz</button>
      </div>
      <span style="font-size:12px;color:#5b6675">${_?"Nieobecno\u015B\u0107 niezg\u0142oszona wymaga komentarza \u2013 wpisz pow\xF3d i naci\u015Bnij \u201EZapisz\u201D.":i?"Zmiany zapisz przyciskiem \u201EZapisz\u201D.":"Wybranie stanu od razu zapisuje i zamyka okno."}</span>
    </div>
  </div>`}function xa({meta:t,zakladki:e}){let[n,a]=P(""),[i,o]=P(""),[s,l]=P(""),[u,w]=P(""),r=async()=>{if(!/^\d{4}$/.test(n)){l("PIN musi mie\u0107 4 cyfry");return}if(n!==i){l("PIN-y si\u0119 r\xF3\u017Cni\u0105");return}let y=ae(),p=yt();await Ue(d=>{d.dostep={pin:Pe(n,y),sol:y,kod:Pe(p.replace("-",""),y)}}),a(""),o(""),l(""),w(p),B("PIN zmieniony")},k=async()=>{let y=yt();await Ue(p=>{p.dostep.kod=Pe(y.replace("-",""),p.dostep.sol)}),w(y)};return c`<div class="glowna">
    <${me} maly="Ustawienia" tytul="PIN dyrektora">${e}<//>
    <div class="tresc">
      <div class="siatka3">
        <div class="karta">
          <span class="nag">Zmień PIN</span>
          <span class="opis">PIN chroni dane dzieci, rachunki i ustawienia. Nauczyciel loguje się bez PIN-u i widzi tylko dziennik.</span>
          <div class="siatka2" style="gap:8px">
            <label class="pole">Nowy PIN<input type="password" inputmode="numeric" maxlength="4" value=${n} onInput=${y=>a(y.target.value.replace(/\D/g,""))} /></label>
            <label class="pole">Powtórz PIN<input type="password" inputmode="numeric" maxlength="4" value=${i} onInput=${y=>o(y.target.value.replace(/\D/g,""))} /></label>
          </div>
          ${s&&c`<span style="font-size:13px;color:#d94848">${s}</span>`}
          <button type="button" class="btn nieb" onClick=${r}>Zapisz nowy PIN</button>
        </div>
        <div class="karta">
          <span class="nag">Kod odzyskiwania</span>
          <span class="opis">Pozwala ustawić nowy PIN, gdy zapomnisz obecnego. Po zmianie PIN-u powstaje nowy kod – stary przestaje działać.</span>
          ${u?c`<div style="display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:12px;background:#f8f9fa">
              <span class="male">Nowy kod – zapisz go teraz, nie pokażę go ponownie</span>
              <span style="font-size:26px;font-weight:700;letter-spacing:3px">${u}</span>
            </div>`:c`<button type="button" class="btn" onClick=${k}>Utwórz nowy kod odzyskiwania</button>`}
        </div>
        <div class="karta">
          <span class="nag">Wylogowanie</span>
          <span class="opis">Dyrektor jest wylogowywany automatycznie po 5 minutach bez dotykania ekranu. Nauczyciel nie jest wylogowywany.</span>
        </div>
      </div>
    </div>
  </div>`}var $n=[["karnet","Karnet (czesne)","Co miesi\u0105c"],["wyzywienie","Wy\u017Cywienie","Stawka dzienna \xB7 z g\xF3ry za dni pracuj\u0105ce, zwrot za zg\u0142oszone nieobecno\u015Bci"],["wpisowe","Wpisowe","100% przy przyj\u0119ciu \xB7 po roku druga wp\u0142ata 50%"],["ogrzewanie","Ogrzewanie","W zaznaczonych miesi\u0105cach"],["soki","Soki","Za ka\u017Cd\u0105 \u015Brod\u0119 w miesi\u0105cu"],["przyroda","Przyroda","Co miesi\u0105c"],["inne","Inne","Co miesi\u0105c"]];function Da(t){let e=ue(t.ustawienia),n={};return $n.forEach(([a])=>{n[a]=dn(e.cennik[a])}),{dane:e.dane,logo:e.logo,ceny:n,dodatkowe:(e.cennikDodatkowe||[]).map(a=>({id:a.id,nazwa:a.nazwa,kwota:dn(a.kwota)})),ogrzewanie:e.ogrzewanie.slice(),termin:String(e.terminDni),godz:e.zgloszenie.godz,dzien:e.zgloszenie.dzien,temat:e.email.temat,tresc:e.email.tresc,grupa:t.grupy[0].nazwa}}function fi(t){return new Promise((e,n)=>{let a=new FileReader;a.onload=()=>{let i=new Image;i.onload=()=>{let s=Math.min(1,800/Math.max(i.width,i.height)),l=document.createElement("canvas");l.width=Math.round(i.width*s),l.height=Math.round(i.height*s);let u=l.getContext("2d"),w=/jpe?g/i.test(t.type);w&&(u.fillStyle="#fff",u.fillRect(0,0,l.width,l.height)),u.drawImage(i,0,0,l.width,l.height),e(w?l.toDataURL("image/jpeg",.9):l.toDataURL("image/png"))},i.onerror=()=>n(new Error("Nie uda\u0142o si\u0119 odczyta\u0107 obrazka")),i.src=a.result},a.onerror=()=>n(a.error),a.readAsDataURL(t)})}function mi({stan:t}){let[e,n]=P(()=>Da(t)),[a,i]=P(!1),[o,s]=P(!1),[l,u]=P({});fe.czy=a;let w=d=>{let _=ue(e);d(_),n(_),i(!0),s(!1)},r=d=>_=>{let b=_.target.value;w(v=>{v.dane[d]=b})},k=d=>_=>{let b=_.target.value;w(v=>{v[d]=b})},y=async()=>{let d={},_={};$n.forEach(([m])=>{let $=un(e.ceny[m]);Number.isNaN($)||$<0?d[m]=!0:_[m]=$});let b=e.dodatkowe.map(m=>({id:m.id,nazwa:m.nazwa.trim(),kwota:un(m.kwota)}));b.forEach(m=>{(Number.isNaN(m.kwota)||m.kwota<0)&&(d[m.id]=!0),m.nazwa||(d["n"+m.id]=!0)});let v=parseInt(e.termin,10);if(v>=0&&v<=60||(d.termin=!0),/^\d{1,2}:\d{2}$/.test(e.godz.trim())||(d.godz=!0),Object.keys(d).length){u(d),B("Popraw zaznaczone pola");return}u({});let I=JSON.stringify([t.ustawienia.cennik,t.ustawienia.cennikDodatkowe])!==JSON.stringify([_,b]);await ze(m=>{let $=m.ustawienia;$.dane=Object.assign({},e.dane),$.logo=e.logo,$.cennik=_,$.cennikDodatkowe=b,$.ogrzewanie=e.ogrzewanie.slice().sort((C,E)=>C-E),$.terminDni=v,$.zgloszenie={godz:e.godz.trim(),dzien:e.dzien},$.email={temat:e.temat,tresc:e.tresc},m.grupy[0].nazwa=e.grupa.trim()||m.grupy[0].nazwa},I?"Przed zmian\u0105 cennika":"Przed zmian\u0105 ustawie\u0144"),i(!1),s(!0)},p=async()=>{let d=await ut("image/png,image/jpeg,image/webp");if(d)try{let _=await fi(d);w(b=>{b.logo=_})}catch(_){B(_.message)}};return c`<div class="glowna">
    <${me} maly="Ustawienia" tytul="Dane przedszkola i cennik" prawa=${c`<div style="display:flex;gap:8px">
      ${a&&c`<button type="button" class="btn" style="background:#3d434b;color:#c3c9d0;font-weight:500" onClick=${()=>{n(Da(t)),i(!1),u({})}}>Cofnij zmiany</button>`}
      <button type="button" class=${"btn "+(o&&!a?"ziel":"nieb")} style="padding:0 22px" onClick=${y}>${o&&!a?"Zapisano \u2713":"Zapisz"}</button></div>`}>
      ${Ft}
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
            <span class="logo-pod">${e.logo?c`<img src=${e.logo} alt="Logo" />`:U.slonce(30)}</span>
            <div style="display:flex;flex-direction:column;gap:6px">
              <span class="male" style="font-size:12px">Logo na rachunku i ekranie startowym</span>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn link" onClick=${p}>${e.logo?"Zmie\u0144 logo":"Wybierz plik z logo"}</button>
                ${e.logo&&c`<button type="button" class="btn link" style="color:#5b6675" onClick=${()=>w(d=>{d.logo=null})}>Usuń</button>`}
              </div>
            </div>
          </div>
          <label class="pole">Nazwa grupy<input value=${e.grupa} onInput=${k("grupa")} /></label>
        </div>

        <div class="karta" style="gap:6px">
          <span class="nag">Cennik</span>
          ${$n.map(([d,_,b])=>c`<div class="cennik-wiersz">
            <div class="n"><b>${_}</b><span class="male">${b}</span></div>
            <div class="kwota"><input class=${l[d]?"blad":""} aria-label=${_+" \u2013 kwota"} value=${e.ceny[d]} placeholder="0,00" inputmode="decimal" onInput=${v=>{let x=v.target.value;w(I=>{I.ceny[d]=x})}} /><span>zł</span></div>
          </div>`)}
          ${e.dodatkowe.map((d,_)=>c`<div class="cennik-wiersz">
            <div class="n"><input class=${l["n"+d.id]?"blad":""} aria-label="Nazwa pozycji" value=${d.nazwa} placeholder="Nazwa pozycji" onInput=${b=>{let v=b.target.value;w(x=>{x.dodatkowe[_].nazwa=v})}} /><span class="male">Co miesiąc</span></div>
            <div class="kwota"><input class=${l[d.id]?"blad":""} aria-label="Kwota" value=${d.kwota} placeholder="0,00" inputmode="decimal" onInput=${b=>{let v=b.target.value;w(x=>{x.dodatkowe[_].kwota=v})}} /><span>zł</span></div>
            <button type="button" class="usun-x" aria-label="Usuń pozycję" onClick=${()=>w(b=>{b.dodatkowe.splice(_,1)})}>×</button>
          </div>`)}
          <button type="button" class="btn link" onClick=${()=>w(d=>{d.dodatkowe.push({id:"p"+ae(),nazwa:"",kwota:""})})}>+ Dodaj pozycję</button>
        </div>

        <div class="kol">
          <div class="karta">
            <div class="nagw"><span class="nag" style="font-size:14px;font-weight:600">Ogrzewanie</span><span class="male">${e.ogrzewanie.length} z 12 miesięcy</span></div>
            <span class="opis">Zaznacz miesiące, w których do rachunku dolicza się ogrzewanie.</span>
            <div class="miesiace">${na.map((d,_)=>{let b=e.ogrzewanie.includes(_+1);return c`<button type="button" class=${b?"akt":""} aria-pressed=${b} onClick=${()=>w(v=>{v.ogrzewanie=b?v.ogrzewanie.filter(x=>x!==_+1):v.ogrzewanie.concat([_+1])})}>${d}</button>`})}</div>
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
              <${et} opcje=${[["pop","dnia poprzedniego"],["ten","tego samego dnia"]]} wartosc=${e.dzien} onWybierz=${d=>w(_=>{_.dzien=d})} />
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
  </div>`}var Ft=null;function Pa({stan:t,meta:e,zakladka:n,onZakladka:a,onIdz:i}){return Ft=c`<div class="zakladki" role="tablist" aria-label="Ustawienia">
    ${[["dane","Dane przedszkola i cennik"],["kopia","Kopia zapasowa"],["dostep","PIN dyrektora"]].map(([o,s],l)=>c`
      ${l>0&&c`<span class="kreska" aria-hidden="true"></span>`}
      <button type="button" role="tab" aria-selected=${n===o} class=${n===o?"akt":""} onClick=${()=>a(o)}>${s}</button>`)}
  </div>`,n==="kopia"?c`<${wa} stan=${t} meta=${e} zakladki=${Ft} onIdz=${i} />`:n==="dostep"?c`<${xa} meta=${e} zakladki=${Ft} />`:c`<${mi} stan=${t} />`}var gi=300*1e3,bi=(t,e)=>{try{let n=localStorage.getItem(t);return n===null?e:JSON.parse(n)}catch{return e}},hi=(t,e)=>{try{localStorage.setItem(t,JSON.stringify(e))}catch{}};function _i(){let{stan:t,meta:e,blad:n}=ca(),[a,i]=P(null),[o,s]=P("panel"),[l,u]=P("dane"),[w,r]=P(()=>bi("hk-menu-zwiniete",!0)),[k,y]=P(null),p=Jn(Date.now());je(()=>{if(a!=="dyrektor")return;let m=()=>{p.current=Date.now()},$=["pointerdown","keydown","touchstart","wheel"];$.forEach(E=>window.addEventListener(E,m,{passive:!0})),p.current=Date.now();let C=setInterval(()=>{Date.now()-p.current>gi&&(fe.czy=!1,y(null),i(null))},1e4);return()=>{$.forEach(E=>window.removeEventListener(E,m)),clearInterval(C)}},[a]);let d=m=>{fe.czy?y(()=>m):m()},_=m=>d(()=>{fe.czy=!1,m==="kopia"?(s("ustawienia"),u("kopia")):m==="ustawienia"?(s("ustawienia"),u("dane")):s(m)}),b=()=>d(()=>{fe.czy=!1,i(null)}),v=m=>{i(m),s(m==="nauczyciel"?"obecnosc":"panel"),u("dane")};if(!a)return c`<${pa} meta=${e} logo=${t.ustawienia.logo} onZaloguj=${v} /><${rn} />`;let x=ft(e),I;return a==="nauczyciel"||o==="obecnosc"?I=c`<${ja} stan=${t} rola=${a} />`:o==="panel"?I=c`<${fa} stan=${t} meta=${e} onIdz=${_} />`:o==="dzieci"?I=c`<${ma} stan=${t} />`:o==="ustawienia"?I=c`<${Pa} stan=${t} meta=${e} zakladka=${l} onZakladka=${m=>d(()=>{fe.czy=!1,u(m)})} onIdz=${_} />`:o==="rachunki"?I=c`<${Tt} tytul="Rachunki" ikona=${c`<span style="color:#f59e9e">${U.rachunki(48)}</span>`} opis="Przygotowanie rachunków, PDF, wysyłka przez Gmail i korekty – kolejny etap. Rachunki ze starej wersji są zapisane jako archiwum." />`:o==="notatki"?I=c`<${Tt} tytul="Notatki" ikona=${c`<span style="color:#7fd6d6">${U.notatki(48)}</span>`} opis="Notatki z przypomnieniami – w dalszej kolejności." />`:I=c`<${Tt} tytul="Raporty" ikona=${c`<span style="color:#f5d76e">${U.raporty(48)}</span>`} opis="Raporty finansowe, frekwencja i zestawienia dla księgowej – w dalszej kolejności." />`,c`<div class="uklad">
    <${da} rola=${a} aktywny=${a==="nauczyciel"?"obecnosc":o} zwiniete=${w} logo=${t.ustawienia.logo}
      onZwin=${()=>{r(!w),hi("hk-menu-zwiniete",!w)}} onIdz=${_} onWyloguj=${b} kopia=${x} />
    ${I}
  </div>
  ${n&&c`<div class="bladzapisu">Nie udało się zapisać danych na tablecie: ${n}</div>`}
  ${k&&c`<${se} etykieta="Niezapisane zmiany" onZamknij=${()=>y(null)}>
    <h2>Masz niezapisane zmiany</h2>
    <p>Jeśli wyjdziesz teraz, zmiany na tym ekranie przepadną.</p>
    <div class="przyciski">
      <button type="button" class="btn nieb" onClick=${()=>y(null)}>Zostań i zapisz</button>
      <button type="button" class="btn" style="font-weight:400" onClick=${()=>{let m=k;y(null),fe.czy=!1,m()}}>Wyjdź bez zapisywania</button>
    </div>
  <//>`}
  <${rn} />`}async function $i(){let t=document.getElementById("app");try{await sa(),Kn(c`<${_i} />`,t)}catch(e){t.innerHTML='<div style="padding:40px;font-family:Poppins,sans-serif"><h2>Nie uda\u0142o si\u0119 uruchomi\u0107 aplikacji</h2><p>'+String(e&&e.message||e)+"</p><p>Sprawd\u017A, czy przegl\u0105darka pozwala zapisywa\u0107 dane (tryb incognito ich nie zapisuje).</p></div>"}"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("sw.js").catch(()=>{})}$i();})();
