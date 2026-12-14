(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={archer:[0,0,0],cannon:[0,0,0],frost:[0,1,2],storm:[0,3,4],venom:[1,4,8],solar:[3,6,10],quake:[5,7,10],rune:[6,8,10],prism:[9,12,15],chrono:[14,17,20],moon:[18,21,24],salute:[22,26,29],grove:[2,5,9],gale:[11,15,19],bell:[25,28,32],tide:[33,37,41],wisp:[42,46,50],lotus:[51,56,61],phoenix:[62,68,74],void:[75,83,90]},t=(t,n,r=!1)=>r?3:e[t].filter(e=>e<=n).length,n=Object.keys(e).sort((t,n)=>e[t][0]-e[n][0]);function r(t){return Object.entries(e).flatMap(([e,n])=>{let r=n.indexOf(t);return r<0?[]:[{type:e,rank:r+1}]})}var i={grove:{name:`Терн`,cost:100,range:3.25,damage:21,delay:1.08,color:`#87ed67`,desc:`Семя опутывает цель корнями и замедляет её на 70% на 1 с`},gale:{name:`Вихрь`,cost:125,range:3.78,damage:33,delay:1.28,color:`#76faff`,desc:`Серпы ветра задевают врагов на 3 единицы пути позади цели с силой 65%`},bell:{name:`Звон`,cost:130,range:3.66,damage:41,delay:1.42,color:`#ffd05c`,desc:`Звуковая волна бьёт цель и врагов в кольце на расстоянии от 0,8 до 2,3 от неё`},tide:{name:`Прилив`,cost:145,range:4.1,damage:38,delay:1.2,color:`#62bbff`,desc:`Волна наносит двойной урон на последней трети пути к замку`},wisp:{name:`Огонёк`,cost:140,range:3.8,damage:26,delay:.88,color:`#83ffce`,desc:`Дух летит к самому быстрому врагу. Попадание ускоряет возврат метеорита на 0,35 с`},lotus:{name:`Лотос`,cost:160,range:3.6,damage:36,delay:1.02,color:`#ff8ad4`,desc:`Лепестки наносят ещё 40% урона за каждый эффект на цели — яд, холод или метку`},phoenix:{name:`Феникс`,cost:185,range:4.22,damage:66,delay:1.57,color:`#ff8250`,desc:`Ищет раненых. Если цель погибла, вспышка наносит 120% урона в радиусе 1,9`},void:{name:`Бездна`,cost:205,range:4.45,damage:65,delay:1.84,color:`#cf91ff`,desc:`Ищет самого живучего. Сфера отнимает дополнительно 5% текущего здоровья, не больше базового урона`}},a={grove:[[`Чаща`,`Корни замедляют и соседей в радиусе 1,65`],[`Колючки`,`Тройной урон уже замедленной цели`]],gale:[[`Шквал`,`След ветра тянется на 5,5 вдоль дороги`],[`Смерч`,`Отбрасывает главную цель на 1,2. Для вожака — 0,3. Откат раз в 3 с`]],bell:[[`Хор`,`Волна заполняет всё кольцо, включая центр`],[`Набат`,`За каждого врага в кольце цель получает ещё 35% урона, до +140%`]],tide:[[`Пена`,`Прилив начинается уже на середине пути`],[`Цунами`,`В конце пути бьёт и соседей в радиусе 1,65`]],wisp:[[`Комета`,`Попадание возвращает 0,8 с перезарядки`],[`Погоня`,`Двойной урон лисам и колдунам`]],lotus:[[`Цветение`,`Лепестки задевают до трёх соседних целей с силой 60%`],[`Нектар`,`Бонус за каждый эффект растёт с 40% до 80%`]],phoenix:[[`Пепел`,`Вспышка охватывает радиус 2,8`],[`Возрождение`,`При выжившей цели соседи получают 60% урона`]],void:[[`Горизонт`,`Предел дополнительного урона повышен до 200%`],[`Затмение`,`Передаёт половину силы удара двум ближайшим врагам`]]},o={grove:.34,gale:.26,bell:.31,tide:.4,wisp:.29,lotus:.43,phoenix:.49,void:.52},s=e=>Object.hasOwn(i,e);function c(e,t){let{type:n,target:r,damage:i,mod:a}=t,o=(e,t)=>(e.x-r.x)**2+(e.z-r.z)**2<=t*t,s=e.enemies.filter(e=>e!==r&&e.hp>0),c=(n,i)=>{n!==r&&t.chain.push(n),e.hurt(n,i)},l=(e,t)=>s.filter(e=>o(e,t)).sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z)).slice(0,e);switch(n){case`grove`:if(c(r,i*(a===2&&r.slow>0?3:1)),e.slow(r,1,!0),a===1)for(let n of s)o(n,1.65)&&(e.slow(n,1,!0),t.chain.push(n));break;case`gale`:for(let e of s)e.d<=r.d&&r.d-e.d<=(a===1?5.5:3)&&c(e,i*.65);c(r,i),a===2&&r.hp>0&&r.rewind<=0&&(r.rewind=3,r.d=Math.max(0,r.d-(r.type===`boss`?.3:1.2)),[r.x,r.z]=e.road.at(r.d));break;case`bell`:for(let e of s)o(e,2.3)&&(a===1||!o(e,.8))&&c(e,i);c(r,i*(1+(a===2?.35*Math.min(4,t.chain.length-1):0)));break;case`tide`:{let t=r.d>=(e.road.len-.55)*(a===1?.5:2/3);if(c(r,i*(t?2:1)),t&&a===2)for(let e of s)o(e,1.65)&&c(e,i);break}case`wisp`:r.hp>0&&(e.cooldown=Math.max(0,e.cooldown-(a===1?.8:.35))),c(r,i*(a===2&&[`runner`,`mage`].includes(r.type)?2:1));break;case`lotus`:{let e=e=>1+(Number(e.poison>0)+Number(e.slow>0)+Number(e.mark>0))*(a===2?.8:.4);if(c(r,i*e(r)),a===1)for(let t of l(3,2))c(t,i*.6*e(t));break}case`phoenix`:if(c(r,i),r.hp<=0||a===2)for(let e of s)o(e,a===1?2.8:1.9)&&c(e,i*(r.hp<=0?1.2:.6));break;case`void`:{let e=i+Math.min(i*(a===1?2:1),Math.max(0,r.hp)*.05);if(c(r,e),a===2)for(let t of l(2,2.6))c(t,e*.5);break}}}var l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,ee=1022,M=1023,te=1026,N=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,ce=33777,le=33778,P=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,Me=37819,Ne=37820,Pe=37821,F=36492,Fe=36494,Ie=36495,Le=36283,I=36284,Re=36285,L=36286,R=2300,ze=2301,Be=2302,Ve=2303,He=2400,Ue=2401,We=2402,Ge=3200,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in rt||(rt[t]=!0,z(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=1234567,ft=Math.PI/180,pt=180/Math.PI;function mt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function ht(e,t){return(e%t+t)%t}function gt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function _t(e,t,n){return e===t?0:(n-e)/(t-e)}function vt(e,t,n){return(1-n)*e+n*t}function yt(e,t,n,r){return vt(e,t,1-Math.exp(-n*r))}function bt(e,t=1){return t-Math.abs(ht(e,t*2)-t)}function xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function St(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ct(e,t){return e+Math.floor(Math.random()*(t-e+1))}function wt(e,t){return e+Math.random()*(t-e)}function Tt(e){return e*(.5-Math.random())}function Et(e){e!==void 0&&(dt=e);let t=dt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dt(e){return e*ft}function Ot(e){return e*pt}function kt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function At(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function jt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Mt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Nt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pt(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ft(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var It={DEG2RAD:ft,RAD2DEG:pt,generateUUID:mt,clamp:V,euclideanModulo:ht,mapLinear:gt,inverseLerp:_t,lerp:vt,damp:yt,pingpong:bt,smoothstep:xt,smootherstep:St,randInt:Ct,randFloat:wt,randFloatSpread:Tt,seededRandom:Et,degToRad:Dt,radToDeg:Ot,isPowerOfTwo:kt,ceilPowerOfTwo:At,floorPowerOfTwo:jt,setQuaternionFromProperEuler:Mt,normalize:Ft,denormalize:Pt},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rt.copy(this).projectOnVector(e),this.sub(Rt)}reflect(e){return this.sub(Rt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rt=new U,zt=new Lt,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Bt.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Bt.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Bt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bt=new W,Vt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ht=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ut(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Gt(e.r),e.g=Gt(e.g),e.b=Gt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Kt(e.r),e.g=Kt(e.g),e.b=Kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:Vt,fromXYZ:Ht,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Vt,fromXYZ:Ht,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var Wt=Ut();function Gt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var qt,Jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qt===void 0&&(qt=tt(`canvas`)),qt.width=e.width,qt.height=e.height;let t=qt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=qt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Gt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Gt(t[e]/255)*255):t[e]=Gt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Yt=0,Xt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=mt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Zt(r[t].image)):e.push(Zt(r[t]))}else e=Zt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Zt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Qt=0,$t=new U,en=class e extends lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qt++}),this.uuid=mt(),this.name=``,this.source=new Xt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($t).x}get height(){return this.source.getSize($t).y}get depth(){return this.source.getSize($t).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null,en.DEFAULT_MAPPING=300,en.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nn=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new en({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Xt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rn=class extends nn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},an=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},on=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cn.setFromMatrixColumn(e,0).length(),i=1/cn.setFromMatrixColumn(e,1).length(),a=1/cn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(un,e,dn)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fn.crossVectors(n,mn),fn.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fn.crossVectors(n,mn)),fn.normalize(),pn.crossVectors(mn,fn),r[0]=fn.x,r[4]=pn.x,r[8]=mn.x,r[1]=fn.y,r[5]=pn.y,r[9]=mn.y,r[2]=fn.z,r[6]=pn.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cn.set(r[0],r[1],r[2]).length(),o=cn.set(r[4],r[5],r[6]).length(),s=cn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ln.copy(this);let c=1/a,l=1/o,u=1/s;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=l,ln.elements[5]*=l,ln.elements[6]*=l,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,t.setFromRotationMatrix(ln),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cn=new U,ln=new sn,un=new U(0,0,0),dn=new U(1,1,1),fn=new U,pn=new U,mn=new U,hn=new sn,gn=new Lt,_n=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gn.setFromEuler(this),this.setFromQuaternion(gn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER=`XYZ`;var vn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yn=0,bn=new U,xn=new Lt,Sn=new sn,Cn=new U,wn=new U,Tn=new U,En=new Lt,Dn=new U(1,0,0),On=new U(0,1,0),kn=new U(0,0,1),An={type:`added`},jn={type:`removed`},Mn={type:`childadded`,child:null},Nn={type:`childremoved`,child:null},Pn=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=mt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new _n,r=new Lt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sn},normalMatrix:{value:new W}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.multiply(xn),this}rotateOnWorldAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.premultiply(xn),this}rotateX(e){return this.rotateOnAxis(Dn,e)}rotateY(e){return this.rotateOnAxis(On,e)}rotateZ(e){return this.rotateOnAxis(kn,e)}translateOnAxis(e,t){return bn.copy(e).applyQuaternion(this.quaternion),this.position.add(bn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dn,e)}translateY(e){return this.translateOnAxis(On,e)}translateZ(e){return this.translateOnAxis(kn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cn.copy(e):Cn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(wn,Cn,this.up):Sn.lookAt(Cn,wn,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),xn.setFromRotationMatrix(Sn),this.quaternion.premultiply(xn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,e,Tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,En,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Pn.DEFAULT_UP=new U(0,1,0),Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},In={type:`move`},Ln=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(In)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},zn={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function Vn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Wt.workingColorSpace){if(e=ht(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Vn(i,r,e+1/3),this.g=Vn(i,r,e),this.b=Vn(i,r,e-1/3)}return Wt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Rn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gt(e.r),this.g=Gt(e.g),this.b=Gt(e.b),this}copyLinearToSRGB(e){return this.r=Kt(e.r),this.g=Kt(e.g),this.b=Kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return Wt.workingToColorSpace(Hn.copy(this),e),Math.round(V(Hn.r*255,0,255))*65536+Math.round(V(Hn.g*255,0,255))*256+Math.round(V(Hn.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,r=Hn.g,i=Hn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ke){Wt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,r=Hn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Bn);let n=vt(zn.h,Bn.h,t),r=vt(zn.s,Bn.s,t),i=vt(zn.l,Bn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new G;G.NAMES=Rn;var Un=class extends Pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new U,Gn=new U,Kn=new U,qn=new U,Jn=new U,Yn=new U,Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new tn,tr=new tn,nr=new tn,rr=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wn.subVectors(e,t),r.cross(Wn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Wn.subVectors(r,t),Gn.subVectors(n,t),Kn.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(Gn),s=Wn.dot(Kn),c=Gn.dot(Gn),l=Gn.dot(Kn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,qn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,qn.x),s.addScaledVector(a,qn.y),s.addScaledVector(o,qn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return er.setScalar(0),tr.setScalar(0),nr.setScalar(0),er.fromBufferAttribute(e,t),tr.fromBufferAttribute(e,n),nr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(er,i.x),a.addScaledVector(tr,i.y),a.addScaledVector(nr,i.z),a}static isFrontFacing(e,t,n,r){return Wn.subVectors(n,t),Gn.subVectors(e,t),Wn.cross(Gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Wn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Jn.subVectors(r,n),Yn.subVectors(i,n),Zn.subVectors(e,n);let s=Jn.dot(Zn),c=Yn.dot(Zn);if(s<=0&&c<=0)return t.copy(n);Qn.subVectors(e,r);let l=Jn.dot(Qn),u=Yn.dot(Qn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Jn,a);$n.subVectors(e,i);let f=Jn.dot($n),p=Yn.dot($n);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Xn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Xn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Jn,a).addScaledVector(Yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ir=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,or):or.fromBufferAttribute(r,t),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),hr.subVectors(this.max,mr),cr.subVectors(e.a,mr),lr.subVectors(e.b,mr),ur.subVectors(e.c,mr),dr.subVectors(lr,cr),fr.subVectors(ur,lr),pr.subVectors(cr,ur);let t=[0,-dr.z,dr.y,0,-fr.z,fr.y,0,-pr.z,pr.y,dr.z,0,-dr.x,fr.z,0,-fr.x,pr.z,0,-pr.x,-dr.y,dr.x,0,-fr.y,fr.x,0,-pr.y,pr.x,0];return!vr(t,cr,lr,ur,hr)||(t=[1,0,0,0,1,0,0,0,1],!vr(t,cr,lr,ur,hr))?!1:(gr.crossVectors(dr,fr),t=[gr.x,gr.y,gr.z],vr(t,cr,lr,ur,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new U,new U,new U,new U,new U,new U,new U,new U],or=new U,sr=new ir,cr=new U,lr=new U,ur=new U,dr=new U,fr=new U,pr=new U,mr=new U,hr=new U,gr=new U,_r=new U;function vr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_r.fromArray(e,a);let o=i.x*Math.abs(_r.x)+i.y*Math.abs(_r.y)+i.z*Math.abs(_r.z),s=t.dot(_r),c=n.dot(_r),l=r.dot(_r);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yr=new U,br=new H,xr=0,Sr=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:Nt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.array):Math.round(e*t)}},Cr=class extends Sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wr=class extends Sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Tr=class extends Sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Er=new ir,Dr=new U,Or=new U,kr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Dr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Or)),this.expandByPoint(Dr.copy(e.center).sub(Or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ar=0,jr=new sn,Mr=new Pn,Nr=new U,Pr=new ir,Fr=new ir,Ir=new U,Lr=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ar++}),this.uuid=mt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?wr:Cr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jr.makeRotationFromQuaternion(e),this.applyMatrix4(jr),this}rotateX(e){return jr.makeRotationX(e),this.applyMatrix4(jr),this}rotateY(e){return jr.makeRotationY(e),this.applyMatrix4(jr),this}rotateZ(e){return jr.makeRotationZ(e),this.applyMatrix4(jr),this}translate(e,t,n){return jr.makeTranslation(e,t,n),this.applyMatrix4(jr),this}scale(e,t,n){return jr.makeScale(e,t,n),this.applyMatrix4(jr),this}lookAt(e){return Mr.lookAt(e),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Tr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Pr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ir.addVectors(this.boundingBox.min,Pr.min),this.boundingBox.expandByPoint(Ir),Ir.addVectors(this.boundingBox.max,Pr.max),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(Pr.min),this.boundingBox.expandByPoint(Pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ir.addVectors(Pr.min,Fr.min),Pr.expandByPoint(Ir),Ir.addVectors(Pr.max,Fr.max),Pr.expandByPoint(Ir)):(Pr.expandByPoint(Fr.min),Pr.expandByPoint(Fr.max))}Pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ir.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ir));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ir.fromBufferAttribute(a,t),o&&(Nr.fromBufferAttribute(e,t),Ir.add(Nr)),r=Math.max(r,n.distanceToSquared(Ir))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ir.fromBufferAttribute(e,t),Ir.normalize(),e.setXYZ(t,Ir.x,Ir.y,Ir.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Rr=new U,zr=new U,Br=new W,Vr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rr.subVectors(n,t).cross(zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Rr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Br.getNormalMatrix(e),r=this.coplanarPoint(Rr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hr=0,Ur=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=mt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Wr=new U,Gr=new U,Kr=new U,qr=new U,Jr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wr.copy(this.origin).addScaledVector(this.direction,t),Wr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gr.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Gr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Kr),o=qr.dot(this.direction),s=-qr.dot(Kr),c=qr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gr).addScaledVector(Kr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wr.subVectors(e.center,this.origin);let n=Wr.dot(this.direction),r=Wr.dot(Wr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xr=new sn,Zr=new Jr,Qr=new kr,$r=new U,ei=new U,ti=new U,ni=new U,ri=new U,ii=new U,ai=new U,oi=new U,si=class extends Pn{constructor(e=new Lr,t=new Yr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ii.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ri.fromBufferAttribute(s,e),a?ii.addScaledVector(ri,r):ii.addScaledVector(ri.sub(t),r))}t.add(ii)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Zr.copy(e.ray).recast(e.near),Qr.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Qr,$r)===null||Zr.origin.distanceToSquared($r)>(e.far-e.near)**2)||(Xr.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(Xr),(n.boundingBox===null||Zr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=li(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=li(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=li(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=li(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ci(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;oi.copy(s),oi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(oi);return l<n.near||l>n.far?null:{distance:l,point:oi.clone(),object:e}}function li(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ei),e.getVertexPosition(c,ti),e.getVertexPosition(l,ni);let u=ci(e,t,n,r,ei,ti,ni,ai);if(u){let e=new U;rr.getBarycoord(ai,ei,ti,ni,e),i&&(u.uv=rr.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=rr.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=rr.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};rr.getNormal(ei,ti,ni,t.normal),u.face=t,u.barycoord=e}return u}var ui=class extends en{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},di=class extends Sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fi=new sn,pi=new sn,mi=[],hi=new ir,gi=new sn,_i=new si,vi=new kr,yi=class extends si{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fi),hi.copy(e.boundingBox).applyMatrix4(fi),this.boundingBox.union(hi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fi),vi.copy(e.boundingSphere).applyMatrix4(fi),this.boundingSphere.union(vi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_i.geometry=this.geometry,_i.material=this.material,_i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vi.copy(this.boundingSphere),vi.applyMatrix4(n),e.ray.intersectsSphere(vi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fi),pi.multiplyMatrices(n,fi),_i.matrixWorld=pi,_i.raycast(e,mi);for(let e=0,n=mi.length;e<n;e++){let n=mi[e];n.instanceId=i,n.object=this,t.push(n)}mi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(r*this.count),r,this.count,ne,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bi=new kr,xi=new H(.5,.5),Si=new U,Ci=class{constructor(e=new Vr,t=new Vr,n=new Vr,r=new Vr,i=new Vr,a=new Vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){return bi.center.set(0,0,0),bi.radius=.7071067811865476+xi.distanceTo(e.center),bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Si.x=r.normal.x>0?e.max.x:e.min.x,Si.y=r.normal.y>0?e.max.y:e.min.y,Si.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Si)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wi=new sn,Ti=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ci),n[e].setFromProjectionMatrix(wi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ci),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ei=class extends en{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends en{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oi=class extends en{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ki=class extends Oi{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ai=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ji=class e extends Lr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Tr(c,3)),this.setAttribute(`normal`,new Tr(l,3)),this.setAttribute(`uv`,new Tr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Mi=class e extends Lr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Tr(a,3)),this.setAttribute(`normal`,new Tr(o,3)),this.setAttribute(`uv`,new Tr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ni=class e extends Lr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Tr(u,3)),this.setAttribute(`normal`,new Tr(d,3)),this.setAttribute(`uv`,new Tr(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class e extends Lr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Tr(i,3)),this.setAttribute(`normal`,new Tr(i.slice(),3)),this.setAttribute(`uv`,new Tr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Fi=class e extends Pi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ii=class e extends Pi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Li=class e extends Lr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Tr(p,3)),this.setAttribute(`normal`,new Tr(m,3)),this.setAttribute(`uv`,new Tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ri=class e extends Lr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Tr(s,3)),this.setAttribute(`normal`,new Tr(c,3)),this.setAttribute(`uv`,new Tr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zi=class e extends Lr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Tr(c,3)),this.setAttribute(`normal`,new Tr(l,3)),this.setAttribute(`uv`,new Tr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Hi(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Hi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Vi(e){let t={};for(let n=0;n<e.length;n++){let r=Bi(e[n]);for(let e in r)t[e]=r[e]}return t}function Hi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ui(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Wi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Gi={clone:Bi,merge:Vi},Ki=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ki,this.fragmentShader=qi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Ui(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yi=class extends Ji{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Xi=class extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zi=class extends Ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qi=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ge,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$i=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ta(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var na=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ra=class extends na{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:He,endingEnd:He}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:i=e,o=2*t-n;break;case We:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ue:a=e,s=2*n-t;break;case We:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ia=class extends na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},aa=class extends na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},oa=class extends na{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=la(n,t,g,y,r);i[p]=sa(x,o,_,b,m)}return i}};function sa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ca(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function la(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ca(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ua=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ta(e.settings)&&(n.settings={inTangents:ea(e.settings.inTangents,Array),outTangents:ea(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case ze:t=this.InterpolantFactoryMethodLinear;break;case Be:t=this.InterpolantFactoryMethodSmooth;break;case Ve:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return ze;case this.InterpolantFactoryMethodSmooth:return Be;case this.InterpolantFactoryMethodBezier:return Ve}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ta(this.settings)&&(da(this.settings.inTangents,e),da(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ta(this.settings)&&(fa(this.settings.inTangents,e),fa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Be,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ta(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function da(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ua.prototype.ValueTypeName=``,ua.prototype.TimeBufferType=Float32Array,ua.prototype.ValueBufferType=Float32Array,ua.prototype.DefaultInterpolation=ze;var pa=class extends ua{constructor(e,t,n){super(e,t,n)}};pa.prototype.ValueTypeName=`bool`,pa.prototype.ValueBufferType=Array,pa.prototype.DefaultInterpolation=R,pa.prototype.InterpolantFactoryMethodLinear=void 0,pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends ua{constructor(e,t,n,r){super(e,t,n,r)}};ma.prototype.ValueTypeName=`color`;var ha=class extends ua{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName=`number`;var ga=class extends na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Lt.slerpFlat(i,0,a,c-o,a,c,s);return i}},_a=class extends ua{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName=`quaternion`,_a.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends ua{constructor(e,t,n){super(e,t,n)}};va.prototype.ValueTypeName=`string`,va.prototype.ValueBufferType=Array,va.prototype.DefaultInterpolation=R,va.prototype.InterpolantFactoryMethodLinear=void 0,va.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ua{constructor(e,t,n,r){super(e,t,n,r)}};ya.prototype.ValueTypeName=`vector`;var ba=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xa=class extends ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sa=new sn,Ca=new U,wa=new U,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ca.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ca),wa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sa,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ea=new U,Da=new Lt,Oa=new U,ka=class extends Pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Da,Oa),Oa.x===1&&Oa.y===1&&Oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Da,Oa.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ea,Da,Oa),Oa.x===1&&Oa.y===1&&Oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Da,Oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Aa=new U,ja=new H,Ma=new H,Na=class extends ka{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ft*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pt*2*Math.atan(Math.tan(ft*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Aa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Aa.x,Aa.y).multiplyScalar(-e/Aa.z),Aa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Aa.x,Aa.y).multiplyScalar(-e/Aa.z)}getViewSize(e,t){return this.getViewBounds(e,ja,Ma),t.subVectors(Ma,ja)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ft*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pa=class extends ka{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fa=class extends Ta{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Fa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},La=-90,Ra=1,za=class extends Pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Na(La,Ra,e,t);r.layers=this.layers,this.add(r);let i=new Na(La,Ra,e,t);i.layers=this.layers,this.add(i);let a=new Na(La,Ra,e,t);a.layers=this.layers,this.add(a);let o=new Na(La,Ra,e,t);o.layers=this.layers,this.add(o);let s=new Na(La,Ra,e,t);s.layers=this.layers,this.add(s);let c=new Na(La,Ra,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ba=class extends Na{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Va=`\\[\\]\\.:\\/`,Ha=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ua=`[^\\[\\]\\.:\\/]`,Wa=`[^`+Va.replace(`\\.`,``)+`]`,Ga=`((?:WC+[\\/:])*)`.replace(`WC`,Ua),Ka=`(WCOD+)?`.replace(`WCOD`,Wa),qa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ua),Ja=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ua),Ya=RegExp(`^`+Ga+Ka+qa+Ja+`$`),Xa=[`material`,`materials`,`bones`,`map`],Za=class{constructor(e,t,n){let r=n||Qa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qa=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ha,``)}static parseTrackName(e){let t=Ya.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Xa.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qa.Composite=Za,Qa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qa.prototype.GetterByBindingType=[Qa.prototype._getValue_direct,Qa.prototype._getValue_array,Qa.prototype._getValue_arrayElement,Qa.prototype._getValue_toArray],Qa.prototype.SetterByBindingTypeAndVersioning=[[Qa.prototype._setValue_direct,Qa.prototype._setValue_direct_setNeedsUpdate,Qa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qa.prototype._setValue_array,Qa.prototype._setValue_array_setNeedsUpdate,Qa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qa.prototype._setValue_arrayElement,Qa.prototype._setValue_arrayElement_setNeedsUpdate,Qa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qa.prototype._setValue_fromArray,Qa.prototype._setValue_fromArray_setNeedsUpdate,Qa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $a=new sn,eo=class{constructor(e,t,n=0,r=1/0){this.ray=new Jr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return $a.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($a),this}intersectObject(e,t=!0,n=[]){return no(e,this,n,t),n.sort(to),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)no(e[r],this,n,t);return n.sort(to),n}};function to(e,t){return e.distance-t.distance}function no(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)no(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function ro(e,t,n,r){let i=io(r);switch(n){case j:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case M:case oe:return e*t*4/i.components*i.byteLength;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case F:case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Le:case I:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Re:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function io(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ao(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function oo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},so={basic:{uniforms:Vi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Vi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Vi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Vi([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Vi([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Vi([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Vi([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Vi([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Vi([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Vi([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Vi([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Vi([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Vi([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};so.physical={uniforms:Vi([so.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var co={r:0,b:0,g:0},lo=new sn,uo=new W;uo.set(-1,0,0,0,1,0,0,0,1);function fo(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new si(new ji(1,1,1),new Ji({name:`BackgroundCubeMaterial`,uniforms:Bi(so.backgroundCube.uniforms),vertexShader:so.backgroundCube.vertexShader,fragmentShader:so.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uo),l.material.toneMapped=Wt.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new si(new Li(2,2),new Ji({name:`BackgroundMaterial`,uniforms:Bi(so.background.uniforms),vertexShader:so.background.vertexShader,fragmentShader:so.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(co,Wi(e)),n.buffers.color.setClear(co.r,co.g,co.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function po(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function mo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ho(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function go(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _o=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ei(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ji(5,5,5),i=new Ji({name:`CubemapFromEquirect`,uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new si(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new za(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vo=256,yo=3,bo=20,xo=256,So=16,Co=3,wo=new U,To=new G,Eo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new za(1,10,null),this._boxMesh=new si(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(To));let h=new za(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=No(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vo,jt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?vo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Do(e,!1,!1),n=Math.log2(e)-yo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=No()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ko(),this._integrationMaterial=Ao());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/So);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Co)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(xo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Do(e,t,n){return new _o(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:qe,depthBuffer:n})}function Oo(e,t,n){return new Ji({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ko(){return Oo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ao(){return Oo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:So}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jo(){return Oo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Mo(){return Oo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function No(){return Oo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Po(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new _o(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Eo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Eo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Fo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Io(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wr:Cr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Lo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ro(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function zo(e,t,n){let r=new WeakMap,i=new tn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new an(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Bo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Vo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ho(e,t,n,r,i,a){let o=new rn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Lr;u.setAttribute(`position`,new Tr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Tr([0,2,0,0,2,0],2));let d=new Yi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new si(u,d),p=new Pa(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rn(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new rn(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Oi(t,n),a===!0&&(l.format=N,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Wt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Vo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Uo=new en,Wo=new Oi(1,1),Go=new ki(1),Ko=new an,qo=new on,Jo=new Ei,Yo=[],Xo=[],Zo=new Float32Array(16),Qo=new Float32Array(9),$o=new Float32Array(4);function es(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Yo[i];if(a===void 0&&(a=new Float32Array(i),Yo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ts(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ns(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function rs(e,t){let n=Xo[t];n===void 0&&(n=new Int32Array(t),Xo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function is(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function as(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ts(n,t))return;e.uniform2fv(this.addr,t),ns(n,t)}}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ts(n,t))return;e.uniform3fv(this.addr,t),ns(n,t)}}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ts(n,t))return;e.uniform4fv(this.addr,t),ns(n,t)}}function cs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ts(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ns(n,t)}else{if(ts(n,r))return;$o.set(r),e.uniformMatrix2fv(this.addr,!1,$o),ns(n,r)}}function ls(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ts(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ns(n,t)}else{if(ts(n,r))return;Qo.set(r),e.uniformMatrix3fv(this.addr,!1,Qo),ns(n,r)}}function us(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ts(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ns(n,t)}else{if(ts(n,r))return;Zo.set(r),e.uniformMatrix4fv(this.addr,!1,Zo),ns(n,r)}}function ds(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ts(n,t))return;e.uniform2iv(this.addr,t),ns(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ts(n,t))return;e.uniform3iv(this.addr,t),ns(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ts(n,t))return;e.uniform4iv(this.addr,t),ns(n,t)}}function hs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ts(n,t))return;e.uniform2uiv(this.addr,t),ns(n,t)}}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ts(n,t))return;e.uniform3uiv(this.addr,t),ns(n,t)}}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ts(n,t))return;e.uniform4uiv(this.addr,t),ns(n,t)}}function ys(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function bs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ys(Wo):Uo,n.setTexture2D(t||a,i)}function xs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||qo,i)}function Ss(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ys(Go):Jo,n.setTextureCube(t||a,i)}function Cs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ko,i)}function ws(e){switch(e){case 5126:return is;case 35664:return as;case 35665:return os;case 35666:return ss;case 35674:return cs;case 35675:return ls;case 35676:return us;case 5124:case 35670:return ds;case 35667:case 35671:return fs;case 35668:case 35672:return ps;case 35669:case 35673:return ms;case 5125:return hs;case 36294:return gs;case 36295:return _s;case 36296:return vs;case 35678:case 36198:case 36298:case 36306:case 35682:return bs;case 35679:case 36299:case 36307:return xs;case 35680:case 36300:case 36308:case 36293:return Ss;case 36289:case 36303:case 36311:case 36292:return Cs}}function Ts(e,t){e.uniform1fv(this.addr,t)}function Es(e,t){let n=es(t,this.size,2);e.uniform2fv(this.addr,n)}function Ds(e,t){let n=es(t,this.size,3);e.uniform3fv(this.addr,n)}function Os(e,t){let n=es(t,this.size,4);e.uniform4fv(this.addr,n)}function ks(e,t){let n=es(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function As(e,t){let n=es(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function js(e,t){let n=es(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ms(e,t){e.uniform1iv(this.addr,t)}function Ns(e,t){e.uniform2iv(this.addr,t)}function Ps(e,t){e.uniform3iv(this.addr,t)}function Fs(e,t){e.uniform4iv(this.addr,t)}function Is(e,t){e.uniform1uiv(this.addr,t)}function Ls(e,t){e.uniform2uiv(this.addr,t)}function Rs(e,t){e.uniform3uiv(this.addr,t)}function zs(e,t){e.uniform4uiv(this.addr,t)}function Bs(e,t,n){let r=this.cache,i=t.length,a=rs(n,i);ts(r,a)||(e.uniform1iv(this.addr,a),ns(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ys(Wo):Uo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Vs(e,t,n){let r=this.cache,i=t.length,a=rs(n,i);ts(r,a)||(e.uniform1iv(this.addr,a),ns(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||qo,a[e])}function Hs(e,t,n){let r=this.cache,i=t.length,a=rs(n,i);ts(r,a)||(e.uniform1iv(this.addr,a),ns(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ys(Go):Jo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Us(e,t,n){let r=this.cache,i=t.length,a=rs(n,i);ts(r,a)||(e.uniform1iv(this.addr,a),ns(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ko,a[e])}function Ws(e){switch(e){case 5126:return Ts;case 35664:return Es;case 35665:return Ds;case 35666:return Os;case 35674:return ks;case 35675:return As;case 35676:return js;case 5124:case 35670:return Ms;case 35667:case 35671:return Ns;case 35668:case 35672:return Ps;case 35669:case 35673:return Fs;case 5125:return Is;case 36294:return Ls;case 36295:return Rs;case 36296:return zs;case 35678:case 36198:case 36298:case 36306:case 35682:return Bs;case 35679:case 36299:case 36307:return Vs;case 35680:case 36300:case 36308:case 36293:return Hs;case 36289:case 36303:case 36311:case 36292:return Us}}var Gs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ws(t.type)}},Ks=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ws(t.type)}},qs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Js=/(\w+)(\])?(\[|\.)?/g;function Ys(e,t){e.seq.push(t),e.map[t.id]=t}function Xs(e,t,n){let r=e.name,i=r.length;for(Js.lastIndex=0;;){let a=Js.exec(r),o=Js.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ys(n,l===void 0?new Gs(s,e,t):new Ks(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new qs(s),Ys(n,e)),n=e}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Xs(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Qs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var $s=37297,ec=0;function tc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var nc=new W;function rc(e){Wt._getMatrix(nc,Wt.workingColorSpace,e);let t=`mat3( ${nc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ic(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+tc(e.getShaderSource(t),r)}return i}function ac(e,t){let n=rc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var oc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function sc(e,t){let n=oc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var cc=new U;function lc(){return Wt.getLuminanceCoefficients(cc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${cc.x.toFixed(4)}, ${cc.y.toFixed(4)}, ${cc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function uc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(pc).join(`
`)}function dc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function fc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function pc(e){return e!==``}function mc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gc=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(e){return e.replace(gc,vc)}function vc(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _c(n)}var yc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(e){return e.replace(yc,xc)}function xc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Sc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Cc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function wc(e){return Cc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Tc={302:`ENVMAP_MODE_REFRACTION`};function Ec(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Tc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Dc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Oc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Dc[e.combine]||`ENVMAP_BLENDING_NONE`}function kc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=wc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ec(n),d=Oc(n),f=uc(n),p=dc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(pc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(pc).join(`
`),g.length>0&&(g+=`
`)):(h=[Sc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(pc).join(`
`),g=[Sc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:sc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,ac(`linearToOutputTexel`,n.outputColorSpace),lc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(pc).join(`
`)),o=_c(o),o=mc(o,n),o=hc(o,n),s=_c(s),s=mc(s,n),s=hc(s,n),o=bc(o),s=bc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Qs(i,i.VERTEX_SHADER,v),x=Qs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ic(i,b,`vertex`),n=ic(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Zs(i,m),w=fc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,$s)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ec++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ac=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=Ac++,this.code=e,this.usedTimes=0}};function Nc(e){return e===1030||e===37490||e===36285}function Pc(e,t,n,r,i,a){let o=new vn,s=new jc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=so[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Nc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Wt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=so[t];n=Gi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new kc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Fc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ic(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Lc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Rc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ic),r.length>1&&r.sort(t||Lc),i.length>1&&i.sort(t||Lc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function zc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Rc,e.set(t,[i])):n>=r.length?(i=new Rc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Bc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Vc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Hc=0;function Uc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Wc(e){let t=new Bc,n=Vc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new sn,o=new sn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Uc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Hc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Gc(e){let t=new Wc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Kc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Gc(e),t.set(n,[a])):r>=i.length?(a=new Gc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var qc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yc=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Xc=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zc=new sn,Qc=new U,$c=new U;function el(e,t,n){let r=new Ci,i=new H,a=new H,o=new tn,s=new Qi,c=new $i,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:qc,fragmentShader:Jc}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Lr;g.setAttribute(`position`,new Sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new si(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rn(i.x,i.y,{format:ie,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Oi(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new _o(i.x),d.map.depthTexture=new ki(i.x,C)):(d.map=new rn(i.x,i.y),d.map.depthTexture=new Oi(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Qc.setFromMatrixPosition(l.matrixWorld),e.position.copy(Qc),$c.copy(e.position),$c.add(Yc[t]),e.up.copy(Xc[t]),e.lookAt($c),e.updateMatrixWorld(),n.makeTranslation(-Qc.x,-Qc.y,-Qc.z),Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Zc,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new rn(i.x,i.y,{format:ie,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function tl(e,t){function n(){let t=!1,n=new tn,r=null,i=new tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new tn().fromArray(ie),se=new tn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function R(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:R}}function nl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:Wt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},me={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Wt.getPrimaries(Wt.workingColorSpace),r=o.colorSpace===``?null:Wt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===N,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ye(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=ro(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=ro(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=je(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Wt.getPrimaries(Wt.workingColorSpace),r=o.colorSpace===``?null:Wt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);ge(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Wt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function rl(e,t){function n(n,r=``){let i,a=Wt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var il=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,al=`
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

}`,ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ai(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ji({vertexShader:il,fragmentShader:al,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new si(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ol,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new H,T=null,E=null,D=new Na;D.viewport=new tn;let k=new Na;k.viewport=new tn;let A=[D,k],j=new Ba,ee=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Ln,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Ln,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Ln,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?N:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new rn(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new Oi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new rn(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(ee!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Na,o.layers.enable(n),o.viewport=new tn,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ai,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let P=new ao;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},cl=new sn,ll=new W;ll.set(-1,0,0,0,1,0,0,0,1);function ul(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Wi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(cl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ll),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function dl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var fl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pl=null;function ml(){return pl===null&&(pl=new ui(fl,16,16,ie,T),pl.name=`DFG_LUT`,pl.minFilter=h,pl.magFilter=h,pl.wrapS=u,pl.wrapT=u,pl.generateMipmaps=!1,pl.needsUpdate=!0),pl}var hl=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,re]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,ie=null,se=null;this._outputColorSpace=Ke;let ce=0,le=0,P=null,ue=-1,de=null,fe=new tn,pe=new tn,me=null,he=new G(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new tn(0,0,_e,ve),Ce=new tn(0,0,_e,ve),we=!1,Te=new Ci,Ee=new Ti,De=!1,Oe=!1,ke=new sn,Ae=new U,je=new tn,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,ze,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,$e,et,tt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Fo(F),Ie.init(),tt=new rl(F,Ie),Le=new ho(F,Ie,e,tt),I=new tl(F,Ie),Le.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),ie=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Ro(F),L=new Fc,R=new nl(F,Ie,I,L,Le,tt,Re),ze=new Po(M),Be=new oo(F),rt=new po(F,Be),Ve=new Io(F,Be,Re,rt),He=new Bo(F,Ve,Be,rt,Re),Ze=new zo(F,Le,R),Je=new go(L),Ue=new Pc(M,ze,Ie,Le,rt,Je),We=new ul(M,L),Ge=new zc,qe=new Kc(Ie),Xe=new fo(M,ze,I,He,p,s),Ye=new el(M,He,Le),at=new dl(F,Re,Le,I),$e=new mo(F,Ie,Re),et=new Lo(F,Ie,Re),Re.programs=Ue.programs,M.capabilities=Le,M.extensions=Ie,M.properties=L,M.renderLists=Ge,M.shadowMap=Ye,M.state=I,M.info=Re}m!==1009&&(ee=new Ho(m,t.width,t.height,o,r,i));let ct=new sl(M,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferiv(F.COLOR,0,b))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),R.dispose(),L.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),at.dispose(),Ue.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,_t),ct.removeEventListener(`sessionend`,vt),yt.stop()};function lt(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),te=!0}function ut(){it(`WebGLRenderer: Context Restored.`),te=!1;let e=Re.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;ot(),Re.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),L.remove(e)}function mt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Be.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function V(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),De===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=qe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),De===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),k=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new ao;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,ct.setAnimationLoop(e),e===null?yt.stop():yt.start()},ct.addEventListener(`sessionstart`,_t),ct.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(P===null||n)&&ee.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=qe.get(e,j.length),k.init(t),k.state.textureUnits=R.getTextureUnits(),j.push(k),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Qe,t.reversedDepth),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),w=Ge.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,M.sortObjects)}bt(e,t,0,M.sortObjects),w.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&w.sort(be,xe),Ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ne&&Xe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),De===!0&&Je.endShadows(),(r&&ee.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Ne&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(w,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Ne&&Xe.render(e),xt(w,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rt.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],R.setTextureUnits(k.state.textureUnits),De===!0&&Je.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=He.update(e),a=e.material;a.visible&&w.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,je.z,s,t)}}else a.visible&&w.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),De===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new rn(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),ge=M.getClearAlpha(),ge<1&&M.setClearColor(0xffffff,.5),M.clear(),Ne&&Xe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),De===!0&&Je.setGlobalState(M.clippingPlanes,r),Ct(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(he,ge),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Zs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Wt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Dt(r,t,i,s,h):Et(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(I.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==ue&&(ue=r.id,T=!0),w||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(F,`projectionMatrix`,e.projectionMatrix),D.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&D.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&D.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&D.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&D.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){D.setOptional(F,i,`bindMatrix`),D.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(D.setOptional(F,i,`batchingTexture`),D.setValue(F,`batchingTexture`,i._matricesTexture,R),D.setOptional(F,i,`batchingIdTexture`),D.setValue(F,`batchingIdTexture`,i._indirectTexture,R),D.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ml()),T){if(D.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&jt(O,E),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Zs.upload(F,Ot(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Zs.upload(F,Ot(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(F,`center`,i.center),D.setValue(F,`modelViewMatrix`,i.modelViewMatrix),D.setValue(F,`normalMatrix`,i.normalMatrix),D.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Nt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await st(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ie),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}},gl=Math.PI,_l=2*gl,{sin:vl,cos:yl}=Math,bl=e=>e+16777216,xl=0xffbc4d,Sl=0xb16a28,Cl=0xfff6ce,wl=2499390,Tl={grove:[7484967,2590544,0xceff56],gale:[2380179,9232107,0xbfffff],bell:[8660033,0xdb7a22,0xffe96a],tide:[1126011,0xf89e6,6486783],wisp:[1398354,5094560,7929790],lotus:[6627445,0xf04d96,0xff9ad9],phoenix:[0x9e2121,0xf54c1f,0xffb01d],void:[3150687,7808474,0xcd8eff]};function El(e,t,n,r,i,a,o,s){e.at([t,n,r],[0,0,0],()=>e.profile(6,[[0,-a],[i,0,o],[i*.8,a*.4,s],[0,a,o]]))}function Dl(e,t,n,r,i,a=16){let o=e=>[t*yl(e*_l/a),n,t*vl(e*_l/a)];for(let t=0;t<a;t++)e.rod(o(t),o(t+1),r,i,r,5)}function Ol(e,t,n,r,i,a,o){let s=[0,0,0],c=[t-i,n*.54,r*.7],l=[t,n,r],u=[t+i,n*.54,r*.7],d=[t,n*.47,r*.87];e.tri(s,c,d,a),e.tri(s,d,u,o),e.tri(c,l,d,o),e.tri(l,u,d,a),e.tri(s,u,l,a),e.tri(l,c,s,o)}function kl(e,t,n,r,i){let[a,o,s]=Tl[i],c=bl(s),l=r===1?Sl:r===2?0xcccce9:xl,u=new e,d=new e,f=new e,p=1.16+.13*(r-1),m=i===`bell`||i===`wisp`?4:i===`void`?6:8;switch(t(u,l,a,8),u.profile(m,[[.62,.31],[.6,.47,o],[.53,.56,l],[.42,p-.24,a],[.6,p-.12,o],[.63,p-.03,l],[.51,p,a],[0,p,o]]),u.repeat(m,()=>{u.box([0,.72,.48],[.118,.36,.075],wl),u.box([0,.74,.525],[.05,.23,.025],c)}),r>=2&&(u.repeat(4,()=>{u.rod([0,.27,.66],[0,p-.08,.54],.14,o,.082,5),El(u,0,p+.01,.55,.105,.2,l,c)},gl/4),Dl(u,.59,.48,.038,c,12)),r===3&&(u.repeat(8,()=>{u.rod([0,.49,.56],[0,.8,.74],.094,xl,.02,5),u.box([0,p-.09,.599],[.148,.124,.067],c)}),Dl(u,.51,p-.25,.06,xl)),i){case`grove`:d.rod([0,0,0],[0,.67,0],.3,7684392,.2),d.repeat(5+r,e=>{let t=.5+e%2*.21;d.rod([0,.12,0],[0,t,.53],.11,9983016,.062),d.rod([0,t,.53],[.07,t+.28,.72],.092,0xf2e382,0),El(d,0,t,.55,.305,.27,2065738,8312890)}),El(d,0,.9,0,.43,.48,5352732,s),f.repeat(3,()=>El(f,0,.64,.44,.122,.21,0xf03c58,bl(0xff6264)));break;case`gale`:d.rod([0,0,0],[0,.61,0],.17,0xb6e2fd,.1),d.repeat(3,()=>d.rod([0,.08,.42],[.36,.64,.4],.11,o,.04)),f.repeat(3+r,()=>{f.rod([0,0,.14],[.1,0,.58],.082,l,.032),Ol(f,.19,.21,.88,.22,o,c)}),El(f,0,0,0,.27,.28,o,bl(Cl));break;case`bell`:for(let e of[-1,1])d.rod([e*.54,-.04,0],[e*.54,1.03,0],.115,a,.093,6);d.box([0,1.06,0],[1.52,.15,.27],xl),d.box([0,1.19,0],[1.14,.16,.37],a),El(d,0,1.33,0,.185,.22,l,c),f.profile(12,[[0,0],[.19,-.08,xl],[.35,-.25,0xffde54],[.4,-.57,0xe4861f],[.53,-.69,xl],[.55,-.78,c],[0,-.78,wl]]),f.rod([0,-.63,0],[0,-.91,0],.11,Sl,.124),Dl(f,.38,-.43,.038,a);break;case`tide`:d.profile(9,[[.25,0],[.7,.34,2256877],[.72,.45,0x9edaff],[0,.45,c]]),d.repeat(3,()=>{d.rod([0,.2,.34],[.18,.75,.55],.14,2792434,.086),d.rod([.18,.75,.55],[.4,.9,.29],.108,8186623,.028)}),El(f,0,.84,0,.42,.55,1670399,bl(6612991)),f.repeat(5,()=>El(f,0,.68,.54,.084,.12,Cl,c));break;case`wisp`:d.repeat(4,()=>d.rod([0,0,.47],[0,.95,.47],.064,l,.064),gl/4),d.profile(8,[[.52,.88],[.65,1,l],[.52,1.1,a],[.15,1.32,o],[0,1.5,xl]]),El(f,0,.41,0,.334,.44,bl(3336874),bl(Cl)),f.repeat(3,()=>El(f,0,.32,.68,.11,.19,o,c));break;case`lotus`:d.repeat(7,()=>Ol(d,0,.49,.86,.3,0xb82482,0xff82bc)),f.repeat(6,()=>Ol(f,0,.86,.52,.265,0xff65bc,0xffc6df)),El(f,0,.66,0,.32,.47,xl,bl(0xffea81));break;case`phoenix`:d.rod([0,0,0],[0,.6,0],.24,0xdd3619,.32),El(d,0,.85,.08,.32,.39,0xff590a,s),d.rod([0,.91,.19],[0,.78,.62],.142,xl,0);for(let e of[-1,1]){d.box([e*.145,.94,.31],[.075,.072,.08],bl(Cl));for(let t=0;t<4;t++){let n=[e*.08,.2,.03],r=[e*(.95-t*.115),1.15-t*.19,-.27-t*.075];f.rod(n,r,.17,t%2?0xffbe29:o,.01,5),f.rod([e*.27,.52,-.04],[r[0],r[1]+.14,r[2]],.066,c,0,4)}}break;case`void`:d.repeat(4,()=>{d.rod([0,0,.38],[0,.34,.72],.17,o,.13,5),d.rod([0,.34,.72],[0,.9,.77],.135,a,0,5),El(d,0,.56,.73,.105,.17,l,c)}),El(f,0,0,0,.44,.48,1313062,4200043),Dl(f,.49,0,.058,c),f.at([0,0,0],[.8,0,.4],()=>Dl(f,.62,0,.034,bl(0xfc78f1)))}u.addTo(n,`sanctum`);let h=d.addTo(n,i),g=f.addTo(n,`focus`);return n.userData.muzzleY=p+.76,(e,t,n)=>{let r=vl(n*gl),a=vl(e*3);switch(h.position.y=g.position.y=p,h.rotation.y=g.rotation.y=t,i){case`grove`:g.rotation.y=e*.7,h.scale.y=1+.06*a+.2*r;break;case`gale`:g.position.y+=.72,g.rotation.z=.32,g.rotation.y=e*2.2+n*2;break;case`bell`:g.position.y+=1.02,g.rotation.z=vl(e*2)*.12+vl(8*n)*.68*n;break;case`tide`:h.rotation.y=e*1.4,g.rotation.y=-e,g.position.y+=.11*a+.3*r;break;case`wisp`:h.rotation.y=.5,g.rotation.y=e*1.9,g.position.y+=.12*a,g.scale.setScalar(1+.38*r);break;case`lotus`:h.rotation.y=e*.39,g.rotation.y=-e*.68,g.scale.y=1+.2*a+.4*r;break;case`phoenix`:h.position.y+=.09*a,g.position.y=h.position.y,g.scale.y=.94+.36*vl(e*5)+.47*r,g.scale.x=1.12+.11*yl(e*5);break;case`void`:g.position.y+=.78+.075*a,g.rotation.x=e*.9,g.rotation.y=-e*1.3,g.scale.setScalar(1+.35*r)}}}var Al={archer:[`volley`,`sight`],cannon:[`shower`,`wave`],frost:[`snow`,`fang`],storm:[`bolt`,`flare`],venom:[`swarm`,`drop`],solar:[`sun`,`blade`],quake:[`shower`,`caldera`],rune:[`charm`,`sight`],prism:[`rainbow`,`spear`],chrono:[`clock`,`hourglass`],moon:[`coins`,`twins`],salute:[`stars`,`flare`],grove:[`leaves`,`fang`],gale:[`blades`,`spiral`],bell:[`chimes`,`wave`],tide:[`foam`,`breaker`],wisp:[`comets`,`volley`],lotus:[`leaves`,`drop`],phoenix:[`feathers`,`sun`],void:[`horizon`,`twins`]};function jl(e,t,n,r,i,a){let o=new e,s=bl(r),c=Al[a][i-1],l=c===`twins`?2:3+n%4,u=.7+n*.053,d=bl(i===1?0xffdc58:9437183),f=(e,t,n,r,i=s,a=.031)=>o.rod([e,t,.84],[n,r,.84],a,i,a*.68,4);o.repeat(l,e=>{let t=e%2*.14;switch(c){case`volley`:case`spear`:case`blade`:f(-.22,-.12,.14,.18,d),o.rod([.06,.12,.84],[.28,.3,.84],c===`blade`?.12:.087,s,0,4),c===`spear`&&f(-.05,.13,.11,-.02,d);break;case`sight`:case`charm`:case`hourglass`:for(let e of[-1,1]){let t=c===`hourglass`?.17:0;f(e*.16,t,0,.2,d),f(e*.16,-t,0,-.2)}c===`sight`&&f(-.24,0,.24,0);break;case`shower`:case`swarm`:case`foam`:El(o,0,t,.84,.108,.115,s,d),El(o,.13,t+.17,.8,.056,.074,d,s),c===`foam`&&El(o,-.14,t+.12,.76,.072,.082,bl(Cl),d);break;case`wave`:case`breaker`:case`chimes`:o.at([0,.11,.84],[gl/2,0,0],()=>Dl(o,.165,0,.022,s,8)),c===`chimes`?(f(0,.11,0,.32,d),El(o,0,.04,.84,.056,.07,d,s)):f(-.11,-.03,.15,.18,d);break;case`snow`:case`sun`:case`flare`:case`stars`:for(let e=0;e<3;e++){let n=e*gl/3;f(-.17*yl(n),t-.17*vl(n),.17*yl(n),t+.17*vl(n),e===0?d:s,.024)}c!==`snow`&&El(o,0,t,.84,.085,.11,d,bl(Cl)),c===`flare`&&f(0,.06,0,.39,d,.05);break;case`bolt`:f(-.085,.22,.04,.03),f(.04,.03,-.085,.03,d),f(-.085,.03,.09,-.23);break;case`clock`:case`coins`:case`horizon`:case`twins`:o.at([0,.05,.87],[gl/2,0,0],()=>Dl(o,.174,0,.029,d,10)),c===`clock`?(f(0,.05,.104,.05),f(0,.05,0,.204)):c===`twins`?El(o,0,.04,.87,.13,.15,s,bl(Cl)):El(o,0,.04,.87,.119,.119,c===`coins`?d:wl,s);break;case`leaves`:case`feathers`:case`blades`:o.at([-.1,-.12,.84],[0,0,-.52],()=>El(o,0,.18,0,.11,.275,s,d)),c===`feathers`&&f(-.19,-.08,.01,.32,bl(Cl));break;case`comets`:case`rainbow`:case`spiral`:El(o,0,t,.84,.11,.16,c===`rainbow`?bl([0xff7777,0xffce38,4784042,7379967,0xeb73ff][e%5]):d,s),o.rod([0,t,.84],[-.48,t-.13,.72],.054,s,0,4);break;case`caldera`:case`drop`:case`fang`:o.rod([0,0,.79],[0,.44,.95],.119,s,0,5),c===`drop`?El(o,0,.01,.81,.091,.13,d,s):f(-.1,0,.1,0,d)}}),[`horizon`,`spiral`,`caldera`].includes(c)&&Dl(o,.82,0,.023,s);let p=o.addTo(t,`specialization`);return(e,t)=>{let n=e*u;i===1?(p.position.y=1.8+.24*vl(n*2)+.41*t,p.rotation.y=n+t*.65,p.rotation.z=(c===`horizon`?.49:.19)*vl(n),c===`clock`&&(p.rotation.y=-n),p.scale.setScalar(1+.1*vl(n*3)+t*.18)):(p.position.y=.36+1.21*(.5-.5*yl(2*n))+.47*t,p.rotation.y=c===`spiral`?-n*2:-n*.5,c===`twins`&&(p.rotation.x=.49*vl(1.8*n)),p.scale.setScalar(.94+.13*yl(2*n)+.22*t))}}var Ml=[`f b h fb hb fh bf hf bh bfh`,`dh df hd db dhr fd drh hdf bdh dhbf`,`ib if ih fi ibf hi idi bif ihd ibhf`,`rh rf rr rb hrh frb rfh brf rbf rhbf`,`bd bi ba ab dbi bfa ibd bad adb babi`,`sh sb sf hs shb bsis fsb shf hsb sbsh`,`ah ad ar ha abh dah abhf raah habd aabh`,`mf ms mi fm mbi sifm mhs ims fmi mfsm`,`bim hdsa sbr ifm ahd rmi bsf mhb abi msab`,`ahsm bids hdfs ibim rahb habs sbmf mrih abhs bismha`],Nl={f:[`Туман`,`Радиус башен −20%`],b:[`Обвал`,`Поломка башни до конца обвала`],h:[`Попутный ветер`,`Скорость врагов +25%`],d:[`Песчаная буря`,`Перезарядка башен медленнее на 30%`],i:[`Метель`,`Крайние башни обледенели`],r:[`Цветение`,`Враги лечатся на 2% в секунду`],a:[`Пеплопад`,`Урон башен −25%`],s:[`Гроза`,`Молния отключает две башни`],m:[`Безлунье`,`Враги не поддаются замедлению`]};function Pl(e,t){let n=e.index,r=n%10,i=Ml[e.chapter].split(` `)[r],a=n<30?3:n<70?2:1;if(t<2||t<e.baseWaves&&(e.baseWaves-t)%a)return null;let o=i[(t<e.baseWaves?Math.floor((e.baseWaves-t)/a):t-e.baseWaves+Math.floor((e.baseWaves-2)/a)+1)%i.length],[s,c]=Nl[o],l=60*(4+(r*3+t*2+e.chapter)%6);return{code:o,name:s,description:c,start:l,end:l+60*(3+Math.floor(n/25)+Number(t===e.waves)),seed:n*17+t*7}}function Fl(e,t,n){if(!n||!t.length)return!1;if(n.code===`i`)return Math.abs(e.x)>5;let r=n.code===`b`?1:n.code===`s`?2:0;return r&&(t.indexOf(e)+n.seed)%t.length<r}function Il(e,t){let n=e.index,r=t-e.baseWaves,i=[`rrgrm`,`gmgmr`,`ggmgg`,`mrmrr`,`mgrgg`,`rrmrm`,`mggrm`,`mrmgg`,`ggmrr`,`grmrm`][n%10],a={r:`runner`,g:`guard`,m:`mage`},o=Array.from({length:3+e.chapter+r},(e,t)=>a[i[(t+r)%5]]);return n>=50&&t===e.waves&&o.push(`boss`),n>=90&&r>=2&&o.splice(2,0,`boss`),o}var Ll={reserve_100:100,reserve_500:500,reserve_1500:1500,reserve_4000:4e3},Rl=e=>Object.hasOwn(Ll,e)?Ll[e]:0,zl=[`no_ads`,`royal_treasury`,...Object.keys(Ll)];[...zl];var Bl=Date.parse(`2026-12-12T00:00:00+03:00`),Vl=Date.parse(`2027-01-01T00:00:00+03:00`);function Hl(e){return e>=Bl&&e<Vl}function Ul(e){let t;try{t=e?.serverTime?.()}catch{}return Hl(Number.isFinite(t)?t:Date.now())}var Wl=(e,t)=>t?e*4/5:e,Gl={no_ads:150,royal_treasury:100,reserve_100:10,reserve_500:40,reserve_1500:95,reserve_4000:230};function Kl(e){return Object.hasOwn(Gl,e.id)&&e.priceCurrencyCode===`YAN`&&Number(e.priceValue)===Wl(Gl[e.id],!0)}function ql(e){return e.length===zl.length&&zl.every(t=>e.some(e=>e.id===t&&Kl(e)))}var Jl=[[`Изумрудный лес`,0,[[-10.1,1.45],[-6.6,1.45],[-6.6,-4.2],[-1,-4.2],[-1,3.7],[4.85,3.7],[4.85,-2],[10,-2]],[[-8.8,-1.3],[-6.15,3.85],[-4.35,-1.95],[-3.2,1.4],[1.2,-3.3],[1.35,1.4],[4,-4.55],[6.9,2.35]],[[2,`archer`],[5,`cannon`]]],[`Янтарная долина`,1,[[-10,-2.3],[-7,-2.3],[-7,3.6],[-2.8,3.6],[-2.8,-3.7],[2.3,-3.7],[2.3,.9],[6,.9],[6,3.6],[10,3.6]],[[-9,.3],[-5,-.55],[-4.9,-4.35],[-.6,2.75],[-.2,-1.45],[4.4,-2.4],[3.9,3.15],[8,-1]],[[1,`archer`]]],[`Синий перевал`,2,[[-10,3.3],[-5.9,3.3],[-5.9,-3.6],[.5,-3.6],[.5,0],[-2.1,0],[-2.1,3.65],[5.45,3.65],[5.45,-2.65],[10,-2.65]],[[-8,1],[-8,-3.25],[-3.75,-1.7],[-4,1.85],[.3,1.85],[2.7,-2.75],[3.4,1.1],[7.55,2.1]],[[3,`frost`]]],[`Цветущий сад`,3,[[-10,-2.7],[-6,-2.7],[-6,.6],[-2.05,.6],[-2.05,3.8],[3.35,3.8],[3.35,-.3],[.45,-.3],[.45,-4.1],[6.1,-4.1],[6.1,1.35],[10,1.35]],[[-8.2,-.45],[-4,-1.95],[-4.5,2.8],[-1.85,-2.85],[.75,1.75],[3.55,-2.25],[5.65,3.55],[8.4,-2.65]],[[4,`cannon`]]],[`Сумрачный бор`,4,[[-10,1],[-7.25,1],[-7.25,-4.05],[-3.35,-4.05],[-3.35,3.85],[.7,3.85],[.7,-3.4],[4.9,-3.4],[4.9,2.8],[10,2.8]],[[-5.25,-1.25],[-5.35,3],[-1.45,1.35],[-1.25,-3.8],[2.7,-.8],[2.8,3.4],[7,-2.8],[7.16,.1]],[[2,`storm`]]],[`Золотая река`,1,[[-10,-3.5],[-5.85,-3.5],[-5.85,3.6],[.5,3.6],[.5,-.25],[-2.25,-.25],[-2.25,-4.4],[4.85,-4.4],[4.85,1.85],[10,1.85]],[[-8.25,1.2],[-4.05,-2],[-3.5,1.7],[.15,-2.5],[2.75,.2],[2.55,3.8],[6.9,-2.4],[7.3,4]],[[1,`archer`]]],[`Ледяная гряда`,2,[[-10,2.7],[-7.3,2.7],[-7.3,-1],[-4,-1],[-4,-4.05],[1.05,-4.05],[1.05,.1],[-2.7,.1],[-2.7,3.95],[5.5,3.95],[5.5,-2],[10,-2]],[[-8.9,-2.6],[-5.2,2.1],[-6.3,-3.6],[-1.45,-1.95],[.25,1.95],[3.4,-3.6],[3.4,1.65],[7.7,1.25]],[[6,`frost`]]],[`Алые холмы`,3,[[-10,-1],[-7.2,-1],[-7.2,3.65],[-2.5,3.65],[-2.5,-3.9],[4.15,-3.9],[4.15,-.35],[.85,-.35],[.85,3.5],[6.25,3.5],[6.25,.3],[10,.3]],[[-9,1.75],[-4.95,1.55],[-4.8,-2.35],[-.8,.3],[1,-2.15],[3.55,1.55],[6.5,-3.1],[8.35,3]],[[4,`cannon`]]],[`Каменный лабиринт`,0,[[-10,3.1],[-6.55,3.1],[-6.55,-4.35],[-2.7,-4.35],[-2.7,1.05],[1.35,1.05],[1.35,-4.35],[5.65,-4.35],[5.65,4],[8.3,4],[8.3,-1],[10.5,-1]],[[-8.75,-1.7],[-4.65,-2],[-4.5,1.4],[-.6,-2.35],[-.5,3.3],[3.55,-2.25],[3.5,2.65],[8,-4.2]],[[3,`storm`]]],[`Дозор сумерек`,4,[[-10,-2],[-6.9,-2],[-6.9,3.65],[-2.85,3.65],[-2.85,-4.2],[1.15,-4.2],[1.15,3.65],[5.4,3.65],[5.4,-2.6],[10,-2.6]],[[-9,.8],[-4.9,-1.55],[-4.85,1.6],[-.85,-2],[-.85,2.3],[3.25,-1.65],[3.3,1.7],[7.75,1.35]],[[4,`archer`]]]].map(([e,t,n,r,i],a)=>({name:e,theme:t,path:n,pads:r,built:i,index:a,waves:5+Math.floor(a/3)}));function Yl(e){let t=[e[0]],n=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n];for(let r=1;r<e.length-1;r++){let i=e[r],a=e=>n(i,e,Math.min(.49,1.42/Math.hypot(e[0]-i[0],e[1]-i[1]))),o=a(e[r-1]),s=a(e[r+1]);for(let e=0;e<=18;e++){let r=e/18;t.push(n(n(o,i,r),n(i,s,r),r))}}t.push(e.at(-1));let r=0,i=t.map(([e,n],i)=>i?r+=Math.hypot(t[i-1][0]-e,t[i-1][1]-n):0);function a(e){e=Math.max(0,Math.min(r,e));let a=0,o=t.length-1;for(;o-a>1;){let t=o+a>>1;i[t]<e?a=t:o=t}return n(t[a],t[o],(e-i[a])/(i[o]-i[a]))}let o;return{at:a,len:r,distance:(e,t)=>{o??=Array.from({length:Math.ceil(r*6)+1},(e,t)=>a(t/6));let n=1/0;for(let[r,i]of o)n=Math.min(n,(e-r)**2+(t-i)**2);return Math.sqrt(n)}}}var Xl=[{path:[[-10.86,-.87],[-7.91,-.87],[-7.91,-4.44],[-1.49,-4.35],[-1.49,-1.68],[-5.11,-1.29],[-5.11,3.85],[5.27,4.08],[5.27,.9],[1.36,.84],[1.36,-3.97],[10.87,-3.97]],pads:[[-9.28,-4.94],[-7.74,1.5],[-6.28,-1.88],[-5.73,5.08],[-2.63,.59],[-.03,1.97],[0,-4.88],[5.79,-1.5],[7.35,5.02]]},{path:[[-10.93,3.35],[-7.36,3.35],[-7.36,-3.23],[-5.15,-3.88],[-3.22,-3.23],[-3.22,3.38],[1.16,3.38],[1.16,-3.57],[3.36,-4.28],[5.86,-3.57],[5.86,2.66],[10.93,2.66]],pads:[[-9.36,-.18],[-5.74,3.8],[-5.21,-1.62],[-1.15,.88],[-1.06,-4.21],[3.02,-1.63],[3.53,3.87],[7.71,-4.62],[7.76,.35]]},{path:[[-10.99,3.93],[4.32,3.93],[4.32,.25],[-7.45,.38],[-7.45,-3.88],[5.78,-3.82],[5.78,-1.91],[10.99,-1.91]],pads:[[-9.41,-4.99],[-8.37,1.94],[-4.22,-1.53],[-3.66,1.98],[-.63,-2.08],[1.98,2.02],[3.49,-1.98],[7.67,-4.98],[7.68,.55]]},{path:[[-11.05,-2.56],[-7.44,-2.56],[-6.26,.37],[-7.44,3.66],[-2.93,3.66],[-2.93,-4.24],[1.24,-4.24],[2.42,.33],[1.24,3.27],[5.93,3.27],[5.93,-3.26],[11.05,-3.26]],pads:[[-9.53,.29],[-7.38,-4.79],[-4.84,-2.17],[-4.81,1.32],[-.73,-2.27],[-.12,3.7],[4.04,.26],[4.08,-4.7],[7.64,3.8]]},{path:[[-11.11,0],[-7.18,0],[-7.18,4.32],[-.64,3.93],[-.64,-.87],[-4.12,-1.25],[-4.12,-3.86],[4.18,-3.97],[4.18,.02],[1.93,.07],[1.93,4.01],[5.94,4.05],[5.94,1.93],[11.11,1.93]],pads:[[-9.59,3.37],[-9.08,-2.59],[-5.41,-1.02],[-3.82,1.9],[.81,-2.02],[.83,4.93],[4.45,1.86],[6.59,-4.05],[7.57,4.46]]},{path:[[-11.17,3.55],[-7.52,3.55],[-7.52,-4.1],[-3.99,-4.1],[-3.99,-1.23],[-2.42,-1.23],[-2.42,4.02],[1.31,4.02],[1.31,-4.06],[6,-4.06],[6,1.83],[11.17,1.83]],pads:[[-9.68,.27],[-9.63,-4.35],[-5.53,-.72],[-5.42,4.68],[-1.25,-3.34],[2.82,4.78],[3.38,-.81],[8.06,4.2],[8.09,-1.35]]},{path:[[-11.23,3.67],[-7.63,3.67],[-7.63,-3.84],[6.24,-4.23],[6.24,-.81],[-4.52,-1.06],[-4.52,3.84],[.91,3.58],[.91,1.5],[11.23,1.5]],pads:[[-9.66,-3.64],[-9.61,.83],[-6.05,4.91],[-5.05,-2.16],[-1.34,1.33],[1.3,4.86],[4.91,4.35],[7.99,3.88],[8.01,-5.18],[8.07,-1.17]]},{path:[[-11.3,2.74],[-7.05,2.74],[-8.15,-3.45],[-3.55,-3.45],[-2.57,3.61],[1.65,3.61],[.82,-3.4],[5.47,-3.4],[6.65,3.45],[11.3,3.45]],pads:[[-9.72,-.3],[-8.7,4.63],[-8.7,-4.8],[-5.62,2.61],[-5.05,-.9],[-1.93,-4.85],[-.92,.12],[3.23,.12],[5.88,4.63],[7.89,-3.29]]},{path:[[-11.36,-1.12],[-6.91,-1.12],[-6.91,4.11],[.11,4.19],[.11,.98],[-3.24,.72],[-3.24,-5.02],[5.72,-5.03],[5.72,-1.94],[3.08,-1.35],[3.08,.31],[5.83,.43],[5.83,3.31],[11.36,3.31]],pads:[[-9.76,1.86],[-8.76,-3.75],[-7.22,5.4],[-5.6,-1.73],[-4.13,2.35],[-1.51,-1.61],[2.14,2.31],[2.62,-3.25],[7.44,5.32],[7.94,-.23]]},{path:[[-11.42,-3.76],[-7.69,-3.76],[-7.69,3.9],[-3.32,3.9],[-3.32,-.97],[1.46,-.97],[1.46,3.45],[6.13,3.45],[6.13,-2.21],[11.42,-2.21]],pads:[[-9.85,4.66],[-9.85,-1.41],[-6.14,-4.91],[-5.61,1.07],[-1.44,2.09],[-.99,-3.44],[1.67,5.03],[3.72,.13],[7.33,4.65],[8.3,-4.88]]},{path:[[-11.48,-3.35],[-7.73,-3.35],[-6.55,.36],[-7.73,3.57],[-3.17,3.57],[-3.17,-3.46],[1.81,-3.46],[2.99,.44],[1.81,4.42],[6.16,4.42],[6.16,-3.15],[11.48,-3.15]],pads:[[-9.32,-.49],[-8.3,5.03],[-7.87,-4.92],[-5.23,-1.85],[-4.69,-4.98],[-1.59,4.54],[-.07,.11],[4.13,-1.97],[5.7,-4.48],[8.3,2.08]]},{path:[[-11.54,-2.93],[-7.77,-2.93],[-7.77,4.36],[-3.02,4.36],[-3.02,-3.35],[1.54,-3.35],[1.54,1.15],[6.19,1.15],[6.19,-2.07],[11.54,-2.07]],pads:[[-10.01,.01],[-9.43,4.58],[-9.35,-4.92],[-5.28,1.57],[-5.19,-4.39],[-1.55,4.58],[-1.02,.04],[3.64,-1.97],[6.16,3.04],[8.33,-4.45]]},{path:[[-11.6,-1.01],[-8.56,-1.01],[-8.56,-4.96],[-1.61,-4.56],[-1.61,-1.74],[-5.52,-2.02],[-5.52,4.85],[5.7,4.72],[5.7,1.17],[1.47,1.14],[1.47,-4.64],[11.6,-4.64]],pads:[[-10.06,-5.29],[-7.87,3.23],[-6.85,-2.76],[-2.21,3.14],[-.6,-5.34],[-.17,-1.85],[1.95,2.76],[3.53,-1.32],[7.61,.69],[7.71,5.28]]},{path:[[-11.66,3.97],[-7.85,3.97],[-9.03,-.37],[-7.85,-3.68],[-3.36,-3.68],[-3.36,4.25],[1.61,4.25],[.43,-.4],[1.61,-3.95],[6.26,-3.95],[6.26,2.6],[11.66,2.6]],pads:[[-10.03,-4.53],[-6.92,5.01],[-6.39,-.56],[-1.72,-4.98],[-1.16,1.07],[3.53,3.02],[3.94,-.5],[7.66,4.47],[8.12,-4.99],[8.15,-.02]]},{path:[[-11.73,-4.34],[4.44,-4.34],[4.44,-.58],[-7.66,-.45],[-7.66,4.39],[5.94,4.37],[5.94,2.11],[11.73,2.11]],pads:[[-10.11,4.7],[-6.45,-2.38],[-5.42,2.68],[-3.79,-2.42],[-.79,2.62],[-.23,-2.37],[1.78,2.17],[4.47,2.1],[6.48,-5.32],[8.09,5.16]]},{path:[[-11.79,3.13],[-7.93,3.13],[-7.93,-4.15],[-5.56,-2.11],[-3.07,-4.15],[-3.07,4.02],[1.69,4.02],[1.69,-3.64],[4.06,-1.86],[6.32,-3.64],[6.32,2.43],[11.79,2.43]],pads:[[-10.21,-2.51],[-9.57,5.01],[-5.92,-.48],[-4.48,4.89],[-1.27,-4.64],[-.82,1.5],[3.95,-.02],[7.02,-5.02],[7.45,4.4],[8.54,-.62]]},{path:[[-11.85,0],[-7.75,0],[-7.75,4.83],[-.69,4.76],[-.69,-1.24],[-4.45,-.93],[-4.45,-4.88],[4.51,-4.62],[4.51,-.07],[2.08,-.05],[2.08,4.63],[6.42,4.8],[6.42,2.26],[11.85,2.26]],pads:[[-9.72,3.11],[-9.7,-1.86],[-6.11,-5.44],[-5.56,-.41],[-2.35,2.09],[-1.39,-2.95],[1.21,-2.37],[3.76,2.02],[6.94,-4.84],[6.96,-.46],[8.58,4.63]]},{path:[[-11.91,-2.26],[-8.02,-2.26],[-8.02,3.45],[-4.13,3.45],[-4.13,1.04],[-2.56,1.04],[-2.56,-3.78],[1.76,-3.78],[1.76,4.48],[6.39,4.48],[6.39,-3.03],[11.91,-3.03]],pads:[[-10.31,-4.62],[-10.31,.9],[-5.07,-.12],[-3.02,4.95],[-.42,-.69],[2.14,-5.17],[3.83,-1.55],[4.27,1.42],[7.46,-5.06],[8.39,4.84],[8.44,-.55]]},{path:[[-11.97,-4.3],[-8.24,-4.3],[-8.24,4.96],[6.73,4.4],[6.73,1.44],[-4.87,1.08],[-4.87,-4.17],[.99,-4.17],[.99,-1.75],[11.97,-1.75]],pads:[[-10.38,-1.47],[-10.33,5.52],[-6.65,-5.47],[-6.6,-.41],[-6.09,3.04],[-2.04,-1.48],[-1.53,3],[3.15,-4.47],[7.41,.47],[7.83,5.61],[7.86,-3.97]]},{path:[[-12.03,3.33],[-7.52,3.33],[-8.68,-3.92],[-4.07,-3.92],[-2.99,4.5],[1.97,4.5],[.97,-4.43],[5.94,-4.43],[6.97,2.4],[12.03,2.4]],pads:[[-10.41,.37],[-10.29,-5.17],[-9.29,5.36],[-5.63,-1.25],[-5.1,3.28],[-1.02,-3.2],[-.49,2.4],[3.19,-1.6],[4.18,2.86],[8.34,-4.7],[8.42,4.76]]},{path:[[-12.09,1.7],[-8.49,1.7],[-8.49,-4.49],[.87,-4.76],[.87,-.44],[-5.05,-.77],[-5.05,4.62],[6.28,4.23],[6.28,1.07],[3.67,1.07],[3.67,-4.21],[12.1,-4.21]],pads:[[-10.43,-5.53],[-10.41,-1.09],[-7.34,4.47],[-6.83,1.9],[-6.81,-2.55],[-2.68,1.52],[-2.68,-2.99],[2.06,1.05],[2.56,-5.02],[5.63,-1.46],[8.23,5.4]]},{path:[[-12.16,2.45],[-7.77,2.45],[-8.59,-4.4],[-3.51,-4.4],[-2.66,4.66],[2.28,4.66],[1.37,-4.61],[5.9,-4.61],[7.14,3.11],[12.16,3.11]],pads:[[-10.53,-.71],[-9.99,5.29],[-6.32,-1.3],[-4.78,3.27],[-1.13,-3.78],[-.66,2.7],[4.06,-2.18],[4.09,1.76],[7.21,-5.24],[8.23,5.24],[8.77,.35]]},{path:[[-12.22,3.97],[-8.22,3.97],[-8.22,-4.04],[-5.76,-2.06],[-3.31,-4.04],[-3.31,4.36],[1.63,4.36],[1.63,-3.66],[4.1,-1.87],[6.56,-3.66],[6.56,2.31],[12.22,2.31]],pads:[[-10.56,-3.25],[-10.56,1.29],[-7.91,5.32],[-5.8,-.22],[-5.37,-5.26],[-1.23,-2.8],[-.65,2.33],[3.02,-5.33],[4.09,-.21],[8.75,4.79],[8.77,-.75]]},{path:[[-12.28,-3.53],[-8.27,-3.53],[-8.27,3.68],[-3.16,3.68],[-3.16,-1.14],[1.36,-1.14],[1.36,4.69],[6.59,4.69],[6.59,-1.96],[12.28,-1.96]],pads:[[-10.62,-.75],[-10.05,5.22],[-8,-5.3],[-5.83,.77],[-1.77,4.21],[-1.29,.74],[.34,-3.73],[4,2.19],[4.54,-1.82],[8.67,-4.31],[8.74,.28]]},{path:[[-12.34,1.07],[-8.98,1.07],[-8.98,4.87],[-1.69,5.22],[-1.69,1.89],[-5.8,1.74],[-5.8,-4.83],[5.98,-4.85],[5.98,-1.08],[1.54,-1.27],[1.54,4.89],[12.34,4.89]],pads:[[-8.48,-4.12],[-7.99,-.63],[-7.02,2.35],[-3.83,-.21],[-2.28,-3.16],[-.2,1.85],[-.17,4.87],[3.33,-3.1],[3.46,1.94],[8.59,-4.7],[8.61,2.41]]},{path:[[-12.4,-2.63],[-8.35,-2.63],[-8.35,4.17],[-6.47,5],[-4.75,4.17],[-4.75,-3.99],[-1.07,-3.99],[-1.07,4.36],[.81,5.23],[3.16,4.36],[3.16,-3.77],[6.65,-3.77],[6.65,2.25],[12.4,2.25]],pads:[[-10.67,4.69],[-10.21,-4.87],[-10.14,.6],[-6.55,-1.79],[-3.4,5.17],[-2.84,-.4],[1.19,1.65],[2.86,-5.41],[6.01,3.64],[8,-4.82],[9.01,-.28]]},{path:[[-12.46,-4.66],[4.83,-4.66],[4.83,-.36],[-8.33,-.87],[-8.33,4.61],[6.46,4.34],[6.46,2.27],[12.46,2.27]],pads:[[-10.72,1.74],[-10.16,5.88],[-9.68,-2.69],[-5.59,1.77],[-4.99,-2.64],[-2.94,2.24],[-1.91,-2.77],[-.28,2.37],[1.23,-2.64],[5.39,1.35],[6.95,-5.25],[9.03,4.82]]},{path:[[-12.53,3.74],[-8.43,3.74],[-7.25,-.47],[-8.43,-4.66],[-4.47,-4.66],[-4.47,3.74],[-1.02,3.74],[.16,-.4],[-1.02,-4.02],[2.89,-4.02],[2.89,3.94],[6.72,3.94],[6.72,-2.83],[12.53,-2.83]],pads:[[-10.33,-2.92],[-9.76,5.57],[-9.76,1.08],[-6.06,3.55],[-2.44,.07],[-1.99,-4.81],[-1.48,5.61],[2.65,5.68],[4.33,-4.44],[4.78,1.07],[7.9,5.57],[8.99,.07]]},{path:[[-12.59,0],[-8.28,0],[-8.28,-4.52],[-.74,-4.89],[-.74,1.02],[-4.76,1.04],[-4.76,5.03],[4.82,5.06],[4.82,.15],[2.22,-.17],[2.22,-5.15],[6.86,-4.85],[6.86,-2.28],[12.59,-2.28]],pads:[[-10.35,2.74],[-10.32,-4.81],[-7.16,.8],[-6.15,5.3],[-3.55,-1.8],[-1.97,3.2],[1.08,-5.69],[2.15,2.31],[4.8,-1.72],[5.83,5.71],[7.9,.27],[8.96,-5.19]]},{path:[[-12.65,2.83],[-8.51,2.83],[-8.51,-3.92],[-5.54,-3.92],[-5.54,-1.18],[-3.97,-1.18],[-3.97,4.72],[-.97,4.72],[-.97,-3.68],[2.54,-3.68],[2.54,-1.1],[4.11,-1.1],[4.11,4.12],[6.79,4.12],[6.79,-2.67],[12.65,-2.67]],pads:[[-10.97,.02],[-10.95,5.63],[-9.38,-5.42],[-6.16,1.1],[-5.24,5.56],[-4.17,-5.37],[.57,5.6],[1.55,.57],[2.62,-5.37],[8.79,0],[8.89,5.11],[8.91,-5.37]]},{path:[[-12.71,2.77],[-9.25,2.77],[-9.25,-4.59],[-2.74,-4.92],[-2.74,-1.26],[-6.27,-.86],[-6.27,5.09],[3.41,5.05],[3.41,1.17],[.18,1.39],[.18,-4.7],[6.7,-5.12],[6.7,0],[12.71,0]],pads:[[-10.95,-.38],[-10.45,-5.86],[-8.3,5.14],[-6.22,-2.84],[-3.71,2.13],[-1.67,-5.76],[-1.6,-.23],[.93,3.23],[2.55,-2.82],[3.66,-.37],[6.64,1.74],[8.81,-3.36]]},{path:[[-12.77,-3.96],[-8.6,-3.96],[-8.6,4.42],[-5.27,4.42],[-5.27,1.33],[-3.7,1.33],[-3.7,-4.46],[-.92,-4.46],[-.92,4.57],[2.28,4.57],[2.28,1.37],[3.85,1.37],[3.85,-4.31],[6.85,-4.31],[6.85,2.51],[12.77,2.51]],pads:[[-10.51,5.56],[-10.51,-.45],[-7.92,-5.47],[-6.8,.02],[-2.67,4.97],[.9,-2.95],[1.53,-.02],[3.04,-5.52],[3.51,5.47],[8.7,-.47],[8.71,4.48],[8.83,-5.44]]},{path:[[-12.83,-1.9],[-9.25,-1.9],[-9.25,5.37],[.95,5.05],[.95,.93],[-5.5,1.05],[-5.5,-4.93],[6.84,-4.97],[6.84,-1.51],[3.99,-1.38],[3.99,4.71],[12.83,4.71]],pads:[[-11.14,-4.36],[-11.07,1.16],[-11.02,4.71],[-7.38,-1.33],[-6.89,-5.87],[-6.31,3.08],[-2.73,-2.31],[-1.74,3.06],[2.9,-2.35],[2.91,5.61],[7.16,2.21],[7.73,-5.93]]},{path:[[-12.89,3.03],[-8.24,3.03],[-9.12,-4.93],[-5.33,-4.93],[-4.39,4.38],[-.63,4.38],[-1.7,-4.49],[2.26,-4.49],[3.35,3.92],[7.57,3.92],[6.27,-2.77],[12.89,-2.77]],pads:[[-11.13,5.49],[-10.54,.44],[-7.02,3.48],[-6.9,-2.06],[-3.35,-4.59],[-2.78,1.94],[.32,-2.62],[.9,5.38],[4.51,-1.52],[8.63,-.49],[9.13,-5.53],[9.21,4.4]]},{path:[[-12.96,4.53],[4.37,4.53],[4.37,1.71],[-8.05,1.31],[-8.05,-4.71],[-1.75,-4.55],[-1.75,-1.27],[6.93,-1.22],[6.93,-4.39],[12.96,-4.39]],pads:[[-11.11,2],[-10.2,-4.49],[-9.69,-.4],[-4.9,-1.39],[-1.25,-5.9],[.24,-2.97],[3.85,6.08],[3.96,-2.9],[5.96,2.06],[6.58,5.12],[7.59,-5.96],[9.16,-1.39]]},{path:[[-13.02,4.18],[-8.76,4.18],[-8.76,-4.17],[-4.62,-4.17],[-4.62,3.94],[-.82,3.94],[-.82,-3.87],[3.1,-3.87],[3.1,1.26],[6.99,1.26],[6.99,-2.2],[13.02,-2.2]],pads:[[-11.21,1.9],[-9.11,-5.67],[-7,4.39],[-6.59,-.54],[-2.82,1.41],[-1.93,-5.07],[-.8,5.44],[1.33,-1.15],[2.33,-5.66],[4.87,-.61],[8.99,-4.53],[9.01,-.06]]},{path:[[-13.08,-1.1],[-9.68,-1.1],[-9.68,-5.5],[-1.82,-5.19],[-1.82,-2.28],[-6.25,-1.81],[-6.25,5.08],[6.44,5.13],[6.44,1.18],[1.66,1.24],[1.66,-5.02],[13.08,-5.02]],pads:[[-11.28,1.09],[-11.21,-5.43],[-8.09,5.47],[-6.57,-3.49],[-4.49,1.44],[-.36,2.55],[-.33,-.97],[.23,-4.94],[3.34,2.99],[4.29,-1.91],[7.97,1.06],[8.95,5.46],[9.01,-2.97]]},{path:[[-13.14,-3.23],[-8.85,-3.23],[-10.03,.47],[-8.85,4.68],[-4.97,4.68],[-4.97,-4.95],[-.77,-4.95],[-1.95,.48],[-.77,4.79],[2.84,4.79],[2.84,-4.87],[7.05,-4.87],[7.05,2.05],[13.14,2.05]],pads:[[-11.37,-5.7],[-11.26,4.9],[-7.62,1.85],[-7.16,-2.19],[-3.5,5.33],[-3.08,-3.09],[.63,1.91],[1.13,-5.13],[4.76,.81],[4.84,3.79],[5.26,-2.09],[9.02,-.58],[9.47,4.4]]},{path:[[-13.2,5.04],[5.1,5.04],[5.1,.24],[-8.8,.85],[-8.8,-4.93],[6.82,-4.8],[6.82,-2.46],[13.2,-2.46]],pads:[[-11.43,-1.01],[-10.86,-5.61],[-8.75,3.39],[-6.68,-1.5],[-3.05,2.88],[-.48,-2.51],[.11,2.97],[2.61,2.94],[4.26,-2.62],[5.72,6.02],[6.23,-.6],[7.92,1.93],[8.94,-5.07]]},{path:[[-13.26,-4.41],[-8.93,-4.41],[-8.93,3.91],[-6.92,1.99],[-4.69,3.91],[-4.69,-4.69],[-.72,-4.69],[-.72,4.43],[1.29,2.26],[3.21,4.43],[3.21,-5.07],[7.12,-5.07],[7.12,3.2],[13.26,3.2]],pads:[[-11.48,-1.73],[-7.81,5.8],[-6.83,.23],[-6.24,-5.66],[-2.64,3.73],[-2.55,-1.27],[.6,5.75],[1.55,-5.21],[5.13,2.29],[5.26,-2.17],[8.38,-5.77],[8.89,5.77],[9.3,.74]]},{path:[[-13.32,-1.16],[-8.16,-1.16],[-8.16,4.16],[.13,4.76],[.13,.91],[-3.83,.82],[-3.83,-4.83],[6.76,-5.26],[6.76,-1.49],[3.63,-1.55],[3.63,.35],[6.89,.06],[6.89,3.42],[13.33,3.42]],pads:[[-10.97,1.9],[-10.91,-3.67],[-7.31,5.98],[-5.73,.95],[-4.14,-6.17],[-3.19,2.45],[-2.16,-1.06],[1.04,5.9],[1.49,-3.15],[3.63,1.86],[7.21,5.84],[7.72,-6.06],[8.85,-.14]]},{path:[[-13.39,3.44],[-9.01,3.44],[-7.83,-.44],[-9.01,-4.42],[-5.04,-4.42],[-5.04,4.42],[-.67,4.42],[.51,-.41],[-.67,-4.06],[2.94,-4.06],[2.94,3.96],[7.18,3.96],[7.18,-3.02],[13.39,-3.02]],pads:[[-11.53,5.79],[-10.5,-5.75],[-10.06,.2],[-6.9,4.2],[-2.71,-2.23],[-2.65,1.23],[-2.14,-5.33],[3.47,5.72],[3.58,-5.81],[5.06,.69],[8.74,5.67],[9.21,-5.2],[9.81,-.22]]},{path:[[-13.45,-2.84],[-9.96,-2.84],[-9.96,4.95],[-2.95,4.49],[-2.95,.95],[-6.75,.84],[-6.75,-5.11],[3.67,-5.03],[3.67,-1.11],[.2,-1.5],[.2,4.91],[7.21,5.35],[7.21,0],[13.45,0]],pads:[[-11.6,.38],[-11.56,5.87],[-8.47,-2.68],[-8,-6.23],[-6.46,2.81],[-1.78,-3.17],[-1.71,.33],[-1.14,5.91],[1.94,-3.16],[2.96,1.85],[4.97,-6.12],[6.1,-1.66],[9.71,2.88]]},{path:[[-13.51,4.64],[-9.09,4.64],[-9.09,-4.95],[-5.48,-4.95],[-5.48,-1.48],[-3.91,-1.48],[-3.91,4.15],[-.62,4.15],[-.62,-5.01],[2.59,-5.01],[2.59,-1.5],[4.16,-1.5],[4.16,4.14],[7.25,4.14],[7.25,-3.82],[13.51,-3.82]],pads:[[-11.63,-5.23],[-11.21,-1.75],[-11.12,2.61],[-5.94,1.15],[-4.81,5.73],[-3.4,-5.27],[-2.8,-2.37],[1.31,3.68],[1.35,-.74],[4.98,-2.77],[8.59,-5.84],[8.68,5.73],[9.65,-.74]]},{path:[[-13.57,-1.95],[-9.42,-1.95],[-9.42,5.28],[.97,5],[.97,.56],[-5.6,.37],[-5.6,-5.17],[6.96,-5.26],[6.96,-1.63],[4.06,-1.34],[4.06,4.84],[13.57,4.84]],pads:[[-11.63,5.86],[-11.26,-.29],[-8.04,-2.16],[-6.48,2.27],[-3.45,-2.75],[-1.78,3.32],[.23,-2.74],[2.3,-.23],[3.34,5.82],[4.4,-3.17],[6.45,1.29],[9.56,2.73],[9.57,-3.74]]},{path:[[-13.63,-3.66],[-9.65,-3.66],[-8.7,4.15],[-4.26,4.15],[-5.29,-4.05],[-1.69,-4.05],[-.46,4.33],[3.83,4.33],[2.9,-4.55],[6.84,-4.55],[7.79,2.72],[13.63,2.72]],pads:[[-11.68,-1.3],[-11.19,3.71],[-10.65,-5.92],[-7.11,1.12],[-7.03,-3.42],[-2.92,.6],[-2.33,5.62],[-1.86,-5.93],[.78,-1.82],[1.22,2.11],[5.35,-1.87],[5.91,2.07],[9.55,5.57]]},{path:[[-13.69,-4.63],[4.7,-4.63],[4.7,-1.99],[-8.66,-1.51],[-8.66,5.17],[-1.88,4.67],[-1.88,1.18],[7.45,1.09],[7.45,4.49],[13.69,4.49]],pads:[[-11.3,1.78],[-11.28,-6.33],[-10.81,-1.32],[-10.71,5.74],[-6.09,1.74],[-5.51,-6.28],[-2.95,.24],[-1.38,6.23],[-.42,-6.33],[1.67,3.29],[5.94,4.67],[6.42,-4.84],[6.44,-.76],[9.45,1.7]]},{path:[[-13.76,-2.66],[-9.26,-2.66],[-9.26,4.68],[-4.83,4.68],[-4.83,-1.33],[-1.15,-1.33],[-1.15,4.26],[3.42,4.26],[3.42,-4.53],[7.38,-4.53],[7.38,3.44],[13.76,3.44]],pads:[[-11.83,-5.49],[-11.3,.07],[-10.75,6.13],[-6.67,1.54],[-3.58,-3.86],[-3.06,2.05],[.1,6.13],[.67,1.09],[1.72,-4.97],[5.24,-.87],[5.29,4.07],[8.97,-5.86],[10.01,6.01],[10.03,.63]]},{path:[[-13.82,-1.12],[-9.84,-1.12],[-9.84,-5.39],[-1.85,-5.12],[-1.85,-1.93],[-6.35,-1.89],[-6.35,5.32],[6.55,5.42],[6.55,1.28],[1.69,1.19],[1.69,-5.14],[13.82,-5.14]],pads:[[-11.99,1.69],[-11.99,-4.39],[-9.24,.24],[-7.25,6.15],[-7.2,-2.84],[-3.55,1.14],[-.41,-1.3],[.56,2.16],[1.01,-6.34],[3.22,3.15],[3.67,-2.25],[7.92,1.19],[8.96,5.75],[9.35,-3.28]]},{path:[[-13.88,3.88],[-9.34,3.88],[-9.34,-5.22],[-7.24,-6.27],[-5.18,-5.22],[-5.18,4.64],[-1.1,4.64],[-1.1,-5.23],[1,-6.28],[3.15,-5.23],[3.15,4.72],[7.45,4.72],[7.45,-3.25],[13.88,-3.25]],pads:[[-11.92,-3.01],[-11.45,1.46],[-11.38,6.03],[-7.37,3.47],[-7.27,-2.51],[-3.71,-5.91],[-3.2,-1.92],[-3.11,1.99],[1.11,.06],[1.58,5.48],[5.13,-2.49],[5.16,2.04],[8.83,5.51],[9.92,-.39]]},{path:[[-13.94,5],[-9.75,5],[-9.75,-5.74],[7.97,-5.48],[7.97,-1.08],[-5.77,-1.5],[-5.77,4.7],[1.17,4.82],[1.17,2.04],[13.94,2.04]],pads:[[-12.08,2.54],[-12.02,-1.81],[-8.94,6.12],[-7.42,1.7],[-6.27,-2.86],[-3.78,.54],[-1.14,-3.37],[-.05,1.65],[1.49,-3.88],[4.15,4.67],[4.55,-3.46],[8.82,-6.38],[9.76,4.63],[9.88,-.95]]},{path:[[-14,-2.86],[-9.43,-2.86],[-10.61,.44],[-9.43,4.41],[-4.9,4.41],[-4.9,-4.36],[-1.05,-4.36],[-2.23,.49],[-1.05,4.85],[3.52,4.85],[3.52,-4.92],[7.51,-4.92],[7.51,3.06],[14,3.06]],pads:[[-12.04,4.98],[-12.02,-5.58],[-6.92,-4.01],[-6.81,1.48],[-3.83,5.98],[-.14,-5.59],[-.04,1.04],[.99,-1.97],[4.53,6.01],[5.54,1.04],[5.65,-2.99],[8.75,-5.96],[9.27,5.04],[9.32,.05]]},{path:[[-14.06,1.25],[-8.59,1.25],[-8.59,-4.66],[.13,-4.43],[.13,-.92],[-4.03,-.99],[-4.03,5.13],[7.11,5.15],[7.11,1.96],[3.83,2.01],[3.83,-.8],[7.25,-.11],[7.25,-3.69],[14.06,-3.69]],pads:[[-11.09,-.49],[-10.58,4.09],[-9.57,-6.47],[-6.36,2.04],[-5.37,6.11],[-5.34,-1.91],[-3.3,-6.48],[-1.7,2.6],[.85,0],[2.47,3.02],[2.9,-3.45],[7.05,6.54],[9.25,-6.43],[9.76,-1.41]]},{path:[[-14.12,-4.11],[-9.51,-4.11],[-9.51,4.95],[-7.37,2.53],[-5.25,4.95],[-5.25,-5.45],[-1,-5.45],[-1,4.46],[1.14,2.28],[3.26,4.46],[3.26,-5.12],[7.58,-5.12],[7.58,2.88],[14.12,2.88]],pads:[[-12.22,-.61],[-11.13,-6.04],[-7.48,.86],[-6.92,5.89],[-3.34,2.44],[-2.88,-3.13],[.81,.38],[1.29,-6.14],[2.35,5.87],[5.48,1.85],[5.52,-2.14],[9.12,-6.02],[9.16,4.85],[9.7,-.1]]},{path:[[-14.19,2.9],[-10.68,2.9],[-10.68,-4.52],[-3.16,-4.76],[-3.16,-1.38],[-7.24,-.81],[-7.24,5.1],[3.94,4.97],[3.94,1.04],[.21,1.6],[.21,-5.11],[7.73,-5.57],[7.73,0],[14.19,0]],pads:[[-12.25,-4.5],[-10.75,4.94],[-9.08,2.06],[-8.62,-1.48],[-5.49,-2.96],[-4.47,2.04],[-.74,-6],[.26,3.02],[2.35,-.97],[5,6.06],[5.93,.44],[6.04,-3.49],[9.64,2.52],[9.66,-3]]},{path:[[-14.25,3.07],[-9.59,3.07],[-9.59,-5.51],[-5.69,-5.51],[-5.69,-1.65],[-4.12,-1.65],[-4.12,5.16],[-.95,5.16],[-.95,-5.46],[2.9,-5.46],[2.9,-1.64],[4.47,-1.64],[4.47,5.32],[7.65,5.32],[7.65,-2.7],[14.25,-2.7]],pads:[[-12.31,.35],[-11.79,5.3],[-11.79,-5.56],[-7.65,-3.13],[-6.5,1.93],[-5.57,6.34],[-2.9,-2.56],[1.19,-2.2],[1.67,.86],[2.33,4.8],[4.4,-6.14],[5.9,-2.12],[9.52,2.87],[9.54,-4.65]]},{path:[[-14.31,1.99],[-10.1,1.99],[-10.1,-5.15],[1.04,-5.7],[1.04,-.94],[-6,-.4],[-6,5.4],[7.47,5.54],[7.47,1.76],[4.36,1.3],[4.36,-4.94],[14.31,-4.94]],pads:[[-12.38,4.5],[-12.27,-1.06],[-11.23,-6.58],[-8.72,2.49],[-7.11,-3.08],[-7.09,6.4],[-4.07,1.92],[-1.41,-3.11],[1.72,.5],[2.72,-5.48],[4.78,3.51],[6.32,-2.07],[8.47,6.46],[8.52,-6.58],[10.09,2.01]]},{path:[[-14.37,4.34],[-9.16,4.34],[-10.19,-4.67],[-5.89,-4.67],[-4.76,5.05],[-.65,5.05],[-1.32,-5.53],[2.91,-5.53],[3.68,5.24],[8.38,5.24],[7.04,-3.54],[14.37,-3.54]],pads:[[-11.81,2.25],[-11.37,-6.15],[-11.31,6.32],[-7.69,1.3],[-4.11,-4.63],[-3.04,-.74],[-2.57,2.89],[1.07,1.31],[1.09,-2.67],[1.17,6.3],[5.25,-1.2],[5.33,2.83],[6.27,-5.71],[10,-1.11],[10.43,4.29]]},{path:[[-14.43,-5.48],[4.76,-5.48],[4.76,-1.77],[-8.78,-2],[-8.78,5.66],[-1.91,5.6],[-1.91,1.29],[7.55,1.15],[7.55,5.32],[14.43,5.32]],pads:[[-11.37,1.94],[-10.94,-3.55],[-9.93,6.37],[-6.29,.37],[-6.24,3.93],[-5.17,-3.68],[-3.09,.34],[-2.64,-3.57],[-.01,-3.61],[.6,4.32],[3.12,-3.56],[4.77,3.39],[5.2,-6.67],[5.27,-.61],[9.42,3.32]]},{path:[[-14.49,-3.29],[-9.76,-3.29],[-9.76,5.23],[-5.68,5.23],[-5.68,-4.57],[-.84,-4.57],[-.84,4.67],[3.1,4.67],[3.1,-1.17],[7.78,-1.17],[7.78,3.18],[14.49,3.18]],pads:[[-12.45,-.77],[-11.99,-5.73],[-11.54,5.21],[-7.87,1.71],[-7.86,-3.77],[-3.69,-2.29],[-3.11,1.82],[-1.58,5.8],[-.51,-6.2],[1.02,.23],[3.04,6.32],[5.14,1.83],[5.71,-3.28],[10.36,.29],[10.37,5.8]]},{path:[[-14.55,0],[-9.48,0],[-9.48,5.15],[-.85,5.73],[-.85,-.93],[-5.45,-1.32],[-5.45,-5.68],[5.52,-5.02],[5.52,.13],[2.55,.39],[2.55,5.47],[7.86,5.41],[7.86,2.54],[14.56,2.54]],pads:[[-12.53,-2.14],[-12.09,2.32],[-9.94,6.29],[-7.91,-2.16],[-6.91,1.86],[-3.69,3.88],[-2.64,.76],[-2.21,-3.74],[.91,4.38],[.96,.88],[3.58,-2.63],[5.59,2.91],[7.25,-6.61],[10.3,-.15],[10.33,5.32]]},{path:[[-14.62,-4.58],[-9.84,-4.58],[-9.84,4.37],[-5.4,4.37],[-5.4,-1.15],[-.79,-1.15],[-.79,4.27],[3.47,4.27],[3.47,-4.52],[7.84,-4.52],[7.84,2.99],[14.62,2.99]],pads:[[-12.17,4.78],[-12.15,-1.22],[-9.95,-6.24],[-7.99,1.69],[-6.91,6.15],[-6.82,-2.32],[-3.2,1.78],[-1.61,-3.73],[.89,6.23],[1.41,.71],[5.61,3.77],[6.04,-1.22],[9.27,-6.35],[9.7,.71],[10.21,5.76]]},{path:[[-14.68,5.27],[-10.01,5.27],[-10.01,-5.68],[8.18,-5.78],[8.18,-1.78],[-5.92,-1.61],[-5.92,5.21],[1.2,5.07],[1.2,2.15],[14.68,2.15]],pads:[[-12.62,2.35],[-12.08,-6.8],[-8.03,2.72],[-6.88,-3.28],[-6.41,6.8],[-3.76,1.79],[-2.84,-3.65],[.41,-3.69],[.84,6.86],[.87,.84],[4.96,-3.76],[5.47,.31],[9.62,-6.26],[9.67,-.68],[10.72,4.78]]},{path:[[-14.74,3.51],[-9.92,3.51],[-9.92,-4.94],[-8.14,-5.92],[-6.64,-4.94],[-6.64,5.4],[-2.53,5.4],[-2.53,-5.29],[-.74,-6.35],[.53,-5.29],[.53,4.73],[4.42,4.73],[4.42,-4.55],[6.2,-5.46],[7.91,-4.55],[7.91,2.42],[14.74,2.42]],pads:[[-12.77,.58],[-11.1,-6.39],[-9.08,4.67],[-4.86,-4.36],[-4.47,-1.3],[-4.45,2.17],[-.83,5.2],[1.91,-6.39],[2.32,1.69],[2.41,-2.9],[7.02,4.58],[8.55,-6.43],[9.68,.11],[10.23,-3.29],[10.69,4.68]]},{path:[[-14.8,-1.3],[-9.01,-1.3],[-9.01,4.91],[.14,5.25],[.14,1.07],[-4.22,1.47],[-4.22,-5.26],[7.46,-5.52],[7.46,-2.21],[4.01,-1.68],[4.01,.34],[7.6,.41],[7.6,3.84],[14.8,3.84]],pads:[[-12.75,-3.28],[-11.66,1.76],[-6.5,-2.24],[-6.47,1.72],[-5.52,6.77],[-4.5,-6.71],[-1.84,-2.36],[-1.83,3.16],[1.25,6.7],[1.78,1.29],[3.28,-2.8],[5.43,3.72],[7.98,-6.84],[9,.18],[10.61,6.29]]},{path:[[-14.86,-4.82],[-10.01,-4.82],[-8.83,.55],[-10.01,5.51],[-6.37,5.51],[-6.37,-5.1],[-3.12,-5.1],[-1.94,.49],[-3.12,4.89],[.87,4.89],[.87,-4.93],[4.38,-4.93],[5.56,.45],[4.38,4.49],[7.98,4.49],[7.98,-3.39],[14.86,-3.39]],pads:[[-12.26,-2.87],[-11.85,4.55],[-11.19,.08],[-7.59,-5.9],[-4.52,-1.43],[-4.5,6.61],[-4.44,2.54],[-1.45,-5.82],[1.28,6.52],[2.73,-2.39],[2.8,2.06],[6.89,6.68],[7.48,-5.39],[10.12,4.1],[10.6,-.48]]},{path:[[-14.92,3.28],[-10.96,3.28],[-10.96,-5.3],[-3.24,-5.04],[-3.24,-1.34],[-7.42,-1.53],[-7.42,6.09],[4.04,6.01],[4.04,1.59],[.22,1.94],[.22,-5.78],[7.93,-6.16],[7.93,0],[14.92,0]],pads:[[-12.91,-5.86],[-12.88,1.17],[-9.3,-1.85],[-9.29,1.65],[-9.2,6.71],[-6.1,-6.8],[-5.54,-3.32],[-5.08,3.67],[-1.95,-.77],[-1.5,-3.3],[-.92,-6.87],[1.7,4.21],[3.69,-3.36],[6.42,2.17],[9.53,-6.77],[10.08,-1.91]]},{path:[[-14.99,-3.74],[-10.09,-3.74],[-10.09,4.63],[-7.45,4.63],[-7.45,1.39],[-5.88,1.39],[-5.88,-4.79],[-3.09,-4.79],[-3.09,4.47],[-.13,4.47],[-.13,1.34],[1.44,1.34],[1.44,-5.14],[4.33,-5.14],[4.33,4.44],[8.04,4.44],[8.04,-3.51],[14.99,-3.51]],pads:[[-12.86,-5.93],[-12.43,4.59],[-12.33,-1.5],[-7.8,-.51],[-7.2,-6.44],[-6.22,6.52],[-5.08,3.1],[-.92,-1.51],[2.19,3.04],[4.28,6.03],[5.29,-6.49],[6.24,1.54],[6.25,-2.52],[9.95,-5.93],[10.48,-.47],[10.48,4.97]]},{path:[[-15.05,-2.02],[-10.35,-2.02],[-10.35,5.15],[1.06,5.07],[1.06,.52],[-6.15,.32],[-6.15,-5.71],[7.65,-5.06],[7.65,-1.54],[4.46,-1.33],[4.46,5],[15.05,5]],pads:[[-12.96,.05],[-12.48,5.6],[-11.99,-4.33],[-8.26,2.15],[-7.83,-2.92],[-4.65,2.1],[-3.08,-2.92],[-1.62,2.55],[2.54,.66],[2.67,5.53],[3.09,-6.94],[4.25,-2.84],[7.22,6.66],[7.31,1.63],[9.4,-6.33],[9.85,-1.82]]},{path:[[-15.11,5.07],[-9.63,5.07],[-10.72,-5.21],[-7.39,-5.21],[-6.17,4.66],[-2.31,4.66],[-3.14,-5.35],[-.18,-5.35],[1.16,4.49],[5.15,4.49],[4.14,-4.41],[7.74,-4.41],[8.47,4.17],[15.11,4.17]],pads:[[-12.5,-2.51],[-12.49,1.98],[-12.46,-5.96],[-8.37,6.56],[-4.68,1.02],[-4.68,-2.44],[-4.65,-5.97],[-2.72,6.53],[2.06,-2.94],[2.51,.47],[3.02,6.46],[3.54,-5.58],[6.75,-6.48],[8.76,6.02],[9.9,-4.56],[10.81,1.49]]},{path:[[-15.17,-5.72],[5.9,-5.72],[5.9,-.92],[-10.17,-.5],[-10.17,6.11],[7.89,5.47],[7.89,2.79],[15.17,2.79]],pads:[[-13.12,-3.45],[-12.59,5.61],[-12.58,1],[-8.43,-2.94],[-7.9,2.48],[-3.8,-3.48],[-3.78,3.97],[-2.63,1.02],[-.06,-3.02],[1.46,4.05],[3.03,-3.92],[5.16,3.59],[6.65,1.05],[8.68,-4.42],[10.34,5.6],[10.88,.53]]},{path:[[-15.23,3.97],[-9.88,3.97],[-10.62,-5.8],[-6.86,-5.8],[-5.86,4.84],[-2.67,4.84],[-3.41,-5.57],[.66,-5.57],[1.5,5.34],[5.05,5.34],[3.74,-5.25],[7.74,-5.25],[8.61,2.63],[15.23,2.63]],pads:[[-13.12,6.47],[-12.6,-1.98],[-12.12,1.37],[-11.56,-6.64],[-8.43,-2],[-7.99,5.48],[-7.94,2.46],[-4.86,-5.64],[-2.23,6.48],[-1.15,-2.6],[-.65,1.95],[2.53,-6.49],[6.09,-2.55],[7.58,3.89],[8.71,-6.6],[10.21,-.49]]},{path:[[-15.29,0],[-9.71,0],[-9.71,5.78],[-.87,5.86],[-.87,-1.08],[-5.58,-1.3],[-5.58,-5.82],[5.65,-5.39],[5.65,.1],[2.61,.04],[2.61,6.17],[8.04,5.82],[8.04,2.77],[15.29,2.77]],pads:[[-12.22,1.98],[-11.05,6.96],[-7.46,3.99],[-7.46,-6.97],[-7.42,-.97],[-3.78,.44],[-3.29,4.01],[-2.28,-4.04],[.77,3.56],[.86,.57],[1.35,6.52],[4,-3.04],[6.09,3.03],[7.11,-7.02],[10.66,.44],[10.77,5.48]]},{path:[[-15.35,-5.33],[-10.34,-5.33],[-10.34,4.9],[-6.54,4.9],[-6.54,-5.33],[-2.98,-5.33],[-2.98,4.68],[.99,4.68],[.99,-5.78],[4.82,-5.78],[4.82,1.56],[8.24,1.56],[8.24,-3.08],[15.35,-3.08]],pads:[[-13.29,-2.66],[-12.7,2.95],[-10.1,6.91],[-8.55,-1.04],[-8.54,1.86],[-7.47,-6.55],[-5.42,5.92],[-1.77,6.87],[-1.76,-6.56],[-.81,.94],[2.31,6.46],[2.88,-1.63],[2.91,2.36],[5.99,3.84],[7.48,-4.62],[11.19,-.56]]},{path:[[-15.42,-5.73],[-10.7,-5.73],[-10.7,6.58],[8.74,6.32],[8.74,1.8],[-6.33,1.57],[-6.33,-5.76],[1.28,-5.44],[1.28,-2.34],[15.42,-2.34]],pads:[[-13.36,1.95],[-13.34,-3.14],[-12.72,6.86],[-8.65,-1.48],[-8.1,3.42],[-7.66,-6.54],[-4.42,-.56],[-3.5,-3.62],[-2.83,4.5],[.73,3.37],[2.33,.01],[2.77,-5.53],[5.9,4.36],[7.55,-.63],[10.69,-4.53],[11.11,3.87]]},{path:[[-15.48,-4.21],[-10.42,-4.21],[-11.6,.55],[-10.42,5.5],[-6.9,5.5],[-6.9,-5.02],[-2.94,-5.02],[-4.12,.58],[-2.94,5.75],[.71,5.75],[.71,-4.49],[4.78,-4.49],[3.6,.57],[4.78,5.71],[8.31,5.71],[8.31,-4.18],[15.48,-4.18]],pads:[[-13.37,-6.65],[-13.28,-1.6],[-12.82,5.33],[-9.17,-4.61],[-8.72,1.37],[-4.97,6.35],[-3.49,-6.71],[-1.36,-2.1],[-1.32,2.37],[1.65,-6.63],[1.7,6.75],[5.81,-.63],[6.41,3.85],[6.94,-5.63],[10.54,-2.11],[10.62,1.78]]},{path:[[-15.54,-1.35],[-9.51,-1.35],[-9.51,5.19],[.15,5.54],[.15,.82],[-4.46,1.14],[-4.46,-5.81],[7.88,-6.12],[7.88,-2.26],[4.24,-1.56],[4.24,.62],[8.03,.49],[8.03,3.97],[15.54,3.97]],pads:[[-13.49,-4.15],[-12.96,1.4],[-11.93,5.32],[-8.26,6.92],[-7.73,-1.18],[-6.65,3.34],[-5.04,-7.1],[-3,2.84],[-1.01,-3.11],[.6,6.84],[1.65,-.15],[4.73,-4.05],[4.82,2.92],[8.9,-1.62],[10.44,6.82],[10.49,-4.68],[10.51,.86]]},{path:[[-15.6,3.07],[-10.5,3.07],[-10.5,-4.58],[-8.61,-2.33],[-6.63,-4.58],[-6.63,4.69],[-2.91,4.69],[-2.91,-5.32],[-1.02,-2.72],[1.05,-5.32],[1.05,4.7],[4.73,4.7],[4.73,-5.66],[6.62,-2.89],[8.37,-5.66],[8.37,2.59],[15.6,2.59]],pads:[[-13,5.31],[-12.46,1.2],[-12.35,-3.24],[-8.73,2.76],[-7.72,-5.72],[-5.62,6.73],[-4.68,-1.2],[-1.01,2.28],[-.97,-.79],[-.54,5.33],[.13,-6.76],[4.8,6.2],[6.33,-6.78],[6.74,2.71],[10.99,-5.27],[11.03,5.31],[11.04,-.3]]},{path:[[-15.66,-3.56],[-11.7,-3.56],[-11.7,6.22],[-3.46,6.32],[-3.46,1.59],[-7.93,.96],[-7.93,-6.5],[4.31,-6.59],[4.31,-1.61],[.23,-1.98],[.23,6.86],[8.47,6.29],[8.47,0],[15.66,0]],pads:[[-13.59,3.89],[-13.5,-.25],[-13.03,-5.23],[-9.91,-3.67],[-9.83,.34],[-9.3,3.25],[-6.29,3.27],[-5.68,-.62],[-5.19,-4.23],[-1.56,.35],[-1.5,4.81],[2.53,4.8],[2.54,-4.15],[6.71,-.13],[6.82,4.31],[10.86,2.75],[11.4,-2.67]]},{path:[[-15.72,-4.45],[-10.58,-4.45],[-10.58,5.18],[-7.7,5.18],[-7.7,1.55],[-6.13,1.55],[-6.13,-5.9],[-2.87,-5.9],[-2.87,4.89],[.05,4.89],[.05,1.47],[1.62,1.47],[1.62,-4.91],[4.69,-4.91],[4.69,5.61],[8.44,5.61],[8.44,-3.61],[15.72,-3.61]],pads:[[-13.12,-1.75],[-13.09,2.64],[-12.61,-6.33],[-8.96,-5.85],[-8.4,-1.84],[-7.78,6.8],[-4.8,2.75],[-1.15,6.68],[-1.03,-1.27],[2.02,-6.8],[2.52,3.72],[6.63,2.16],[6.67,-3.74],[9.8,6.76],[9.84,-6.32],[10.79,2.7],[10.94,-1.26]]},{path:[[-15.78,1.32],[-11.28,1.32],[-11.28,6.49],[-2.12,6.04],[-2.12,1.95],[-7.28,2.57],[-7.28,-5.49],[7.51,-5.51],[7.51,-1.72],[1.94,-1.49],[1.94,6.02],[15.79,6.02]],pads:[[-13.67,4.78],[-13.58,-1.27],[-9.02,-3.18],[-8.44,3.29],[-6.36,-7.31],[-5.3,.33],[-4.78,4.32],[-3.77,-3.18],[-1.13,.78],[-.68,-7.16],[-.14,4.28],[1.4,7.3],[3.98,-3.75],[5.12,3.24],[8.27,-.16],[9.27,-5.17],[11.39,3.34]]},{path:[[-15.85,-3.29],[-10.67,-3.29],[-10.67,5.79],[-7.43,5.79],[-7.43,1.74],[-5.86,1.74],[-5.86,-5.57],[-2.84,-5.57],[-2.84,5.99],[.39,5.99],[.39,1.8],[1.96,1.8],[1.96,-5.13],[4.64,-5.13],[4.64,5.55],[8.5,5.55],[8.5,-3.7],[15.85,-3.7]],pads:[[-13.76,-5.31],[-13.08,-.83],[-12.61,6.17],[-8.54,.24],[-8.53,-2.87],[-7.44,-5.85],[-4.77,5.63],[-.67,.59],[-.11,-2.36],[.36,-5.9],[2.47,6.71],[6.53,-3.41],[6.61,-.36],[6.63,2.72],[10.75,6.11],[10.79,-.89],[11.29,-5.83]]},{path:[[-15.91,5.36],[6.29,5.36],[6.29,.42],[-10.85,.49],[-10.85,-5.01],[8.41,-5.28],[8.41,-2.61],[15.91,-2.61]],pads:[[-12.77,-3.33],[-12.16,7.21],[-11.07,2.18],[-10.64,-7.32],[-7.54,-2.22],[-5.94,2.68],[-5.89,-6.77],[-3.93,7.16],[-2.89,-2.33],[-1.28,2.15],[-.76,-7.3],[1.8,-2.35],[3.41,3.21],[5.5,-3.34],[8.18,-.31],[8.18,6.68],[9.12,-6.21]]},{path:[[-15.97,4.7],[-10.35,4.7],[-11.15,-4.85],[-7.49,-4.85],[-6.4,5.94],[-2.59,5.94],[-3.49,-5.35],[.54,-5.35],[1.22,6.08],[5.3,6.08],[4.33,-5.88],[8.06,-5.88],[9.08,2.99],[15.97,2.99]],pads:[[-13.83,2.09],[-13.74,6.68],[-13.2,-4.9],[-9.07,5.67],[-9.05,-1.4],[-5.52,-5.46],[-4.99,1.59],[-1.29,-1.95],[-.85,3.07],[-.78,6.16],[2.28,-6.88],[2.78,-2.43],[2.9,2.54],[6.52,-2.36],[7.99,5.6],[9.02,-6.96],[10.69,.04]]},{path:[[-16.03,0],[-10.36,0],[-10.36,-6.7],[-.93,-6.41],[-.93,1.32],[-5.95,1.6],[-5.95,6.42],[6.03,5.79],[6.03,0],[2.78,.07],[2.78,-6.09],[8.58,-6.73],[8.58,-3.01],[16.03,-3.01]],pads:[[-13.33,2.08],[-12.77,-2.83],[-12.25,-6.86],[-9.14,1.71],[-8.19,-3.34],[-7.08,7.14],[-3.99,-4.84],[-3.36,3.19],[-2.96,-.32],[.71,4.12],[.79,-2.85],[2.23,-7.27],[3.83,2.62],[5.88,-3.84],[8.01,6.72],[10.11,-.27],[11.71,-5.37]]},{path:[[-16.09,3.52],[-10.83,3.52],[-10.83,-5.46],[-6.8,-5.46],[-6.8,1.33],[-2.77,1.33],[-2.77,-5.1],[.54,-5.1],[.54,5.57],[4.55,5.57],[4.55,-5.44],[8.64,-5.44],[8.64,3.17],[16.09,3.17]],pads:[[-13.3,-.01],[-12.82,5.5],[-12.27,-6.5],[-8.63,-3.39],[-7.59,2.99],[-4.98,-1.37],[-4.49,-5.4],[-1.41,1.99],[-.86,7],[.18,-7.01],[2.73,-2.87],[2.77,1.99],[6.37,-2.46],[6.87,4.01],[10.55,-6.45],[10.56,.64],[11.59,5.6]]},{path:[[-16.15,-5.37],[-11.4,-5.37],[-11.4,5.73],[9.31,5.97],[9.31,1.56],[-6.74,1.27],[-6.74,-5.49],[1.37,-5.88],[1.37,-2.19],[16.15,-2.19]],pads:[[-14.01,-2.96],[-13.98,1.11],[-13.92,-7.34],[-12.89,6.63],[-9.29,-2.47],[-8.75,2.63],[-7.68,-7.34],[-5.06,3.11],[-3.57,-3.89],[.1,-1.36],[1.2,3.67],[2.73,-7.42],[4.23,-.48],[6.86,4.12],[7.42,-.35],[7.86,-4.95],[11.06,.16],[11.51,6.03]]},{path:[[-16.22,-4.95],[-10.92,-4.95],[-10.92,6.09],[-8.95,7.3],[-7.16,6.09],[-7.16,-6.15],[-3.36,-6.15],[-3.36,6.23],[-1.4,7.48],[.89,6.23],[.89,-5.79],[4.51,-5.79],[4.51,5.38],[6.47,6.45],[8.7,5.38],[8.7,-3.23],[16.22,-3.23]],pads:[[-13.54,-3.03],[-13.41,6.06],[-8.86,-6.54],[-5.21,4],[-5.17,-2.44],[-5.14,.51],[-1.07,-5.56],[-1.05,1.56],[-.98,4.55],[-.98,-1.57],[2.66,6.96],[2.69,2.48],[6.72,-3.56],[6.84,.05],[6.88,3.01],[10.92,-.93],[11,5.55],[11.56,-5.92]]},{path:[[-16.28,1.61],[-10.02,1.61],[-10.02,-6.32],[.16,-5.78],[.16,-1.65],[-4.7,-1.87],[-4.7,6.43],[8.3,6.78],[8.3,2.62],[4.46,2.65],[4.46,-1.01],[8.46,-.64],[8.46,-4.76],[16.28,-4.76]],pads:[[-13.49,-.54],[-13.46,4.02],[-11.45,-7.5],[-7.82,-3],[-7.81,1.46],[-6.28,7.58],[-3.14,-3.5],[-1.6,3.98],[-1.56,.11],[1.57,-7.39],[3.58,-1.96],[5.13,5.04],[6.77,-3.95],[7.28,.97],[9.41,-6.45],[10.38,.53],[10.87,6.52],[10.97,-2.97]]},{path:[[-16.34,-3.76],[-11,-3.76],[-9.82,.51],[-11,5.12],[-6.89,5.12],[-6.89,-5.82],[-3.33,-5.82],[-2.15,.58],[-3.33,5.78],[.6,5.78],[.6,-6.02],[5.09,-6.02],[6.27,.53],[5.09,5.32],[8.77,5.32],[8.77,-4.39],[16.34,-4.39]],pads:[[-14.13,-1.61],[-14.06,-6.11],[-12.61,2.99],[-10.02,-5.05],[-9.9,6.98],[-5.34,6.52],[-4.8,-3.48],[-4.76,2.96],[-4.17,-.5],[-.66,-6.52],[2.55,5.49],[3,-2.55],[3.01,1.5],[7.22,-5.05],[10.26,5.96],[10.79,2.03],[10.84,-2.12],[11.88,-7.03]]}],Zl={50:2.552,51:2.428,61:3.718,83:2.519,84:4.574,85:3.337,86:3.65,87:4.259,88:3.584,90:4.505,91:3.668,92:4.447,93:3.723,94:4.109,95:3.271,96:4.186,97:5.538,98:2.813,99:2.905},Ql=[1,1.35,1.55,1.8,2,2.1,2.1,2.2,2.1,2.16,2.014,1.882,2.66,1.901,2.212,1.461,1.944,2.089,2.135,1.907,1.488,1.378,2.35,2.24,3.047,2.748,2.459,2.484,3.102,2.208,2.836,2.654,2.641,2.069,2.971,2.333,3.188,2.624,3.181,2.969,3.314,2.547,3.431,3.303,2.509,2.45,2.555,1.943,3.35,3,2.348,2.234,2.627,2.539,3.4,3.412,3.082,3.556,2.648,2.811,3.761,3.569,2.767,3.838,2.47,2.241,3.962,2.844,3.976,3.529,2.834,1.947,4.297,3.904,3.148,3.455,2.302,2.766,3.234,2.137,3.154,4.233,2.696,2.217,4.391,3.07,3.504,4.089,3.154,3.7,4.325,3.081,3.913,3.574,3.616,3.14,3.684,4.873,2.475,2.324],$l=[`Земли короны`,`Соляной тракт`,`Ледяные фьорды`,`Дикие сады`,`Медные горы`,`Острова гроз`,`Алые пустоши`,`Вечная ночь`,`Осколки мира`,`Последний рубеж`],eu=[`Песчаная коса|Солнечный колодец|Путь каравана|Маяк в дюнах|Оазис|Белый бархан|Сухая балка|Соляные копи|Два обрыва|Золотой бастион`,`Чистый иней|Залив китов|Олений след|Северный мыс|Застывший ключ|Дом рыбака|Белые скалы|Морозный лог|Тропа великана|Ледяной трон`,`Священная роща|Сад фонарей|Тихий омут|Тёплый дождь|Маковый луг|Ивовый мост|Каменные розы|Долина лотосов|Аллея духов|Сердце леса`,`Красная жила|Малахитовый ров|Склон титана|Ущелье сокола|Медный ключ|Горный дозор|Забытая шахта|Ступени солнца|Мост кузнеца|Стальная цитадель`,`Первый раскат|Пенный берег|Грозовая бухта|Спящий вулкан|Око урагана|Мачты моряков|Перевал ветров|Дальний причал|Бирюзовый риф|Крепость грома`,`Дымная падь|Огненный ручей|Выжженный бор|Край забвения|Ржавая дорога|Чёрный камень|Пепельный круг|Гнездо феникса|Пылающий склон|Горнило`,`Синий сумрак|Лунные цветы|Теневой разлом|Полуночный брод|Врата сна|Башни безмолвия|Час волка|Звёздная пыль|Лиловая мгла|Трон затмения`,`Сломанный мост|Край небес|Падение звезды|Зеркальный лёд|Пламенный вал|Призрачный сад|Лес кристаллов|Тропа комет|Расколотый пик|Бездна`,`Багровый восход|Железный вихрь|Смерч|Ледяные клыки|Стражи хаоса|Гнев королей|Чёрная буря|Судьба империи|Час расплаты|Последний рубеж`].flatMap(e=>e.split(`|`)),tu={sprint:[`Марш`,`Лисы и колдуны движутся на 22% быстрее`],armor:[`Доспехи`,`Латники и вожаки получают на 23% меньше урона от башен`],swarm:[`Натиск`,`Враги выходят на 20% чаще`],chill:[`Стойкость`,`Замедление действует вдвое меньше времени`],elite:[`Гвардия`,`В середине волн подкрепления из латников и колдунов`],siege:[`Осада`,`Вожаки отнимают 10 жизней, остальные враги — на одну больше`],giants:[`Титаны`,`У вожаков на 35% больше здоровья`],eclipse:[`Затмение`,`Перезарядка метеорита увеличена до 32 секунд`]},nu=[[`elite`,`siege`],[`armor`,`swarm`],[`sprint`,`eclipse`,`swarm`],[`chill`,`giants`,`sprint`],[`elite`,`armor`,`siege`],[`giants`,`eclipse`,`swarm`],[`chill`,`armor`,`sprint`,`swarm`],[`elite`,`sprint`,`eclipse`,`siege`],[`chill`,`elite`,`armor`,`giants`,`siege`],[`sprint`,`armor`,`swarm`,`chill`,`elite`,`siege`,`giants`,`eclipse`]],ru=Object.keys(tu),iu=Array.from({length:100},(e,t)=>{let n=1+.006*t,r=Math.floor(t/10),i=Jl[t],a=e=>e.map(e=>e.map(e=>e*n)),o=t<10?[]:t>=90?nu[t-90]:Array.from({length:t<35?1:t<65?2:3},(e,n)=>ru[(t*3+r+n*(t%2?5:3))%ru.length]),s=i?.theme??(t%4==0||r>=8?(t*3+r)%10:[0,5,2,3,1,6,7,8,4,9][r]),c=i?.waves??8+Math.floor((t-10)/14)+ +(t>=90);return{name:i?.name??eu[t-10],index:t,chapter:r,scale:n,theme:t===99?9:s,...i?{path:a(i.path),pads:a(i.pads)}:Xl[t-10],built:i?.built??[],traits:o,baseWaves:c,waves:c+1+Math.floor(r/3),startGold:t===0?250:t<10?180+t*20:440+Math.floor((t-10)/4)*15,strength:Ql[t]??2.4+t*.025}}),au={archer:{name:`Стрелок`,color:`#b3ed59`,desc:`Быстро атакует одну цель`,cost:70,range:3.45,damage:12,delay:.46},cannon:{name:`Пушка`,color:`#ffb44e`,desc:`Взрыв наносит урон по площади`,cost:110,range:3.15,damage:39,delay:1.65},frost:{name:`Лёд`,color:`#53e8ff`,desc:`Замедляет врагов на 45%`,cost:90,range:3.25,damage:17,delay:.87},storm:{name:`Гроза`,color:`#db93ff`,desc:`Молния поражает до трёх целей`,cost:140,range:3.35,damage:27,delay:1.05},venom:{name:`Яд`,color:`#aff364`,desc:`Яд наносит ещё 75% урона в секунду в течение 3 с. Выбирает неотравленных`,cost:105,range:3.6,damage:19,delay:1.03},solar:{name:`Солнце`,color:`#ffe392`,desc:`Луч бьёт самого живучего врага. Дальний бой`,cost:155,range:4.75,damage:88,delay:1.72},quake:{name:`Вулкан`,color:`#ff977b`,desc:`Удар по всем врагам вокруг башни`,cost:130,range:2.82,damage:36,delay:1.43},rune:{name:`Руна`,color:`#ffa2e3`,desc:`Метка на 4 с усиливает весь урон по цели на 35%. Метки не суммируются`,cost:100,range:3.72,damage:15,delay:.76},prism:{name:`Призма`,color:`#84fff1`,desc:`Разделяет луч между тремя врагами в зоне действия`,cost:135,range:3.6,damage:21,delay:.91},chrono:{name:`Хронос`,color:`#ffcd7b`,desc:`Отматывает путь врага на 1,6. Вожаков — на 0,4. Повторный откат через 3 с`,cost:150,range:3.26,damage:34,delay:1.49},moon:{name:`Луна`,color:`#b8b1ff`,desc:`Выбирает раненого врага. Чем меньше у него здоровья, тем выше урон, вплоть до двойного`,cost:125,range:4.08,damage:32,delay:.89},salute:{name:`Салют`,color:`#ff9ea3`,desc:`Праздничный залп по группе в радиусе 1,85. Центр взрыва получает ещё 50% урона`,cost:165,range:3.89,damage:49,delay:1.96},...i},ou={archer:[[`Шквал`,`Интервал выстрелов −35%`],[`Охотник`,`Двойной урон латникам и вожакам`]],cannon:[[`Картечь`,`Радиус взрыва 2,1 вместо 1,42`],[`Контузия`,`Взрыв замедляет на 45% на 1,3 с`]],frost:[[`Метель`,`Холод в радиусе 1,8 от цели`],[`Мерзлота`,`Замедление на 70% вместо 45%`]],storm:[[`Разряд`,`До 5 целей, урон по цепи снижается на 10%`],[`Перегрузка`,`Главной цели двойной урон`]],venom:[[`Споры`,`Яд переходит на врагов в радиусе 1,6`],[`Токсин`,`Урон от яда удваивается`]],solar:[[`Зенит`,`Дальность +1,5 и урон +20%`],[`Казнь`,`Двойной урон целям ниже 50% здоровья`]],quake:[[`Магма`,`Удар замедляет всех на 1 с`],[`Кальдера`,`Радиус +0,85`]],rune:[[`Эхо`,`Ставит метку на врагов в радиусе 1,9`],[`Печать`,`Метка усиливает урон на 85% вместо 35%`]],prism:[[`Спектр`,`Расщепляет луч на пять целей`],[`Фокус`,`На 80% больше урона первой цели`]],chrono:[[`Отлив`,`Удваивает расстояние отката`],[`Час пик`,`Замедляет группу в радиусе 2 на 1,7 с`]],moon:[[`Жатва`,`Добивание приносит ещё 3 монеты`],[`Близнецы`,`Второй полумесяц бьёт ещё одну цель с силой 70%`]],salute:[[`Созвездие`,`Радиус взрыва увеличен до 2,55`],[`Гранд-финал`,`Тройной урон в центре взрыва вместо полуторного`]],...a},su=Object.keys(au);function cu(e,t=1,n=0){let r=au[e];return{...r,mod:n,damage:Math.round(r.damage*[1,1.78,2.85][t-1]),range:r.range+.31*(t-1)+(e===`quake`&&n===2?.85:e===`solar`&&n===1?1.5:0),delay:r.delay*(1-.07*(t-1))*(e===`archer`&&n===1?.65:1),upgrade:Math.round(r.cost*[.85,1.3,0][t-1]/5)*5}}var lu=e=>Math.floor(e.spent*.7),uu=e=>o[e]??(e===`salute`?.53:e===`cannon`?.32:.175),du={goblin:[65,1.36,8,1],runner:[44,2.12,7,1],guard:[162,1.02,13,2],mage:[96,1.58,11,2],boss:[420,.86,50,6]};function fu(e,t){let n=e.index,r=t,i=r===e.baseWaves||r===e.waves,a=n<10?7+r*2+Math.floor(n*.75):14+Math.floor(r*1.35)+Math.floor((n-10)/9),o=[];for(let t=0;t<a;t++){let s=`goblin`;if(r+n>=2&&t%4==2&&(s=`runner`),r+n>=3&&t%5==0&&(s=`guard`),r+n>=4&&t%6==3&&(s=`mage`),(i&&t===Math.floor(a*.6)||n>=5&&r===4&&t===3||n>=8&&i&&t===1)&&(s=`boss`),n>=10){let o=(t+2*r+n)%12;s!==`boss`&&(o===7||n>=45&&o===8)&&(s=[`mage`,`guard`,`runner`][Math.floor(n/2)%3]),s!==`boss`&&e.traits.includes(`elite`)&&t>=a*.35&&t<=a*.63&&(s=t%2?`mage`:`guard`),(r%4==0&&t===Math.floor(a*.72)||i&&n>=40&&t===a-2||n>=70&&r>=7&&t===5||n>=90&&(r===2||r>=9)&&t===Math.floor(a*.43))&&(s=`boss`)}o.push(s)}return r>e.baseWaves&&o.splice(Math.floor(a/2),0,...Il(e,r)),o}function pu(e,t,n,r=iu[t].strength){if(t>=10){let i=iu[t],a=(Math.min(n,i.baseWaves)-1+Math.max(0,n-i.baseWaves)*.68)/(i.baseWaves-1),o=1+1.72*a+2.35*a*a;return Math.round(du[e][0]*r*o*(e===`boss`&&i.traits.includes(`giants`)?1.35:1))}return Math.round(du[e][0]*r*(1+.31*(n-1)+.021*(n-1)**2))}var mu=(e,t,n)=>(e.x-t.x)**2+(e.z-t.z)**2<=n*n,hu=class{constructor(e,t=()=>{},n=!1){this.sale=n,this.level=iu[e],this.setAccess(e),this.road=Yl(this.level.path),this.emit=t,this.gold=this.level.startGold,this.traits=new Set(this.level.traits),this.frames=0,this.waveFrames=0,this.intermission=420,this.event=null,this.casts=0,this.builds=0,this.specialties=0,this.reinforcements=0,this.lives=20,this.wave=0,this.kills=0,this.phase=`ready`,this.towers=[],this.enemies=[],this.queue=[],this.shots=[],this.cooldown=0,this.level.built.forEach(([e,t])=>this.build(e,t,!0))}setAccess(e,t=!1){this.clears=e,this.allTowers=t}rank(e){return t(e,this.clears,this.allTowers)}price(e){return Wl(au[e].cost,this.sale)}upgradePrice(e){return Wl(e.upgrade,this.sale)}build(e,t,n=!1){if(!su.includes(t)||!Number.isInteger(e)||!this.level.pads[e]||this.towers.some(t=>t.id===e)||!n&&(!this.rank(t)||this.gold<this.price(t)))return!1;let[r,i]=this.level.pads[e],a=this.price(t),o={type:t,id:e,x:r,z:i,lvl:1,timer:0,spent:a,discounts:Number(this.sale),...cu(t)};return this.towers.push(o),n||(this.gold-=a,this.builds++,this.emit(`build`,o)),!0}upgrade(e){if(!this.towers.includes(e)||e.lvl>=this.rank(e.type)||this.gold<this.upgradePrice(e))return!1;let t=this.upgradePrice(e);return this.gold-=t,e.spent+=t,this.sale&&(e.discounts|=1<<e.lvl),Object.assign(e,cu(e.type,++e.lvl)),this.emit(`upgrade`,e),!0}specialize(e,t){return!this.towers.includes(e)||e.lvl!==3||e.mod||![1,2].includes(t)?!1:(this.specialties++,Object.assign(e,cu(e.type,3,t)),this.emit(`upgrade`,e),!0)}sell(e){this.towers.includes(e)&&(this.gold+=lu(e),this.towers.splice(this.towers.indexOf(e),1),this.emit(`sell`,e))}get weather(){let e=this.event;return this.phase===`wave`&&e&&this.waveFrames>=e.start&&this.waveFrames<e.end?e:null}countdown(){this.phase===`ready`&&this.wave&&--this.intermission<=0&&this.start()}start(){this.phase===`ready`&&(this.phase=`wave`,this.wave++,this.intermission=420,this.event=Pl(this.level,this.wave),this.waveFrames=0,this.queue=fu(this.level,this.wave),this.timer=.1,this.total=this.queue.length,this.spawned=0,this.emit(`start`))}spawn(e){let[,t,n,r]=du[e],i=this.level.index,a=pu(e,i,this.wave),[o,s]=this.road.at(0),c={type:e,x:o,z:s,d:0,slow:0,hp:a,max:a,speed:t*(1+i*.018),gold:n,damage:r};Object.assign(c,{rewind:0,poison:0,venom:0,mark:0,expose:0,deep:0}),i>=10&&(c.speed=t*(1.24+(i-10)*.0064),this.traits.has(`sprint`)&&(e===`runner`||e===`mage`)&&(c.speed*=1.22),this.traits.has(`siege`)&&(c.damage=e===`boss`?10:r+1),i>=90&&e===`boss`&&(c.damage=20),e!==`boss`&&(c.gold=Math.max(4,Math.round(n*(.9-(i-10)*.003))))),this.spawned++,this.enemies.push(c),this.emit(`spawn`,c)}hurt(e,t,n=!1){e.hp<=0||(!n&&this.traits.has(`armor`)&&(e.type===`guard`||e.type===`boss`)&&(t*=.77),!n&&this.weather?.code===`a`&&(t*=.75),e.mark>0&&(t*=1+e.expose),e.hp-=t,e.hp<=0?(this.gold+=e.gold,this.kills++,this.emit(`kill`,e)):this.emit(`hit`,e))}get spellCooldown(){return this.traits.has(`eclipse`)?32:24}spell(e,t){if(this.cooldown>0||this.phase!==`wave`)return!1;this.cooldown=this.spellCooldown,this.casts++;let n={x:e,z:t};return this.emit(`spell`,n),this.shots.push({type:`meteor`,target:n,time:.44,damage:110*(1+.24*Math.min(10,this.level.index)+.032*Math.max(0,this.level.index-10)+.18*this.wave)}),!0}slow(e,t,n=!1){let r=t*(e.type===`boss`?.46:1)*(this.traits.has(`chill`)?.5:1);e.slow=Math.max(e.slow,r),n&&(e.deep=Math.max(e.deep,r))}impact(e){let{target:t,type:n,damage:r,mod:i=0}=e;if(s(n))c(this,e);else if(n===`salute`)for(let n of this.enemies)mu(t,n,i===1?2.55:1.85)&&(n!==t&&n.hp>0&&e.chain.push(n),this.hurt(n,n===t?r*(i===2?3:1.5):r));else if(n===`cannon`||n===`meteor`){let a=n===`meteor`?2.55:i===1?2.1:1.42;for(let o of this.enemies)mu(t,o,a)&&(n===`cannon`&&o!==t&&o.hp>0&&e.chain.push(o),this.hurt(o,r,n===`meteor`),i===2&&this.slow(o,1.3))}else{let a=n===`archer`&&i===2&&(t.type===`guard`||t.type===`boss`);if(this.hurt(t,a?2*r:r),n===`frost`&&(this.slow(t,2.05,i===2),i===1))for(let n of this.enemies)mu(t,n,1.8)&&(this.slow(n,2.05),n!==t&&n.hp>0&&e.chain.push(n))}this.emit(`impact`,e)}attack(e){let t=null,n=-1/0,r=this.weather?.code===`f`?e.range*.8:e.range,{type:i,mod:a,damage:o}=e;for(let a of this.enemies){if(a.hp<=0||!mu(a,e,r))continue;let o=a.d;i===`moon`&&(o=(1-a.hp/a.max)*1e3+a.d*.01),i===`chrono`&&a.rewind>0&&(o-=150),(i===`solar`||i===`void`)&&(o=a.hp),i===`wisp`&&(o=a.speed*1e3+a.d),i===`phoenix`&&(o=-a.hp+a.d*.001),i===`lotus`&&(o+=150*(Number(a.mark>0)+Number(a.poison>0)+Number(a.slow>0))),i===`venom`&&a.poison>0&&(o-=150),i===`rune`&&a.mark>0&&(o-=150),o>n&&(t=a,n=o)}if(!t)return;e.timer=e.delay;let s=[t],c=uu(i),l={type:i,tower:e,lvl:e.lvl,target:t,chain:s,mod:a,time:c,duration:c,damage:o};if(i===`prism`||i===`moon`){let n=i===`prism`?a===1?5:3:a===2?2:1;if(n>1){let a=this.enemies.filter(n=>n!==t&&n.hp>0&&mu(e,n,r));a.sort((e,t)=>i===`moon`?e.hp/e.max-t.hp/t.max:t.d-e.d),s.push(...a.slice(0,n-1))}for(let[e,t]of s.entries()){let n=i===`moon`?(2-t.hp/t.max)*(e?.7:1):a===2&&!e?1.8:1;i===`moon`&&a===1&&(t.gold+=3),this.hurt(t,o*n),i===`moon`&&a===1&&t.hp>0&&(t.gold-=3)}}else if(i===`chrono`){if(t.rewind<=0&&(l.before={x:t.x,z:t.z},t.rewind=3,t.d=Math.max(0,t.d-(t.type===`boss`?.4:1.6)*(a===1?2:1)),[t.x,t.z]=this.road.at(t.d)),a===2)for(let e of this.enemies)e.hp>0&&mu(e,t,2)&&(e!==t&&s.push(e),this.slow(e,1.7));this.hurt(t,o)}else if(i===`storm`){let e=a===1?5:3;for(let n of this.enemies)s.length<e&&n!==t&&n.hp>0&&mu(s.at(-1),n,2.55)&&s.push(n);s.forEach((e,t)=>this.hurt(e,o*(a===2&&!t?2:1-(a===1?.1:.18)*t)))}else if(i===`solar`)this.hurt(t,o*(a===1?1.2:a===2&&t.hp<t.max*.5?2:1));else if(i===`quake`)for(let n of this.enemies)mu(n,e,r)&&(n!==t&&n.hp>0&&s.push(n),this.hurt(n,o),a===1&&this.slow(n,1));else if(i===`venom`||i===`rune`){for(let e of this.enemies)if(e===t||a===1&&mu(e,t,i===`rune`?1.9:1.6)){if(e!==t&&s.push(e),i===`venom`){let t=o*(a===2?1.5:.75);(e.poison<=0||t>=e.venom)&&(e.poison=3,e.venom=t)}else{let t=a===2?.85:.35;(e.mark<=0||t>=e.expose)&&(e.mark=4,e.expose=t)}}this.hurt(t,o)}else this.shots.push(l);this.emit(`fire`,l)}update(e){if(this.phase!==`wave`)return;this.frames++,this.waveFrames++;let t=this.weather,n=t?.code;this.cooldown=Math.max(0,this.cooldown-e),this.timer-=e,this.timer<=0&&this.queue.length&&(this.spawn(this.queue.shift()),this.timer+=this.level.index>=10?(.78-.014*this.wave-.0014*this.level.index)/(this.traits.has(`swarm`)?1.2:1):Math.max(.47,1.08-this.wave*.048-this.level.index*.034));for(let t of this.enemies)if(!(t.hp<=0)&&!(t.poison>0&&(this.hurt(t,t.venom*Math.min(t.poison,e)),t.poison=Math.max(0,t.poison-e),t.hp<=0))&&(t.rewind=Math.max(0,t.rewind-e),t.mark=Math.max(0,t.mark-e),t.deep=Math.max(0,t.deep-e),t.slow-=e,n===`r`&&(t.hp=Math.min(t.max,t.hp+t.max*e*.02)),t.d+=t.speed*e*(n===`h`?1.25:1)*(n===`m`?1:t.deep>0?.3:t.slow>0?.55:1),[t.x,t.z]=this.road.at(t.d),t.d>=this.road.len-.55&&(t.hp=0,this.lives=Math.max(0,this.lives-t.damage),this.emit(`leak`,t),!this.lives))){this.phase=`lost`,this.emit(`lose`);return}this.shots=this.shots.filter(t=>(t.time-=e,t.time>0||(this.impact(t),!1)));for(let r of this.towers)Fl(r,this.towers,t)||(r.timer=Math.max(0,r.timer-e*(n===`d`?.7:1)),r.timer>0||this.attack(r));this.enemies=this.enemies.filter(e=>e.hp>0),!this.queue.length&&!this.enemies.length&&(this.shots=[],this.wave===this.level.waves?(this.phase=`won`,this.emit(`win`)):(this.phase=`ready`,this.gold+=45,this.cooldown=Math.max(0,this.cooldown-6),this.emit(`wave`)))}},gu=Math.PI,_u=gu*2,J=0xffb638,vu=0xffe57e,yu=0xb76824,bu=3223626,xu=4739179,Su=7963290,Cu=1775147,wu=0xbacade,Tu=0xe6f8ff,Eu=0xe6383d,Du=0xff6243,Ou=8791867,ku=0xab5932,Au=5712421,ju=0xe99246,Mu=957280,Nu=7992678,Pu=1324873,Fu=2247059,Iu=1672420,Lu=6629276,Ru=new Map;function zu(e){return Ru.has(e)||Ru.set(e,new G(e&0xffffff).toArray()),Ru.get(e)}var Bu=e=>e+16777216,Vu=(e,t,n)=>[e*Math.sin(n),t,e*Math.cos(n)],Hu=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Uu=class{positions=[[],[]];colors=[[],[]];mat=new sn;temp=new U;at(e,t,n){let r=this.mat,i=t.isQuaternion?new sn().makeRotationFromQuaternion(t):new sn().makeRotationFromEuler(new _n(...t,`YXZ`));this.mat=r.clone().multiply(i.setPosition(...e)),n(),this.mat=r}repeat(e,t,n=0){for(let r=0;r<e;r++)this.at([0,0,0],[0,n+r*_u/e,0],()=>t(r))}tri(e,t,n,r){let i=+(r>0xffffff),a=zu(r);for(let r of[e,t,n]){let e=this.temp.set(...r).applyMatrix4(this.mat);this.positions[i].push(e.x,e.y,e.z),this.colors[i].push(...a)}}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}profile(e,t,n=-gu/e){let r;for(let[i,a,o]of t){let t=r;if(r=Array.from({length:e},(t,r)=>Vu(i,a,n+_u*r/e)),t)for(let n=0;n<e;n++){let a=(n+1)%e,s=Array.isArray(o)?o[n%o.length]:o;(t[n][0]||t[n][2])&&this.tri(t[n],t[a],r[a],s),i&&this.tri(t[n],r[a],r[n],s)}}}box(e,t,n){let[r,i,a]=t.map(e=>e*.5),o=[[-r,-i,a],[r,-i,a],[r,i,a],[-r,i,a],[-r,-i,-a],[r,-i,-a],[r,i,-a],[-r,i,-a]].map(t=>Hu(e,t));for(let[e,t,r,i]of[[0,1,2,3],[5,4,7,6],[1,5,6,2],[4,0,3,7],[3,2,6,7],[4,5,1,0]])this.quad(o[e],o[t],o[r],o[i],n)}rod(e,t,n,r,i=n,a=6){let o=new U(...t).sub(new U(...e)),s=o.length(),c=new Lt().setFromUnitVectors(new U(0,1,0),o.normalize());this.at(e,c,()=>this.profile(a,[[0,0],[n,0,r],[i,s,r],[0,s,r]]))}addTo(e,t){let n=new Fn;n.name=t;for(let e of[0,1]){if(!this.positions[e].length)continue;let t=new Lr;t.setAttribute(`position`,new Tr(this.positions[e],3)),t.setAttribute(`color`,new Tr(this.colors[e],3)),e||t.computeVertexNormals();let r=new si(t,e?new Yr({vertexColors:!0}):new Xi({vertexColors:!0,roughness:.68,metalness:.045}));r.castShadow=r.receiveShadow=!e,n.add(r)}return e.add(n),n}};function Wu(e,t,n,r=8){e.profile(r,[[0,0],[.76,0,Cu],[.83,.065,bu],[.83,.145,xu],[.76,.21,t],[.68,.21,n],[.68,.27,bu],[.72,.32,n],[0,.32,n]])}function Gu(e,t,n,r){e.rod([0,t,0],[0,t+.54,0],.032,Au),e.rod([0,t+.49,0],[0,t+.62,0],.063,J,0);let i=[[0,t+.47,0],[-.27,t+.53,.06],[-.54,t+.48,0],[-.43,t+.35,.03],[-.57,t+.25,0],[-.27,t+.29,.06],[0,t+.24,0]];for(let t=0;t<2;t++){let r=(n,r,a,o)=>t?e.tri(i[n],i[r],i[a],o):e.tri(i[a],i[r],i[n],o);r(0,1,5,n),r(0,5,6,n),r(1,2,3,n),r(3,4,5,n),r(1,3,5,n)}r===3&&e.at([-.23,t+.403,.05],[0,0,gu/4],()=>e.box([0,0,0],[.122,.122,.038],vu))}function Ku(e,t){let n=new Uu,r=t>1;Wu(n,0xa4988c,Au),n.profile(8,[[.52,.3],[.38,.81,[Au,7484456]],[.68,.91,ku],[.71,1,Au],[.73,1.055,r?J:ju],[.41,1.055,ku],[.42,1.49,Cu],[0,1.49,ku]]),n.repeat(4,()=>{n.rod([0,.245,.596],[0,.89,.49],.111,ku,.096),n.rod([0,.302,.59],[0,.4,.577],.126,r?J:bu,.119),n.rod([0,.71,.52],[0,.97,.666],.088,ju),n.rod([0,1,.535],[0,1.518,.535],.081,ju),n.rod([0,1.055,.535],[0,1.115,.535],.089,yu)},gu/4),n.repeat(4,()=>{n.rod([-.337,.35,.38],[.312,.81,.356],.049,ju),n.rod([.337,.35,.374],[-.312,.81,.35],.049,ku)}),n.profile(8,[[.4,1.41],[.818,1.435,Au],[.845,1.526,r?J:yu],[.891,1.544,Pu],[.888,1.58,r?vu:Mu],[.53,1.77,[1357158,755803,2214498,688474]],[.625,1.781,Pu],[.624,1.81,2403915],[.35,1.998,[5626965,2733658,4378439,1813339]],[.416,2.006,Pu],[.416,2.04,Mu],[.127,2.299,[Nu,4508240,6940492,4114787]],[.122,2.36,J],[0,2.494,vu]]),n.repeat(8,e=>{let t=e%2?1:-1;n.rod([.119*t,1.585,.823],[.087*t,1.668,.683],.013,Pu,.01,4),n.rod([.086*t,1.591,.823],[.055*t,1.655,.718],.012,5823077,.01,4),n.rod([0,1.82,.583],[0,1.885,.498],.013,1339467,.011,4),n.rod([0,2.04,.39],[0,2.139,.29],.014,2861136,.011,4)}),n.repeat(4,()=>{n.at([0,1.542,.832],[-.552,0,gu/4],()=>{n.box([0,0,0],[.159,.159,.064],J),n.box([0,0,.038],[.082,.082,.021],vu)})}),r&&(n.repeat(4,()=>{n.rod([0,1.58,.867],[0,1.786,.578],.035,J),n.rod([0,1.81,.6],[0,2.027,.38],.035,vu),n.rod([0,2.04,.407],[0,2.314,.114],.03,vu)},gu/8),n.at([0,2.275,0],[-.34,0,0],()=>Gu(n,0,2217306,t))),t===3&&n.repeat(4,()=>{n.box([0,.775,.55],[.36,.434,.047],Mu),n.at([0,.57,.55],[0,0,gu/4],()=>n.box([0,0,0],[.25,.25,.04],Mu)),n.at([0,.739,.59],[0,0,gu/4],()=>n.box([0,0,0],[.166,.166,.02],vu))}),n.addTo(e,`Watchtower`);let i=new Uu;i.box([0,0,.723],[.21,.155,.805],Au),i.box([0,.058,.807],[.17,.079,.641],ju),i.box([0,-.02,.82],[.232,.138,.142],J);for(let e of[-1,1])i.rod([0,0,.924],[e*.411,0,.853],.083,r?J:ju,.073),i.rod([e*.395,0,.86],[e*.664,0,.64],.076,r?yu:ku,.053),i.rod([e*.633,0,.671],[e*.71,0,.604],.063,vu,.05),i.rod([e*.664,0,.632],[0,0,.493],.015,Tu);let a=i.addTo(e,`Bow`),o=new Uu;for(let e of t===3?[-.17,0,.17]:[0]){let t=e?1.09:1.19;o.rod([e,.105,.528],[e,.105,t],.042,vu),o.rod([e,.105,t-.081],[e,.105,t+.137],.128,r?vu:Tu,0,4)}let s=o.addTo(a,`Arrows`);return e.userData.muzzleY=1.3,(e,n,r)=>{a.rotation.y=n,a.position.y=1.189-.065*r,a.rotation.x=-.12*Math.sin(gu*r),a.scale.x=1+(.065+.043*t)*r,s.position.z=-.53*Math.sin(r*gu),s.visible=r<.74}}function qu(e,t){let n=new Uu,r=t>1;Wu(n,Su,9999013,12),n.profile(12,[[.68,.32],[.61,.57,[9472668,0xb0aab7,0x9994a5]],[.629,.59,xu],[.588,.804,[0xb2a9b2,9867168]],[.739,.84,bu],[.755,.923,Su],[.755,.995,Ou],[.8,1.055,Eu],[.799,1.11,r?J:Du],[.62,1.137,Eu],[.55,1.201,xu],[0,1.201,bu]]),n.repeat(8,()=>{n.box([0,.82,.655],[.285,.354,.222],0xa9a4b0),n.box([0,.998,.655],[.305,.064,.243],0xcfc3c1),r&&n.rod([0,.819,.783],[0,.819,.809],.068,J,.07,4)},gu/8),n.repeat(4,()=>{n.box([0,.615,.667],[.196,.353,.068],Ou),n.box([0,.659,.708],[.184,.282,.045],Eu),n.at([0,.534,.692],[0,0,gu/4],()=>n.box([0,0,0],[.133,.133,.082],Eu)),n.at([0,.627,.741],[0,0,gu/4],()=>n.box([0,0,0],[.1,.1,.021],r?vu:J))}),n.addTo(e,`Battlement`);let i=new Uu;for(let e of[-1,1])i.box([e*.406,.162,0],[.249,.326,.76],Ou),i.box([e*.4,.237,0],[.271,.284,.683],Eu),i.box([e*.4,.383,0],[.257,.033,.672],Du),i.at([e*.38,.381,0],[0,0,-e*gu/2],()=>{i.profile(10,[[.34,0],[.341,.075,Ou],[.363,.083,Du],[.362,.19,Eu],[.321,.245,Du],[.255,.25,Eu],[.211,.26,Cu],[.197,.292,yu],[.145,.326,J],[.085,.333,vu],[0,.347,xu]]),t===3&&i.profile(8,[[.174,.31],[.141,.386,J],[0,.556,vu]])});let a=i.addTo(e,`Carriage`);a.position.y=1.123;let o=new Uu;o.profile(12,[[0,-.734],[.199,-.717,xu],[.362,-.645,Eu],[.421,-.542,Du],[.421,-.428,Eu],[.448,-.416,yu],[.449,-.32,J],[.42,-.29,vu],[.392,-.193,bu],[.338,.278,[xu,3949147,3553099]],[.371,.298,Cu],[.37,.394,r?J:Su],[.331,.429,bu],[.304,.654,xu],[.376,.682,Cu],[.411,.726,r?J:Su],[.411,.926,bu],[.435,.933,yu],[.433,1.032,J],[.382,1.071,vu],[.29,1.072,r?J:Su],[.261,1.026,bu],[.245,.694,Cu],[0,.694,t===3?Bu(0xfe5727):789018]]),r&&o.repeat(4,()=>{o.box([0,.006,.365],[.135,.575,.065],Eu),t===3&&(o.box([0,.795,.406],[.136,.177,.053],yu),o.rod([0,.789,.412],[0,.848,.57],.082,vu,0,5))});let s=o.addTo(a,`Barrel`),c=gu/2-.392;return s.rotation.x=c,e.userData.muzzleY=1.926,(e,t,n)=>{a.rotation.y=t,s.position.set(0,.394-.099*n,-.286*n),s.rotation.x=c-.132*n+.04*Math.sin(2*gu*n),a.rotation.x=-.055*n}}function Ju(e,t){let n=new Uu,r=t>1,i=Bu(5897215);Wu(n,wu,Fu),n.profile(8,[[.72,.305],[.685,.39,wu],[.52,.47,Fu],[.417,.848,Iu],[.461,.904,Tu],[.63,.968,Fu],[.691,1.075,wu],[.691,1.126,r?J:Tu],[.551,1.138,Fu],[.502,1.14,i],[.428,1.109,Fu],[.232,1.106,1586277],[.19,1.112,Iu],[0,1.113,Bu(2657023)]]),n.repeat(8,()=>{n.at([0,1.117,.358],[0,0,0],()=>{n.profile(4,[[.026,0],[0,.009,i]],0)})}),n.repeat(4,()=>{n.box([0,.568,.478],[.232,.488,.164],Fu),n.at([0,.649,.577],[0,0,gu/4],()=>n.box([0,0,0],[.17,.17,.042],i)),n.at([0,.39,.617],[-.329,0,0],()=>{n.profile(5,[[.143,0],[.192,.177,wu],[.12,.473,5674197],[0,.69,Tu]])})}),n.repeat(4,()=>{n.at([0,1.075,.531],[.337,0,0],()=>{n.profile(5,[[.139,-.128],[.169,.06,wu],[.129,.148,r?J:Tu],[.118,.229,Iu],[0,r?.667:.481,[i,5226239,Tu,3776511,i]]])})},gu/4),n.addTo(e,`Ice crown`);let a=new Uu;a.profile(6,[[0,-.633],[.432,-.127,[Bu(1287679),Bu(2156287),Iu,Fu,Bu(183551),3636463]],[.423,.17,[Bu(7667711),Bu(2547711),0x9beaff,4373247,Bu(7208959),4055039]],[0,.671,[Bu(0xeaffff),Bu(6548991),0xc3ffff,2662370,Bu(0xafffff),4709370]]]);let o=a.addTo(e,`Glacier`),s=new Uu;s.repeat(3+t,e=>{let n=e%2?.075:-.118,a=t===3?.741:.637,o=t===3?.116:r?.079:.053;s.at([0,n,a],[.195,0,0],()=>{s.profile(4,[[0,-o*1.7],[o,0,[i,Bu(2276090)]],[0,o*2.23,[Bu(0xfaffff),i]]])})});let c=s.addTo(e,`Ice shards`);return e.userData.muzzleY=1.884,(e,n,r)=>{o.rotation.y=e*.69,o.position.y=1.873+.078*Math.sin(e*2.65)+.157*r,o.scale.setScalar(1+r*.163),c.position.y=1.877+Math.cos(e*2.65)*.065,c.rotation.y=-e*.913-(t-1)*.69*r,c.rotation.z=.186+.26*r,c.scale.setScalar(1+.33*Math.sin(gu*r))}}function Yu(e,t){let n=new Uu,r=t>1,i=4399460,a=Bu(0xe479ff);Wu(n,yu,i),n.profile(8,[[.711,.289],[.681,.365,J],[.537,.45,i],[.377,.837,Lu],[.391,.878,J],[.42,.911,yu],[.47,1.081,i],[.53,1.133,J],[.547,1.184,a],[.53,1.241,yu],[.412,1.263,vu],[.352,1.274,i],[0,1.344,a]]),n.repeat(4,()=>{n.at([0,.67,.476],[-.368,0,0],()=>{n.box([0,0,0],[.292,.5,.098],i),n.at([0,0,.064],[0,0,gu/4],()=>{n.box([0,0,0],[.222,.222,.054],J),n.box([0,0,.045],[.148,.148,.056],a)})})}),n.repeat(4,()=>{n.rod([0,.279,.681],[0,.944,.439],.108,yu,.074),n.rod([0,.31,.747],[0,.923,.504],.05,J,.036)},gu/4);for(let e of[-1,1]){let t=t=>e*t,r=[[t(.314),.93,0],[t(.628),1.163,0],[t(.797),1.582,0],[t(.734),1.997,0],[t(.554),2.288,0]],o=[.147,.182,.129,.081,0],s;r.forEach(([t,r,i],a)=>{let c=[.81,.579,.106,-.37,-.5][a]*e,l=Array.from({length:8},(e,n)=>{let s=(n-.5)*_u/8;return[t+Math.sin(s)*o[a]*Math.cos(c),r-Math.sin(s)*o[a]*Math.sin(c),i+Math.cos(s)*o[a]]});if(s)for(let e=0;e<8;e++){let t=(e+1)%8,r=a===1?yu:a===4||e===0?vu:J;n.tri(s[e],s[t],l[t],r),a!==4&&n.tri(s[e],l[t],l[e],r)}s=l}),n.at(r[1],[0,0,-.49*e],()=>{n.profile(6,[[.206,-.11],[.215,-.056,J],[.222,.063,i],[.206,.117,J],[0,.119,vu]]),n.at([0,0,.211],[0,0,gu/4],()=>n.box([0,0,0],[.108,.108,.04],a))})}n.addTo(e,`Arcane spires`);let o=new Uu,s=new Ii(.488,1),c=s.attributes.position,l=[5834401,7868628,0x9e25ed,0xb337ff,0xcf69ff,0xe597ff,0xffccff];for(let e=0;e<c.count;e+=3){let t=e=>[c.getX(e),c.getY(e),c.getZ(e)],n=t(e),r=t(e+1),i=t(e+2),a=(n[1]+r[1]+i[1])*.46-(n[0]+r[0]+i[0])*.185+(n[2]+r[2]+i[2])*.218;o.tri(n,r,i,Bu(l[Math.max(0,Math.min(6,Math.floor(2.2+a*4.9)))]))}s.dispose();let u=o.addTo(e,`Storm core`),d=new Uu;d.at([0,0,0],[.47,.18,-.537],()=>{d.profile(18,[[.519,-.027],[.572,-.027,yu],[.572,.026,J],[.519,.026,vu],[.519,-.027,yu]]),d.repeat(4,()=>{d.at([0,0,.556],[0,0,gu/4],()=>d.box([0,0,0],[.108,.108,.103],vu))})}),r&&d.at([0,0,0],[-.53,0,.568],()=>{d.profile(18,[[.546,-.027],[.585,-.027,yu],[.585,.027,J],[.546,.027,vu],[.546,-.027,yu]])}),t===3&&d.repeat(4,()=>{d.at([0,.087,.743],[0,0,0],()=>{d.profile(5,[[0,-.2],[.104,0,J],[0,.219,a]])})});let f=d.addTo(e,`Astrolabe`),p=new Uu,m=[[.099,.489,.165],[-.171,.262,.459],[.056,.22,.455],[-.136,-.117,.507]];for(let e=0;e<3;e++)p.rod(m[e],m[e+1],e===0?.023:.061,Bu(0xfff9ff),e===2?.009:.061,4);let h=p.addTo(e,`Arc`);return e.userData.muzzleY=1.87,(e,n,r)=>{let i=1.864+.046*Math.sin(e*2.1);u.position.y=h.position.y=f.position.y=i,u.scale.setScalar(1+.04*Math.sin(e*3.94)+.124*r),h.scale.copy(u.scale),f.rotation.y=e*.817+r*1.83,f.rotation.z=r*.57,h.scale.multiplyScalar(1+r*.32),h.rotation.y=Math.sin(e*2.42)*.336+r*t*.64}}function Xu(e,t,n){let r=new Uu,i=new Uu,a={venom:6936117,solar:0xffb113,quake:0xff4930,rune:0xeb57b8}[n],o=Bu({venom:0xccff57,solar:0xfff77b,quake:0xffb12d,rune:0xff9be5}[n]),s={venom:2451540,solar:0xd88422,quake:5780296,rune:5256589}[n],c=t>1?J:yu;Wu(r,c,s);let l=n===`quake`?1.12:1.35;r.profile(8,[[.71,.29],[.59,.43,Cu],[.58,.46,c],[.46,l-.22,[s,xu]],[.58,l-.19,bu],[.62,l-.09,c],[.55,l,s],[0,l,bu]]),r.repeat(4,()=>{r.box([0,.68,.521],[.16,.43,.105],Cu),r.box([0,.7,.58],[.084,.29,.048],o),t>=2&&r.rod([.18,.33,.61],[.18,l-.1,.53],.084,c,.048)}),t===3&&r.repeat(8,()=>r.rod([0,l-.06,.5],[0,l+.33,.72],.09,J,0)),n===`venom`?(i.profile(12,[[.28,0],[.51,.1,Pu],[.64,.46,[Mu,s]],[.7,.49,yu],[.7,.61,c],[.55,.63,bu],[.47,.56,Pu],[0,.56,o]]),i.repeat(3,()=>{i.rod([0,0,.43],[0,.52,.73],.063,bu),i.rod([0,.49,.72],[0,.76,.7],.091,c,0)}),i.repeat(5,e=>{let t=.7+.15*e%.53;i.at([0,t,.28],[0,0,0],()=>i.profile(7,[[0,-.14],[.127,-.045,a],[.127,.045,o],[0,.15,o]]))})):n===`solar`?(i.at([0,.62,0],[gu/2,0,0],()=>{i.profile(16,[[.53,-.1],[.68,-.1,c],[.68,.1,yu],[.53,.1,J],[.53,-.1,o]]),i.repeat(12,e=>i.rod([0,0,.6],[0,0,e%2?.79:.96],.11,e%2?J:a,0,4)),i.profile(12,[[0,-.46],[.39,-.14,a],[.39,.14,o],[0,.46,Bu(0xfffee1)]])}),r.repeat(2,()=>r.rod([0,l-.23,.47],[0,l+.44,.51],.16,yu,.07))):n===`quake`?(i.profile(8,[[.54,-.12],[.72,.14,Cu],[.46,.67,[s,bu]],[.47,.73,a],[.39,.79,Cu],[.29,.75,o],[0,.63,o]]),i.repeat(7,e=>{i.rod([0,.13,.7],[0,.64,.44],.044,o,.029),i.rod([0,.14,.64],[0,.53,.83],.14,bu,.075,4),i.rod([0,.53,.83],[0,.66,.9],.08,a,0,4),i.rod([0,.69,.17],[0,.89+e%3*.13,.23],.11,e%2?o:a,0,4)})):(i.profile(5,[[0,.03],[.39,.64,[Lu,a]],[.31,.8,o],[0,1.35,[a,o]]]),i.repeat(4,()=>{i.rod([0,0,.25],[0,.43,.67],.096,J),i.rod([0,.43,.67],[0,1.18,.58],.11,s,.025),i.rod([0,.71,.67],[0,.93,.62],.069,o,.042)}),i.profile(12,[[.72,.54],[.73,.59,o],[.67,.61,J],[.67,.55,o]])),r.addTo(e,`base`);let u=i.addTo(e,`focus`);return e.userData.muzzleY=l+.58,(e,t,r)=>{u.position.y=l+(n===`quake`?r*.2:.052*Math.sin(e*2)),u.rotation.y=n===`solar`?t:e*(n===`rune`?.48:.22);let i=Math.sin(r*gu);n===`venom`&&(u.rotation.z=.18*i,u.position.y+=.12*i),n===`solar`&&(u.rotation.x=-.19*i),n===`rune`&&(u.rotation.y+=1.55*r,u.position.y+=.21*r),u.scale.set(1+.11*r,1+(n===`quake`?-.24*i:.14*r),1+.11*r)}}function Zu(e,t,n){let r=new Uu,i=new Uu,a=new Uu,[o,s,c]={prism:[1201001,2408144,7274490],moon:[3285852,7358922,0xe1daff],chrono:[7815469,0xc4752e,0xffdd71],salute:[9643330,0xf0324a,0xffe4a1]}[n],l=Bu(c),u=t>1?J:yu;Wu(r,u,o),r.profile(10,[[.65,.26],[.7,.39,o],[.67,.46,u],[.46,.82,[o,bu]],[.53,1.04,o],[.64,1.09,u],[.61,1.21,o],[.5,1.26,vu],[0,1.26,Cu]]),r.repeat(5,()=>{r.rod([0,.38,.63],[0,.94,.45],.09,u,.052,4),r.rod([0,.45,.676],[0,.75,.56],.04,l,.026,4),t>1&&r.box([0,1.17,.6],[.17,.19,.13],J),t>2&&r.rod([0,1.18,.6],[0,1.53,.77],.115,l,0,5)});let d=(e,t,n,r)=>e.profile(32,[[t-n,-.036],[t,-.036,r],[t,.036,r],[t-n,.036,r],[t-n,-.036,r]]);if(n===`prism`){i.profile(6,[[0,-.56],[.54,.04,[3593966,1478850,9651967]],[.46,.32,[5832703,5027839,0xfd89f2]],[0,.8,[l,Bu(0xf0ffff),2484701]]]),i.repeat(6,()=>i.rod([0,.04,.53],[0,.74,0],.024,l,.012,4));for(let e=0;e<2;e++)a.at([0,0,0],[e?.64:-.64,0,0],()=>d(a,.77+e*.08,.045,e?J:l));a.repeat(3,e=>a.rod([0,-.17,.78],[0,.1,.78],.096,Bu([0xff9ddf,9895935,0xfff0a0][e]),0,4))}else if(n===`chrono`)i.profile(10,[[0,-.66],[.52,-.66,yu],[.58,-.59,J],[.53,-.47,vu],[.38,-.46,bu],[.4,-.37,3965855],[.08,0,[0xc8eaff,6923980]],[.4,.37,[7851497,0xc7faff]],[.38,.46,2381438],[.54,.48,bu],[.58,.58,J],[.51,.66,vu],[0,.66,yu]]),i.repeat(4,()=>{i.rod([0,-.54,.48],[0,.54,.48],.058,u),i.rod([0,-.38,.405],[0,0,.07],.08,l,.037),i.rod([0,0,.07],[0,.24,.31],.037,l,.055)},gu/4),i.at([0,0,0],[gu/2,0,0],()=>d(i,.78,.044,J)),a.at([0,0,0],[gu/2,0,0],()=>a.repeat(12,e=>a.rod([0,0,.69],[0,0,e%3?.8:.9],e%3?.034:.065,l,.035,4)));else if(n===`moon`){let e=e=>{let t=(.27+1.46*e)*gu;return[[.71*Math.cos(t),.71*Math.sin(t),0],[.71*Math.cos(t)+.48*Math.sin(gu*e),.71*Math.sin(t),0]]};for(let t=0;t<24;t++){let[n,r]=e(t/24),[a,o]=e((t+1)/24),s=e=>[e[0],e[1],.156],c=e=>[e[0],e[1],-.156];i.quad(s(n),s(a),s(o),s(r),t%4==1?Tu:l),i.quad(c(n),c(r),c(o),c(a),l),i.quad(c(n),c(a),s(a),s(n),9798140),i.quad(c(r),s(r),s(o),c(o),J)}i.at([.28,.035,.08],[gu/2,0,0],()=>i.repeat(5,()=>i.rod([0,0,0],[0,0,.355],.16,Bu(0xffdb57),0,4))),a.at([0,0,0],[.24,0,.22],()=>{d(a,.83,.039,s),a.repeat(4,()=>a.rod([0,-.08,.8],[0,.14,.8],.08,l,0,4))})}else{for(let e=-1;e<=1;e++)i.at([e*.36,e?-.26:-.05,0],[.03,0,-e*.28],()=>{i.profile(8,[[.17,-.48],[.219,-.39,bu],[.207,-.36,J],[.199,-.18,s],[.205,-.04,Tu],[.206,.13,s],[.206,.26,Tu],[.208,.41,s],[.293,.405,J],[.292,.49,vu],[0,.88,e?2073458:Du]]),i.rod([0,.8,0],[0,.94,0],.064,l,0)});a.profile(12,[[.58,-.6],[.725,-.38,[s,o]],[.75,-.26,J],[.73,-.16,Du],[.69,-.13,vu],[.68,-.27,o]]),a.repeat(8,()=>a.box([0,-.32,.722],[.11,.11,.064],l))}r.addTo(e,`Pedestal`);let f=i.addTo(e,`Celestial focus`),p=a.addTo(e,`Orbit`);return e.userData.muzzleY=n===`salute`?2.62:1.94,(e,t,r)=>{let i=Math.sin(r*gu);f.position.y=p.position.y=1.935+(n===`salute`?-.22*i:Math.sin(2.5*e)*.07+r*.12),f.rotation.y=n===`salute`?t:n===`prism`?e*.73+r*.44:.3*Math.sin(.8*e)+.32,f.rotation.z=n===`chrono`?gu*r:n===`moon`?-.35+.26*i:0,f.scale.setScalar(1+(n===`salute`?0:.12)*r),p.rotation.y=n===`chrono`?f.rotation.y:e*.9+r*.42,p.rotation.z=n===`chrono`?-e*.46+r*.87:0}}var Qu={archer:Ku,cannon:qu,frost:Ju,storm:Yu,...Object.fromEntries([`prism`,`chrono`,`moon`,`salute`].map(e=>[e,(t,n)=>Zu(t,n,e)]))};function $u(e,t=1,n=0){let r=new Fn;r.name=e;let i=s(e)?kl(Uu,Wu,r,t,e):Qu[e]?Qu[e](r,t):Xu(r,t,e);if(n){let e=new Uu,t=Bu(n===1?0xffed69:7665919);e.repeat(8,()=>e.rod([0,.26,.79],[0,.26,.94],.074,t,0,4)),e.addTo(r,`branch-trim`)}let a=n?jl(Uu,r,su.indexOf(e),parseInt(au[e].color.slice(1),16),n,e):null,o={archer:.21,cannon:.36,frost:.32,storm:.22,venom:.35,solar:.38,quake:.45,rune:.37,prism:.31,chrono:.48,moon:.39,salute:.36,grove:.4,gale:.31,bell:.49,tide:.41,wisp:.25,lotus:.42,phoenix:.46,void:.5};return r.userData.recovery=o[e]*(n===1?.92:n===2?1.09:1),r.userData.tick=(e,r=.66,o=0)=>{let s=Math.sin(o*gu),c=o**(t===1?1.5:t===2?1:.75),l=n===1?c*(.86+.14*Math.cos(4*gu*o)):n===2?c+.11*s:c;i(e,r,l*(.67+.11*t)),a?.(e,o)},r.userData.tick(0),r}var ed=new Map,td=new ji().toNonIndexed(),nd=new Ii(1),rd=new Ii(1,1),id=new zi(1,.26,4,10).toNonIndexed(),ad=(e,t,n)=>new U(e,t,n),od=ad(0,1,0),sd=2103606,cd=6567223,ld=0xffb62b,ud=0xfff3c4,dd=7439268,fd=3883358,pd=0xafc9dd,md=class{xyz=[];rgb=[];add(e,t,n,r,i){let a=i?.isQuaternion?i:new Lt().setFromEuler(new _n(...i||[])),o=new sn().compose(ad(...n),a,ad(...r)),s=new G(t),c=new U,l=e.getAttribute(`position`);for(let e=0;e<l.count;e++)c.fromBufferAttribute(l,e).applyMatrix4(o),this.xyz.push(c.x,c.y,c.z),this.rgb.push(s.r,s.g,s.b)}box(e,t,n,r){this.add(td,e,t,n,r)}oval(e,t,n,r){this.add(nd,e,t,n,r)}ball(e,t,n,r){this.add(rd,e,t,n,r)}band(e,t,n){this.add(id,e,t,[n,n,n])}pipe(e,t,n,r,i=r,a=7){let o=ad(...n).sub(ad(...t)),s=o.clone().multiplyScalar(.5).add(ad(...t)),c=new Ni(i,r,o.length(),a).toNonIndexed();this.add(c,e,s.toArray(),[1,1,1],new Lt().setFromUnitVectors(od,o.normalize()))}bake(){let e=new Lr;return e.setAttribute(`position`,new Tr(this.xyz,3)),e.setAttribute(`color`,new Tr(this.rgb,3)),e.computeVertexNormals(),e}};function hd(e,t,n,r,i=ud){for(let a of[-1,1]){let o=a*t,s=[0,a*.27,a*.19];e.ball(sd,[o,n,r],[.106,.093,.042],s),e.oval(i,[o,n,r+.016],[.094,.085,.044],s),e.oval(sd,[o*.87,n+.013,r+.058],[.033,.056,.02],s),e.box(sd,[o,n+.071,r+.011],[.201,.045,.083],[0,a*.28,a*.33])}}function gd(e,t,n){let r=9095730,i=5477154;e.pipe(cd,[0,.17,0],[0,.5,0],.155,.209),e.pipe(sd,[0,.226,0],[0,.31,0],.18,.19),e.box(ld,[0,.26,.18],[.115,.079,.027]),e.ball(0xb52439,[0,.484,0],[.261,.105,.235]),e.pipe(0xe02a35,[0,.48,-.17],[.112,.347,-.44],.101,0,5),e.pipe(0xff593c,[0,.49,-.15],[-.132,.406,-.34],.08,0,5),t.ball(r,[0,0,0],[.315,.262,.269]),t.ball(i,[0,-.116,.105],[.235,.142,.18]),t.oval(r,[0,-.043,.289],[.08,.074,.078]),t.box(sd,[0,-.132,.273],[.24,.033,.024]),hd(t,.122,.004,.247,0xfff397);for(let[a,o]of n)o.box(sd,[.098*a,.071,.024],[.148,.142,.211]),o.pipe(cd,[.09*a,.09,0],[.088*a,.23,0],.082,.069),e.pipe(i,[.142*a,.432,0],[.285*a,.32,0],.109,.077),o.oval(r,[.288*a,.307,.048],[.107,.119,.128]),t.pipe(r,[a*.216,.004,0],[a*.486,.158,-.08],.143,0,5),t.pipe(3766323,[a*.29,.033,.079],[a*.444,.137,-.035],.065,0,5),t.pipe(ud,[a*.092,-.17,.278],[a*.108,-.08,.299],.033,0,5);return t.band(ld,[.33,-.045,.066],.055),t.pipe(i,[0,.196,-.055],[0,.296,-.184],.088,0,6),t.pipe(i,[0,.129,-.157],[0,.206,-.29],.072,0,6),{neck:[0,.744,.025],tilt:-.426,scale:1.025,stride:.89}}function _d(e,t,n){let r=0xf6631d,i=0xffebbd;e.oval(0xc54418,[0,.294,-.01],[.199,.215,.292],[-.2,0,0]),e.pipe(r,[0,.248,-.159],[0,.443,-.401],.065,.146),e.pipe(i,[0,.443,-.401],[0,.594,-.602],.147,0),e.oval(3158119,[0,.409,.121],[.271,.14,.241]),e.pipe(5392040,[.073,.447,.063],[.233,.36,-.33],.1,0,5),t.ball(r,[0,0,0],[.312,.239,.25]),t.ball(i,[0,-.093,.213],[.223,.103,.145]),t.oval(sd,[0,-.061,.336],[.078,.056,.054]),hd(t,.128,.023,.209);for(let[a,o]of n)o.box(4597047,[a*.1,.063,-.042],[.147,.126,.191],[-.05,0,0]),o.oval(r,[a*.101,.174,-.088],[.094,.137,.127]),e.oval(r,[-a*.174,.299,.083],[.091,.097,.131]),o.oval(sd,[-a*.217,.263,.131],[.087,.082,.126]),t.pipe(sd,[a*.173,.123,-.061],[a*.327,.421,-.132],.134,0,5),t.pipe(r,[a*.175,.111,-.015],[a*.306,.366,-.088],.137,0,5),t.pipe(9447224,[a*.194,.155,.048],[a*.279,.317,-.026],.067,0,5),t.pipe(i,[a*.158,-.103,.128],[a*.352,-.05,.031],.105,0,5);return{neck:[0,.601,.183],tilt:-.38,scale:.91,stride:.82}}function vd(e,t,n){e.pipe(fd,[0,.19,0],[0,.54,0],.188,.274),e.box(ld,[0,.28,.198],[.142,.082,.041]),e.pipe(0xa21c34,[0,.55,-.133],[0,.067,-.272],.141,.226,6),t.ball(sd,[0,-.028,0],[.299,.256,.28]),t.pipe(dd,[0,.038,0],[0,.165,0],.351,.32,10),t.ball(dd,[0,.141,0],[.329,.169,.322]),t.pipe(pd,[0,.03,0],[0,.073,0],.355,.355,10),t.pipe(fd,[0,-.231,0],[0,-.1,0],.279,.335,10),t.box(pd,[0,-.056,.309],[.054,.232,.083]),t.box(ld,[0,.057,.347],[.081,.092,.041],[0,0,.785]),t.oval(0xd72241,[0,.281,-.045],[.089,.174,.363],[-.19,0,0]),t.oval(0xff4550,[0,.361,.03],[.076,.105,.242],[-.035,0,0]);for(let[r,i]of n)i.box(sd,[r*.104,.076,.027],[.181,.152,.23]),i.box(dd,[r*.106,.153,0],[.165,.16,.175]),e.oval(dd,[r*.255,.468,0],[.155,.139,.166]),i.oval(fd,[-r*.298,.336,.049],[.11,.117,.124]),t.box(0xffbe31,[r*.123,-.036,.259],[.16,.055,.023],[0,r*.42,r*.16]),t.box(dd,[r*.245,-.064,.161],[.115,.263,.111],[0,r*.68,0]),t.oval(ld,[r*.334,.12,0],[.031,.041,.041]);let r=n[0][1];return r.pipe(ld,[.318,.358,.12],[.318,.358,.213],.227,.211,8),r.pipe(0xb71735,[.318,.358,.2],[.318,.358,.228],.187,.184,8),r.box(ld,[.318,.358,.229],[.14,.14,.025],[0,0,.785]),{neck:[0,.767,.012],tilt:-.362,scale:1.028,stride:.91}}function yd(e,t,n){let r=6566597,i=3744100,a=6488052;e.pipe(r,[0,.056,0],[0,.55,0],.298,.147,9),e.pipe(ld,[0,.066,0],[0,.102,0],.302,.29,9),e.oval(i,[0,.441,0],[.272,.155,.242]),e.box(ld,[0,.408,.23],[.109,.109,.039],[0,0,.785]),t.ball(sd,[0,-.036,0],[.243,.226,.222]),t.pipe(i,[0,.067,0],[0,.123,0],.38,.412,10),t.pipe(9852924,[0,.123,0],[0,.145,0],.412,.318,10),t.pipe(r,[0,.119,0],[0,.379,-.05],.284,.131,9),t.pipe(r,[0,.379,-.05],[.117,.528,-.212],.131,0,9),t.pipe(ld,[0,.146,0],[0,.213,-.012],.282,.245,9),t.oval(a,[0,.201,.256],[.078,.096,.065]);for(let[e,r]of n)t.oval(a,[e*.092,-.049,.198],[.044,.072,.034]),r.oval(i,[-e*.266,.352,.043],[.125,.127,.127]),r.oval(sd,[-e*.301,.352,.122],[.093,.087,.108]);let o=n[0][1];return o.pipe(9786163,[.317,.11,.188],[.441,.689,.188],.031),o.pipe(ld,[.43,.634,.188],[.452,.719,.188],.058,.115),o.oval(a,[.462,.789,.188],[.112,.134,.112]),{neck:[0,.619,0],tilt:-.45,scale:1.04,stride:1.27}}function bd(e,t,n){let r=0xc83928,i=3679027;e.ball(r,[0,.389,0],[.317,.313,.227]),e.pipe(i,[0,.163,0],[0,.335,0],.276,.312,9),e.pipe(cd,[0,.267,0],[0,.336,0],.307,.325,9),e.box(ld,[0,.299,.31],[.14,.113,.042]),e.box(i,[0,.299,.335],[.078,.056,.017]),t.ball(r,[0,0,0],[.278,.247,.251]),t.ball(0xff6741,[0,-.111,.177],[.246,.143,.15]),t.box(i,[0,-.101,.319],[.273,.028,.015]),t.oval(r,[0,-.04,.302],[.093,.054,.05]),t.band(ld,[0,-.087,.352],.035),hd(t,.113,.039,.229,0xffcd36),t.oval(i,[0,.191,-.097],[.265,.139,.249]);for(let[a,o]of n)o.box(i,[a*.14,.079,.028],[.22,.158,.248]),o.box(fd,[a*.14,.165,0],[.202,.146,.214]),o.box(ld,[a*.14,.161,0],[.213,.041,.22]),e.oval(r,[a*.334,.417,0],[.158,.158,.162]),e.oval(fd,[a*.33,.545,0],[.193,.131,.214]),e.pipe(pd,[a*.379,.559,0],[a*.518,.735,0],.081,0,6),o.oval(r,[-a*.407,.31,.119],[.141,.145,.164]),o.pipe(i,[-a*.409,.335,.115],[-a*.382,.401,.059],.137,.133),t.pipe(ud,[a*.148,-.154,.279],[a*.18,.013,.277],.054,0),t.pipe(i,[a*.163,.111,-.061],[a*.272,.121,-.059],.119,.103),t.pipe(0xffcc78,[a*.248,.12,-.061],[a*.381,.187,-.096],.098,.071),t.pipe(ud,[a*.381,.187,-.096],[a*.404,.354,-.099],.071,0),t.pipe(i,[a*.091,.239,-.085],[a*.13,.353,-.156],.084,0,5);let a=n[0][1];a.pipe(cd,[.358,.122,.142],[.533,.679,.189],.046,.072),a.pipe(9455145,[.477,.511,.172],[.602,.924,.207],.107,.148,8),a.pipe(fd,[.499,.582,.179],[.522,.654,.186],.126,.135,8),a.pipe(fd,[.565,.807,.199],[.591,.901,.206],.151,.162,8);for(let e=0;e<6;e++){let t=Math.cos(e*Math.PI/3),n=Math.sin(e*Math.PI/3);a.pipe(pd,[.55+.083*t,.727,.19+.083*n],[.55+.227*t,.727-.06*t,.19+.227*n],.054,0,5)}return{neck:[0,.727,.047],tilt:-.396,scale:1.773,stride:1.32}}function xd(e){let t=[new md,new md,new md,new md];return{...(0,{goblin:gd,runner:_d,guard:vd,mage:yd,boss:bd}[e])(t[0],t[1],[[-1,t[2]],[1,t[3]]]),geometry:t.map(e=>e.bake())}}function Sd(e){ed.has(e)||ed.set(e,xd(e));let t=ed.get(e),n=new Fn,r=new Zi({vertexColors:!0});n.userData.material=r;let[i,a,o,s]=t.geometry.map(e=>{let t=new si(e,r);return t.castShadow=!0,t.receiveShadow=!0,n.add(t),t});n.scale.setScalar(t.scale),a.position.set(...t.neck),a.rotation.x=t.tilt,t.height??=new ir().setFromObject(n,!0).max.y,n.userData.height=t.height;let c=e===`mage`,l=Math.random()*Math.PI*2;return n.userData.tick=(n,r=0)=>{let u=r*(Math.PI*2/t.stride)+l,d=Math.sin(u),f=Math.cos(u),p=c?.061+.059*Math.sin(3.8*n+l):.032+.019*Math.cos(u*2)+.009*Math.sin(4*n+l);i.position.y=p,i.rotation.z=.046*d,a.position.y=t.neck[1]+p*1.26,a.rotation.z=-.042*d,a.rotation.x=t.tilt+.027*Math.cos(u*2),a.rotation.y=.095*d+.076*Math.sin(n*2+l);let m=c?.026:e===`runner`?.109:.083;o.position.set(0,c?p:Math.max(0,f)*.066,m*d),s.position.set(0,c?p:Math.max(0,-f)*.066,-m*d)},n}var{sin:Cd,cos:wd,PI:Td}=Math,Ed=2*Td,Dd={archer:[.22,.19,.09,0,.03],cannon:[.39,.27,.1,.17,.17],frost:[.34,.09,0,0,.05],storm:[.28,.06,.21,.03,.06],venom:[.43,.12,.07,0,.12],solar:[.29,.19,.04,0,.07],quake:[.42,.13,.11,.24,.2],rune:[.37,.04,.15,.04,.05],prism:[.29,.08,.14,0,.05],chrono:[.43,-.16,.13,.07,.04],moon:[.28,.12,.31,0,.035],salute:[.4,.2,.14,.12,.1],grove:[.43,.08,.1,0,.17],gale:[.34,.22,.29,.07,.04],bell:[.39,.13,.06,0,.13],tide:[.37,.21,.1,.1,.06],wisp:[.29,.12,.15,.04,.04],lotus:[.44,.06,.16,.07,.045],phoenix:[.41,.17,.17,.14,.09],void:[.47,-.15,.21,.15,.18]};function Od(e,t,n){let{type:r,lvl:i=1,mod:a,chain:o,tower:s}=t,c=Dd[r];if(c)for(let t of o){let l=e.view.mobs.get(t);if(!l)continue;let u=l.userData;(r===`frost`||r===`grove`||r===`cannon`&&a===2||r===`quake`&&a===1||r===`chrono`&&a===2)&&(u.chill=r);let d=(.67+.16*i+(a?.14:0))*(t.type===`boss`?.46:1)*(t===o[0]?1:.7);u.strike={shape:c,angle:Math.atan2(t.x-s.x,t.z-s.z),scale:d,type:r,age:0,tint:parseInt(n.slice(1),16)}}}function kd(e,t,n){let r=e.userData,i=r.strike,a=r.material,o=r.chill===`grove`,s=r.chill===`quake`||r.chill===`cannon`||r.chill===`chrono`;if(t.slow>0||(r.chill=null),a.color.setHex(t.slow>0?o?0xb1f793:s?0xffdf9b:8643327:t.poison>0?0xb8ff81:t.mark>0?0xff9aec:0xffffff),!i){a.emissive.setHex(t.slow>0?o?1586183:s?3350533:12361:0),a.emissiveIntensity=1;return}let[c,l,u,d,f]=i.shape,p=i.age/c,m=Cd(Td*p**.54)*(1-p)*i.scale,h=i.type===`storm`?Cd(26*p):i.type===`bell`?wd(15*p):1,g=i.angle-e.rotation.y,[_,v,y,b]=e.children,x=l*m*h;_.rotation.x=x*wd(g),_.rotation.z-=x*Cd(g),_.rotation.y=u*m*h;let S=f*m*(i.type===`void`?1:wd(p*7));_.scale.set(1+S*.32,1-S,1+S*.32);let C=d*i.scale*Cd(Td*p)**2;_.position.y+=C,y.position.y+=C*.86,b.position.y+=C*.86,v.position.y+=C-S*.68,v.rotation.x+=x*wd(g)*1.24,v.rotation.y+=u*m*h*1.3,v.rotation.z-=x*Cd(g),a.emissive.setHex(i.tint),a.emissiveIntensity=(.18+.39*i.scale)*Math.max(0,1-p*1.85)**2,i.age+=n,i.age>=c&&(_.rotation.x=_.rotation.y=0,_.scale.setScalar(1),r.strike=null)}function Ad(e,t,n,r,i){if(!(t.slow>0||t.poison>0||t.mark>0))return;let a=e.ctx,[o,s]=e.point(t,.12),c=r*(t.type===`boss`?.67:.43),l=i*3+(n.userData.seed||0);if(a.save(),t.slow>0){let i=t.deep>0,u=n.userData.chill===`grove`,d=n.userData.chill===`chrono`,f=n.userData.chill===`quake`||n.userData.chill===`cannon`||d,p=i?5:3;a.globalAlpha=Math.min(1,t.slow*4)*.86,a.strokeStyle=u?`#98dc41`:f?`#ffb955`:`#aafaff`,a.lineWidth=Math.max(1,r*.037),a.beginPath(),a.ellipse(o,s,c,c*.48,0,0,Ed),a.stroke();for(let t=0;t<p;t++){let n=t/(p-1)-.5,r=o+c*n*1.96,m=s+c*(.4-n*n*1.4),h=c*(i?.78:.43)*(.87+.13*Cd(l+t));if(u){let n=t%2?-1:1;e.line([[r,m],[r+c*.13*n,m-h*.44],[r-c*.12*n,m-h*.91]],c*.12,`#7ec542`),e.circle(r-c*.12*n,m-h*.91,c*.098,`#dbff7c`)}else if(d){let n=l*.6+t*Ed/p;e.line([[o+c*wd(n)*.64,s+c*Cd(n)*.29],[o+c*wd(n)*1.18,s+c*Cd(n)*.56]],c*.096,`#ffe981`)}else if(f){let n=l*1.8+t*Ed/3;e.circle(o+c*wd(n),s-c*.65+.27*c*Cd(n),.13*c,`#ffdf79`)}else a.fillStyle=t%2?`#e0ffff`:`#5ae0ff`,a.beginPath(),a.moveTo(r-c*.17,m),a.lineTo(r+n*h,m-h),a.lineTo(r+c*.17,m),a.fill()}}if(t.poison>0)for(let r=0;r<3;r++){let u=(i*.98+r/3+(n.userData.seed||0))%1,d=c*(.12+.1*Cd(Td*u)),f=o+(r%2?-1:1)*c*(.83+.22*Cd(l+r)),p=s-c*1.8*u;a.globalAlpha=Math.min(1,t.poison*3)*Cd(Td*u),e.circle(f,p,d,`#6aaf12`),e.circle(f-d*.18,p-d*.28,d*.66,`#edff7a`)}if(t.mark>0){let n=c*(1.02+.1*Cd(l*1.9));a.globalAlpha=Math.min(1,t.mark*4);for(let t of[-1,1]){let r=o+t*n,i=s-c*.72;e.line([[r-t*c*.28,i-c*.38],[r,i],[r-t*c*.28,i+c*.38]],Math.max(1.3,c*.14),`#ff68db`),e.circle(r,i,.09*c,`#fff3fc`)}}a.restore()}var{sin:jd,cos:Md,PI:Nd}=Math,Pd=2*Nd,Fd=(e,t,n)=>e+(t-e)*n,Id=(e,t,n)=>[Fd(e[0],t[0],n),Fd(e[1],t[1],n)],Ld=e=>({x:e.x,z:e.z}),Rd={grove:.85,gale:.23,bell:.08,tide:1.57,wisp:.63,lotus:1.1,phoenix:1.68,void:.38},zd={...Object.fromEntries(Object.entries(i).map(([e,t])=>[e,t.color])),solar:`#ffb732`,venom:`#aaff38`,rune:`#ff64dd`,storm:`#b56cff`,moon:`#a394ff`,chrono:`#ffcb4d`,prism:`#64fff0`,quake:`#ff6a2a`,archer:`#fff6b3`,frost:`#65f7ff`,cannon:`#ff9e35`,salute:`#ff6177`},Bd=[`#66ffef`,`#ff78c6`,`#ffd568`,`#90adff`,`#baff74`];function Vd(e,t,n,r,i,a=4){let o=e.ctx;o.fillStyle=i,o.beginPath();for(let e=0;e<2*a;e++){let i=r+Nd*e/a,s=n*(e%2?.32:1);o.lineTo(t[0]+s*Md(i),t[1]+s*jd(i))}o.closePath(),o.fill()}function Hd(e,t,n,r,i){let a=e.ctx;a.save(),a.translate(...t),a.rotate(r),a.fillStyle=i,a.beginPath(),a.moveTo(n,0),a.lineTo(-.34*n,-.34*n),a.lineTo(-n,0),a.lineTo(-.34*n,.34*n),a.fill(),a.fillStyle=`#ffffffc7`,a.beginPath(),a.moveTo(n,0),a.lineTo(-.34*n,-.34*n),a.lineTo(-n,0),a.fill(),a.restore()}function Ud(e,t,n,r){e.line(t,n*1.95,r+`38`),e.line(t,n,r),e.line(t,Math.max(.92,n*.34),`#fffdee`)}function Wd(e,t,n,r,i,a=6){let o=[];for(let e=0;e<=a;e++){let i=r+e*Pd/a;o.push([t[0]+Md(i)*n,t[1]+jd(i)*n*.72])}e.line(o,Math.max(1,n*.058),i);for(let t=0;t<a;t+=2)e.line([o[t],o[(t+2)%a]],Math.max(1,.04*n),i)}var{sin:Gd,cos:Kd,PI:qd}=Math,Jd=2*qd,Yd=(e,t,n,r=1)=>[e[0]+Kd(t)*n,e[1]+Gd(t)*n*r],Xd=(e,t)=>Math.atan2(t[1]-e[1],t[0]-e[0]);function Zd(e,t,n,r,i,a,o,s=1,c=0){let l=e.ctx;l.beginPath(),l.ellipse(...t,n,n*s,c,r,r+i,i<0),l.strokeStyle=o,l.lineWidth=Math.max(.88,a),l.lineCap=`round`,l.stroke()}function Qd(e,t,n,r,i,a,o=0){let s=e.ctx;s.save(),s.translate(...t),s.rotate(n),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(r*.35,o-i,r,o),s.quadraticCurveTo(r*.49,o+i,0,0),s.fillStyle=a,s.fill(),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(r*.35,o-i,r,o),s.quadraticCurveTo(r*.49,o-i*.31,0,0),s.fillStyle=`#fffde5b0`,s.fill(),s.restore()}function $d(e,t){let{type:n,lvl:r=1,mod:i,origin:a,target:o}=t,s=zd[n],c=i===1?`#ffe576`:i===2?`#98ffff`:`#fffedc`,l=r+1,u=e.ctx;e.add(.19+r*.035,(t,d)=>{let f=e.point(a,a.h),p=Xd(f,e.body(o)),m=d*(.27+r*.073)*(.5+1.16*Math.sqrt(t));if(u.globalAlpha=.95*(1-t*t),e.halo(...f,m*1.28,s),n===`archer`||n===`cannon`)for(let i of[-1,1])for(let a=0;a<r;a++)Qd(e,Yd(f,p+i*(.64+a*.4),t*d*(.72-a*.11)),p+i*(.62+a*.32),m*(1-t)*1.12,d*(n===`cannon`?.19:.094),a?s:c);else if(n===`storm`||n===`solar`||n===`prism`)for(let i=0;i<3+r;i++){let a=Jd*i/(3+r)+t*1.7,o=Yd(f,a,m);n===`storm`?e.line([f,Yd(f,a+.45,m*.54),o],.046*d,i%2?c:s):Hd(e,o,m*.32,a+(n===`prism`?qd/2:0),n===`prism`?Bd[i%5]:c)}else if([`grove`,`lotus`,`phoenix`,`moon`].includes(n))for(let n=0;n<2*l;n++){let r=Jd*n/(2*l)+t*(i===2?-2:2);Qd(e,Yd(f,r,.14*m),r,m*(1-t*.6),m*.24,n%2?s:c,m*.23)}else if(n===`frost`||n===`rune`||n===`chrono`||n===`void`)Wd(e,f,m,i===2?t*2:-t*2,s,n===`frost`?6:4),r>=2&&Wd(e,f,m*.7,t*2,c,n===`frost`?3:4);else for(let n=0;n<l;n++){let i=n*Jd/l+t*3;Zd(e,f,m,i,Jd/l*.67,d*.052,n%2?c:s,.68),r>1&&e.circle(...Yd(f,i,m,.68),d*.065,c)}r===3?Vd(e,f,m*(1-t)*.93,p,c,i?6:4):e.circle(...f,d*.102*(1-t),c)})}function ef(e,t){let{type:n,lvl:r=1,mod:i,target:a,origin:o,chain:s}=t,c=zd[n],l=e.ctx,u=i===1?`#ffdf67`:i===2?`#96ffff`:`#fffce8`,d=(.66+.145*r+(i?.11:0))*(a.type===`boss`?1.18:1),f=o||t.tower;Od(e,t,c);let p=r+2,m=n===`archer`?.27:n===`storm`?.34:.45;e.add(m,(t,o)=>{let m=e.body(a),h=Xd(e.point(f,f.h),m),g=o*d,_=1-(1-t)**3,v=g*(.24+.53*_),y=Gd(qd*t)**.6;l.globalAlpha=1-t*t,t<.34&&(e.halo(...m,g*(.46+t),c),Vd(e,m,g*(.31-.86*t),h,u));for(let r=1;r<Math.min(s.length,8);r++){let a=e.body(s[r]);t<.55&&Zd(e,a,o*(.1+.34*_),t*5,qd*1.35,o*.041,c,.7),i===1&&n===`lotus`&&Qd(e,Id(m,a,_),Xd(m,a),g*.27,g*.16,c)}switch(n){case`archer`:{let n=i===1;for(let r=0;r<p;r++){let i=Yd(m,h+(r-(p-1)/2)*.48,v*(n?1.34:1));e.line([Id(m,i,.15+.78*t),i],g*(.061-.035*t),r%2?c:`#ffb631`)}if(r>1)for(let t of[-1,1])Qd(e,Yd(m,h+t*qd/2,v*.51),h-.26*t,g*.36*y,g*.078,u);if(i===2)for(let t=0;t<4;t++){let n=qd*t/2;Zd(e,m,g*(.7-.24*_),n+.2,1.15,.044*g,u),e.line([Yd(m,n,g*.33),Yd(m,n,g*.62)],.038*g,u)}break}case`cannon`:if(r>=2)for(let n=0;n<p;n++){let r=Jd*n/p+.44,a=Yd(m,r,v*(i===1?1.94:1.35),.68);a[1]-=g*y*(n%2?.78:.43),Hd(e,a,o*(.12+.05*y),r+7*t,n%2?u:`#e06a32`)}if(i===2)for(let n=0;n<3;n++)Zd(e,m,v*(.74+n*.29),2.1*n+t*4,4,g*.065,`#8feaff`,.39);break;case`storm`:for(let n of s.slice(0,5)){let i=e.body(n);for(let n=0;n<r;n++){let a=Jd*n/r+t*6;e.line([Yd(i,a,v*.46),Yd(i,a+.48,v*.81),Yd(i,a+1.03,v*.44),Yd(i,a+1.75,v*.89)],.048*g,n?c:u)}}i===2&&Ud(e,[Yd(m,-1.48,2.9*g),Yd(m,-1.71,1.34*g),Yd(m,-1.27,1.16*g),m],.12*g*(1-t),c);break;case`frost`:for(let n=0;n<p;n++){let r=Jd*n/p,a=Yd(m,r,v*.96,.36);a[1]+=g*.38,l.globalAlpha=.72*(1-t*t),Hd(e,a,(i===2?.45:.234)*g*y,-qd/2+Kd(r)*.5,n%2?c:u)}if(i===1)for(let n=0;n<6;n++)Vd(e,Yd(m,Jd*n/6+4*t,v*1.56,.64),.15*g,t,c,6);break;case`venom`:for(let n=0;n<p+(i===1?4:0);n++){let r=Yd(m,n*2.4,v*(i===1?1.66:.82),.69);r[1]-=g*t*(.25+n%3*.24),e.circle(...r,g*(.09+n%3*.042)*y,n%2?c:`#70bc26`),e.circle(r[0]-.04*g,r[1]-.04*g,.048*g*y,`#faffc1`)}if(i===2)for(let t of[-.27,.27])Hd(e,Yd(m,0,t*g),g*.36*y,qd/2-t,u);break;case`solar`:r>1&&Zd(e,m,v*.88,0,Jd,.048*g,`#ffba32`);for(let n=0;n<2*p;n++){let r=qd*n/p+t*.78;Qd(e,Yd(m,r,v*.66),r,g*y*(n%2?.21:.45),.089*g,n%2?u:c)}if(i===2)for(let t of[.78,2.36])Ud(e,[Yd(m,t,-v),Yd(m,t,v)],.089*g*y,`#ff6724`);break;case`quake`:if(r>1)for(let n=0;n<p;n++){let r=Yd(m,n*Jd/p,v*1.07,.42);r[1]+=o*(.32-.74*y),Hd(e,r,o*.15,n+t*6,i===1?`#ff4814`:`#ba7659`)}break;case`rune`:for(let n=0;n<r;n++)Wd(e,m,(.71-.18*n)*g*(1.3-.58*y),(n%2?-1:1)*t*2.1,n?u:c,i===2?4:3);i===1&&Zd(e,m,v*1.78,0,Jd,.048*g,c,.62);break;case`chrono`:for(let n=0;n<p;n++){let r=Jd*n/p-t*4,i=Yd(m,r,v);e.line([Yd(i,r-.6,-.16*g),i,Yd(i,r+.65,.16*g)],.05*g,n%2?c:u)}i===2&&e.ring(a.x,a.z,_*2,`#88edff`);break;case`prism`:for(let n=0;n<2+r;n++){let a=Jd*n/(r+2)+t;Hd(e,Yd(m,a,v),g*(i===2?.34:.21)*y,a+qd/2,Bd[n])}break;case`moon`:if(t>.26)for(let n=0;n<(i===2?2:1);n++)Zd(e,m,v*(1.3-t*.58),h+qd*n+t*3-2.6,2.44,.092*g*y,i===1?`#ffdc72`:`#dfc4ff`,.78);break;case`salute`:if(r>1)for(let n=0;n<p;n++){let r=Yd(m,n*Jd/p,v*1.6);i===1&&e.line([r,Yd(m,(n+2)*Jd/p,v*1.6)],o*.035,`#f5d481`),Vd(e,r,g*.23*y,t*4,Bd[n])}i===2&&Vd(e,m,g*.95*y,t,u,8);break;case`grove`:for(let n=0;n<r;n++){let a=t*4+n*Jd/r,o=[m[0],m[1]+g*(.36-n*.16)];Zd(e,o,v*.77,a,4.84,.086*g,`#598c31`,.41),Qd(e,Yd(o,a,v*.77,.41),a-.7,g*.34,g*(i===2?.056:.16),i===2?`#ffed83`:c)}break;case`gale`:for(let n=0;n<r+(i===2?2:0);n++)Zd(e,[m[0],m[1]+g*(.32-.22*n)],v*(.62+.17*n),-t*8+n,4.75,.06*g,n%2?u:c,.39,-.17);break;case`bell`:for(let t=0;t<r;t++)Zd(e,m,v*(.5+t*.22),0,Jd,g*.045,t%2?u:c,.78);i===2&&Vd(e,m,.56*g*y,qd/4,u,8);break;case`tide`:for(let n=0;n<2*r;n++){let a=qd+(n+.4)*qd/(2*r),o=Yd(m,a,v*(i===2?1.54:1));o[1]+=g*(.67*t*t-.06),Qd(e,o,a+.32,.32*g*y,.117*g,n%2?u:c,.12*g)}break;case`wisp`:for(let n=0;n<r;n++){let i=Yd(m,Jd*n/r+t*6,v,.7);i[1]-=t*g*.88,Vd(e,i,.27*g*y,t*4,n%2?u:c),e.circle(...i,.064*g*y,`#f3fff4`)}break;case`lotus`:for(let n=0;n<p+2;n++){let r=Jd*n/(p+2)-qd/2+.27*t;Qd(e,Yd(m,r,v*.36),r,v*y*(i===1?1.04:.8),g*.17,n%2?c:`#ffbdd0`,g*.092)}i===2&&Vd(e,m,g*.39*y,t*3,`#fcfe92`,6);break;case`phoenix`:for(let n of[-1,1])for(let r=0;r<p;r++)Qd(e,m,-qd/2+n*(.48+.24*r-.72*t),g*(1.44-.15*r)*y,.16*g,r%2?`#ffd955`:c,n*.26*g);break;case`void`:{let n=g*(.045+.27*y);for(let i=0;i<r;i++)Zd(e,m,(1.52+.35*i)*n,i*Jd/r-t*7,4.32,.06*g,i%2?u:c,.46,i-.62);e.circle(...m,n,`#170c34`),Zd(e,m,n,-t*5,Jd,g*.036,`#ffafff`);break}}})}var{sin:tf,cos:nf,PI:rf,random:af}=Math,of=2*rf;function sf(e,t){let{tower:n,type:r,chain:i,origin:a,mod:o}=t,c=e.ctx,l=zd[r],u=()=>e.point(a,a.h),d=i.slice(0,9),f=()=>e.body(d[0]),p=af()*of,m=t.lvl||1;if($d(e,t),!s(r)&&![`archer`,`cannon`,`frost`,`salute`].includes(r)&&ef(e,t),r===`cannon`){let t=tf(e.view.towerObjs.get(n).userData.angle);e.add(.49,(n,r)=>{let[i,a]=u();for(let o=0;o<6;o++)c.globalAlpha=.48*(1-n),e.circle(i+r*n*(t*.55+nf(o*2)*.38),a-r*n*(.8+tf(o*2)*.5),r*(.075+.2*n),o%2?`#ffe1ac`:`#cec3ac`)})}else if(r===`quake`){let t=3+m*2,r=Array.from({length:t},(e,n)=>Array.from({length:6},()=>p+n*of/t+af()*.26));e.add(.64,(t,i)=>{let a=n.range*Math.min(1,Math.sqrt(t*1.9));c.globalAlpha=(1-t)**.76,a>0&&e.ring(n.x,n.z,a,o===1?`#ff913a`:`#ff5c34`);for(let s of r){let r=s.map((t,r)=>e.view.screen(n.x+tf(t)*a*r/5,n.z+nf(t)*a*r/5,.08));if(m===3&&t<.74){let t=o===2?2:3,c=s[t]+.37,l=e.view.screen(n.x+tf(c)*a*.88,n.z+nf(c)*a*.88,.1);e.line([r[t],l],i*.048,o===1?`#ff642c`:`#ffcd61`)}e.line(r,i*.124,`#621a27`),e.line(r,i*.064,o===1?`#ff3120`:`#ff672e`),e.line(r,i*.021,`#ffeb76`);let c=r[4];m>1&&Hd(e,[c[0],c[1]-.72*i*tf(t*rf)],(o===2?.22:.12)*i,p+t*6,o===1?`#ffdb46`:`#eb4c28`)}})}else if(r===`storm`){let t=d.map(()=>Array.from({length:12},()=>af()-.5));e.add(.32,(n,r)=>{let i=u();for(let[a,s]of d.entries()){let u=e.body(s),d=n-a*.05;if(d<0)break;let f=[i],h=u[0]-i[0],g=u[1]-i[1],_=Math.max(1,Math.hypot(h,g));for(let e=1;e<12;e++){let[n,o]=Id(i,u,e/12),s=t[a][e]*r*(d<.38?.52:-.36);f.push([n-g*s/_,o+h*s/_])}f.push(u),c.globalAlpha=(1-n)*(.69+.3*nf(d*17));for(let t of m===1?[]:m===2?[5]:[3,8]){let[n,i]=f[t],a=t===3?1:-1;e.line([[n,i],[n-g*a*.11,i+h*a*.11],[n+h*.085-g*a*.2,i+g*.085+h*a*.2]],.036*r,`#ecd4ff`)}if(m===3&&(!a||o===1)){let t=f.map(([e,t],i)=>{let a=tf(i*rf/12)*tf(i*.75-n*6)*r*.39;return[e-a*g/_,t+a*h/_]});e.line(t,.041*r,o===2?`#8cfafa`:`#e4b5ff`)}Ud(e,f,(.048+.019*m+(o===2&&a===0?.055:0))*r,l),e.halo(...u,r*.56,l),Vd(e,u,r*.25,p+n,`#ffefff`),i=u}})}else if(r===`solar`)e.add(.39,(t,n)=>{let r=u(),i=f(),a=(.028+(.039*m+.022)*tf(rf*t**.62))*n;c.globalAlpha=1-t*t;for(let a of m===1?[]:m===2?[1]:[-1,1]){let o=Array.from({length:13},(e,o)=>{let s=Id(r,i,o/12),c=tf(o*rf/12)*.17*n*a;return[s[0]+tf(o*.8-t*11)*c,s[1]+nf(o*.8-t*11)*c]});e.line(o,.042*n,`#ffd13c`)}if(m===3){let a=Math.atan2(i[1]-r[1],i[0]-r[0]);for(let s=0;s<(o===1?3:2);s++)Zd(e,Id(r,i,(t*1.5+s*.41)%1),.31*n,0,of,.044*n,o===2?`#ff7549`:`#fff5a6`,.36,a+rf/2)}Ud(e,[r,i],a,o===2?`#ff7633`:l),e.halo(...i,n*.74,l),Vd(e,i,n*(.42+.2*nf(13*t)),p+t,`#fffba6`,6)});else if(r===`venom`)e.add(.54,(t,n)=>{let r=u(),i=f(),a=Math.min(1,t*3.6);if(m>=2)for(let s=0;s<(m===3?2:1);s++){let c=Math.max(0,a-.11),l=Id(r,i,c);l[1]-=tf(rf*c)*n*(s?1.3:.26),e.circle(...l,n*(o===1?.16:.1),s?`#daff5c`:`#6bd922`),o===2&&Hd(e,l,.23*n,t*5,`#e8ff80`)}for(let o=0;o<1+2*m;o++){let s=Math.max(0,a-o*.06),u=Id(r,i,s);u[1]-=tf(rf*s)*n*.72,c.globalAlpha=(1-t)*(1-o*.092),e.circle(...u,(.154-o*.015)*n,l),o||e.circle(u[0]-.04*n,u[1]-.059*n,.043*n,`#f8ffde`)}if(!(a<1))for(let r of d){let i=e.body(r);e.halo(...i,n*.55,l);for(let r=0;r<5;r++){let a=p+2.4*r,o=n*(t-.28);e.circle(i[0]+o*nf(a),i[1]+o*(tf(a)-.78),n*(.05+r*.012),r%2?`#8eed49`:`#deff65`)}}});else if(r===`rune`)e.add(.51,(t,n)=>{let r=u(),i=f();c.globalAlpha=1-t;let a=[];for(let s=0;s<=18;s++){let c=Id(r,i,s/18);c[1]-=tf(s*rf/18)*n*.56,a.push(c),m>1&&s%4==1&&Vd(e,c,.096*n,t*4,l),m===3&&s%6==3&&Wd(e,c,n*.144,t*3,o===2?`#ffe6ff`:l,4)}t<.44&&Ud(e,a,.066*n,l);for(let r of d){let i=e.body(r);Wd(e,i,n*(.63-.31*t),t*1.9,l),m>=2&&Wd(e,i,n*(.35-.21*t),-t*2.4,`#ffddff`,4)}});else if(r===`prism`)e.add(.36,(t,n)=>{let r=u(),i=Id(r,f(),.31);c.globalAlpha=1-t**1.2,Ud(e,[r,i],(.045+.025*m)*n,`#b8fff8`),m===3&&Wd(e,i,.38*n,t*4,o===1?`#ffe586`:l,3);for(let[r,a]of d.entries()){let s=e.body(a),c=Bd[r],l=Id(i,s,Math.min(1,t*5+.35));if(m>=2&&Hd(e,Id(i,l,(t*2+r*.35)%1),.17*n,Math.atan2(l[1]-i[1],l[0]-i[0]),c),m===3&&r===0)for(let t of[-1,1]){let r=Id(i,l,.45);r[1]+=n*.31*t,e.line([i,r,l],.044*n,t===1?`#ffe776`:`#ff81d9`)}Ud(e,[i,l],n*(o===2&&!r?.158:.073),c),e.halo(...l,.32*n,c),Vd(e,l,.24*n,p+t*2,c)}Hd(e,i,.29*n,rf/2+t,l)});else if(r===`chrono`){let n=t.before||Ld(t.target),r=t.target;e.view.preview&&(n.x+=o===1?1.32:.82),e.add(.64,(t,i)=>{let a=u(),s=e.point(n,.43),d=e.point(r,.4);if(c.globalAlpha=(1-t)**.75,t<.38&&Ud(e,[a,s],.079*i,l),m===3)for(let n=0;n<(o===1?6:4);n++){let r=Id(a,s,(n*.24+2-t*1.5)%1);e.line([[r[0]+i*.094,r[1]-.141*i],r,[r[0]+i*.094,r[1]+.141*i]],i*.048,o===2?`#a7ffff`:`#ffdb73`)}for(let n=0;n<m;n++){let r=Id(s,d,Math.min(1,Math.max(0,2.1*t-n*.17))),a=i*(.73-.26*t);if(c.globalAlpha=(1-t)*(1-.26*n),c.beginPath(),c.arc(...r,a,0,of),c.strokeStyle=n?`#ffe991`:`#ffbe39`,c.lineWidth=.055*i,c.stroke(),n)continue;let o=(e,t)=>[r[0]+a*nf(e)*t,r[1]+a*tf(e)*t];for(let t=0;t<12;t++)e.line([o(t*rf/6,.8),o(t*rf/6,1)],.036*i,`#fff69b`);e.line([o(-t*7,.73),r,o(-t*2-2,.53)],.075*i,`#fff9ce`)}})}else r===`moon`&&e.add(.47,(t,n)=>{let r=u();for(let[i,a]of d.entries()){let s=e.body(a),u=e=>{let t=Id(r,s,e);return t[1]-=n*tf(e*rf)*(i?-.68:.89),t},f=Math.min(1,t*2.75),p=u(f),h=Math.atan2(s[1]-r[1],s[0]-r[0]);c.globalAlpha=1-t*t,e.line(Array.from({length:10},(e,t)=>u(Math.max(0,f-t*.05))),n*.073,`#ce9dff88`),e.halo(...p,n*.5,l);for(let r=1;r<m;r++){let i=u(Math.max(0,f-r*.18));Zd(e,i,n*(.43-.056*r),-1.14,2.28,n*.048,o===1?`#ffda5a`:`#c69dff`,.91,h),m===3&&Vd(e,[i[0],i[1]+n*.24*r],n*.109,t*6,`#fffbe1`)}if(o===2&&!i&&d.length===1){let t=Id(r,s,f);t[1]+=tf(f*rf)*n*.84,Zd(e,t,.37*n,-1.48,2.96,.091*n,`#b1f5ff`,.76,h)}c.save(),c.translate(...p),c.rotate(h+tf(t*6)*.4),c.beginPath(),c.moveTo(0,-n*.45),c.quadraticCurveTo(.65*n,0,0,.45*n),c.quadraticCurveTo(.24*n,0,0,-.45*n),c.fillStyle=o===1?`#ffeb93`:`#f0eaff`,c.fill(),c.restore(),f===1&&Vd(e,s,.38*n,t*2,`#d2baff`,5)}})}function cf(e,t){let{type:n,mod:r,lvl:i=1}=t,a=t.target,o=e.ctx,c=zd[n]||`#ff9130`;if(s(n)){let s=t.chain.slice(1,9),l=n===`bell`?2.3:n===`phoenix`&&s.length?r===1?2.8:1.9:s.length&&[`tide`,`grove`].includes(n)?1.65:.79;e.add(.52,(t,u)=>{let d=e.body(a),f=Math.sqrt(t),p=tf(rf*t);o.globalAlpha=1-t*t,(n===`bell`||n===`tide`||l>1&&n!==`grove`)&&(e.ring(a.x,a.z,l*f,c),n===`bell`&&r!==1&&e.ring(a.x,a.z,.8*f,`#fff6b9`));for(let r of s){let i=e.body(r);t<.44&&e.line([d,Id(d,i,Math.min(1,t*5))],.043*u,c),n===`gale`?Zd(e,i,u*.41,4*t,4.3,u*.061,c,.49):n===`void`?Zd(e,i,u*(.46-.36*t),-t*6,5.3,u*.058,c):n!==`lotus`&&Vd(e,i,u*(.08+.13*p),t*3,c)}let m=n===`lotus`?3+i:2+i;for(let i=0;i<m;i++){let a=i*of/m+(n===`grove`?0:n===`void`?-4*t:t*2),o=u*(n===`void`?1-f:f)*l,s=[d[0]+nf(a)*o,d[1]+tf(a)*o*.63];if(n===`grove`){let t=s[0],n=s[1]+u*.4;e.line([[t,n],[t+u*.12,n-u*.4*p],[t-u*.08,n-u*.83*p]],u*.09,c),Hd(e,[t-u*.08,n-u*.83*p],u*.18,4.2,`#e0ff92`)}else n===`lotus`||n===`phoenix`||n===`gale`?n===`gale`?Qd(e,s,a+rf/2,u*.46*p,u*.075,c,u*.17):n===`phoenix`?Qd(e,s,a+.8,u*.37*p,u*.12,i%2?c:`#fff2ba`):r===1&&Hd(e,s,u*(.09+.12*p),a,i%2?c:`#fff2ba`):n===`tide`||n===`wisp`?e.circle(s[0],s[1]-u*p*(i%2?.64:1.1),u*(.04+.09*p),i%2?c:`#edffff`):Vd(e,s,u*.15,a,c)}n===`void`&&r===1&&Zd(e,d,u*(1.42-f),t*3,of,u*.052,`#ffbe7f`,.6)})}else if(n===`salute`){let t=r===1?2.55:1.85;e.burst(a,`#ffdf68`,t*.65,.93,3+3*i),e.add(.76,(n,r)=>{let s=e.point(a,.82);o.globalAlpha=1-n*n;for(let a=0;a<5+i*5;a++){let o=a*of/(5+i*5),c=(a%2?.58:1)*r*t,l=e=>[s[0]+c*nf(o)*e**.55,s[1]+c*(tf(o)*e**.55*.85+.56*e*e-.33*e)],u=l(n);e.line([l(Math.max(0,n-.13)),u],.05*r,Bd[a%5]),Vd(e,u,r*.124*(1-n*.73),o+4*n,a%3?Bd[a%5]:`#fffcea`)}})}else n===`frost`&&(e.burst(a,c,.63,.45,7),e.add(.46,(t,n)=>{let s=r===1?1.8:.78;o.globalAlpha=1-t*t,r===1&&e.ring(a.x,a.z,s*Math.sqrt(t),c);for(let r=0;r<2*i+1;r++){let o=r*of/(2*i+1),c=s*(.29+.63*t);Hd(e,e.view.screen(a.x+c*nf(o),a.z+c*tf(o),.32+.45*tf(rf*t)),n*(.16+.21*tf(rf*t)),o+t*.85,r%2?`#97fcff`:`#3dbaff`)}}))}function lf(e,t,n){let{origin:r,target:i,type:a,lvl:o=1,mod:s}=t,c=Math.min(1,Math.max(0,1-t.time/t.duration)),l=e.point(r,r.h),u=e.body(i),d=e.point(r,r.h+1),f=Rd[a]??{salute:2.75,cannon:1.58,frost:.69,archer:.31}[a],p=(d[1]-l[1])*f*(t.arcScale??1),m=n*(.7+.125*o+(s?.1:0)),h=zd[a],g=s===1?`#ffe276`:s===2?`#99faff`:`#fff8ca`,_=(e,t=0)=>{let n=Id(l,u,e),r=e*(1-e)*4;if(n[1]+=p*r,t){let e=u[0]-l[0],i=u[1]-l[1],a=r*t*m/Math.max(1,Math.hypot(e,i));n[0]-=i*a,n[1]+=e*a}return n},v=_(c),y=_(c-.025),b=Math.atan2(v[1]-y[1],v[0]-y[0]),x=e.ctx,S=(e,t)=>[v[0]+nf(e)*m*t,v[1]+tf(e)*m*t],C=(e,t=0)=>[v[0]+m*(e*nf(b)-t*tf(b)),v[1]+m*(e*tf(b)+t*nf(b))],w=(t,n,r,i=.36,a=0)=>{let o=[];for(let e=0;e<=7;e++){let n=Math.max(0,c-i*e/7);o.push(_(n,t*(a?tf(n*a):1)))}e.line(o,n*m*1.85,r+`36`),e.line(o,n*m,r),e.line(o.slice(0,4),Math.max(.96,n*m*.32),`#fffdee`)},T=[-1,1];switch(x.save(),o>1&&e.halo(...v,m*(s?.69:.53),h),a){case`archer`:if(o>=2&&w(0,.065,s===2?`#63dfff`:`#ffd74d`,.64),o===3)for(let t of T){let n=[C(-.08),C(-.32,t*.14),C(-.72,t*.12)];e.line(n,.05*m,g),Qd(e,n[1],b+t*2.85,.37*m,.063*m,s===1?`#74ffc2`:`#ff8b30`),s===1&&w(t*.34,.04,`#96ffd0`,.47)}e.line([C(-.71),v],.097*m,`#46253a`),e.line([C(-.71),v],.044*m,`#ffd679`);for(let t of T)Qd(e,C(-.49),b+t*2.56,m*.27,.094*m,s===2?`#59b3ff`:`#ff7431`);s===2&&Zd(e,v,.28*m,0,of,.048*m,g,.33,b+rf/2),Hd(e,v,.195*m,b,g);break;case`cannon`:{let t=s===2?`#66cdff`:`#ff8932`;for(let r=2+o*2;r>0;r--){let i=r/(3+o*2),a=_(Math.max(0,c-.05*r));x.globalAlpha=(1-i)*.76,e.circle(a[0],a[1]-i*n*.18,m*(.065+i*.16),r<4?t:`#dfb5a2`)}if(x.globalAlpha=1,o>1&&Qd(e,v,b+rf,m*.93,.3*m,t,.14*m*tf(c*26)),e.circle(...v,.244*m,`#261b34`),e.circle(...C(.015,-.05),.174*m,`#514560`),o===3)for(let n=0;n<3;n++)Zd(e,v,m*.246,c*12+n*of/3,1.44,.06*m,t);if(e.circle(...C(.018,-.13),.059*m,`#fff1c9`),s===1)for(let t of T)e.circle(..._(c,.46*t),m*.092,`#ffcf42`);if(s===2)for(let t of T)Zd(e,v,m*(.42+.07*t),b-.98,1.96,m*.036,g);break}case`frost`:if(w(0,.11,h,.39),o>1)for(let t of T){let n=b+t*2.55;Hd(e,S(n,.23),.236*m,n,`#449bff`),o===3&&w(t*.24,.045,g,.54,9)}if(Hd(e,v,m*(s===2?.62:.37),b,h),s===1)for(let t=0;t<6;t++){let n=c*7+t*rf/3;Hd(e,S(n,.38),m*.138,n,`#c5faff`)}if(s===2)for(let t of T)Hd(e,C(.02,t*.18),.35*m,b,`#639cff`);break;case`salute`:for(let e=0;e<o;e++)w((e-(o-1)/2)*.39,.082,Bd[e],.43,9);for(let t=0;t<o*2;t++)Vd(e,_(Math.max(0,c-.074*t),.27*tf(t*12+c*7)),.116*m,c*6,Bd[t%5]);if(Vd(e,v,m*(s===2?.56:.35),c*8,g,5),o>1&&Vd(e,v,.21*m,-c*6,h,5),s===1)for(let t of T)Vd(e,_(c,t*.54),m*.15,-c*9,`#fffbbc`);break;case`grove`:w(0,.081,`#77c346`,.5);for(let t=1;t<=o;t++)Qd(e,_(Math.max(0,c-t*.104)),b+(t%2?1:-1)*2.4,.36*m,.14*m,t%2?h:`#b9ed49`,.11*m);e.circle(...v,m*.187,`#754333`);for(let t=0;t<2+o;t++)Qd(e,v,c*5+of*t/(2+o),m*(s===2?.58:.36),m*(s===2?.055:.129),t%2?h:g,m*.064);if(s===1)for(let e of T)w(e*.35,.054,`#b7ef48`,.6,8);break;case`gale`:for(let t=0;t<o+1;t++){let n=t*of/(o+1)+c*8;Zd(e,v,m*.4,n,4/(o+1),.069*m,t%2?h:g),Qd(e,S(n,.41),n-1.79,.38*m,.073*m,h,-.14*m)}if(o>1)for(let e of T)w(e*(s===1?.52:.21),m>38?.037:.055,h,s===1?.88:.46);if(s===2)for(let t=0;t<3;t++)Zd(e,v,m*(.49+.074*t),t-c*9,3.46,.039*m,g,.48,b+.72);break;case`bell`:for(let t=0;t<=o;t++){let n=_(Math.max(0,c-t*.107)),r=(.2+(o-t)*.1)*m;Zd(e,n,r,0,of,.056*m,t%2?`#ffffcd`:h,.37,b+rf/2),s===1&&Zd(e,n,r*.52,0,of,.033*m,g,.37,b+rf/2)}s===2&&Ud(e,[C(-.6),C(.22)],.118*m,h);break;case`tide`:w(0,.17,`#3886ff`,.47);for(let t=0;t<o;t++)Zd(e,_(Math.max(0,c-.079*t),.18*tf(c*6+t)),m*(.24+t*.079),b-1.6,2.94,.115*m,t===0?`#bafaff`:h);if(o>=2)for(let t=1;t<=(s===1?10:4);t++){let n=_(Math.max(0,c-.047*t),tf(c*8+t*2.4)*.4);e.circle(...n,m*(.065+t%2*.034),t%2?g:`#ffffff`)}if(s===2)for(let t of T)Qd(e,v,b+t*2.11,m*.72,m*.19,`#45ebff`,-m*.39*t);break;case`wisp`:for(let t=0;t<o;t++){let n=t===1?-1:+(t===2);w(n*.31,.082,t?g:h,s===1?.86:.42,11),t&&Vd(e,_(c,n*.31*tf(c*11)),.156*m,c*7,g)}if(Qd(e,v,b+rf,m*(s===1?.87:.52),m*.32,h,tf(c*8)*m*.11),s===2)for(let t of T)Qd(e,v,b+2*t,.59*m,.093*m,g,-.23*m*t);e.circle(...v,.154*m,`#fbffeb`);break;case`lotus`:for(let t=0;t<o+3;t++)Qd(e,v,of*t/(o+3)+c*5,m*.46,m*.162,t%2?`#ff6db6`:`#ffbed2`,.131*m);for(let t=0;t<o-1;t++)Qd(e,_(Math.max(0,c-(t+1)*.17)),c*9+t*3,m*.32,m*.154,h);if(e.circle(...v,m*.128,s===2?`#fffa52`:`#fff5c7`),s===1)for(let t=0;t<3;t++)Hd(e,S(2.095*t-c*3,.55),m*.185,2.095*t-c*3,g);s===2&&w(0,.074,`#ffda51`,.5);break;case`phoenix`:for(let t of T){let n=b+t*(1.62+.51*tf(c*14));for(let r=0;r<o;r++)Qd(e,v,n+.34*r*t,m*(.69-.12*r),m*.161,r%2?`#ffc843`:h,m*t*.28);o===3&&w(t*.22,.066,s===2?`#c389ff`:`#ff772d`,.55,7)}if(Qd(e,v,b+rf,m*.72,.18*m,s===2?`#fe559f`:`#ffbd23`),Hd(e,v,.313*m,b,`#fff7b7`),s===1)for(let t=0;t<5;t++)Vd(e,_(Math.max(0,c-t*.096),.46*tf(c*15+t)),.103*m,c*8,g);break;case`void`:for(let t=0;t<o;t++)Zd(e,v,m*(.36+t*.098),-c*6+t,5.17,.055*m,t%2?g:h,.38,t*.69-.55);if(e.circle(...v,m*(s===1?.35:.24),`#16052b`),Zd(e,v,m*(s===1?.35:.24),0,of,m*.039,`#f0c5ff`),o>1)for(let t=1;t<=5;t++){let n=_(Math.max(0,c-t*.057),.16*tf(c*9+t));e.circle(...n,m*(.11-.014*t),t%2?`#b477f2`:`#50308b`)}if(s===2)for(let t of T)e.circle(...S(c*5+t*rf/2,.63),m*.114,g)}x.restore()}var{PI:uf,cos:df,sin:ff,random:pf}=Math,mf=uf*2,hf=class{constructor(e,t=document.getElementById(`fx`)){this.view=e,this.canvas=t,this.ctx=this.canvas.getContext(`2d`),this.list=[],this.departed=new WeakMap}resize(){let e=Math.min(devicePixelRatio,2);this.canvas.width=innerWidth*e,this.canvas.height=innerHeight*e,this.ctx.setTransform(e,0,0,e,0,0)}add(e,t){this.list.push({time:0,life:e,paint:t})}anchor(e){return this.view.mobs.get(e)?.position||this.departed.get(e)||e}point(e,t=0){let n=this.anchor(e);return this.view.screen(n.x,n.z,t+(n.y||0))}body(e){let t=this.view.mobs.get(e)?.userData.height??this.departed.get(e)?.height;return this.point(e,t?t*.51:.56)}circle(e,t,n,r){if(n<=0)return;let i=this.ctx;i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,mf),i.fill()}halo(e,t,n,r){let i=this.ctx.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r+`aa`),i.addColorStop(1,r+`00`),this.circle(e,t,n,i)}line(e,t,n){let r=this.ctx;r.lineCap=`round`,r.lineJoin=`round`,r.strokeStyle=n,r.lineWidth=t,r.beginPath();for(let t of e)r.lineTo(...t);r.stroke()}ring(e,t,n,r,i=0,a=!1){let[o,s]=this.view.screen(e,t,.08),c=this.ctx,l=this.view.px;c.save(),c.beginPath(),c.ellipse(o,s,n*l,n*l*(this.view.portrait?.864:.768),0,0,mf),a&&(c.fillStyle=r+`27`,c.fill()),c.lineWidth=Math.max(1.85,.045*l),c.strokeStyle=r,c.shadowColor=`#1a203c77`,c.shadowBlur=4,i&&c.setLineDash([.14*l,.12*l]),c.lineDashOffset=i*l,c.stroke(),c.restore()}pop(e,t,n){this.add(.91,(r,i)=>{let[a,o]=this.point(e,.83+r*1.99),s=this.ctx;s.globalAlpha=Math.min(1,(1-r)*3),s.font=Math.max(14,i*.39)+`px "Russo One"`,s.textAlign=`center`,s.lineWidth=Math.max(2,i*.08),s.lineJoin=`round`,s.strokeStyle=`#261933`,s.strokeText(t,a,o),s.fillStyle=n,s.fillText(t,a,o)})}burst(e,t,n=.65,r=.45,i=13){let a=Array.from({length:i},()=>[pf()*mf,.45+pf()*.74,.033+pf()*.077]);this.add(.39+n*.087,(i,o)=>{let[s,c]=this.point(e,r),l=n*o*(1-(1-i)**3);this.ctx.globalAlpha=1-i,this.halo(s,c,1.16*l+.1*o,t);for(let[e,n,r]of a){let a=s+df(e)*l*n,u=c+ff(e)*l*n*.79+o*(.93*i*i-.82*i);this.circle(a,u,o*r*(1-i*.8),t),r>.071&&this.circle(a,u,o*r*.53*(1-i*.8),`#fffbe7`)}})}impact(e){let{type:t}=e,n={x:e.target.x,z:e.target.z};if(t!==`meteor`&&ef(this,e),t===`meteor`||t===`cannon`){let r=t===`meteor`?2.55:e.mod===1?2.1:1.42,i=t===`meteor`?27:5+e.lvl*3;this.burst(n,e.mod===2?`#5dbbff`:`#ff9812`,r,.28,i),this.add(.41,(t,i)=>{let[a,o]=this.point(n,.28);this.ctx.globalAlpha=1-t,this.ring(n.x,n.z,r*Math.sqrt(t),`#fff397`),this.halo(a,o,i*r,e.mod===2?`#68caff`:`#ff6914`);for(let e=0;e<7;e++){let n=i*r*.42*t**.57,s=a+n*df(e*2.4),c=o+n*ff(e*2.4)*.75-t*i*.39;this.circle(s,c,r*i*(1-t)*.25,`#ff6116`),this.circle(s,c,r*i*(1-t)*.19,e%2?`#fffcd4`:`#ffcc39`)}})}else cf(this,e)}fire(e){let{tower:t,type:n}=e,r=this.view.towerObjs.get(t).userData,i=n===`archer`?1.15:n===`cannon`?1.02:0;e.origin={x:t.x+i*ff(r.angle),z:t.z+i*df(r.angle),h:r.muzzleY},sf(this,e)}shot(e,t){let{target:n,type:r}=e;if(r===`meteor`){let[r,i]=this.point(n,.24),a=e.time/.44;this.ring(n.x,n.z,2.55,`#ff661b`,a,!0);for(let e=-1;e<=1;e++){let n=r+t*(a*3+e*.75),o=i-t*(a*10-e*.36);this.line([[n,o],[n+t*.7,o-t*2.3]],t*.42,`#ff560b94`),this.line([[n,o],[n+t*.42,o-t*1.45]],t*.27,`#ffc624`),this.halo(n,o,t*.98,`#ff7907`),this.circle(n,o,t*.31,`#ff4710`),this.circle(n,o,t*.218,`#fff18f`)}}else lf(this,e,t)}animate(e,t){let n=this.ctx;this.list=this.list.filter(r=>(n.save(),r.paint(r.time/r.life,t),n.restore(),r.time+=e,r.time<r.life))}draw(e){let t=this.view,n=this.ctx,r=t.px,i=t.time;n.clearRect(0,0,innerWidth,innerHeight);let{chosen:a,aim:o}=t.input;a===`meteor`&&o&&this.ring(o.x,o.z,2.55,`#fff0a9`,i,!0);for(let e of t.game.shots)this.shot(e,r);if(this.animate(e,r),t.game.weather)for(let e of t.game.towers){if(!Fl(e,t.game.towers,t.game.weather))continue;let[r,i]=this.point(e,2.7);n.save(),this.circle(r,i,13,`#8d2234`),n.fillStyle=`#fff3ca`,n.textAlign=`center`,n.font=`bold 20px sans-serif`,n.fillText(`×`,r,i+7),n.restore()}let s=[];for(let[a,o]of t.mobs){Ad(this,a,o,r,i);let t=a.type===`boss`,c=Math.max(18,r*(t?1.5:.78)),l=Math.max(4,c*(t?.122:.156)),[u,d]=this.point(a,o.userData.height+.38);for(let e=0;e<4&&s.some(e=>Math.abs(e.x-u)<(c+e.w)/2+3&&Math.abs(e.y-d)<l+4);e++)d-=l+4;s.push({x:u,y:d,w:c});let f=u-c*.5,p=d-l/2;a.mark>0&&this.circle(f-4,d,l*.52,`#ff78e4`),a.poison>0&&this.circle(f+c+4,d,l*.52,`#9eff41`),n.fillStyle=`#261b32`,n.beginPath(),n.roundRect(f-1.5,p-1.5,c+3,l+3,3),n.fill();let m=a.hp/a.max,h=o.userData.trailHP??m;o.userData.trailHP=Math.max(m,h-e*.86),h>m+.02&&(n.fillStyle=`#ffc680`,n.fillRect(f,p,c*h,l)),n.fillStyle=a.slow>0?`#5bedff`:t?`#ff9d18`:a.hp<a.max*.32?`#fa5927`:`#83ed36`,n.fillRect(f,p,c*a.hp/a.max,l),n.fillStyle=`#ffffff80`,n.fillRect(f,p,c*a.hp/a.max,l*.32)}let c=t.game.level.theme,l=t.game.sale&&c!==2;n.save();for(let e=0;e<(c===2?155:l?90:58);e++){let t=(e*137.3+i*.075)%1,a=innerWidth*((e*.73178+i*.007)%1)+r*.23*ff(i+e*121.7),o=innerHeight*((e*.35881+i*(c===2||l?.058:.018))%1);n.globalAlpha=.7*ff(uf*t)**2;let s=.017*r*(1+ff(37*e)*.52);if(l&&e%3!=1){let t=Math.max(.84,s*1.38);if(this.circle(a,o,t,e%5?`#eaffff`:`#fff2a1`),e%5==0)for(let e=0;e<3;e++){let n=i*.47+e*uf/3,r=df(n)*3.2*t,s=ff(n)*3.2*t;this.line([[a-r,o-s],[a+r,o+s]],.86,`#fbffff`)}}else c===1||c===3?(n.fillStyle=c===1?`#ffd03a`:`#ffcee5`,n.beginPath(),n.ellipse(a,o,s*2.6,s*1.2,e+i*2,0,mf),n.fill()):(c!==2&&this.halo(a,o,s*4,`#fdff8b`),this.circle(a,o,s*1.22,`#fffde1`))}n.restore()}},gf,_f;function vf(){_f?.(),_f=null}function yf(e,t,n,r){vf(),gf??=new hl({alpha:!0,antialias:!0}),gf.setSize(800,440,!1);let i=new Un,a=new Pa(-4,4,2.2,-2.2,.1,50);a.position.set(0,6.2,10),a.lookAt(0,1.32,0),a.updateMatrixWorld();let o=new Ia(0xfff3df,2.45);o.position.set(-6,10,5);let c=$u(t,n,r),l=Sd(`guard`),u={type:t,lvl:n,x:-1.68,z:0,...cu(t,n,r)},d={type:`guard`,x:1.78,z:0};c.position.x=u.x,l.position.x=d.x,l.rotation.y=-Math.PI/2,i.add(o,new xa(0xffffff,0xfcd9ff,2.14),c,l);let f=document.createElement(`canvas`);f.width=800,f.height=440,e.replaceChildren(gf.domElement,f);let p=new hf({px:100,preview:!0,mobs:new Map([[d,l]]),towerObjs:new Map([[u,c]]),screen(e,t,n){let r=new U(e,n,t).project(a);return[(r.x+1)*800/2,(1-r.y)*440/2]}},f),m=s(t)||[`archer`,`cannon`,`frost`,`salute`].includes(t),h,g=performance.now(),_=0,v=.54,y=0,b,x=0,S=matchMedia(`(prefers-reduced-motion: reduce)`).matches,C=o=>{if(!e.isConnected)return vf();if(h=requestAnimationFrame(C),o-g<30)return;let s=Math.min(.06,(o-g)/1e3)*.72;if(g=o,document.hidden)return;_+=s,y=Math.max(0,y-s/c.userData.recovery);for(let e of[`mark`,`poison`,`slow`,`deep`])d[e]=Math.max(0,(d[e]||0)-s);S||(d.x=1.77+.19*Math.cos(_*2)),l.position.x=d.x,S||(x+=s);let f=t===`phoenix`||t===`bell`?.46+.29*Math.sin(x*1.5):1.19+.36*Math.cos(x*1.7);if(c.userData.angle=f,_>=v){y=1,v=_+1.85;let e=uu(t);b={type:t,lvl:n,tower:u,target:d,mod:r,chain:[d],duration:e,time:e,arcScale:t===`salute`?.52:t===`phoenix`?.73:.9},p.fire(b),m||(t===`venom`&&(d.poison=1.34),t===`rune`&&(d.mark=1.35),t===`quake`&&r===1&&(d.slow=1),t===`chrono`&&r===2&&(d.slow=1.7),b=null)}c.userData.tick(x,f,y),p.ctx.clearRect(0,0,800,440),b&&(b.time-=s,b.time>0?p.shot(b,100):((t===`grove`||t===`frost`||t===`cannon`&&r===2)&&(d.slow=1.24,(t===`grove`||t===`frost`&&r===2)&&(d.deep=1.24)),p.impact(b),b=null)),l.userData.tick(x,x*.67),kd(l,d,s),gf.render(i,a),p.animate(s,100),Ad(p,d,l,100,_)};h=requestAnimationFrame(C),_f=()=>{cancelAnimationFrame(h),i.traverse(e=>{e.geometry?.dispose(),e.material?.map?.dispose(),e.material?.dispose()}),gf.renderLists.dispose(),e.replaceChildren()}}var bf=e=>e===20?3:e>=10?2:+(e>0),xf=e=>e===1||e===2||e===3;function Sf(e,t){return Array.from({length:100},(n,r)=>Math.max(xf(e?.[r])?e[r]:0,xf(t?.[r])?t[r]:0))}function Cf(e){for(let t=0;t<100;t++)if(!xf(e[t]))return t;return 99}function wf(e,t){return Number.isInteger(t)&&t>=0&&t<=Cf(e)}function Tf(e,t){let n={};for(let r=0;r<100;r++){if(!e?.[r]&&!t?.[r])continue;let i=n[r]={};for(let n of[`wins`,`defeats`,`kills`,`wave`,`lives`,`best`,`builds`,`casts`,`specialties`,`clean`]){let a=[e,t].map(e=>e?.[r]?.[n]).filter(e=>Number.isSafeInteger(e)&&e>0&&e<1e9);i[n]=a.length?n===`best`?Math.min(...a):Math.max(...a):0}}return n}function Ef(e,t,n){if(![`won`,`lost`].includes(n.phase)||n.recorded)return!1;let r=n.level.index,i=e[r]||{},a=n.phase===`won`,o=n.frames,s=a&&o>0&&(!i.best||o<i.best);return e[r]={wins:(i.wins||0)+Number(a),defeats:(i.defeats||0)+Number(!a),kills:(i.kills||0)+n.kills,wave:Math.max(i.wave||0,n.wave),lives:Math.max(i.lives||0,a?n.lives:0),best:s?o:i.best||0,builds:(i.builds||0)+n.builds,casts:(i.casts||0)+n.casts,specialties:(i.specialties||0)+n.specialties,clean:(i.clean||0)+Number(a&&!n.treasury&&!n.reinforcements&&!(n.bonusWave>=0))},a&&(t[r]=Math.max(t[r]||0,bf(n.lives))),n.recorded=!0,s}function Df(e,t){let n=t=>Object.values(e).reduce((e,n)=>e+(n[t]||0),0);return{wins:n(`wins`),defeats:n(`defeats`),kills:n(`kills`),clean:n(`clean`),casts:n(`casts`),builds:n(`builds`),specialties:n(`specialties`),completed:t.filter(Boolean).length,total:t.reduce((e,t)=>e+(t||0),0)}}function Of(e){if(!e)return`—`;let t=Math.ceil(e/60);return Math.floor(t/60)+`:`+String(t%60).padStart(2,`0`)}var kf=(e,t=48)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${e}</svg>`,Af=kf(`<defs>
  <linearGradient id="coinGold" x2="0" y2="1"><stop stop-color="#ffffc0"/><stop offset=".36" stop-color="#ffe46a"/><stop offset=".65" stop-color="#ffae19"/><stop offset="1" stop-color="#c77411"/></linearGradient>
  <linearGradient id="blue" x2=".3" y2="1"><stop stop-color="#51cfff"/><stop offset=".5" stop-color="#168bf9"/><stop offset="1" stop-color="#1944af"/></linearGradient>
  <linearGradient id="red" x2=".28" y2="1"><stop stop-color="#ff8d80"/><stop offset=".3" stop-color="#ff4240"/><stop offset=".7" stop-color="#f41d42"/><stop offset="1" stop-color="#a4092e"/></linearGradient>
  <linearGradient id="silver" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a8d6ef"/></linearGradient>
  <linearGradient id="fire" x2="0" y2="1"><stop stop-color="#e52c1f"/><stop offset=".55" stop-color="#ff9211"/><stop offset="1" stop-color="#ffee52"/></linearGradient>
  <path id="blade" d="M3 2l10 3 24 24-7 7L6 12Z"/>
  <g id="sword" stroke="#273353" stroke-width="1.4" stroke-linejoin="round">
  <use href="#blade" fill="url(#silver)"/><path fill="#7196c5" stroke="none" d="M4 4l28 28-3 3L7 12Z"/><path fill="#fff" stroke="none" d="M5 3l8 3 19 19Z"/>
  <path fill="#b95e21" d="M29 34l5-5 11 11-5 5z"/>
  <path fill="url(#coinGold)" d="M22 35l13-13 4-1 .5 4-14 14-4 1zM37 43l6-6 4 5-5 5z"/>
  </g>
  <g id="coinFace" stroke-linejoin="round"><circle cx="24" cy="25" r="21.5" fill="#bd6307" stroke="#61350f" stroke-width="2"/>
  <circle cx="24" cy="22" r="20.2" fill="url(#coinGold)" stroke="#ffe055" stroke-width="1.6"/>
  <circle cx="24" cy="22" r="15" fill="#ef8c08" stroke="#fff5a0" stroke-width="1.3"/>
  <circle cx="24" cy="23.6" r="13.3" fill="#ffbb0e"/>
  <path d="M24 10l9 13-9 13-9-13z" fill="#dc7807"/>
  <path d="M24 9l9 12-9 12-9-12z" fill="#fff281"/><path d="M24 9l9 12-9 12z" fill="#ffd029"/>
  <path d="M9 12q6-9 18-9" stroke="#ffffce" stroke-linecap="round" stroke-width="3" fill="none"/></g>
</defs>`),jf=kf(`<use href="#coinFace"/>`),Mf=kf(`<path d="M24 45C17 39 2 30 2 16C2 3 17 0 24 10C32 0 46 3 46 16C46 29 34 38 24 45Z" stroke="#7e1831" stroke-width="3" fill="url(#red)"/>
<path d="M4 18C4 4 17 3 24 13C34 0 44 9 44 17C42 7 29 8 24 17C20 7 7 6 4 18Z" fill="#ffae96"/>
<ellipse cx="12" cy="15" rx="3" ry="5" transform="rotate(36 12 15)" fill="#fff3cb"/><path d="M13 32l11 6 14-9-14 13Z" fill="#ff5261"/>`),Nf=kf(`<use href="#sword"/><use href="#sword" transform="translate(48 0) scale(-1 1)"/>`),Pf=kf(`<path d="M5 8L24 2l19 6v16Q41 38 24 47Q7 38 5 24Z" fill="#9b530b" stroke="#18152a" stroke-width="2"/>
<path d="M5 7L24 1l19 6v15Q41 36 24 45Q7 36 5 22Z" fill="url(#coinGold)" stroke="#ffdd73" stroke-width=".9"/>
<path d="M9 10l15-5 15 5v12q-2 11-15 18-13-7-15-18Z" fill="url(#blue)" stroke="#94511d" stroke-width="1.3"/>
<path d="M24 6l14 5v11q-2 10-14 17Z" fill="#183bb6" opacity=".47"/>
<path d="M14 15h4v3h3v-3h6v3h3v-3h4v7l-2 2 1 7H15l1-7-2-2Z" fill="#9b4308"/>
<path d="M14 13h4v3h3v-3h6v3h3v-3h4v7l-2 2 1 7H15l1-7-2-2Z" fill="url(#coinGold)"/>
<path d="M21 30v-4a3 3 0 0 1 6 0v4" fill="#183d86"/><path d="M14 19h20" stroke="#fff495" stroke-width="1.4"/>`),Ff=kf(`<path d="M44 1Q40 12 28 16L40 14Q30 19 28 25L45 18C38 26 38 43 20 46C9 47 1 39 3 29Q5 18 18 10L14 20Q18 11 44 1" fill="url(#fire)" stroke="#9b270d" stroke-width="1"/>
<path d="M35 9L18 26L36 20L26 30L33 28C31 37 28 43 17 43C1 41 5 27 12 22L11 28Z" fill="#fffba0"/>
<path d="M7 32l5-8 10-1 7 7-2 9-10 5-8-4Z" fill="#742340" stroke="#fff955" stroke-width="1.6"/>
<path d="M7 32l5-8 10-1-5 8-6 3Z" fill="#eb5724"/><path d="M12 36l6-4 5 3-6 6Z" fill="#a2343c"/>
<path d="M17 23l1 7 7 4 3-3m-10-1-6 6-4-1" stroke="#ffac17" fill="none" stroke-width="2"/>
<path d="M9 13l4-5m11-2 4-3m10 33 5-7" stroke="#ffb818" fill="none" stroke-width="2.2" stroke-linecap="round"/>`),If=kf(`<path d="M24 2l7 14 15 2-11 11 3 16-14-8-14 8 3-16L2 18l15-2z" fill="url(#coinGold)" stroke="#9b5317" stroke-width="2" stroke-linejoin="round"/>`),Lf=e=>kf(`<g stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${{winter:`<path d="M24 4v40M7 14l34 20M7 34l34-20M18 8l6 5 6-5M18 40l6-5 6 5M8 21l7-2-1-7M40 27l-7 2 1 7M8 27l7 2-1 7M40 21l-7-2 1-7"/>`,person:`<circle cx="24" cy="15" r="8"/><path d="M8 41v-3c0-7 7-11 16-11s16 4 16 11v3Z"/>`,music:`<path d="M20 33V11l20-5v22M20 19l20-5"/><ellipse cx="13" cy="35" rx="7" ry="6"/><ellipse cx="33" cy="30" rx="7" ry="6"/>`,home:`<path d="M4 22L24 5l20 17M9 18v24h11V28h8v14h11V18"/>`,pause:`<rect x="10" y="6" width="10" height="36" rx="3" fill="currentColor" stroke="none"/><rect x="28" y="6" width="10" height="36" rx="3" fill="currentColor" stroke="none"/>`,play:`<path d="M11 7L40 24 11 41Z" fill="currentColor"/>`,down:`<path d="M11 19l13 12 13-12" stroke-width="6"/>`,close:`<path d="M11 11l26 26m-26 0 26-26" stroke-width="6"/>`,lock:`<rect x="10" y="21" width="28" height="20" rx="4" fill="currentColor"/><path d="M15 21V14a9 9 0 0 1 18 0v7"/>`,up:`<path d="M9 23L24 9l15 14M9 38l15-14 15 14" stroke-width="6"/>`,restart:`<path d="M8 22a16 16 0 1 1 3 12M7 8v15h14"/>`,sound:`<path d="M4 18h8L23 8v32L12 30H4Z" fill="currentColor"/><path d="M31 16q8 8 0 16m6-22q14 14 0 28"/>`,muted:`<path d="M4 18h8L23 8v32L12 30H4Z" fill="currentColor"/><path d="M32 18l11 12m0-12L32 30"/>`,chart:`<path d="M5 42H43M10 33V23M23 33V7M36 33V15" stroke-width="6"/>`,tower:`<path d="M10 40l3-18-5-5V6h7v7h6V6h6v7h6V6h7v11l-5 5 3 18ZM13 22h22M21 40V30h6v10"/>`,bag:`<path d="M8 14h32l3 28H5ZM16 18V11a8 8 0 0 1 16 0v7M24 23l5 6-5 6-5-6z"/>`,map:`<path d="M5 11l13-5 12 5 13-5v30l-13 5-12-5-13 5zm13-5v30m12-25v30"/>`,help:`<circle cx="24" cy="24" r="19"/><path d="M17 18a7 7 0 1 1 10 6q-3 2-3 4m0 6v.1"/>`}[e]}</g>`),Rf=e=>document.querySelector(e),zf=/^[\p{L}0-9 _-]{1,18}$/u,Bf=e=>`realm-nick-`+(e.storageKey||`local`);function Vf(e,t,n){let r=e.web&&e.player&&e.nickname||t(Bf(e))||e.nickname;e.nickname=typeof r==`string`&&zf.test(r)?r:``;let i=e.id||e.player&&e.storageKey?.slice(-8);if(!i&&(i=t(`realm-guest-id`),typeof i!=`string`||!/^[0-9a-f]{8}$/.test(i))){i=[...crypto.getRandomValues(new Uint8Array(4))].map(e=>e.toString(16).padStart(2,`0`)).join(``);try{localStorage.setItem(`realm-guest-id`,JSON.stringify(i))}catch{}}e.label=i.toUpperCase(),Number.isSafeInteger(n?.time)&&e.player&&(e.syncedAt=n.time)}function Hf(e,t){if(e.retryDebit)return`Проверка перевода`;if(e.conflict)return t?`Конфликт`:`Есть более новая сессия. Обновите страницу для сверки прогресса.`;let n=e=>new Date(e).toLocaleTimeString(`ru-RU`);return e.player&&!e.syncError?e.syncedAt?e.saving||e.queued?t?`Сохранение…`:`Последняя синхронизация в `+n(e.syncedAt)+`. Сохраняем изменения…`:t?`В облаке`:`Облако · последнее сохранение в `+n(e.syncedAt)+(e.localError?` · локальная копия недоступна`:` · есть копия в браузере`):`Синхронизация…`:e.localError||!e.localAt?`Не сохранено`:t?`В браузере`:(e.syncError||e.key?`Облако недоступно. `:``)+`Сохранено в браузере · `+n(e.localAt)+`
Очистка данных сайта удалит эту копию.`}function Uf(e){let t=(e.nickname||(e.player?`Страж`:`Гость`))+` · `+Hf(e,!0);Rf(`#profileName`).textContent!==t&&(Rf(`#profileName`).textContent=t);let n=Rf(`#homeSave`);n&&n.textContent!==t&&(n.textContent=t);let r=Rf(`#saveState`);r&&r.classList.toggle(`caution`,!!(e.retryDebit||e.conflict||e.syncError||e.localError||!e.player&&(e.key||!e.localAt))),r&&r.textContent!==Hf(e,!1)&&(r.textContent=Hf(e,!1))}function Wf({a:e,stars:t,records:n,show:r,save:i,profile:a,stats:o,shop:s,hasShop:c}){let l=Df(n,t),u=l.total*100,d=[`Новобранец`,`Дозорный`,`Рыцарь`,`Капитан`,`Маршал`,`Легенда`],f=[0,500,3e3,9e3,18e3,3e4],p=f.findLastIndex(e=>u>=e),m=e.player?e.web?`Облачный профиль`:e.network||`Яндекс Игры`:`Гость`,h=e.sandbox||e.checkout&&!e.live,g=e.web&&e.secure?e.key?e.key===`session`?`<button id="signOut" class="button">Выйти в гостевой профиль</button>`:`<p>Для входа с другого устройства сохраните личный код. Любой, у кого есть код, получит доступ к профилю, привязкам и покупкам. Никому его не отправляйте.</p><button id="copyKey" class="button">Скопировать код входа</button><button id="signOut" class="button">Выйти в гостевой профиль</button>`:(e.providers?.length?`<p>Также можно сохранить игру без соцсетей и входить по личному коду.</p>`:`<p>Облачное сохранение даёт код для игры на другом устройстве.</p>`)+`<button id="enableCloud" class="button primary">Сохранить в облаке</button><details><summary>У меня уже есть код входа</summary><p>Откроется другой профиль. Гостевой прогресс останется в браузере.</p><input id="loginCode" type="password" autocomplete="off" placeholder="Личный код" maxlength="32" aria-label="Личный код"><button id="login" class="button">Войти по коду</button></details>`:``;r(`cabinet`,`Профиль игрока`,m+` · ID `+e.label,`<div class="profileSummary"><div class="identity">`+Pf+`<div><strong>`+d[p]+`</strong><form id="rename"><input id="nick" maxlength="18" autocomplete="off" aria-label="Имя игрока" placeholder="Ваше имя"><button type="submit" aria-label="Сохранить имя">Сохранить</button></form></div></div><div class="medals"><div><b>`+u+`</b>Рейтинг</div><div><b>`+l.total+` / 300</b>Звёзды</div><div><b>`+l.completed+` / 100</b>Карты</div></div><p>Звезда даёт 100 очков.`+(p<5?` До звания «`+d[p+1]+`» осталось `+(f[p+1]-u)+` очков.`:``)+`</p><div id="place"></div></div><div class="profileAccount"><div class="save-box"><div id="saveState"></div><div id="feedback" role="status"></div></div>`+(e.owned.has(`tower_pass`)?h?`<p>Тестовый доступ ко всем башням и улучшениям</p>`:`<p>Все башни и улучшения открыты</p>`:``)+(e.owned.has(`campaign_pass`)?h?`<p>Тестовый доступ ко всем главам</p>`:`<p>Все главы открыты навсегда</p>`:``)+(c?`<button id="profileShop" class="button">`+Lf(`bag`)+`Магазин`+(e.web&&!e.reserve?``:` · резерв `+e.reserve)+`</button>`:``)+(e.web?`<div id="connections"></div>`:``)+g+`</div>`,[[`Мои результаты`,`chart`,o]]),Uf(e);let _=Rf(`#feedback`),v,y=e=>{clearTimeout(v),_.textContent=e,v=setTimeout(()=>{_.textContent===e&&(_.textContent=``)},3200)},b=Rf(`#nick`);if(b.value=e.nickname,c&&(Rf(`#profileShop`).onclick=s),Rf(`#rename`).onsubmit=t=>{t.preventDefault();let n=b.value.trim();if(!zf.test(n))y(`Введите имя из букв, цифр, пробела или дефиса.`);else{e.nickname=n;try{localStorage.setItem(Bf(e),JSON.stringify(n))}catch{}i(!0),Uf(e),y(`Имя изменено`)}},e.web&&e.secure){if(e.loginControls?.(Rf(`#connections`),e,i,a,_),e.player){let t=Rf(`#place`);t.textContent=`Проверяем место в рейтинге…`,e.sequence.then(()=>e.rank()).then(e=>{t.textContent=e.place?`Ваше место среди облачных профилей · `+e.place+` из `+e.total:`Первая звезда откроет место в общем рейтинге`}).catch(()=>{t.textContent=`Общий рейтинг пока недоступен`})}if(e.key)e.key!==`session`&&(Rf(`#copyKey`).onclick=async()=>{try{await navigator.clipboard.writeText(e.key),y(`Личный код скопирован. Сохраните его в надёжном месте.`)}catch{let t=document.createElement(`input`);t.readOnly=!0,t.value=e.key,t.setAttribute(`aria-label`,`Код для самостоятельного копирования`),_.replaceChildren(t),t.select()}}),Rf(`#signOut`).onclick=async()=>{Rf(`#signOut`).dataset.ready===`yes`?(i(!0),await e.sequence,e.syncError||!e.player?_.textContent=`Дождитесь синхронизации перед выходом.`:await e.signOut().catch(()=>{_.textContent=`Не удалось завершить сессию. Повторите выход.`})):(Rf(`#signOut`).dataset.ready=`yes`,Rf(`#signOut`).textContent=e.key===`session`?`Подтвердить выход`:`Код сохранён, выйти`)};else{let t=async t=>{if(t!==null&&!/^[a-zA-Z0-9_-]{32}$/.test(t))_.textContent=`Проверьте код из 32 символов.`;else{Rf(`#enableCloud`).disabled=Rf(`#login`).disabled=!0,_.textContent=`Соединение с облаком…`;try{await e.connect(a(),t)}catch{_.textContent=`Подключение не удалось. Проверьте связь, код и разрешение сохранять данные сайта.`,_.isConnected&&(Rf(`#enableCloud`).disabled=Rf(`#login`).disabled=!1)}}};Rf(`#enableCloud`).onclick=()=>t(null),Rf(`#login`).onclick=()=>t(Rf(`#loginCode`).value.trim())}}}var{sin:Gf,cos:Kf,PI:qf,abs:Jf,hypot:Yf}=Math,Xf=2*qf,Zf=[[`#8ccf48`,`#359755`,`#b8df56`,[1275476,1542491,2659666,5680965,2657369],[6601784,8900406,0xa5d837]],[`#cdb74e`,`#948738`,`#f8cd55`,[0xc5612b,0xe8a32f,0xe47226,4818768,3895634],[0xdf8b21,0xffc336,0xc95423]],[`#d6eef8`,`#79b5d6`,`#f3faff`,[3240070,3571351,5019051],[8700901,0xb9e1f7,9158610]],[`#98c667`,`#619963`,`#cfe578`,[0xce659b,0xf98da7,0xe47488,4229990],[0xfd99ad,0xee6391,0xe65269]],[`#548f91`,`#285477`,`#77bdaa`,[2052216,3365e3,7030401,3503996],[9854374,4290743,5288355]],[`#e9b16b`,`#af6141`,`#ffdb8d`,[0xc55647,0xdc7d45,2201198,1934701],[0xdb8034,9420100,0xc2734d]],[`#62be9d`,`#257875`,`#9fe8ac`,[1932933,1676154,4760707,4163480],[3712389,8179845,6083780]],[`#ac6851`,`#663547`,`#d98856`,[9579328,4794689,0xca3c2a,0xee6734],[9520451,0xe58439,0xa93030]],[`#756aa6`,`#35385e`,`#ad83de`,[5260680,3032702,6894209,9850546],[4871342,0xcd87e1,9004462]],[`#714658`,`#402133`,`#b7645d`,[5318980,0xef653b,8790860,0xb53858],[0xef613a,9513554,0xfb9643]]],Qf=(e,t=1)=>new G(e).multiplyScalar(t),$f=class{constructor(){this.p=[],this.c=[]}tri(e,t,n,r){let i=r.isColor?r:new G(r);this.p.push(...e,...t,...n);for(let e=0;e<3;e++)this.c.push(i.r,i.g,i.b)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}tube(e,t,n,r,i,a,o,s,c=0){for(let l=0;l<o;l++){let u=l*Xf/o+c,d=(l+1)*Xf/o+c,f=[e+r*Kf(u),t,n+r*Gf(u)],p=[e+r*Kf(d),t,n+r*Gf(d)],m=[e+i*Kf(u),t+a,n+i*Gf(u)],h=[e+i*Kf(d),t+a,n+i*Gf(d)];this.quad(p,f,m,h,s),i&&this.tri([e,t+a,n],h,m,s)}}box(e,t,n,r,i,a,o,s=0){let c=(o,c,l)=>[e+o*r*.5*Kf(s)-c*a*.5*Gf(s),t+i*l,n+c*a*.5*Kf(s)+o*r*.5*Gf(s)],l=[c(1,1,0),c(-1,1,0),c(-1,-1,0),c(1,-1,0)],u=[c(1,1,1),c(-1,1,1),c(-1,-1,1),c(1,-1,1)];for(let e=0;e<4;e++)this.quad(l[(e+1)%4],l[e],u[e],u[(e+1)%4],o);this.quad(u[3],u[2],u[1],u[0],o)}mesh(e={}){let t=new Lr;t.setAttribute(`position`,new Tr(this.p,3)),t.setAttribute(`color`,new Tr(this.c,3)),t.computeVertexNormals();let n=new si(t,new Zi({vertexColors:!0,side:2,...e}));return n.receiveShadow=!0,n.castShadow=!0,n}};function ep(e){let{level:t,road:n}=e,{theme:r,pads:i,path:a}=t,o=t.index*13877+321,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296,c=(e,t)=>e+(t-e)*s(),l=e=>e[Math.floor(e.length*s())],[u,d,f,p,m]=Zf[r],g=new Fn,_=new $f,v=new $f,[y,b]=a[0],[x,S]=a.at(-1),C=t.scale,w=C*([7.38,8,7.82,8.1,7.46,7.45,7.8,8.18,-8.36,7.78][t.index]??7.85),T=w<0?-1:1,E=T<0?b:S;function D(e){let n=e-E,r=(w+T*Math.min(1,Jf(n)/3)**2*(1.02+.77*Gf(.65*n-1)+.26*Gf(1.17*n)))*T;if(t.index>0)for(let[t,n]of i)r=Math.max(r,T*t+2.13-.37*(e-n)**2);return T*r}let O=e=>.82+.095*Kf(e*1.4)+.11*Gf(e*.9),k=document.createElement(`canvas`),A=46*C,j=40*C,ee=62/C;k.width=A*ee,k.height=j*ee;let M=k.getContext(`2d`,{alpha:!1});M.scale(ee,ee),M.translate(A*.5,j*.5),M.fillStyle=u,M.fillRect(-A/2,-j/2,A,j);function te(e,t,n,r,i,a=0){M.fillStyle=i,M.beginPath(),M.ellipse(e,t,n,r,a,0,Xf),M.fill()}function N(e,t,n,r){let i=M.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r),i.addColorStop(1,r.slice(0,7)+`00`),M.fillStyle=i,M.fillRect(e-n,t-n,n*2,2*n)}let ne=(e,t,n)=>N(e,t,n,`#13223c9c`);for(let e=0;e<360;e++)N(c(-19,19)*C,c(-16,16)*C,c(.7,3.6),l([d+`88`,f+`aa`]));for(let e=0;e<10500;e++){let e=c(.022,.21);te(c(-17,17)*C,c(-14,14)*C,e,e*c(.25,.87),l([d+`32`,f+`55`]),c(-.4,.4))}let re=new Path2D;for(let e=0;e<n.len;e+=.12)re.lineTo(...n.at(e));M.lineCap=M.lineJoin=`round`;let ie=(e,t,n)=>{M.lineWidth=t,M.strokeStyle=n,M.stroke(e)};ie(re,2.35,d+`30`),ie(re,2.13,d+`55`),ie(re,1.94,`#8e7d37`),ie(re,1.83,`#bd803e`),ie(re,1.72,`#e6ab5d`),ie(re,1.42,`#f2bc70`),ie(re,1.1,`#f8c87d`);let ae=(e,t)=>{let[r,i]=n.at(e),[a,o]=n.at(e+.04),s=Yf(a-r,o-i)||1;return[r+(o-i)*t/s,i-(a-r)*t/s]};for(let e=0;e<2600;e++){let[e,t]=ae(s()*n.len,c(-.8,.8)),r=c(.02,.14);te(e,t,r,r*.6,l([`#ffde994d`,`#ffe4ab46`,`#cf894621`]),c(0,qf))}for(let e=0;e<750;e++){let[e,t]=ae(s()*n.len,c(.82,1.14)*l([-1,1])),r=c(.025,.105);te(e,t,r,r*.73,l([`#f5c87f`,`#bf873b`,u,`#e7aa5a`]))}for(let e=.9;e<n.len;e+=c(.45,1.36)){let[t,r]=ae(e,c(-.52,.52));for(let e=0;e<3;e++){let e=t+c(-.25,.25),i=r+c(-.22,.22),a=c(.065,.21),o=c(-.7,.7);n.distance(e,i)>.74||(te(e,i+.035,a,a*.6,`#d89550`,o),te(e,i,a,a*.6,l([`#ffda95`,`#ffe4ab`,`#f4b96d`]),o))}}for(let[e,t]of[[y,b],[x,S],...i]){ne(e,t,2.05),ne(e,t,1.32);for(let n=0;n<38;n++){let n=s()*Xf,r=c(.7,1.06),i=c(.04,.13);te(e+Kf(n)*r,t+Gf(n)*r,i,i*.76,l([`#997040`,`#c5ad5f`,`#947440`,d]))}}N(y,b,2.6,`#792eaee0`),ne(x,S,3.45);let oe=new Path2D;for(let e=-17;e<17;e+=.05)oe.lineTo(D(e),e);ie(oe,2.66,d+`bb`),ie(oe,2.24,`#6d934f`);let se=[];for(let e=-17;e<17;e+=.18)for(let t of[-1,1]){let n=(e,n,r)=>[D(e)+t*n*O(e),r,e],r=0,i=.014;for(let[t,a,o]of[[.6,.014,1617360],[.87,.014,3132376],[.99,.024,9103579],[1.08,.13,9789750],[1.24,.16,8961607],[1.37,-.005,7516486]]){let s=t>=1.2?new G(u).multiplyScalar(t>1.3?.96:.82):o;v.quad(n(e,r,i),n(e+.18,r,i),n(e+.18,t,a),n(e,t,a),Qf(s,c(.95,1.05))),r=t,i=a}}for(let[e,t]of[[-20*C,-17],[17,20.2*C]])for(let n=e;n<t;n+=.2){let e=(e,t)=>[D(e)+t,.02,e];v.quad(e(n,-.86),e(n,.86),e(n+.2,.86),e(n+.2,-.86),2399163)}let ce=new Li(1,1);ce.rotateX(-qf/2);let le=new yi(ce,new Yr({color:0xc2faff,transparent:!0,opacity:.76}),110);le.frustumCulled=!1,g.add(le);for(let e=0;e<110;e++)se.push([c(-.86,.86),c(-14,14)*C,c(.05,.37)]);let P=new sn,ue=w,de=E;for(let e=-5;e<=5;e++){let t=ue+e*.24,n=.08+.16*Kf(e*.3);_.box(t,n-.11,de,.232,.14,c(1.88,2.02),l([0xc67b39,0xb06530,0xe59b4d]),c(-.022,.022));for(let e of[-1,1])_.tube(t,n+.03,de+.71*e,.026,.026,.012,6,5849140)}for(let e of[-1,1]){let t=de+e*.94;_.box(ue,.34,t,2.5,.1,.095,9523244);for(let e of[ue-1.16,ue,ue+1.16])_.tube(e,0,t,.105,.105,.59,8,7813921),_.tube(e,.49,t,.113,.113,.065,8,0xf4bd63),_.tube(e,.59,t,.104,.094,.022,8,0xe39f53)}let fe=new Fi(1,0).getAttribute(`position`);function pe(e,t,n,r,i,a,o,c=_){let l=s()*6.28,u=o=>[e+r*(Kf(l)*fe.getX(o)+Gf(l)*fe.getZ(o)),t+i*fe.getY(o),n+a*(Kf(l)*fe.getZ(o)-Gf(l)*fe.getX(o))];for(let e=0;e<fe.count;e+=3)c.tri(u(e),u(e+1),u(e+2),o)}function me(e,t,n){let r=l([9804192,9540247,7569031,0xadb0ab,9275010]);pe(e,.16*n,t,n,n*c(.48,1.05),n*c(.6,1),r,n<.24?v:_),n>.25&&(ne(e,t,n*1.75),pe(e+n*.73,.1*n,t+n*.32,n*.5,n*.49,n*.42,Qf(r,.76)))}function he(e,t,n){ne(e,t,n*1.6),_.tube(e,-.04,t,.2*n,.13*n,1.1*n,7,8470820);let i=l(p),a=c(.76,1.04)*n,o=s();if(r===3&&s()<.75||s()<.11)pe(e,n*1.65,t,a*1.14,n*1.18,a*1.14,i),pe(e-.4*a,n*2.15,t-.2*a,a*.82,n*.92,a*.85,Qf(i,1.16)),pe(e+.7*a,n*1.55,t+.36*a,a*.74,n*.69,a*.72,Qf(i,1.25));else for(let s=0;s<3;s++){let l=(.48+s*.62)*n,u=(1.52-.07*s)*n,d=a*(1-.19*s),f=Qf(i,[.71,1,1.27][s]);s===2&&f.lerp(new G(0xc1e942),r<2?.12:0);let p=Array.from({length:9},(r,i)=>{let a=i*Xf/9+s*.42+o,u=d*c(.88,1.12);return[e+Kf(a)*u,l+c(-.11,.13)*n,t+Gf(a)*u]});for(let i=0;i<9;i++){let a=p[i],o=p[(i+1)%9],s=[e,l+u,t],d=(e,t)=>e.map((e,n)=>e*(1-t)+s[n]*t),m=d(a,.18),h=d(o,.18);_.quad(o,a,m,h,Qf(f,c(.62,.86))),_.tri(h,m,s,Qf(f,c(.96,1.08))),_.tri(a,o,[e,l-.1*n,t],Qf(f,.47)),r===2&&_.tri(d(o,.31),d(a,.31),[e,l+u+.035,t],0xf3fbff)}}}let ge=[];function _e(e,t,r){return Jf(D(t)-e)<O(t)+r+.12||n.distance(e,t)<1.06+r||Yf(e-y,t-b)<1.64+r||Yf(e-x,t-S)<1.95+r||i.some(([n,i])=>Yf(n-e,i-t)<1.05+r)?!1:!ge.some(([n,i,a])=>(e-n)**2+(t-i)**2<(r+a)**2)}function ve(e,t,n,r){for(let i=0;i<=r;i++){let a=e+i*.7*Kf(n),o=t+i*.7*Gf(n);if(_.box(a,0,o,.13,c(.46,.58),.14,8671277,n),i!==r)for(let e of[.11,.32])_.box(a+.35*Kf(n),e,o+.35*Gf(n),.72,.098,.07,0xd2924b,n);ge.push([a,o,.22])}}t.index||(ve(-6.65,-5.44,-.12,3),ve(-2.36,2.73,1.5,3),ve(1.43,5.08,.08,4),ve(6.22,-4.93,1.49,2));let ye=y+(t.index<10?1.92:.84),be=b+(a[2][1]>b?-1.34:1.22);_.box(ye,0,be,.13,.93,.14,7946529),_.box(ye,.53,be,.77,.36,.13,0xa95d23),_.box(ye,.59,be,.7,.26,.14,0xe8ac55),_.box(ye-.04,.68,be+.08,.37,.07,.02,9318938),_.tri([ye+.06,.6,be+.1],[ye+.27,.71,be+.1],[ye+.06,.82,be+.1],9318938),ge.push([ye,be,.42]);for(let e=0;e<2900;e++){let e=c(-17,17)*C,t=c(-14,14)*C,n=Math.max(Jf(e)-10.7*C,Jf(t)-6.05*C),r=c(.49,1.31)*(n<0?.69:1);n<0&&s()>.04||!_e(e,t,r*.8)||n<0&&t>0&&i.some(([n,r])=>Jf(e-n)<1.14&&t-r<2.55&&t>r)||(ge.push([e,t,r*.57]),he(e,t,r))}for(let e=0;e<570;e++){let e=c(-14,14)*C,t=c(-10,10)*C,n=c(.085,.71);if(_e(e,t,n*.7)){if(ge.push([e,t,n*.68]),s()<.55)me(e,t,n);else{let r=l(m);ne(e,t,1.35*n),pe(e,.35*n,t,n,.92*n,n*.86,r),pe(e+.59*n,n*.27,t+.37*n,n*.64,.59*n,n*.64,Qf(r,.86))}}}for(let e=0;e<85;e++){let e=c(-11,11);Jf(e-de)>1.18&&me(D(e)+O(e)*c(.94,1.28)*l([-1,1]),e,c(.09,.36))}for(let e=0;e<2050;e++){let e=c(-14,14)*C,t=c(-10,10)*C;if(Jf(D(t)-e)<.96||n.distance(e,t)<.99||i.some(([n,r])=>Yf(n-e,r-t)<.89))continue;let a=l([d,f,f,`#66ad29`]),o=c(.09,.24);if(r!==2)for(let n of[-1,0,1]){let r=e+n*.059;v.tri([r-.049,0,t],[r+.046,0,t],[r+n*.08,o*c(.5,1.1),t-.035],Qf(a,c(.88,1.24)))}if(s()<.075){let n=l([0xfffdf0,0xfff5db,0xffcd17,0xff8543,0xff6682]);for(let r=0;r<4;r++){let r=e+c(-.19,.19),i=t+c(-.19,.19),a=c(.08,.21);v.tube(r,.018,i,.013,.012,a,3,5736743),v.tube(r,a,i,.033,.071,.062,5,n),v.tube(r,a+.062,i,.025,.022,.012,4,0xffae15)}}}for(let e=0;e<200;e++){let[e,t]=ae(s()*n.len,c(.79,1.04)*l([-1,1]));Jf(D(t)-e)>1.35&&me(e,t,c(.035,.123))}function xe(e,t,n){ne(e,t,.6),_.tube(e,0,t,.09,.065,1.76,7,9194021),_.tube(e,1.67,t,.12,0,.29,6,0xffc03d),_.box(e,1.52,t,.89,.07,.09,0x9c5324);let r=(n,r,i=.09)=>[e+n,r,t+i];for(let i of[-1,1]){let a=(e,t)=>r(e*i,t,.132);_.quad(r(0,.34),r(i*.34,.64),r(i*.34,1.56),r(0,1.56),0xffcc44),_.quad(a(0,.425),a(.3,.68),a(.3,1.55),a(0,1.55),n),_.tri(r(0,.76,.15),r(.16*i,1.02,.15),r(0,1.29,.15),0xffdb4c),_.tube(e+i*.42,1.475,t,.062,.062,.15,6,0xf9b544)}}if(t.index===0&&(xe(6.08,-3.38,1532894),xe(6.08,-.56,1599465),xe(-3.75,-5.42,2517216)),t.index>=10){for(let e of[-1,1])xe(ue-e*.96,de+e*1.35,r===9?0xdc3650:2385087);for(let e=0;e<44;e++){let e=c(-11,11)*C,n=c(-6,6)*C;if(!_e(e,n,.55))continue;let i=[9927265,8160408,6575990,0x9c5b45][t.chapter%4];if(r>=6||r===2)for(let t=0;t<3;t++){let a=e+.28*(t-1),o=c(.36,1.01);_.tube(a,0,n,.18,.13,o,5,i),_.tube(a,o*.56,n,.145,0,o*.74,5,r===9?0xff5c28:r===8?0xef80ff:4840703)}else _.box(e,0,n,.73,.32,.66,i),_.tube(e,.32,n,.32,.24,c(.55,1.18),6,i);ge.push([e,n,.66])}}for(let e=0;e<34;e++){let e=c(-12,12),t=c(-7,7);if(_e(e,t,.13)&&r!==2)for(let n=0;n<3;n++){let r=e+n*.23,i=t+Gf(n*3.64)*.25,a=c(.08,.18);v.tube(r,0,i,.38*a,.25*a,1.2*a,5,0xffe7bd),v.tube(r,a,i,a,.47*a,.8*a,8,0xea3926);for(let e=0;e<3;e++)v.tube(r+Kf(2*e)*.31*a,1.8*a,i+Gf(e*2)*a*.32,a*.14,.11*a,.014,5,0xffdab2)}}if(r!==2)for(let e=0;e<32;e++){let e=c(-9,9),t=D(e)+O(e)*l([-1,1])*1.15;if(!(Jf(e-de)<1.18))for(let n=0;n<8;n++){let n=t+c(-.22,.22),r=c(.24,.64);v.tri([n-.054,.04,e],[n+.054,.04,e],[n+c(-.18,.18),r,e+c(-.1,.1)],l([4688433,9026856,0xb1dc4d]))}}for(let e=-19;e<20;e+=1.62)for(let t=-21;t<22;t+=1.64)Jf(t)<17&&Jf(e)<14||Jf(t*C-D(e*C))<1.59||he(t*C+c(-.44,.44),e*C+c(-.46,.46),c(.87,1.52));let Se=new Di(k);Se.colorSpace=Ke,Se.generateMipmaps=!1,Se.minFilter=h;let Ce=new si(new Li(A,j),new Zi({map:Se}));Ce.rotation.x=-Math.PI/2,Ce.receiveShadow=!0;let we=v.mesh();return we.castShadow=!1,g.add(Ce,_.mesh(),we),g.userData.bx=ue,g.userData.bz=de,g.userData.tick=e=>{for(let t=0;t<se.length;t++){let[n,r,i]=se[t],a=(r+e*.67+14*C)%(28*C)-14*C;P.makeScale(Jf(a-de)<1.04?0:i*(.57+.49*Gf(2*e+t*7)),1,.026).setPosition(D(a)+n*O(a),.03,a),le.setMatrixAt(t,P)}le.instanceMatrix.needsUpdate=!0},g}var tp=Math.PI*2,np=Math.sin,rp=Math.cos;function ip(){let e=[],t=[],n=new Map;function r(r,i,a=1){n.has(i)||n.set(i,new G(i));let o=n.get(i);for(let n=1;n<r.length-1;n++)for(let i of[0,n,n+1])e.push(...r[i]),t.push(o.r*a,o.g*a,o.b*a)}function i(n,r=!1){let i=new Lr;i.setAttribute(`position`,new Tr(e,3)),i.setAttribute(`color`,new Tr(t,3)),r||i.computeVertexNormals();let a=new si(i,new(r?Yr:Zi)({vertexColors:!0,side:2}));return a.castShadow=a.receiveShadow=!r,n.add(a),a}function a(e,t,n,i=n){r(e,n),r([...t].reverse(),i);for(let n=0;n<e.length;n++){let a=(n+1)%e.length;r([e[n],t[n],t[a],e[a]],i)}}function o(e,t,n,r,i,o,s,c=0){let l=a=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,s])=>[e+o*r*.5*rp(c)+a*np(c),t+s*i*.5,n+a*rp(c)-o*r*.5*np(c)]);a(l(o/2),l(-o/2),s)}function s(e,t,n,i,a=-Math.PI/n){let o=([r,i])=>Array.from({length:n},(o,s)=>{let c=s*tp/n+a;return[e+np(c)*i,r,t+rp(c)*i]}),s=o(i[0]);for(let e=1;e<i.length;e++){let[,t,a]=i[e],c=o(i[e]);for(let i=0;i<n;i++){let o=(i+1)%n;r(t?[s[i],s[o],c[o],c[i]]:[s[i],s[o],c[i]],a,1-(i*3+e*7)%5*.027)}s=c}i.at(-1)[1]&&r(s,i.at(-1)[2])}return{face:r,slab:a,box:o,turn:s,finish:i}}var ap=0xf9e7bb,op=0xc5afb0,sp=0xfff2d4,cp=0x998998,lp=2452462,up=1651320,dp=0xffb42d,fp=0xffde58;function pp(e,t,n,r,i,a){let o=ip(),s=(e,t)=>[t,e-.23*e**3*(1-Math.abs(t)),0];for(let e=0;e<10;e++){let t=e/10,n=(e+1)/10;for(let[e,r]of[[-1,-.84],[-.84,0],[0,.84],[.84,1]])o.face([s(t,e),s(n,e),s(n,r),s(t,r)],e===-1||r===1?fp:lp)}o.face([[0,.156,.012],[-.59,.31,.012],[0,.464,.012],[.59,.31,.012]],fp);let c=o.finish(e,!0);c.position.set(t,n,r);let l=c.geometry.attributes.position,u=l.array.slice();return e=>{for(let t=0;t<l.count;t++){let n=u[3*t],r=u[3*t+1],o=6*r-e*3.3+a;l.setXYZ(t,i*(r*.59+np(o)*r*.075+u[3*t+2]),i*(n*.245+r*(.06*rp(o)-.08)),-i*r*.79)}l.needsUpdate=!0}}function mp(){let e=new Fn;e.rotation.y=-.885;let t=ip(),n=ip(),r=[],{face:i,box:a,turn:o}=t;a(0,.31,0,2.33,.62,1.99,cp),a(0,.78,0,2.29,.4,1.95,0xb09a99);for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)e<1&&t<1||a(e*.405,.979,t*.35,.395,.018,.342,(e+t)%2==0?0xd8c1ac:0xcebaa4);o(-.31,-.25,12,[[.99,.875],[1.1,.798,cp],[1.15,.705,sp]]);function s(e,t,n){let r=(t,n,r,i,o,s,c)=>a(t*rp(e)+r*np(e),n,r*rp(e)-t*np(e),i,o,s,c,e);r(0,.49,t,n,.98,.33,ap),r(0,.14,t,n,.28,.44,cp),r(0,.31,t,n,.085,.4,sp),r(0,.93,t,n,.12,.38,op),r(0,1.025,t,n,.11,.44,sp);for(let e=-2;e<=2;e++)r(e*.377,1.165,t,.235,.185,.31,ap),r(e*.377,1.258,t,.25,.055,.33,sp);for(let e=0;e<4;e++)r([-.48,.19,.54,-.35][e],.415+e*.124,t+.167,.2,.09,.02,0xe8d1b2)}s(0,1,2.38),s(Math.PI/2,1.17,2),s(Math.PI,1,2.38),s(-Math.PI/2,1.17,2);function c(t,n,i,a,s,c){o(t,n,12,[[a-.065,i*.76],[a-.05,i,up],[a+.04,i,2048665],[a+.06,i*.99,4300265],[a+.271*s,i*.713,2383575],[a+.33*s,i*.638,2181816],[a+.33*s,i*.692,up],[a+.36*s,i*.69,4562925],[a+.565*s,i*.438,2981366],[a+.61*s,i*.39,2184381],[a+.61*s,i*.435,1392812],[a+.64*s,i*.426,5487354],[a+.95*s,i*.093,2785535],[a+.94*s,i*.13,dp],[a+s,i*.1,fp],[a+s+.045,0,dp]]);let l=a+s;if(c){let i=l+.66;o(t,n,7,[[l-.03,.032],[i,.028,dp],[i+.03,.07,dp],[i+.122,0,fp]]),r.push(pp(e,t,i-.224,n,.97,.2))}else o(t,n,6,[[l-.01,.035],[l+.045,.063,dp],[l+.155,0,fp]])}function l(e,t,r,s,l,u=!1){let d=s;o(e,t,12,[[0,r*1.2],[.18,r*1.19,cp],[.28,r*1.04,op],[.31,r*1.04,sp],[.33,r,ap],[d-.38,r,ap],[d-.345,r*1.08,op],[d-.3,r*1.09,sp],[d-.26,r*1.16,ap],[d-.14,r*1.16,sp],[d-.095,r*1.16,dp],[d-.05,r*1.15,up]]);for(let o=0;o<=3;o++){let c=o*Math.PI/3-Math.PI/6,l=(n,i,a=0)=>[e+np(c)*(r*.969+a)+rp(c)*n,s-.51+i,t+rp(c)*(r*.969+a)-np(c)*n],d=u?.109:.072,f=u?.42:.235;i([l(-d,-f),l(d,-f),l(d,-.013),l(0,.07),l(-d,-.013)],2634595),n.face([l(-d*.61,-f*.93,.008),l(d*.61,-f*.93,.008),l(d*.61,-.05,.008),l(0,.013,.008),l(-d*.61,-.05,.008)],0xffbd46),a(...l(0,-f-.012),d*2.55,.045,.07,sp,c)}c(e,t,r*(u?1.31:1.43),s,l,u)}l(-.31,-.25,.68,2.3,1.41,!0),l(-1.17,1,.386,1.6,.81),l(1.17,-1,.386,1.74,.91),l(1.17,1,.377,1.43,.66),a(0,.717,1.09,1.31,1.434,.52,ap),a(0,1.366,1.09,1.4,.1,.61,op),a(0,1.448,1.09,1.45,.105,.64,sp);for(let e=-1;e<=1;e++)a(e*.536,1.602,1.09,.3,.215,.51,ap);let u=(e,t,n)=>[e*rp(t),.57+e*np(t),n],d=[[-.474,0,1.36],[.474,0,1.36]];for(let e=0;e<=10;e++)d.push(u(.474,e*Math.PI/10,1.36));i(d,3155269);for(let e=0;e<9;e++){let n=e*Math.PI/9+.012,r=(e+1)*Math.PI/9-.012,i=e===4?.684:.614,a=e=>[u(.475,n,e),u(i,n,e),u(i,r,e),u(.475,r,e)];t.slab(a(1.461),a(1.345),e===4?dp:sp,op)}for(let e of[-1,1]){for(let t=0;t<3;t++)a(e*.547,.096+t*.195,1.4,.15,.18,.13,sp);a(e*.541,.571,1.41,.21,.087,.16,dp),a(e*.26,.575,1.385,.05,.52,.042,6309210)}a(0,.579,1.386,.93,.07,.055,9067351);let f=(e,t,n,r,a)=>i([[e,n,t],[e,n-r*.76,t],[e,n-r,0],[e,n-r*.76,-t],[e,n,-t]],a);return f(1.412,.285,1.12,.965,dp),f(1.419,.245,1.12,.89,lp),f(1.425,.118,.899,.39,fp),a(1.433,1.119,0,.066,.061,.72,dp),t.finish(e),n.finish(e,!0),e.userData.tick=e=>r.forEach(t=>t(e)),e.userData.tick(0),e}function hp(){let e=new Ji({uniforms:{time:{value:0}},vertexShader:`
      varying vec2 p;
      void main() {
        p = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,fragmentShader:`
      uniform float time;
      varying vec2 p;
      void main() {
        float r = length(p);
        float a = atan(p.y,p.x);
        float twist = a - r * 4.1 - time * .8;
        float n = sin(twist * 3. + .91*sin(twist*4.+time*1.75) + r*3.);
        float swirl = smoothstep(.28,1.,n);
        float ripples = (.5 + .5*cos(46.*r + time*3.2 + 3.*sin(twist*2.)));
        float edge = smoothstep(.7,1.,r);
        float hole = smoothstep(.045,.47,r);
        vec3 violet = vec3(.115,.003,.51) + vec3(.42,.018,.52)*swirl;
        violet += vec3(.285,.028,.38)*ripples*swirl;
        violet *= hole * (.43 + r*.72);
        vec3 color = vec3(.023,.002,.068) + violet
                    + edge * vec3(.83,.088,.81)
                    + smoothstep(.94,.99,r)*vec3(.54,.49,.27);
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }`});return new si(new Mi(.987,48),e)}function gp(){let e=new Fn;e.rotation.y=.845;let t=ip(),n=ip(),r=3483463,i=2498104,a=new Fn;a.position.y=.789,a.rotation.x=-.46,e.add(a);let o=hp();o.position.z=.181,a.add(o);let s=a.position,c=a.rotation.x,l=(e,t,n)=>[e*rp(t),s.y+e*np(t)*rp(c)-n*np(c),e*np(t)*np(c)+n*rp(c)];function u(e,t,n,r,i,a,o,s,c=s){let u=e=>[l(t,r,e),l(n,r,e),l(n,i,e),l(t,i,e)];e.slab(u(o),u(a),s,c)}for(let e=-2;e<=14;e++){let a=Math.PI/12*e,o=a-Math.PI/24,s=a+Math.PI/24,c=(e===6?1.484:e%3==0?1.381:1.3)+.025*np(e*13),d=e%3==0?.351:.291;u(t,.981,1.208,o,s,-.247,.17,i),u(n,.968,1.24,o,s,.173,.19,0xcf40ff),u(t,.981,c,o+.014,s-.014,-.24,d,[4798561,5915502,4273235][(e+3)%3],r),u(t,1.166,c-.025,o+.041,s-.041,d-.011,d+.031,7297414),u(n,.96,1.005,o+.014,s-.014,.19,d+.006,0xae42ff,0xb036f6),e%3==0&&n.face([l(1.033,a,d+.037),l(1.174,a-.068,d+.037),l(c-.062,a,d+.037),l(1.174,a+.068,d+.037)],0xff76ff)}function d(e,t,n,r,i,a,o,s){let c=(e,s,c)=>[t+o*s+np(e*tp/5)*c*i,n+a*s,r+rp(e*tp/5)*c*i];for(let t=0;t<5;t++){let n=(t+1)%5;e.face([c(t,0,.72),c(n,0,.72),c(n,.67,1),c(t,.67,1)],s[t%s.length]),e.face([c(t,.67,1),c(n,.67,1),c(0,1,0)],s[(t+1)%s.length])}}let f=[0xa62cff,7676868,9188092,0xd145ff,0xff91ff];for(let e of[-1,1])t.turn(e*1.115,.297,6,[[0,.51],[.28,.456,r],[.39,.381,6573170]]),d(t,e*1.064,.022,.083,.244,1.31,.451*e,[i,r,5061477]),d(t,e*1.36,0,.04,.22,.82,.31*e,[r,5126501,6967424]),d(n,e*1.1,.304,.535,.168,.881,.173*e,f),d(n,e*1.26,.214,.521,.126,.588,.288*e,f),d(n,e*.955,.167,.625,.118,.503,-.067*e,f);d(n,0,1.977,-.183,.204,.752,0,[0xa226fb,8850930,0x9b46ff,0xd124ff,0xff86ff]),t.finish(e),n.finish(e,!0);let p=new si(new Li(3.52,3.52),new Ji({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 p;
      void main(){
        float d=length(p);
        float glow=exp(-24.*(d-.56)*(d-.56))*.45 + exp(-7.*d*d)*.16;
        gl_FragColor=vec4(.73,.08,.96,glow * smoothstep(-.55,-.29,p.y));
      }`}));p.position.z=.424,a.add(p);let m=ip();for(let e=0;e<26;e++){let t=.012+.022*(.5+.5*np(e*17));m.face([[-t,0,0],[0,-t*1.42,0],[t,0,0],[0,t*1.42,0]],e%3==0?0xff74ff:0xffd1ff)}let h=m.finish(a,!0);h.frustumCulled=!1;let g=h.geometry.attributes.position,_=g.array.slice();return e.userData.tick=e=>{o.material.uniforms.time.value=e,p.scale.setScalar(1+.044*np(2.6*e));for(let t=0;t<26;t++){let n=(t*.717+e*(.2+t%6*.022))%1,r=t*2.4+e*.62,i=Math.sin(Math.PI*n),a=(.56+.92*n)*rp(r),o=(.56+.92*n)*np(r)+n*.451,s=.36+.28*n;for(let e=6*t;e<6*t+6;e++)g.setXYZ(e,a+_[3*e]*i,o+_[3*e+1]*i,s)}g.needsUpdate=!0},e.userData.tick(0),e}var _p=U,vp=Math.PI*2;function yp(e,t){let n=new Ia(0xffedc9,2.16);n.position.set(-8,14,-5),t&&(n.castShadow=!0,Object.assign(n.shadow.camera,{left:-21,right:21,top:20,bottom:-20,near:.1,far:54}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.035,n.shadow.bias=-19e-5,n.shadow.radius=2.45),e.add(n,new xa(0xfff9ff,0xc6c2fb,1.78));let r=new Ia(0xd9ebff,.43);r.position.set(3,4,6),e.add(r)}function bp(e){e.removeFromParent(),e.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose(),e.isInstancedMesh&&e.dispose())})}function xp(){let e=new $f;e.tube(0,0,0,.925,.93,.103,12,6313297),e.tube(0,.1,0,.913,.88,.11,12,9865347),e.tube(0,.21,0,.86,.82,.05,12,0xe8d6ab),e.tube(0,.26,0,.71,.696,.013,12,0x9e8c79),e.tube(0,.273,0,.672,.664,.012,12,0xb9a78d);for(let t=0;t<12;t++){let n=t*vp/12;e.box(.78*Math.cos(n),.254,.78*Math.sin(n),.145,.008,.026,9140583,n)}let t=new Fn,n=e.mesh();t.add(n);let r=new $f;for(let[e,t,n,i]of[[.84,0,.055,7296057],[.735,.055,.068,0xfffcdf]])r.box(0,t,0,e,n,e*.32,i),r.box(0,t,0,e*.32,n+.001,e,i);let i=r.mesh({emissive:3155472});return i.castShadow=!1,i.receiveShadow=!1,i.position.y=.304,t.add(i),t}var Sp=class{constructor(e){this.canvas=e;let t=this.renderer=new hl({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,this.scene=new Un,yp(this.scene,!0),this.camera=new Pa(-12,12,7,-7,.1,100),this.towerObjs=new Map,this.mobs=new Map,this.icons=this.makeIcons(),this.cache=document.createElement(`canvas`),this.cache.style.cssText=`position:fixed;inset:0;width:100%;height:100%;z-index:-1`,e.before(this.cache),this.fx=new hf(this),this.shadowGeo=new Mi(.46,14),this.shadowMat=new Yr({color:2036525,transparent:!0,opacity:.33,depthWrite:!1}),this.range=new si(new Mi(1,96),new Yr({color:3595239,transparent:!0,opacity:.21,depthWrite:!1})),this.range.rotation.x=-Math.PI/2;let n=new si(new Ri(.989,1,96),new Yr({color:0xd2ffff,transparent:!0,opacity:.94,depthWrite:!1}));this.range.add(n),this.scene.add(this.range),this.outline=new si(new Ri(.964,1.02,48),new Yr({color:0xfffbac,transparent:!0,opacity:.96,depthWrite:!1})),this.outline.rotation.x=-Math.PI/2,this.scene.add(this.outline),this.resize(),this.time=0}makeIcons(){let e=new Un,t={},n=new Pa(-1.49,1.49,1.49,-1.49,.1,50);n.position.set(0,5.6,10),n.lookAt(0,1.15,0);let r=new Ia(0xfff3df,2.45);r.position.set(-6,10,5),e.add(r,new xa(0xffffff,0xfcd9ff,2.14)),this.renderer.setSize(240,240,!1);for(let r of su){let i=$u(r);e.add(i),this.renderer.render(e,n),t[r]=this.canvas.toDataURL(),bp(i)}return t}portraitOf(e){if(this.icons[e])return this.icons[e];let t=Sd(e),n=new Un,r=t.userData.height,i=r*.69;t.rotation.y=-.39,n.add(t),yp(n,!1);let a=new Pa(-i,i,i,-i,.1,50);a.position.set(0,4,9),a.lookAt(0,r*.52,0);let o=this.renderer,s=new rn(152,152,{samples:4,colorSpace:Ke});o.setRenderTarget(s),o.render(n,a);let c=new Uint8Array(92416);o.readRenderTargetPixels(s,0,0,152,152,c);let l=document.createElement(`canvas`);return l.width=l.height=152,l.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(c.buffer),152),0,0),o.setRenderTarget(null),s.dispose(),t.userData.material.dispose(),this.icons[e]=l.toDataURL(),this.icons[e]}resize(){let e=innerWidth,t=innerHeight,n=e/t,r=parseFloat(getComputedStyle(document.documentElement).fontSize),i=Math.min(devicePixelRatio,2,2200/Math.max(e,t)),a=this.game?.level.scale||1,o=this.viewport;if(!o||o.w!==e||o.h!==t||o.dpr!==devicePixelRatio)this.fx.resize(),o?.pixels!==i&&this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1);else if(o.rem===r&&o.scale===a)return;this.viewport={w:e,h:t,dpr:devicePixelRatio,pixels:i,scale:a,rem:r};let s=this.portrait=n<=10/11,c=this.camera,l=a*(s?Math.max(21.9/(1-24.7*r/t),13.6/n):Math.max(14.25,25.2/n)),u=l*n;this.px=e/u,Object.assign(c,{left:-u/2,right:u/2,top:l/2,bottom:-l/2});let d=new _p(s?2.74*r/this.px:0,0,.02);c.position.copy(s?new _p(14,24,0):new _p(0,18,15)).add(d),c.lookAt(d),c.updateProjectionMatrix(),c.updateMatrixWorld(),this.castle&&this.orient(),this.dirty=!0}screen(e,t,n=0){let r=(this.projection??=new _p).set(e,n,t).project(this.camera);return[(r.x+1)*innerWidth/2,(1-r.y)*innerHeight/2]}ground(e,t){let n=new eo;return n.setFromCamera(new H(2*e/innerWidth-1,1-2*t/innerHeight),this.camera),n.ray.intersectPlane(new Vr(new _p(0,1,0),0),new _p)}load(e){this.root&&(this.clearMobs(),bp(this.root),this.fx.list=[],this.ghost=null,this.towerObjs.clear()),this.game=e,this.resize(),this.root=new Fn,this.scene.add(this.root),this.world=ep(e),this.root.add(this.world),this.flow=this.world.children[0],this.root.add(this.flow);let{path:t,pads:n}=e.level,[r,i]=t[0],[a,o]=t.at(-1);this.castle=mp(),this.gate=gp(),this.castle.position.set(a,0,o-.69),this.gate.position.set(r,0,i-.35),this.orient(),this.root.add(this.castle,this.gate),this.pads=n.map(([e,t])=>{let n=xp();return n.position.set(e,0,t),this.root.add(n),n}),e.towers.forEach(e=>this.place(e)),this.dirty=!0}orient(){this.castle.rotation.y=this.portrait?.82:-.885,this.gate.rotation.y=this.portrait?1.13:.845}place(e,t=!1){if(this.towerObjs.has(e)&&bp(this.towerObjs.get(e)),this.towerObjs.delete(e),this.pads[e.id].visible=t,!t){let t=$u(e.type,e.lvl,e.mod);t.position.set(e.x,0,e.z),t.userData.angle=e.type===`cannon`?-.75:.7,this.root.add(t),this.towerObjs.set(e,t)}this.dirty=!0}clearMobs(){for(let e of this.mobs.values())e.userData.shadow.removeFromParent(),e.removeFromParent(),e.userData.material.dispose();this.mobs.clear()}bake(){let{renderer:e,cache:t,scene:n,world:r}=this;this.dirty=!1;let i=e.getDrawingBufferSize(new H);t.width!==i.x&&(t.width=i.x),t.height!==i.y&&(t.height=i.y),this.range.visible=!1,this.outline.visible=!1,r.visible=!0,this.flow.visible=!1,n.background=null;let a=[];for(let e of this.root.children)e!==r&&e.traverse(e=>{e.isMesh&&e.material.colorWrite&&(a.push([e.material,e.material.depthWrite]),e.material.colorWrite=!1,e.material.depthWrite=!1)});e.shadowMap.needsUpdate=!0,e.render(n,this.camera);let o=t.getContext(`2d`);o.clearRect(0,0,t.width,t.height),o.drawImage(this.canvas,0,0);for(let[e,t]of a)e.colorWrite=!0,e.depthWrite=t;r.visible=!1,this.flow.visible=!0}event(e,t){let n=this.fx;if(e===`spawn`){let e=Sd(t.type);e.traverse(e=>{e.castShadow=!1}),e.userData.seed=this.time*2.7,e.userData.trailHP=t.hp/t.max,e.position.set(t.x,0,t.z),this.mobs.set(t,e),this.root.add(e);let n=e.userData.shadow=new si(this.shadowGeo,this.shadowMat);n.rotation.x=-Math.PI/2,n.scale.setScalar(t.type===`boss`?1.9:1.15),this.root.add(n)}if(e===`kill`||e===`leak`){let r=this.mobs.get(t);if(!r)return;let{x:i,y:a,z:o}=r.position;n.departed.set(t,{x:i,y:a,z:o,height:r.userData.height}),r.userData.shadow.removeFromParent(),r.removeFromParent(),r.userData.material.dispose(),this.mobs.delete(t),e===`kill`?(n.pop(t,`+`+t.gold,`#ffdf63`),n.burst(t,`#fff1a6`,.69)):(n.pop(t,`−`+t.damage,`#ff614e`),n.burst(t,`#ff4d3c`,1.15))}if(e===`fire`){let e=this.towerObjs.get(t.tower).userData,r=n.anchor(t.target);e.angle=Math.atan2(r.x-t.tower.x,r.z-t.tower.z),e.fire=1,e.target=t.target,n.fire(t)}e===`impact`&&n.impact(t),(e===`build`||e===`upgrade`)&&(this.towerObjs.get(t).userData.pop=.32,n.burst(t,`#fff19a`,1.39)),e===`sell`&&n.burst(t,`#ffdf88`,1)}selection(){let{chosen:e,pad:t,hover:n,focus:r}=this.input,i=r?r.id:t>=0?t:n;this.outline.visible=i>=0&&e!==`meteor`,this.outline.visible&&this.outline.position.copy(this.pads[i].position).setY(.04);let a=e&&e!==`meteor`&&n>=0&&this.pads[n].visible;a&&this.ghost?.name!==e&&(this.ghost&&bp(this.ghost),this.ghost=$u(e),this.ghost.traverse(e=>{e.material&&(e.material.transparent=!0,e.material.opacity=.73,e.castShadow=!1)}),this.root.add(this.ghost)),this.ghost&&(this.ghost.visible=!!a,a&&this.ghost.position.copy(this.pads[n].position).setY(.25));let o=this.game.towers.find(e=>e.id===i),s=a?au[e].range:o?.range;if(this.range.visible=!!s&&e!==`meteor`,this.range.visible){let[e,t]=this.game.level.pads[i];this.range.position.set(e,.055,t),this.range.scale.set(s,s,1)}this.pads.forEach((t,r)=>{if(!t.visible)return;let o=r===i&&e!==`meteor`,s=t.children[1];s.material.emissive.setHex(o?0xffae27:e&&e!==`meteor`?7828537:3155472),s.scale.setScalar(o?1.22:1),s.visible=!(r===n&&a),s.position.y=.35+.041*Math.sin(2.6*this.time+r)})}draw(e){this.time+=e;let t=this.time;this.dirty&&this.bake();for(let e of[this.world,this.gate,this.castle])e.userData.tick(t);this.selection();for(let[n,r]of this.towerObjs){let i=r.userData;if(i.target&&i.target.hp>0&&Math.hypot(i.target.x-n.x,i.target.z-n.z)<n.range+.4){let e=this.mobs.get(i.target)?.position||i.target;i.angle=Math.atan2(e.x-n.x,e.z-n.z)}if(i.tick(t,i.angle,i.fire||0),i.fire&&=Math.max(0,i.fire-e/i.recovery),i.pop){i.pop=Math.max(0,i.pop-e);let t=1-i.pop/.32;r.scale.setScalar(1-.75*(1-t)**3+.145*Math.sin(t*Math.PI))}}for(let[n,r]of this.mobs){let i=r.userData,[a,o]=this.game.road.at(n.d+.08);r.rotation.y=Math.atan2(a-n.x,o-n.z);let s=Math.abs(n.x-this.world.userData.bx)<1.35&&Math.abs(n.z-this.world.userData.bz)<1?.28:0,c=0;for(let e of this.mobs.keys()){let t=Math.abs(e.d-n.d);if(e===n||t>=1.22)continue;let r=e.speed>n.speed||e.speed===n.speed&&e.d>n.d?1:-1;c+=r*Math.min(.36,(1.22-t)*.72)}i.lane=(i.lane||0)+(It.clamp(c,-.38,.38)-(i.lane||0))*Math.min(1,e*11),r.position.set(n.x+Math.cos(r.rotation.y)*i.lane,s,n.z-Math.sin(r.rotation.y)*i.lane),i.shadow.position.copy(r.position),i.shadow.position.y+=.03,i.tick(t,n.d),kd(r,n,e)}this.renderer.render(this.scene,this.camera),this.fx.draw(e)}},Cp=[[`Знамёна|За стеной|Пир у реки|Королевский дозор|Искорки`,`1030506032053100 5013500065432030 3350650302123000 1050102087053000 8056305032012050`],[`Мираж|Соль и шёлк|Белые дюны|Караван|Песочные часы`,`1203502100653200 5067053052032100 3020123056076500 1050565302012300 8076502030212000`],[`Подо льдом|Сияние|Северный луч|След кита|Хрусталь`,`8000500090785000 1030050090806000 6070805000301000 5000300020035000 3080070060502030`],[`Цвет папоротника|Танец светляков|Первые капли|Старый мост|Дикий мёд`,`1034506050432030 3050865070534030 2031205043201060 5064032013506050 6035089054305010`],[`В глубине|Рудная жила|Каменный свод|Шаг титана|Горная тропа`,`1010501040302010 4030103050301030 5050203040012010 3001050030201050 1051041030502100`],[`Гром над рифом|Паруса|Прилив|Синий шквал|Девятый вал`,`1503507058087050 6305031020536030 5078705053021050 3705304056078030 1050809350756010`],[`Красный пепел|Феникс|Искры горнила|По углям|Пламенный круг`,`1230152054321000 5087076052301050 3012305056232010 1120350204350210 8050654303201050`],[`Созвездия|Призрачный брод|Безмолвие|Сны башен|Лунный сад`,`5008030060052000 9030800070500300 1050030070021000 7008500030502000 6300805000302000`],[`Раскол|Невесомость|Грань кристалла|Падающая звезда|Между мирами`,`1070308052098050 5080309060780300 3038075201065030 9870503070503010 6059018037052010`],[`Зов королей|Перед бурей|Решающий час|Клятва|До рассвета`,`1150103050753010 5053053100712010 1305307089053010 8010706050532150 5030807576302010`]],wp=[[0,2,4,5,7,9,11],[0,1,4,5,7,8,10],[0,2,3,5,7,9,10],[0,2,4,6,7,9,11],[0,2,3,5,7,8,10]],Tp=[0,1,2,3,4,2,1,4,3,4],Ep=[62,57,64,60,55,62,57,59,61,62],Dp=[91,98,76,105,90,114,111,80,100,118],Op=[`1645145114634251`,`1564356116534251`,`1341564513672451`,`1465174514536251`,`1637415114364751`],kp=[`02123212`,`03021021`,`01232321`,`20210312`,`01023203`],Ap=Cp.map(([e,t],n)=>e.split(`|`).map((e,r)=>{let i=[...t.split(` `)[r]].map(Number),a=e=>Ep[n]+wp[Tp[n]][(e+70)%7]+12*Math.floor(e/7);return{name:e,notesByBar:Array.from({length:16},(e,t)=>{let n=Number(Op[r][t])-1,o=n>4?n-7:n;return{chord:[0,2,4,7].map(e=>a(o+e)-12),melody:Array.from({length:8},(e,n)=>{if(t===15)return n===0?a(7):0;let r=t%2*8+n,s=i[t>=8&&t<12?15-r:r];return s?t%4==3&&n>4?n===6?a(o+4):0:a(s-1+(t%4>=2?o:0)+(t>=4&&t<8?2:0)):0})}}),bpm:Dp[n]+(r-2)*5,arpeggio:kp[r],voice:(r+n)%4,accent:[4,3,5,4,3][r]}}));function jp(e=Math.random){let t,n,r=[];return(i,a=!1)=>{if(i!==t)t=i,r=[],n=null;else if(!a&&n)return n;if(!r.length){r=[...Ap[i]];for(let t=r.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[r[t],r[n]]=[r[n],r[t]]}r.at(-1)===n&&r.unshift(r.pop())}return n=r.pop()}}var Mp=!0,Np,Pp,Fp,Ip,Lp,Rp=new Map,zp=new Set,Bp={click:.04,boss:3,saluteImpact:.19,archerImpact:.11,frostImpact:.17,cannonImpact:.18,prism:.21,moon:.21,chrono:.28,venom:.24,quake:.26,rune:.25,solar:.21,archer:.1,cannon:.24,frost:.18,storm:.2,kill:.1,leak:.24,build:.1,upgrade:.1,sell:.1},Vp=(e,t)=>e+Math.random()*(t-e),Hp=e=>e[Math.floor(Math.random()*e.length)];function Up(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;Np=new e,Pp=Np.createGain(),Pp.gain.value=.74,rm=Np.createGain(),nm=Np.createGain(),rm.gain.value=Zp.effects/100,nm.gain.value=Zp.music/100,rm.connect(Pp),nm.connect(Pp);let t=Np.createDynamicsCompressor();t.threshold.value=-17,t.knee.value=8,t.ratio.value=4,t.attack.value=.003,t.release.value=.14,Pp.connect(t).connect(Np.destination),Ip=Np.createBuffer(1,Np.sampleRate,Np.sampleRate);let n=Ip.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Vp(-1,1);let r=Np.createBuffer(2,Math.floor(Np.sampleRate*.58),Np.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=Math.floor(Np.sampleRate*.018);e<t.length;e++)t[e]=Vp(-1,1)*(1-e/t.length)**3}Fp=Np.createConvolver(),Fp.buffer=r;let i=Np.createGain();i.gain.value=.22,Fp.connect(i).connect(rm),Jp()}function Wp(e,t,n,r,i,a){let o=Np.createGain();o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+a),o.gain.exponentialRampToValueAtTime(1e-5,n+r),t.connect(o),o.connect(im?nm:rm),im||o.connect(Fp),zp.add(e),e.onended=()=>zp.delete(e),e.buffer?e.start(n,Vp(0,.2)):e.start(n),e.stop(n+r+.01)}function Y(e,t,n,r,i=t,a=`sine`,o=.004){let s=Np.createOscillator();s.type=a,s.frequency.setValueAtTime(t,e),s.frequency.exponentialRampToValueAtTime(i,e+n*.64),Wp(s,s,e,n,r,o)}function Gp(e,t,n,r,i,a=.003){let o=Np.createBufferSource();o.buffer=Ip;let s=Np.createBiquadFilter();s.type=`bandpass`,s.Q.value=.85,s.frequency.setValueAtTime(t,e),s.frequency.exponentialRampToValueAtTime(n,e+r*.6),o.connect(s),Wp(o,s,e,r,i,a)}function Kp(e,t,n,r=.8){Y(e,t,r,n),Y(e,t*2.006,r*.54,n*.32),Y(e,t*3.86,r*.27,n*.15)}function qp(e,t,n,r){t.forEach((i,a)=>{let o=e+n*a;Kp(o,i,r,a===t.length-1?1.6:.9),Y(o,i/2,.72,r*.82,i/2,`triangle`,.035)})}function Jp(){clearTimeout(Lp),Lp=setTimeout(()=>{if(Mp&&Np.state===`running`){if(!document.hidden){let e=Np.currentTime,t=Vp(1750,2350);Y(e,t,.2,.009,t*1.4,`sine`,.042),Y(e+.15,t*1.3,.23,.008,t*.8,`sine`,.025)}Jp()}},Vp(12e3,26e3))}function Yp(e){if(Mp=!!e,!Np)return;let t=Np.currentTime;if(Pp.gain.setTargetAtTime(Mp?.74:0,t,.007),Mp)Jp();else{clearTimeout(Lp),Rp.clear(),om=0;for(let e of zp)e.stop(t+.04)}}function Xp(e){if(!Mp||globalThis.document?.hidden)return;if(!Np){try{Up()}catch{Mp=!1;return}if(!Np)return}if((Np.state===`suspended`||Np.state===`interrupted`)&&Np.resume().then(()=>{Mp&&Jp()}).catch(()=>{}),!Zp.effects)return;let t=Np.currentTime;if(t-(Rp.get(e)??-1)<(Bp[e]??.3))return;Rp.set(e,t);let n=t+.005;switch(e){case`click`:Y(n,735,.108,.103,490),Y(n,1320,.055,.038,830);break;case`build`:for(let e=0;e<2;e++){let t=n+e*.095;Y(t,235+65*e,.165,.14,132+32*e,`triangle`),Gp(t,1800,430,.105,.11)}Kp(n+.17,784,.059);break;case`upgrade`:qp(n,[523,659,784,1047],.075,.08);break;case`sell`:Kp(n,1568,.052,.42),Kp(n+.08,1175,.054,.54);break;case`start`:qp(n,[294,392,587],.115,.107),Gp(n,480,130,.46,.18);break;case`archer`:Y(n,Vp(490,550),.14,.046,172,`triangle`),Gp(n,4100,800,.25,.079,.016);break;case`cannon`:Y(n,Vp(135,158),.48,.19,36,`triangle`),Gp(n,1850,172,.29,.2),Gp(n+.018,360,85,.67,.32);break;case`frost`:Kp(n,Hp([784,988,1175]),.036,.59),Gp(n,1350,6200,.45,.071,.05);break;case`storm`:Gp(n,5600,430,.21,.11),Gp(n+.073,2600,640,.25,.105),Y(n,370,.28,.052,68,`triangle`);break;case`venom`:for(let e=0;e<3;e++){let t=Vp(270,470);Y(n+.049*e,t,.108,.047,t*2.1,`sine`,.012)}Gp(n,1200,340,.23,.068);break;case`rune`:Kp(n,659,.028,.45),Kp(n+.066,988,.022,.58),Y(n,330,.34,.039,659,`sine`,.04);break;case`solar`:Y(n,925,.275,.054,214,`triangle`),Y(n,1387,.21,.021,349,`sine`),Gp(n,4300,1200,.28,.06);break;case`quake`:Y(n,146,.52,.145,41,`triangle`),Gp(n,430,72,.61,.24),Gp(n+.083,980,150,.31,.12);break;case`prism`:for(let[e,t]of[784,988,1175].entries())Kp(n+e*.034,t,.027,.39);Gp(n,1980,5300,.12,.058);break;case`chrono`:for(let[e,t]of[880,587,440].entries())Y(n+.081*e,t,.16,.039,t*.985,`triangle`),Gp(n+.081*e,2500,1300,.067,.073);Y(n+.12,181,.35,.053,541,`sine`,.1);break;case`moon`:Y(n,440,.28,.046,985,`sine`,.044),Y(n+.041,660,.28,.024,1477,`sine`,.066),Gp(n,7600,700,.28,.044,.041);break;case`grove`:Gp(n,2500,350,.18,.082),Y(n,317,.13,.071,110,`triangle`);break;case`gale`:Gp(n,640,4900,.24,.118,.04),Y(n,940,.19,.025,1880);break;case`bell`:Kp(n,392,.049,1.1),Kp(n+.045,588,.02,.72);break;case`tide`:Gp(n,4200,190,.38,.104,.064),Y(n,133,.22,.071,319);break;case`wisp`:Y(n,659,.142,.046,1320),Y(n+.104,988,.124,.031,1480);break;case`lotus`:for(let[e,t]of[523,659,784,1046].entries())Kp(n+e*.06,t,.022,.34);break;case`phoenix`:Gp(n,430,3500,.37,.114),Y(n,490,.31,.028,1150,`triangle`,.058);break;case`void`:Y(n,268,.48,.072,58,`triangle`),Y(n,401,.42,.042,81),Gp(n,4500,260,.48,.079);break;case`groveImpact`:case`phoenixImpact`:Gp(n,2600,310,.23,.086),Y(n,173,.17,.06,58);break;case`galeImpact`:case`tideImpact`:Gp(n,900,4500,.19,.091);break;case`bellImpact`:case`lotusImpact`:case`wispImpact`:Kp(n,1047,.022,.28);break;case`voidImpact`:Y(n,115,.27,.086,42);break;case`salute`:Y(n,480,.49,.038,1350,`sine`,.02),Gp(n,700,5100,.435,.077);break;case`saluteImpact`:Gp(n,1200,183,.4,.159),Y(n,155,.39,.12,62,`triangle`);for(let e=0;e<8;e++)Gp(n+Vp(.035,.29),Vp(1300,6800),810,.074,.064);break;case`archerImpact`:Gp(n,1850,420,.092,.053),Y(n,293,.082,.035,190,`triangle`);break;case`frostImpact`:for(let e=0;e<4;e++)Y(n+e*.023,Vp(1150,2300),.14,.017,Vp(860,1540));Gp(n,6530,1800,.157,.042);break;case`cannonImpact`:Gp(n,980,150,.31,.14),Y(n,105,.285,.1,45,`sine`);break;case`boss`:for(let e of[110,164.81])Y(n,e,.89,.094,e*.98,`triangle`,.095),Y(n+.29,e*1.5,1.03,.055,e*1.49,`triangle`,.07);break;case`meteorImpact`:Y(n,163,.85,.29,37,`triangle`),Gp(n,1540,87,.87,.36),Gp(n+.17,472,68,.76,.25);break;case`spell`:Gp(n,330,3850,.78,.19,.18),qp(n,[392,587,784,988,1175,1568],.05,.057);break;case`kill`:Y(n,Vp(250,320),.127,.072,118),Gp(n,920,300,.145,.066);break;case`leak`:Y(n,277,.38,.135,196,`triangle`),Y(n+.13,208,.57,.15,131,`triangle`);break;case`wave`:qp(n,[523,784,988],.097,.077);break;case`win`:qp(n,[392,523,659,784,988,1047],.127,.085),Kp(n+.635,523,.078,2.1),Kp(n+.635,659,.053,1.85);break;case`lose`:qp(n,[392,349,311,196],.24,.08),Y(n+.72,98,1.9,.117,98,`triangle`,.06)}}var Zp={music:55,effects:80};for(let e in Zp)try{let t=localStorage.getItem(`realm-volume-`+e);t!==null&&Number.isFinite(+t)&&(Zp[e]=Math.min(100,Math.max(0,+t)))}catch{}function Qp(e,t){if(Object.hasOwn(Zp,e)&&Number.isFinite(t)){Zp[e]=Math.min(100,Math.max(0,t));try{localStorage.setItem(`realm-volume-`+e,String(Zp[e]))}catch{}Np&&(e===`music`?nm:rm).gain.setTargetAtTime(Zp[e]/100,Np.currentTime,.02)}}var $p=jp(),em;function tm(e,t=!1){let n=$p(e.level?.chapter??0,t);return em!==n&&(em=n,am=0,om=(Np?.currentTime??0)+.035),em.name}var nm,rm,im=!1,am=0,om=0,sm=e=>440*2**((e-69)/12);function cm(e,t){if(!Mp||!Np||Np.state!==`running`||document.hidden)return;tm(e,am>=128);let n=Np.currentTime;om<n-.035&&(om=n+.035);let r=e.phase===`wave`&&!t,i=r&&e.enemies.some(e=>e.type===`boss`),a=30/(em.bpm+(i?14:r?4:-12));im=!0;try{for(;om<n+.19;){let t=Math.max(n+.004,om),o=Math.floor(am/8)%16,s=am%8,{chord:c,melody:l}=em.notesByBar[o],u=sm(c[0]),d=e.sale,f=l[s],p=em.voice;if(Zp.music>0){if(s===0){Y(t,u*.5,a*9,.103,u*.5,`triangle`,.12);for(let e of c.slice(0,3)){let n=sm(e+12);Y(t,n,a*10,.027,n*1.001,`triangle`,.25),Y(t,n*.997,a*9,.013,n*.998,`sine`,.37)}}let e=em.arpeggio;if(r||s%2==0){let n=sm(c[e[s]]+(p===2?0:12));Y(t,n,.72,.044,n,`triangle`,.009),Y(t,n*2,.31,.011,n*2,`sine`,.01)}if(f){let e=sm(f);p===1?Kp(t,e,.05,1.12):Y(t,e,a*[3.1,2,1.7,3.8][p],.061,e*1.002,p===2?`triangle`:`sine`,p===2?.008:.063),p===3&&Y(t,e/2,a*2.5,.032,e*.498,`triangle`,.1),Y(t,e*2,a*2,.009,e*1.998,`sine`,.078),d&&Kp(t+.018,e*2,.017,.98)}r&&(s===0||s===em.accent||i&&(s===3||s===6))&&(Y(t,129,.325,.131,49,`sine`,.008),Gp(t,330,90,.25,.091)),r&&(s===2||s===6)&&(Gp(t,2300,740,.18,.037,.008),Y(t,212,.114,.029,165,`triangle`)),i&&s%2==1&&Y(t,u,a*.79,.068,u*.999,`triangle`,.02),d&&!r&&s===6&&Gp(t,8300,5400,.265,.014,.013)}am++,om+=a}}finally{im=!1}}async function lm(e){let t=null,n=!1,r=!1,i=!1,a=new Set,o=()=>{let e=n&&i&&!a.size;if(r===e)return;r=e;let o=t?.features?.GameplayAPI;e?o?.start():o?.stop()};function s(t,n){let r=a.size>0;n?a.add(t):a.delete(t),document.body.inert=[`ad`,`payment`,`sdk`,`selection`].some(e=>a.has(e)),r!==!!a.size&&(e(!!a.size),o())}let c=()=>s(`hidden`,document.hidden);if(window.addEventListener(`blur`,()=>s(`blur`,!0)),window.addEventListener(`focus`,()=>s(`blur`,!1)),window.addEventListener(`pagehide`,()=>s(`page`,!0)),window.addEventListener(`pageshow`,()=>s(`page`,!1)),document.addEventListener(`visibilitychange`,c),c(),[`yandex`,`yandex-ads`].includes(`production`))try{t=await YaGames.init();let e=t.environment.i18n.lang;document.documentElement.lang=[`ru`].includes(e)?e:`ru`,t.on(`game_api_pause`,()=>s(`sdk`,!0)),t.on(`game_api_resume`,()=>s(`sdk`,!1))}catch(e){console.warn(`Яндекс Игры: SDK недоступен`,e)}return{sdk:t,block:s,ready(){n||(n=!0,t?.features?.LoadingAPI?.ready(),o())},gameplay(e){i=e,o()}}}var um=({type:e,id:t,lvl:n,timer:r,mod:i,discounts:a})=>({type:e,id:t,lvl:n,timer:r,mod:i,discounts:a}),dm=({type:e,d:t,hp:n,slow:r,deep:i,poison:a,venom:o,mark:s,expose:c,rewind:l})=>({type:e,d:t,hp:n,slow:r,deep:i,poison:a,venom:o,mark:s,expose:c,rewind:l});function fm(e){let{phase:t,wave:n,gold:r,lives:i,kills:a,cooldown:o,towers:s,enemies:c}=e;if(t!==`ready`&&t!==`wave`)return null;let l=[...c],u=e.shots.map(({type:e,target:t,tower:n,time:r,damage:i,origin:a,mod:o})=>{if(e===`meteor`)return{type:e,time:r,x:t.x,z:t.z};l.includes(t)||l.push(t);let c=s.indexOf(n),{x:u,z:d,h:f=1.6}=a??n;return{type:e,time:r,damage:i,mod:o,origin:{x:u,z:d,h:f},tower:c<0?um(n):c,target:l.indexOf(t)}});return{version:2,balance:22,sale:e.sale,waveFrames:e.waveFrames,intermission:e.intermission,frames:e.frames,builds:e.builds,casts:e.casts,specialties:e.specialties,reinforcements:e.reinforcements,treasury:e.treasury===!0,bonusWave:e.bonusWave??-1,index:e.level.index,phase:t,wave:n,gold:r,lives:i,kills:a,cooldown:o,timer:e.timer??0,spawned:e.spawned??0,towers:s.map(um),enemies:l.map(dm),shots:u}}function pm(e){if(!e)throw Error(`Invalid game save`)}function mm(e,t,n){return pm(Number.isFinite(e)&&e>=t&&e<=n),e}function hm(e,t,n){return pm(Number.isInteger(e)),mm(e,t,n)}function gm(e,t){return pm(Array.isArray(e)&&e.length<=t),e}function _m({id:e,type:t,lvl:n,timer:r,mod:i,discounts:a},o){pm(su.includes(t)),hm(e,0,o.length-1),hm(n,1,3),mm(r,0,au[t].delay),i=hm(i??0,0,n===3?2:0),a=hm(a??0,0,2**n-1);let s=Wl(au[t].cost,a&1);for(let e=1;e<n;e++)s+=Wl(cu(t,e).upgrade,a&1<<e);let[c,l]=o[e];return{id:e,type:t,lvl:n,timer:r,spent:s,discounts:a,x:c,z:l,...cu(t,n,i)}}function vm(e,t,n){let{type:r,time:i}=t;if(r===`meteor`){pm(e.spell(mm(t.x,-1e3,1e3),mm(t.z,-1e3,1e3)));let n=e.shots.at(-1);n.time=mm(i,Number.MIN_VALUE,n.time);return}let{damage:a}=t,o=typeof t.tower==`number`?e.towers[hm(t.tower,0,e.towers.length-1)]:_m(t.tower,e.level.pads);pm(r===o.type&&(s(r)||[`archer`,`cannon`,`frost`,`salute`].includes(r)));let c=[1,2,3].find(e=>e<=o.lvl&&cu(r,e).damage===a);pm(c!==void 0);let l=n[hm(t.target,0,n.length-1)],{x:u,z:d,h:f}=t.origin;mm(u,-20,20),mm(d,-20,20),mm(f,0,10);let p=uu(r);mm(i,Number.MIN_VALUE,p);let m=hm(t.mod??0,0,2);pm(!m||m===o.mod),e.shots.push({type:r,tower:o,lvl:c,mod:m,target:l,chain:[l],time:i,duration:p,damage:a,origin:{x:u,z:d,h:f}})}function ym(e,t=()=>{}){try{pm([1,2].includes(e.version)&&typeof t==`function`);let n=new hu(hm(e.index,0,iu.length-1));n.sale=e.sale===!0;let{level:r}=n,i=e.phase===`ready`;pm(i||e.phase===`wave`),n.phase=e.phase,n.wave=hm(e.wave,+!i,i?r.waves-1:r.waves);for(let t of[`frames`,`builds`,`casts`,`specialties`,`reinforcements`])n[t]=hm(e[t]??0,0,1e8);n.waveFrames=hm(e.waveFrames??0,0,n.frames),n.event=Pl(r,n.wave),n.intermission=hm(e.intermission??420,1,420),n.treasury=e.treasury===!0,n.bonusWave=hm(e.bonusWave??-1,-1,n.wave),n.gold=hm(e.gold,0,1e8),n.lives=hm(e.lives,1,20),n.kills=hm(e.kills,0,1e3),n.towers=[];let a=new Set;for(let t of gm(e.towers,r.pads.length)){let e=_m(t,r.pads);pm(!a.has(e.id)),a.add(e.id),n.towers.push(e)}let o=n.wave?fu(r,n.wave):[],s=hm(e.spawned,i?o.length:0,o.length),c=o.slice(0,s),l=[];n.spawned=0;for(let{type:t,d:a,hp:o,slow:u,deep:d,poison:f,venom:p,mark:m,expose:h,rewind:g}of gm(e.enemies,i?0:s)){let i=c.indexOf(t);pm(i!==-1),c.splice(i,1),n.spawn(t);let s=n.enemies.at(-1);s.d=mm(a,0,n.road.len),[s.x,s.z]=n.road.at(a);let _=e.balance==null&&Zl[r.index],v=_?pu(t,r.index,n.wave,_):s.max;s.hp=mm(o,-4e3,v),_&&o>0&&(s.hp=o/v*s.max),s.slow=mm(u,-300,2.05),s.deep=mm(d??0,0,2.05),s.poison=mm(f??0,0,3),s.venom=mm(p??0,0,100),s.rewind=mm(g??0,0,3),s.mark=mm(m??0,0,4),s.expose=mm(h??0,0,.85),l.push(s)}n.enemies=l.filter(e=>e.hp>0),n.queue=o.slice(s),pm(i||n.enemies.length+n.queue.length>0),n.wave?(n.spawned=s,n.total=o.length,n.timer=mm(e.timer,-300,2)):(delete n.spawned,pm(e.timer===0));for(let t of gm(e.shots,i?0:64))vm(n,t,l);for(let e of l)pm(e.hp>0||n.shots.some(t=>t.target===e));return n.casts=e.casts??0,n.cooldown=mm(e.cooldown,0,n.spellCooldown),n.emit=t,n}catch{return null}}var bm=`guardiansProgress`,xm=`guardiansWallet`,Sm=6500;async function Cm(e){let t;try{return await Promise.race([e,new Promise((e,n)=>{t=setTimeout(()=>n(Error(`SDK timeout`)),Sm)})])}finally{clearTimeout(t)}}async function wm(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,`0`)).join(``)}function Tm(e){if(e==null)return{gold:0,receipts:[]};if(!Number.isSafeInteger(e.gold)||e.gold<0||!Array.isArray(e.receipts)||!e.receipts.every(e=>typeof e==`string`&&/^[a-f0-9]{64}$/.test(e)))throw Error(`Invalid wallet`);return{gold:e.gold,receipts:[...e.receipts]}}function Em(e,t){let n=(e?.unverified?e.baseTime||0:e?.time)>(t?.time??0)?e:t||e,r=Sf(e?.stars,t?.stars);return{time:n?.time||0,stars:r,records:Tf(e?.records,t?.records),battle:n?.battle??null}}var Dm=class{constructor(e,t){this.sdk=e,this.commerce=t,this.owned=new Set,this.catalog=[],this.reserve=0,this.adSafe=!t||!e,this.sequence=Promise.resolve(),this.nextWrite=0,this.writes=[],this.active=!0,this.storageKey=null,this.available=!1,this.pending=!1,this.withdrawing=!1,this.retryDebit=null}async open(){if(!this.sdk)return null;try{let e=await Cm(this.sdk.getPlayer()),t=e.getUniqueID();if(!t)throw Error(`No player ID`);this.storageKey=`guardians-profile-`+await wm(t);let n=await Cm(e.getData(this.commerce?[bm,xm]:[bm]));this.commerce&&(this.reserve=Tm(n[xm]).gold),this.player=e,this.remote=n[bm]}catch{this.player=null}return this.commerce&&await this.refresh(),this.remote}enqueue(e){let t=this.sequence.then(async()=>{if(!this.active)throw Error(`Player changed`);return e()});return this.sequence=t.catch(()=>{}),t}async write(e){if(!this.active||!this.player)throw Error(`Unavailable`);let t=Date.now();if(this.writes=this.writes.filter(e=>t-e<3e5),this.writes.length>=(e[xm]?95:76))throw Error(`Write limit`);this.writes.push(t),await Cm(this.player.setData(e,!0))}schedule(e,t=!1){if(this.player&&this.active&&!this.withdrawing&&!this.retryDebit){if(this.queued=e,this.priority||=t,t||Date.now()>=this.nextWrite)return this.flush();this.timer??=setTimeout(()=>this.flush(),this.nextWrite-Date.now())}}flush(){if(clearTimeout(this.timer),this.timer=null,!this.queued||this.saving||!this.active)return;let e=this.queued;this.queued=null,this.priority=!1,this.saving=!0,this.nextWrite=Date.now()+6500,this.enqueue(()=>this.write({[bm]:e})).then(()=>{this.syncError=!1,this.syncedAt=Date.now()}).catch(()=>{this.syncError=!0,!this.withdrawing&&!this.retryDebit&&(this.queued??=e)}).finally(()=>{this.saving=!1,this.queued&&this.active&&this.schedule(this.queued,this.priority)})}async refresh(){if(this.commerce&&this.sdk&&this.active&&!this.retryDebit)try{let e=this.payments??await Cm(this.sdk.getPayments?this.sdk.getPayments():this.sdk.payments);this.payments=e;let t=await Cm(e.getPurchases());if(!Array.isArray(t))throw Error(`Unavailable`);this.owned=new Set(t.map(e=>e.productID).filter(e=>zl.includes(e)&&!Rl(e))),this.adSafe=!0,this.pending=!1;for(let e of t)if(Rl(e.productID))try{await this.settle(e)}catch{this.pending=!0}if(!this.player)return;let n=await Cm(e.getCatalog());this.catalog=zl.map(e=>n.find(t=>t.id===e)).filter(e=>e&&String(e.priceValue).match(/\d/)&&e.priceCurrencyCode&&typeof e.getPriceCurrencyImage==`function`),this.available=!0}catch{this.available=!1,this.catalog=[]}}async settle(e){if(!this.player||!Rl(e.productID)||!e.purchaseToken)throw Error(`Unverified purchase`);let t=e.purchaseToken,n=await wm(t);return this.enqueue(async()=>{let r=Tm((await Cm(this.player.getData([xm])))[xm]);if(r.receipts.includes(n)||(r.gold+=Rl(e.productID),r.receipts.push(n)),r.receipts.length>1800)throw Error(`Pending purchase limit`);if(await this.write({[xm]:r}),this.reserve=r.gold,!this.active)throw Error(`Player changed`);if(await Cm(this.payments.consumePurchase(t)),r.receipts.length>256){let e=new Set;for(let t of await Cm(this.payments.getPurchases()))Rl(t.productID)&&e.add(await wm(t.purchaseToken));r.receipts=r.receipts.filter((t,n,r)=>e.has(t)||n>=r.length-128),await this.write({[xm]:r})}})}async buy(e){if(!this.player||!this.active||!this.available||this.busy||this.retryDebit||this.owned.has(e)||!this.catalog.some(t=>t.id===e)||Rl(e)&&this.pending)return`unavailable`;this.busy=!0;try{let t;try{let n=this.catalog.find(t=>t.id===e);if(n.priceCurrencyCode===`YAN`){let t=(await Cm(this.payments.getCatalog())).find(t=>t.id===e);if(!t||t.priceValue!==n.priceValue||t.priceCurrencyCode!==n.priceCurrencyCode)return await this.refresh(),`repriced`}if(!this.active)return`unavailable`;t=await this.payments.purchase({id:e})}catch{return`cancelled`}if(!this.active||t?.productID!==e||!t.purchaseToken)return`unknown`;if(Rl(e))try{await this.settle(t)}catch{return this.pending=!0,`pending`}else this.owned.add(e);return`ok`}finally{this.busy=!1}}async withdraw(e){if(!this.commerce||!this.player||!this.active||this.busy||this.reserve<100||!e.battle)return!1;this.busy=!0,this.withdrawing=!0;try{return clearTimeout(this.timer),this.timer=null,this.queued=null,this.priority=!1,await this.enqueue(async()=>{if(!this.retryDebit){let e=Tm((await Cm(this.player.getData([xm])))[xm]);if(this.reserve=e.gold,e.gold<100)return!1;e.gold-=100,this.retryDebit=e}let t=this.retryDebit,n={...e.battle,gold:e.battle.gold+100,reinforcements:(e.battle.reinforcements??0)+100};return await this.write({[xm]:t,[bm]:{...e,battle:n}}),this.retryDebit=null,this.reserve=t.gold,!0})}finally{this.withdrawing=!1,this.busy=!1}}},Om=9e4,km=12e3;function Am(e,t){let n=!1,r=!1,i=Date.now()+Om,a=!1,o;async function s(t,n=!0){try{let r=t?await e?.showBannerAdv?.():await e?.hideBannerAdv?.();if(t!==o&&r?.stickyAdvIsShowing!==o)return s(o);if(n&&!o&&r?.stickyAdvIsShowing)return s(!1,!1)}catch{if(n&&!o)return s(!1,!1)}}function c(){let t=a&&!r&&!n;t!==o&&typeof e?.hideBannerAdv==`function`&&(o=t,s(t))}function l(e){a=!!e&&!n,c()}function u(e){n=!!e,n&&l(!1)}function d(a,o){return r||n||typeof e?.[a]!=`function`?Promise.resolve(!1):(r=!0,c(),new Promise(n=>{let s=!1,l=!1,u=!1,d=!1,f=setTimeout(()=>p(!1),km);function p(e){if(!s){s=!0,clearTimeout(f),(l||e)&&(i=Date.now()+Om),r=!1;try{t(`ad`,!1)}catch(e){console.warn(`Ошибка при возобновлении игры`,e)}c(),n(d)}}function m(){s||(l=!0,clearTimeout(f))}function h(){l||p(!1)}let g={onOpen:m,onError:()=>p(!1),onClose:(e=!0)=>p(e)};o&&(g.onRewarded=()=>{if(!(s||u)){u=!0,m();try{o(),d=!0}catch(e){console.error(`Не удалось начислить награду`,e)}}});try{t(`ad`,!0),Promise.resolve(e[a]({callbacks:g})).catch(h)}catch{h()}}))}function f(e){return typeof e==`function`?d(`showRewardedVideo`,e):Promise.resolve(!1)}async function p(){l(!1),Date.now()>=i&&await d(`showFullscreenAdv`)}return l(!1),{rewarded:f,interstitial:p,banner:l,setDisabled:u}}var jm={campaign_pass:[`Все главы навсегда`,`Доступ ко всем 100 картам в любом порядке. Звёзды и рейтинг даются за победы.`],tower_pass:[`Все башни навсегда`,`20 башен, все уровни и 40 специализаций. Строительство и улучшения в бою стоят монет. Главы открываются отдельно.`],no_ads:[`Без рекламы в игре`,`Навсегда убирает рекламу внутри игры. Бонус можно брать без ролика. Рекламой до запуска управляет площадка.`],royal_treasury:[`Королевская казна`,`+100 монет сейчас и при каждом старте уровня, в том числе при повторе. Действует всегда.`],reserve_100:[`Горсть монет`,`+100 монет в резерв. Хватит на один перевод в бой. Можно купить ещё.`],reserve_1500:[`Сундук гильдии`,`+1 500 монет в резерв. 15 переводов по 100 монет в любой бой. Можно купить ещё.`],reserve_4000:[`Золотой караван`,`+4 000 монет в резерв. 40 переводов по 100 монет в любой бой. Можно купить ещё.`],reserve_500:[`Мешок золота`,`+500 монет в резерв. Переносите в любой бой по 100 монет за раз. Можно купить ещё.`]};function Mm(e){return e.owned.has(`no_ads`)||e.adSafe&&typeof e.sdk?.adv?.showRewardedVideo==`function`}function Nm(e){return e.web||Mm(e)||e.reserve>0||e.catalog.length>0||e.commerce&&e.sdk&&(!e.available||e.pending)}function Pm(e){return e.web||e.catalog.length||e.reserve||e.pending?`Магазин`:`Бонусы`}function Fm(e,t,n,r,i){if(t.retryDebit){e.innerHTML=`<p>Сервер не подтвердил перевод. Сохранение временно приостановлено. Повторите тот же перевод или перезагрузите игру для проверки баланса.</p>
      <div class="market-actions"><button id="withdraw" class="button primary">Повторить перевод</button>
      <button id="resync" class="button">Перезагрузить игру</button></div>`,e.querySelector(`#withdraw`).onclick=()=>i(`withdraw`),e.querySelector(`#resync`).onclick=()=>i(`resync`);return}let a=t.owned.has(`no_ads`),o=n.phase===`ready`&&n.bonusWave!==n.wave,s=o?a?`Забрать 60 монет`:`Смотреть рекламу · +60 монет`:n.phase===`wave`?`Бонус доступен перед волной`:`Бонус этой волны получен`,c=t.catalog.some(e=>Rl(e.id))||t.reserve>0,l=n.sale&&ql(t.catalog),u=t.catalog.map(e=>{let{id:r}=e,[i,a]=jm[r],o=t.owned.has(r),s=Rl(r)&&t.pending;return`<article class="product ${o?`purchased`:``}">
      ${r===`campaign_pass`||r===`tower_pass`?`<div class="passArt">`+Lf(r===`tower_pass`?`tower`:`map`)+`</div>`:`<img src="./products/`+r+`.png" alt="">`}
      <div><h3>${i}${n.sale&&!o&&Kl(e)?` <span class="discounted">−20%</span>`:``}</h3><small>${a}</small></div>
      ${o?`<span class="owned">✓ Куплено</span>`:s?`<span class="owned">Проверка</span>`:`<button class="button price" data-buy="${r}"><span></span><img alt=""></button>`}
    </article>`}).join(``),d=t.commerce&&(u||!t.available||t.pending||t.reserve),f=r||(t.commerce&&!t.player?`Облако недоступно. Для проверки покупок перезагрузите игру.`:t.pending?`Завершите выдачу кнопкой «Восстановить покупки».`:t.commerce&&!t.available?`Магазин временно недоступен. Можно продолжать игру.`:``);e.innerHTML=`
    ${t.web?t.webOffers(t):``}
    ${l?`<div class="holidayShop">`+Lf(`winter`)+` Новогодний дозор · −20% на весь магазин до 31 декабря включительно (МСК)</div>`:``}
    <div class="balances">
      <span>В бою ${jf}<b>${n.gold}</b></span>
      ${c?`<span>Резерв ${jf}<b id="reserve">${t.reserve}</b></span>`:``}
    </div>
    <div class="market-actions">${Mm(t)?`<button class="button primary" id="reward" ${o?``:`disabled`}>
      ${o&&!a?Lf(`play`):jf}${s}</button>`:``}${c&&t.reserve>=100?`<button id="withdraw" class="button">Взять 100 из резерва</button>`:``}</div>
    ${t.reserve?`<small class="reserve-note">Переведённые монеты действуют до конца боя. Остаток резерва сохраняется.</small>`:``}
    <div class="notice" role="status"></div>
    ${u?`<div class="offers-list">`+u+`</div>`:``}
    ${d?`<button id="restore">${t.player?`Восстановить покупки`:`Перезагрузить игру`}</button>`:``}
  `,e.querySelector(`.notice`).textContent=f;for(let n of t.catalog){let t=e.querySelector(`[data-buy="`+n.id+`"]`);if(t)try{let e=n.priceValue+` `+n.priceCurrencyCode;{let e=n.getPriceCurrencyImage(`small`);if(!e)throw Error(`Missing currency icon`);t.querySelector(`img`).src=e}t.querySelector(`span`).textContent=e,t.setAttribute(`aria-label`,`Купить · `+jm[n.id][0]+` · `+e)}catch{t.disabled=!0,t.textContent=`Недоступно`}}for(let r of e.querySelectorAll(`button`))r.onclick=()=>{if(t.web&&(t.live||t.robo)&&[`webBuy`,`towerBuy`].includes(r.id))return t.showOrder(e,t,r.id,i,()=>Fm(e,t,n,``,i));i(r.dataset.buy||r.id)}}var Im=!1,Lm,X,Rm,zm=!1,Bm=!1,Vm=!1,Hm=()=>!1,Um=!1,Wm=!1,Gm=`realm-battle-v1`;for(let e of[`contextmenu`,`dragstart`,`selectstart`])document.addEventListener(e,e=>e.preventDefault());var Z=e=>document.querySelector(e),Km=Z(`#game`),qm;try{qm=new Sp(Km)}catch(e){throw Z(`#boot span`).textContent=`Для игры нужен WebGL 2. Включите аппаратное ускорение или откройте игру в другом браузере.`,Z(`#boot i`).remove(),e}var Jm=e=>`<span class="cost">${jf}${e}</span>`,Ym=[`#649543`,`#a35035`,`#2385b7`,`#8647b1`,`#3b9168`,`#ca822b`,`#9e3a47`,`#993888`,`#0c9fbb`,`#a35a26`,`#4343af`,`#b42843`,`#408942`,`#247fa9`,`#bf6d29`,`#3069c4`,`#168e83`,`#b83783`,`#cb4824`,`#713ebb`],Xm=`1234567890-=`,Zm=matchMedia(`(max-aspect-ratio: 6/5), (max-width: 700px)`),Qm=`<button aria-label="Закрыть" class="x">`+Lf(`close`)+`</button>`;function $m(e){let t=su.indexOf(e);return`<button aria-label="${au[e].name}, ${au[e].cost} монет" data-type="${e}" class="card${t>=12?` smallArt`:``}" style="--back:${Ym[t]}">
  <img src="${qm.icons[e]}" alt=""><kbd>${Xm[t]||`⇧`+(t-11)}</kbd><span class="label">${au[e].name}</span>${Jm(au[e].cost)}</button>`}document.body.insertAdjacentHTML(`beforeend`,`
<div id="defs">${Af}</div><div id="shade"></div>
<main id="hud">
  <div id="top">
    <button class="panel" id="level" aria-label="Выбор уровня" title="Выбор уровня">${Pf}<div><small></small><span></span></div>${Lf(`down`)}</button>
    <div id="resources" class="panel">
      <div title="Жизни замка">${Mf}<span id="lives"></span></div>
      <div><button id="marketBtn" class="row" disabled title="Монеты">${jf}<span id="gold"></span><b aria-hidden="true">+</b></button></div>
      <div><button id="scout" class="row" aria-label="Состав волны" title="Состав волны">${Nf}<span id="wave">Волна <span></span> / <b></b></span></button></div>
    </div>
    <button id="holiday" hidden aria-label="Новогодняя скидка 20% до 31 декабря включительно">${Lf(`winter`)} −20% <span>до 31.12</span></button>
    <button class="panel" id="playerBtn" aria-label="Профиль игрока">${Lf(`person`)}<span>Профиль<small id="profileName"></small></span></button>
    <button class="panel" id="shopBtn" hidden>${Lf(`bag`)} Магазин</button>
    <div id="controls" class="row">
      <button id="sound" aria-label="Звук" title="Звук (M)" class="panel slot"></button>
      <button id="speed" aria-label="Скорость" title="Скорость игры (F)" class="panel slot">1×</button>
      <button id="pause" aria-label="Пауза" title="Пауза (Esc)" class="panel slot">${Lf(`pause`)}</button>
    </div>
  </div>
  <div id="bottom">
    <button id="spell" aria-label="Метеорит"><span class="panel orb">${Ff}<span id="cool"></span><kbd>Q</kbd></span><span>Метеорит</span></button>
    <section id="shop" data-page="0" class="panel" aria-label="Башни">
      <button id="swapPrev" class="trayArrow" aria-label="Предыдущий набор башен" aria-keyshortcuts="ArrowLeft">${Lf(`down`)}</button>
      ${n.map($m).join(``)}
      <button id="rosterBtn" hidden>${Lf(`tower`)}Справочник башен</button>
      <button id="swap" class="trayArrow" aria-label="Следующий набор башен" aria-keyshortcuts="ArrowRight">${Lf(`down`)}<span></span></button>
    </section>
    <button class="panel" id="launch">${Lf(`play`)}Начать волну</button>
    <div id="progress" title="Время волны и оставшиеся враги" class="panel" hidden><span></span><span class="track"><i></i></span></div>
    <div id="tip" hidden></div><div id="hint" hidden></div>
  </div>
  <div id="alert" role="status" hidden></div><div id="inspect" hidden class="panel"></div><div id="toast" role="status" hidden></div>
</main>
<div id="modal" hidden><div class="dialog panel" role="dialog" aria-modal="true" aria-labelledby="panelTitle"></div></div>
`);var eh=Z(`#modal`),th=Z(`.dialog`),nh=Z(`#inspect`),rh=Z(`#tip`),ih=Z(`#hint`),Q,ah=1,oh=null,sh=-1,ch=-1,lh=null,uh=null,$=``,dh,fh=gh(`realm-muted`)===1,ph=Sf(gh(`realm-stars`)),mh=Tf(gh(`realm-records`)),hh=0;function gh(e){try{return JSON.parse(localStorage.getItem(e))}catch{return null}}function _h(){Yp(!fh&&!Im),Z(`#sound`).innerHTML=Lf(fh?`muted`:`sound`),Z(`#sound`).setAttribute(`aria-pressed`,String(!fh))}_h();function vh(e,t=1850){clearTimeout(dh);let n=Z(`#toast`);n.textContent=e,n.hidden=!1,dh=setTimeout(()=>n.hidden=!0,t)}function yh(){return{time:Date.now(),...X.web?{nickname:X.nickname}:{},stars:[...ph],records:{...mh},battle:fm(Q)}}function bh(e=!1){if(!Q||!X?.active||Wm||X.retryDebit)return;let t=yh();X.storageKey&&!X.player&&(t.unverified=!0,t.baseTime=X.baseTime);try{X.storageKey?localStorage.setItem(X.storageKey,JSON.stringify(t)):(t.battle?localStorage.setItem(Gm,JSON.stringify(t.battle)):localStorage.removeItem(Gm),(e||!t.battle)&&(localStorage.setItem(`realm-records`,JSON.stringify(mh)),localStorage.setItem(`realm-stars`,JSON.stringify(ph)))),X.localAt=t.time,X.localError=!1}catch{X.localError=!0}X.schedule(t,e)}function xh(){X.owned.has(`royal_treasury`)&&!Q.treasury&&(Q.treasury=!0,Q.gold+=100)}function Sh(){Rm.setDisabled(!X.adSafe||X.owned.has(`no_ads`));let e=Z(`#marketBtn`);e.disabled=!Nm(X),Z(`#shopBtn`).hidden=e.disabled,Z(`#shopBtn`).textContent=Pm(X),Z(`#shopBtn`).insertAdjacentHTML(`afterbegin`,Lf(`bag`)),e.title=e.disabled?`Монеты`:Pm(X),e.setAttribute(`aria-label`,e.title)}function Ch(){let e=innerWidth>=850&&matchMedia(`(pointer: fine)`).matches&&!Lm.sdk?.deviceInfo?.isMobile?.()&&!Lm.sdk?.deviceInfo?.isTablet?.();Rm.banner(e&&!Vm&&!Um&&[`campaign`,`won`,`lost`].includes($))}function wh(){Nm(X)&&!zm&&(Bm=$===`pause`||$===`promo`&&zh,zh=!1,ng(`market`,Pm(X),Q.level.name,`<div id="offers"></div>`,[]),Fm(Z(`#offers`),X,Q,``,Th))}async function Th(e,t){if(zm||$!==`market`||!X.active)return;if(e===`maps`)return hg();if(X.web&&e===`webProfile`)return Z(`#playerBtn`).click();if(zm=!0,e===`resync`||e===`restore`&&!X.player)return location.reload();let n=e===`reward`,r=e===`withdraw`,i=``;Wm=r,n||Lm.block(`payment`,!0);try{if(X.web&&(e===`webBuy`||e===`towerBuy`||e===`webRestore`)){if(bh(!0),await X.sequence,X.syncError||X.conflict)throw Error(`Save failed`);i=await X.webOrder(e,t)}else if(n){if(!Mm(X)||Q.phase!==`ready`||Q.bonusWave===Q.wave)return;let e=()=>{X.active&&Q.bonusWave!==Q.wave&&(Q.bonusWave=Q.wave,Q.gold+=60,Mh(),bh(!0),i=`К бою добавлено 60 монет.`)};X.owned.has(`no_ads`)?e():await Rm.rewarded(e)||(i=`Видео не завершено или недоступно. Можно играть без бонуса.`)}else if(r)await X.withdraw(yh())?(Q.gold+=100,Q.reinforcements+=100,i=`Из резерва взято 100 монет.`):i=`Перевод недоступен. Проверьте резерв.`;else if(e===`restore`)await X.refresh(),i=X.available&&!X.pending?`Покупки проверены.`:`Проверка не завершена. Повторите позже.`;else{let t=await X.buy(e);i={ok:Rl(e)?`В резерв добавлено `+Rl(e)+` монет.`:e===`royal_treasury`?`Казна открыта. Добавлено 100 монет.`:e===`campaign_pass`?`Все 100 карт открыты.`:e===`tower_pass`?`Все 20 башен и их улучшения открыты.`:`Реклама в игре отключена.`,pending:`Для завершения нажмите «Восстановить покупки».`,repriced:`Цена изменилась. Проверьте новую стоимость перед покупкой.`,unavailable:`Товар временно недоступен.`,cancelled:`Оплата не подтверждена. Если деньги списались, восстановите покупки.`,unknown:`Проверьте оплату кнопкой «Восстановить покупки».`}[t]}}catch(e){X.web&&e.status===423&&(X.accepting=!1),i=X.web?{400:`Проверьте почту для чека и повторите попытку.`,409:`Проверьте покупки или обновите игру перед новым заказом.`,422:`Заказ уже создан с другой почтой. Для продолжения укажите исходный адрес.`,423:`Магазин временно закрыт. Позже нажмите «Проверить покупки».`}[e.status]||`Проверка не завершена. Проверьте соединение и покупки перед повторной оплатой.`:`Не удалось связаться с Яндексом. Проверьте соединение и повторите позже.`}finally{if(Wm=!1,zm=!1,n||Lm.block(`payment`,!1),X.active&&$===`market`){xh(),Ih(),Sh(),Mh(),!n&&!r&&bh(!0),r&&bh(),th.querySelector(`h2`).textContent=Pm(X),Fm(Z(`#offers`),X,Q,i,Th);let e=th.querySelector(`.sheet`);if(i){let t=e.querySelector(`.notice`);t&&t.scrollIntoView({block:`nearest`})}th.querySelector(`.x`).focus({preventScroll:!0})}}}Z(`#marketBtn`).onclick=Z(`#shopBtn`).onclick=wh;var Eh=()=>Wf({a:X,stars:ph,records:mh,show:ng,save:bh,profile:yh,stats:()=>hg(Q.level.chapter,!0),shop:wh,hasShop:Nm(X)});Z(`#playerBtn`).onclick=Eh;function Dh(e){return wf(ph,e)||X.owned.has(`campaign_pass`)&&Number.isInteger(e)&&!!iu[e]}function Oh(e,t=null){eg(),Z(`#toast`).hidden=!0,hh=0,ch=-1,lh=null;let n=Ul(Lm.sdk);Q=t||new hu(e,Ph,n),Q.sale=n,Ih(),Uh(0),xh(),qm.load(Q);for(let e of Q.enemies)qm.event(`spawn`,e);bh(),Z(`#level small`).textContent=`Уровень `+(e+1),Z(`#level span`).textContent=Q.level.name,Fh(),Mh(),e>=10&&!t&&vh(e>=90?`Вожак уничтожит замок одним прорывом!`:`Испытания · `+Q.level.traits.map(e=>tu[e][0]).join(` · `),3800),wg=performance.now()}var kh=e=>Q.towers.find(t=>t.id===e);function Ah(e,t){e.textContent!==String(t)&&(e.textContent=t)}function jh(e,t){e.hidden!==!t&&(e.hidden=!t)}function Mh(){Ah(Z(`#gold`),Q.gold),Ah(Z(`#lives`),Q.lives),Ah(Z(`#wave span`),Math.min(Q.level.waves,Q.wave+ +(Q.phase===`ready`))),Ah(Z(`#wave b`),Q.level.waves),jh(Z(`#launch`),Q.phase===`ready`),jh(Z(`#progress`),Q.phase===`wave`),document.querySelectorAll(`.card`).forEach(e=>{let t=e.dataset.type;e.classList.toggle(`poor`,Q.rank(t)>0&&Q.gold<Q.price(t)),e.classList.toggle(`on`,t===oh)}),Z(`#spell`).classList.toggle(`on`,oh===`meteor`);let e=``;oh===`meteor`?e=`Укажите место удара`:oh?e=au[oh].name+` · `+au[oh].desc:sh>=0&&(e=`Выберите башню для постройки`),jh(ih,e),e&&ih.dataset.label!==e&&(ih.dataset.label=e,ih.innerHTML=e+Qm,ih.querySelector(`button`).onclick=Fh),uh&&Jh(),Nh()}function Nh(){let e=Q.phase===`ready`,t=Z(`#launch`),n=e&&Q.wave?Math.ceil(Q.intermission/60):0;t.dataset.seconds!==String(n)&&(t.dataset.seconds=String(n),t.lastChild.textContent=n?`Авто · `+n+` с`:`Начать волну`,t.title=n?`Начать следующую волну досрочно`:`Первая волна запускается вручную`);let r=Z(`#alert`),i=Q.event,a=Q.weather,o=Q.phase===`wave`&&i&&Q.waveFrames<i.end&&Q.waveFrames>=i.start-180;if(jh(r,o),o){let e=i.name+(a?` · `+i.description+` · `:` через `)+Math.ceil(((a?i.end:i.start)-Q.waveFrames)/60)+` с`;r.textContent!==e&&(r.textContent=e)}let s=Math.ceil(Q.cooldown);if(Z(`#cool`).textContent!==(s?String(s):``)&&(Z(`#cool`).textContent=s||``,Z(`#spell`).classList.toggle(`cool`,s>0)),Z(`#spell`).classList.toggle(`ready`,Q.phase===`wave`&&!s),Q.phase!==`wave`)return;let c=Q.enemies.length+Q.queue.length,l=Math.floor(Q.waveFrames/60),u=Math.floor(l/60)+`:`+String(l%60).padStart(2,`0`)+`　·　Врагов `+c;Z(`#progress span`).textContent!==u&&(Z(`#progress span`).textContent=u,Z(`.track i`).style.transform=`scaleX(`+Math.max(0,1-c/Q.total)+`)`)}function Ph(e,t){[`build`,`upgrade`,`sell`,`start`,`spell`,`wave`,`win`,`lose`].includes(e)&&queueMicrotask(()=>bh(e===`wave`)),e===`spawn`&&t.type===`boss`?Xp(`boss`):e===`impact`?Xp(t.type+`Impact`):e===`fire`?Xp(t.type):e!==`impact`&&e!==`spawn`&&e!==`hit`&&Xp(e),[`build`,`upgrade`,`sell`].includes(e)&&qm.place(t,e===`sell`),qm.event(e,t),[`start`,`wave`,`leak`,`kill`,`win`,`lose`].includes(e)&&Mh(),e===`leak`&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(Z(`#lives`).parentElement.animate([{transform:`scale(1.25)`,color:`#ff8275`},{}],{duration:410}),Z(`#shade`).animate([{boxShadow:`inset 0 0 7vw #ff2e28a6`},{}],{duration:330})),e===`spawn`&&t.type===`boss`&&vh(`Вожак вышел из портала!`,2e3),e===`wave`&&(oh===`meteor`&&Fh(),vh(`Волна отбита!  +45 монет`,2650)),(e===`win`||e===`lose`)&&Cg(e===`win`)}function Fh(){Km.style.cursor=`default`,uh=null,sh=-1,oh=null,nh.hidden=!0,nh.dataset.key=``,rh.hidden=!0,Q&&Mh()}function Ih(){Q.setAccess(ph.filter(Boolean).length,X.owned.has(`tower_pass`)),Z(`#holiday`).hidden=!Q.sale,Z(`#shop`).classList.toggle(`sale`,Q.sale);for(let t of document.querySelectorAll(`.card`)){let n=t.dataset.type,r=Q.price(n),i=!Q.rank(n);t.classList.toggle(`locked`,i);let a=e[n][0];t.querySelector(`.cost`).innerHTML=i?Lf(`lock`)+a:(Q.sale?`<s>`+au[n].cost+`</s>`:``)+jf+r,t.setAttribute(`aria-label`,au[n].name+(i?`, пройти карт: `+a+`. Предпросмотр`:`, `+r+` монет`))}}for(let e of[`pointerdown`,`click`,`keydown`,`focus`,`pageshow`])window.addEventListener(e,()=>{Q&&Lm&&Rh()},{capture:!0});var Lh=0;function Rh(){if(!Q||zm)return;let e=Ul(Lm.sdk);e!==Q.sale&&(Q.sale=e,Ih(),Fh(),$===`atlas`&&bg(),$===`promo`&&Bh(),$===`market`&&Fm(Z(`#offers`),X,Q,``,Th),bh(),vh(e?`Новогодняя скидка −20%`:`Новогодняя акция завершена`,3400))}var zh=!1;function Bh(){zh?(zh=!1,sg()):eg()}function Vh(){if(!Q.sale)return;let e=ql(X.catalog);ng(`promo`,`Новогодний дозор`,`Стражи рубежа · Событие`,`<div class="snowcase"><b>−20%</b><span>до 31 декабря включительно</span></div><p>Стройте и улучшайте любые башни за 80% обычной цены. Скидка уже учтена на всех 100 картах.</p>`+(e?`<p>На все шесть товаров в магазине тоже действует скидка 20%.</p>`:``)+`<p>Акция закончится 1 января 2027 года в 00:00 по Москве. Башни в текущем бою сохранятся.</p>`,[[`К обороне`,`play`,Bh,!0],...e?[[Pm(X),`bag`,wh]]:[]])}Z(`#holiday`).onclick=Vh;function Hh(){return Zm.matches?4:6}function Uh(e){let t=Hh(),r=Math.ceil(n.length/t),i=(e%r+r)%r;Z(`#rosterBtn`).hidden=t!==6||i!==r-1,Z(`#shop`).dataset.page=String(i),Z(`#swap span`).textContent=i+1+`/`+r;let a=`. Набор `+(i+1)+` из `+r;Z(`#swapPrev`).setAttribute(`aria-label`,`Предыдущий набор башен`+a),Z(`#swap`).setAttribute(`aria-label`,`Следующий набор башен`+a),document.querySelectorAll(`.card`).forEach((e,n)=>e.hidden=Math.floor(n/t)!==i)}function Wh(e){Uh(Math.floor(n.indexOf(e)/Hh()))}Zm.addEventListener(`change`,()=>{Wh(n.includes(oh)?oh:Z(`#shop .card:not([hidden])`).dataset.type)}),Z(`#rosterBtn`).onclick=()=>{Fh(),bg()};function Gh(e){$||Im||!Q||(oh=null,rh.hidden=!0,Uh(Number(Z(`#shop`).dataset.page)+e),Xp(`click`),Mh())}Z(`#swapPrev`).onclick=()=>Gh(-1),Z(`#swap`).onclick=()=>Gh(1);function Kh(e){if(Wh(e),rh.hidden=!0,!Q.rank(e))return Fh(),xg(e,1,!0);if(oh===e)return Fh();Q.gold<Q.price(e)?vh(`Не хватает монет: нужно ещё `+(Q.price(e)-Q.gold)):(Xp(`click`),sh>=0?(Q.build(sh,e),Fh()):(Fh(),oh=e,Mh()))}function qh(e){rh.hidden=!0;let t=kh(e);if(t){if(uh===t)return Fh();Fh(),uh=t,Jh(),Xp(`click`)}else oh?(Q.build(e,oh)||vh(`Не хватает монет`),Fh()):(Xp(`click`),sh=e===sh?-1:e,uh=null,nh.hidden=!0,Mh())}function Jh(t=!1){let n=uh,r=n.type,i=Q.upgradePrice(n);nh.hidden&&=!1;let a=n.lvl>=Q.rank(r),o=[n.id,n.lvl,n.mod,i,Q.gold>=i,a].join(),s=nh.dataset.key!==o||nh.dataset.type!==r;if(!s&&!t)return;if(s){let t=cu(r,Math.min(n.lvl+1,3));nh.dataset.key=o,nh.dataset.type=r;let s=n.mod&&{frost:n.mod===2?`Замедляет врагов на 70%`:n.desc,storm:n.mod===1?`Молния поражает до пяти целей`:n.desc,venom:n.mod===2?`Яд наносит 150% урона в секунду в течение 3 с`:n.desc,rune:n.mod===2?`Метка на 4 с усиливает урон по цели на 85%`:n.desc}[r]||n.desc,c=r===`solar`&&n.mod===1?(n.damage*1.2).toLocaleString(`ru`):n.damage;nh.innerHTML=`${Qm}<h3 style="color:${n.color}">${n.name}</h3><small>УРОВЕНЬ ${n.lvl} / 3</small>
      <p>${s}</p><p>Урон ${c}${i?` → `+t.damage:``} · Радиус ${n.range.toFixed(1)}</p>
      ${i?`<button id="upgrade" class="button primary" ${a||Q.gold<i?`disabled`:``}>${a?Lf(`lock`)+` Карт: `+Q.clears+` / `+e[r][n.lvl]:`Улучшить `+Jm(i)}</button>`:``}
      ${n.mod?`<p class="talent"><b>${ou[r][n.mod-1][0]}</b> · ${ou[r][n.mod-1][1]}</p>`:n.lvl===3?`<small>ВЫБЕРИТЕ ОДИН БОНУС</small>${ou[r].map(([e,t],n)=>`<button class="talent" data-mod="${n+1}"><b>${e}</b>${t}</button>`).join(``)}`:``}
      <button id="sell" class="button">Продать ${Jm(lu(n))}</button>`,nh.querySelector(`.x`).onclick=Fh,i&&(Z(`#upgrade`).onclick=()=>{Q.upgrade(n)&&Mh()}),nh.querySelectorAll(`[data-mod]`).forEach(e=>e.onclick=()=>{Q.specialize(n,+e.dataset.mod)&&Mh()}),Z(`#sell`).onclick=()=>{Q.sell(n),Fh()}}let[c,l]=qm.screen(n.x,n.z,1),u=Z(`#top`).getBoundingClientRect(),d=Math.min(nh.offsetWidth,u.width),f=qm.px*1.18,p=c+d+f<=u.right?c+f:c-f-d,m=Math.max(Z(`#resources`).getBoundingClientRect().bottom,Z(`#playerBtn`).getBoundingClientRect().bottom)+9,h=Math.min(Z(`#shop`).getBoundingClientRect().top,Z(`#spell`).getBoundingClientRect().top,(Z(`#launch`).hidden?Z(`#progress`):Z(`#launch`)).getBoundingClientRect().top)-9;nh.style.maxHeight=Math.max(72,h-m)+`px`;let g=nh.offsetHeight;nh.style.left=Math.round(Math.max(u.left,Math.min(u.right-d,p)))+`px`,nh.style.top=Math.round(Math.max(m,Math.min(h-g,l-g/2)))+`px`}function Yh(e,t){let n=-1,r=1/0;return Q.level.pads.forEach(([i,a],o)=>{let s=kh(o),[c,l]=qm.screen(i,a,s?.94:.29),u=Math.hypot(c-e,Math.max(0,Math.abs(l-t)-(s?.46:0)*qm.px));u<r&&u<Math.max(qm.px*1.04,18)&&(r=u,n=o)}),n}function Xh(e){ch=Yh(e.clientX,e.clientY),lh=qm.ground(e.clientX,e.clientY),Km.style.cursor=oh===`meteor`?`crosshair`:ch>=0?`pointer`:`default`}Km.onpointermove=Xh,Km.onpointerleave=()=>{ch=-1,lh=null},Km.oncontextmenu=e=>{e.preventDefault(),Fh()},Km.onclick=e=>{$||(Xh(e),oh===`meteor`?(Q.spell(lh.x,lh.z),Fh()):ch>=0?qh(ch):Fh(),e.pointerType===`touch`&&(ch=-1))};function Zh(t,n){t.onpointerenter=r=>{if(r.pointerType!==`mouse`||$||oh||sh>=0)return;let i=t.dataset.type;rh.innerHTML=i&&!Q.rank(i)?au[i].name+` · Пройдено карт: `+Q.clears+` / `+e[i][0]+` · Нажмите для просмотра`:n,rh.hidden=!1},t.onpointerleave=()=>rh.hidden=!0}document.querySelectorAll(`.card`).forEach(e=>{let t=e.dataset.type,n=au[t],r=null,i=!1,a=!1;e.onpointerdown=t=>{a=!1,t.button===0&&t.isPrimary&&(r={x:t.clientX,y:t.clientY,top:Z(`#shop`).getBoundingClientRect().top},e.setPointerCapture(t.pointerId))},e.onpointermove=e=>{if(r&&e.isPrimary){if(!i&&e.clientY<r.top&&Math.hypot(e.clientX-r.x,e.clientY-r.y)>9){if(!Q.rank(t)||Q.gold<Q.price(t))return;i=!0,Fh(),oh=t,Mh()}i&&Xh(e)}},e.onpointerup=e=>{if(e.isPrimary){if(r&&!i&&!$){let t=e.clientX-r.x,n=e.clientY-r.y;e.clientY>=r.top&&Math.abs(t)>=Math.max(32,1.4*Math.abs(n))&&(a=!0,Gh(t<0?1:-1))}i&&(Xh(e),!$&&ch>=0&&!kh(ch)&&Q.build(ch,t),ch=-1,a=!0,Fh()),r=null,i=!1}},e.onpointercancel=()=>{i&&Fh(),r=null,i=!1,ch=-1},e.onclick=e=>{a&&e.detail?a=!1:Kh(t)},Zh(e,`<strong>${n.name}</strong> · ${n.desc}<br>Урон ${n.damage} · Радиус ${n.range.toFixed(1)} · Раз в ${n.delay} с`)}),Zh(Z(`#spell`),`<strong>Метеорит</strong> · Удар по области<br>Выберите точку на дороге`),Z(`#spell`).onclick=()=>{if(oh===`meteor`)return Fh();Q.phase===`wave`?Q.cooldown?vh(`Перезарядка: `+Math.ceil(Q.cooldown)+` с`):(Fh(),oh=`meteor`,Xp(`click`),Mh()):vh(`Метеорит доступен во время волны`)},Z(`#launch`).onclick=()=>{Fh(),Z(`#toast`).hidden=!0,Q.start()},Z(`#speed`).onclick=()=>{ah=ah===1?2:ah===2?3:1,Z(`#speed`).textContent=ah+`×`,Z(`#speed`).classList.toggle(`fast`,ah!==1),Xp(`click`)},Z(`#sound`).onclick=()=>{fh=!fh,_h(),Xp(`click`);try{localStorage.setItem(`realm-muted`,fh?`1`:`0`)}catch{}},Z(`#level`).onclick=()=>{Xp(`click`),hg()},Z(`#pause`).onclick=()=>{Xp(`click`),sg()};var Qh={goblin:[`Гоблин`,`Идёт в строю. Пушка накрывает сразу нескольких.`],runner:[`Лис`,`Быстро бежит. Ледяная башня его замедлит.`],guard:[`Латник`,`Медленный и живучий. Нужен долгий обстрел.`],mage:[`Колдун`,`Быстро движется. Перекройте выход ударом по площади.`],boss:[`Вожак`,`Огромный запас здоровья. Замедление действует меньше секунды.`]};function $h(){let e=Q.wave+Number(Q.phase===`ready`),t=Pl(Q.level,e),n=t?`<div><b>`+t.name+` · `+t.start/60+`–`+t.end/60+` с</b> · `+t.description+`</div>`:``;return!Q.level.traits.length&&!t?``:`<div class="conditions">`+n+(Q.level.index>=90?`<b>Любой прорыв вожака уничтожит замок.</b>`:``)+Q.level.traits.map(e=>`<div><b>${tu[e][0]}</b> · ${e===`siege`&&Q.level.index>=90?`Вожак отнимает 20 жизней, остальные враги — на одну больше обычного`:tu[e][1]}</div>`).join(``)+`</div>`}Z(`#scout`).onclick=function(){Xp(`click`);let e=Q.wave+ +(Q.phase===`ready`),t=fu(Q.level,e),n=Object.keys(Qh).map(e=>[e,t.filter(t=>e===t).length]).filter(([,e])=>e).map(([t,n])=>{let[r,i]=Qh[t];return`<div class="unit"><img alt="" src="${qm.portraitOf(t)}"><div><span>${r} × ${n}</span> · ${pu(t,Q.level.index,e)} ОЗ<small>${i}</small></div><div class="row">${Mf}−${t===`boss`&&Q.level.index>=90?20:Q.traits.has(`siege`)?t===`boss`?10:du[t][3]+1:du[t][3]}</div></div>`}).join(``),r=Q.phase===`ready`;ng(`scout`,`Волна `+e+` из `+Q.level.waves,Q.level.name,`<p>Врагов в волне · `+t.length+`. Справа указаны потери жизней при прорыве.</p>`+n+$h(),[[r?`Начать волну`:`Продолжить`,`play`,()=>{eg(),r&&Z(`#launch`).click()},!0]])},Zh(Z(`#launch`),`Нажмите на счётчик волны, чтобы изучить врагов`);function eg(){vf(),Vm=!1,eh.classList.remove(`atHome`),$=``,Rm.banner(!1),eh.hidden=!0,Z(`#hud`).inert=!1,Km.focus({preventScroll:!0})}function tg(){if(!(zm||Um)&&$!==`home`){if($===`preview`)return vg?eg():bg(!0);if($===`promo`)return Bh();if($===`market`&&X.retryDebit&&vh(`Сохранение приостановлено. Проверьте перевод в магазине.`,5500),$===`confirm`)return ig();if(Vm)return og();$===`campaign`&&mg===`pause`||$===`mixer`||$===`atlas`||$===`help`||$===`market`&&Bm?sg():$===`campaign`&&[`won`,`lost`].includes(Q.phase)?Cg(Q.phase===`won`):[`won`,`lost`].includes($)||eg()}}function ng(e,t,n,r,i,a=!0){vf(),Lm?.gameplay(!1),Vm||bh(e===`won`||e===`lost`),$=e,eh.classList.toggle(`atHome`,e===`home`),Ch(),eh.hidden=!1,Z(`#hud`).inert=!0,th.className=`panel dialog `+e,th.innerHTML=(a?Qm:``)+`<span class="kicker">${n}</span><h2 id="panelTitle">${t}</h2><div class="sheet">`+r+i.map(([e,t,,n],r)=>`<button data-action="${r}" class="button ${n?`primary`:``}">${Lf(t)}${e}</button>`).join(``)+`</div>`,a&&(th.querySelector(`.x`).onclick=tg),th.querySelectorAll(`[data-action]`).forEach(e=>e.onclick=()=>{Xp(`click`),i[e.dataset.action][2]()}),th.querySelector(`button`)?.focus({preventScroll:!0})}eh.onclick=e=>{e.target===eh&&tg()};var rg=[`Выбрать уровень`,`map`,hg],ig;function ag(e){if(Dh(e)){if([`won`,`lost`].includes(Q.phase)||!Q.wave&&Q.towers.length===Q.level.built.length&&Q.gold===Q.level.startGold+(Q.treasury?100:0))return Oh(e);ig=$===`campaign`?()=>hg(fg):sg,ng(`confirm`,`Начать заново?`,iu[e].name,`<p>Текущий бой и его монеты будут потеряны. Звёзды за пройденные уровни сохранятся.</p>`,[[`Начать`,`play`,()=>Oh(e),!0],[`Отмена`,`close`,ig]])}}function og(){Vm=!0;let{level:e,wave:t}=Q,n=t>0||Q.towers.length!==e.built.length||Q.bonusWave===0,{completed:r,total:i}=Df(mh,ph),a=t?`Волна `+Math.min(t+Number(Q.phase===`ready`),e.waves)+` из `+e.waves:`Карта `+(e.index+1),o=n?`Продолжить бой`:r?`Продолжить`:`Играть`;ng(`home`,`Стражи <em>рубежа</em>`,`${Pf} <span>Карты ${r} / 100</span> ${If} <span>${i} / 300</span>`,`<div class="homeSave" id="homeSave"></div>`,[[`<span>${o}<small>${a} · ${e.name}</small></span>`,`play`,eg,!0],[`Кампания`,`map`,hg],[`Башни`,`tower`,bg],[`Профиль`,`person`,Eh],Nm(X)?[Pm(X),`bag`,wh]:[`Статистика`,`chart`,()=>hg(Q.level.chapter,!0)],[`Звук`,`sound`,cg],[`Как играть`,`help`,lg]],!1),Uf(X)}function sg(){if(Vm)return og();ng(`pause`,`Пауза`,Q.level.name,``,[[`Продолжить`,`play`,eg,!0],...Hm()?[[`Главное меню`,`home`,og]]:[],[`Заново`,`restart`,()=>ag(Q.level.index)],rg,...Nm(X)?[[Pm(X),`bag`,wh]]:[],[`Статистика`,`chart`,()=>hg(Q.level.chapter,!0)],[`Башни`,`tower`,bg],[`Звук и музыка`,`sound`,cg],[`Как играть`,`help`,lg]])}function cg(){let e=[[`music`,`Музыка`],[`effects`,`Звуки боя и меню`]];ng(`mixer`,`Звук и музыка`,`Настройки`,e.map(([e,t])=>`<label class="mix">`+t+`<output id="`+e+`Val">`+Zp[e]+`%</output><input id="`+e+`" type="range" min="0" max="100" value="`+Zp[e]+`"></label>`).join(``)+`<button class="button" id="skipTrack" title="Следующая мелодия">`+Lf(`music`)+`<span></span></button><p>Клавиша M включает и выключает звук.</p>`,[[fh?`Включить звук`:`Выключить звук`,fh?`muted`:`sound`,()=>{Z(`#sound`).click(),cg()}],[`Готово`,`play`,sg,!0]]),Z(`#skipTrack span`).textContent=tm(Q)+` · Следующая`,Z(`#skipTrack`).onclick=()=>{Z(`#skipTrack span`).textContent=tm(Q,!0)+` · Следующая`};for(let[t]of e){let e=Z(`#`+t);e.oninput=()=>{Qp(t,+e.value),Z(`#`+t+`Val`).textContent=e.value+`%`},e.onchange=()=>Xp(t===`effects`?`build`:`click`)}}function lg(){ng(`help`,`Как играть`,`Стражи рубежа`,`
    <p><b>Защитите замок.</b> Враги идут из фиолетового портала. Каждый прорыв отнимает жизни. На картах 91–100 вожак разрушит замок с первой попытки.</p>
    <p><b>Поставьте башню.</b> Нажмите на + и выберите башню. Она стреляет сама. Нажмите на неё ещё раз, чтобы улучшить или продать за 70% цены.</p>
    <p><b>Запустите первую волну.</b> Следующие начнутся сами через 7 секунд. «Авто» пропускает ожидание. Меню останавливает таймер.</p>
    <p><b>Разведка.</b> Нажмите на счётчик волн, чтобы узнать о врагах и событиях. Отключённые башни восстановятся сами.</p>
    <p><b>Метеорит</b> падает с задержкой. Цельтесь на шаг вперёд. Перезарядка занимает 24 секунды боя, при затмении — 32.</p>
    <p><b>Победа</b> открывает следующую карту. Сохраните 20 жизней для трёх звёзд или хотя бы 10 для двух.</p>
    <p><b>Новые башни и улучшения.</b> Открытые башни стоят первыми. Листайте наборы стрелками или проведите по ним вбок. Число у замка показывает, сколько карт нужно пройти. Нажмите на закрытую башню для просмотра. На третьем уровне выберите одну из двух специализаций.</p>
    <p>1–9, 0, −, =, Shift + 1–8 · Башни &nbsp; Q · Метеорит<br>Пробел · Начать волну / Пауза<br>F · Скорость &nbsp; M · Звук</p>
    ${Hm()?`<p id="gameSupport">Вернуться в главное меню можно через паузу.</p>`:``}`,[[`Назад`,`play`,sg,!0]]),Hm()&&X.contact&&Z(`#gameSupport`).append(` Поддержка игры · `+X.contact)}function ug(e){return`<div class="stars">`+[1,2,3].map(t=>t<=e?If:If.replace(`<svg`,`<svg class="dim"`)).join(``)+`</div>`}function dg(e){let[t,n,r]=[[`#9dcf4d`,`#35965a`,`#18663e`],[`#e7b852`,`#b16d32`,`#7c4729`],[`#d9ecf8`,`#70a3c5`,`#427696`],[`#eeb2ba`,`#bd627f`,`#993764`],[`#67adb0`,`#4e5b93`,`#303566`],[`#ffe6ac`,`#db8053`,`#218586`],[`#6dddb7`,`#296679`,`#21794b`],[`#ed905a`,`#93412e`,`#651f2c`],[`#b39de5`,`#694c8d`,`#422c77`],[`#c15f6c`,`#561832`,`#301441`]][e.theme],i=e.index+382,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296,o=e.path.map(t=>t.map(t=>t/e.scale)),s=Yl(o),c=[];for(let e=0;e<=s.len;e+=.26){let[t,n]=s.at(e);c.push(Math.round((t+13)*6)+`,`+Math.round((n+7)*6))}let l=``;for(let e=0;e<91;e++){let t=a()*26-13,i=a()*14-7;if(s.distance(t,i)<1.65||Math.abs(i)<5&&Math.abs(t)<10&&a()<.63)continue;let o=(.4+a()*.68).toFixed(1);l+=`<path transform="translate(${Math.round((t+13)*6)} ${Math.round((i+7)*6)})scale(${o})" fill="${e%2?n:r}" d="M-5 3l3-5h-2l4-7 4 7H2l3 5z"/>`}let[[u,d]]=o,[f,p]=o.at(-1),m=e.index===8?28:124;return`<svg class="mini" viewBox="0 0 156 84" preserveAspectRatio="none">
    <defs><radialGradient id="meadow${e.index}" r=".72"><stop stop-color="${t}"/><stop offset="1" stop-color="${n}"/></radialGradient></defs>
    <rect width="156" height="84" fill="url(#meadow${e.index})"/>
    <path d="M${m} -5c-18 36 16 50 0 95" stroke="#36bee2" stroke-width="8" fill="none"/>
    ${l}
    <polyline points="${c.join(` `)}" stroke="#ab713c" stroke-linecap="round" stroke-linejoin="round" stroke-width="12" fill="none"/>
    <polyline points="${c.join(` `)}" stroke="#ffda90" stroke-linecap="round" stroke-linejoin="round" stroke-width="9" fill="none"/>
    <g transform="translate(${(u+13)*6} ${(d+7)*6})"><circle r="7" fill="#8635c9" stroke="#4a235b" stroke-width="3"/><circle r="4" fill="#451065" stroke="#ec98ff" stroke-width="2"/></g>
    <g transform="translate(${(f+13)*6} ${(p+7)*6})"><path fill="#ffe8b7" stroke="#623f42" stroke-width="1.5" d="M-9 5V-6h4v3h2v-6h6v6h2v-3h4v11Z"/>
    <path fill="#1958bf" d="M-5-8l5-8 5 8ZM-11-5l4-7 4 7ZM3-5l4-7 4 7Z"/><path fill="#654552" d="M-2 5V2a2 2 0 0 1 4 0v3Z"/></g>
  </svg>`}var fg=0,pg=!1,mg=``;function hg(e=Q.level.chapter,t=!1){$!==`campaign`&&$!==`confirm`&&(mg=$),fg=Math.max(0,Math.min(9,e)),pg=t;let n=Df(mh,ph),r=iu.slice(fg*10,fg*10+10),i=Cf(ph),a=`<div class="booknav">
   <button data-turn="-1" aria-label="Предыдущая глава" ${fg?``:`disabled`}>${Lf(`down`)}</button>
   <button id="chapter" aria-expanded="false">Глава ${fg+1} · ${$l[fg]} ${Lf(`down`)}</button>
   <button data-turn="1" aria-label="Следующая глава" ${fg<9?``:`disabled`}>${Lf(`down`)}</button></div>
   <div id="chapters" hidden>${$l.map((e,t)=>`<button data-chapter="${t}" class="${t===fg?`active`:``}">${t+1}. ${e}</button>`).join(``)}</div>`,o=`<div class="booktabs"><button id="mapTab" class="${t?``:`active`}">${Lf(`map`)} Карты</button><button id="statsTab" class="${t?`active`:``}">${Lf(`chart`)} Статистика</button></div>`,s=t?``:r.map(e=>{let t=e.index,n=Dh(t);return`<button data-lvl="${t}" ${n?``:`disabled`} aria-label="${t+1}. ${e.name}${n?``:`, закрыто`}" class="${t===Q.level.index?`current`:``} ${i===t&&!ph[t]?`next`:``}">
    ${dg(e)}<small>${t+1}</small>${n?``:Lf(`lock`)}<span>${e.name}</span>${ug(ph[t]||0)}</button>`}).join(``),c=t?r.map(e=>{let t=mh[e.index]||{};return`<tr><td>${e.index+1}. ${e.name}</td><td>${ph[e.index]||`–`}</td><td>${t.wins||0}/${t.defeats||0}</td><td>${t.wave||`–`}</td><td>${t.kills||0}</td><td>${t.lives||`–`}</td><td>${Of(t.best)}</td></tr>`}).join(``):``,l=`<div class="metrics">${[[`Победы`,n.wins],[`Поражения`,n.defeats],[`Без бонусов`,n.clean],[`Враги`,n.kills],[`Постройки`,n.builds],[`Метеориты`,n.casts]].map(([e,t])=>`<div><strong>${t}</strong>${e}</div>`).join(``)}</div>
     <div class="ledgertable"><table><thead><tr><th>Карта</th><th>${If}</th><th>В/П</th><th>Волна</th><th>Враги</th><th>${Mf}</th><th>Время</th></tr></thead><tbody>${c}</tbody></table></div>
     <p>В/П — победы и поражения. Для каждой карты показаны лучшая волна, максимум жизней при победе и лучшее время.</p>`,u=`<div class="bookfoot">${n.completed===100?`Все карты пройдены!`:`<button id="frontier">К уровню ${i+1} · ${iu[i].name}</button>`}</div>`;ng(`campaign`,`Кампания`,`Карты ${n.completed}/100 · Звёзды ${n.total}/300`,o+a+(t?l:`<div class="levels">`+s+`</div>`)+u,[]),Z(`#chapter`).onclick=()=>{Z(`#chapters`).hidden=!Z(`#chapters`).hidden,Z(`#chapter`).setAttribute(`aria-expanded`,String(!Z(`#chapters`).hidden))},Z(`#mapTab`).onclick=()=>hg(fg,!1),Z(`#statsTab`).onclick=()=>hg(fg,!0),Z(`#frontier`)&&(Z(`#frontier`).onclick=()=>{i===Q.level.index&&![`won`,`lost`].includes(Q.phase)?eg():ag(i)}),th.querySelectorAll(`[data-turn]`).forEach(e=>e.onclick=()=>hg(fg+Number(e.dataset.turn),pg)),th.querySelectorAll(`[data-chapter]`).forEach(e=>e.onclick=()=>hg(+e.dataset.chapter,pg)),th.querySelectorAll(`[data-lvl]`).forEach(e=>e.onclick=()=>{Xp(`click`);let t=+e.dataset.lvl;t===Q.level.index&&![`won`,`lost`].includes(Q.phase)?eg():ag(t)})}function gg(e){let t=e%100>=11&&e%100<=14?`карт`:e%10==1?`карту`:e%10>=2&&e%10<=4?`карты`:`карт`;return e+` `+t}var _g=0,vg=!1,yg=[`I`,`II`,`III`];function bg(t=!1){let r=su.filter(e=>Q.rank(e)>0).length;t!==!0&&(_g=0);let i=n.map(t=>{let n=au[t],r=Q.rank(t);return`<article>
      <div class="miniature" aria-hidden="true"><img alt="" src="${qm.icons[t]}"><span>${Lf(`play`)} 3D</span></div>
      <div><h3>${n.name} ${Jm(Q.price(t))}</h3><p>${n.desc}</p>
      <small class="access">${r===0?Lf(`lock`)+` Пройдите `+gg(e[t][0]):r===3?`Все уровни доступны`:`Уровень `+yg[r-1]+` · `+yg[r]+` за `+gg(e[t][r])}</small>
      <small>${ou[t].map(([e])=>e).join(` / `)}</small></div>
      <button data-preview="${t}" aria-label="Смотреть в бою · ${n.name}"></button></article>`}).join(``);ng(`atlas`,`Башни`,`Открыто `+r+` из `+su.length,`<p>Пройдено карт · ${Q.clears} из 100. Выберите башню, чтобы увидеть её в бою.</p><section>${i}</section>`,[[`Назад`,`play`,sg,!0]]);let a=th.querySelector(`.sheet`);a.scrollTop=_g;for(let e of a.querySelectorAll(`[data-preview]`))e.onclick=()=>{_g=a.scrollTop,xg(e.dataset.preview)}}function xg(t,r=1,i=!1){vg=i;let a=Q.rank(t),o=au[t],s=[...yg,...ou[t].map(([e])=>e)];ng(`preview`,o.name,`Башни · `+(n.indexOf(t)+1)+` / `+n.length,`<div class="theatre" style="--glow:${o.color}"></div>
    <div class="ranks">${s.map((e,t)=>`<button data-stage="${t+1}">${e}</button>`).join(``)}</div>
    <div class="stageInfo"></div>
    <div class="browse"><button aria-label="Предыдущая башня">‹</button>
    <button class="button" id="allTowers">${Lf(`tower`)}Все башни</button>
    <button aria-label="Следующая башня">›</button></div>`,[]);let c=th.querySelectorAll(`[data-stage]`),l=n=>{let i=Math.min(n,3),s=n-i,l=ou[t][s-1],u=cu(t,i,s),d=a>=i?`Доступно`:Lf(`lock`)+` `+Q.clears+` из `+e[t][i-1]+` карт`;th.querySelector(`.stageInfo`).innerHTML=`<div class="stageStats"><span>${d}</span><span>Урон <b>${u.damage}</b></span><span>Радиус <b>${u.range.toFixed(1).replace(`.`,`,`)}</b></span></div>
      <p>${l?`<b>`+l[0]+`</b> · `+l[1]:o.desc}</p>`;for(let e of c)e.setAttribute(`aria-pressed`,String(+e.dataset.stage===n));yf(th.querySelector(`.theatre`),t,i,s),r=n};for(let e of c)e.onclick=()=>l(+e.dataset.stage);let u=e=>xg(n[(n.indexOf(t)+e+n.length)%n.length],r,i);th.querySelector(`.browse button:first-child`).onclick=()=>u(-1),th.querySelector(`.browse button:last-child`).onclick=()=>u(1),Z(`#allTowers`).onclick=()=>bg(!i),l(r)}async function Sg(e){if(!Um){Um=!0;try{await Rm.interstitial()}finally{Um=!1,X.active&&e()}}}function Cg(e){Fh();let t=Q.level.index,n=bf(Q.lives);if(!Q.recorded){let e=Q.clears;Q.newBest=Ef(mh,ph,Q),Ih(),Q.clears>e&&!Q.allTowers&&(Q.unlockMessage=r(Q.clears).map(({type:e,rank:t})=>au[e].name+` `+[``,`I`,`II`,`III`][t]).join(` · `))}let i=[[`Повторить`,`restart`,()=>Oh(t),!e],rg];Hm()&&i.push([`Главное меню`,`home`,()=>{Oh(e?Cf(ph):t),og()}]),e&&t<iu.length-1&&i.unshift([`Следующий уровень`,`play`,()=>Oh(t+1),!0]),ng(e?`won`:`lost`,e?`Победа!`:`Замок пал`,Q.level.name,(e?ug(n):``)+(Q.unlockMessage?`<p class="reward">Открыто · `+Q.unlockMessage+`</p>`:``)+`<p>Волна ${Q.wave} из ${Q.level.waves} · Врагов побеждено: ${Q.kills}<br>Жизни замка: ${Q.lives} / 20 · ${Of(Q.frames)}</p>`+(Q.newBest?`<p><b>Лучшее время на карте!</b></p>`:``)+(e&&t<99?`<p>Дальше · ${t+2}. ${iu[t+1].name}</p>`:``)+(e&&iu.every((e,t)=>ph[t])?`<p><b>Вся кампания пройдена!</b></p>`:``),i.map(([e,t,n,r])=>[e,t,()=>Sg(n),r]),!1)}window.addEventListener(`keydown`,e=>{if(!Q||Im||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target instanceof HTMLInputElement&&e.code!==`Escape`||e.code===`Space`&&e.target instanceof HTMLButtonElement&&$&&!e.target.classList.contains(`x`))return;if(e.code===`Space`&&e.preventDefault(),$){(e.code===`Escape`||e.code===`Space`&&$===`pause`)&&tg();return}if(e.code===`Escape`)return oh||sh>=0||uh?Fh():sg();if(e.code===`ArrowLeft`||e.code===`ArrowRight`)return e.preventDefault(),Gh(e.code===`ArrowLeft`?-1:1);if(e.code===`Space`)return Q.phase===`ready`?Z(`#launch`).click():sg();let t=/^Digit[0-9]$/.test(e.code)?e.code.slice(-1):e.code===`Minus`?`-`:e.code===`Equal`?`=`:null;t&&Kh(su[e.shiftKey&&/^[1-8]$/.test(t)?11+Number(t):Xm.indexOf(t)]);let n={KeyQ:`#spell`,KeyM:`#sound`,KeyF:`#speed`,KeyP:`#pause`}[e.code];n&&Z(n).click()});var wg=performance.now(),Tg=wg;async function Eg(){Lm=await lm(e=>{Im=e,Yp(!fh&&!Im),e&&bh(!0),wg=performance.now()});let e=Lm.sdk;Rm=Am(e?.adv,Lm.block),X=new Dm(e,!1),e?.EVENTS?.ACCOUNT_SELECTION_DIALOG_OPENED&&e.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED&&(e.on(e.EVENTS.ACCOUNT_SELECTION_DIALOG_OPENED,()=>{X.active=!1,Rm.setDisabled(!0),Lm.block(`selection`,!0)}),e.on(e.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED,()=>location.reload()));let t=await X.open();if(Vf(X,gh,t),!X.active)return;let n=null;if(X.storageKey){let e;try{e=JSON.parse(localStorage.getItem(X.storageKey)),e||t||localStorage.getItem(`guardians-imported`)||(e={stars:ph,records:mh,battle:gh(Gm)}),localStorage.setItem(`guardians-imported`,`1`)}catch{}X.baseTime=e?.unverified?e.baseTime:e?.time||0;let r=Em(e,t);ph=r.stars,mh=r.records,n=ym(r.battle,Ph)}else n=ym(gh(Gm),Ph);Sh(),n&&!Dh(n.level.index)&&(n=null),Oh(n?.level.index??Cf(ph),n),Uf(X),setInterval(()=>Uf(X),1e3),window.onresize=()=>{Dg=!0},await document.fonts.ready,qm.input={chosen:oh,pad:sh,focus:uh,hover:ch,aim:lh},qm.draw(0),Hm()?og():n?.wave&&sg();let r=Lm.sdk?.environment?.referrer;if(Q.sale&&r?.type===`promo`&&r.intent===`new_year_2026`&&($===`pause`&&(zh=!0),Vh()),Z(`#boot`).remove(),Lm.ready(),X.web&&location.hash===`#towers`&&bg(),X.web&&location.hash===`#shop`&&wh(),X.web&&location.hash.startsWith(`#tower-`)){let e=location.hash.slice(7);su.includes(e)&&xg(e,4,!1)}X.web&&X.result&&Z(`#playerBtn`).click(),X.web&&X.returning&&X.checkout&&(wh(),Th(`webRestore`)),Lm.gameplay(!$),wg=performance.now(),requestAnimationFrame(Og)}var Dg=!1;function Og(e){requestAnimationFrame(Og),Dg&&(Dg=!1,Ch(),qm.resize(),uh&&Jh(!0),Im&&qm.dirty&&qm.input&&qm.draw(0));let t=Math.max(0,Math.min((e-wg)/1e3,.25));if(wg=e,Im)return;if(e>=Lh&&(Lh=e+500,Rh()),cm(Q,$),$===`mixer`){let e=tm(Q)+` · Следующая`;Z(`#skipTrack span`).textContent!==e&&(Z(`#skipTrack span`).textContent=e)}if(Lm.gameplay(!$),$){qm.dirty&&qm.input&&qm.draw(0);return}let n=t*(Q.phase===`wave`?ah:1);for(hh+=n;hh>=1/60&&!$;)Q.phase===`ready`?Q.countdown():Q.update(1/60),hh-=1/60;Nh(),qm.input={chosen:oh,pad:sh,focus:uh,hover:ch,aim:lh},qm.draw(n),Q.wave&&e-Tg>=2e3&&(bh(),Tg=e)}Eg();