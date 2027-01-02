(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t)=>e,t=e(`Стражи рубежа`,`Wardens of the Frontier`),n={archer:[0,0,0],cannon:[0,0,0],frost:[0,1,2],storm:[0,3,4],venom:[1,4,8],solar:[3,6,10],quake:[5,7,10],rune:[6,8,10],prism:[9,12,15],chrono:[14,17,20],moon:[18,21,24],salute:[22,26,29],grove:[2,5,9],gale:[11,15,19],bell:[25,28,32],tide:[33,37,41],wisp:[42,46,50],lotus:[51,56,61],phoenix:[62,68,74],void:[75,83,90]},r=(e,t,r=!1)=>r?3:n[e].filter(e=>e<=t).length,i=Object.keys(n).sort((e,t)=>n[e][0]-n[t][0]);function a(e){return Object.entries(n).flatMap(([t,n])=>{let r=n.indexOf(e);return r<0?[]:[{type:t,rank:r+1}]})}var o={grove:{name:e(`Терн`,`Thorn`),cost:100,range:3.25,damage:21,delay:1.08,color:`#87ed67`,desc:e(`Семя опутывает цель корнями и замедляет её на 70% на 1 с`,`Roots slow the target by 70% for 1s`)},gale:{name:e(`Вихрь`,`Gale`),cost:125,range:3.78,damage:33,delay:1.28,color:`#76faff`,desc:e(`Серпы ветра задевают врагов на 3 единицы пути позади цели с силой 65%`,`Wind blades hit enemies up to 3 units behind the target for 65% damage`)},bell:{name:e(`Звон`,`Bell`),cost:130,range:3.66,damage:41,delay:1.42,color:`#ffd05c`,desc:e(`Звуковая волна бьёт цель и врагов в кольце на расстоянии от 0,8 до 2,3 от неё`,`Hits the target and enemies in a ring 0.8 to 2.3 units away`)},tide:{name:e(`Прилив`,`Tide`),cost:145,range:4.1,damage:38,delay:1.2,color:`#62bbff`,desc:e(`Волна наносит двойной урон на последней трети пути к замку`,`Deals double damage on the final third of the road`)},wisp:{name:e(`Огонёк`,`Wisp`),cost:140,range:3.8,damage:26,delay:.88,color:`#83ffce`,desc:e(`Дух летит к самому быстрому врагу. Попадание ускоряет возврат метеорита на 0,35 с`,`Targets the fastest enemy. Each hit cuts Meteor’s cooldown by 0.35s`)},lotus:{name:e(`Лотос`,`Lotus`),cost:160,range:3.6,damage:36,delay:1.02,color:`#ff8ad4`,desc:e(`Лепестки наносят ещё 40% урона за каждый эффект на цели — яд, холод или метку`,`Deals 40% more damage for each effect on the target — poison, frost or a mark`)},phoenix:{name:e(`Феникс`,`Phoenix`),cost:185,range:4.22,damage:66,delay:1.57,color:`#ff8250`,desc:e(`Ищет раненых. Если цель погибла, вспышка наносит 120% урона в радиусе 1,9`,`Hunts wounded enemies. A killing blow deals 120% damage within 1.9 units`)},void:{name:e(`Бездна`,`Void`),cost:205,range:4.45,damage:65,delay:1.84,color:`#cf91ff`,desc:e(`Ищет самого живучего. Сфера отнимает дополнительно 5% текущего здоровья, не больше базового урона`,`Targets the healthiest enemy. Adds 5% of its current health as damage, capped at base damage`)}},s={grove:[[e(`Чаща`,`Thicket`),e(`Корни замедляют и соседей в радиусе 1,65`,`Roots also slow enemies within 1.65 units`)],[e(`Колючки`,`Briars`),e(`Тройной урон уже замедленной цели`,`Triple damage to targets already slowed`)]],gale:[[e(`Шквал`,`Squall`),e(`След ветра тянется на 5,5 вдоль дороги`,`Wind blades travel 5.5 units along the road`)],[e(`Смерч`,`Twister`),e(`Отбрасывает главную цель на 1,2. Для вожака — 0,3. Откат раз в 3 с`,`Pushes the target back 1.2 units, or 0.3 for bosses. Cooldown is 3s`)]],bell:[[e(`Хор`,`Choir`),e(`Волна заполняет всё кольцо, включая центр`,`Hits the entire area inside the ring as well`)],[e(`Набат`,`Alarm`),e(`За каждого врага в кольце цель получает ещё 35% урона, до +140%`,`The target takes 35% extra damage per enemy in the ring, up to 140% extra`)]],tide:[[e(`Пена`,`Foam`),e(`Прилив начинается уже на середине пути`,`Double damage starts halfway down the road`)],[e(`Цунами`,`Tsunami`),e(`В конце пути бьёт и соседей в радиусе 1,65`,`Near the end of the road, also hits enemies within 1.65 units`)]],wisp:[[e(`Комета`,`Comet`),e(`Попадание возвращает 0,8 с перезарядки`,`Each hit cuts Meteor’s cooldown by 0.8s`)],[e(`Погоня`,`Pursuit`),e(`Двойной урон лисам и колдунам`,`Double damage to foxes and mages`)]],lotus:[[e(`Цветение`,`Blossom`),e(`Лепестки задевают до трёх соседних целей с силой 60%`,`Hits up to three nearby enemies for 60% damage`)],[e(`Нектар`,`Nectar`),e(`Бонус за каждый эффект растёт с 40% до 80%`,`Raises the bonus per effect from 40% to 80%`)]],phoenix:[[e(`Пепел`,`Ashes`),e(`Вспышка охватывает радиус 2,8`,`Increases the blast radius to 2.8`)],[e(`Возрождение`,`Rebirth`),e(`При выжившей цели соседи получают 60% урона`,`If the target survives, nearby enemies take 60% damage`)]],void:[[e(`Горизонт`,`Horizon`),e(`Предел дополнительного урона повышен до 200%`,`Raises the bonus damage cap to 200%`)],[e(`Затмение`,`Eclipse`),e(`Передаёт половину силы удара двум ближайшим врагам`,`Hits the two nearest enemies for half damage`)]]},c={grove:.34,gale:.26,bell:.31,tide:.4,wisp:.29,lotus:.43,phoenix:.49,void:.52},l=e=>Object.hasOwn(o,e);function u(e,t){let{type:n,target:r,damage:i,mod:a}=t,o=(e,t)=>(e.x-r.x)**2+(e.z-r.z)**2<=t*t,s=e.enemies.filter(e=>e!==r&&e.hp>0),c=(n,i)=>{n!==r&&t.chain.push(n),e.hurt(n,i)},l=(e,t)=>s.filter(e=>o(e,t)).sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z)).slice(0,e);switch(n){case`grove`:if(c(r,i*(a===2&&r.slow>0?3:1)),e.slow(r,1,!0),a===1)for(let n of s)o(n,1.65)&&(e.slow(n,1,!0),t.chain.push(n));break;case`gale`:for(let e of s)e.d<=r.d&&r.d-e.d<=(a===1?5.5:3)&&c(e,i*.65);c(r,i),a===2&&r.hp>0&&r.rewind<=0&&(r.rewind=3,r.d=Math.max(0,r.d-(r.type===`boss`?.3:1.2)),[r.x,r.z]=e.road.at(r.d));break;case`bell`:for(let e of s)o(e,2.3)&&(a===1||!o(e,.8))&&c(e,i);c(r,i*(1+(a===2?.35*Math.min(4,t.chain.length-1):0)));break;case`tide`:{let t=r.d>=(e.road.len-.55)*(a===1?.5:2/3);if(c(r,i*(t?2:1)),t&&a===2)for(let e of s)o(e,1.65)&&c(e,i);break}case`wisp`:r.hp>0&&(e.cooldown=Math.max(0,e.cooldown-(a===1?.8:.35))),c(r,i*(a===2&&[`runner`,`mage`].includes(r.type)?2:1));break;case`lotus`:{let e=e=>1+(Number(e.poison>0)+Number(e.slow>0)+Number(e.mark>0))*(a===2?.8:.4);if(c(r,i*e(r)),a===1)for(let t of l(3,2))c(t,i*.6*e(t));break}case`phoenix`:if(c(r,i),r.hp<=0||a===2)for(let e of s)o(e,a===1?2.8:1.9)&&c(e,i*(r.hp<=0?1.2:.6));break;case`void`:{let e=i+Math.min(i*(a===1?2:1),Math.max(0,r.hp)*.05);if(c(r,e),a===2)for(let t of l(2,2.6))c(t,e*.5);break}}}var d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,ee=35899,M=1021,te=1022,N=1023,ne=1026,re=1027,ie=1028,ae=1029,oe=1030,se=1031,ce=1033,le=33776,P=33777,ue=33778,de=33779,fe=35840,pe=35841,me=35842,he=35843,ge=36196,_e=37492,ve=37496,ye=37488,be=37489,xe=37490,Se=37491,Ce=37808,we=37809,Te=37810,Ee=37811,De=37812,Oe=37813,ke=37814,Ae=37815,je=37816,Me=37817,Ne=37818,Pe=37819,F=37820,Fe=37821,Ie=36492,Le=36494,I=36495,Re=36283,L=36284,ze=36285,Be=36286,Ve=2300,He=2301,Ue=2302,We=2303,Ge=2400,Ke=2401,qe=2402,Je=3200,Ye=`srgb`,Xe=`srgb-linear`,Ze=`linear`,Qe=`srgb`,$e=7680,et=35044,tt=35048,nt=2e3;function rt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function it(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function at(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ot(){let e=at(`canvas`);return e.style.display=`block`,e}var st={};function ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function lt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=lt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=lt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ut(...e){let t=e.join(` `);t in st||(st[t]=!0,R(...e))}function dt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ft={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},mt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ht=1234567,gt=Math.PI/180,_t=180/Math.PI;function vt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(mt[e&255]+mt[e>>8&255]+mt[e>>16&255]+mt[e>>24&255]+`-`+mt[t&255]+mt[t>>8&255]+`-`+mt[t>>16&15|64]+mt[t>>24&255]+`-`+mt[n&63|128]+mt[n>>8&255]+`-`+mt[n>>16&255]+mt[n>>24&255]+mt[r&255]+mt[r>>8&255]+mt[r>>16&255]+mt[r>>24&255]).toLowerCase()}function yt(e,t,n){return Math.max(t,Math.min(n,e))}function bt(e,t){return(e%t+t)%t}function xt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function St(e,t,n){return e===t?0:(n-e)/(t-e)}function Ct(e,t,n){return(1-n)*e+n*t}function wt(e,t,n,r){return Ct(e,t,1-Math.exp(-n*r))}function Tt(e,t=1){return t-Math.abs(bt(e,t*2)-t)}function Et(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ot(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kt(e,t){return e+Math.random()*(t-e)}function At(e){return e*(.5-Math.random())}function jt(e){e!==void 0&&(ht=e);let t=ht+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mt(e){return e*gt}function Nt(e){return e*_t}function Pt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ft(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function It(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Lt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Rt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Bt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Vt={DEG2RAD:gt,RAD2DEG:_t,generateUUID:vt,clamp:yt,euclideanModulo:bt,mapLinear:xt,inverseLerp:St,lerp:Ct,damp:wt,pingpong:Tt,smoothstep:Et,smootherstep:Dt,randInt:Ot,randFloat:kt,randFloatSpread:At,seededRandom:jt,degToRad:Mt,radToDeg:Nt,isPowerOfTwo:Pt,ceilPowerOfTwo:Ft,floorPowerOfTwo:It,setQuaternionFromProperEuler:Lt,normalize:Bt,denormalize:zt},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ut.copy(this).projectOnVector(e),this.sub(Ut)}reflect(e){return this.sub(Ut.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ut=new V,Wt=new Ht,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ut(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Gt.makeScale(e,t)),this}rotate(e){return ut(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Gt.makeRotation(-e)),this}translate(e,t){return ut(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gt=new H,Kt=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qt=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jt(){let e={enabled:!0,workingColorSpace:Xe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Xt(e.r),e.g=Xt(e.g),e.b=Xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Zt(e.r),e.g=Zt(e.g),e.b=Zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Xe]:{primaries:t,whitePoint:r,transfer:Ze,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:r,transfer:Qe,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),e}var Yt=Jt();function Xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Qt,$t=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qt===void 0&&(Qt=at(`canvas`)),Qt.width=e.width,Qt.height=e.height;let t=Qt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Qt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=at(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Xt(t[e]/255)*255):t[e]=Xt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},en=0,tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=vt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nn(r[t].image)):e.push(nn(r[t]))}else e=nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?$t.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var rn=0,an=new V,on=class e extends pt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=N,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=vt(),this.name=``,this.source=new tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(an).x}get height(){return this.source.getSize(an).y}get depth(){return this.source.getSize(an).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null,on.DEFAULT_MAPPING=300,on.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cn=class extends pt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new on({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ln=class extends cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},un=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dn=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pn.setFromMatrixColumn(e,0).length(),i=1/pn.setFromMatrixColumn(e,1).length(),a=1/pn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hn,e,gn)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),_n.crossVectors(n,yn),_n.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),_n.crossVectors(n,yn)),_n.normalize(),vn.crossVectors(yn,_n),r[0]=_n.x,r[4]=vn.x,r[8]=yn.x,r[1]=_n.y,r[5]=vn.y,r[9]=yn.y,r[2]=_n.z,r[6]=vn.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pn.set(r[0],r[1],r[2]).length(),o=pn.set(r[4],r[5],r[6]).length(),s=pn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mn.copy(this);let c=1/a,l=1/o,u=1/s;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=nt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=nt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pn=new V,mn=new fn,hn=new V(0,0,0),gn=new V(1,1,1),_n=new V,vn=new V,yn=new V,bn=new fn,xn=new Ht,Sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xn.setFromEuler(this),this.setFromQuaternion(xn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER=`XYZ`;var Cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wn=0,Tn=new V,En=new Ht,Dn=new fn,On=new V,kn=new V,An=new V,jn=new Ht,Mn=new V(1,0,0),Nn=new V(0,1,0),Pn=new V(0,0,1),Fn={type:`added`},In={type:`removed`},Ln={type:`childadded`,child:null},Rn={type:`childremoved`,child:null},zn=class e extends pt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=vt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Sn,r=new Ht,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fn},normalMatrix:{value:new H}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.multiply(En),this}rotateOnWorldAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.premultiply(En),this}rotateX(e){return this.rotateOnAxis(Mn,e)}rotateY(e){return this.rotateOnAxis(Nn,e)}rotateZ(e){return this.rotateOnAxis(Pn,e)}translateOnAxis(e,t){return Tn.copy(e).applyQuaternion(this.quaternion),this.position.add(Tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mn,e)}translateY(e){return this.translateOnAxis(Nn,e)}translateZ(e){return this.translateOnAxis(Pn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?On.copy(e):On.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(kn,On,this.up):Dn.lookAt(On,kn,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),En.setFromRotationMatrix(Dn),this.quaternion.premultiply(En.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(In),Rn.child=e,this.dispatchEvent(Rn),Rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,e,An),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,jn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};zn.DEFAULT_UP=new V(0,1,0),zn.DEFAULT_MATRIX_AUTO_UPDATE=!0,zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vn={type:`move`},Hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Un={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Wn={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ye){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yt.workingColorSpace){if(e=bt(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kn(i,r,e+1/3),this.g=Kn(i,r,e),this.b=Kn(i,r,e-1/3)}return Yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ye){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ye){let n=Un[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Zt(e.r),this.g=Zt(e.g),this.b=Zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ye){return Yt.workingToColorSpace(qn.copy(this),e),Math.round(yt(qn.r*255,0,255))*65536+Math.round(yt(qn.g*255,0,255))*256+Math.round(yt(qn.b*255,0,255))}getHexString(e=Ye){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(qn.copy(this),t);let n=qn.r,r=qn.g,i=qn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Ye){Yt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,r=qn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Gn);let n=Ct(Wn.h,Gn.h,t),r=Ct(Wn.s,Gn.s,t),i=Ct(Wn.l,Gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new U;U.NAMES=Un;var Jn=class extends zn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new V,Xn=new V,Zn=new V,Qn=new V,$n=new V,er=new V,tr=new V,nr=new V,rr=new V,ir=new V,ar=new sn,or=new sn,sr=new sn,cr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Yn.subVectors(r,t),Xn.subVectors(n,t),Zn.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Xn),s=Yn.dot(Zn),c=Xn.dot(Xn),l=Xn.dot(Zn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)!==null&&Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Qn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Qn.x),s.addScaledVector(a,Qn.y),s.addScaledVector(o,Qn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ar.setScalar(0),or.setScalar(0),sr.setScalar(0),ar.fromBufferAttribute(e,t),or.fromBufferAttribute(e,n),sr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ar,i.x),a.addScaledVector(or,i.y),a.addScaledVector(sr,i.z),a}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),Xn.subVectors(e,t),Yn.cross(Xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;$n.subVectors(r,n),er.subVectors(i,n),nr.subVectors(e,n);let s=$n.dot(nr),c=er.dot(nr);if(s<=0&&c<=0)return t.copy(n);rr.subVectors(e,r);let l=$n.dot(rr),u=er.dot(rr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector($n,a);ir.subVectors(e,i);let f=$n.dot(ir),p=er.dot(ir);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(er,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return tr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(tr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector($n,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,dr):dr.fromBufferAttribute(r,t),dr.applyMatrix4(e.matrixWorld),this.expandByPoint(dr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dr),dr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),br.subVectors(this.max,yr),pr.subVectors(e.a,yr),mr.subVectors(e.b,yr),hr.subVectors(e.c,yr),gr.subVectors(mr,pr),_r.subVectors(hr,mr),vr.subVectors(pr,hr);let t=[0,-gr.z,gr.y,0,-_r.z,_r.y,0,-vr.z,vr.y,gr.z,0,-gr.x,_r.z,0,-_r.x,vr.z,0,-vr.x,-gr.y,gr.x,0,-_r.y,_r.x,0,-vr.y,vr.x,0];return!Cr(t,pr,mr,hr,br)||(t=[1,0,0,0,1,0,0,0,1],!Cr(t,pr,mr,hr,br))?!1:(xr.crossVectors(gr,_r),t=[xr.x,xr.y,xr.z],Cr(t,pr,mr,hr,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new V,new V,new V,new V,new V,new V,new V,new V],dr=new V,fr=new lr,pr=new V,mr=new V,hr=new V,gr=new V,_r=new V,vr=new V,yr=new V,br=new V,xr=new V,Sr=new V;function Cr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sr.fromArray(e,a);let o=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),s=t.dot(Sr),c=n.dot(Sr),l=r.dot(Sr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wr=new V,Tr=new B,Er=0,Dr=class extends pt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=et,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:Rt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix4(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyNormalMatrix(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.transformDirection(e),this.setXYZ(t,wr.x,wr.y,wr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?zt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bt(e,this.array):Math.round(e*t)}},Or=class extends Dr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},kr=class extends Dr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ar=class extends Dr{constructor(e,t,n){super(new Float32Array(e),t,n)}},jr=new lr,Mr=new V,Nr=new V,Pr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?jr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Mr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Nr)),this.expandByPoint(Mr.copy(e.center).sub(Nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fr=0,Ir=new fn,Lr=new zn,Rr=new V,zr=new lr,Br=new lr,Vr=new V,Hr=class e extends pt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=vt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(rt(e)?kr:Or)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ir.makeRotationFromQuaternion(e),this.applyMatrix4(Ir),this}rotateX(e){return Ir.makeRotationX(e),this.applyMatrix4(Ir),this}rotateY(e){return Ir.makeRotationY(e),this.applyMatrix4(Ir),this}rotateZ(e){return Ir.makeRotationZ(e),this.applyMatrix4(Ir),this}translate(e,t,n){return Ir.makeTranslation(e,t,n),this.applyMatrix4(Ir),this}scale(e,t,n){return Ir.makeScale(e,t,n),this.applyMatrix4(Ir),this}lookAt(e){return Lr.lookAt(e),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ar(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zr.setFromBufferAttribute(n),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,zr.min),this.boundingBox.expandByPoint(Vr),Vr.addVectors(this.boundingBox.max,zr.max),this.boundingBox.expandByPoint(Vr)):(this.boundingBox.expandByPoint(zr.min),this.boundingBox.expandByPoint(zr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(zr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Br.setFromBufferAttribute(n),this.morphTargetsRelative?(Vr.addVectors(zr.min,Br.min),zr.expandByPoint(Vr),Vr.addVectors(zr.max,Br.max),zr.expandByPoint(Vr)):(zr.expandByPoint(Br.min),zr.expandByPoint(Br.max))}zr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Vr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Vr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Vr.fromBufferAttribute(a,t),o&&(Rr.fromBufferAttribute(e,t),Vr.add(Rr)),r=Math.max(r,n.distanceToSquared(Vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Dr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Dr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vr.fromBufferAttribute(e,t),Vr.normalize(),e.setXYZ(t,Vr.x,Vr.y,Vr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Dr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ur=new V,Wr=new V,Gr=new H,Kr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ur.subVectors(n,t).cross(Wr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ur),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gr.getNormalMatrix(e),r=this.coplanarPoint(Ur).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qr=0,Jr=class extends pt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qr++}),this.uuid=vt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$e,this.stencilZFail=$e,this.stencilZPass=$e,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Kr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Yr=new V,Xr=new V,Zr=new V,Qr=new V,$r=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xr.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Xr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Qr.dot(this.direction),s=-Qr.dot(Zr),c=Qr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xr).addScaledVector(Zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yr.subVectors(e.center,this.origin);let n=Yr.dot(this.direction),r=Yr.dot(Yr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ti=new fn,ni=new $r,ri=new Pr,ii=new V,ai=new V,oi=new V,si=new V,ci=new V,li=new V,ui=new V,di=new V,fi=class extends zn{constructor(e=new Hr,t=new ei){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){li.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ci.fromBufferAttribute(s,e),a?li.addScaledVector(ci,r):li.addScaledVector(ci.sub(t),r))}t.add(li)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ri.copy(n.boundingSphere),ri.applyMatrix4(i),ni.copy(e.ray).recast(e.near),ri.containsPoint(ni.origin)===!1&&(ni.intersectSphere(ri,ii)===null||ni.origin.distanceToSquared(ii)>(e.far-e.near)**2)||(ti.copy(i).invert(),ni.copy(e.ray).applyMatrix4(ti),(n.boundingBox===null||ni.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=mi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=mi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=mi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=mi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;di.copy(s),di.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(di);return l<n.near||l>n.far?null:{distance:l,point:di.clone(),object:e}}function mi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ai),e.getVertexPosition(c,oi),e.getVertexPosition(l,si);let u=pi(e,t,n,r,ai,oi,si,ui);if(u){let e=new V;cr.getBarycoord(ui,ai,oi,si,e),i&&(u.uv=cr.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=cr.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=cr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};cr.getNormal(ai,oi,si,t.normal),u.face=t,u.barycoord=e}return u}var hi=class extends on{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gi=class extends Dr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_i=new fn,vi=new fn,yi=[],bi=new lr,xi=new fn,Si=new fi,Ci=new Pr,wi=class extends fi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),bi.copy(e.boundingBox).applyMatrix4(_i),this.boundingBox.union(bi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),Ci.copy(e.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(Ci)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Si.geometry=this.geometry,Si.material=this.material,Si.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(n),e.ray.intersectsSphere(Ci)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_i),vi.multiplyMatrices(n,_i),Si.matrixWorld=vi,Si.raycast(e,yi);for(let e=0,n=yi.length;e<n;e++){let n=yi[e];n.instanceId=i,n.object=this,t.push(n)}yi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,ie,E));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ti=new Pr,Ei=new B(.5,.5),Di=new V,Oi=class{constructor(e=new Kr,t=new Kr,n=new Kr,r=new Kr,i=new Kr,a=new Kr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476+Ei.distanceTo(e.center),Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Di.x=r.normal.x>0?e.max.x:e.min.x,Di.y=r.normal.y>0?e.max.y:e.min.y,Di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ki=new fn,Ai=class e{constructor(){this.coordinateSystem=nt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ki.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Oi),n[e].setFromProjectionMatrix(ki,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Oi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ji=class extends on{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends on{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends on{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=ne,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pi=class extends Ni{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=ne){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fi=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class e extends Hr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ar(c,3)),this.setAttribute(`normal`,new Ar(l,3)),this.setAttribute(`uv`,new Ar(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class e extends Hr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ar(a,3)),this.setAttribute(`normal`,new Ar(o,3)),this.setAttribute(`uv`,new Ar(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ri=class e extends Hr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ar(u,3)),this.setAttribute(`normal`,new Ar(d,3)),this.setAttribute(`uv`,new Ar(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class e extends Hr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Ar(i,3)),this.setAttribute(`normal`,new Ar(i.slice(),3)),this.setAttribute(`uv`,new Ar(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Bi=class e extends zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Vi=class e extends zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Hi=class e extends Hr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ar(p,3)),this.setAttribute(`normal`,new Ar(m,3)),this.setAttribute(`uv`,new Ar(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ui=class e extends Hr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Ar(s,3)),this.setAttribute(`normal`,new Ar(c,3)),this.setAttribute(`uv`,new Ar(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wi=class e extends Hr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Ar(c,3)),this.setAttribute(`normal`,new Ar(l,3)),this.setAttribute(`uv`,new Ar(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Gi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(qi(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(qi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ki(e){let t={};for(let n=0;n<e.length;n++){let r=Gi(e[n]);for(let e in r)t[e]=r[e]}return t}function qi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ji(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Xi={clone:Gi,merge:Ki},Zi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zi,this.fragmentShader=Qi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Ji(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends $i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ta=class extends Jr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},na=class extends Jr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ra=class extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Je,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function aa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function oa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ca=class extends sa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ge,endingEnd:Ge}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ke:i=e,o=2*t-n;break;case qe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ke:a=e,s=2*n-t;break;case qe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},la=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ua=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends sa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ma(n,t,g,y,r);i[p]=fa(x,o,_,b,m)}return i}};function fa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ma(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ha=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),oa(e.settings)&&(n.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ve:t=this.InterpolantFactoryMethodDiscrete;break;case He:t=this.InterpolantFactoryMethodLinear;break;case Ue:t=this.InterpolantFactoryMethodSmooth;break;case We:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ve;case this.InterpolantFactoryMethodLinear:return He;case this.InterpolantFactoryMethodSmooth:return Ue;case this.InterpolantFactoryMethodBezier:return We}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;oa(this.settings)&&(ga(this.settings.inTangents,e),ga(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;oa(this.settings)&&(_a(this.settings.inTangents,e),_a(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&it(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ue,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,oa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ga(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _a(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ha.prototype.ValueTypeName=``,ha.prototype.TimeBufferType=Float32Array,ha.prototype.ValueBufferType=Float32Array,ha.prototype.DefaultInterpolation=He;var va=class extends ha{constructor(e,t,n){super(e,t,n)}};va.prototype.ValueTypeName=`bool`,va.prototype.ValueBufferType=Array,va.prototype.DefaultInterpolation=Ve,va.prototype.InterpolantFactoryMethodLinear=void 0,va.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};ya.prototype.ValueTypeName=`color`;var ba=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName=`number`;var xa=class extends sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sa=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName=`quaternion`,Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ha{constructor(e,t,n){super(e,t,n)}};Ca.prototype.ValueTypeName=`string`,Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=Ve,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName=`vector`;var Ta=class extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends Ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Da=new fn,Oa=new V,ka=new V,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oa),ka.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ka),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Da,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new V,Ma=new Ht,Na=new V,Pa=class extends zn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=nt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fa=new V,Ia=new B,La=new B,Ra=class extends Pa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_t*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _t*2*Math.atan(Math.tan(gt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,t){return this.getViewBounds(e,Ia,La),t.subVectors(La,Ia)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},za=class extends Pa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ba=class extends Aa{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Ba}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ha=-90,Ua=1,Wa=class extends zn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ra(Ha,Ua,e,t);r.layers=this.layers,this.add(r);let i=new Ra(Ha,Ua,e,t);i.layers=this.layers,this.add(i);let a=new Ra(Ha,Ua,e,t);a.layers=this.layers,this.add(a);let o=new Ra(Ha,Ua,e,t);o.layers=this.layers,this.add(o);let s=new Ra(Ha,Ua,e,t);s.layers=this.layers,this.add(s);let c=new Ra(Ha,Ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends Ra{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ka=`\\[\\]\\.:\\/`,qa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ja=`[^\\[\\]\\.:\\/]`,Ya=`[^`+Ka.replace(`\\.`,``)+`]`,Xa=`((?:WC+[\\/:])*)`.replace(`WC`,Ja),Za=`(WCOD+)?`.replace(`WCOD`,Ya),Qa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ja),$a=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ja),eo=RegExp(`^`+Xa+Za+Qa+$a+`$`),to=[`material`,`materials`,`bones`,`map`],no=class{constructor(e,t,n){let r=n||ro.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ro=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(qa,``)}static parseTrackName(e){let t=eo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);to.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ro.Composite=no,ro.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ro.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ro.prototype.GetterByBindingType=[ro.prototype._getValue_direct,ro.prototype._getValue_array,ro.prototype._getValue_arrayElement,ro.prototype._getValue_toArray],ro.prototype.SetterByBindingTypeAndVersioning=[[ro.prototype._setValue_direct,ro.prototype._setValue_direct_setNeedsUpdate,ro.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_array,ro.prototype._setValue_array_setNeedsUpdate,ro.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_arrayElement,ro.prototype._setValue_arrayElement_setNeedsUpdate,ro.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ro.prototype._setValue_fromArray,ro.prototype._setValue_fromArray_setNeedsUpdate,ro.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var io=new fn,ao=class{constructor(e,t,n=0,r=1/0){this.ray=new $r(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return io.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(io),this}intersectObject(e,t=!0,n=[]){return so(e,this,n,t),n.sort(oo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)so(e[r],this,n,t);return n.sort(oo),n}};function oo(e,t){return e.distance-t.distance}function so(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)so(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function co(e,t,n,r){let i=lo(r);switch(n){case M:return e*t;case ie:case ae:return e*t/i.components*i.byteLength;case oe:case se:return e*t*2/i.components*i.byteLength;case te:return e*t*3/i.components*i.byteLength;case N:case ce:return e*t*4/i.components*i.byteLength;case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:case he:return Math.max(e,16)*Math.max(t,8)/4;case fe:case me:return Math.max(e,8)*Math.max(t,8)/2;case ge:case _e:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case xe:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ae:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case F:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Fe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ie:case Le:case I:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Re:case L:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ze:case Be:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lo(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case ee:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function uo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var po={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},mo={basic:{uniforms:Ki([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:po.meshbasic_vert,fragmentShader:po.meshbasic_frag},lambert:{uniforms:Ki([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:po.meshlambert_vert,fragmentShader:po.meshlambert_frag},phong:{uniforms:Ki([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:po.meshphong_vert,fragmentShader:po.meshphong_frag},standard:{uniforms:Ki([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:po.meshphysical_vert,fragmentShader:po.meshphysical_frag},toon:{uniforms:Ki([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:po.meshtoon_vert,fragmentShader:po.meshtoon_frag},matcap:{uniforms:Ki([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:po.meshmatcap_vert,fragmentShader:po.meshmatcap_frag},points:{uniforms:Ki([W.points,W.fog]),vertexShader:po.points_vert,fragmentShader:po.points_frag},dashed:{uniforms:Ki([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:po.linedashed_vert,fragmentShader:po.linedashed_frag},depth:{uniforms:Ki([W.common,W.displacementmap]),vertexShader:po.depth_vert,fragmentShader:po.depth_frag},normal:{uniforms:Ki([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:po.meshnormal_vert,fragmentShader:po.meshnormal_frag},sprite:{uniforms:Ki([W.sprite,W.fog]),vertexShader:po.sprite_vert,fragmentShader:po.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:po.background_vert,fragmentShader:po.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:po.backgroundCube_vert,fragmentShader:po.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:po.cube_vert,fragmentShader:po.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:po.equirect_vert,fragmentShader:po.equirect_frag},distance:{uniforms:Ki([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:po.distance_vert,fragmentShader:po.distance_frag},shadow:{uniforms:Ki([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:po.shadow_vert,fragmentShader:po.shadow_frag}};mo.physical={uniforms:Ki([mo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:po.meshphysical_vert,fragmentShader:po.meshphysical_frag};var ho={r:0,b:0,g:0},go=new fn,_o=new H;_o.set(-1,0,0,0,1,0,0,0,1);function vo(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new fi(new Ii(1,1,1),new $i({name:`BackgroundCubeMaterial`,uniforms:Gi(mo.backgroundCube.uniforms),vertexShader:mo.backgroundCube.vertexShader,fragmentShader:mo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(go.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_o),l.material.toneMapped=Yt.getTransfer(i.colorSpace)!==Qe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fi(new Hi(2,2),new $i({name:`BackgroundMaterial`,uniforms:Gi(mo.background.uniforms),vertexShader:mo.background.vertexShader,fragmentShader:mo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(i.colorSpace)!==Qe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ho,Yi(e)),n.buffers.color.setClear(ho.r,ho.g,ho.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function yo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function So(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Kr,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Co=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),i=new $i({name:`CubemapFromEquirect`,uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wo=256,To=3,Eo=20,Do=256,Oo=16,ko=3,Ao=new V,jo=new U,Mo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new fi(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ao}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(jo));let h=new Wa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ro(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wo,It(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-To;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=zo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ro()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fo(),this._integrationMaterial=Io());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Oo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ko)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Do*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function No(e,t,n){return new Co(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Xe,depthBuffer:n})}function Po(e,t,n){return new $i({name:e,uniforms:t,vertexShader:po.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Fo(){return Po(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Do}u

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
	`)}function Io(){return Po(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Oo}},`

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
	`)}function Lo(){return Po(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eo}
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
	`)}function Ro(){return Po(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function zo(){return Po(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Co(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Mo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Mo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Vo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ut(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ho(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?kr:Or)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Uo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Wo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Go(e,t,n){let r=new WeakMap,i=new sn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new un(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ko(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var qo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Jo(e,t,n,r,i,a){let o=new ln(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Hr;u.setAttribute(`position`,new Ar([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ar([0,2,0,0,2,0],2));let d=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fi(u,d),p=new za(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ln(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new ln(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ni(t,n),a===!0&&(l.format=re,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=qo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Yo=new on,Xo=new Ni(1,1),Zo=new Pi(1),Qo=new un,$o=new dn,es=new ji,ts=[],ns=[],rs=new Float32Array(16),is=new Float32Array(9),as=new Float32Array(4);function os(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ts[i];if(a===void 0&&(a=new Float32Array(i),ts[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ss(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ls(e,t){let n=ns[t];n===void 0&&(n=new Int32Array(t),ns[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function us(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ss(n,t))return;e.uniform2fv(this.addr,t),cs(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ss(n,t))return;e.uniform3fv(this.addr,t),cs(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ss(n,t))return;e.uniform4fv(this.addr,t),cs(n,t)}}function ms(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ss(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cs(n,t)}else{if(ss(n,r))return;as.set(r),e.uniformMatrix2fv(this.addr,!1,as),cs(n,r)}}function hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ss(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cs(n,t)}else{if(ss(n,r))return;is.set(r),e.uniformMatrix3fv(this.addr,!1,is),cs(n,r)}}function gs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ss(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cs(n,t)}else{if(ss(n,r))return;rs.set(r),e.uniformMatrix4fv(this.addr,!1,rs),cs(n,r)}}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ss(n,t))return;e.uniform2iv(this.addr,t),cs(n,t)}}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ss(n,t))return;e.uniform3iv(this.addr,t),cs(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ss(n,t))return;e.uniform4iv(this.addr,t),cs(n,t)}}function xs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ss(n,t))return;e.uniform2uiv(this.addr,t),cs(n,t)}}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ss(n,t))return;e.uniform3uiv(this.addr,t),cs(n,t)}}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ss(n,t))return;e.uniform4uiv(this.addr,t),cs(n,t)}}function Ts(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ts(Xo):Yo,n.setTexture2D(t||a,i)}function Ds(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||$o,i)}function Os(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ts(Zo):es,n.setTextureCube(t||a,i)}function ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Qo,i)}function As(e){switch(e){case 5126:return us;case 35664:return ds;case 35665:return fs;case 35666:return ps;case 35674:return ms;case 35675:return hs;case 35676:return gs;case 5124:case 35670:return _s;case 35667:case 35671:return vs;case 35668:case 35672:return ys;case 35669:case 35673:return bs;case 5125:return xs;case 36294:return Ss;case 36295:return Cs;case 36296:return ws;case 35678:case 36198:case 36298:case 36306:case 35682:return Es;case 35679:case 36299:case 36307:return Ds;case 35680:case 36300:case 36308:case 36293:return Os;case 36289:case 36303:case 36311:case 36292:return ks}}function js(e,t){e.uniform1fv(this.addr,t)}function Ms(e,t){let n=os(t,this.size,2);e.uniform2fv(this.addr,n)}function Ns(e,t){let n=os(t,this.size,3);e.uniform3fv(this.addr,n)}function Ps(e,t){let n=os(t,this.size,4);e.uniform4fv(this.addr,n)}function Fs(e,t){let n=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Is(e,t){let n=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ls(e,t){let n=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rs(e,t){e.uniform1iv(this.addr,t)}function zs(e,t){e.uniform2iv(this.addr,t)}function Bs(e,t){e.uniform3iv(this.addr,t)}function Vs(e,t){e.uniform4iv(this.addr,t)}function Hs(e,t){e.uniform1uiv(this.addr,t)}function Us(e,t){e.uniform2uiv(this.addr,t)}function Ws(e,t){e.uniform3uiv(this.addr,t)}function Gs(e,t){e.uniform4uiv(this.addr,t)}function Ks(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ts(Xo):Yo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qs(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||$o,a[e])}function Js(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ts(Zo):es;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ys(e,t,n){let r=this.cache,i=t.length,a=ls(n,i);ss(r,a)||(e.uniform1iv(this.addr,a),cs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Qo,a[e])}function Xs(e){switch(e){case 5126:return js;case 35664:return Ms;case 35665:return Ns;case 35666:return Ps;case 35674:return Fs;case 35675:return Is;case 35676:return Ls;case 5124:case 35670:return Rs;case 35667:case 35671:return zs;case 35668:case 35672:return Bs;case 35669:case 35673:return Vs;case 5125:return Hs;case 36294:return Us;case 36295:return Ws;case 36296:return Gs;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return qs;case 35680:case 36300:case 36308:case 36293:return Js;case 36289:case 36303:case 36311:case 36292:return Ys}}var Zs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=As(t.type)}},Qs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xs(t.type)}},$s=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function tc(e,t){e.seq.push(t),e.map[t.id]=t}function nc(e,t,n){let r=e.name,i=r.length;for(ec.lastIndex=0;;){let a=ec.exec(r),o=ec.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tc(n,l===void 0?new Zs(s,e,t):new Qs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $s(s),tc(n,e)),n=e}}}var rc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ic(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ac=37297,oc=0;function sc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cc=new H;function lc(e){Yt._getMatrix(cc,Yt.workingColorSpace,e);let t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(e)){case Ze:return[t,`LinearTransferOETF`];case Qe:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function uc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sc(e.getShaderSource(t),r)}return i}function dc(e,t){let n=lc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pc(e,t){let n=fc[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mc=new V;function hc(){return Yt.getLuminanceCoefficients(mc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mc.x.toFixed(4)}, ${mc.y.toFixed(4)}, ${mc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yc).join(`
`)}function _c(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yc(e){return e!==``}function bc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(e){return e.replace(Sc,wc)}function wc(e,t){let n=po[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cc(n)}var Tc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(e){return e.replace(Tc,Dc)}function Dc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Oc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var kc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ac(e){return kc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jc={302:`ENVMAP_MODE_REFRACTION`};function Mc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Nc[e.combine]||`ENVMAP_BLENDING_NONE`}function Fc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ac(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mc(n),d=Pc(n),f=gc(n),p=_c(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yc).join(`
`),g.length>0&&(g+=`
`)):(h=[Oc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yc).join(`
`),g=[Oc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:po.tonemapping_pars_fragment,n.toneMapping===0?``:pc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,po.colorspace_pars_fragment,dc(`linearToOutputTexel`,n.outputColorSpace),hc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yc).join(`
`)),o=Cc(o),o=bc(o,n),o=xc(o,n),s=Cc(s),s=bc(s,n),s=xc(s,n),o=Ec(o),s=Ec(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ic(i,i.VERTEX_SHADER,v),x=ic(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=uc(i,b,`vertex`),n=uc(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rc(i,m),w=vc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ac)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ic=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rc(e),t.set(e,n)),n}},Rc=class{constructor(e){this.id=Ic++,this.code=e,this.usedTimes=0}};function zc(e){return e===1030||e===37490||e===36285}function Bc(e,t,n,r,i,a){let o=new Cn,s=new Lc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=mo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&zc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=mo[t];n=Xi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Vc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Uc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hc),r.length>1&&r.sort(t||Uc),i.length>1&&i.sort(t||Uc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wc,e.set(t,[i])):n>=r.length?(i=new Wc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function qc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jc=0;function Yc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xc(e){let t=new Kc,n=qc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new fn,o=new fn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zc(e){let t=new Xc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zc(e),t.set(n,[a])):r>=i.length?(a=new Zc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $c=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,el=`uniform sampler2D shadow_pass;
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
}`,tl=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],nl=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],rl=new fn,il=new V,al=new V;function ol(e,t,n){let r=new Oi,i=new B,a=new B,o=new sn,s=new ra,c=new ia,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:$c,fragmentShader:el}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new Hr;h.setAttribute(`position`,new Dr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new fi(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ln(i.x,i.y,{format:oe,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ni(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ne,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new Co(i.x),d.map.depthTexture=new Pi(i.x,T)):(d.map=new ln(i.x,i.y),d.map.depthTexture=new Ni(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ne,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),il.setFromMatrixPosition(l.matrixWorld),e.position.copy(il),al.copy(e.position),al.add(tl[t]),e.up.copy(nl[t]),e.lookAt(al),e.updateMatrixWorld(),n.makeTranslation(-il.x,-il.y,-il.z),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ln(i.x,i.y,{format:oe,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sl(e,t){function n(){let t=!1,n=new sn,r=null,i=new sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ft[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new sn().fromArray(ie),se=new sn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:ze}}function cl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):at(`canvas`)}function D(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ze:Yt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,ne),N(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},me={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===re,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ye(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=co(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=co(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=je(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);ge(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===re,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function ll(e,t){function n(n,r=``){let i,a=Yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ul=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dl=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $i({vertexShader:ul,fragmentShader:dl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fi(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends pt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fl,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new B,w=null,E=null,D=new Ra;D.viewport=new sn;let O=new Ra;O.viewport=new sn;let k=[D,O],j=new Ga,ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?re:ne,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ln(d.textureWidth,d.textureHeight,{format:N,type:b,depthTexture:new Ni(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:N,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_t*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new Ra,o.layers.enable(n),o.viewport=new sn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Fi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let P=new uo;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},ml=new fn,hl=new H;hl.set(-1,0,0,0,1,0,0,0,1);function gl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Yi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ml.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _l(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yl=null;function bl(){return yl===null&&(yl=new hi(vl,16,16,oe,D),yl.name=`DFG_LUT`,yl.minFilter=_,yl.magFilter=_,yl.wrapS=f,yl.wrapT=f,yl.generateMipmaps=!1,yl.needsUpdate=!0),yl}var xl=class{constructor(e={}){let{canvas:t=ot(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ce,se,ae]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,re=null,ie=null;this._outputColorSpace=Ye;let oe=0,le=0,P=null,ue=-1,de=null,fe=new sn,pe=new sn,me=null,he=new U(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new sn(0,0,_e,ve),Ce=new sn(0,0,_e,ve),we=!1,Te=new Oi,Ee=new Ai,De=!1,Oe=!1,ke=new fn,Ae=new V,je=new sn,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Xe,Ze,Qe,$e,et,tt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),z(`WebGLRenderer: `+e.message),e}function at(){Ie=new Vo(F),Ie.init(),tt=new ll(F,Ie),Le=new xo(F,Ie,e,tt),I=new sl(F,Ie),Le.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),re=F.createFramebuffer(),ie=F.createFramebuffer(),Re=new Wo(F),L=new Vc,ze=new cl(F,Ie,I,L,Le,tt,Re),Be=new Bo(M),Ve=new fo(F),rt=new yo(F,Ve),He=new Ho(F,Ve,Re,rt),Ue=new Ko(F,He,Ve,rt,Re),Qe=new Go(F,Le,ze),Je=new So(L),We=new Bc(M,Be,Ie,Le,rt,Je),Ge=new gl(M,L),Ke=new Gc,qe=new Qc(Ie),Ze=new vo(M,Be,I,Ue,p,s),Xe=new ol(M,Ue,Le),it=new _l(F,Re,Le,I),$e=new bo(F,Ie,Re),et=new Uo(F,Ie,Re),Re.programs=We.programs,M.capabilities=Le,M.extensions=Ie,M.properties=L,M.renderLists=Ke,M.shadowMap=Xe,M.state=I,M.info=Re}m!==1009&&(ee=new Jo(m,t.width,t.height,o,r,i));let st=new pl(M,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){st.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),Ze.dispose(),Ke.dispose(),qe.dispose(),ze.dispose(),L.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),rt.dispose(),it.dispose(),We.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,yt),st.removeEventListener(`sessionend`,bt),xt.stop()};function lt(e){e.preventDefault(),ct(`WebGLRenderer: Context Lost.`),te=!0}function ut(){ct(`WebGLRenderer: Context Restored.`),te=!1;let e=Re.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;at(),Re.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function ft(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),L.remove(e)}function ht(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Ve.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),De===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),w=qe.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),De===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Xe.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),w=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new uo;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,st.setAnimationLoop(e),e===null?xt.stop():xt.start()},st.addEventListener(`sessionstart`,yt),st.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ee!==null&&(P===null||n)&&ee.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),w=qe.get(e,j.length),w.init(t),w.state.textureUnits=ze.getTextureUnits(),j.push(w),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,nt,t.reversedDepth),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),S=Ke.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,M.sortObjects)}St(e,t,0,M.sortObjects),S.finish(),N!==null&&N.updateLights(w.state.lightsArray),M.sortObjects===!0&&S.sort(be,xe),Ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ne&&Ze.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Je.beginShadows();let i=w.state.shadowsArray;if(Xe.render(i,e,t),De===!0&&Je.endShadows(),(r&&ee.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Ne&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(S,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Ne&&Ze.render(e),Ct(S,e,t)}P!==null&&le===0&&(ze.updateMultisampleRenderTarget(P),ze.updateRenderTargetMipmap(P)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rt.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(w=j[j.length-1],ze.setTextureUnits(w.state.textureUnits),De===!0&&Je.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,N!==null&&N.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ue.update(e),a=e.material;a.visible&&S.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,je.z,s,t)}}else a.visible&&S.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),De===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new ln(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),ge=M.getClearAlpha(),ge<1&&M.setClearColor(0xffffff,.5),M.clear(),Ne&&Ze.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),De===!0&&Je.setGlobalState(M.clippingPlanes,r),Tt(e,n,r),ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(he,ge),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=We.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Me),ze.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=w.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Je.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?kt(r,t,i,s,h):Ot(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(I.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==ue&&(ue=r.id,E=!0),T||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,ze),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,ze),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,ze),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,ze)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,ze))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,ze),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,ze),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,ze));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Qe.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=bl()),E){if(O.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Nt(k,D),a&&r.fog===!0&&Ge.refreshFogUniforms(k,a),Ge.refreshMaterialUniforms(k,r,ye,ve,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}rc.upload(F,At(v),k,ze)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rc.upload(F,At(v),k,ze),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,C),it.bind(n,C)}}return C}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,oe=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Ft(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,re),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){oe=0,le=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return nt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}},Sl=Math.PI,Cl=2*Sl,{sin:wl,cos:Tl}=Math,El=e=>e+16777216,Dl=0xffbc4d,Ol=0xb16a28,kl=0xfff6ce,Al=2499390,jl={grove:[7484967,2590544,0xceff56],gale:[2380179,9232107,0xbfffff],bell:[8660033,0xdb7a22,0xffe96a],tide:[1126011,0xf89e6,6486783],wisp:[1398354,5094560,7929790],lotus:[6627445,0xf04d96,0xff9ad9],phoenix:[0x9e2121,0xf54c1f,0xffb01d],void:[3150687,7808474,0xcd8eff]};function Ml(e,t,n,r,i,a,o,s){e.at([t,n,r],[0,0,0],()=>e.profile(6,[[0,-a],[i,0,o],[i*.8,a*.4,s],[0,a,o]]))}function Nl(e,t,n,r,i,a=16){let o=e=>[t*Tl(e*Cl/a),n,t*wl(e*Cl/a)];for(let t=0;t<a;t++)e.rod(o(t),o(t+1),r,i,r,5)}function Pl(e,t,n,r,i,a,o){let s=[0,0,0],c=[t-i,n*.54,r*.7],l=[t,n,r],u=[t+i,n*.54,r*.7],d=[t,n*.47,r*.87];e.tri(s,c,d,a),e.tri(s,d,u,o),e.tri(c,l,d,o),e.tri(l,u,d,a),e.tri(s,u,l,a),e.tri(l,c,s,o)}function Fl(e,t,n,r,i){let[a,o,s]=jl[i],c=El(s),l=r===1?Ol:r===2?0xcccce9:Dl,u=new e,d=new e,f=new e,p=1.16+.13*(r-1),m=i===`bell`||i===`wisp`?4:i===`void`?6:8;switch(t(u,l,a,8),u.profile(m,[[.62,.31],[.6,.47,o],[.53,.56,l],[.42,p-.24,a],[.6,p-.12,o],[.63,p-.03,l],[.51,p,a],[0,p,o]]),u.repeat(m,()=>{u.box([0,.72,.48],[.118,.36,.075],Al),u.box([0,.74,.525],[.05,.23,.025],c)}),r>=2&&(u.repeat(4,()=>{u.rod([0,.27,.66],[0,p-.08,.54],.14,o,.082,5),Ml(u,0,p+.01,.55,.105,.2,l,c)},Sl/4),Nl(u,.59,.48,.038,c,12)),r===3&&(u.repeat(8,()=>{u.rod([0,.49,.56],[0,.8,.74],.094,Dl,.02,5),u.box([0,p-.09,.599],[.148,.124,.067],c)}),Nl(u,.51,p-.25,.06,Dl)),i){case`grove`:d.rod([0,0,0],[0,.67,0],.3,7684392,.2),d.repeat(5+r,e=>{let t=.5+e%2*.21;d.rod([0,.12,0],[0,t,.53],.11,9983016,.062),d.rod([0,t,.53],[.07,t+.28,.72],.092,0xf2e382,0),Ml(d,0,t,.55,.305,.27,2065738,8312890)}),Ml(d,0,.9,0,.43,.48,5352732,s),f.repeat(3,()=>Ml(f,0,.64,.44,.122,.21,0xf03c58,El(0xff6264)));break;case`gale`:d.rod([0,0,0],[0,.61,0],.17,0xb6e2fd,.1),d.repeat(3,()=>d.rod([0,.08,.42],[.36,.64,.4],.11,o,.04)),f.repeat(3+r,()=>{f.rod([0,0,.14],[.1,0,.58],.082,l,.032),Pl(f,.19,.21,.88,.22,o,c)}),Ml(f,0,0,0,.27,.28,o,El(kl));break;case`bell`:for(let e of[-1,1])d.rod([e*.54,-.04,0],[e*.54,1.03,0],.115,a,.093,6);d.box([0,1.06,0],[1.52,.15,.27],Dl),d.box([0,1.19,0],[1.14,.16,.37],a),Ml(d,0,1.33,0,.185,.22,l,c),f.profile(12,[[0,0],[.19,-.08,Dl],[.35,-.25,0xffde54],[.4,-.57,0xe4861f],[.53,-.69,Dl],[.55,-.78,c],[0,-.78,Al]]),f.rod([0,-.63,0],[0,-.91,0],.11,Ol,.124),Nl(f,.38,-.43,.038,a);break;case`tide`:d.profile(9,[[.25,0],[.7,.34,2256877],[.72,.45,0x9edaff],[0,.45,c]]),d.repeat(3,()=>{d.rod([0,.2,.34],[.18,.75,.55],.14,2792434,.086),d.rod([.18,.75,.55],[.4,.9,.29],.108,8186623,.028)}),Ml(f,0,.84,0,.42,.55,1670399,El(6612991)),f.repeat(5,()=>Ml(f,0,.68,.54,.084,.12,kl,c));break;case`wisp`:d.repeat(4,()=>d.rod([0,0,.47],[0,.95,.47],.064,l,.064),Sl/4),d.profile(8,[[.52,.88],[.65,1,l],[.52,1.1,a],[.15,1.32,o],[0,1.5,Dl]]),Ml(f,0,.41,0,.334,.44,El(3336874),El(kl)),f.repeat(3,()=>Ml(f,0,.32,.68,.11,.19,o,c));break;case`lotus`:d.repeat(7,()=>Pl(d,0,.49,.86,.3,0xb82482,0xff82bc)),f.repeat(6,()=>Pl(f,0,.86,.52,.265,0xff65bc,0xffc6df)),Ml(f,0,.66,0,.32,.47,Dl,El(0xffea81));break;case`phoenix`:d.rod([0,0,0],[0,.6,0],.24,0xdd3619,.32),Ml(d,0,.85,.08,.32,.39,0xff590a,s),d.rod([0,.91,.19],[0,.78,.62],.142,Dl,0);for(let e of[-1,1]){d.box([e*.145,.94,.31],[.075,.072,.08],El(kl));for(let t=0;t<4;t++){let n=[e*.08,.2,.03],r=[e*(.95-t*.115),1.15-t*.19,-.27-t*.075];f.rod(n,r,.17,t%2?0xffbe29:o,.01,5),f.rod([e*.27,.52,-.04],[r[0],r[1]+.14,r[2]],.066,c,0,4)}}break;case`void`:d.repeat(4,()=>{d.rod([0,0,.38],[0,.34,.72],.17,o,.13,5),d.rod([0,.34,.72],[0,.9,.77],.135,a,0,5),Ml(d,0,.56,.73,.105,.17,l,c)}),Ml(f,0,0,0,.44,.48,1313062,4200043),Nl(f,.49,0,.058,c),f.at([0,0,0],[.8,0,.4],()=>Nl(f,.62,0,.034,El(0xfc78f1)))}u.addTo(n,`sanctum`);let h=d.addTo(n,i),g=f.addTo(n,`focus`);return n.userData.muzzleY=p+.76,(e,t,n)=>{let r=wl(n*Sl),a=wl(e*3);switch(h.position.y=g.position.y=p,h.rotation.y=g.rotation.y=t,i){case`grove`:g.rotation.y=e*.7,h.scale.y=1+.06*a+.2*r;break;case`gale`:g.position.y+=.72,g.rotation.z=.32,g.rotation.y=e*2.2+n*2;break;case`bell`:g.position.y+=1.02,g.rotation.z=wl(e*2)*.12+wl(8*n)*.68*n;break;case`tide`:h.rotation.y=e*1.4,g.rotation.y=-e,g.position.y+=.11*a+.3*r;break;case`wisp`:h.rotation.y=.5,g.rotation.y=e*1.9,g.position.y+=.12*a,g.scale.setScalar(1+.38*r);break;case`lotus`:h.rotation.y=e*.39,g.rotation.y=-e*.68,g.scale.y=1+.2*a+.4*r;break;case`phoenix`:h.position.y+=.09*a,g.position.y=h.position.y,g.scale.y=.94+.36*wl(e*5)+.47*r,g.scale.x=1.12+.11*Tl(e*5);break;case`void`:g.position.y+=.78+.075*a,g.rotation.x=e*.9,g.rotation.y=-e*1.3,g.scale.setScalar(1+.35*r)}}}var Il={archer:[`volley`,`sight`],cannon:[`shower`,`wave`],frost:[`snow`,`fang`],storm:[`bolt`,`flare`],venom:[`swarm`,`drop`],solar:[`sun`,`blade`],quake:[`shower`,`caldera`],rune:[`charm`,`sight`],prism:[`rainbow`,`spear`],chrono:[`clock`,`hourglass`],moon:[`coins`,`twins`],salute:[`stars`,`flare`],grove:[`leaves`,`fang`],gale:[`blades`,`spiral`],bell:[`chimes`,`wave`],tide:[`foam`,`breaker`],wisp:[`comets`,`volley`],lotus:[`leaves`,`drop`],phoenix:[`feathers`,`sun`],void:[`horizon`,`twins`]};function Ll(e,t,n,r,i,a){let o=new e,s=El(r),c=Il[a][i-1],l=c===`twins`?2:3+n%4,u=.7+n*.053,d=El(i===1?0xffdc58:9437183),f=(e,t,n,r,i=s,a=.031)=>o.rod([e,t,.84],[n,r,.84],a,i,a*.68,4);o.repeat(l,e=>{let t=e%2*.14;switch(c){case`volley`:case`spear`:case`blade`:f(-.22,-.12,.14,.18,d),o.rod([.06,.12,.84],[.28,.3,.84],c===`blade`?.12:.087,s,0,4),c===`spear`&&f(-.05,.13,.11,-.02,d);break;case`sight`:case`charm`:case`hourglass`:for(let e of[-1,1]){let t=c===`hourglass`?.17:0;f(e*.16,t,0,.2,d),f(e*.16,-t,0,-.2)}c===`sight`&&f(-.24,0,.24,0);break;case`shower`:case`swarm`:case`foam`:Ml(o,0,t,.84,.108,.115,s,d),Ml(o,.13,t+.17,.8,.056,.074,d,s),c===`foam`&&Ml(o,-.14,t+.12,.76,.072,.082,El(kl),d);break;case`wave`:case`breaker`:case`chimes`:o.at([0,.11,.84],[Sl/2,0,0],()=>Nl(o,.165,0,.022,s,8)),c===`chimes`?(f(0,.11,0,.32,d),Ml(o,0,.04,.84,.056,.07,d,s)):f(-.11,-.03,.15,.18,d);break;case`snow`:case`sun`:case`flare`:case`stars`:for(let e=0;e<3;e++){let n=e*Sl/3;f(-.17*Tl(n),t-.17*wl(n),.17*Tl(n),t+.17*wl(n),e===0?d:s,.024)}c!==`snow`&&Ml(o,0,t,.84,.085,.11,d,El(kl)),c===`flare`&&f(0,.06,0,.39,d,.05);break;case`bolt`:f(-.085,.22,.04,.03),f(.04,.03,-.085,.03,d),f(-.085,.03,.09,-.23);break;case`clock`:case`coins`:case`horizon`:case`twins`:o.at([0,.05,.87],[Sl/2,0,0],()=>Nl(o,.174,0,.029,d,10)),c===`clock`?(f(0,.05,.104,.05),f(0,.05,0,.204)):c===`twins`?Ml(o,0,.04,.87,.13,.15,s,El(kl)):Ml(o,0,.04,.87,.119,.119,c===`coins`?d:Al,s);break;case`leaves`:case`feathers`:case`blades`:o.at([-.1,-.12,.84],[0,0,-.52],()=>Ml(o,0,.18,0,.11,.275,s,d)),c===`feathers`&&f(-.19,-.08,.01,.32,El(kl));break;case`comets`:case`rainbow`:case`spiral`:Ml(o,0,t,.84,.11,.16,c===`rainbow`?El([0xff7777,0xffce38,4784042,7379967,0xeb73ff][e%5]):d,s),o.rod([0,t,.84],[-.48,t-.13,.72],.054,s,0,4);break;case`caldera`:case`drop`:case`fang`:o.rod([0,0,.79],[0,.44,.95],.119,s,0,5),c===`drop`?Ml(o,0,.01,.81,.091,.13,d,s):f(-.1,0,.1,0,d)}}),[`horizon`,`spiral`,`caldera`].includes(c)&&Nl(o,.82,0,.023,s);let p=o.addTo(t,`specialization`);return(e,t)=>{let n=e*u;i===1?(p.position.y=1.8+.24*wl(n*2)+.41*t,p.rotation.y=n+t*.65,p.rotation.z=(c===`horizon`?.49:.19)*wl(n),c===`clock`&&(p.rotation.y=-n),p.scale.setScalar(1+.1*wl(n*3)+t*.18)):(p.position.y=.36+1.21*(.5-.5*Tl(2*n))+.47*t,p.rotation.y=c===`spiral`?-n*2:-n*.5,c===`twins`&&(p.rotation.x=.49*wl(1.8*n)),p.scale.setScalar(.94+.13*Tl(2*n)+.22*t))}}var Rl=[[`ice`,`#74edff`,`#305cb0`,180,e(`Инея`,`Rime`),e(`Ледяной плен`,`Deep freeze`),e(`Замораживает ближайшую башню на 3 с.`,`Freezes the nearest tower for 3s.`),e(`Прикройте первую башню второй на том же повороте.`,`Cover the first tower with a second one on the same bend.`)],[`ruin`,`#ffad51`,`#9c3924`,120,e(`Громолом`,`Rampart Breaker`),e(`Обвал`,`Demolition`),e(`Разбивает самую дорогую башню. За 2 с она отстроится сама.`,`Smashes your costliest tower. It rebuilds itself in 2s.`),e(`Распределите улучшения. Обломки сохраняют все уровни.`,`Spread upgrades around. The ruins keep all upgrades.`)],[`time`,`#d2a3ff`,`#6441b3`,240,e(`Орион`,`Orion`),e(`Пески времени`,`Sands of time`),e(`На 4 с вдвое замедляет перезарядку башен и метеора.`,`Halves tower and meteor recharge for 4s.`),e(`Запустите метеор до удара и замедлите отряд льдом.`,`Cast early and slow the column with frost.`)],[`venom`,`#c4ff55`,`#37842e`,300,e(`Морница`,`Blight`),e(`Ядовитая мгла`,`Toxic fog`),e(`На 5 с отравляет башни вокруг цели. Они теряют дальность и скорость.`,`Poisons towers around the target for 5s, reducing range and fire rate.`),e(`Оставляйте больше трёх клеток между огневыми точками.`,`Leave more than three spaces between towers.`)],[`aegis`,`#ffe77b`,`#a16e2a`,300,e(`Аурей`,`Aureus`),e(`Золотой щит`,`Gilded shield`),e(`На 5 с создаёт щит на 8% здоровья.`,`Gains an 8% health shield for 5s.`),e(`Прямое попадание метеора пробивает щит.`,`Hit the shield with a meteor to break it.`)],[`rush`,`#ff7459`,`#b12930`,180,e(`Огнегрив`,`Embermane`),e(`Рывок`,`Charge`),e(`На 3 с ускоряется вдвое.`,`Doubles speed for 3s.`),e(`Ставьте ледяные башни дальше по дороге.`,`Set frost towers further down the road.`)],[`storm`,`#8daaff`,`#373ba5`,180,e(`Грозовей`,`Thunderwing`),e(`Цепная молния`,`Chain lightning`),e(`По очереди глушит три ближайшие башни на секунду каждую.`,`Stuns the three closest towers in turn for 1s each.`),e(`Дальнобойные башни на второй линии стреляют без помех.`,`Cover the front with long-range towers from the rear.`)],[`mist`,`#98ffe3`,`#276581`,300,e(`Мглистый`,`The Veiled`),e(`Мираж`,`Mirage`),e(`На 5 с сокращает дальность башен с радиусом от 4 на треть.`,`Cuts range by a third for 5s on towers with range 4 or more.`),e(`Поставьте башни ближнего боя у дороги.`,`Build short-range towers beside the road.`)],[`bloom`,`#ff9bac`,`#b3366c`,72,e(`Шиповница`,`Briarheart`),e(`Цветение`,`Bloom`),e(`Исцеляет свиту в радиусе 5 на 25% здоровья.`,`Heals escorts within 5 spaces for 25% health.`),e(`Добивайте раненых залпом до цветения.`,`Finish wounded enemies with a volley before the bloom.`)],[`gravity`,`#9bbaff`,`#4b2587`,150,e(`Нокс`,`Nox`),e(`Сингулярность`,`Singularity`),e(`На 2,5 с останавливает обычные снаряды в полёте.`,`Suspends ordinary projectiles in mid-air for 2.5s.`),e(`Молнии, лучи и метеор проходят сквозь поле.`,`Lightning, beams and meteors pierce the field.`)],[`shell`,`#ffc588`,`#ac5228`,240,e(`Кремень`,`Flint`),e(`Каменная кожа`,`Stone hide`),e(`На 4 с вдвое ослабляет удары слабее 80.`,`Halves hits under 80 damage for 4s.`),e(`Используйте мощные одиночные удары пушек.`,`Use high-damage cannon strikes.`)],[`silence`,`#ff82f6`,`#88368f`,240,e(`Безмолвная`,`Hush`),e(`Печать тишины`,`Mute`),e(`Запрещает призывать метеор на 4 с.`,`Seals the meteor for 4s.`),e(`Запустите метеор, пока заполняется шкала атаки.`,`Launch the meteor while the attack bar fills.`)],[`purge`,`#e3feff`,`#397798`,240,e(`Белый вихрь`,`White Gale`),e(`Очищение`,`Cleanse`),e(`Сбрасывает яд, метки и лёд. На 4 с защищён от замедления.`,`Clears poison, marks and frost. Resists slows for 4s.`),e(`Наложите новую метку сразу после очищения.`,`Mark the boss again just after the cleanse.`)],[`blink`,`#e285ff`,`#632f94`,60,e(`Скиталец`,`Riftwalker`),e(`Разлом`,`Rift`),e(`Перемещается на 2,5 клетки вперёд.`,`Blinks 2.5 spaces down the road.`),e(`Цельтесь за разлом или дождитесь появления.`,`Aim beyond the rift or wait for the landing.`)],[`pack`,`#ffe471`,`#a76614`,240,e(`Рог Зари`,`Dawnhorn`),e(`Боевой клич`,`Rally`),e(`На 4 с ускоряет свиту в радиусе 5 на 40%.`,`Speeds up escorts within 5 spaces by 40% for 4s.`),e(`Замедлите передний край колонны массовым льдом.`,`Use area frost on the front of the column.`)],[`drain`,`#ff627d`,`#881938`,90,e(`Алый князь`,`Crimson Prince`),e(`Жатва`,`Harvest`),e(`Похищает у свиты до 6% своего здоровья.`,`Drains escorts to regain up to 6% health.`),e(`Уничтожьте свиту до жатвы.`,`Destroy the escorts before the harvest.`)],[`night`,`#a499ff`,`#443478`,180,e(`Сумеречник`,`Nightfall`),e(`Затмение`,`Eclipse`),e(`Гасит башни через одну на 3 с. Стороны чередуются.`,`Shuts down every other pad for 3s, alternating sides.`),e(`Стройте на соседних площадках. Следите за метками.`,`Build on consecutive pads. Watch the marks.`)],[`thief`,`#ffd73c`,`#975624`,90,e(`Скупец`,`The Hoarder`),e(`Дань`,`Tribute`),e(`Забирает до 40 монет за удар. Возвращает всё при гибели.`,`Steals up to 40 gold per strike. Drops the hoard on defeat.`),e(`Потратьте золото на улучшения до удара.`,`Spend gold on upgrades before the strike.`)],[`roots`,`#75ff93`,`#31724c`,270,e(`Корнедуб`,`Elder Oak`),e(`Живые корни`,`Root wave`),e(`Пускает кольцо корней, оплетающее башни на пути.`,`Sends out a ring of roots that binds towers in its path.`),e(`Разместите башни на разном расстоянии от цели.`,`Place towers at different distances from the target.`)],[`void`,`#ff79c2`,`#612557`,300,e(`Пожиратель звёзд`,`Star Eater`),e(`Чёрное солнце`,`Dark sun`),e(`На 5 с поглощает 10% урона за каждую башню III рядом, до 60%.`,`Absorbs 10% damage per nearby tier III tower for 5s, up to 60%.`),e(`Разнесите башни III и пробивайте тьму метеором.`,`Space out tier III towers and pierce the darkness with meteors.`)]].map(([e,t,n,r,i,a,o,s],c)=>({id:e,color:t,metal:n,duration:r,name:i,skill:a,effect:o,tip:s,index:c,map:(c+1)*5})),zl=e=>(e+1)%5==0?Rl[(e+1)/5-1]:null;function Bl(e){return e.gold+=75,{enemy:e,age:0,next:24,warning:0,active:0,targets:[],casts:0,blocked:0,shield:0,stash:0,x:e.x,z:e.z}}var Vl=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Hl=(e,t)=>t!==e.enemy&&t.hp>0&&Vl(t,e.enemy)<=5;function Ul(e,t){let n=[...e.towers].sort((e,n)=>Vl(e,t.enemy)-Vl(n,t.enemy)),r=e.rival.id;r===`ruin`&&n.sort((e,t)=>t.spent-e.spent);let i=[`roots`,`venom`].includes(r)?n[0]??t.enemy:t.enemy;t.x=i.x,t.z=i.z;let a={venom:e=>Vl(e,t)<=3,night:e=>e.id%2==t.casts%2,mist:e=>e.range>=4,time:()=>!0,void:e=>e.lvl===3&&Vl(e,t.enemy)<=5,roots:e=>Vl(e,t)<=9}[r];t.targets=(a?n.filter(a):n.slice(0,r===`storm`?3:+!![`ruin`,`ice`].includes(r))).map(e=>e.id)}function Wl(e,t){let n=t.enemy;t.active=e.rival.duration;let r=e.rival.id;r===`aegis`&&(t.shield=Math.ceil(n.max*.08)),r===`purge`&&(n.poison=n.slow=n.deep=n.mark=0),r===`blink`&&(t.x=n.x,t.z=n.z,n.d+=Math.max(0,Math.min(2.5,e.road.len-3-n.d)),[n.x,n.z]=e.road.at(n.d));let i=0;if(r===`thief`&&(i=Math.min(40,e.gold),t.stash+=i,e.gold-=i),r===`bloom`||r===`drain`){let i=Math.min(n.max-n.hp,n.max*.06);for(let a of e.enemies)if(Hl(t,a)){if(r===`bloom`)a.hp=Math.min(a.max,a.hp+a.max*.25);else{let e=Math.min(i,a.hp*.4);a.hp-=e,n.hp=Math.min(n.max,n.hp+e),i-=e}}}e.emit(`rivalStrike`,{...t,taken:i})}function Gl(e){let t=e.duel;t.age++,t.active&&!--t.active&&(t.shield=0),t.warning?--t.warning||Wl(e,t):t.age>=t.next&&(Ul(e,t),t.warning=180,t.casts++,t.next=t.age+(e.drill?492:570),e.emit(`rivalWarn`,t))}function Kl(e){let t=e.duel;return!t?.warning||e.phase!==`wave`?!1:(t.warning=0,t.blocked++,e.gold+=25,e.emit(`ward`,t),!0)}function ql(e,t){let n=e.duel;if(!n?.active)return 1;let r=n.targets.indexOf(t.id);if(r<0)return 1;let i=e.rival.duration-n.active;switch(e.rival.id){case`time`:return .5;case`venom`:return .6;case`storm`:return Math.floor(i/60)===r?0:1;case`roots`:return Math.abs(Vl(t,n)-i/30)<1.3?0:1;case`ice`:case`ruin`:case`night`:return 0;default:return 1}}function Jl(e,t){return!e.duel?.active||!e.duel.targets.includes(t.id)?1:e.rival.id===`mist`?2/3:e.rival.id===`venom`?.72:1}function Yl(e,t){let n=e.duel;return n?.active?e.rival.id===`rush`&&n.enemy===t?2:e.rival.id===`pack`&&Hl(n,t)?1.4:1:1}function Xl(e,t,n){let r=e.duel;if(!r.active)return t;if(r.shield){n&&(r.shield=0);let e=Math.min(r.shield,t);return r.shield-=e,r.shield||(r.active=0),t-e}return!n&&e.rival.id===`shell`&&t<80?t/2:!n&&e.rival.id===`void`?t*(1-.1*Math.min(6,r.targets.length)):t}var Zl=[`f b h fb hb fh bf hf bh bfh`,`dh df hd db dhr fd drh hdf bdh dhbf`,`ib if ih fi ibf hi idi bif ihd ibhf`,`rh rf rr rb hrh frb rfh brf rbf rhbf`,`bd bi ba ab dbi bfa ibd bad adb babi`,`sh sb sf hs shb bsis fsb shf hsb sbsh`,`ah ad ar ha abh dah abhf raah habd aabh`,`mf ms mi fm mbi sifm mhs ims fmi mfsm`,`bim hdsa sbr ifm ahd rmi bsf mhb abi msab`,`ahsm bids hdfs ibim rahb habs sbmf mrih abhs bismha`],Ql={f:[e(`Туман`,`Fog`),e(`Радиус башен −20%`,`Tower range −20%`)],b:[e(`Обвал`,`Rockslide`),e(`Поломка башни до конца обвала`,`A tower is disabled until the rocks clear`)],h:[e(`Попутный ветер`,`Tailwind`),e(`Скорость врагов +25%`,`Enemy speed +25%`)],d:[e(`Песчаная буря`,`Sandstorm`),e(`Перезарядка башен медленнее на 30%`,`Towers reload 30% more slowly`)],i:[e(`Метель`,`Blizzard`),e(`Крайние башни обледенели`,`Outer towers are frozen`)],r:[e(`Цветение`,`Bloom`),e(`Враги лечатся на 2% в секунду`,`Enemies heal 2% per second`)],a:[e(`Пеплопад`,`Ashfall`),e(`Урон башен −25%`,`Tower damage −25%`)],s:[e(`Гроза`,`Thunderstorm`),e(`Молния отключает две башни`,`Lightning disables two towers`)],m:[e(`Безлунье`,`Moonless Night`),e(`Враги не поддаются замедлению`,`Enemies are immune to slows`)]};function $l(e,t){let n=e.index,r=n%10,i=Zl[e.chapter].split(` `)[r],a=n<30?3:n<70?2:1;if(t<2||t<e.baseWaves&&(e.baseWaves-t)%a)return null;let o=i[(t<e.baseWaves?Math.floor((e.baseWaves-t)/a):t-e.baseWaves+Math.floor((e.baseWaves-2)/a)+1)%i.length],[s,c]=Ql[o],l=60*(4+(r*3+t*2+e.chapter)%6);return{code:o,name:s,description:c,start:l,end:l+60*(3+Math.floor(n/25)+Number(t===e.waves)),seed:n*17+t*7}}function eu(e,t,n){if(!n||!t.length)return!1;if(n.code===`i`)return Math.abs(e.x)>5;let r=n.code===`b`?1:n.code===`s`?2:0;return r&&(t.indexOf(e)+n.seed)%t.length<r}function tu(e,t){let n=e.index,r=t-e.baseWaves,i=[`rrgrm`,`gmgmr`,`ggmgg`,`mrmrr`,`mgrgg`,`rrmrm`,`mggrm`,`mrmgg`,`ggmrr`,`grmrm`][n%10],a={r:`runner`,g:`guard`,m:`mage`},o=Array.from({length:3+e.chapter+r},(e,t)=>a[i[(t+r)%5]]);return n>=50&&t===e.waves&&o.push(`boss`),n>=90&&r>=2&&o.splice(2,0,`boss`),o}var nu={reserve_100:100,reserve_500:500,reserve_1500:1500,reserve_4000:4e3},ru=e=>Object.hasOwn(nu,e)?nu[e]:0,iu=[`no_ads`,`royal_treasury`,...Object.keys(nu)];[...iu],Object.freeze({campaign_pass:999,tower_pass:599,no_ads:105,royal_treasury:70,reserve_100:7,reserve_500:28,reserve_1500:63,reserve_4000:140});var au=Date.parse(`2026-12-12T00:00:00+03:00`),ou=Date.parse(`2027-01-01T00:00:00+03:00`);function su(e){return e>=au&&e<ou}function cu(e){if(e?.vkEmbedded)return!1;let t;try{t=e?.serverTime?.()}catch{}return su(Number.isFinite(t)?t:Date.now())}var lu=(e,t)=>t?e*4/5:e,uu={no_ads:150,royal_treasury:100,reserve_100:10,reserve_500:40,reserve_1500:95,reserve_4000:230};function du(e){return Object.hasOwn(uu,e.id)&&e.priceCurrencyCode===`YAN`&&Number(e.priceValue)===lu(uu[e.id],!0)}function fu(e){return e.length===iu.length&&iu.every(t=>e.some(e=>e.id===t&&du(e)))}var pu=[[e(`Изумрудный лес`,`Emerald Forest`),0,[[-10.1,1.45],[-6.6,1.45],[-6.6,-4.2],[-1,-4.2],[-1,3.7],[4.85,3.7],[4.85,-2],[10,-2]],[[-8.8,-1.3],[-6.15,3.85],[-4.35,-1.95],[-3.2,1.4],[1.2,-3.3],[1.35,1.4],[4,-4.55],[6.9,2.35]],[[2,`archer`],[5,`cannon`]]],[e(`Янтарная долина`,`Amber Valley`),1,[[-10,-2.3],[-7,-2.3],[-7,3.6],[-2.8,3.6],[-2.8,-3.7],[2.3,-3.7],[2.3,.9],[6,.9],[6,3.6],[10,3.6]],[[-9,.3],[-5,-.55],[-4.9,-4.35],[-.6,2.75],[-.2,-1.45],[4.4,-2.4],[3.9,3.15],[8,-1]],[[1,`archer`]]],[e(`Синий перевал`,`Blue Pass`),2,[[-10,3.3],[-5.9,3.3],[-5.9,-3.6],[.5,-3.6],[.5,0],[-2.1,0],[-2.1,3.65],[5.45,3.65],[5.45,-2.65],[10,-2.65]],[[-8,1],[-8,-3.25],[-3.75,-1.7],[-4,1.85],[.3,1.85],[2.7,-2.75],[3.4,1.1],[7.55,2.1]],[[3,`frost`]]],[e(`Цветущий сад`,`Blooming Garden`),3,[[-10,-2.7],[-6,-2.7],[-6,.6],[-2.05,.6],[-2.05,3.8],[3.35,3.8],[3.35,-.3],[.45,-.3],[.45,-4.1],[6.1,-4.1],[6.1,1.35],[10,1.35]],[[-8.2,-.45],[-4,-1.95],[-4.5,2.8],[-1.85,-2.85],[.75,1.75],[3.55,-2.25],[5.65,3.55],[8.4,-2.65]],[[4,`cannon`]]],[e(`Сумрачный бор`,`Twilight Pines`),4,[[-10,1],[-7.25,1],[-7.25,-4.05],[-3.35,-4.05],[-3.35,3.85],[.7,3.85],[.7,-3.4],[4.9,-3.4],[4.9,2.8],[10,2.8]],[[-5.25,-1.25],[-5.35,3],[-1.45,1.35],[-1.25,-3.8],[2.7,-.8],[2.8,3.4],[7,-2.8],[7.16,.1]],[[2,`storm`]]],[e(`Золотая река`,`Golden River`),1,[[-10,-3.5],[-5.85,-3.5],[-5.85,3.6],[.5,3.6],[.5,-.25],[-2.25,-.25],[-2.25,-4.4],[4.85,-4.4],[4.85,1.85],[10,1.85]],[[-8.25,1.2],[-4.05,-2],[-3.5,1.7],[.15,-2.5],[2.75,.2],[2.55,3.8],[6.9,-2.4],[7.3,4]],[[1,`archer`]]],[e(`Ледяная гряда`,`Frost Ridge`),2,[[-10,2.7],[-7.3,2.7],[-7.3,-1],[-4,-1],[-4,-4.05],[1.05,-4.05],[1.05,.1],[-2.7,.1],[-2.7,3.95],[5.5,3.95],[5.5,-2],[10,-2]],[[-8.9,-2.6],[-5.2,2.1],[-6.3,-3.6],[-1.45,-1.95],[.25,1.95],[3.4,-3.6],[3.4,1.65],[7.7,1.25]],[[6,`frost`]]],[e(`Алые холмы`,`Scarlet Hills`),3,[[-10,-1],[-7.2,-1],[-7.2,3.65],[-2.5,3.65],[-2.5,-3.9],[4.15,-3.9],[4.15,-.35],[.85,-.35],[.85,3.5],[6.25,3.5],[6.25,.3],[10,.3]],[[-9,1.75],[-4.95,1.55],[-4.8,-2.35],[-.8,.3],[1,-2.15],[3.55,1.55],[6.5,-3.1],[8.35,3]],[[4,`cannon`]]],[e(`Каменный лабиринт`,`Stone Maze`),0,[[-10,3.1],[-6.55,3.1],[-6.55,-4.35],[-2.7,-4.35],[-2.7,1.05],[1.35,1.05],[1.35,-4.35],[5.65,-4.35],[5.65,4],[8.3,4],[8.3,-1],[10.5,-1]],[[-8.75,-1.7],[-4.65,-2],[-4.5,1.4],[-.6,-2.35],[-.5,3.3],[3.55,-2.25],[3.5,2.65],[8,-4.2]],[[3,`storm`]]],[e(`Дозор сумерек`,`Dusk Watch`),4,[[-10,-2],[-6.9,-2],[-6.9,3.65],[-2.85,3.65],[-2.85,-4.2],[1.15,-4.2],[1.15,3.65],[5.4,3.65],[5.4,-2.6],[10,-2.6]],[[-9,.8],[-4.9,-1.55],[-4.85,1.6],[-.85,-2],[-.85,2.3],[3.25,-1.65],[3.3,1.7],[7.75,1.35]],[[4,`archer`]]]].map(([e,t,n,r,i],a)=>({name:e,theme:t,path:n,pads:r,built:i,index:a,waves:5+Math.floor(a/3)}));function mu(e){let t=[e[0]],n=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n];for(let r=1;r<e.length-1;r++){let i=e[r],a=e=>n(i,e,Math.min(.49,1.42/Math.hypot(e[0]-i[0],e[1]-i[1]))),o=a(e[r-1]),s=a(e[r+1]);for(let e=0;e<=18;e++){let r=e/18;t.push(n(n(o,i,r),n(i,s,r),r))}}t.push(e.at(-1));let r=0,i=t.map(([e,n],i)=>i?r+=Math.hypot(t[i-1][0]-e,t[i-1][1]-n):0);function a(e){e=Math.max(0,Math.min(r,e));let a=0,o=t.length-1;for(;o-a>1;){let t=o+a>>1;i[t]<e?a=t:o=t}return n(t[a],t[o],(e-i[a])/(i[o]-i[a]))}let o;return{at:a,len:r,distance:(e,t)=>{o??=Array.from({length:Math.ceil(r*6)+1},(e,t)=>a(t/6));let n=1/0;for(let[r,i]of o)n=Math.min(n,(e-r)**2+(t-i)**2);return Math.sqrt(n)}}}var hu=[{path:[[-10.86,-.87],[-7.91,-.87],[-7.91,-4.44],[-1.49,-4.35],[-1.49,-1.68],[-5.11,-1.29],[-5.11,3.85],[5.27,4.08],[5.27,.9],[1.36,.84],[1.36,-3.97],[10.87,-3.97]],pads:[[-9.28,-4.94],[-7.74,1.5],[-6.28,-1.88],[-5.73,5.08],[-2.63,.59],[-.03,1.97],[0,-4.88],[5.79,-1.5],[7.35,5.02]]},{path:[[-10.93,3.35],[-7.36,3.35],[-7.36,-3.23],[-5.15,-3.88],[-3.22,-3.23],[-3.22,3.38],[1.16,3.38],[1.16,-3.57],[3.36,-4.28],[5.86,-3.57],[5.86,2.66],[10.93,2.66]],pads:[[-9.36,-.18],[-5.74,3.8],[-5.21,-1.62],[-1.15,.88],[-1.06,-4.21],[3.02,-1.63],[3.53,3.87],[7.71,-4.62],[7.76,.35]]},{path:[[-10.99,3.93],[4.32,3.93],[4.32,.25],[-7.45,.38],[-7.45,-3.88],[5.78,-3.82],[5.78,-1.91],[10.99,-1.91]],pads:[[-9.41,-4.99],[-8.37,1.94],[-4.22,-1.53],[-3.66,1.98],[-.63,-2.08],[1.98,2.02],[3.49,-1.98],[7.67,-4.98],[7.68,.55]]},{path:[[-11.05,-2.56],[-7.44,-2.56],[-6.26,.37],[-7.44,3.66],[-2.93,3.66],[-2.93,-4.24],[1.24,-4.24],[2.42,.33],[1.24,3.27],[5.93,3.27],[5.93,-3.26],[11.05,-3.26]],pads:[[-9.53,.29],[-7.38,-4.79],[-4.84,-2.17],[-4.81,1.32],[-.73,-2.27],[-.12,3.7],[4.04,.26],[4.08,-4.7],[7.64,3.8]]},{path:[[-11.11,0],[-7.18,0],[-7.18,4.32],[-.64,3.93],[-.64,-.87],[-4.12,-1.25],[-4.12,-3.86],[4.18,-3.97],[4.18,.02],[1.93,.07],[1.93,4.01],[5.94,4.05],[5.94,1.93],[11.11,1.93]],pads:[[-9.59,3.37],[-9.08,-2.59],[-5.41,-1.02],[-3.82,1.9],[.81,-2.02],[.83,4.93],[4.45,1.86],[6.59,-4.05],[7.57,4.46]]},{path:[[-11.17,3.55],[-7.52,3.55],[-7.52,-4.1],[-3.99,-4.1],[-3.99,-1.23],[-2.42,-1.23],[-2.42,4.02],[1.31,4.02],[1.31,-4.06],[6,-4.06],[6,1.83],[11.17,1.83]],pads:[[-9.68,.27],[-9.63,-4.35],[-5.53,-.72],[-5.42,4.68],[-1.25,-3.34],[2.82,4.78],[3.38,-.81],[8.06,4.2],[8.09,-1.35]]},{path:[[-11.23,3.67],[-7.63,3.67],[-7.63,-3.84],[6.24,-4.23],[6.24,-.81],[-4.52,-1.06],[-4.52,3.84],[.91,3.58],[.91,1.5],[11.23,1.5]],pads:[[-9.66,-3.64],[-9.61,.83],[-6.05,4.91],[-5.05,-2.16],[-1.34,1.33],[1.3,4.86],[4.91,4.35],[7.99,3.88],[8.01,-5.18],[8.07,-1.17]]},{path:[[-11.3,2.74],[-7.05,2.74],[-8.15,-3.45],[-3.55,-3.45],[-2.57,3.61],[1.65,3.61],[.82,-3.4],[5.47,-3.4],[6.65,3.45],[11.3,3.45]],pads:[[-9.72,-.3],[-8.7,4.63],[-8.7,-4.8],[-5.62,2.61],[-5.05,-.9],[-1.93,-4.85],[-.92,.12],[3.23,.12],[5.88,4.63],[7.89,-3.29]]},{path:[[-11.36,-1.12],[-6.91,-1.12],[-6.91,4.11],[.11,4.19],[.11,.98],[-3.24,.72],[-3.24,-5.02],[5.72,-5.03],[5.72,-1.94],[3.08,-1.35],[3.08,.31],[5.83,.43],[5.83,3.31],[11.36,3.31]],pads:[[-9.76,1.86],[-8.76,-3.75],[-7.22,5.4],[-5.6,-1.73],[-4.13,2.35],[-1.51,-1.61],[2.14,2.31],[2.62,-3.25],[7.44,5.32],[7.94,-.23]]},{path:[[-11.42,-3.76],[-7.69,-3.76],[-7.69,3.9],[-3.32,3.9],[-3.32,-.97],[1.46,-.97],[1.46,3.45],[6.13,3.45],[6.13,-2.21],[11.42,-2.21]],pads:[[-9.85,4.66],[-9.85,-1.41],[-6.14,-4.91],[-5.61,1.07],[-1.44,2.09],[-.99,-3.44],[1.67,5.03],[3.72,.13],[7.33,4.65],[8.3,-4.88]]},{path:[[-11.48,-3.35],[-7.73,-3.35],[-6.55,.36],[-7.73,3.57],[-3.17,3.57],[-3.17,-3.46],[1.81,-3.46],[2.99,.44],[1.81,4.42],[6.16,4.42],[6.16,-3.15],[11.48,-3.15]],pads:[[-9.32,-.49],[-8.3,5.03],[-7.87,-4.92],[-5.23,-1.85],[-4.69,-4.98],[-1.59,4.54],[-.07,.11],[4.13,-1.97],[5.7,-4.48],[8.3,2.08]]},{path:[[-11.54,-2.93],[-7.77,-2.93],[-7.77,4.36],[-3.02,4.36],[-3.02,-3.35],[1.54,-3.35],[1.54,1.15],[6.19,1.15],[6.19,-2.07],[11.54,-2.07]],pads:[[-10.01,.01],[-9.43,4.58],[-9.35,-4.92],[-5.28,1.57],[-5.19,-4.39],[-1.55,4.58],[-1.02,.04],[3.64,-1.97],[6.16,3.04],[8.33,-4.45]]},{path:[[-11.6,-1.01],[-8.56,-1.01],[-8.56,-4.96],[-1.61,-4.56],[-1.61,-1.74],[-5.52,-2.02],[-5.52,4.85],[5.7,4.72],[5.7,1.17],[1.47,1.14],[1.47,-4.64],[11.6,-4.64]],pads:[[-10.06,-5.29],[-7.87,3.23],[-6.85,-2.76],[-2.21,3.14],[-.6,-5.34],[-.17,-1.85],[1.95,2.76],[3.53,-1.32],[7.61,.69],[7.71,5.28]]},{path:[[-11.66,3.97],[-7.85,3.97],[-9.03,-.37],[-7.85,-3.68],[-3.36,-3.68],[-3.36,4.25],[1.61,4.25],[.43,-.4],[1.61,-3.95],[6.26,-3.95],[6.26,2.6],[11.66,2.6]],pads:[[-10.03,-4.53],[-6.92,5.01],[-6.39,-.56],[-1.72,-4.98],[-1.16,1.07],[3.53,3.02],[3.94,-.5],[7.66,4.47],[8.12,-4.99],[8.15,-.02]]},{path:[[-11.73,-4.34],[4.44,-4.34],[4.44,-.58],[-7.66,-.45],[-7.66,4.39],[5.94,4.37],[5.94,2.11],[11.73,2.11]],pads:[[-10.11,4.7],[-6.45,-2.38],[-5.42,2.68],[-3.79,-2.42],[-.79,2.62],[-.23,-2.37],[1.78,2.17],[4.47,2.1],[6.48,-5.32],[8.09,5.16]]},{path:[[-11.79,3.13],[-7.93,3.13],[-7.93,-4.15],[-5.56,-2.11],[-3.07,-4.15],[-3.07,4.02],[1.69,4.02],[1.69,-3.64],[4.06,-1.86],[6.32,-3.64],[6.32,2.43],[11.79,2.43]],pads:[[-10.21,-2.51],[-9.57,5.01],[-5.92,-.48],[-4.48,4.89],[-1.27,-4.64],[-.82,1.5],[3.95,-.02],[7.02,-5.02],[7.45,4.4],[8.54,-.62]]},{path:[[-11.85,0],[-7.75,0],[-7.75,4.83],[-.69,4.76],[-.69,-1.24],[-4.45,-.93],[-4.45,-4.88],[4.51,-4.62],[4.51,-.07],[2.08,-.05],[2.08,4.63],[6.42,4.8],[6.42,2.26],[11.85,2.26]],pads:[[-9.72,3.11],[-9.7,-1.86],[-6.11,-5.44],[-5.56,-.41],[-2.35,2.09],[-1.39,-2.95],[1.21,-2.37],[3.76,2.02],[6.94,-4.84],[6.96,-.46],[8.58,4.63]]},{path:[[-11.91,-2.26],[-8.02,-2.26],[-8.02,3.45],[-4.13,3.45],[-4.13,1.04],[-2.56,1.04],[-2.56,-3.78],[1.76,-3.78],[1.76,4.48],[6.39,4.48],[6.39,-3.03],[11.91,-3.03]],pads:[[-10.31,-4.62],[-10.31,.9],[-5.07,-.12],[-3.02,4.95],[-.42,-.69],[2.14,-5.17],[3.83,-1.55],[4.27,1.42],[7.46,-5.06],[8.39,4.84],[8.44,-.55]]},{path:[[-11.97,-4.3],[-8.24,-4.3],[-8.24,4.96],[6.73,4.4],[6.73,1.44],[-4.87,1.08],[-4.87,-4.17],[.99,-4.17],[.99,-1.75],[11.97,-1.75]],pads:[[-10.38,-1.47],[-10.33,5.52],[-6.65,-5.47],[-6.6,-.41],[-6.09,3.04],[-2.04,-1.48],[-1.53,3],[3.15,-4.47],[7.41,.47],[7.83,5.61],[7.86,-3.97]]},{path:[[-12.03,3.33],[-7.52,3.33],[-8.68,-3.92],[-4.07,-3.92],[-2.99,4.5],[1.97,4.5],[.97,-4.43],[5.94,-4.43],[6.97,2.4],[12.03,2.4]],pads:[[-10.41,.37],[-10.29,-5.17],[-9.29,5.36],[-5.63,-1.25],[-5.1,3.28],[-1.02,-3.2],[-.49,2.4],[3.19,-1.6],[4.18,2.86],[8.34,-4.7],[8.42,4.76]]},{path:[[-12.09,1.7],[-8.49,1.7],[-8.49,-4.49],[.87,-4.76],[.87,-.44],[-5.05,-.77],[-5.05,4.62],[6.28,4.23],[6.28,1.07],[3.67,1.07],[3.67,-4.21],[12.1,-4.21]],pads:[[-10.43,-5.53],[-10.41,-1.09],[-7.34,4.47],[-6.83,1.9],[-6.81,-2.55],[-2.68,1.52],[-2.68,-2.99],[2.06,1.05],[2.56,-5.02],[5.63,-1.46],[8.23,5.4]]},{path:[[-12.16,2.45],[-7.77,2.45],[-8.59,-4.4],[-3.51,-4.4],[-2.66,4.66],[2.28,4.66],[1.37,-4.61],[5.9,-4.61],[7.14,3.11],[12.16,3.11]],pads:[[-10.53,-.71],[-9.99,5.29],[-6.32,-1.3],[-4.78,3.27],[-1.13,-3.78],[-.66,2.7],[4.06,-2.18],[4.09,1.76],[7.21,-5.24],[8.23,5.24],[8.77,.35]]},{path:[[-12.22,3.97],[-8.22,3.97],[-8.22,-4.04],[-5.76,-2.06],[-3.31,-4.04],[-3.31,4.36],[1.63,4.36],[1.63,-3.66],[4.1,-1.87],[6.56,-3.66],[6.56,2.31],[12.22,2.31]],pads:[[-10.56,-3.25],[-10.56,1.29],[-7.91,5.32],[-5.8,-.22],[-5.37,-5.26],[-1.23,-2.8],[-.65,2.33],[3.02,-5.33],[4.09,-.21],[8.75,4.79],[8.77,-.75]]},{path:[[-12.28,-3.53],[-8.27,-3.53],[-8.27,3.68],[-3.16,3.68],[-3.16,-1.14],[1.36,-1.14],[1.36,4.69],[6.59,4.69],[6.59,-1.96],[12.28,-1.96]],pads:[[-10.62,-.75],[-10.05,5.22],[-8,-5.3],[-5.83,.77],[-1.77,4.21],[-1.29,.74],[.34,-3.73],[4,2.19],[4.54,-1.82],[8.67,-4.31],[8.74,.28]]},{path:[[-12.34,1.07],[-8.98,1.07],[-8.98,4.87],[-1.69,5.22],[-1.69,1.89],[-5.8,1.74],[-5.8,-4.83],[5.98,-4.85],[5.98,-1.08],[1.54,-1.27],[1.54,4.89],[12.34,4.89]],pads:[[-8.48,-4.12],[-7.99,-.63],[-7.02,2.35],[-3.83,-.21],[-2.28,-3.16],[-.2,1.85],[-.17,4.87],[3.33,-3.1],[3.46,1.94],[8.59,-4.7],[8.61,2.41]]},{path:[[-12.4,-2.63],[-8.35,-2.63],[-8.35,4.17],[-6.47,5],[-4.75,4.17],[-4.75,-3.99],[-1.07,-3.99],[-1.07,4.36],[.81,5.23],[3.16,4.36],[3.16,-3.77],[6.65,-3.77],[6.65,2.25],[12.4,2.25]],pads:[[-10.67,4.69],[-10.21,-4.87],[-10.14,.6],[-6.55,-1.79],[-3.4,5.17],[-2.84,-.4],[1.19,1.65],[2.86,-5.41],[6.01,3.64],[8,-4.82],[9.01,-.28]]},{path:[[-12.46,-4.66],[4.83,-4.66],[4.83,-.36],[-8.33,-.87],[-8.33,4.61],[6.46,4.34],[6.46,2.27],[12.46,2.27]],pads:[[-10.72,1.74],[-10.16,5.88],[-9.68,-2.69],[-5.59,1.77],[-4.99,-2.64],[-2.94,2.24],[-1.91,-2.77],[-.28,2.37],[1.23,-2.64],[5.39,1.35],[6.95,-5.25],[9.03,4.82]]},{path:[[-12.53,3.74],[-8.43,3.74],[-7.25,-.47],[-8.43,-4.66],[-4.47,-4.66],[-4.47,3.74],[-1.02,3.74],[.16,-.4],[-1.02,-4.02],[2.89,-4.02],[2.89,3.94],[6.72,3.94],[6.72,-2.83],[12.53,-2.83]],pads:[[-10.33,-2.92],[-9.76,5.57],[-9.76,1.08],[-6.06,3.55],[-2.44,.07],[-1.99,-4.81],[-1.48,5.61],[2.65,5.68],[4.33,-4.44],[4.78,1.07],[7.9,5.57],[8.99,.07]]},{path:[[-12.59,0],[-8.28,0],[-8.28,-4.52],[-.74,-4.89],[-.74,1.02],[-4.76,1.04],[-4.76,5.03],[4.82,5.06],[4.82,.15],[2.22,-.17],[2.22,-5.15],[6.86,-4.85],[6.86,-2.28],[12.59,-2.28]],pads:[[-10.35,2.74],[-10.32,-4.81],[-7.16,.8],[-6.15,5.3],[-3.55,-1.8],[-1.97,3.2],[1.08,-5.69],[2.15,2.31],[4.8,-1.72],[5.83,5.71],[7.9,.27],[8.96,-5.19]]},{path:[[-12.65,2.83],[-8.51,2.83],[-8.51,-3.92],[-5.54,-3.92],[-5.54,-1.18],[-3.97,-1.18],[-3.97,4.72],[-.97,4.72],[-.97,-3.68],[2.54,-3.68],[2.54,-1.1],[4.11,-1.1],[4.11,4.12],[6.79,4.12],[6.79,-2.67],[12.65,-2.67]],pads:[[-10.97,.02],[-10.95,5.63],[-9.38,-5.42],[-6.16,1.1],[-5.24,5.56],[-4.17,-5.37],[.57,5.6],[1.55,.57],[2.62,-5.37],[8.79,0],[8.89,5.11],[8.91,-5.37]]},{path:[[-12.71,2.77],[-9.25,2.77],[-9.25,-4.59],[-2.74,-4.92],[-2.74,-1.26],[-6.27,-.86],[-6.27,5.09],[3.41,5.05],[3.41,1.17],[.18,1.39],[.18,-4.7],[6.7,-5.12],[6.7,0],[12.71,0]],pads:[[-10.95,-.38],[-10.45,-5.86],[-8.3,5.14],[-6.22,-2.84],[-3.71,2.13],[-1.67,-5.76],[-1.6,-.23],[.93,3.23],[2.55,-2.82],[3.66,-.37],[6.64,1.74],[8.81,-3.36]]},{path:[[-12.77,-3.96],[-8.6,-3.96],[-8.6,4.42],[-5.27,4.42],[-5.27,1.33],[-3.7,1.33],[-3.7,-4.46],[-.92,-4.46],[-.92,4.57],[2.28,4.57],[2.28,1.37],[3.85,1.37],[3.85,-4.31],[6.85,-4.31],[6.85,2.51],[12.77,2.51]],pads:[[-10.51,5.56],[-10.51,-.45],[-7.92,-5.47],[-6.8,.02],[-2.67,4.97],[.9,-2.95],[1.53,-.02],[3.04,-5.52],[3.51,5.47],[8.7,-.47],[8.71,4.48],[8.83,-5.44]]},{path:[[-12.83,-1.9],[-9.25,-1.9],[-9.25,5.37],[.95,5.05],[.95,.93],[-5.5,1.05],[-5.5,-4.93],[6.84,-4.97],[6.84,-1.51],[3.99,-1.38],[3.99,4.71],[12.83,4.71]],pads:[[-11.14,-4.36],[-11.07,1.16],[-11.02,4.71],[-7.38,-1.33],[-6.89,-5.87],[-6.31,3.08],[-2.73,-2.31],[-1.74,3.06],[2.9,-2.35],[2.91,5.61],[7.16,2.21],[7.73,-5.93]]},{path:[[-12.89,3.03],[-8.24,3.03],[-9.12,-4.93],[-5.33,-4.93],[-4.39,4.38],[-.63,4.38],[-1.7,-4.49],[2.26,-4.49],[3.35,3.92],[7.57,3.92],[6.27,-2.77],[12.89,-2.77]],pads:[[-11.13,5.49],[-10.54,.44],[-7.02,3.48],[-6.9,-2.06],[-3.35,-4.59],[-2.78,1.94],[.32,-2.62],[.9,5.38],[4.51,-1.52],[8.63,-.49],[9.13,-5.53],[9.21,4.4]]},{path:[[-12.96,4.53],[4.37,4.53],[4.37,1.71],[-8.05,1.31],[-8.05,-4.71],[-1.75,-4.55],[-1.75,-1.27],[6.93,-1.22],[6.93,-4.39],[12.96,-4.39]],pads:[[-11.11,2],[-10.2,-4.49],[-9.69,-.4],[-4.9,-1.39],[-1.25,-5.9],[.24,-2.97],[3.85,6.08],[3.96,-2.9],[5.96,2.06],[6.58,5.12],[7.59,-5.96],[9.16,-1.39]]},{path:[[-13.02,4.18],[-8.76,4.18],[-8.76,-4.17],[-4.62,-4.17],[-4.62,3.94],[-.82,3.94],[-.82,-3.87],[3.1,-3.87],[3.1,1.26],[6.99,1.26],[6.99,-2.2],[13.02,-2.2]],pads:[[-11.21,1.9],[-9.11,-5.67],[-7,4.39],[-6.59,-.54],[-2.82,1.41],[-1.93,-5.07],[-.8,5.44],[1.33,-1.15],[2.33,-5.66],[4.87,-.61],[8.99,-4.53],[9.01,-.06]]},{path:[[-13.08,-1.1],[-9.68,-1.1],[-9.68,-5.5],[-1.82,-5.19],[-1.82,-2.28],[-6.25,-1.81],[-6.25,5.08],[6.44,5.13],[6.44,1.18],[1.66,1.24],[1.66,-5.02],[13.08,-5.02]],pads:[[-11.28,1.09],[-11.21,-5.43],[-8.09,5.47],[-6.57,-3.49],[-4.49,1.44],[-.36,2.55],[-.33,-.97],[.23,-4.94],[3.34,2.99],[4.29,-1.91],[7.97,1.06],[8.95,5.46],[9.01,-2.97]]},{path:[[-13.14,-3.23],[-8.85,-3.23],[-10.03,.47],[-8.85,4.68],[-4.97,4.68],[-4.97,-4.95],[-.77,-4.95],[-1.95,.48],[-.77,4.79],[2.84,4.79],[2.84,-4.87],[7.05,-4.87],[7.05,2.05],[13.14,2.05]],pads:[[-11.37,-5.7],[-11.26,4.9],[-7.62,1.85],[-7.16,-2.19],[-3.5,5.33],[-3.08,-3.09],[.63,1.91],[1.13,-5.13],[4.76,.81],[4.84,3.79],[5.26,-2.09],[9.02,-.58],[9.47,4.4]]},{path:[[-13.2,5.04],[5.1,5.04],[5.1,.24],[-8.8,.85],[-8.8,-4.93],[6.82,-4.8],[6.82,-2.46],[13.2,-2.46]],pads:[[-11.43,-1.01],[-10.86,-5.61],[-8.75,3.39],[-6.68,-1.5],[-3.05,2.88],[-.48,-2.51],[.11,2.97],[2.61,2.94],[4.26,-2.62],[5.72,6.02],[6.23,-.6],[7.92,1.93],[8.94,-5.07]]},{path:[[-13.26,-4.41],[-8.93,-4.41],[-8.93,3.91],[-6.92,1.99],[-4.69,3.91],[-4.69,-4.69],[-.72,-4.69],[-.72,4.43],[1.29,2.26],[3.21,4.43],[3.21,-5.07],[7.12,-5.07],[7.12,3.2],[13.26,3.2]],pads:[[-11.48,-1.73],[-7.81,5.8],[-6.83,.23],[-6.24,-5.66],[-2.64,3.73],[-2.55,-1.27],[.6,5.75],[1.55,-5.21],[5.13,2.29],[5.26,-2.17],[8.38,-5.77],[8.89,5.77],[9.3,.74]]},{path:[[-13.32,-1.16],[-8.16,-1.16],[-8.16,4.16],[.13,4.76],[.13,.91],[-3.83,.82],[-3.83,-4.83],[6.76,-5.26],[6.76,-1.49],[3.63,-1.55],[3.63,.35],[6.89,.06],[6.89,3.42],[13.33,3.42]],pads:[[-10.97,1.9],[-10.91,-3.67],[-7.31,5.98],[-5.73,.95],[-4.14,-6.17],[-3.19,2.45],[-2.16,-1.06],[1.04,5.9],[1.49,-3.15],[3.63,1.86],[7.21,5.84],[7.72,-6.06],[8.85,-.14]]},{path:[[-13.39,3.44],[-9.01,3.44],[-7.83,-.44],[-9.01,-4.42],[-5.04,-4.42],[-5.04,4.42],[-.67,4.42],[.51,-.41],[-.67,-4.06],[2.94,-4.06],[2.94,3.96],[7.18,3.96],[7.18,-3.02],[13.39,-3.02]],pads:[[-11.53,5.79],[-10.5,-5.75],[-10.06,.2],[-6.9,4.2],[-2.71,-2.23],[-2.65,1.23],[-2.14,-5.33],[3.47,5.72],[3.58,-5.81],[5.06,.69],[8.74,5.67],[9.21,-5.2],[9.81,-.22]]},{path:[[-13.45,-2.84],[-9.96,-2.84],[-9.96,4.95],[-2.95,4.49],[-2.95,.95],[-6.75,.84],[-6.75,-5.11],[3.67,-5.03],[3.67,-1.11],[.2,-1.5],[.2,4.91],[7.21,5.35],[7.21,0],[13.45,0]],pads:[[-11.6,.38],[-11.56,5.87],[-8.47,-2.68],[-8,-6.23],[-6.46,2.81],[-1.78,-3.17],[-1.71,.33],[-1.14,5.91],[1.94,-3.16],[2.96,1.85],[4.97,-6.12],[6.1,-1.66],[9.71,2.88]]},{path:[[-13.51,4.64],[-9.09,4.64],[-9.09,-4.95],[-5.48,-4.95],[-5.48,-1.48],[-3.91,-1.48],[-3.91,4.15],[-.62,4.15],[-.62,-5.01],[2.59,-5.01],[2.59,-1.5],[4.16,-1.5],[4.16,4.14],[7.25,4.14],[7.25,-3.82],[13.51,-3.82]],pads:[[-11.63,-5.23],[-11.21,-1.75],[-11.12,2.61],[-5.94,1.15],[-4.81,5.73],[-3.4,-5.27],[-2.8,-2.37],[1.31,3.68],[1.35,-.74],[4.98,-2.77],[8.59,-5.84],[8.68,5.73],[9.65,-.74]]},{path:[[-13.57,-1.95],[-9.42,-1.95],[-9.42,5.28],[.97,5],[.97,.56],[-5.6,.37],[-5.6,-5.17],[6.96,-5.26],[6.96,-1.63],[4.06,-1.34],[4.06,4.84],[13.57,4.84]],pads:[[-11.63,5.86],[-11.26,-.29],[-8.04,-2.16],[-6.48,2.27],[-3.45,-2.75],[-1.78,3.32],[.23,-2.74],[2.3,-.23],[3.34,5.82],[4.4,-3.17],[6.45,1.29],[9.56,2.73],[9.57,-3.74]]},{path:[[-13.63,-3.66],[-9.65,-3.66],[-8.7,4.15],[-4.26,4.15],[-5.29,-4.05],[-1.69,-4.05],[-.46,4.33],[3.83,4.33],[2.9,-4.55],[6.84,-4.55],[7.79,2.72],[13.63,2.72]],pads:[[-11.68,-1.3],[-11.19,3.71],[-10.65,-5.92],[-7.11,1.12],[-7.03,-3.42],[-2.92,.6],[-2.33,5.62],[-1.86,-5.93],[.78,-1.82],[1.22,2.11],[5.35,-1.87],[5.91,2.07],[9.55,5.57]]},{path:[[-13.69,-4.63],[4.7,-4.63],[4.7,-1.99],[-8.66,-1.51],[-8.66,5.17],[-1.88,4.67],[-1.88,1.18],[7.45,1.09],[7.45,4.49],[13.69,4.49]],pads:[[-11.3,1.78],[-11.28,-6.33],[-10.81,-1.32],[-10.71,5.74],[-6.09,1.74],[-5.51,-6.28],[-2.95,.24],[-1.38,6.23],[-.42,-6.33],[1.67,3.29],[5.94,4.67],[6.42,-4.84],[6.44,-.76],[9.45,1.7]]},{path:[[-13.76,-2.66],[-9.26,-2.66],[-9.26,4.68],[-4.83,4.68],[-4.83,-1.33],[-1.15,-1.33],[-1.15,4.26],[3.42,4.26],[3.42,-4.53],[7.38,-4.53],[7.38,3.44],[13.76,3.44]],pads:[[-11.83,-5.49],[-11.3,.07],[-10.75,6.13],[-6.67,1.54],[-3.58,-3.86],[-3.06,2.05],[.1,6.13],[.67,1.09],[1.72,-4.97],[5.24,-.87],[5.29,4.07],[8.97,-5.86],[10.01,6.01],[10.03,.63]]},{path:[[-13.82,-1.12],[-9.84,-1.12],[-9.84,-5.39],[-1.85,-5.12],[-1.85,-1.93],[-6.35,-1.89],[-6.35,5.32],[6.55,5.42],[6.55,1.28],[1.69,1.19],[1.69,-5.14],[13.82,-5.14]],pads:[[-11.99,1.69],[-11.99,-4.39],[-9.24,.24],[-7.25,6.15],[-7.2,-2.84],[-3.55,1.14],[-.41,-1.3],[.56,2.16],[1.01,-6.34],[3.22,3.15],[3.67,-2.25],[7.92,1.19],[8.96,5.75],[9.35,-3.28]]},{path:[[-13.88,3.88],[-9.34,3.88],[-9.34,-5.22],[-7.24,-6.27],[-5.18,-5.22],[-5.18,4.64],[-1.1,4.64],[-1.1,-5.23],[1,-6.28],[3.15,-5.23],[3.15,4.72],[7.45,4.72],[7.45,-3.25],[13.88,-3.25]],pads:[[-11.92,-3.01],[-11.45,1.46],[-11.38,6.03],[-7.37,3.47],[-7.27,-2.51],[-3.71,-5.91],[-3.2,-1.92],[-3.11,1.99],[1.11,.06],[1.58,5.48],[5.13,-2.49],[5.16,2.04],[8.83,5.51],[9.92,-.39]]},{path:[[-13.94,5],[-9.75,5],[-9.75,-5.74],[7.97,-5.48],[7.97,-1.08],[-5.77,-1.5],[-5.77,4.7],[1.17,4.82],[1.17,2.04],[13.94,2.04]],pads:[[-12.08,2.54],[-12.02,-1.81],[-8.94,6.12],[-7.42,1.7],[-6.27,-2.86],[-3.78,.54],[-1.14,-3.37],[-.05,1.65],[1.49,-3.88],[4.15,4.67],[4.55,-3.46],[8.82,-6.38],[9.76,4.63],[9.88,-.95]]},{path:[[-14,-2.86],[-9.43,-2.86],[-10.61,.44],[-9.43,4.41],[-4.9,4.41],[-4.9,-4.36],[-1.05,-4.36],[-2.23,.49],[-1.05,4.85],[3.52,4.85],[3.52,-4.92],[7.51,-4.92],[7.51,3.06],[14,3.06]],pads:[[-12.04,4.98],[-12.02,-5.58],[-6.92,-4.01],[-6.81,1.48],[-3.83,5.98],[-.14,-5.59],[-.04,1.04],[.99,-1.97],[4.53,6.01],[5.54,1.04],[5.65,-2.99],[8.75,-5.96],[9.27,5.04],[9.32,.05]]},{path:[[-14.06,1.25],[-8.59,1.25],[-8.59,-4.66],[.13,-4.43],[.13,-.92],[-4.03,-.99],[-4.03,5.13],[7.11,5.15],[7.11,1.96],[3.83,2.01],[3.83,-.8],[7.25,-.11],[7.25,-3.69],[14.06,-3.69]],pads:[[-11.09,-.49],[-10.58,4.09],[-9.57,-6.47],[-6.36,2.04],[-5.37,6.11],[-5.34,-1.91],[-3.3,-6.48],[-1.7,2.6],[.85,0],[2.47,3.02],[2.9,-3.45],[7.05,6.54],[9.25,-6.43],[9.76,-1.41]]},{path:[[-14.12,-4.11],[-9.51,-4.11],[-9.51,4.95],[-7.37,2.53],[-5.25,4.95],[-5.25,-5.45],[-1,-5.45],[-1,4.46],[1.14,2.28],[3.26,4.46],[3.26,-5.12],[7.58,-5.12],[7.58,2.88],[14.12,2.88]],pads:[[-12.22,-.61],[-11.13,-6.04],[-7.48,.86],[-6.92,5.89],[-3.34,2.44],[-2.88,-3.13],[.81,.38],[1.29,-6.14],[2.35,5.87],[5.48,1.85],[5.52,-2.14],[9.12,-6.02],[9.16,4.85],[9.7,-.1]]},{path:[[-14.19,2.9],[-10.68,2.9],[-10.68,-4.52],[-3.16,-4.76],[-3.16,-1.38],[-7.24,-.81],[-7.24,5.1],[3.94,4.97],[3.94,1.04],[.21,1.6],[.21,-5.11],[7.73,-5.57],[7.73,0],[14.19,0]],pads:[[-12.25,-4.5],[-10.75,4.94],[-9.08,2.06],[-8.62,-1.48],[-5.49,-2.96],[-4.47,2.04],[-.74,-6],[.26,3.02],[2.35,-.97],[5,6.06],[5.93,.44],[6.04,-3.49],[9.64,2.52],[9.66,-3]]},{path:[[-14.25,3.07],[-9.59,3.07],[-9.59,-5.51],[-5.69,-5.51],[-5.69,-1.65],[-4.12,-1.65],[-4.12,5.16],[-.95,5.16],[-.95,-5.46],[2.9,-5.46],[2.9,-1.64],[4.47,-1.64],[4.47,5.32],[7.65,5.32],[7.65,-2.7],[14.25,-2.7]],pads:[[-12.31,.35],[-11.79,5.3],[-11.79,-5.56],[-7.65,-3.13],[-6.5,1.93],[-5.57,6.34],[-2.9,-2.56],[1.19,-2.2],[1.67,.86],[2.33,4.8],[4.4,-6.14],[5.9,-2.12],[9.52,2.87],[9.54,-4.65]]},{path:[[-14.31,1.99],[-10.1,1.99],[-10.1,-5.15],[1.04,-5.7],[1.04,-.94],[-6,-.4],[-6,5.4],[7.47,5.54],[7.47,1.76],[4.36,1.3],[4.36,-4.94],[14.31,-4.94]],pads:[[-12.38,4.5],[-12.27,-1.06],[-11.23,-6.58],[-8.72,2.49],[-7.11,-3.08],[-7.09,6.4],[-4.07,1.92],[-1.41,-3.11],[1.72,.5],[2.72,-5.48],[4.78,3.51],[6.32,-2.07],[8.47,6.46],[8.52,-6.58],[10.09,2.01]]},{path:[[-14.37,4.34],[-9.16,4.34],[-10.19,-4.67],[-5.89,-4.67],[-4.76,5.05],[-.65,5.05],[-1.32,-5.53],[2.91,-5.53],[3.68,5.24],[8.38,5.24],[7.04,-3.54],[14.37,-3.54]],pads:[[-11.81,2.25],[-11.37,-6.15],[-11.31,6.32],[-7.69,1.3],[-4.11,-4.63],[-3.04,-.74],[-2.57,2.89],[1.07,1.31],[1.09,-2.67],[1.17,6.3],[5.25,-1.2],[5.33,2.83],[6.27,-5.71],[10,-1.11],[10.43,4.29]]},{path:[[-14.43,-5.48],[4.76,-5.48],[4.76,-1.77],[-8.78,-2],[-8.78,5.66],[-1.91,5.6],[-1.91,1.29],[7.55,1.15],[7.55,5.32],[14.43,5.32]],pads:[[-11.37,1.94],[-10.94,-3.55],[-9.93,6.37],[-6.29,.37],[-6.24,3.93],[-5.17,-3.68],[-3.09,.34],[-2.64,-3.57],[-.01,-3.61],[.6,4.32],[3.12,-3.56],[4.77,3.39],[5.2,-6.67],[5.27,-.61],[9.42,3.32]]},{path:[[-14.49,-3.29],[-9.76,-3.29],[-9.76,5.23],[-5.68,5.23],[-5.68,-4.57],[-.84,-4.57],[-.84,4.67],[3.1,4.67],[3.1,-1.17],[7.78,-1.17],[7.78,3.18],[14.49,3.18]],pads:[[-12.45,-.77],[-11.99,-5.73],[-11.54,5.21],[-7.87,1.71],[-7.86,-3.77],[-3.69,-2.29],[-3.11,1.82],[-1.58,5.8],[-.51,-6.2],[1.02,.23],[3.04,6.32],[5.14,1.83],[5.71,-3.28],[10.36,.29],[10.37,5.8]]},{path:[[-14.55,0],[-9.48,0],[-9.48,5.15],[-.85,5.73],[-.85,-.93],[-5.45,-1.32],[-5.45,-5.68],[5.52,-5.02],[5.52,.13],[2.55,.39],[2.55,5.47],[7.86,5.41],[7.86,2.54],[14.56,2.54]],pads:[[-12.53,-2.14],[-12.09,2.32],[-9.94,6.29],[-7.91,-2.16],[-6.91,1.86],[-3.69,3.88],[-2.64,.76],[-2.21,-3.74],[.91,4.38],[.96,.88],[3.58,-2.63],[5.59,2.91],[7.25,-6.61],[10.3,-.15],[10.33,5.32]]},{path:[[-14.62,-4.58],[-9.84,-4.58],[-9.84,4.37],[-5.4,4.37],[-5.4,-1.15],[-.79,-1.15],[-.79,4.27],[3.47,4.27],[3.47,-4.52],[7.84,-4.52],[7.84,2.99],[14.62,2.99]],pads:[[-12.17,4.78],[-12.15,-1.22],[-9.95,-6.24],[-7.99,1.69],[-6.91,6.15],[-6.82,-2.32],[-3.2,1.78],[-1.61,-3.73],[.89,6.23],[1.41,.71],[5.61,3.77],[6.04,-1.22],[9.27,-6.35],[9.7,.71],[10.21,5.76]]},{path:[[-14.68,5.27],[-10.01,5.27],[-10.01,-5.68],[8.18,-5.78],[8.18,-1.78],[-5.92,-1.61],[-5.92,5.21],[1.2,5.07],[1.2,2.15],[14.68,2.15]],pads:[[-12.62,2.35],[-12.08,-6.8],[-8.03,2.72],[-6.88,-3.28],[-6.41,6.8],[-3.76,1.79],[-2.84,-3.65],[.41,-3.69],[.84,6.86],[.87,.84],[4.96,-3.76],[5.47,.31],[9.62,-6.26],[9.67,-.68],[10.72,4.78]]},{path:[[-14.74,3.51],[-9.92,3.51],[-9.92,-4.94],[-8.14,-5.92],[-6.64,-4.94],[-6.64,5.4],[-2.53,5.4],[-2.53,-5.29],[-.74,-6.35],[.53,-5.29],[.53,4.73],[4.42,4.73],[4.42,-4.55],[6.2,-5.46],[7.91,-4.55],[7.91,2.42],[14.74,2.42]],pads:[[-12.77,.58],[-11.1,-6.39],[-9.08,4.67],[-4.86,-4.36],[-4.47,-1.3],[-4.45,2.17],[-.83,5.2],[1.91,-6.39],[2.32,1.69],[2.41,-2.9],[7.02,4.58],[8.55,-6.43],[9.68,.11],[10.23,-3.29],[10.69,4.68]]},{path:[[-14.8,-1.3],[-9.01,-1.3],[-9.01,4.91],[.14,5.25],[.14,1.07],[-4.22,1.47],[-4.22,-5.26],[7.46,-5.52],[7.46,-2.21],[4.01,-1.68],[4.01,.34],[7.6,.41],[7.6,3.84],[14.8,3.84]],pads:[[-12.75,-3.28],[-11.66,1.76],[-6.5,-2.24],[-6.47,1.72],[-5.52,6.77],[-4.5,-6.71],[-1.84,-2.36],[-1.83,3.16],[1.25,6.7],[1.78,1.29],[3.28,-2.8],[5.43,3.72],[7.98,-6.84],[9,.18],[10.61,6.29]]},{path:[[-14.86,-4.82],[-10.01,-4.82],[-8.83,.55],[-10.01,5.51],[-6.37,5.51],[-6.37,-5.1],[-3.12,-5.1],[-1.94,.49],[-3.12,4.89],[.87,4.89],[.87,-4.93],[4.38,-4.93],[5.56,.45],[4.38,4.49],[7.98,4.49],[7.98,-3.39],[14.86,-3.39]],pads:[[-12.26,-2.87],[-11.85,4.55],[-11.19,.08],[-7.59,-5.9],[-4.52,-1.43],[-4.5,6.61],[-4.44,2.54],[-1.45,-5.82],[1.28,6.52],[2.73,-2.39],[2.8,2.06],[6.89,6.68],[7.48,-5.39],[10.12,4.1],[10.6,-.48]]},{path:[[-14.92,3.28],[-10.96,3.28],[-10.96,-5.3],[-3.24,-5.04],[-3.24,-1.34],[-7.42,-1.53],[-7.42,6.09],[4.04,6.01],[4.04,1.59],[.22,1.94],[.22,-5.78],[7.93,-6.16],[7.93,0],[14.92,0]],pads:[[-12.91,-5.86],[-12.88,1.17],[-9.3,-1.85],[-9.29,1.65],[-9.2,6.71],[-6.1,-6.8],[-5.54,-3.32],[-5.08,3.67],[-1.95,-.77],[-1.5,-3.3],[-.92,-6.87],[1.7,4.21],[3.69,-3.36],[6.42,2.17],[9.53,-6.77],[10.08,-1.91]]},{path:[[-14.99,-3.74],[-10.09,-3.74],[-10.09,4.63],[-7.45,4.63],[-7.45,1.39],[-5.88,1.39],[-5.88,-4.79],[-3.09,-4.79],[-3.09,4.47],[-.13,4.47],[-.13,1.34],[1.44,1.34],[1.44,-5.14],[4.33,-5.14],[4.33,4.44],[8.04,4.44],[8.04,-3.51],[14.99,-3.51]],pads:[[-12.86,-5.93],[-12.43,4.59],[-12.33,-1.5],[-7.8,-.51],[-7.2,-6.44],[-6.22,6.52],[-5.08,3.1],[-.92,-1.51],[2.19,3.04],[4.28,6.03],[5.29,-6.49],[6.24,1.54],[6.25,-2.52],[9.95,-5.93],[10.48,-.47],[10.48,4.97]]},{path:[[-15.05,-2.02],[-10.35,-2.02],[-10.35,5.15],[1.06,5.07],[1.06,.52],[-6.15,.32],[-6.15,-5.71],[7.65,-5.06],[7.65,-1.54],[4.46,-1.33],[4.46,5],[15.05,5]],pads:[[-12.96,.05],[-12.48,5.6],[-11.99,-4.33],[-8.26,2.15],[-7.83,-2.92],[-4.65,2.1],[-3.08,-2.92],[-1.62,2.55],[2.54,.66],[2.67,5.53],[3.09,-6.94],[4.25,-2.84],[7.22,6.66],[7.31,1.63],[9.4,-6.33],[9.85,-1.82]]},{path:[[-15.11,5.07],[-9.63,5.07],[-10.72,-5.21],[-7.39,-5.21],[-6.17,4.66],[-2.31,4.66],[-3.14,-5.35],[-.18,-5.35],[1.16,4.49],[5.15,4.49],[4.14,-4.41],[7.74,-4.41],[8.47,4.17],[15.11,4.17]],pads:[[-12.5,-2.51],[-12.49,1.98],[-12.46,-5.96],[-8.37,6.56],[-4.68,1.02],[-4.68,-2.44],[-4.65,-5.97],[-2.72,6.53],[2.06,-2.94],[2.51,.47],[3.02,6.46],[3.54,-5.58],[6.75,-6.48],[8.76,6.02],[9.9,-4.56],[10.81,1.49]]},{path:[[-15.17,-5.72],[5.9,-5.72],[5.9,-.92],[-10.17,-.5],[-10.17,6.11],[7.89,5.47],[7.89,2.79],[15.17,2.79]],pads:[[-13.12,-3.45],[-12.59,5.61],[-12.58,1],[-8.43,-2.94],[-7.9,2.48],[-3.8,-3.48],[-3.78,3.97],[-2.63,1.02],[-.06,-3.02],[1.46,4.05],[3.03,-3.92],[5.16,3.59],[6.65,1.05],[8.68,-4.42],[10.34,5.6],[10.88,.53]]},{path:[[-15.23,3.97],[-9.88,3.97],[-10.62,-5.8],[-6.86,-5.8],[-5.86,4.84],[-2.67,4.84],[-3.41,-5.57],[.66,-5.57],[1.5,5.34],[5.05,5.34],[3.74,-5.25],[7.74,-5.25],[8.61,2.63],[15.23,2.63]],pads:[[-13.12,6.47],[-12.6,-1.98],[-12.12,1.37],[-11.56,-6.64],[-8.43,-2],[-7.99,5.48],[-7.94,2.46],[-4.86,-5.64],[-2.23,6.48],[-1.15,-2.6],[-.65,1.95],[2.53,-6.49],[6.09,-2.55],[7.58,3.89],[8.71,-6.6],[10.21,-.49]]},{path:[[-15.29,0],[-9.71,0],[-9.71,5.78],[-.87,5.86],[-.87,-1.08],[-5.58,-1.3],[-5.58,-5.82],[5.65,-5.39],[5.65,.1],[2.61,.04],[2.61,6.17],[8.04,5.82],[8.04,2.77],[15.29,2.77]],pads:[[-12.22,1.98],[-11.05,6.96],[-7.46,3.99],[-7.46,-6.97],[-7.42,-.97],[-3.78,.44],[-3.29,4.01],[-2.28,-4.04],[.77,3.56],[.86,.57],[1.35,6.52],[4,-3.04],[6.09,3.03],[7.11,-7.02],[10.66,.44],[10.77,5.48]]},{path:[[-15.35,-5.33],[-10.34,-5.33],[-10.34,4.9],[-6.54,4.9],[-6.54,-5.33],[-2.98,-5.33],[-2.98,4.68],[.99,4.68],[.99,-5.78],[4.82,-5.78],[4.82,1.56],[8.24,1.56],[8.24,-3.08],[15.35,-3.08]],pads:[[-13.29,-2.66],[-12.7,2.95],[-10.1,6.91],[-8.55,-1.04],[-8.54,1.86],[-7.47,-6.55],[-5.42,5.92],[-1.77,6.87],[-1.76,-6.56],[-.81,.94],[2.31,6.46],[2.88,-1.63],[2.91,2.36],[5.99,3.84],[7.48,-4.62],[11.19,-.56]]},{path:[[-15.42,-5.73],[-10.7,-5.73],[-10.7,6.58],[8.74,6.32],[8.74,1.8],[-6.33,1.57],[-6.33,-5.76],[1.28,-5.44],[1.28,-2.34],[15.42,-2.34]],pads:[[-13.36,1.95],[-13.34,-3.14],[-12.72,6.86],[-8.65,-1.48],[-8.1,3.42],[-7.66,-6.54],[-4.42,-.56],[-3.5,-3.62],[-2.83,4.5],[.73,3.37],[2.33,.01],[2.77,-5.53],[5.9,4.36],[7.55,-.63],[10.69,-4.53],[11.11,3.87]]},{path:[[-15.48,-4.21],[-10.42,-4.21],[-11.6,.55],[-10.42,5.5],[-6.9,5.5],[-6.9,-5.02],[-2.94,-5.02],[-4.12,.58],[-2.94,5.75],[.71,5.75],[.71,-4.49],[4.78,-4.49],[3.6,.57],[4.78,5.71],[8.31,5.71],[8.31,-4.18],[15.48,-4.18]],pads:[[-13.37,-6.65],[-13.28,-1.6],[-12.82,5.33],[-9.17,-4.61],[-8.72,1.37],[-4.97,6.35],[-3.49,-6.71],[-1.36,-2.1],[-1.32,2.37],[1.65,-6.63],[1.7,6.75],[5.81,-.63],[6.41,3.85],[6.94,-5.63],[10.54,-2.11],[10.62,1.78]]},{path:[[-15.54,-1.35],[-9.51,-1.35],[-9.51,5.19],[.15,5.54],[.15,.82],[-4.46,1.14],[-4.46,-5.81],[7.88,-6.12],[7.88,-2.26],[4.24,-1.56],[4.24,.62],[8.03,.49],[8.03,3.97],[15.54,3.97]],pads:[[-13.49,-4.15],[-12.96,1.4],[-11.93,5.32],[-8.26,6.92],[-7.73,-1.18],[-6.65,3.34],[-5.04,-7.1],[-3,2.84],[-1.01,-3.11],[.6,6.84],[1.65,-.15],[4.73,-4.05],[4.82,2.92],[8.9,-1.62],[10.44,6.82],[10.49,-4.68],[10.51,.86]]},{path:[[-15.6,3.07],[-10.5,3.07],[-10.5,-4.58],[-8.61,-2.33],[-6.63,-4.58],[-6.63,4.69],[-2.91,4.69],[-2.91,-5.32],[-1.02,-2.72],[1.05,-5.32],[1.05,4.7],[4.73,4.7],[4.73,-5.66],[6.62,-2.89],[8.37,-5.66],[8.37,2.59],[15.6,2.59]],pads:[[-13,5.31],[-12.46,1.2],[-12.35,-3.24],[-8.73,2.76],[-7.72,-5.72],[-5.62,6.73],[-4.68,-1.2],[-1.01,2.28],[-.97,-.79],[-.54,5.33],[.13,-6.76],[4.8,6.2],[6.33,-6.78],[6.74,2.71],[10.99,-5.27],[11.03,5.31],[11.04,-.3]]},{path:[[-15.66,-3.56],[-11.7,-3.56],[-11.7,6.22],[-3.46,6.32],[-3.46,1.59],[-7.93,.96],[-7.93,-6.5],[4.31,-6.59],[4.31,-1.61],[.23,-1.98],[.23,6.86],[8.47,6.29],[8.47,0],[15.66,0]],pads:[[-13.59,3.89],[-13.5,-.25],[-13.03,-5.23],[-9.91,-3.67],[-9.83,.34],[-9.3,3.25],[-6.29,3.27],[-5.68,-.62],[-5.19,-4.23],[-1.56,.35],[-1.5,4.81],[2.53,4.8],[2.54,-4.15],[6.71,-.13],[6.82,4.31],[10.86,2.75],[11.4,-2.67]]},{path:[[-15.72,-4.45],[-10.58,-4.45],[-10.58,5.18],[-7.7,5.18],[-7.7,1.55],[-6.13,1.55],[-6.13,-5.9],[-2.87,-5.9],[-2.87,4.89],[.05,4.89],[.05,1.47],[1.62,1.47],[1.62,-4.91],[4.69,-4.91],[4.69,5.61],[8.44,5.61],[8.44,-3.61],[15.72,-3.61]],pads:[[-13.12,-1.75],[-13.09,2.64],[-12.61,-6.33],[-8.96,-5.85],[-8.4,-1.84],[-7.78,6.8],[-4.8,2.75],[-1.15,6.68],[-1.03,-1.27],[2.02,-6.8],[2.52,3.72],[6.63,2.16],[6.67,-3.74],[9.8,6.76],[9.84,-6.32],[10.79,2.7],[10.94,-1.26]]},{path:[[-15.78,1.32],[-11.28,1.32],[-11.28,6.49],[-2.12,6.04],[-2.12,1.95],[-7.28,2.57],[-7.28,-5.49],[7.51,-5.51],[7.51,-1.72],[1.94,-1.49],[1.94,6.02],[15.79,6.02]],pads:[[-13.67,4.78],[-13.58,-1.27],[-9.02,-3.18],[-8.44,3.29],[-6.36,-7.31],[-5.3,.33],[-4.78,4.32],[-3.77,-3.18],[-1.13,.78],[-.68,-7.16],[-.14,4.28],[1.4,7.3],[3.98,-3.75],[5.12,3.24],[8.27,-.16],[9.27,-5.17],[11.39,3.34]]},{path:[[-15.85,-3.29],[-10.67,-3.29],[-10.67,5.79],[-7.43,5.79],[-7.43,1.74],[-5.86,1.74],[-5.86,-5.57],[-2.84,-5.57],[-2.84,5.99],[.39,5.99],[.39,1.8],[1.96,1.8],[1.96,-5.13],[4.64,-5.13],[4.64,5.55],[8.5,5.55],[8.5,-3.7],[15.85,-3.7]],pads:[[-13.76,-5.31],[-13.08,-.83],[-12.61,6.17],[-8.54,.24],[-8.53,-2.87],[-7.44,-5.85],[-4.77,5.63],[-.67,.59],[-.11,-2.36],[.36,-5.9],[2.47,6.71],[6.53,-3.41],[6.61,-.36],[6.63,2.72],[10.75,6.11],[10.79,-.89],[11.29,-5.83]]},{path:[[-15.91,5.36],[6.29,5.36],[6.29,.42],[-10.85,.49],[-10.85,-5.01],[8.41,-5.28],[8.41,-2.61],[15.91,-2.61]],pads:[[-12.77,-3.33],[-12.16,7.21],[-11.07,2.18],[-10.64,-7.32],[-7.54,-2.22],[-5.94,2.68],[-5.89,-6.77],[-3.93,7.16],[-2.89,-2.33],[-1.28,2.15],[-.76,-7.3],[1.8,-2.35],[3.41,3.21],[5.5,-3.34],[8.18,-.31],[8.18,6.68],[9.12,-6.21]]},{path:[[-15.97,4.7],[-10.35,4.7],[-11.15,-4.85],[-7.49,-4.85],[-6.4,5.94],[-2.59,5.94],[-3.49,-5.35],[.54,-5.35],[1.22,6.08],[5.3,6.08],[4.33,-5.88],[8.06,-5.88],[9.08,2.99],[15.97,2.99]],pads:[[-13.83,2.09],[-13.74,6.68],[-13.2,-4.9],[-9.07,5.67],[-9.05,-1.4],[-5.52,-5.46],[-4.99,1.59],[-1.29,-1.95],[-.85,3.07],[-.78,6.16],[2.28,-6.88],[2.78,-2.43],[2.9,2.54],[6.52,-2.36],[7.99,5.6],[9.02,-6.96],[10.69,.04]]},{path:[[-16.03,0],[-10.36,0],[-10.36,-6.7],[-.93,-6.41],[-.93,1.32],[-5.95,1.6],[-5.95,6.42],[6.03,5.79],[6.03,0],[2.78,.07],[2.78,-6.09],[8.58,-6.73],[8.58,-3.01],[16.03,-3.01]],pads:[[-13.33,2.08],[-12.77,-2.83],[-12.25,-6.86],[-9.14,1.71],[-8.19,-3.34],[-7.08,7.14],[-3.99,-4.84],[-3.36,3.19],[-2.96,-.32],[.71,4.12],[.79,-2.85],[2.23,-7.27],[3.83,2.62],[5.88,-3.84],[8.01,6.72],[10.11,-.27],[11.71,-5.37]]},{path:[[-16.09,3.52],[-10.83,3.52],[-10.83,-5.46],[-6.8,-5.46],[-6.8,1.33],[-2.77,1.33],[-2.77,-5.1],[.54,-5.1],[.54,5.57],[4.55,5.57],[4.55,-5.44],[8.64,-5.44],[8.64,3.17],[16.09,3.17]],pads:[[-13.3,-.01],[-12.82,5.5],[-12.27,-6.5],[-8.63,-3.39],[-7.59,2.99],[-4.98,-1.37],[-4.49,-5.4],[-1.41,1.99],[-.86,7],[.18,-7.01],[2.73,-2.87],[2.77,1.99],[6.37,-2.46],[6.87,4.01],[10.55,-6.45],[10.56,.64],[11.59,5.6]]},{path:[[-16.15,-5.37],[-11.4,-5.37],[-11.4,5.73],[9.31,5.97],[9.31,1.56],[-6.74,1.27],[-6.74,-5.49],[1.37,-5.88],[1.37,-2.19],[16.15,-2.19]],pads:[[-14.01,-2.96],[-13.98,1.11],[-13.92,-7.34],[-12.89,6.63],[-9.29,-2.47],[-8.75,2.63],[-7.68,-7.34],[-5.06,3.11],[-3.57,-3.89],[.1,-1.36],[1.2,3.67],[2.73,-7.42],[4.23,-.48],[6.86,4.12],[7.42,-.35],[7.86,-4.95],[11.06,.16],[11.51,6.03]]},{path:[[-16.22,-4.95],[-10.92,-4.95],[-10.92,6.09],[-8.95,7.3],[-7.16,6.09],[-7.16,-6.15],[-3.36,-6.15],[-3.36,6.23],[-1.4,7.48],[.89,6.23],[.89,-5.79],[4.51,-5.79],[4.51,5.38],[6.47,6.45],[8.7,5.38],[8.7,-3.23],[16.22,-3.23]],pads:[[-13.54,-3.03],[-13.41,6.06],[-8.86,-6.54],[-5.21,4],[-5.17,-2.44],[-5.14,.51],[-1.07,-5.56],[-1.05,1.56],[-.98,4.55],[-.98,-1.57],[2.66,6.96],[2.69,2.48],[6.72,-3.56],[6.84,.05],[6.88,3.01],[10.92,-.93],[11,5.55],[11.56,-5.92]]},{path:[[-16.28,1.61],[-10.02,1.61],[-10.02,-6.32],[.16,-5.78],[.16,-1.65],[-4.7,-1.87],[-4.7,6.43],[8.3,6.78],[8.3,2.62],[4.46,2.65],[4.46,-1.01],[8.46,-.64],[8.46,-4.76],[16.28,-4.76]],pads:[[-13.49,-.54],[-13.46,4.02],[-11.45,-7.5],[-7.82,-3],[-7.81,1.46],[-6.28,7.58],[-3.14,-3.5],[-1.6,3.98],[-1.56,.11],[1.57,-7.39],[3.58,-1.96],[5.13,5.04],[6.77,-3.95],[7.28,.97],[9.41,-6.45],[10.38,.53],[10.87,6.52],[10.97,-2.97]]},{path:[[-16.34,-3.76],[-11,-3.76],[-9.82,.51],[-11,5.12],[-6.89,5.12],[-6.89,-5.82],[-3.33,-5.82],[-2.15,.58],[-3.33,5.78],[.6,5.78],[.6,-6.02],[5.09,-6.02],[6.27,.53],[5.09,5.32],[8.77,5.32],[8.77,-4.39],[16.34,-4.39]],pads:[[-14.13,-1.61],[-14.06,-6.11],[-12.61,2.99],[-10.02,-5.05],[-9.9,6.98],[-5.34,6.52],[-4.8,-3.48],[-4.76,2.96],[-4.17,-.5],[-.66,-6.52],[2.55,5.49],[3,-2.55],[3.01,1.5],[7.22,-5.05],[10.26,5.96],[10.79,2.03],[10.84,-2.12],[11.88,-7.03]]}],gu={50:2.552,51:2.428,61:3.718,83:2.519,84:4.574,85:3.337,86:3.65,87:4.259,88:3.584,90:4.505,91:3.668,92:4.447,93:3.723,94:4.109,95:3.271,96:4.186,97:5.538,98:2.813,99:2.905},_u=[1,1.35,1.55,1.8,2,2.1,2.1,2.2,2.1,2.16,2.014,1.882,2.66,1.901,2.212,1.461,1.944,2.089,2.135,1.907,1.488,1.378,2.35,2.24,3.047,2.748,2.459,2.484,3.102,2.208,2.836,2.654,2.641,2.069,2.971,2.333,3.188,2.624,3.181,2.969,3.314,2.547,3.431,3.303,2.509,2.45,2.555,1.943,3.35,3,2.348,2.234,2.627,2.539,3.4,3.412,3.082,3.556,2.648,2.811,3.761,3.569,2.767,3.838,2.47,2.241,3.962,2.844,3.976,3.529,2.834,1.947,4.297,3.904,3.148,3.455,2.302,2.766,3.234,2.137,3.154,4.233,2.696,2.217,4.391,3.07,3.504,4.089,3.154,3.7,4.325,3.081,3.913,3.574,3.616,3.14,3.684,4.873,2.475,2.324],vu=[e(`Земли короны`,`Crownlands`),e(`Соляной тракт`,`Salt Road`),e(`Ледяные фьорды`,`Frozen Fjords`),e(`Дикие сады`,`Wild Gardens`),e(`Медные горы`,`Copper Mountains`),e(`Острова гроз`,`Storm Isles`),e(`Алые пустоши`,`Crimson Wastes`),e(`Вечная ночь`,`Endless Night`),e(`Осколки мира`,`World Shards`),e(`Последний рубеж`,`The Last Stand`)],yu=[e(`Песчаная коса|Солнечный колодец|Путь каравана|Маяк в дюнах|Оазис|Белый бархан|Сухая балка|Соляные копи|Два обрыва|Золотой бастион`,`Sandbar|Sun Well|Caravan Trail|Dune Beacon|Oasis|White Dune|Dry Gulch|Salt Mines|Twin Cliffs|Golden Bastion`),e(`Чистый иней|Залив китов|Олений след|Северный мыс|Застывший ключ|Дом рыбака|Белые скалы|Морозный лог|Тропа великана|Ледяной трон`,`Hoarfrost|Whale Bay|Deer Trail|North Cape|Frozen Spring|Fisher’s Hut|White Cliffs|Frost Hollow|Giant’s Path|Ice Throne`),e(`Священная роща|Сад фонарей|Тихий омут|Тёплый дождь|Маковый луг|Ивовый мост|Каменные розы|Долина лотосов|Аллея духов|Сердце леса`,`Sacred Grove|Lantern Garden|Still Waters|Warm Rain|Poppy Meadow|Willow Bridge|Stone Roses|Lotus Valley|Spirit Walk|Forest Heart`),e(`Красная жила|Малахитовый ров|Склон титана|Ущелье сокола|Медный ключ|Горный дозор|Забытая шахта|Ступени солнца|Мост кузнеца|Стальная цитадель`,`Red Vein|Malachite Moat|Titan’s Slope|Falcon Gorge|Copper Spring|Mountain Watch|Lost Mine|Sun Steps|Smith’s Bridge|Steel Citadel`),e(`Первый раскат|Пенный берег|Грозовая бухта|Спящий вулкан|Око урагана|Мачты моряков|Перевал ветров|Дальний причал|Бирюзовый риф|Крепость грома`,`First Thunder|Foam Coast|Storm Bay|Sleeping Volcano|Eye of the Storm|Sailors’ Masts|Wind Pass|Distant Pier|Turquoise Reef|Thunder Keep`),e(`Дымная падь|Огненный ручей|Выжженный бор|Край забвения|Ржавая дорога|Чёрный камень|Пепельный круг|Гнездо феникса|Пылающий склон|Горнило`,`Smoky Vale|Fire Creek|Scorched Pines|Oblivion’s Edge|Rust Road|Black Stone|Ash Circle|Phoenix Nest|Blazing Slope|The Crucible`),e(`Синий сумрак|Лунные цветы|Теневой разлом|Полуночный брод|Врата сна|Башни безмолвия|Час волка|Звёздная пыль|Лиловая мгла|Трон затмения`,`Blue Twilight|Moonflowers|Shadow Rift|Midnight Ford|Gates of Sleep|Silent Towers|Hour of the Wolf|Stardust|Violet Haze|Eclipse Throne`),e(`Сломанный мост|Край небес|Падение звезды|Зеркальный лёд|Пламенный вал|Призрачный сад|Лес кристаллов|Тропа комет|Расколотый пик|Бездна`,`Broken Bridge|Sky’s Edge|Starfall|Mirror Ice|Wall of Flame|Ghost Garden|Crystal Forest|Comet Trail|Shattered Peak|The Abyss`),e(`Багровый восход|Железный вихрь|Смерч|Ледяные клыки|Стражи хаоса|Гнев королей|Чёрная буря|Судьба империи|Час расплаты|Последний рубеж`,`Crimson Dawn|Iron Vortex|Tornado|Ice Fangs|Chaos Guard|Wrath of Kings|Black Storm|Empire’s Fate|Reckoning|The Last Stand`)].flatMap(e=>e.split(`|`)),bu={sprint:[e(`Марш`,`March`),e(`Лисы и колдуны движутся на 22% быстрее`,`Foxes and mages move 22% faster`)],armor:[e(`Доспехи`,`Armor`),e(`Латники и вожаки получают на 23% меньше урона от башен`,`Guards and bosses take 23% less damage from towers`)],swarm:[e(`Натиск`,`Onslaught`),e(`Враги выходят на 20% чаще`,`Enemies spawn 20% more often`)],chill:[e(`Стойкость`,`Resilience`),e(`Замедление действует вдвое меньше времени`,`Slows last half as long`)],elite:[e(`Гвардия`,`Reinforcements`),e(`В середине волн подкрепления из латников и колдунов`,`Extra guards and mages arrive mid-wave`)],siege:[e(`Осада`,`Siege`),e(`Вожаки отнимают 10 жизней, остальные враги — на одну больше`,`Bosses cost 10 lives. Other enemies cost one extra life`)],giants:[e(`Титаны`,`Titans`),e(`У вожаков на 35% больше здоровья`,`Bosses have 35% more health`)],eclipse:[e(`Затмение`,`Eclipse`),e(`Перезарядка метеорита увеличена до 32 секунд`,`Meteor takes 32 seconds to recharge`)]},xu=[[`elite`,`siege`],[`armor`,`swarm`],[`sprint`,`eclipse`,`swarm`],[`chill`,`giants`,`sprint`],[`elite`,`armor`,`siege`],[`giants`,`eclipse`,`swarm`],[`chill`,`armor`,`sprint`,`swarm`],[`elite`,`sprint`,`eclipse`,`siege`],[`chill`,`elite`,`armor`,`giants`,`siege`],[`sprint`,`armor`,`swarm`,`chill`,`elite`,`siege`,`giants`,`eclipse`]],Su=Object.keys(bu),Cu=Array.from({length:100},(e,t)=>{let n=1+.006*t,r=Math.floor(t/10),i=pu[t],a=e=>e.map(e=>e.map(e=>e*n)),o=t<10?[]:t>=90?xu[t-90]:Array.from({length:t<35?1:t<65?2:3},(e,n)=>Su[(t*3+r+n*(t%2?5:3))%Su.length]),s=i?.theme??(t%4==0||r>=8?(t*3+r)%10:[0,5,2,3,1,6,7,8,4,9][r]),c=i?.waves??8+Math.floor((t-10)/14)+ +(t>=90);return{name:i?.name??yu[t-10],index:t,chapter:r,scale:n,theme:t===99?9:s,...i?{path:a(i.path),pads:a(i.pads)}:hu[t-10],built:i?.built??[],traits:o,baseWaves:c,waves:c+1+Math.floor(r/3),startGold:t===0?250:t<10?180+t*20:440+Math.floor((t-10)/4)*15,strength:_u[t]??2.4+t*.025}}),wu={archer:{name:e(`Стрелок`,`Archer`),color:`#b3ed59`,desc:e(`Быстро атакует одну цель`,`Fires rapidly at a single target`),cost:70,range:3.45,damage:12,delay:.46},cannon:{name:e(`Пушка`,`Cannon`),color:`#ffb44e`,desc:e(`Взрыв наносит урон по площади`,`Deals area damage on impact`),cost:110,range:3.15,damage:39,delay:1.65},frost:{name:e(`Лёд`,`Frost`),color:`#53e8ff`,desc:e(`Замедляет врагов на 45%`,`Slows enemies by 45%`),cost:90,range:3.25,damage:17,delay:.87},storm:{name:e(`Гроза`,`Storm`),color:`#db93ff`,desc:e(`Молния поражает до трёх целей`,`Chains lightning through up to three targets`),cost:140,range:3.35,damage:27,delay:1.05},venom:{name:e(`Яд`,`Venom`),color:`#aff364`,desc:e(`Яд наносит ещё 75% урона в секунду в течение 3 с. Выбирает неотравленных`,`Deals an extra 75% damage per second for 3s. Prefers unpoisoned targets`),cost:105,range:3.6,damage:19,delay:1.03},solar:{name:e(`Солнце`,`Sun`),color:`#ffe392`,desc:e(`Луч бьёт самого живучего врага. Дальний бой`,`Fires a long-range beam at the enemy with the most health`),cost:155,range:4.75,damage:88,delay:1.72},quake:{name:e(`Вулкан`,`Volcano`),color:`#ff977b`,desc:e(`Удар по всем врагам вокруг башни`,`Hits all enemies around the tower`),cost:130,range:2.82,damage:36,delay:1.43},rune:{name:e(`Руна`,`Rune`),color:`#ffa2e3`,desc:e(`Метка на 4 с усиливает весь урон по цели на 35%. Метки не суммируются`,`Marks a target for 4s, increasing all damage it takes by 35%. Marks do not stack`),cost:100,range:3.72,damage:15,delay:.76},prism:{name:e(`Призма`,`Prism`),color:`#84fff1`,desc:e(`Разделяет луч между тремя врагами в зоне действия`,`Splits a beam between three enemies in range`),cost:135,range:3.6,damage:21,delay:.91},chrono:{name:e(`Хронос`,`Chronos`),color:`#ffcd7b`,desc:e(`Отматывает путь врага на 1,6. Вожаков — на 0,4. Повторный откат через 3 с`,`Rewinds enemies by 1.6 units, or 0.4 for bosses. Rewind cooldown is 3s`),cost:150,range:3.26,damage:34,delay:1.49},moon:{name:e(`Луна`,`Moon`),color:`#b8b1ff`,desc:e(`Выбирает раненого врага. Чем меньше у него здоровья, тем выше урон, вплоть до двойного`,`Targets wounded enemies. Damage rises as health falls, up to double`),cost:125,range:4.08,damage:32,delay:.89},salute:{name:e(`Салют`,`Flare`),color:`#ff9ea3`,desc:e(`Праздничный залп по группе в радиусе 1,85. Центр взрыва получает ещё 50% урона`,`Blasts a group within 1.85 units. Deals 50% more damage at the center`),cost:165,range:3.89,damage:49,delay:1.96},...o},Tu={archer:[[e(`Шквал`,`Barrage`),e(`Интервал выстрелов −35%`,`Cuts the time between shots by 35%`)],[e(`Охотник`,`Hunter`),e(`Двойной урон латникам и вожакам`,`Double damage to guards and bosses`)]],cannon:[[e(`Картечь`,`Grapeshot`),e(`Радиус взрыва 2,1 вместо 1,42`,`Increases the blast radius from 1.42 to 2.1`)],[e(`Контузия`,`Concussion`),e(`Взрыв замедляет на 45% на 1,3 с`,`Slows enemies by 45% for 1.3s`)]],frost:[[e(`Метель`,`Blizzard`),e(`Холод в радиусе 1,8 от цели`,`Chills enemies within 1.8 units of the target`)],[e(`Мерзлота`,`Permafrost`),e(`Замедление на 70% вместо 45%`,`Increases the slow from 45% to 70%`)]],storm:[[e(`Разряд`,`Discharge`),e(`До 5 целей, урон по цепи снижается на 10%`,`Hits up to five targets, losing 10% damage per jump`)],[e(`Перегрузка`,`Overload`),e(`Главной цели двойной урон`,`Double damage to the first target`)]],venom:[[e(`Споры`,`Spores`),e(`Яд переходит на врагов в радиусе 1,6`,`Spreads poison to enemies within 1.6 units`)],[e(`Токсин`,`Toxin`),e(`Урон от яда удваивается`,`Doubles poison damage`)]],solar:[[e(`Зенит`,`Zenith`),e(`Дальность +1,5 и урон +20%`,`Adds 1.5 range and 20% damage`)],[e(`Казнь`,`Execute`),e(`Двойной урон целям ниже 50% здоровья`,`Double damage to enemies below 50% health`)]],quake:[[e(`Магма`,`Magma`),e(`Удар замедляет всех на 1 с`,`Slows all enemies hit for 1s`)],[e(`Кальдера`,`Caldera`),e(`Радиус +0,85`,`Adds 0.85 range`)]],rune:[[e(`Эхо`,`Echo`),e(`Ставит метку на врагов в радиусе 1,9`,`Marks enemies within 1.9 units`)],[e(`Печать`,`Seal`),e(`Метка усиливает урон на 85% вместо 35%`,`Marks increase damage by 85% instead of 35%`)]],prism:[[e(`Спектр`,`Spectrum`),e(`Расщепляет луч на пять целей`,`Splits the beam between five targets`)],[e(`Фокус`,`Focus`),e(`На 80% больше урона первой цели`,`Deals 80% more damage to the first target`)]],chrono:[[e(`Отлив`,`Ebb`),e(`Удваивает расстояние отката`,`Doubles rewind distance`)],[e(`Час пик`,`Rush Hour`),e(`Замедляет группу в радиусе 2 на 1,7 с`,`Slows enemies within 2 units for 1.7s`)]],moon:[[e(`Жатва`,`Harvest`),e(`Добивание приносит ещё 3 монеты`,`Earn 3 extra coins for a killing blow`)],[e(`Близнецы`,`Twins`),e(`Второй полумесяц бьёт ещё одну цель с силой 70%`,`A second crescent hits another target for 70% damage`)]],salute:[[e(`Созвездие`,`Constellation`),e(`Радиус взрыва увеличен до 2,55`,`Increases the blast radius to 2.55`)],[e(`Гранд-финал`,`Grand Finale`),e(`Тройной урон в центре взрыва вместо полуторного`,`Deals triple damage at the center instead of 1.5×`)]],...s},Eu=Object.keys(wu);function Du(e,t=1,n=0){let r=wu[e];return{...r,mod:n,damage:Math.round(r.damage*[1,1.78,2.85][t-1]),range:r.range+.31*(t-1)+(e===`quake`&&n===2?.85:e===`solar`&&n===1?1.5:0),delay:r.delay*(1-.07*(t-1))*(e===`archer`&&n===1?.65:1),upgrade:Math.round(r.cost*[.85,1.3,0][t-1]/5)*5}}var Ou=e=>Math.floor(e.spent*.7),ku=e=>c[e]??(e===`salute`?.53:e===`cannon`?.32:.175),Au={goblin:[65,1.36,8,1],runner:[44,2.12,7,1],guard:[162,1.02,13,2],mage:[96,1.58,11,2],boss:[420,.86,50,6]};function ju(e,t){let n=e.index,r=t,i=r===e.baseWaves||r===e.waves,a=n<10?7+r*2+Math.floor(n*.75):14+Math.floor(r*1.35)+Math.floor((n-10)/9),o=[];for(let t=0;t<a;t++){let s=`goblin`;if(r+n>=2&&t%4==2&&(s=`runner`),r+n>=3&&t%5==0&&(s=`guard`),r+n>=4&&t%6==3&&(s=`mage`),(i&&t===Math.floor(a*.6)||n>=5&&r===4&&t===3||n>=8&&i&&t===1)&&(s=`boss`),n>=10){let o=(t+2*r+n)%12;s!==`boss`&&(o===7||n>=45&&o===8)&&(s=[`mage`,`guard`,`runner`][Math.floor(n/2)%3]),s!==`boss`&&e.traits.includes(`elite`)&&t>=a*.35&&t<=a*.63&&(s=t%2?`mage`:`guard`),(r%4==0&&t===Math.floor(a*.72)||i&&n>=40&&t===a-2||n>=70&&r>=7&&t===5||n>=90&&(r===2||r>=9)&&t===Math.floor(a*.43))&&(s=`boss`)}o.push(s)}return r>e.baseWaves&&o.splice(Math.floor(a/2),0,...tu(e,r)),o}function Mu(e,t,n,r=Cu[t].strength){if(t>=10){let i=Cu[t],a=(Math.min(n,i.baseWaves)-1+Math.max(0,n-i.baseWaves)*.68)/(i.baseWaves-1),o=1+1.72*a+2.35*a*a;return Math.round(Au[e][0]*r*o*(e===`boss`&&i.traits.includes(`giants`)?1.35:1))}return Math.round(Au[e][0]*r*(1+.31*(n-1)+.021*(n-1)**2))}var Nu=(e,t,n)=>(e.x-t.x)**2+(e.z-t.z)**2<=n*n,Pu=class{constructor(e,t=()=>{},n=!1){this.sale=n,this.level=Cu[e],this.rival=zl(e),this.duel=null,this.setAccess(e),this.road=mu(this.level.path),this.emit=t,this.gold=this.level.startGold,this.traits=new Set(this.level.traits),this.frames=0,this.waveFrames=0,this.intermission=420,this.event=null,this.casts=0,this.builds=0,this.specialties=0,this.reinforcements=0,this.lives=20,this.wave=0,this.kills=0,this.phase=`ready`,this.towers=[],this.enemies=[],this.queue=[],this.shots=[],this.cooldown=0,this.level.built.forEach(([e,t])=>this.build(e,t,!0))}setAccess(e,t=!1){this.clears=e,this.allTowers=t}rank(e){return r(e,this.clears,this.allTowers)}price(e){return lu(wu[e].cost,this.sale)}upgradePrice(e){return lu(e.upgrade,this.sale)}build(e,t,n=!1){if(!Eu.includes(t)||!Number.isInteger(e)||!this.level.pads[e]||this.towers.some(t=>t.id===e)||!n&&(!this.rank(t)||this.gold<this.price(t)))return!1;let[r,i]=this.level.pads[e],a=this.price(t),o={type:t,id:e,x:r,z:i,lvl:1,timer:0,spent:a,discounts:Number(this.sale),...Du(t)};return this.towers.push(o),n||(this.gold-=a,this.builds++,this.emit(`build`,o)),!0}upgrade(e){if(!this.towers.includes(e)||e.lvl>=this.rank(e.type)||this.gold<this.upgradePrice(e))return!1;let t=this.upgradePrice(e);return this.gold-=t,e.spent+=t,this.sale&&(e.discounts|=1<<e.lvl),Object.assign(e,Du(e.type,++e.lvl)),this.emit(`upgrade`,e),!0}specialize(e,t){return!this.towers.includes(e)||e.lvl!==3||e.mod||![1,2].includes(t)?!1:(this.specialties++,Object.assign(e,Du(e.type,3,t)),this.emit(`upgrade`,e),!0)}sell(e){this.towers.includes(e)&&(this.gold+=Ou(e),this.towers.splice(this.towers.indexOf(e),1),this.emit(`sell`,e))}get weather(){let e=this.event;return this.phase===`wave`&&e&&this.waveFrames>=e.start&&this.waveFrames<e.end?e:null}countdown(){this.phase===`ready`&&this.wave&&--this.intermission<=0&&this.start()}start(){this.phase===`ready`&&(this.phase=`wave`,this.wave++,this.intermission=420,this.event=$l(this.level,this.wave),this.waveFrames=0,this.queue=this.drill?[`boss`,`guard`,`guard`]:ju(this.level,this.wave),this.rivalSlot=this.rival&&this.wave===this.level.waves?this.queue.indexOf(`boss`):-1,this.timer=.1,this.total=this.queue.length,this.spawned=0,this.emit(`start`))}ward(){return Kl(this)}get silenced(){return!!this.duel?.active&&this.rival.id===`silence`}spawn(e,t=!1){let[,n,r,i]=Au[e],a=this.level.index,o=Mu(e,a,this.wave),[s,c]=this.road.at(0),l={type:e,x:s,z:c,d:0,slow:0,hp:o,max:o,speed:n*(1+a*.018),gold:r,damage:i};Object.assign(l,{rewind:0,poison:0,venom:0,mark:0,expose:0,deep:0}),a>=10&&(l.speed=n*(1.24+(a-10)*.0064),this.traits.has(`sprint`)&&(e===`runner`||e===`mage`)&&(l.speed*=1.22),this.traits.has(`siege`)&&(l.damage=e===`boss`?10:i+1),a>=90&&e===`boss`&&(l.damage=20),e!==`boss`&&(l.gold=Math.max(4,Math.round(r*(.9-(a-10)*.003))))),t&&(l.rival=this.rival,this.drill?.health&&(l.hp=l.max=this.drill.health),this.duel=Bl(l)),this.spawned++,this.enemies.push(l),this.emit(`spawn`,l)}hurt(e,t,n=!1){e.hp<=0||(!n&&this.traits.has(`armor`)&&(e.type===`guard`||e.type===`boss`)&&(t*=.77),!n&&this.weather?.code===`a`&&(t*=.75),e.mark>0&&(t*=1+e.expose),e===this.duel?.enemy&&(t=Xl(this,t,n)),e.hp-=t,e.hp<=0?(e===this.duel?.enemy&&(e.gold+=this.duel.stash,this.duel=null,this.trophy=!0),this.gold+=e.gold,this.kills++,this.emit(`kill`,e)):this.emit(`hit`,e))}get spellCooldown(){return this.traits.has(`eclipse`)?32:24}spell(e,t){if(this.cooldown>0||this.phase!==`wave`||this.silenced)return!1;this.cooldown=this.spellCooldown,this.casts++;let n={x:e,z:t};return this.emit(`spell`,n),this.shots.push({type:`meteor`,target:n,time:.44,damage:110*(1+.24*Math.min(10,this.level.index)+.032*Math.max(0,this.level.index-10)+.18*this.wave)}),!0}slow(e,t,n=!1){if(this.duel?.active&&e===this.duel.enemy&&this.rival.id===`purge`)return;let r=t*(e.type===`boss`?.46:1)*(this.traits.has(`chill`)?.5:1);e.slow=Math.max(e.slow,r),n&&(e.deep=Math.max(e.deep,r))}impact(e){let{target:t,type:n,damage:r,mod:i=0}=e;if(l(n))u(this,e);else if(n===`salute`)for(let n of this.enemies)Nu(t,n,i===1?2.55:1.85)&&(n!==t&&n.hp>0&&e.chain.push(n),this.hurt(n,n===t?r*(i===2?3:1.5):r));else if(n===`cannon`||n===`meteor`){let a=n===`meteor`?2.55:i===1?2.1:1.42;for(let o of this.enemies)Nu(t,o,a)&&(n===`cannon`&&o!==t&&o.hp>0&&e.chain.push(o),this.hurt(o,r,n===`meteor`),i===2&&this.slow(o,1.3))}else{let a=n===`archer`&&i===2&&(t.type===`guard`||t.type===`boss`);if(this.hurt(t,a?2*r:r),n===`frost`&&(this.slow(t,2.05,i===2),i===1))for(let n of this.enemies)Nu(t,n,1.8)&&(this.slow(n,2.05),n!==t&&n.hp>0&&e.chain.push(n))}this.emit(`impact`,e)}attack(e){let t=null,n=-1/0,r=(this.weather?.code===`f`?e.range*.8:e.range)*Jl(this,e),{type:i,mod:a,damage:o}=e;for(let a of this.enemies){if(a.hp<=0||!Nu(a,e,r))continue;let o=a.d;i===`moon`&&(o=(1-a.hp/a.max)*1e3+a.d*.01),i===`chrono`&&a.rewind>0&&(o-=150),(i===`solar`||i===`void`)&&(o=a.hp),i===`wisp`&&(o=a.speed*1e3+a.d),i===`phoenix`&&(o=-a.hp+a.d*.001),i===`lotus`&&(o+=150*(Number(a.mark>0)+Number(a.poison>0)+Number(a.slow>0))),i===`venom`&&a.poison>0&&(o-=150),i===`rune`&&a.mark>0&&(o-=150),o>n&&(t=a,n=o)}if(!t)return;e.timer=e.delay;let s=[t],c=ku(i),l={type:i,tower:e,lvl:e.lvl,target:t,chain:s,mod:a,time:c,duration:c,damage:o};if(i===`prism`||i===`moon`){let n=i===`prism`?a===1?5:3:a===2?2:1;if(n>1){let a=this.enemies.filter(n=>n!==t&&n.hp>0&&Nu(e,n,r));a.sort((e,t)=>i===`moon`?e.hp/e.max-t.hp/t.max:t.d-e.d),s.push(...a.slice(0,n-1))}for(let[e,t]of s.entries()){let n=i===`moon`?(2-t.hp/t.max)*(e?.7:1):a===2&&!e?1.8:1;i===`moon`&&a===1&&(t.gold+=3),this.hurt(t,o*n),i===`moon`&&a===1&&t.hp>0&&(t.gold-=3)}}else if(i===`chrono`){if(t.rewind<=0&&(l.before={x:t.x,z:t.z},t.rewind=3,t.d=Math.max(0,t.d-(t.type===`boss`?.4:1.6)*(a===1?2:1)),[t.x,t.z]=this.road.at(t.d)),a===2)for(let e of this.enemies)e.hp>0&&Nu(e,t,2)&&(e!==t&&s.push(e),this.slow(e,1.7));this.hurt(t,o)}else if(i===`storm`){let e=a===1?5:3;for(let n of this.enemies)s.length<e&&n!==t&&n.hp>0&&Nu(s.at(-1),n,2.55)&&s.push(n);s.forEach((e,t)=>this.hurt(e,o*(a===2&&!t?2:1-(a===1?.1:.18)*t)))}else if(i===`solar`)this.hurt(t,o*(a===1?1.2:a===2&&t.hp<t.max*.5?2:1));else if(i===`quake`)for(let n of this.enemies)Nu(n,e,r)&&(n!==t&&n.hp>0&&s.push(n),this.hurt(n,o),a===1&&this.slow(n,1));else if(i===`venom`||i===`rune`){for(let e of this.enemies)if(e===t||a===1&&Nu(e,t,i===`rune`?1.9:1.6)){if(e!==t&&s.push(e),i===`venom`){let t=o*(a===2?1.5:.75);(e.poison<=0||t>=e.venom)&&(e.poison=3,e.venom=t)}else{let t=a===2?.85:.35;(e.mark<=0||t>=e.expose)&&(e.mark=4,e.expose=t)}}this.hurt(t,o)}else this.shots.push(l);this.emit(`fire`,l)}update(e){if(this.phase!==`wave`)return;this.frames++,this.waveFrames++;let t=this.weather,n=t?.code;this.duel&&Gl(this);let r=this.duel?.active&&this.rival.id;this.cooldown=Math.max(0,this.cooldown-e*(r===`time`?.5:1)),this.timer-=e,this.timer<=0&&this.queue.length&&(this.spawn(this.queue.shift(),this.spawned===this.rivalSlot),this.timer+=this.level.index>=10?(.78-.014*this.wave-.0014*this.level.index)/(this.traits.has(`swarm`)?1.2:1):Math.max(.47,1.08-this.wave*.048-this.level.index*.034));for(let t of this.enemies)if(!(t.hp<=0)&&!(t.poison>0&&(this.hurt(t,t.venom*Math.min(t.poison,e)),t.poison=Math.max(0,t.poison-e),t.hp<=0))&&(t.rewind=Math.max(0,t.rewind-e),t.mark=Math.max(0,t.mark-e),t.deep=Math.max(0,t.deep-e),t.slow-=e,n===`r`&&(t.hp=Math.min(t.max,t.hp+t.max*e*.02)),t.d+=t.speed*e*(n===`h`?1.25:1)*(n===`m`?1:t.deep>0?.3:t.slow>0?.55:1)*Yl(this,t),[t.x,t.z]=this.road.at(t.d),t.d>=this.road.len-.55&&(t.hp=0,t===this.duel?.enemy&&(this.duel=null),this.lives=Math.max(0,this.lives-t.damage),this.emit(`leak`,t),!this.lives))){this.phase=`lost`,this.emit(`lose`);return}this.shots=this.shots.filter(t=>r===`gravity`&&t.type!==`meteor`&&this.duel||(t.time-=e,t.time>0)?!0:(this.impact(t),!1));for(let r of this.towers){if(eu(r,this.towers,t))continue;let i=ql(this,r);i&&(r.timer=Math.max(0,r.timer-e*(n===`d`?.7:1)*i),r.timer>0||this.attack(r))}this.enemies=this.enemies.filter(e=>e.hp>0),!this.queue.length&&!this.enemies.length&&(this.shots=[],this.wave===this.level.waves?(this.phase=`won`,this.emit(`win`)):(this.phase=`ready`,this.gold+=45,this.cooldown=Math.max(0,this.cooldown-6),this.emit(`wave`)))}},Fu=Math.PI,Iu=Fu*2,G=0xffb638,Lu=0xffe57e,Ru=0xb76824,zu=3223626,Bu=4739179,Vu=7963290,Hu=1775147,Uu=0xbacade,Wu=0xe6f8ff,Gu=0xe6383d,Ku=0xff6243,qu=8791867,Ju=0xab5932,Yu=5712421,Xu=0xe99246,Zu=957280,Qu=7992678,$u=1324873,ed=2247059,td=1672420,nd=6629276,rd=new Map;function id(e){return rd.has(e)||rd.set(e,new U(e&0xffffff).toArray()),rd.get(e)}var ad=e=>e+16777216,od=(e,t,n)=>[e*Math.sin(n),t,e*Math.cos(n)],sd=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],cd=class{positions=[[],[]];colors=[[],[]];mat=new fn;temp=new V;at(e,t,n){let r=this.mat,i=t.isQuaternion?new fn().makeRotationFromQuaternion(t):new fn().makeRotationFromEuler(new Sn(...t,`YXZ`));this.mat=r.clone().multiply(i.setPosition(...e)),n(),this.mat=r}repeat(e,t,n=0){for(let r=0;r<e;r++)this.at([0,0,0],[0,n+r*Iu/e,0],()=>t(r))}tri(e,t,n,r){let i=+(r>0xffffff),a=id(r);for(let r of[e,t,n]){let e=this.temp.set(...r).applyMatrix4(this.mat);this.positions[i].push(e.x,e.y,e.z),this.colors[i].push(...a)}}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}profile(e,t,n=-Fu/e){let r;for(let[i,a,o]of t){let t=r;if(r=Array.from({length:e},(t,r)=>od(i,a,n+Iu*r/e)),t)for(let n=0;n<e;n++){let a=(n+1)%e,s=Array.isArray(o)?o[n%o.length]:o;(t[n][0]||t[n][2])&&this.tri(t[n],t[a],r[a],s),i&&this.tri(t[n],r[a],r[n],s)}}}box(e,t,n){let[r,i,a]=t.map(e=>e*.5),o=[[-r,-i,a],[r,-i,a],[r,i,a],[-r,i,a],[-r,-i,-a],[r,-i,-a],[r,i,-a],[-r,i,-a]].map(t=>sd(e,t));for(let[e,t,r,i]of[[0,1,2,3],[5,4,7,6],[1,5,6,2],[4,0,3,7],[3,2,6,7],[4,5,1,0]])this.quad(o[e],o[t],o[r],o[i],n)}rod(e,t,n,r,i=n,a=6){let o=new V(...t).sub(new V(...e)),s=o.length(),c=new Ht().setFromUnitVectors(new V(0,1,0),o.normalize());this.at(e,c,()=>this.profile(a,[[0,0],[n,0,r],[i,s,r],[0,s,r]]))}addTo(e,t){let n=new Bn;n.name=t;for(let e of[0,1]){if(!this.positions[e].length)continue;let t=new Hr;t.setAttribute(`position`,new Ar(this.positions[e],3)),t.setAttribute(`color`,new Ar(this.colors[e],3)),e||t.computeVertexNormals();let r=new fi(t,e?new ei({vertexColors:!0}):new ta({vertexColors:!0,roughness:.68,metalness:.045}));r.castShadow=r.receiveShadow=!e,n.add(r)}return e.add(n),n}};function ld(e,t,n,r=8){e.profile(r,[[0,0],[.76,0,Hu],[.83,.065,zu],[.83,.145,Bu],[.76,.21,t],[.68,.21,n],[.68,.27,zu],[.72,.32,n],[0,.32,n]])}function ud(e,t,n,r){e.rod([0,t,0],[0,t+.54,0],.032,Yu),e.rod([0,t+.49,0],[0,t+.62,0],.063,G,0);let i=[[0,t+.47,0],[-.27,t+.53,.06],[-.54,t+.48,0],[-.43,t+.35,.03],[-.57,t+.25,0],[-.27,t+.29,.06],[0,t+.24,0]];for(let t=0;t<2;t++){let r=(n,r,a,o)=>t?e.tri(i[n],i[r],i[a],o):e.tri(i[a],i[r],i[n],o);r(0,1,5,n),r(0,5,6,n),r(1,2,3,n),r(3,4,5,n),r(1,3,5,n)}r===3&&e.at([-.23,t+.403,.05],[0,0,Fu/4],()=>e.box([0,0,0],[.122,.122,.038],Lu))}function dd(e,t){let n=new cd,r=t>1;ld(n,0xa4988c,Yu),n.profile(8,[[.52,.3],[.38,.81,[Yu,7484456]],[.68,.91,Ju],[.71,1,Yu],[.73,1.055,r?G:Xu],[.41,1.055,Ju],[.42,1.49,Hu],[0,1.49,Ju]]),n.repeat(4,()=>{n.rod([0,.245,.596],[0,.89,.49],.111,Ju,.096),n.rod([0,.302,.59],[0,.4,.577],.126,r?G:zu,.119),n.rod([0,.71,.52],[0,.97,.666],.088,Xu),n.rod([0,1,.535],[0,1.518,.535],.081,Xu),n.rod([0,1.055,.535],[0,1.115,.535],.089,Ru)},Fu/4),n.repeat(4,()=>{n.rod([-.337,.35,.38],[.312,.81,.356],.049,Xu),n.rod([.337,.35,.374],[-.312,.81,.35],.049,Ju)}),n.profile(8,[[.4,1.41],[.818,1.435,Yu],[.845,1.526,r?G:Ru],[.891,1.544,$u],[.888,1.58,r?Lu:Zu],[.53,1.77,[1357158,755803,2214498,688474]],[.625,1.781,$u],[.624,1.81,2403915],[.35,1.998,[5626965,2733658,4378439,1813339]],[.416,2.006,$u],[.416,2.04,Zu],[.127,2.299,[Qu,4508240,6940492,4114787]],[.122,2.36,G],[0,2.494,Lu]]),n.repeat(8,e=>{let t=e%2?1:-1;n.rod([.119*t,1.585,.823],[.087*t,1.668,.683],.013,$u,.01,4),n.rod([.086*t,1.591,.823],[.055*t,1.655,.718],.012,5823077,.01,4),n.rod([0,1.82,.583],[0,1.885,.498],.013,1339467,.011,4),n.rod([0,2.04,.39],[0,2.139,.29],.014,2861136,.011,4)}),n.repeat(4,()=>{n.at([0,1.542,.832],[-.552,0,Fu/4],()=>{n.box([0,0,0],[.159,.159,.064],G),n.box([0,0,.038],[.082,.082,.021],Lu)})}),r&&(n.repeat(4,()=>{n.rod([0,1.58,.867],[0,1.786,.578],.035,G),n.rod([0,1.81,.6],[0,2.027,.38],.035,Lu),n.rod([0,2.04,.407],[0,2.314,.114],.03,Lu)},Fu/8),n.at([0,2.275,0],[-.34,0,0],()=>ud(n,0,2217306,t))),t===3&&n.repeat(4,()=>{n.box([0,.775,.55],[.36,.434,.047],Zu),n.at([0,.57,.55],[0,0,Fu/4],()=>n.box([0,0,0],[.25,.25,.04],Zu)),n.at([0,.739,.59],[0,0,Fu/4],()=>n.box([0,0,0],[.166,.166,.02],Lu))}),n.addTo(e,`Watchtower`);let i=new cd;i.box([0,0,.723],[.21,.155,.805],Yu),i.box([0,.058,.807],[.17,.079,.641],Xu),i.box([0,-.02,.82],[.232,.138,.142],G);for(let e of[-1,1])i.rod([0,0,.924],[e*.411,0,.853],.083,r?G:Xu,.073),i.rod([e*.395,0,.86],[e*.664,0,.64],.076,r?Ru:Ju,.053),i.rod([e*.633,0,.671],[e*.71,0,.604],.063,Lu,.05),i.rod([e*.664,0,.632],[0,0,.493],.015,Wu);let a=i.addTo(e,`Bow`),o=new cd;for(let e of t===3?[-.17,0,.17]:[0]){let t=e?1.09:1.19;o.rod([e,.105,.528],[e,.105,t],.042,Lu),o.rod([e,.105,t-.081],[e,.105,t+.137],.128,r?Lu:Wu,0,4)}let s=o.addTo(a,`Arrows`);return e.userData.muzzleY=1.3,(e,n,r)=>{a.rotation.y=n,a.position.y=1.189-.065*r,a.rotation.x=-.12*Math.sin(Fu*r),a.scale.x=1+(.065+.043*t)*r,s.position.z=-.53*Math.sin(r*Fu),s.visible=r<.74}}function fd(e,t){let n=new cd,r=t>1;ld(n,Vu,9999013,12),n.profile(12,[[.68,.32],[.61,.57,[9472668,0xb0aab7,0x9994a5]],[.629,.59,Bu],[.588,.804,[0xb2a9b2,9867168]],[.739,.84,zu],[.755,.923,Vu],[.755,.995,qu],[.8,1.055,Gu],[.799,1.11,r?G:Ku],[.62,1.137,Gu],[.55,1.201,Bu],[0,1.201,zu]]),n.repeat(8,()=>{n.box([0,.82,.655],[.285,.354,.222],0xa9a4b0),n.box([0,.998,.655],[.305,.064,.243],0xcfc3c1),r&&n.rod([0,.819,.783],[0,.819,.809],.068,G,.07,4)},Fu/8),n.repeat(4,()=>{n.box([0,.615,.667],[.196,.353,.068],qu),n.box([0,.659,.708],[.184,.282,.045],Gu),n.at([0,.534,.692],[0,0,Fu/4],()=>n.box([0,0,0],[.133,.133,.082],Gu)),n.at([0,.627,.741],[0,0,Fu/4],()=>n.box([0,0,0],[.1,.1,.021],r?Lu:G))}),n.addTo(e,`Battlement`);let i=new cd;for(let e of[-1,1])i.box([e*.406,.162,0],[.249,.326,.76],qu),i.box([e*.4,.237,0],[.271,.284,.683],Gu),i.box([e*.4,.383,0],[.257,.033,.672],Ku),i.at([e*.38,.381,0],[0,0,-e*Fu/2],()=>{i.profile(10,[[.34,0],[.341,.075,qu],[.363,.083,Ku],[.362,.19,Gu],[.321,.245,Ku],[.255,.25,Gu],[.211,.26,Hu],[.197,.292,Ru],[.145,.326,G],[.085,.333,Lu],[0,.347,Bu]]),t===3&&i.profile(8,[[.174,.31],[.141,.386,G],[0,.556,Lu]])});let a=i.addTo(e,`Carriage`);a.position.y=1.123;let o=new cd;o.profile(12,[[0,-.734],[.199,-.717,Bu],[.362,-.645,Gu],[.421,-.542,Ku],[.421,-.428,Gu],[.448,-.416,Ru],[.449,-.32,G],[.42,-.29,Lu],[.392,-.193,zu],[.338,.278,[Bu,3949147,3553099]],[.371,.298,Hu],[.37,.394,r?G:Vu],[.331,.429,zu],[.304,.654,Bu],[.376,.682,Hu],[.411,.726,r?G:Vu],[.411,.926,zu],[.435,.933,Ru],[.433,1.032,G],[.382,1.071,Lu],[.29,1.072,r?G:Vu],[.261,1.026,zu],[.245,.694,Hu],[0,.694,t===3?ad(0xfe5727):789018]]),r&&o.repeat(4,()=>{o.box([0,.006,.365],[.135,.575,.065],Gu),t===3&&(o.box([0,.795,.406],[.136,.177,.053],Ru),o.rod([0,.789,.412],[0,.848,.57],.082,Lu,0,5))});let s=o.addTo(a,`Barrel`),c=Fu/2-.392;return s.rotation.x=c,e.userData.muzzleY=1.926,(e,t,n)=>{a.rotation.y=t,s.position.set(0,.394-.099*n,-.286*n),s.rotation.x=c-.132*n+.04*Math.sin(2*Fu*n),a.rotation.x=-.055*n}}function pd(e,t){let n=new cd,r=t>1,i=ad(5897215);ld(n,Uu,ed),n.profile(8,[[.72,.305],[.685,.39,Uu],[.52,.47,ed],[.417,.848,td],[.461,.904,Wu],[.63,.968,ed],[.691,1.075,Uu],[.691,1.126,r?G:Wu],[.551,1.138,ed],[.502,1.14,i],[.428,1.109,ed],[.232,1.106,1586277],[.19,1.112,td],[0,1.113,ad(2657023)]]),n.repeat(8,()=>{n.at([0,1.117,.358],[0,0,0],()=>{n.profile(4,[[.026,0],[0,.009,i]],0)})}),n.repeat(4,()=>{n.box([0,.568,.478],[.232,.488,.164],ed),n.at([0,.649,.577],[0,0,Fu/4],()=>n.box([0,0,0],[.17,.17,.042],i)),n.at([0,.39,.617],[-.329,0,0],()=>{n.profile(5,[[.143,0],[.192,.177,Uu],[.12,.473,5674197],[0,.69,Wu]])})}),n.repeat(4,()=>{n.at([0,1.075,.531],[.337,0,0],()=>{n.profile(5,[[.139,-.128],[.169,.06,Uu],[.129,.148,r?G:Wu],[.118,.229,td],[0,r?.667:.481,[i,5226239,Wu,3776511,i]]])})},Fu/4),n.addTo(e,`Ice crown`);let a=new cd;a.profile(6,[[0,-.633],[.432,-.127,[ad(1287679),ad(2156287),td,ed,ad(183551),3636463]],[.423,.17,[ad(7667711),ad(2547711),0x9beaff,4373247,ad(7208959),4055039]],[0,.671,[ad(0xeaffff),ad(6548991),0xc3ffff,2662370,ad(0xafffff),4709370]]]);let o=a.addTo(e,`Glacier`),s=new cd;s.repeat(3+t,e=>{let n=e%2?.075:-.118,a=t===3?.741:.637,o=t===3?.116:r?.079:.053;s.at([0,n,a],[.195,0,0],()=>{s.profile(4,[[0,-o*1.7],[o,0,[i,ad(2276090)]],[0,o*2.23,[ad(0xfaffff),i]]])})});let c=s.addTo(e,`Ice shards`);return e.userData.muzzleY=1.884,(e,n,r)=>{o.rotation.y=e*.69,o.position.y=1.873+.078*Math.sin(e*2.65)+.157*r,o.scale.setScalar(1+r*.163),c.position.y=1.877+Math.cos(e*2.65)*.065,c.rotation.y=-e*.913-(t-1)*.69*r,c.rotation.z=.186+.26*r,c.scale.setScalar(1+.33*Math.sin(Fu*r))}}function md(e,t){let n=new cd,r=t>1,i=4399460,a=ad(0xe479ff);ld(n,Ru,i),n.profile(8,[[.711,.289],[.681,.365,G],[.537,.45,i],[.377,.837,nd],[.391,.878,G],[.42,.911,Ru],[.47,1.081,i],[.53,1.133,G],[.547,1.184,a],[.53,1.241,Ru],[.412,1.263,Lu],[.352,1.274,i],[0,1.344,a]]),n.repeat(4,()=>{n.at([0,.67,.476],[-.368,0,0],()=>{n.box([0,0,0],[.292,.5,.098],i),n.at([0,0,.064],[0,0,Fu/4],()=>{n.box([0,0,0],[.222,.222,.054],G),n.box([0,0,.045],[.148,.148,.056],a)})})}),n.repeat(4,()=>{n.rod([0,.279,.681],[0,.944,.439],.108,Ru,.074),n.rod([0,.31,.747],[0,.923,.504],.05,G,.036)},Fu/4);for(let e of[-1,1]){let t=t=>e*t,r=[[t(.314),.93,0],[t(.628),1.163,0],[t(.797),1.582,0],[t(.734),1.997,0],[t(.554),2.288,0]],o=[.147,.182,.129,.081,0],s;r.forEach(([t,r,i],a)=>{let c=[.81,.579,.106,-.37,-.5][a]*e,l=Array.from({length:8},(e,n)=>{let s=(n-.5)*Iu/8;return[t+Math.sin(s)*o[a]*Math.cos(c),r-Math.sin(s)*o[a]*Math.sin(c),i+Math.cos(s)*o[a]]});if(s)for(let e=0;e<8;e++){let t=(e+1)%8,r=a===1?Ru:a===4||e===0?Lu:G;n.tri(s[e],s[t],l[t],r),a!==4&&n.tri(s[e],l[t],l[e],r)}s=l}),n.at(r[1],[0,0,-.49*e],()=>{n.profile(6,[[.206,-.11],[.215,-.056,G],[.222,.063,i],[.206,.117,G],[0,.119,Lu]]),n.at([0,0,.211],[0,0,Fu/4],()=>n.box([0,0,0],[.108,.108,.04],a))})}n.addTo(e,`Arcane spires`);let o=new cd,s=new Vi(.488,1),c=s.attributes.position,l=[5834401,7868628,0x9e25ed,0xb337ff,0xcf69ff,0xe597ff,0xffccff];for(let e=0;e<c.count;e+=3){let t=e=>[c.getX(e),c.getY(e),c.getZ(e)],n=t(e),r=t(e+1),i=t(e+2),a=(n[1]+r[1]+i[1])*.46-(n[0]+r[0]+i[0])*.185+(n[2]+r[2]+i[2])*.218;o.tri(n,r,i,ad(l[Math.max(0,Math.min(6,Math.floor(2.2+a*4.9)))]))}s.dispose();let u=o.addTo(e,`Storm core`),d=new cd;d.at([0,0,0],[.47,.18,-.537],()=>{d.profile(18,[[.519,-.027],[.572,-.027,Ru],[.572,.026,G],[.519,.026,Lu],[.519,-.027,Ru]]),d.repeat(4,()=>{d.at([0,0,.556],[0,0,Fu/4],()=>d.box([0,0,0],[.108,.108,.103],Lu))})}),r&&d.at([0,0,0],[-.53,0,.568],()=>{d.profile(18,[[.546,-.027],[.585,-.027,Ru],[.585,.027,G],[.546,.027,Lu],[.546,-.027,Ru]])}),t===3&&d.repeat(4,()=>{d.at([0,.087,.743],[0,0,0],()=>{d.profile(5,[[0,-.2],[.104,0,G],[0,.219,a]])})});let f=d.addTo(e,`Astrolabe`),p=new cd,m=[[.099,.489,.165],[-.171,.262,.459],[.056,.22,.455],[-.136,-.117,.507]];for(let e=0;e<3;e++)p.rod(m[e],m[e+1],e===0?.023:.061,ad(0xfff9ff),e===2?.009:.061,4);let h=p.addTo(e,`Arc`);return e.userData.muzzleY=1.87,(e,n,r)=>{let i=1.864+.046*Math.sin(e*2.1);u.position.y=h.position.y=f.position.y=i,u.scale.setScalar(1+.04*Math.sin(e*3.94)+.124*r),h.scale.copy(u.scale),f.rotation.y=e*.817+r*1.83,f.rotation.z=r*.57,h.scale.multiplyScalar(1+r*.32),h.rotation.y=Math.sin(e*2.42)*.336+r*t*.64}}function hd(e,t,n){let r=new cd,i=new cd,a={venom:6936117,solar:0xffb113,quake:0xff4930,rune:0xeb57b8}[n],o=ad({venom:0xccff57,solar:0xfff77b,quake:0xffb12d,rune:0xff9be5}[n]),s={venom:2451540,solar:0xd88422,quake:5780296,rune:5256589}[n],c=t>1?G:Ru;ld(r,c,s);let l=n===`quake`?1.12:1.35;r.profile(8,[[.71,.29],[.59,.43,Hu],[.58,.46,c],[.46,l-.22,[s,Bu]],[.58,l-.19,zu],[.62,l-.09,c],[.55,l,s],[0,l,zu]]),r.repeat(4,()=>{r.box([0,.68,.521],[.16,.43,.105],Hu),r.box([0,.7,.58],[.084,.29,.048],o),t>=2&&r.rod([.18,.33,.61],[.18,l-.1,.53],.084,c,.048)}),t===3&&r.repeat(8,()=>r.rod([0,l-.06,.5],[0,l+.33,.72],.09,G,0)),n===`venom`?(i.profile(12,[[.28,0],[.51,.1,$u],[.64,.46,[Zu,s]],[.7,.49,Ru],[.7,.61,c],[.55,.63,zu],[.47,.56,$u],[0,.56,o]]),i.repeat(3,()=>{i.rod([0,0,.43],[0,.52,.73],.063,zu),i.rod([0,.49,.72],[0,.76,.7],.091,c,0)}),i.repeat(5,e=>{let t=.7+.15*e%.53;i.at([0,t,.28],[0,0,0],()=>i.profile(7,[[0,-.14],[.127,-.045,a],[.127,.045,o],[0,.15,o]]))})):n===`solar`?(i.at([0,.62,0],[Fu/2,0,0],()=>{i.profile(16,[[.53,-.1],[.68,-.1,c],[.68,.1,Ru],[.53,.1,G],[.53,-.1,o]]),i.repeat(12,e=>i.rod([0,0,.6],[0,0,e%2?.79:.96],.11,e%2?G:a,0,4)),i.profile(12,[[0,-.46],[.39,-.14,a],[.39,.14,o],[0,.46,ad(0xfffee1)]])}),r.repeat(2,()=>r.rod([0,l-.23,.47],[0,l+.44,.51],.16,Ru,.07))):n===`quake`?(i.profile(8,[[.54,-.12],[.72,.14,Hu],[.46,.67,[s,zu]],[.47,.73,a],[.39,.79,Hu],[.29,.75,o],[0,.63,o]]),i.repeat(7,e=>{i.rod([0,.13,.7],[0,.64,.44],.044,o,.029),i.rod([0,.14,.64],[0,.53,.83],.14,zu,.075,4),i.rod([0,.53,.83],[0,.66,.9],.08,a,0,4),i.rod([0,.69,.17],[0,.89+e%3*.13,.23],.11,e%2?o:a,0,4)})):(i.profile(5,[[0,.03],[.39,.64,[nd,a]],[.31,.8,o],[0,1.35,[a,o]]]),i.repeat(4,()=>{i.rod([0,0,.25],[0,.43,.67],.096,G),i.rod([0,.43,.67],[0,1.18,.58],.11,s,.025),i.rod([0,.71,.67],[0,.93,.62],.069,o,.042)}),i.profile(12,[[.72,.54],[.73,.59,o],[.67,.61,G],[.67,.55,o]])),r.addTo(e,`base`);let u=i.addTo(e,`focus`);return e.userData.muzzleY=l+.58,(e,t,r)=>{u.position.y=l+(n===`quake`?r*.2:.052*Math.sin(e*2)),u.rotation.y=n===`solar`?t:e*(n===`rune`?.48:.22);let i=Math.sin(r*Fu);n===`venom`&&(u.rotation.z=.18*i,u.position.y+=.12*i),n===`solar`&&(u.rotation.x=-.19*i),n===`rune`&&(u.rotation.y+=1.55*r,u.position.y+=.21*r),u.scale.set(1+.11*r,1+(n===`quake`?-.24*i:.14*r),1+.11*r)}}function gd(e,t,n){let r=new cd,i=new cd,a=new cd,[o,s,c]={prism:[1201001,2408144,7274490],moon:[3285852,7358922,0xe1daff],chrono:[7815469,0xc4752e,0xffdd71],salute:[9643330,0xf0324a,0xffe4a1]}[n],l=ad(c),u=t>1?G:Ru;ld(r,u,o),r.profile(10,[[.65,.26],[.7,.39,o],[.67,.46,u],[.46,.82,[o,zu]],[.53,1.04,o],[.64,1.09,u],[.61,1.21,o],[.5,1.26,Lu],[0,1.26,Hu]]),r.repeat(5,()=>{r.rod([0,.38,.63],[0,.94,.45],.09,u,.052,4),r.rod([0,.45,.676],[0,.75,.56],.04,l,.026,4),t>1&&r.box([0,1.17,.6],[.17,.19,.13],G),t>2&&r.rod([0,1.18,.6],[0,1.53,.77],.115,l,0,5)});let d=(e,t,n,r)=>e.profile(32,[[t-n,-.036],[t,-.036,r],[t,.036,r],[t-n,.036,r],[t-n,-.036,r]]);if(n===`prism`){i.profile(6,[[0,-.56],[.54,.04,[3593966,1478850,9651967]],[.46,.32,[5832703,5027839,0xfd89f2]],[0,.8,[l,ad(0xf0ffff),2484701]]]),i.repeat(6,()=>i.rod([0,.04,.53],[0,.74,0],.024,l,.012,4));for(let e=0;e<2;e++)a.at([0,0,0],[e?.64:-.64,0,0],()=>d(a,.77+e*.08,.045,e?G:l));a.repeat(3,e=>a.rod([0,-.17,.78],[0,.1,.78],.096,ad([0xff9ddf,9895935,0xfff0a0][e]),0,4))}else if(n===`chrono`)i.profile(10,[[0,-.66],[.52,-.66,Ru],[.58,-.59,G],[.53,-.47,Lu],[.38,-.46,zu],[.4,-.37,3965855],[.08,0,[0xc8eaff,6923980]],[.4,.37,[7851497,0xc7faff]],[.38,.46,2381438],[.54,.48,zu],[.58,.58,G],[.51,.66,Lu],[0,.66,Ru]]),i.repeat(4,()=>{i.rod([0,-.54,.48],[0,.54,.48],.058,u),i.rod([0,-.38,.405],[0,0,.07],.08,l,.037),i.rod([0,0,.07],[0,.24,.31],.037,l,.055)},Fu/4),i.at([0,0,0],[Fu/2,0,0],()=>d(i,.78,.044,G)),a.at([0,0,0],[Fu/2,0,0],()=>a.repeat(12,e=>a.rod([0,0,.69],[0,0,e%3?.8:.9],e%3?.034:.065,l,.035,4)));else if(n===`moon`){let e=e=>{let t=(.27+1.46*e)*Fu;return[[.71*Math.cos(t),.71*Math.sin(t),0],[.71*Math.cos(t)+.48*Math.sin(Fu*e),.71*Math.sin(t),0]]};for(let t=0;t<24;t++){let[n,r]=e(t/24),[a,o]=e((t+1)/24),s=e=>[e[0],e[1],.156],c=e=>[e[0],e[1],-.156];i.quad(s(n),s(a),s(o),s(r),t%4==1?Wu:l),i.quad(c(n),c(r),c(o),c(a),l),i.quad(c(n),c(a),s(a),s(n),9798140),i.quad(c(r),s(r),s(o),c(o),G)}i.at([.28,.035,.08],[Fu/2,0,0],()=>i.repeat(5,()=>i.rod([0,0,0],[0,0,.355],.16,ad(0xffdb57),0,4))),a.at([0,0,0],[.24,0,.22],()=>{d(a,.83,.039,s),a.repeat(4,()=>a.rod([0,-.08,.8],[0,.14,.8],.08,l,0,4))})}else{for(let e=-1;e<=1;e++)i.at([e*.36,e?-.26:-.05,0],[.03,0,-e*.28],()=>{i.profile(8,[[.17,-.48],[.219,-.39,zu],[.207,-.36,G],[.199,-.18,s],[.205,-.04,Wu],[.206,.13,s],[.206,.26,Wu],[.208,.41,s],[.293,.405,G],[.292,.49,Lu],[0,.88,e?2073458:Ku]]),i.rod([0,.8,0],[0,.94,0],.064,l,0)});a.profile(12,[[.58,-.6],[.725,-.38,[s,o]],[.75,-.26,G],[.73,-.16,Ku],[.69,-.13,Lu],[.68,-.27,o]]),a.repeat(8,()=>a.box([0,-.32,.722],[.11,.11,.064],l))}r.addTo(e,`Pedestal`);let f=i.addTo(e,`Celestial focus`),p=a.addTo(e,`Orbit`);return e.userData.muzzleY=n===`salute`?2.62:1.94,(e,t,r)=>{let i=Math.sin(r*Fu);f.position.y=p.position.y=1.935+(n===`salute`?-.22*i:Math.sin(2.5*e)*.07+r*.12),f.rotation.y=n===`salute`?t:n===`prism`?e*.73+r*.44:.3*Math.sin(.8*e)+.32,f.rotation.z=n===`chrono`?Fu*r:n===`moon`?-.35+.26*i:0,f.scale.setScalar(1+(n===`salute`?0:.12)*r),p.rotation.y=n===`chrono`?f.rotation.y:e*.9+r*.42,p.rotation.z=n===`chrono`?-e*.46+r*.87:0}}var _d={archer:dd,cannon:fd,frost:pd,storm:md,...Object.fromEntries([`prism`,`chrono`,`moon`,`salute`].map(e=>[e,(t,n)=>gd(t,n,e)]))};function vd(e,t=1,n=0){let r=new Bn;r.name=e;let i=l(e)?Fl(cd,ld,r,t,e):_d[e]?_d[e](r,t):hd(r,t,e);if(n){let e=new cd,t=ad(n===1?0xffed69:7665919);e.repeat(8,()=>e.rod([0,.26,.79],[0,.26,.94],.074,t,0,4)),e.addTo(r,`branch-trim`)}let a=n?Ll(cd,r,Eu.indexOf(e),parseInt(wu[e].color.slice(1),16),n,e):null,o={archer:.21,cannon:.36,frost:.32,storm:.22,venom:.35,solar:.38,quake:.45,rune:.37,prism:.31,chrono:.48,moon:.39,salute:.36,grove:.4,gale:.31,bell:.49,tide:.41,wisp:.25,lotus:.42,phoenix:.46,void:.5};return r.userData.recovery=o[e]*(n===1?.92:n===2?1.09:1),r.userData.tick=(e,r=.66,o=0)=>{let s=Math.sin(o*Fu),c=o**(t===1?1.5:t===2?1:.75),l=n===1?c*(.86+.14*Math.cos(4*Fu*o)):n===2?c+.11*s:c;i(e,r,l*(.67+.11*t)),a?.(e,o)},r.userData.tick(0),r}var yd=new Map,bd=new Ii().toNonIndexed(),xd=new Vi(1),Sd=new Vi(1,1),Cd=new Wi(1,.26,4,10).toNonIndexed(),wd=(e,t,n)=>new V(e,t,n),Td=wd(0,1,0),Ed=2103606,Dd=6567223,Od=0xffb62b,kd=0xfff3c4,Ad=7439268,jd=3883358,Md=0xafc9dd,Nd=class{xyz=[];rgb=[];add(e,t,n,r,i){let a=i?.isQuaternion?i:new Ht().setFromEuler(new Sn(...i||[])),o=new fn().compose(wd(...n),a,wd(...r)),s=new U(t),c=new V,l=e.getAttribute(`position`);for(let e=0;e<l.count;e++)c.fromBufferAttribute(l,e).applyMatrix4(o),this.xyz.push(c.x,c.y,c.z),this.rgb.push(s.r,s.g,s.b)}box(e,t,n,r){this.add(bd,e,t,n,r)}oval(e,t,n,r){this.add(xd,e,t,n,r)}ball(e,t,n,r){this.add(Sd,e,t,n,r)}band(e,t,n){this.add(Cd,e,t,[n,n,n])}pipe(e,t,n,r,i=r,a=7){let o=wd(...n).sub(wd(...t)),s=o.clone().multiplyScalar(.5).add(wd(...t)),c=new Ri(i,r,o.length(),a).toNonIndexed();this.add(c,e,s.toArray(),[1,1,1],new Ht().setFromUnitVectors(Td,o.normalize()))}bake(){let e=new Hr;return e.setAttribute(`position`,new Ar(this.xyz,3)),e.setAttribute(`color`,new Ar(this.rgb,3)),e.computeVertexNormals(),e}};function Pd(e,t,n,r,i=kd){for(let a of[-1,1]){let o=a*t,s=[0,a*.27,a*.19];e.ball(Ed,[o,n,r],[.106,.093,.042],s),e.oval(i,[o,n,r+.016],[.094,.085,.044],s),e.oval(Ed,[o*.87,n+.013,r+.058],[.033,.056,.02],s),e.box(Ed,[o,n+.071,r+.011],[.201,.045,.083],[0,a*.28,a*.33])}}function Fd(e,t,n){let r=9095730,i=5477154;e.pipe(Dd,[0,.17,0],[0,.5,0],.155,.209),e.pipe(Ed,[0,.226,0],[0,.31,0],.18,.19),e.box(Od,[0,.26,.18],[.115,.079,.027]),e.ball(0xb52439,[0,.484,0],[.261,.105,.235]),e.pipe(0xe02a35,[0,.48,-.17],[.112,.347,-.44],.101,0,5),e.pipe(0xff593c,[0,.49,-.15],[-.132,.406,-.34],.08,0,5),t.ball(r,[0,0,0],[.315,.262,.269]),t.ball(i,[0,-.116,.105],[.235,.142,.18]),t.oval(r,[0,-.043,.289],[.08,.074,.078]),t.box(Ed,[0,-.132,.273],[.24,.033,.024]),Pd(t,.122,.004,.247,0xfff397);for(let[a,o]of n)o.box(Ed,[.098*a,.071,.024],[.148,.142,.211]),o.pipe(Dd,[.09*a,.09,0],[.088*a,.23,0],.082,.069),e.pipe(i,[.142*a,.432,0],[.285*a,.32,0],.109,.077),o.oval(r,[.288*a,.307,.048],[.107,.119,.128]),t.pipe(r,[a*.216,.004,0],[a*.486,.158,-.08],.143,0,5),t.pipe(3766323,[a*.29,.033,.079],[a*.444,.137,-.035],.065,0,5),t.pipe(kd,[a*.092,-.17,.278],[a*.108,-.08,.299],.033,0,5);return t.band(Od,[.33,-.045,.066],.055),t.pipe(i,[0,.196,-.055],[0,.296,-.184],.088,0,6),t.pipe(i,[0,.129,-.157],[0,.206,-.29],.072,0,6),{neck:[0,.744,.025],tilt:-.426,scale:1.025,stride:.89}}function Id(e,t,n){let r=0xf6631d,i=0xffebbd;e.oval(0xc54418,[0,.294,-.01],[.199,.215,.292],[-.2,0,0]),e.pipe(r,[0,.248,-.159],[0,.443,-.401],.065,.146),e.pipe(i,[0,.443,-.401],[0,.594,-.602],.147,0),e.oval(3158119,[0,.409,.121],[.271,.14,.241]),e.pipe(5392040,[.073,.447,.063],[.233,.36,-.33],.1,0,5),t.ball(r,[0,0,0],[.312,.239,.25]),t.ball(i,[0,-.093,.213],[.223,.103,.145]),t.oval(Ed,[0,-.061,.336],[.078,.056,.054]),Pd(t,.128,.023,.209);for(let[a,o]of n)o.box(4597047,[a*.1,.063,-.042],[.147,.126,.191],[-.05,0,0]),o.oval(r,[a*.101,.174,-.088],[.094,.137,.127]),e.oval(r,[-a*.174,.299,.083],[.091,.097,.131]),o.oval(Ed,[-a*.217,.263,.131],[.087,.082,.126]),t.pipe(Ed,[a*.173,.123,-.061],[a*.327,.421,-.132],.134,0,5),t.pipe(r,[a*.175,.111,-.015],[a*.306,.366,-.088],.137,0,5),t.pipe(9447224,[a*.194,.155,.048],[a*.279,.317,-.026],.067,0,5),t.pipe(i,[a*.158,-.103,.128],[a*.352,-.05,.031],.105,0,5);return{neck:[0,.601,.183],tilt:-.38,scale:.91,stride:.82}}function Ld(e,t,n){e.pipe(jd,[0,.19,0],[0,.54,0],.188,.274),e.box(Od,[0,.28,.198],[.142,.082,.041]),e.pipe(0xa21c34,[0,.55,-.133],[0,.067,-.272],.141,.226,6),t.ball(Ed,[0,-.028,0],[.299,.256,.28]),t.pipe(Ad,[0,.038,0],[0,.165,0],.351,.32,10),t.ball(Ad,[0,.141,0],[.329,.169,.322]),t.pipe(Md,[0,.03,0],[0,.073,0],.355,.355,10),t.pipe(jd,[0,-.231,0],[0,-.1,0],.279,.335,10),t.box(Md,[0,-.056,.309],[.054,.232,.083]),t.box(Od,[0,.057,.347],[.081,.092,.041],[0,0,.785]),t.oval(0xd72241,[0,.281,-.045],[.089,.174,.363],[-.19,0,0]),t.oval(0xff4550,[0,.361,.03],[.076,.105,.242],[-.035,0,0]);for(let[r,i]of n)i.box(Ed,[r*.104,.076,.027],[.181,.152,.23]),i.box(Ad,[r*.106,.153,0],[.165,.16,.175]),e.oval(Ad,[r*.255,.468,0],[.155,.139,.166]),i.oval(jd,[-r*.298,.336,.049],[.11,.117,.124]),t.box(0xffbe31,[r*.123,-.036,.259],[.16,.055,.023],[0,r*.42,r*.16]),t.box(Ad,[r*.245,-.064,.161],[.115,.263,.111],[0,r*.68,0]),t.oval(Od,[r*.334,.12,0],[.031,.041,.041]);let r=n[0][1];return r.pipe(Od,[.318,.358,.12],[.318,.358,.213],.227,.211,8),r.pipe(0xb71735,[.318,.358,.2],[.318,.358,.228],.187,.184,8),r.box(Od,[.318,.358,.229],[.14,.14,.025],[0,0,.785]),{neck:[0,.767,.012],tilt:-.362,scale:1.028,stride:.91}}function Rd(e,t,n){let r=6566597,i=3744100,a=6488052;e.pipe(r,[0,.056,0],[0,.55,0],.298,.147,9),e.pipe(Od,[0,.066,0],[0,.102,0],.302,.29,9),e.oval(i,[0,.441,0],[.272,.155,.242]),e.box(Od,[0,.408,.23],[.109,.109,.039],[0,0,.785]),t.ball(Ed,[0,-.036,0],[.243,.226,.222]),t.pipe(i,[0,.067,0],[0,.123,0],.38,.412,10),t.pipe(9852924,[0,.123,0],[0,.145,0],.412,.318,10),t.pipe(r,[0,.119,0],[0,.379,-.05],.284,.131,9),t.pipe(r,[0,.379,-.05],[.117,.528,-.212],.131,0,9),t.pipe(Od,[0,.146,0],[0,.213,-.012],.282,.245,9),t.oval(a,[0,.201,.256],[.078,.096,.065]);for(let[e,r]of n)t.oval(a,[e*.092,-.049,.198],[.044,.072,.034]),r.oval(i,[-e*.266,.352,.043],[.125,.127,.127]),r.oval(Ed,[-e*.301,.352,.122],[.093,.087,.108]);let o=n[0][1];return o.pipe(9786163,[.317,.11,.188],[.441,.689,.188],.031),o.pipe(Od,[.43,.634,.188],[.452,.719,.188],.058,.115),o.oval(a,[.462,.789,.188],[.112,.134,.112]),{neck:[0,.619,0],tilt:-.45,scale:1.04,stride:1.27}}function zd(e,t,n,r){let i=r?.metal??0xc83928,a=r?.color??0xff6741,o=3679027;e.ball(i,[0,.389,0],[.317,.313,.227]),e.pipe(o,[0,.163,0],[0,.335,0],.276,.312,9),e.pipe(Dd,[0,.267,0],[0,.336,0],.307,.325,9),e.box(Od,[0,.299,.31],[.14,.113,.042]),e.box(o,[0,.299,.335],[.078,.056,.017]),t.ball(i,[0,0,0],[.278,.247,.251]),t.ball(a,[0,-.111,.177],[.246,.143,.15]),t.box(o,[0,-.101,.319],[.273,.028,.015]),t.oval(i,[0,-.04,.302],[.093,.054,.05]),t.band(Od,[0,-.087,.352],.035),Pd(t,.113,.039,.229,r?.color??0xffcd36),t.oval(o,[0,.191,-.097],[.265,.139,.249]);for(let[a,s]of n)s.box(o,[a*.14,.079,.028],[.22,.158,.248]),s.box(jd,[a*.14,.165,0],[.202,.146,.214]),s.box(Od,[a*.14,.161,0],[.213,.041,.22]),e.oval(i,[a*.334,.417,0],[.158,.158,.162]),e.oval(r?.metal??jd,[a*.33,.545,0],[.193,.131,.214]),e.pipe(r?.color??Md,[a*.379,.559,0],[a*.518,.735,0],.081,0,6),s.oval(i,[-a*.407,.31,.119],[.141,.145,.164]),s.pipe(o,[-a*.409,.335,.115],[-a*.382,.401,.059],.137,.133),t.pipe(kd,[a*.148,-.154,.279],[a*.18,.013,.277],.054,0),r||(t.pipe(o,[a*.163,.111,-.061],[a*.272,.121,-.059],.119,.103),t.pipe(0xffcc78,[a*.248,.12,-.061],[a*.381,.187,-.096],.098,.071),t.pipe(kd,[a*.381,.187,-.096],[a*.404,.354,-.099],.071,0),t.pipe(o,[a*.091,.239,-.085],[a*.13,.353,-.156],.084,0,5));if(r)return Hd(e,t,n[0][1],r),{neck:[0,.727,.047],tilt:-.396,scale:1.94,stride:1.48};let s=n[0][1];s.pipe(Dd,[.358,.122,.142],[.533,.679,.189],.046,.072),s.pipe(9455145,[.477,.511,.172],[.602,.924,.207],.107,.148,8),s.pipe(jd,[.499,.582,.179],[.522,.654,.186],.126,.135,8),s.pipe(jd,[.565,.807,.199],[.591,.901,.206],.151,.162,8);for(let e=0;e<6;e++){let t=Math.cos(e*Math.PI/3),n=Math.sin(e*Math.PI/3);s.pipe(Md,[.55+.083*t,.727,.19+.083*n],[.55+.227*t,.727-.06*t,.19+.227*n],.054,0,5)}return{neck:[0,.727,.047],tilt:-.396,scale:1.773,stride:1.32}}function Bd(e,t){let n=[new Nd,new Nd,new Nd,new Nd];return{...(0,{goblin:Fd,runner:Id,guard:Ld,mage:Rd,boss:zd}[e])(n[0],n[1],[[-1,n[2]],[1,n[3]]],t),geometry:n.map(e=>e.bake())}}function Vd(e,t){let n=t?`boss-`+t.id:e;yd.has(n)||yd.set(n,Bd(e,t));let r=yd.get(n),i=new Bn,a=new na({vertexColors:!0});i.userData.material=a;let[o,s,c,l]=r.geometry.map(e=>{let t=new fi(e,a);return t.castShadow=!0,t.receiveShadow=!0,i.add(t),t});i.scale.setScalar(r.scale),s.position.set(...r.neck),s.rotation.x=r.tilt,r.height??=new lr().setFromObject(i,!0).max.y,i.userData.height=r.height;let u=e===`mage`,d=Math.random()*Math.PI*2;return i.userData.tick=(t,n=0)=>{let i=n*(Math.PI*2/r.stride)+d,a=Math.sin(i),f=Math.cos(i),p=u?.061+.059*Math.sin(3.8*t+d):.032+.019*Math.cos(i*2)+.009*Math.sin(4*t+d);o.position.y=p,o.rotation.z=.046*a,s.position.y=r.neck[1]+p*1.26,s.rotation.z=-.042*a,s.rotation.x=r.tilt+.027*Math.cos(i*2),s.rotation.y=.095*a+.076*Math.sin(t*2+d);let m=u?.026:e===`runner`?.109:.083;c.position.set(0,u?p:Math.max(0,f)*.066,m*a),l.position.set(0,u?p:Math.max(0,-f)*.066,-m*a)},i}function Hd(e,t,n,{color:r,metal:i,id:a}){let o=(e,n,i,a=r)=>{for(let o=0;o<e;o++){let s=o/(e-1)-.5;t.pipe(o%2?a:r,[s*.45,.19,0],[s*i,n-.16*Math.abs(s),-.04],.087,0,5)}},s=(t,n,i)=>{let a=(e,n)=>[Math.cos(e*Math.PI/t)*n,.72+Math.sin(e*Math.PI/t)*n,-.24];for(let o=0;o<=t;o++)o&&e.pipe(Od,a(o-1,n),a(o,n),.031),i?e.pipe(r,a(o,n),a(o,n+.17),.066,0,5):e.oval(r,a(o,n),[.061,.061,.061])},c=(t,n)=>{for(let a of[-1,1])for(let o=0;o<t;o++)e.pipe(o%2?i:r,[a*.22,.55,-.14],[a*(.75-o*.032),.58+n-o*.15,-.32],.133,0,5)},l=(e,n)=>{for(let i of[-1,1]){let a=e=>[i*(.16+.32*Math.sin(e*n)),.09+e*.48,-.06];for(let n=0;n<e;n++){let o=n/e,s=(n+1)/e;t.pipe(n===e-1?r:Od,a(o),a(s),(1-o)*.105,(1-s)*.105),n&&e>3&&t.pipe(r,a(o),[a(o)[0]+i*.13,a(o)[1]+.12,-.11],.052,0)}}};switch(t.pipe(Od,[0,.147,0],[0,.21,0],.283,.268,12),t.oval(r,[0,.175,.255],[.066,.105,.052]),e.oval(r,[0,.422,.234],[.086,.115,.044]),a){case`ice`:o(5,.58,.83,kd),c(3,.43);break;case`ruin`:t.box(jd,[0,.26,0],[.55,.21,.41]),o(3,.47,.4);break;case`time`:s(12,.52,!1),o(3,.46,.57,Od);break;case`venom`:t.ball(i,[0,.28,0],[.41,.19,.35]);for(let e of[-1,0,1])t.oval(r,[e*.219,.36,.225],[.065,.052,.074]);break;case`aegis`:s(6,.47,!0),o(5,.41,.48,Od);break;case`rush`:c(5,.57),l(2,1);break;case`storm`:c(3,.68),o(3,.54,.69,kd);break;case`mist`:t.pipe(i,[0,.18,0],[0,.61,-.21],.37,0,8),t.band(r,[0,.34,.105],.07);break;case`bloom`:for(let e=-3;e<=3;e++)t.oval(e%2?r:i,[.36*Math.sin(e*.53),.06+.36*Math.cos(e*.53),-.12],[.116,.19,.11],[0,0,-e*.53]);break;case`gravity`:s(4,.55,!1),t.band(r,[0,.31,.05],.135);break;case`shell`:l(3,3.65),t.box(jd,[0,.26,-.04],[.46,.21,.36]);break;case`silence`:l(3,2.85),t.box(Ed,[0,-.1,.314],[.31,.09,.05]);break;case`purge`:c(6,.65),s(8,.42,!1);break;case`blink`:s(2,.57,!0),o(3,.49,.28);break;case`pack`:l(3,1.92),o(3,.38,.42,Od);break;case`drain`:l(3,2.4),c(4,.29);break;case`night`:t.band(r,[0,.31,0],.17),l(2,1.4);break;case`thief`:o(7,.39,.77,Od),t.oval(Od,[0,.31,-.05],[.133,.14,.133]);break;case`roots`:l(5,1.98);break;case`void`:s(9,.53,!0),l(3,2.9),c(5,.46)}n.pipe(Ed,[.38,.07,.16],[.58,.85,.16],.045,.064),n.pipe(Od,[.53,.68,.16],[.56,.77,.16],.086,.096);let u=[.59,.91,.16];[`ruin`,`shell`,`pack`].includes(a)?(n.box(i,u,[.49,.23,.25],[0,0,-.25]),n.box(r,u,[.17,.26,.27],[0,0,-.25])):[`time`,`gravity`,`night`,`void`,`blink`].includes(a)?(n.band(Od,u,.157),n.oval(r,u,[.112,.112,.112])):(n.pipe(r,u,[.66,1.21,.16],.142,0,5),n.pipe(i,u,[.55,.73,.16],.142,.047,5))}var{sin:Ud,cos:Wd,PI:Gd}=Math,Kd=2*Gd,qd={archer:[.22,.19,.09,0,.03],cannon:[.39,.27,.1,.17,.17],frost:[.34,.09,0,0,.05],storm:[.28,.06,.21,.03,.06],venom:[.43,.12,.07,0,.12],solar:[.29,.19,.04,0,.07],quake:[.42,.13,.11,.24,.2],rune:[.37,.04,.15,.04,.05],prism:[.29,.08,.14,0,.05],chrono:[.43,-.16,.13,.07,.04],moon:[.28,.12,.31,0,.035],salute:[.4,.2,.14,.12,.1],grove:[.43,.08,.1,0,.17],gale:[.34,.22,.29,.07,.04],bell:[.39,.13,.06,0,.13],tide:[.37,.21,.1,.1,.06],wisp:[.29,.12,.15,.04,.04],lotus:[.44,.06,.16,.07,.045],phoenix:[.41,.17,.17,.14,.09],void:[.47,-.15,.21,.15,.18]};function Jd(e,t,n){let{type:r,lvl:i=1,mod:a,chain:o,tower:s}=t,c=qd[r];if(c)for(let t of o){let l=e.view.mobs.get(t);if(!l)continue;let u=l.userData;(r===`frost`||r===`grove`||r===`cannon`&&a===2||r===`quake`&&a===1||r===`chrono`&&a===2)&&(u.chill=r);let d=(.67+.16*i+(a?.14:0))*(t.type===`boss`?.46:1)*(t===o[0]?1:.7);u.strike={shape:c,angle:Math.atan2(t.x-s.x,t.z-s.z),scale:d,type:r,age:0,tint:parseInt(n.slice(1),16)}}}function Yd(e,t,n){let r=e.userData,i=r.strike,a=r.material,o=r.chill===`grove`,s=r.chill===`quake`||r.chill===`cannon`||r.chill===`chrono`;if(t.slow>0||(r.chill=null),a.color.setHex(t.slow>0?o?0xb1f793:s?0xffdf9b:8643327:t.poison>0?0xb8ff81:t.mark>0?0xff9aec:0xffffff),!i){a.emissive.setHex(t.slow>0?o?1586183:s?3350533:12361:0),a.emissiveIntensity=1;return}let[c,l,u,d,f]=i.shape,p=i.age/c,m=Ud(Gd*p**.54)*(1-p)*i.scale,h=i.type===`storm`?Ud(26*p):i.type===`bell`?Wd(15*p):1,g=i.angle-e.rotation.y,[_,v,y,b]=e.children,x=l*m*h;_.rotation.x=x*Wd(g),_.rotation.z-=x*Ud(g),_.rotation.y=u*m*h;let S=f*m*(i.type===`void`?1:Wd(p*7));_.scale.set(1+S*.32,1-S,1+S*.32);let C=d*i.scale*Ud(Gd*p)**2;_.position.y+=C,y.position.y+=C*.86,b.position.y+=C*.86,v.position.y+=C-S*.68,v.rotation.x+=x*Wd(g)*1.24,v.rotation.y+=u*m*h*1.3,v.rotation.z-=x*Ud(g),a.emissive.setHex(i.tint),a.emissiveIntensity=(.18+.39*i.scale)*Math.max(0,1-p*1.85)**2,i.age+=n,i.age>=c&&(_.rotation.x=_.rotation.y=0,_.scale.setScalar(1),r.strike=null)}function Xd(e,t,n,r,i){if(!(t.slow>0||t.poison>0||t.mark>0))return;let a=e.ctx,[o,s]=e.point(t,.12),c=r*(t.type===`boss`?.67:.43),l=i*3+(n.userData.seed||0);if(a.save(),t.slow>0){let i=t.deep>0,u=n.userData.chill===`grove`,d=n.userData.chill===`chrono`,f=n.userData.chill===`quake`||n.userData.chill===`cannon`||d,p=i?5:3;a.globalAlpha=Math.min(1,t.slow*4)*.86,a.strokeStyle=u?`#98dc41`:f?`#ffb955`:`#aafaff`,a.lineWidth=Math.max(1,r*.037),a.beginPath(),a.ellipse(o,s,c,c*.48,0,0,Kd),a.stroke();for(let t=0;t<p;t++){let n=t/(p-1)-.5,r=o+c*n*1.96,m=s+c*(.4-n*n*1.4),h=c*(i?.78:.43)*(.87+.13*Ud(l+t));if(u){let n=t%2?-1:1;e.line([[r,m],[r+c*.13*n,m-h*.44],[r-c*.12*n,m-h*.91]],c*.12,`#7ec542`),e.circle(r-c*.12*n,m-h*.91,c*.098,`#dbff7c`)}else if(d){let n=l*.6+t*Kd/p;e.line([[o+c*Wd(n)*.64,s+c*Ud(n)*.29],[o+c*Wd(n)*1.18,s+c*Ud(n)*.56]],c*.096,`#ffe981`)}else if(f){let n=l*1.8+t*Kd/3;e.circle(o+c*Wd(n),s-c*.65+.27*c*Ud(n),.13*c,`#ffdf79`)}else a.fillStyle=t%2?`#e0ffff`:`#5ae0ff`,a.beginPath(),a.moveTo(r-c*.17,m),a.lineTo(r+n*h,m-h),a.lineTo(r+c*.17,m),a.fill()}}if(t.poison>0)for(let r=0;r<3;r++){let u=(i*.98+r/3+(n.userData.seed||0))%1,d=c*(.12+.1*Ud(Gd*u)),f=o+(r%2?-1:1)*c*(.83+.22*Ud(l+r)),p=s-c*1.8*u;a.globalAlpha=Math.min(1,t.poison*3)*Ud(Gd*u),e.circle(f,p,d,`#6aaf12`),e.circle(f-d*.18,p-d*.28,d*.66,`#edff7a`)}if(t.mark>0){let n=c*(1.02+.1*Ud(l*1.9));a.globalAlpha=Math.min(1,t.mark*4);for(let t of[-1,1]){let r=o+t*n,i=s-c*.72;e.line([[r-t*c*.28,i-c*.38],[r,i],[r-t*c*.28,i+c*.38]],Math.max(1.3,c*.14),`#ff68db`),e.circle(r,i,.09*c,`#fff3fc`)}}a.restore()}var{sin:Zd,cos:Qd,PI:$d}=Math,ef=$d*2,tf=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);function nf(e,t,n,r,i,a,o,s=!1){let c=e.ctx;for(let l=0;l<i;l++){let u=l*ef/i+a,d=t+r*Qd(u),f=n+r*.79*Zd(u);c.save(),c.translate(d,f),c.rotate(u);let p=Math.max(2,r*.1);s?(c.fillStyle=o,c.beginPath(),c.moveTo(-2*p,0),c.lineTo(0,-p),c.lineTo(1.7*p,0),c.lineTo(0,p),c.fill(),e.line([[-p,0],[p,0]],1.5,`#ffffff`)):e.line([[-p,0],[p,0]],2,o),c.restore()}}function rf(e,t,n,r,i,a){let[o,s]=t,[c,l]=n,u=[];for(let t=0;t<=16;t++){let n=t/16,r=a?16*Zd(t*35+i*38):-e.view.px*.8;u.push([o+(c-o)*n,s+(l-s)*n+Zd(n*$d)*r])}e.line(u,a?7:4,r+`88`),e.line(u,a?2:1,`#fffce1`);let[d,f]=u[Math.floor(i*23)%17];e.halo(d,f,13,r),e.circle(d,f,3,`#ffffff`)}function af(e,t,n,r,i,a){let{id:o,color:s,metal:c}=r,[l,u]=e.point(t,.2),[d,f]=e.point(t,1.5),p=e.ctx;if(n.warning){e.ring(t.x,t.z,1.12,s,a,!0),nf(e,l,u,i*1.08,4,-a,s,!0);return}let m=(r.duration-n.active)/60;if(!([`roots`,`storm`].includes(o)&&ql(e.view.game,t))){if((o===`storm`||o===`void`)&&rf(e,e.body(n.enemy),[d,f],s,a,o===`storm`),o===`ruin`)for(let e=0;e<13;e++){let t=e*2.4,r=Math.min(1,m*2,n.active/28),a=m<.5?Math.abs(Zd(m*ef)):0,o=l+Qd(t)*i*r,d=u+i*(.62*Zd(t)-a*(1+e%3));p.save(),p.translate(o,d),p.rotate(t+a),p.fillStyle=e%3?`#695261`:c,p.fillRect(-i*.18,-i*.19,i*.37,i*.35),p.fillStyle=e%3?`#c1a8a6`:s,p.fillRect(-i*.18,-i*.19,i*.37,i*.1),p.restore()}else if(o===`ice`){for(let t=-3;t<=3;t++){let r=i*Math.min(1,m*5,n.active/18),a=l+r*t*.26,o=u+r*(.38-Math.abs(t)*.1),s=[a+r*t*.11,o-r*(t%2?1.35:1.9)];p.fillStyle=t%2?`#36aef4ce`:`#79efffb8`,p.beginPath(),p.moveTo(a-r*.25,o),p.lineTo(...s),p.lineTo(a+r*.28,o),p.fill(),e.line([[a-r*.21,o],s,[a,o-r*.49]],1.6,`#e7ffff`)}nf(e,d,f,i,5,a,`#e8ffff`,!0)}else if(o===`venom`||o===`mist`)for(let t=0;t<12;t++){let n=(a*.56+t*.37)%1,r=l+i*Zd(7*t+a),d=u-n*i*2;e.halo(r,d,i*(1-.63*n),s),o===`venom`&&(e.circle(r,d,i*.14,c),e.circle(r-1,d-1,i*.08,s))}else if(o===`time`)nf(e,d,f,i,12,0,s),e.line([[d,f-i*.69],[d,f],[d+i*.6*Qd(a),f+i*.6*Zd(a)]],2,`#fff9be`);else if(o===`roots`)for(let t of[-1,1]){let n=Array.from({length:20},(e,n)=>[d+t*i*.68*Zd(n*.65),u-n*i*.09]);e.line(n,5,`#49341b`),e.line(n,2,s)}else o===`night`&&(e.circle(d,f,i*.74,s),e.circle(d-3,f-2,i*.69,`#180e42da`));e.ring(t.x,t.z,1.05,s,-a,!0)}}function of(e){let{view:t,ctx:n}=e,{game:r,px:i}=t,{rival:a,duel:o}=r,{id:s,color:c}=a,l=tf?.matches?0:t.time;n.save();let[u,d]=e.point(t.gate.position,1.2);e.halo(u,d,2.7*i,c);for(let t=0;t<22;t++){let n=(l*.21+t*.713)%1,r=u+Qd(7*t+l)*(1+n)*i,a=d+i*(s===`ice`?3*n-2:1-n*3);e.circle(r,a,i*.08*Zd(n*$d),t%2?c:`#fffada`)}if(!o)return n.restore();let[f,p]=e.body(o.enemy),m=1-o.warning/180,h=o.active/a.duration,g=Math.max(i*1.25,16),_=n.createRadialGradient(innerWidth/2,innerHeight/2,0,innerWidth/2,innerHeight/2,Math.hypot(innerWidth,innerHeight)/2);if(_.addColorStop(.5,c+`00`),_.addColorStop(1,c+(o.warning?`58`:`28`)),n.fillStyle=_,n.fillRect(0,0,innerWidth,innerHeight),e.ring(o.enemy.x,o.enemy.z,1.23,c,l),nf(e,...e.point(o.enemy),g,6,l,c,!0),o.warning||o.active){for(let t of r.towers)o.targets.includes(t.id)&&af(e,t,o,a,i,l);if(s===`venom`||s===`roots`){let t=s===`venom`?3:o.warning?1:(1-h)*9;e.ring(o.x,o.z,t,c,l,!0)}if(o.warning){if(o.targets.length>0&&o.targets.length<=3)for(let t of r.towers)o.targets.includes(t.id)&&rf(e,[f,p],e.point(t,1.3),c,l,!1);nf(e,f,p,g*(2-m),12,l*1.5,c,!0),e.halo(f,p,g*m*1.7,c)}else{let u=(a.duration-o.active)/60;if(u<.65){let t=u/.65;n.globalAlpha=1-t,e.ring(o.enemy.x,o.enemy.z,1+4*t,c,l,!0),nf(e,f,p,g*(1+2.6*t),14,t,c,!0),n.globalAlpha=1}if(s===`blink`&&rf(e,e.point(o,1),[f,p],c,l,!0),s===`bloom`||s===`drain`||s===`pack`){for(let t of r.enemies)if(t!==o.enemy&&Math.hypot(t.x-o.enemy.x,t.z-o.enemy.z)<=5){let n=e.body(t);e.halo(...n,i,c),s===`drain`&&rf(e,n,[f,p],c,l,!1),s===`bloom`&&(e.line([[n[0]-5,n[1]],[n[0]+5,n[1]]],3,`#fff9e4`),e.line([[n[0],n[1]-5],[n[0],n[1]+5]],3,`#fff9e4`)),s===`pack`&&e.ring(t.x,t.z,.6,c)}}if(s===`gravity`)for(let t of r.shots)t.tower&&rf(e,e.point(t.tower,1.5),e.body(t.target),c,l*.15,!1);if(s===`rush`)for(let n=1;n<12;n++){let[a,s]=r.road.at(Math.max(0,o.enemy.d-n*.16));e.halo(...t.screen(a,s,.3),i*(1-n/13),n%2?`#ffbc21`:c)}if([`aegis`,`purge`,`void`,`gravity`,`shell`,`silence`].includes(s)){let t=s===`shell`?6:32,r=Array.from({length:t+1},(e,n)=>[f+g*Qd(n*ef/t),p+g*Zd(n*ef/t)]);e.line(r,3,c),n.fillStyle=s===`void`?`#3d114787`:c+`33`,n.fill(),nf(e,f,p,g,8,-l,c,!0),s===`silence`&&e.line([[f-i,p-i],[f+i,p+i]],3,c)}if(s===`thief`)for(let t=0;t<12;t++){let n=t*2.4;e.circle(f+Qd(n)*i*3*h,p+Zd(n)*i*3*h,4,`#ffd947`)}}}n.restore()}var{sin:sf,cos:cf,min:lf,max:uf,sqrt:df}=Math,ff=1.65;function pf(e,t,n,r){let i=(n+df(n*n+34*(e-t)))/17;if(r<i)return e+n*r-8.5*r*r;let a=r-i;return t+uf(0,a*((17*i-n)*.19-8.5*a))}function mf(e){let t=new wi(new Ii,new na,36),n=new zn,r=[0xffe1b5,7891063,0xc8926a,9929348,2638984,0xddb28c];for(let e=0;e<t.count;e++)t.setColorAt(e,new U(r[e%r.length]));return t.frustumCulled=!1,t.castShadow=!0,e.add(t),e=>{for(let r=0;r<t.count;r++){let i=uf(0,e-r%3*.21-r%7*.024),a=.1+r%6*.026,o=2.4*r,s=.45+lf(1,i*1.25)*(.5+r%5*.43),c=(r%5<2?.54:0)+a*.5;n.position.set(cf(o)*s,pf(.85,c,2.1+r%7*.45,i),sf(o)*s),n.rotation.set(r+lf(i,.88)*7,o,lf(i,.88)*5),n.scale.set(a*1.36,a,a*.87),n.updateMatrix(),t.setMatrixAt(r,n.matrix)}t.instanceMatrix.needsUpdate=!0}}function hf(e,t,n,r){t.visible=!1;let i=0,a=n.map(({kind:n,delay:a,end:o})=>{let s=new Hr;for(let[e,n]of Object.entries(t.geometry.attributes))s.setAttribute(e,new Dr(n.array.slice(3*i,3*o),3));i=o,s.computeBoundingBox();let c=s.boundingBox.getCenter(new V),l=new fi(s.center(),t.material.clone());l.castShadow=!0,l.position.copy(c),e.add(l);let u=n===`keep`,d=u||n===`roof`;u&&(r.position.sub(c),l.add(r));let f=u?1.93:Math.atan2(c.x,c.z)+(d?.65:.26*sf(a*12)),p=new V(cf(f),0,-sf(f)),m=u?1.08:d?1.22:n===`tower`?.56:.33,h=u?.92:n===`tower`||d?.47:.23;return e=>{let t=uf(0,e-a),r=lf(1,t/(d?.65:.46));if(l.material.color.setScalar(1-.63*r),l.material.emissive.setRGB(1,.24,.04).multiplyScalar(uf(0,1-e*3)),n===`courtyard`){l.scale.y=1-.64*r,l.position.y=c.y*l.scale.y;return}let i=r*r*(2-r);l.quaternion.setFromAxisAngle(p,i*(u?1.6:d?1.22:1.38));let o=m*(d?r:i);l.position.set(c.x+sf(f)*o,pf(c.y,h,d?1.4:0,t),c.z+cf(f)*o)}}),o=mf(e);return e=>{for(let t of a)t(e);o(e)}}function gf(e,t){let{view:n,ctx:r}=e,[i,a]=e.point(n.castle.position,.65),o=n.px;r.save();let s=r.createRadialGradient(i,a,1.55*o,i,a,9*o);s.addColorStop(0,`#39132700`),s.addColorStop(1,`#1c0c20ba`),r.globalAlpha=lf(1,t*1.8),r.fillStyle=s,r.fillRect(0,0,innerWidth,innerHeight),t<.45&&(r.globalAlpha=1-t/.45,e.halo(i,a,3.2*o,`#ffb338`),e.ring(n.castle.position.x,n.castle.position.z,3.3*df(t/.45),`#ffdf9c`));for(let n=0;n<30;n++){let s=n>=17,c=t-(s?.75:.13)-n%6*.052;if(c<=0||c>1)continue;let l=2.4*n,u=(s?.4:1.04)+c*(1.1+n%4*.29),d=i+o*(cf(l)*u+c*.44),f=a+o*(sf(l)*u*.64-c*(s?2.85:1.35)+.36),p=o*(.37+n%4*.11)*lf(1,c*5);r.globalAlpha=.55*(1-c**1.5),e.circle(d,f,p,s?`#584655`:`#ae8070`),e.circle(d,f-p*.21,p*.9,s?`#79616a`:`#f6c995`)}for(let[n,s,c,l]of[[-.94,.26,.51,.34],[.16,.53,.78,.5],[.76,-.29,.91,.27]]){if(t<=c)continue;let u=i+o*n,d=a+o*s,f=o*lf(1,(t-c)*4)*l*(1+.18*sf(23*t+n*8));r.globalAlpha=.9,e.halo(u,d,f*1.9,`#ff5813`);for(let e=-1;e<=1;e++){let i=u+e*f*.41,a=f*(e?.63+.16*sf(19*t+e*2):1),o=sf(t*16+n+e)*a*.33;for(let e=0;e<3;e++)r.beginPath(),r.moveTo(i-a*.44,d),r.quadraticCurveTo(i-a*.5,d-a*.48,i+o,d-a*(1.74-.53*e)),r.quadraticCurveTo(i+a*.73,d+a*.46,i-a*.44,d),r.fillStyle=[`#fa5318`,`#ffab18`,`#fff4a8`][e],r.fill()}}for(let n=0;n<38;n++){let s=t-n%9*.035-(n%2?.72:0);if(s<0||s>1)continue;let c=2.4*n,l=.46+s*(1.5+n%4*.54),u=i+o*cf(c)*l,d=a+o*(sf(c)*l*.64-(3+n%6)*s+6*s**2);r.globalAlpha=1-s**2,e.halo(u,d,.17*o,`#ff5813`),e.circle(u,d,.045*o,n%3?`#ffae29`:`#fff3b1`)}r.restore()}var _f=.43,vf=.92,yf=[{side:-1,launch:.63,color:`#22dbff`,light:`#abfff6`},{side:1,launch:.96,color:`#ff487c`,light:`#ffc0eb`},{side:0,launch:1.29,color:`#ff940e`,light:`#ffec76`}],bf=yf.at(-1).launch+_f+vf;function xf(e,t,n){for(let{launch:r}of yf)e<r&&e+t>=r&&n(`firework`),e<r+_f&&e+t>=r+_f&&n(`saluteImpact`)}var{cos:Sf,sin:Cf,min:wf,max:Tf,exp:Ef}=Math;function Df(e,t,n,r,i){e.halo(t,n,r*2.5,i),e.line([[t,n-r],[t,n+r]],r*.23,`#fffde9`),e.line([[t-r*.7,n],[t+r*.7,n]],r*.23,`#fffde9`),e.circle(t,n,r*.34,`#ffffff`)}function Of(e,t,n,r,i,a,o){let s=e=>[t+r*e,n+i*e*(1.72-.72*e)],c=s(a);Df(e,...c,o*4,`#ffb52e`);for(let t=1;t<=16;t++){let n=a-t*.04;if(n<0)break;let r=s(n);e.ctx.globalAlpha=1-t/17,e.line([c,r],o*(2-t/10),t<6?`#fffcc8`:`#ffae29`),e.circle(r[0]+o*.46*t*Cf(t*5),r[1],o*.7,`#ffdc69`),c=r}}function kf(e,t,n,r,i,a,o){let{side:s,color:c,light:l}=t,u=s?36:52,d=wf(1,(vf-a)*3.8);e.ctx.globalAlpha=d*(.23+.77*Ef(-a*6)),e.halo(n,r,i*1.42,c),Df(e,n,r,o*(1+12*Ef(-a*9)),l);for(let t=0;t<u;t++){let f=2*Math.PI*t/u+s*.2+.05*Cf(t*9),p=i*((t%2?.61:.93)+.11*Sf(4*t)),m=p*Sf(f),h=p*Cf(f),g=e=>{let t=1-Ef(-4.6*e);return[n+m*t,r+h*t+i*.55*e*e]},_=.095+a*.069,v=g(a),y=g(Tf(0,a-_)),b=g(Tf(0,a-2*_)),x=.74+.26*Cf(29*a+5*t),S=t%3?c:l;e.ctx.globalAlpha=d*x*.52,e.line([b,y,v],o*1.5,S),e.ctx.globalAlpha=d*x,e.line([y,v],o*.8,l),t%6==0?Df(e,...v,o*3.5*x,l):e.circle(...v,o*x,`#fffde8`),a>_*2.4&&e.circle(...g(a-_*2.4),o*.6,l)}}function Af(e,t){if(t<=.2)return;let{ctx:n,view:r}=e,{w:i,h:a}=r.viewport,[o,s]=e.point(r.castle.position),c=wf(i,a),l=Tf(1.25,c/310);n.save();let u=n.createRadialGradient(o,s,0,o,s,c*.7);u.addColorStop(0,`#ffaf370c`),u.addColorStop(.31,`#291b551e`),u.addColorStop(.66,`#19144799`),u.addColorStop(1,`#0f103bd9`),n.globalAlpha=wf(1,(t-.2)/.86),n.fillStyle=u,n.fillRect(0,0,i,a),n.globalCompositeOperation=`lighter`;for(let u of yf){let{side:d,launch:f}=u,p=t-f,m=(p-_f)*(d?.76:1);if(p<0||m>=vf)continue;let h=o+d*.315*wf(i,a*1.33),g=s-(d?wf(a*.365,c*.62):wf(a*.485,c*.86));if(p<_f){let t=o+d*r.px*1.22,i=s-r.px*(d?1.7:2.7);n.globalAlpha=1,Of(e,t,i,h-t,g-i,p/_f,l)}else n.globalAlpha=.68*Ef(-m*5),e.halo(o+d*1.55*r.px,s-1.8*r.px,2.55*r.px,u.color),kf(e,u,h,g,d?wf(.145*i,.174*a):.18*c,m,l)}n.restore()}var{min:jf,max:Mf,sin:Nf,cos:Pf,PI:Ff}=Math,If=e=>jf(1,Mf(0,e)),Lf=e=>{let t=If(e);return t*t*(3-2*t)};function Rf(e){let t=.16,n=jf(e,1-e),r=(n<t?n*n/(2*t):n-t/2)/.84;return e<.5?r:1-r}function zf(e,t){let n=3.15+Mf(0,e.len/t-36)*.045,r=.46,i=r+n,a=i+.32,o=a+1.06;return{age:0,duration:o,frame(s){let c=If((s-r)/n),l=e.len*Rf(c),u=9*t,d=u*Math.tanh(jf(l,e.len-l)/u),f=0,p=0,m=0;for(let t=-8;t<=8;t++){let[n,r]=e.at(l+d*t/8),i=1-(t/9)**2;f+=n*i,p+=r*i,m+=i}let h=1-Lf(s/(r+n*.29)),g=Lf((c-.72)/.28);return{distance:l,portal:h,castle:g,retreat:Lf((s-a)/(o-a)),arrival:s-i,x:f/m,z:p/m-.35*h-.69*g}}}}function Bf(e,t){let{ctx:n,view:r}=e,{road:i,level:a}=r.game,{distance:o,arrival:s}=t;if(s>=.62)return;let c=Mf(1.6,r.px*.055),l=o*(1-1.08/i.len),u=e=>r.screen(...i.at(e),.44+.55*(1-Lf(e/1.8))),[d,f]=u(l),p=Lf((r.intro.age-.18)/.37)*(1-Lf(s/.32));if(!p&&s<0)return;n.save(),n.globalAlpha=p;let m=[d,f];for(let t=1;t<=38;t++){let r=l-t*.145*a.scale;if(r<0)break;let i=u(r),o=1-t/39;if(n.globalAlpha=p*o*o,e.line([m,i],c*5*o,`#6d32d7bb`),e.line([m,i],c*2.9*o,`#23c7ff`),e.line([m,i],c*1.15*o,`#e1ffff`),t%2){let n=c*(2+t*.28);e.circle(i[0]+n*Nf(t*5),i[1]+n*Pf(t*7),c*.96,`#eeffff`)}m=i}if(n.globalAlpha=p,e.halo(d,f,c*13,`#297fff`),e.circle(d,f,c*3.45,`#5dfaff`),e.line([[d,f-c*6],[d,f+c*6]],c*.75,`#fff9cb`),e.line([[d-c*5,f],[d+c*5,f]],c*.75,`#fff9cb`),e.circle(d,f,c*2.35,`#ffffff`),s>0){let t=s/.62;n.globalAlpha=(1-t)**2,e.halo(d,f,r.px*2.8,`#ffd049`);for(let n=0;n<24;n++){let i=n*Ff/12,a=r.px*(1-(1-t)**3)*(1.45+.48*Nf(n*4));e.circle(d+Pf(i)*a,f+Nf(i)*a-r.px*t,c,`#fff7b5`)}}n.restore()}var Vf=e(`Громар Рагнар Торгар Краг Маргул Варг Дроган Бранн Хорн Ургат`,`Gromar Ragnar Torgar Krag Margul Varg Drogan Brann Horn Urgat`).split(` `),Hf=e(`Камнелом|Гроза дорог|Ледяной Клык|Терновый Рог|Железнобок|Громовержец|Пепельный|Ночной Клык|Расколотый Рог|Несокрушимый`,`Stonebreaker|Scourge of the Roads|Frostfang|Thornhorn|Ironhide|Stormcaller|Ashen|Nightfang|Split Horn|Unbroken`).split(`|`);function Uf(e,t,n){let r=0;for(let i=1;i<=t;i++){let a=ju(e,i),o=i===t?n:a.length;for(let e=0;e<o;e++)a[e]===`boss`&&r++}return r}function Wf({level:e,wave:t,spawned:n,enemies:r}){return Uf(e,t,n)>r.filter(e=>e.type===`boss`).length}function Gf({level:e,wave:t,spawned:n}){let r=Uf(e,t,n-1),i=Vf[(e.index+r)%Vf.length],a=Hf[(e.chapter+Math.floor(r/Vf.length))%Hf.length];return{first:r===0,name:i+` `+a}}var{sin:Kf,cos:qf,PI:Jf,min:Yf,max:Xf}=Math,Zf=(e,t,n)=>{let r=Xf(0,Yf(1,(e-t)/(n-t)));return r*r*(3-2*r)},Qf=1.46,$f=3.8;function ep(e){let t=Zf(e,2.85,$f),n=Zf(e,0,.88)*(1-t),r=Xf(0,Yf(1,(e-.83)/.63)),i=Xf(0,e-Qf);return{focus:n,retreat:t,leap:r,impact:i,emerge:Zf(e,.79,1.32),advance:Zf(e,.84,Qf)*(1-t),title:Zf(e,Qf,1.78)*(1-Zf(e,2.82,3.28)),charge:Zf(e,.22,.82)*(1-Zf(e,.82,1.25)),thud:Kf(i*24)*Math.exp(-i*9)}}function tp(e,t,n=[],r=null){let i=new Set;for(let e of n)e.traverse(e=>{e.isMesh&&i.add(e.material)});function a(e){for(let t of n)t.visible=e<.99,t.userData.shadow&&(t.userData.shadow.visible=t.visible);for(let t of i)t.transparent=e>0,t.opacity=1-e}return{age:0,duration:r?.duration??$f,boss:e,scale:t,frame:r?.frame??ep,fade:a,fall:r}}function np(e,t){let{age:n,scale:r,pose:i}=e.intro,{advance:a,emerge:o,leap:s,thud:c,focus:l}=i,u=t.userData;t.visible=o>0,u.shadow.visible=t.visible;let d=(e.portrait?1.37:1.52)*a,f=.75*a;t.position.x+=e.portrait?f:d,t.position.z+=e.portrait?-d:f,u.shadow.position.copy(t.position),u.shadow.position.y+=.03,u.shadow.scale.setScalar(1.9*o),t.position.y+=(1-s)*(.44+2.3*s),t.rotation.y+=((e.portrait?Jf/2:0)+.21-t.rotation.y)*l,t.rotation.x=.18*c-.1*Kf(Jf*s);let p=r*o*(1+.16*a);t.scale.set(p,p*(1-c*.16),p),u.tick(n,s*1.32),t.children[1].rotation.x-=.36*a,u.material.emissive.setRGB(.63,.08,.95).multiplyScalar(1-o+.09*a)}function rp(e){let{ctx:t,view:n}=e,{pose:r,boss:i,age:a}=n.intro,{focus:o,charge:s,impact:c}=r,{w:l,h:u}=n.viewport,d=n.px,[f,p]=e.point(n.gate.position,.88),m=n.mobs.get(i).userData.shadow.position,[h,g]=e.point(m);t.save();let _=t.createRadialGradient(h,g-d,.56*d,h,g-d,3.85*d);if(_.addColorStop(0,`#2b083200`),_.addColorStop(.52,`#21093077`),_.addColorStop(1,`#10091fdf`),t.globalAlpha=o,t.fillStyle=_,t.fillRect(0,0,l,u),t.globalCompositeOperation=`lighter`,s>0){t.globalAlpha=s,e.halo(f,p,2*d,`#d235ff`),e.halo(f,p,.94*d,`#fff3ff`);for(let n=0;n<32;n++){let r=(n*.618+a*1.28)%1,i=2.4*n+a*2.2,o=e=>[f+qf(i+e)*d*e*1.7,p+Kf(i+e)*d*e*1.44];t.globalAlpha=s*Kf(Jf*r),e.line([o(1-r),o(1.09-r)],.019*d,`#f4abff`)}}if(c>0&&c<1.38){let n=1-Math.exp(-5*c);c<.5&&(t.globalAlpha=(1-c*2)**2,e.halo(h,g,2.28*d,`#ff7825`),t.strokeStyle=`#ffdb72`,t.lineWidth=d*.06,t.beginPath(),t.ellipse(h,g,2.4*n*d,1.27*n*d,0,0,2*Jf),t.stroke());for(let n=0;n<50;n++){let r=n*2.4,i=(1.7+.7*Kf(n*5))*d,a=e=>{let t=i*(1-Math.exp(-3.6*e));return[h+qf(r)*t,g+Kf(r)*t*.55-d*e*(2.8+1.65*qf(n*4)-3.6*e)]};t.globalAlpha=(1-c/1.38)**2;let o=a(c);e.line([a(Xf(0,c-.065)),o],.022*d,`#ff6f14`),e.circle(...o,.022*d,`#fff5a4`)}}if(r.title>0)for(let n=0;n<24;n++){let i=(c*.56+n*.618)%1,a=(n%2?1:-1)*(1.13+.78*Kf(n*5)**2)+.1*Kf(7*i+n);t.globalAlpha=r.title*Kf(Jf*i)*.78,e.circle(h+d*a,g-d*(i*2.3-.16),.013*d*(1+Kf(n)*.5),`#ffad46`)}t.restore()}var{PI:ip,min:ap,max:op,sin:sp,cos:cp,exp:lp}=Math,up=Vt.smoothstep,dp=1.28,fp=2.85;function pp(e){let t=op(0,e-dp),n=up(e,2.05,fp);return{focus:up(e,0,.76)*(1-n),retreat:n,topple:ap(1,op(0,(e-.52)/.76))**2,impact:t,turn:up(e,0,.56),stagger:sp(ip*up(e,.05,.93)),title:up(e,1.35,1.63)*(1-up(e,2.22,2.62)),shake:sp(t*31)*lp(-t*10)}}function mp(e,t){e.updateMatrixWorld(!0);let n=[],r=[],i=[],a=new V;for(let o of e.children){let{position:e,color:s}=o.geometry.attributes;for(let c=0;c<e.count;){let l=c,u=n.length,d=new V,f=i.length,p=.5+.5*sp(f*76.4);do for(let i=0;i<3;i++,c++)a.fromBufferAttribute(e,c).applyMatrix4(o.matrixWorld).sub(t),d.add(a),n.push(a.x,a.y,a.z),r.push(s.getX(c)+p*.35,s.getY(c)+p*.08,s.getZ(c)*.68);while(c<e.count&&c-l<72&&s.getX(c)===s.getX(l)&&s.getY(c)===s.getY(l)&&s.getZ(c)===s.getZ(l));d.divideScalar(c-l);let m=f*2.4,h=1.1+1.05*cp(f*13.7),g=1.35+2.75*p,_=(g+Math.sqrt(g**2+28*op(0,d.y)))/14;i.push({start:u,end:n.length,center:d,rise:g,hit:_,dx:h*cp(m),dz:h*sp(m)})}}let o=new Hr,s=new Ar(n,3).setUsage(tt);o.setAttribute(`position`,s),o.setAttribute(`color`,new Ar(r,3));let c=new na({vertexColors:!0,side:2}),l=new fi(o,c);l.position.copy(t),l.frustumCulled=!1;let{shadow:u}=e.userData,d=new wi(u.geometry,u.material,i.length);d.frustumCulled=!1,l.add(d),e.parent.add(l);let f=new Sn,p=new fn,m=new fn().makeRotationX(-ip/2);return{draw(e){c.emissive.setRGB(1,.32,.03).multiplyScalar(lp(-6*e));for(let[t,{start:r,end:o,center:c,dx:l,dz:u,rise:h,hit:g}]of i.entries()){let i=op(0,e-g),_=e<g?c.y+e*(h-7*e):op(0,i*(h*.42-7*i)),v=1-up(e,g*.72,.89+.09*h),y=ap(e,g+.22),b=c.x+l*y,x=c.z+u*y,S=.28*v/(1+_);p.makeScale(S,1,S).multiply(m).setPosition(b,.025,x),d.setMatrixAt(t,p),p.makeRotationFromEuler(f.set(u*y*4,h*y,-l*y*4));for(let e=r;e<o;e+=3)a.fromArray(n,e).sub(c).applyMatrix4(p).multiplyScalar(v),s.setXYZ(e/3,b+a.x,op(.02,_+a.y),x+a.z)}s.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,o.computeVertexNormals()},dispose(){l.removeFromParent(),d.dispose(),o.dispose(),c.dispose()}}}function hp(e,t){let n=t.position.clone(),r=t.rotation.y,{shadow:i,material:a,tick:o}=t.userData;t.rotation.order=`YXZ`;let s;return{boss:e,origin:n,duration:fp,age:0,frame:pp,draw(c,l){let{turn:u,stagger:d,topple:f,impact:p}=pp(c);if(!s){let i=(l?ip/2:0)+.1-r;t.rotation.y=r+Math.atan2(sp(i),cp(i))*u,t.rotation.z=f*1.55-d*.18,t.rotation.x=-.3*d,t.position.y=n.y+.54*f-.09*d,o(ap(dp,c)*.16,e.d),t.children[1].rotation.x-=.39*u,a.emissive.setRGB(1,.23,.03).multiplyScalar(.45*lp(-c*6)+.6*f**3),p>0&&(s=mp(t,n),t.visible=!1)}i.scale.setScalar(1.9*(1-up(p,0,.58))),s?.draw(p)},dispose(){s?.dispose(),i.removeFromParent(),t.removeFromParent(),a.dispose()}}}function gp(e){let{ctx:t,view:n}=e,{pose:r,fall:i,age:a}=n.intro,{focus:o,impact:s,topple:c}=r,{w:l,h:u}=n.viewport,d=n.px,[f,p]=e.point(i.origin),m=f-.72*d*c,h=p-d*(.94-.64*c);t.save();let g=t.createRadialGradient(m,h,.62*d,m,h,3.26*d);if(g.addColorStop(0,`#210f2400`),g.addColorStop(.55,`#260c2670`),g.addColorStop(1,`#110c21ed`),t.globalAlpha=o,t.fillStyle=g,t.fillRect(0,0,l,u),t.globalCompositeOperation=`lighter`,s===0){t.globalAlpha=.45*o;for(let t=0;t<32;t++){let n=t*2.4,r=(1.28+(t*.71+a*.44)%1*1.45)*d;e.line([[m+cp(n)*r,h+sp(n)*r],[m+cp(n)*(r+d*.32),h+sp(n)*(r+d*.32)]],.013*d,`#ffb759`)}}else{t.globalAlpha=lp(-s*5),e.halo(m,h,2.36*d,`#ff921d`),e.halo(m,h,1.12*d,`#fffada`),t.lineWidth=d*.06,t.strokeStyle=`#ffdb72`;let n=3.2*(1-lp(-5*s))*d;t.beginPath(),t.ellipse(m,p,n,.7*n,0,0,ip*2),t.stroke();for(let n=0;n<64;n++){let r=2.4*n,i=(1.6+sp(n*3.81))*d,a=e=>{let t=i*(1-lp(-4*e));return[m+t*cp(r),h+.72*t*sp(r)-d*e*(1.1+.99*cp(n*7))]},o=a(s);t.globalAlpha=(1-up(s,.28,1.18))*(.72+.28*sp(n+s*20)),e.line([a(op(0,s-.08)),o],.018*d,`#ff8427`),e.circle(...o,.022*d,`#ffe794`),n%5==0&&e.halo(...o,.15*d,`#ff9625`)}}t.restore()}var{sin:_p,cos:vp,PI:yp}=Math,bp=2*yp,xp=(e,t,n)=>e+(t-e)*n,Sp=(e,t,n)=>[xp(e[0],t[0],n),xp(e[1],t[1],n)],Cp=e=>({x:e.x,z:e.z}),wp={grove:.85,gale:.23,bell:.08,tide:1.57,wisp:.63,lotus:1.1,phoenix:1.68,void:.38},Tp={...Object.fromEntries(Object.entries(o).map(([e,t])=>[e,t.color])),solar:`#ffb732`,venom:`#aaff38`,rune:`#ff64dd`,storm:`#b56cff`,moon:`#a394ff`,chrono:`#ffcb4d`,prism:`#64fff0`,quake:`#ff6a2a`,archer:`#fff6b3`,frost:`#65f7ff`,cannon:`#ff9e35`,salute:`#ff6177`},Ep=[`#66ffef`,`#ff78c6`,`#ffd568`,`#90adff`,`#baff74`];function Dp(e,t,n,r,i,a=4){let o=e.ctx;o.fillStyle=i,o.beginPath();for(let e=0;e<2*a;e++){let i=r+yp*e/a,s=n*(e%2?.32:1);o.lineTo(t[0]+s*vp(i),t[1]+s*_p(i))}o.closePath(),o.fill()}function Op(e,t,n,r,i){let a=e.ctx;a.save(),a.translate(...t),a.rotate(r),a.fillStyle=i,a.beginPath(),a.moveTo(n,0),a.lineTo(-.34*n,-.34*n),a.lineTo(-n,0),a.lineTo(-.34*n,.34*n),a.fill(),a.fillStyle=`#ffffffc7`,a.beginPath(),a.moveTo(n,0),a.lineTo(-.34*n,-.34*n),a.lineTo(-n,0),a.fill(),a.restore()}function kp(e,t,n,r){e.line(t,n*1.95,r+`38`),e.line(t,n,r),e.line(t,Math.max(.92,n*.34),`#fffdee`)}function Ap(e,t,n,r,i,a=6){let o=[];for(let e=0;e<=a;e++){let i=r+e*bp/a;o.push([t[0]+vp(i)*n,t[1]+_p(i)*n*.72])}e.line(o,Math.max(1,n*.058),i);for(let t=0;t<a;t+=2)e.line([o[t],o[(t+2)%a]],Math.max(1,.04*n),i)}var{sin:jp,cos:Mp,PI:Np}=Math,Pp=2*Np,Fp=(e,t,n,r=1)=>[e[0]+Mp(t)*n,e[1]+jp(t)*n*r],Ip=(e,t)=>Math.atan2(t[1]-e[1],t[0]-e[0]);function Lp(e,t,n,r,i,a,o,s=1,c=0){let l=e.ctx;l.beginPath(),l.ellipse(...t,n,n*s,c,r,r+i,i<0),l.strokeStyle=o,l.lineWidth=Math.max(.88,a),l.lineCap=`round`,l.stroke()}function Rp(e,t,n,r,i,a,o=0){let s=e.ctx;s.save(),s.translate(...t),s.rotate(n),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(r*.35,o-i,r,o),s.quadraticCurveTo(r*.49,o+i,0,0),s.fillStyle=a,s.fill(),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(r*.35,o-i,r,o),s.quadraticCurveTo(r*.49,o-i*.31,0,0),s.fillStyle=`#fffde5b0`,s.fill(),s.restore()}function zp(e,t){let{type:n,lvl:r=1,mod:i,origin:a,target:o}=t,s=Tp[n],c=i===1?`#ffe576`:i===2?`#98ffff`:`#fffedc`,l=r+1,u=e.ctx;e.add(.19+r*.035,(t,d)=>{let f=e.point(a,a.h),p=Ip(f,e.body(o)),m=d*(.27+r*.073)*(.5+1.16*Math.sqrt(t));if(u.globalAlpha=.95*(1-t*t),e.halo(...f,m*1.28,s),n===`archer`||n===`cannon`)for(let i of[-1,1])for(let a=0;a<r;a++)Rp(e,Fp(f,p+i*(.64+a*.4),t*d*(.72-a*.11)),p+i*(.62+a*.32),m*(1-t)*1.12,d*(n===`cannon`?.19:.094),a?s:c);else if(n===`storm`||n===`solar`||n===`prism`)for(let i=0;i<3+r;i++){let a=Pp*i/(3+r)+t*1.7,o=Fp(f,a,m);n===`storm`?e.line([f,Fp(f,a+.45,m*.54),o],.046*d,i%2?c:s):Op(e,o,m*.32,a+(n===`prism`?Np/2:0),n===`prism`?Ep[i%5]:c)}else if([`grove`,`lotus`,`phoenix`,`moon`].includes(n))for(let n=0;n<2*l;n++){let r=Pp*n/(2*l)+t*(i===2?-2:2);Rp(e,Fp(f,r,.14*m),r,m*(1-t*.6),m*.24,n%2?s:c,m*.23)}else if(n===`frost`||n===`rune`||n===`chrono`||n===`void`)Ap(e,f,m,i===2?t*2:-t*2,s,n===`frost`?6:4),r>=2&&Ap(e,f,m*.7,t*2,c,n===`frost`?3:4);else for(let n=0;n<l;n++){let i=n*Pp/l+t*3;Lp(e,f,m,i,Pp/l*.67,d*.052,n%2?c:s,.68),r>1&&e.circle(...Fp(f,i,m,.68),d*.065,c)}r===3?Dp(e,f,m*(1-t)*.93,p,c,i?6:4):e.circle(...f,d*.102*(1-t),c)})}function Bp(e,t){let{type:n,lvl:r=1,mod:i,target:a,origin:o,chain:s}=t,c=Tp[n],l=e.ctx,u=i===1?`#ffdf67`:i===2?`#96ffff`:`#fffce8`,d=(.66+.145*r+(i?.11:0))*(a.type===`boss`?1.18:1),f=o||t.tower;Jd(e,t,c);let p=r+2,m=n===`archer`?.27:n===`storm`?.34:.45;e.add(m,(t,o)=>{let m=e.body(a),h=Ip(e.point(f,f.h),m),g=o*d,_=1-(1-t)**3,v=g*(.24+.53*_),y=jp(Np*t)**.6;l.globalAlpha=1-t*t,t<.34&&(e.halo(...m,g*(.46+t),c),Dp(e,m,g*(.31-.86*t),h,u));for(let r=1;r<Math.min(s.length,8);r++){let a=e.body(s[r]);t<.55&&Lp(e,a,o*(.1+.34*_),t*5,Np*1.35,o*.041,c,.7),i===1&&n===`lotus`&&Rp(e,Sp(m,a,_),Ip(m,a),g*.27,g*.16,c)}switch(n){case`archer`:{let n=i===1;for(let r=0;r<p;r++){let i=Fp(m,h+(r-(p-1)/2)*.48,v*(n?1.34:1));e.line([Sp(m,i,.15+.78*t),i],g*(.061-.035*t),r%2?c:`#ffb631`)}if(r>1)for(let t of[-1,1])Rp(e,Fp(m,h+t*Np/2,v*.51),h-.26*t,g*.36*y,g*.078,u);if(i===2)for(let t=0;t<4;t++){let n=Np*t/2;Lp(e,m,g*(.7-.24*_),n+.2,1.15,.044*g,u),e.line([Fp(m,n,g*.33),Fp(m,n,g*.62)],.038*g,u)}break}case`cannon`:if(r>=2)for(let n=0;n<p;n++){let r=Pp*n/p+.44,a=Fp(m,r,v*(i===1?1.94:1.35),.68);a[1]-=g*y*(n%2?.78:.43),Op(e,a,o*(.12+.05*y),r+7*t,n%2?u:`#e06a32`)}if(i===2)for(let n=0;n<3;n++)Lp(e,m,v*(.74+n*.29),2.1*n+t*4,4,g*.065,`#8feaff`,.39);break;case`storm`:for(let n of s.slice(0,5)){let i=e.body(n);for(let n=0;n<r;n++){let a=Pp*n/r+t*6;e.line([Fp(i,a,v*.46),Fp(i,a+.48,v*.81),Fp(i,a+1.03,v*.44),Fp(i,a+1.75,v*.89)],.048*g,n?c:u)}}i===2&&kp(e,[Fp(m,-1.48,2.9*g),Fp(m,-1.71,1.34*g),Fp(m,-1.27,1.16*g),m],.12*g*(1-t),c);break;case`frost`:for(let n=0;n<p;n++){let r=Pp*n/p,a=Fp(m,r,v*.96,.36);a[1]+=g*.38,l.globalAlpha=.72*(1-t*t),Op(e,a,(i===2?.45:.234)*g*y,-Np/2+Mp(r)*.5,n%2?c:u)}if(i===1)for(let n=0;n<6;n++)Dp(e,Fp(m,Pp*n/6+4*t,v*1.56,.64),.15*g,t,c,6);break;case`venom`:for(let n=0;n<p+(i===1?4:0);n++){let r=Fp(m,n*2.4,v*(i===1?1.66:.82),.69);r[1]-=g*t*(.25+n%3*.24),e.circle(...r,g*(.09+n%3*.042)*y,n%2?c:`#70bc26`),e.circle(r[0]-.04*g,r[1]-.04*g,.048*g*y,`#faffc1`)}if(i===2)for(let t of[-.27,.27])Op(e,Fp(m,0,t*g),g*.36*y,Np/2-t,u);break;case`solar`:r>1&&Lp(e,m,v*.88,0,Pp,.048*g,`#ffba32`);for(let n=0;n<2*p;n++){let r=Np*n/p+t*.78;Rp(e,Fp(m,r,v*.66),r,g*y*(n%2?.21:.45),.089*g,n%2?u:c)}if(i===2)for(let t of[.78,2.36])kp(e,[Fp(m,t,-v),Fp(m,t,v)],.089*g*y,`#ff6724`);break;case`quake`:if(r>1)for(let n=0;n<p;n++){let r=Fp(m,n*Pp/p,v*1.07,.42);r[1]+=o*(.32-.74*y),Op(e,r,o*.15,n+t*6,i===1?`#ff4814`:`#ba7659`)}break;case`rune`:for(let n=0;n<r;n++)Ap(e,m,(.71-.18*n)*g*(1.3-.58*y),(n%2?-1:1)*t*2.1,n?u:c,i===2?4:3);i===1&&Lp(e,m,v*1.78,0,Pp,.048*g,c,.62);break;case`chrono`:for(let n=0;n<p;n++){let r=Pp*n/p-t*4,i=Fp(m,r,v);e.line([Fp(i,r-.6,-.16*g),i,Fp(i,r+.65,.16*g)],.05*g,n%2?c:u)}i===2&&e.ring(a.x,a.z,_*2,`#88edff`);break;case`prism`:for(let n=0;n<2+r;n++){let a=Pp*n/(r+2)+t;Op(e,Fp(m,a,v),g*(i===2?.34:.21)*y,a+Np/2,Ep[n])}break;case`moon`:if(t>.26)for(let n=0;n<(i===2?2:1);n++)Lp(e,m,v*(1.3-t*.58),h+Np*n+t*3-2.6,2.44,.092*g*y,i===1?`#ffdc72`:`#dfc4ff`,.78);break;case`salute`:if(r>1)for(let n=0;n<p;n++){let r=Fp(m,n*Pp/p,v*1.6);i===1&&e.line([r,Fp(m,(n+2)*Pp/p,v*1.6)],o*.035,`#f5d481`),Dp(e,r,g*.23*y,t*4,Ep[n])}i===2&&Dp(e,m,g*.95*y,t,u,8);break;case`grove`:for(let n=0;n<r;n++){let a=t*4+n*Pp/r,o=[m[0],m[1]+g*(.36-n*.16)];Lp(e,o,v*.77,a,4.84,.086*g,`#598c31`,.41),Rp(e,Fp(o,a,v*.77,.41),a-.7,g*.34,g*(i===2?.056:.16),i===2?`#ffed83`:c)}break;case`gale`:for(let n=0;n<r+(i===2?2:0);n++)Lp(e,[m[0],m[1]+g*(.32-.22*n)],v*(.62+.17*n),-t*8+n,4.75,.06*g,n%2?u:c,.39,-.17);break;case`bell`:for(let t=0;t<r;t++)Lp(e,m,v*(.5+t*.22),0,Pp,g*.045,t%2?u:c,.78);i===2&&Dp(e,m,.56*g*y,Np/4,u,8);break;case`tide`:for(let n=0;n<2*r;n++){let a=Np+(n+.4)*Np/(2*r),o=Fp(m,a,v*(i===2?1.54:1));o[1]+=g*(.67*t*t-.06),Rp(e,o,a+.32,.32*g*y,.117*g,n%2?u:c,.12*g)}break;case`wisp`:for(let n=0;n<r;n++){let i=Fp(m,Pp*n/r+t*6,v,.7);i[1]-=t*g*.88,Dp(e,i,.27*g*y,t*4,n%2?u:c),e.circle(...i,.064*g*y,`#f3fff4`)}break;case`lotus`:for(let n=0;n<p+2;n++){let r=Pp*n/(p+2)-Np/2+.27*t;Rp(e,Fp(m,r,v*.36),r,v*y*(i===1?1.04:.8),g*.17,n%2?c:`#ffbdd0`,g*.092)}i===2&&Dp(e,m,g*.39*y,t*3,`#fcfe92`,6);break;case`phoenix`:for(let n of[-1,1])for(let r=0;r<p;r++)Rp(e,m,-Np/2+n*(.48+.24*r-.72*t),g*(1.44-.15*r)*y,.16*g,r%2?`#ffd955`:c,n*.26*g);break;case`void`:{let n=g*(.045+.27*y);for(let i=0;i<r;i++)Lp(e,m,(1.52+.35*i)*n,i*Pp/r-t*7,4.32,.06*g,i%2?u:c,.46,i-.62);e.circle(...m,n,`#170c34`),Lp(e,m,n,-t*5,Pp,g*.036,`#ffafff`);break}}})}var{sin:Vp,cos:Hp,PI:Up,random:Wp}=Math,Gp=2*Up;function Kp(e,t){let{tower:n,type:r,chain:i,origin:a,mod:o}=t,s=e.ctx,c=Tp[r],u=()=>e.point(a,a.h),d=i.slice(0,9),f=()=>e.body(d[0]),p=Wp()*Gp,m=t.lvl||1;if(zp(e,t),!l(r)&&![`archer`,`cannon`,`frost`,`salute`].includes(r)&&Bp(e,t),r===`cannon`){let t=Vp(e.view.towerObjs.get(n).userData.angle);e.add(.49,(n,r)=>{let[i,a]=u();for(let o=0;o<6;o++)s.globalAlpha=.48*(1-n),e.circle(i+r*n*(t*.55+Hp(o*2)*.38),a-r*n*(.8+Vp(o*2)*.5),r*(.075+.2*n),o%2?`#ffe1ac`:`#cec3ac`)})}else if(r===`quake`){let t=3+m*2,r=Array.from({length:t},(e,n)=>Array.from({length:6},()=>p+n*Gp/t+Wp()*.26));e.add(.64,(t,i)=>{let a=n.range*Math.min(1,Math.sqrt(t*1.9));s.globalAlpha=(1-t)**.76,a>0&&e.ring(n.x,n.z,a,o===1?`#ff913a`:`#ff5c34`);for(let s of r){let r=s.map((t,r)=>e.view.screen(n.x+Vp(t)*a*r/5,n.z+Hp(t)*a*r/5,.08));if(m===3&&t<.74){let t=o===2?2:3,c=s[t]+.37,l=e.view.screen(n.x+Vp(c)*a*.88,n.z+Hp(c)*a*.88,.1);e.line([r[t],l],i*.048,o===1?`#ff642c`:`#ffcd61`)}e.line(r,i*.124,`#621a27`),e.line(r,i*.064,o===1?`#ff3120`:`#ff672e`),e.line(r,i*.021,`#ffeb76`);let c=r[4];m>1&&Op(e,[c[0],c[1]-.72*i*Vp(t*Up)],(o===2?.22:.12)*i,p+t*6,o===1?`#ffdb46`:`#eb4c28`)}})}else if(r===`storm`){let t=d.map(()=>Array.from({length:12},()=>Wp()-.5));e.add(.32,(n,r)=>{let i=u();for(let[a,l]of d.entries()){let u=e.body(l),d=n-a*.05;if(d<0)break;let f=[i],h=u[0]-i[0],g=u[1]-i[1],_=Math.max(1,Math.hypot(h,g));for(let e=1;e<12;e++){let[n,o]=Sp(i,u,e/12),s=t[a][e]*r*(d<.38?.52:-.36);f.push([n-g*s/_,o+h*s/_])}f.push(u),s.globalAlpha=(1-n)*(.69+.3*Hp(d*17));for(let t of m===1?[]:m===2?[5]:[3,8]){let[n,i]=f[t],a=t===3?1:-1;e.line([[n,i],[n-g*a*.11,i+h*a*.11],[n+h*.085-g*a*.2,i+g*.085+h*a*.2]],.036*r,`#ecd4ff`)}if(m===3&&(!a||o===1)){let t=f.map(([e,t],i)=>{let a=Vp(i*Up/12)*Vp(i*.75-n*6)*r*.39;return[e-a*g/_,t+a*h/_]});e.line(t,.041*r,o===2?`#8cfafa`:`#e4b5ff`)}kp(e,f,(.048+.019*m+(o===2&&a===0?.055:0))*r,c),e.halo(...u,r*.56,c),Dp(e,u,r*.25,p+n,`#ffefff`),i=u}})}else if(r===`solar`)e.add(.39,(t,n)=>{let r=u(),i=f(),a=(.028+(.039*m+.022)*Vp(Up*t**.62))*n;s.globalAlpha=1-t*t;for(let a of m===1?[]:m===2?[1]:[-1,1]){let o=Array.from({length:13},(e,o)=>{let s=Sp(r,i,o/12),c=Vp(o*Up/12)*.17*n*a;return[s[0]+Vp(o*.8-t*11)*c,s[1]+Hp(o*.8-t*11)*c]});e.line(o,.042*n,`#ffd13c`)}if(m===3){let a=Math.atan2(i[1]-r[1],i[0]-r[0]);for(let s=0;s<(o===1?3:2);s++)Lp(e,Sp(r,i,(t*1.5+s*.41)%1),.31*n,0,Gp,.044*n,o===2?`#ff7549`:`#fff5a6`,.36,a+Up/2)}kp(e,[r,i],a,o===2?`#ff7633`:c),e.halo(...i,n*.74,c),Dp(e,i,n*(.42+.2*Hp(13*t)),p+t,`#fffba6`,6)});else if(r===`venom`)e.add(.54,(t,n)=>{let r=u(),i=f(),a=Math.min(1,t*3.6);if(m>=2)for(let s=0;s<(m===3?2:1);s++){let c=Math.max(0,a-.11),l=Sp(r,i,c);l[1]-=Vp(Up*c)*n*(s?1.3:.26),e.circle(...l,n*(o===1?.16:.1),s?`#daff5c`:`#6bd922`),o===2&&Op(e,l,.23*n,t*5,`#e8ff80`)}for(let o=0;o<1+2*m;o++){let l=Math.max(0,a-o*.06),u=Sp(r,i,l);u[1]-=Vp(Up*l)*n*.72,s.globalAlpha=(1-t)*(1-o*.092),e.circle(...u,(.154-o*.015)*n,c),o||e.circle(u[0]-.04*n,u[1]-.059*n,.043*n,`#f8ffde`)}if(!(a<1))for(let r of d){let i=e.body(r);e.halo(...i,n*.55,c);for(let r=0;r<5;r++){let a=p+2.4*r,o=n*(t-.28);e.circle(i[0]+o*Hp(a),i[1]+o*(Vp(a)-.78),n*(.05+r*.012),r%2?`#8eed49`:`#deff65`)}}});else if(r===`rune`)e.add(.51,(t,n)=>{let r=u(),i=f();s.globalAlpha=1-t;let a=[];for(let s=0;s<=18;s++){let l=Sp(r,i,s/18);l[1]-=Vp(s*Up/18)*n*.56,a.push(l),m>1&&s%4==1&&Dp(e,l,.096*n,t*4,c),m===3&&s%6==3&&Ap(e,l,n*.144,t*3,o===2?`#ffe6ff`:c,4)}t<.44&&kp(e,a,.066*n,c);for(let r of d){let i=e.body(r);Ap(e,i,n*(.63-.31*t),t*1.9,c),m>=2&&Ap(e,i,n*(.35-.21*t),-t*2.4,`#ffddff`,4)}});else if(r===`prism`)e.add(.36,(t,n)=>{let r=u(),i=Sp(r,f(),.31);s.globalAlpha=1-t**1.2,kp(e,[r,i],(.045+.025*m)*n,`#b8fff8`),m===3&&Ap(e,i,.38*n,t*4,o===1?`#ffe586`:c,3);for(let[r,a]of d.entries()){let s=e.body(a),c=Ep[r],l=Sp(i,s,Math.min(1,t*5+.35));if(m>=2&&Op(e,Sp(i,l,(t*2+r*.35)%1),.17*n,Math.atan2(l[1]-i[1],l[0]-i[0]),c),m===3&&r===0)for(let t of[-1,1]){let r=Sp(i,l,.45);r[1]+=n*.31*t,e.line([i,r,l],.044*n,t===1?`#ffe776`:`#ff81d9`)}kp(e,[i,l],n*(o===2&&!r?.158:.073),c),e.halo(...l,.32*n,c),Dp(e,l,.24*n,p+t*2,c)}Op(e,i,.29*n,Up/2+t,c)});else if(r===`chrono`){let n=t.before||Cp(t.target),r=t.target;e.view.preview&&(n.x+=o===1?1.32:.82),e.add(.64,(t,i)=>{let a=u(),l=e.point(n,.43),d=e.point(r,.4);if(s.globalAlpha=(1-t)**.75,t<.38&&kp(e,[a,l],.079*i,c),m===3)for(let n=0;n<(o===1?6:4);n++){let r=Sp(a,l,(n*.24+2-t*1.5)%1);e.line([[r[0]+i*.094,r[1]-.141*i],r,[r[0]+i*.094,r[1]+.141*i]],i*.048,o===2?`#a7ffff`:`#ffdb73`)}for(let n=0;n<m;n++){let r=Sp(l,d,Math.min(1,Math.max(0,2.1*t-n*.17))),a=i*(.73-.26*t);if(s.globalAlpha=(1-t)*(1-.26*n),s.beginPath(),s.arc(...r,a,0,Gp),s.strokeStyle=n?`#ffe991`:`#ffbe39`,s.lineWidth=.055*i,s.stroke(),n)continue;let o=(e,t)=>[r[0]+a*Hp(e)*t,r[1]+a*Vp(e)*t];for(let t=0;t<12;t++)e.line([o(t*Up/6,.8),o(t*Up/6,1)],.036*i,`#fff69b`);e.line([o(-t*7,.73),r,o(-t*2-2,.53)],.075*i,`#fff9ce`)}})}else r===`moon`&&e.add(.47,(t,n)=>{let r=u();for(let[i,a]of d.entries()){let l=e.body(a),u=e=>{let t=Sp(r,l,e);return t[1]-=n*Vp(e*Up)*(i?-.68:.89),t},f=Math.min(1,t*2.75),p=u(f),h=Math.atan2(l[1]-r[1],l[0]-r[0]);s.globalAlpha=1-t*t,e.line(Array.from({length:10},(e,t)=>u(Math.max(0,f-t*.05))),n*.073,`#ce9dff88`),e.halo(...p,n*.5,c);for(let r=1;r<m;r++){let i=u(Math.max(0,f-r*.18));Lp(e,i,n*(.43-.056*r),-1.14,2.28,n*.048,o===1?`#ffda5a`:`#c69dff`,.91,h),m===3&&Dp(e,[i[0],i[1]+n*.24*r],n*.109,t*6,`#fffbe1`)}if(o===2&&!i&&d.length===1){let t=Sp(r,l,f);t[1]+=Vp(f*Up)*n*.84,Lp(e,t,.37*n,-1.48,2.96,.091*n,`#b1f5ff`,.76,h)}s.save(),s.translate(...p),s.rotate(h+Vp(t*6)*.4),s.beginPath(),s.moveTo(0,-n*.45),s.quadraticCurveTo(.65*n,0,0,.45*n),s.quadraticCurveTo(.24*n,0,0,-.45*n),s.fillStyle=o===1?`#ffeb93`:`#f0eaff`,s.fill(),s.restore(),f===1&&Dp(e,l,.38*n,t*2,`#d2baff`,5)}})}function qp(e,t){let{type:n,mod:r,lvl:i=1}=t,a=t.target,o=e.ctx,s=Tp[n]||`#ff9130`;if(l(n)){let c=t.chain.slice(1,9),l=n===`bell`?2.3:n===`phoenix`&&c.length?r===1?2.8:1.9:c.length&&[`tide`,`grove`].includes(n)?1.65:.79;e.add(.52,(t,u)=>{let d=e.body(a),f=Math.sqrt(t),p=Vp(Up*t);o.globalAlpha=1-t*t,(n===`bell`||n===`tide`||l>1&&n!==`grove`)&&(e.ring(a.x,a.z,l*f,s),n===`bell`&&r!==1&&e.ring(a.x,a.z,.8*f,`#fff6b9`));for(let r of c){let i=e.body(r);t<.44&&e.line([d,Sp(d,i,Math.min(1,t*5))],.043*u,s),n===`gale`?Lp(e,i,u*.41,4*t,4.3,u*.061,s,.49):n===`void`?Lp(e,i,u*(.46-.36*t),-t*6,5.3,u*.058,s):n!==`lotus`&&Dp(e,i,u*(.08+.13*p),t*3,s)}let m=n===`lotus`?3+i:2+i;for(let i=0;i<m;i++){let a=i*Gp/m+(n===`grove`?0:n===`void`?-4*t:t*2),o=u*(n===`void`?1-f:f)*l,c=[d[0]+Hp(a)*o,d[1]+Vp(a)*o*.63];if(n===`grove`){let t=c[0],n=c[1]+u*.4;e.line([[t,n],[t+u*.12,n-u*.4*p],[t-u*.08,n-u*.83*p]],u*.09,s),Op(e,[t-u*.08,n-u*.83*p],u*.18,4.2,`#e0ff92`)}else n===`lotus`||n===`phoenix`||n===`gale`?n===`gale`?Rp(e,c,a+Up/2,u*.46*p,u*.075,s,u*.17):n===`phoenix`?Rp(e,c,a+.8,u*.37*p,u*.12,i%2?s:`#fff2ba`):r===1&&Op(e,c,u*(.09+.12*p),a,i%2?s:`#fff2ba`):n===`tide`||n===`wisp`?e.circle(c[0],c[1]-u*p*(i%2?.64:1.1),u*(.04+.09*p),i%2?s:`#edffff`):Dp(e,c,u*.15,a,s)}n===`void`&&r===1&&Lp(e,d,u*(1.42-f),t*3,Gp,u*.052,`#ffbe7f`,.6)})}else if(n===`salute`){let t=r===1?2.55:1.85;e.burst(a,`#ffdf68`,t*.65,.93,3+3*i),e.add(.76,(n,r)=>{let s=e.point(a,.82);o.globalAlpha=1-n*n;for(let a=0;a<5+i*5;a++){let o=a*Gp/(5+i*5),c=(a%2?.58:1)*r*t,l=e=>[s[0]+c*Hp(o)*e**.55,s[1]+c*(Vp(o)*e**.55*.85+.56*e*e-.33*e)],u=l(n);e.line([l(Math.max(0,n-.13)),u],.05*r,Ep[a%5]),Dp(e,u,r*.124*(1-n*.73),o+4*n,a%3?Ep[a%5]:`#fffcea`)}})}else n===`frost`&&(e.burst(a,s,.63,.45,7),e.add(.46,(t,n)=>{let c=r===1?1.8:.78;o.globalAlpha=1-t*t,r===1&&e.ring(a.x,a.z,c*Math.sqrt(t),s);for(let r=0;r<2*i+1;r++){let o=r*Gp/(2*i+1),s=c*(.29+.63*t);Op(e,e.view.screen(a.x+s*Hp(o),a.z+s*Vp(o),.32+.45*Vp(Up*t)),n*(.16+.21*Vp(Up*t)),o+t*.85,r%2?`#97fcff`:`#3dbaff`)}}))}function Jp(e,t,n){let{origin:r,target:i,type:a,lvl:o=1,mod:s}=t,c=Math.min(1,Math.max(0,1-t.time/t.duration)),l=e.point(r,r.h),u=e.body(i),d=e.point(r,r.h+1),f=wp[a]??{salute:2.75,cannon:1.58,frost:.69,archer:.31}[a],p=(d[1]-l[1])*f*(t.arcScale??1),m=n*(.7+.125*o+(s?.1:0)),h=Tp[a],g=s===1?`#ffe276`:s===2?`#99faff`:`#fff8ca`,_=(e,t=0)=>{let n=Sp(l,u,e),r=e*(1-e)*4;if(n[1]+=p*r,t){let e=u[0]-l[0],i=u[1]-l[1],a=r*t*m/Math.max(1,Math.hypot(e,i));n[0]-=i*a,n[1]+=e*a}return n},v=_(c),y=_(c-.025),b=Math.atan2(v[1]-y[1],v[0]-y[0]),x=e.ctx,S=(e,t)=>[v[0]+Hp(e)*m*t,v[1]+Vp(e)*m*t],C=(e,t=0)=>[v[0]+m*(e*Hp(b)-t*Vp(b)),v[1]+m*(e*Vp(b)+t*Hp(b))],w=(t,n,r,i=.36,a=0)=>{let o=[];for(let e=0;e<=7;e++){let n=Math.max(0,c-i*e/7);o.push(_(n,t*(a?Vp(n*a):1)))}e.line(o,n*m*1.85,r+`36`),e.line(o,n*m,r),e.line(o.slice(0,4),Math.max(.96,n*m*.32),`#fffdee`)},T=[-1,1];switch(x.save(),o>1&&e.halo(...v,m*(s?.69:.53),h),a){case`archer`:if(o>=2&&w(0,.065,s===2?`#63dfff`:`#ffd74d`,.64),o===3)for(let t of T){let n=[C(-.08),C(-.32,t*.14),C(-.72,t*.12)];e.line(n,.05*m,g),Rp(e,n[1],b+t*2.85,.37*m,.063*m,s===1?`#74ffc2`:`#ff8b30`),s===1&&w(t*.34,.04,`#96ffd0`,.47)}e.line([C(-.71),v],.097*m,`#46253a`),e.line([C(-.71),v],.044*m,`#ffd679`);for(let t of T)Rp(e,C(-.49),b+t*2.56,m*.27,.094*m,s===2?`#59b3ff`:`#ff7431`);s===2&&Lp(e,v,.28*m,0,Gp,.048*m,g,.33,b+Up/2),Op(e,v,.195*m,b,g);break;case`cannon`:{let t=s===2?`#66cdff`:`#ff8932`;for(let r=2+o*2;r>0;r--){let i=r/(3+o*2),a=_(Math.max(0,c-.05*r));x.globalAlpha=(1-i)*.76,e.circle(a[0],a[1]-i*n*.18,m*(.065+i*.16),r<4?t:`#dfb5a2`)}if(x.globalAlpha=1,o>1&&Rp(e,v,b+Up,m*.93,.3*m,t,.14*m*Vp(c*26)),e.circle(...v,.244*m,`#261b34`),e.circle(...C(.015,-.05),.174*m,`#514560`),o===3)for(let n=0;n<3;n++)Lp(e,v,m*.246,c*12+n*Gp/3,1.44,.06*m,t);if(e.circle(...C(.018,-.13),.059*m,`#fff1c9`),s===1)for(let t of T)e.circle(..._(c,.46*t),m*.092,`#ffcf42`);if(s===2)for(let t of T)Lp(e,v,m*(.42+.07*t),b-.98,1.96,m*.036,g);break}case`frost`:if(w(0,.11,h,.39),o>1)for(let t of T){let n=b+t*2.55;Op(e,S(n,.23),.236*m,n,`#449bff`),o===3&&w(t*.24,.045,g,.54,9)}if(Op(e,v,m*(s===2?.62:.37),b,h),s===1)for(let t=0;t<6;t++){let n=c*7+t*Up/3;Op(e,S(n,.38),m*.138,n,`#c5faff`)}if(s===2)for(let t of T)Op(e,C(.02,t*.18),.35*m,b,`#639cff`);break;case`salute`:for(let e=0;e<o;e++)w((e-(o-1)/2)*.39,.082,Ep[e],.43,9);for(let t=0;t<o*2;t++)Dp(e,_(Math.max(0,c-.074*t),.27*Vp(t*12+c*7)),.116*m,c*6,Ep[t%5]);if(Dp(e,v,m*(s===2?.56:.35),c*8,g,5),o>1&&Dp(e,v,.21*m,-c*6,h,5),s===1)for(let t of T)Dp(e,_(c,t*.54),m*.15,-c*9,`#fffbbc`);break;case`grove`:w(0,.081,`#77c346`,.5);for(let t=1;t<=o;t++)Rp(e,_(Math.max(0,c-t*.104)),b+(t%2?1:-1)*2.4,.36*m,.14*m,t%2?h:`#b9ed49`,.11*m);e.circle(...v,m*.187,`#754333`);for(let t=0;t<2+o;t++)Rp(e,v,c*5+Gp*t/(2+o),m*(s===2?.58:.36),m*(s===2?.055:.129),t%2?h:g,m*.064);if(s===1)for(let e of T)w(e*.35,.054,`#b7ef48`,.6,8);break;case`gale`:for(let t=0;t<o+1;t++){let n=t*Gp/(o+1)+c*8;Lp(e,v,m*.4,n,4/(o+1),.069*m,t%2?h:g),Rp(e,S(n,.41),n-1.79,.38*m,.073*m,h,-.14*m)}if(o>1)for(let e of T)w(e*(s===1?.52:.21),m>38?.037:.055,h,s===1?.88:.46);if(s===2)for(let t=0;t<3;t++)Lp(e,v,m*(.49+.074*t),t-c*9,3.46,.039*m,g,.48,b+.72);break;case`bell`:for(let t=0;t<=o;t++){let n=_(Math.max(0,c-t*.107)),r=(.2+(o-t)*.1)*m;Lp(e,n,r,0,Gp,.056*m,t%2?`#ffffcd`:h,.37,b+Up/2),s===1&&Lp(e,n,r*.52,0,Gp,.033*m,g,.37,b+Up/2)}s===2&&kp(e,[C(-.6),C(.22)],.118*m,h);break;case`tide`:w(0,.17,`#3886ff`,.47);for(let t=0;t<o;t++)Lp(e,_(Math.max(0,c-.079*t),.18*Vp(c*6+t)),m*(.24+t*.079),b-1.6,2.94,.115*m,t===0?`#bafaff`:h);if(o>=2)for(let t=1;t<=(s===1?10:4);t++){let n=_(Math.max(0,c-.047*t),Vp(c*8+t*2.4)*.4);e.circle(...n,m*(.065+t%2*.034),t%2?g:`#ffffff`)}if(s===2)for(let t of T)Rp(e,v,b+t*2.11,m*.72,m*.19,`#45ebff`,-m*.39*t);break;case`wisp`:for(let t=0;t<o;t++){let n=t===1?-1:+(t===2);w(n*.31,.082,t?g:h,s===1?.86:.42,11),t&&Dp(e,_(c,n*.31*Vp(c*11)),.156*m,c*7,g)}if(Rp(e,v,b+Up,m*(s===1?.87:.52),m*.32,h,Vp(c*8)*m*.11),s===2)for(let t of T)Rp(e,v,b+2*t,.59*m,.093*m,g,-.23*m*t);e.circle(...v,.154*m,`#fbffeb`);break;case`lotus`:for(let t=0;t<o+3;t++)Rp(e,v,Gp*t/(o+3)+c*5,m*.46,m*.162,t%2?`#ff6db6`:`#ffbed2`,.131*m);for(let t=0;t<o-1;t++)Rp(e,_(Math.max(0,c-(t+1)*.17)),c*9+t*3,m*.32,m*.154,h);if(e.circle(...v,m*.128,s===2?`#fffa52`:`#fff5c7`),s===1)for(let t=0;t<3;t++)Op(e,S(2.095*t-c*3,.55),m*.185,2.095*t-c*3,g);s===2&&w(0,.074,`#ffda51`,.5);break;case`phoenix`:for(let t of T){let n=b+t*(1.62+.51*Vp(c*14));for(let r=0;r<o;r++)Rp(e,v,n+.34*r*t,m*(.69-.12*r),m*.161,r%2?`#ffc843`:h,m*t*.28);o===3&&w(t*.22,.066,s===2?`#c389ff`:`#ff772d`,.55,7)}if(Rp(e,v,b+Up,m*.72,.18*m,s===2?`#fe559f`:`#ffbd23`),Op(e,v,.313*m,b,`#fff7b7`),s===1)for(let t=0;t<5;t++)Dp(e,_(Math.max(0,c-t*.096),.46*Vp(c*15+t)),.103*m,c*8,g);break;case`void`:for(let t=0;t<o;t++)Lp(e,v,m*(.36+t*.098),-c*6+t,5.17,.055*m,t%2?g:h,.38,t*.69-.55);if(e.circle(...v,m*(s===1?.35:.24),`#16052b`),Lp(e,v,m*(s===1?.35:.24),0,Gp,m*.039,`#f0c5ff`),o>1)for(let t=1;t<=5;t++){let n=_(Math.max(0,c-t*.057),.16*Vp(c*9+t));e.circle(...n,m*(.11-.014*t),t%2?`#b477f2`:`#50308b`)}if(s===2)for(let t of T)e.circle(...S(c*5+t*Up/2,.63),m*.114,g)}x.restore()}var{PI:Yp,cos:Xp,sin:Zp,random:Qp}=Math,$p=Yp*2,em=class{constructor(e,t=document.getElementById(`fx`)){this.view=e,this.canvas=t,this.ctx=this.canvas.getContext(`2d`),this.list=[],this.departed=new WeakMap}resize(){let e=Math.min(devicePixelRatio,2);this.canvas.width=innerWidth*e,this.canvas.height=innerHeight*e,this.ctx.setTransform(e,0,0,e,0,0)}add(e,t){this.list.push({time:0,life:e,paint:t})}anchor(e){return this.view.mobs.get(e)?.position||this.departed.get(e)||e}point(e,t=0){let n=this.anchor(e);return this.view.screen(n.x,n.z,t+(n.y||0))}body(e){let t=this.view.mobs.get(e)?.userData.height??this.departed.get(e)?.height;return this.point(e,t?t*.51:.56)}circle(e,t,n,r){if(n<=0)return;let i=this.ctx;i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,$p),i.fill()}halo(e,t,n,r){let i=this.ctx.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r+`aa`),i.addColorStop(1,r+`00`),this.circle(e,t,n,i)}line(e,t,n){let r=this.ctx;r.lineCap=`round`,r.lineJoin=`round`,r.strokeStyle=n,r.lineWidth=t,r.beginPath();for(let t of e)r.lineTo(...t);r.stroke()}ring(e,t,n,r,i=0,a=!1){let[o,s]=this.view.screen(e,t,.08),c=this.ctx,l=this.view.px;c.save(),c.beginPath(),c.ellipse(o,s,n*l,n*l*(this.view.portrait?.864:.768),0,0,$p),a&&(c.fillStyle=r+`27`,c.fill()),c.lineWidth=Math.max(1.85,.045*l),c.strokeStyle=r,c.shadowColor=`#1a203c77`,c.shadowBlur=4,i&&c.setLineDash([.14*l,.12*l]),c.lineDashOffset=i*l,c.stroke(),c.restore()}pop(e,t,n){this.add(.91,(r,i)=>{let[a,o]=this.point(e,.83+r*1.99),s=this.ctx;s.globalAlpha=Math.min(1,(1-r)*3),s.font=Math.max(14,i*.39)+`px "Russo One"`,s.textAlign=`center`,s.lineWidth=Math.max(2,i*.08),s.lineJoin=`round`,s.strokeStyle=`#261933`,s.strokeText(t,a,o),s.fillStyle=n,s.fillText(t,a,o)})}burst(e,t,n=.65,r=.45,i=13){let a=Array.from({length:i},()=>[Qp()*$p,.45+Qp()*.74,.033+Qp()*.077]);this.add(.39+n*.087,(i,o)=>{let[s,c]=this.point(e,r),l=n*o*(1-(1-i)**3);this.ctx.globalAlpha=1-i,this.halo(s,c,1.16*l+.1*o,t);for(let[e,n,r]of a){let a=s+Xp(e)*l*n,u=c+Zp(e)*l*n*.79+o*(.93*i*i-.82*i);this.circle(a,u,o*r*(1-i*.8),t),r>.071&&this.circle(a,u,o*r*.53*(1-i*.8),`#fffbe7`)}})}impact(e){let{type:t}=e,n={x:e.target.x,z:e.target.z};if(t!==`meteor`&&Bp(this,e),t===`meteor`||t===`cannon`){let r=t===`meteor`?2.55:e.mod===1?2.1:1.42,i=t===`meteor`?27:5+e.lvl*3;this.burst(n,e.mod===2?`#5dbbff`:`#ff9812`,r,.28,i),this.add(.41,(t,i)=>{let[a,o]=this.point(n,.28);this.ctx.globalAlpha=1-t,this.ring(n.x,n.z,r*Math.sqrt(t),`#fff397`),this.halo(a,o,i*r,e.mod===2?`#68caff`:`#ff6914`);for(let e=0;e<7;e++){let n=i*r*.42*t**.57,s=a+n*Xp(e*2.4),c=o+n*Zp(e*2.4)*.75-t*i*.39;this.circle(s,c,r*i*(1-t)*.25,`#ff6116`),this.circle(s,c,r*i*(1-t)*.19,e%2?`#fffcd4`:`#ffcc39`)}})}else qp(this,e)}fire(e){let{tower:t,type:n}=e,r=this.view.towerObjs.get(t).userData,i=n===`archer`?1.15:n===`cannon`?1.02:0;e.origin={x:t.x+i*Zp(r.angle),z:t.z+i*Xp(r.angle),h:r.muzzleY},Kp(this,e)}shot(e,t){let{target:n,type:r}=e;if(r===`meteor`){let[r,i]=this.point(n,.24),a=e.time/.44;this.ring(n.x,n.z,2.55,`#ff661b`,a,!0);for(let e=-1;e<=1;e++){let n=r+t*(a*3+e*.75),o=i-t*(a*10-e*.36);this.line([[n,o],[n+t*.7,o-t*2.3]],t*.42,`#ff560b94`),this.line([[n,o],[n+t*.42,o-t*1.45]],t*.27,`#ffc624`),this.halo(n,o,t*.98,`#ff7907`),this.circle(n,o,t*.31,`#ff4710`),this.circle(n,o,t*.218,`#fff18f`)}}else Jp(this,e,t)}animate(e,t){let n=this.ctx;this.list=this.list.filter(r=>(n.save(),r.paint(r.time/r.life,t),n.restore(),r.time+=e,r.time<r.life))}draw(e){let t=this.view,n=this.ctx,r=t.px,i=t.time;if(n.clearRect(0,0,innerWidth,innerHeight),t.intro?.fall)return this.animate(e,r),gp(this);if(t.intro?.boss)return rp(this);if(t.intro)return Bf(this,t.intro.pose);let{chosen:a,aim:o}=t.input;if(a===`meteor`&&o&&this.ring(o.x,o.z,2.55,`#fff0a9`,i,!0),t.ending){let{age:n,collapse:i}=t.ending;i?gf(this,n):Af(this,n),this.animate(e,r);return}if(t.game.phase===`lost`)return;t.game.rival&&of(this);for(let e of t.game.shots)this.shot(e,r);if(this.animate(e,r),t.game.weather)for(let e of t.game.towers){if(!eu(e,t.game.towers,t.game.weather))continue;let[r,i]=this.point(e,2.7);n.save(),this.circle(r,i,13,`#8d2234`),n.fillStyle=`#fff3ca`,n.textAlign=`center`,n.font=`bold 20px sans-serif`,n.fillText(`×`,r,i+7),n.restore()}let s=[];for(let[a,o]of t.mobs){Xd(this,a,o,r,i);let t=a.type===`boss`,c=Math.max(18,r*(t?1.5:.78)),l=Math.max(4,c*(t?.122:.156)),[u,d]=this.point(a,o.userData.height+.38);for(let e=0;e<4&&s.some(e=>Math.abs(e.x-u)<(c+e.w)/2+3&&Math.abs(e.y-d)<l+4);e++)d-=l+4;s.push({x:u,y:d,w:c});let f=u-c*.5,p=d-l/2;a.mark>0&&this.circle(f-4,d,l*.52,`#ff78e4`),a.poison>0&&this.circle(f+c+4,d,l*.52,`#9eff41`),n.fillStyle=`#261b32`,n.beginPath(),n.roundRect(f-1.5,p-1.5,c+3,l+3,3),n.fill();let m=a.hp/a.max,h=o.userData.trailHP??m;o.userData.trailHP=Math.max(m,h-e*.86),h>m+.02&&(n.fillStyle=`#ffc680`,n.fillRect(f,p,c*h,l)),n.fillStyle=a.slow>0?`#5bedff`:t?`#ff9d18`:a.hp<a.max*.32?`#fa5927`:`#83ed36`,n.fillRect(f,p,c*a.hp/a.max,l),n.fillStyle=`#ffffff80`,n.fillRect(f,p,c*a.hp/a.max,l*.32)}let c=t.game.level.theme,l=t.game.sale&&c!==2;n.save();for(let e=0;e<(c===2?155:l?90:58);e++){let t=(e*137.3+i*.075)%1,a=innerWidth*((e*.73178+i*.007)%1)+r*.23*Zp(i+e*121.7),o=innerHeight*((e*.35881+i*(c===2||l?.058:.018))%1);n.globalAlpha=.7*Zp(Yp*t)**2;let s=.017*r*(1+Zp(37*e)*.52);if(l&&e%3!=1){let t=Math.max(.84,s*1.38);if(this.circle(a,o,t,e%5?`#eaffff`:`#fff2a1`),e%5==0)for(let e=0;e<3;e++){let n=i*.47+e*Yp/3,r=Xp(n)*3.2*t,s=Zp(n)*3.2*t;this.line([[a-r,o-s],[a+r,o+s]],.86,`#fbffff`)}}else c===1||c===3?(n.fillStyle=c===1?`#ffd03a`:`#ffcee5`,n.beginPath(),n.ellipse(a,o,s*2.6,s*1.2,e+i*2,0,$p),n.fill()):(c!==2&&this.halo(a,o,s*4,`#fdff8b`),this.circle(a,o,s*1.22,`#fffde1`))}n.restore()}},tm,nm;function rm(){nm?.(),nm=null}function im(e,t,n,r){rm(),tm??=new xl({alpha:!0,antialias:!0}),tm.setSize(800,440,!1);let i=new Jn,a=new za(-4,4,2.2,-2.2,.1,50);a.position.set(0,6.2,10),a.lookAt(0,1.32,0),a.updateMatrixWorld();let o=new Va(0xfff3df,2.45);o.position.set(-6,10,5);let s=vd(t,n,r),c=Vd(`guard`),u={type:t,lvl:n,x:-1.68,z:0,...Du(t,n,r)},d={type:`guard`,x:1.78,z:0};s.position.x=u.x,c.position.x=d.x,c.rotation.y=-Math.PI/2,i.add(o,new Ea(0xffffff,0xfcd9ff,2.14),s,c);let f=document.createElement(`canvas`);f.width=800,f.height=440,e.replaceChildren(tm.domElement,f);let p=new em({px:100,preview:!0,mobs:new Map([[d,c]]),towerObjs:new Map([[u,s]]),screen(e,t,n){let r=new V(e,n,t).project(a);return[(r.x+1)*800/2,(1-r.y)*440/2]}},f),m=l(t)||[`archer`,`cannon`,`frost`,`salute`].includes(t),h,g=performance.now(),_=0,v=.54,y=0,b,x=0,S=matchMedia(`(prefers-reduced-motion: reduce)`).matches,C=o=>{if(!e.isConnected)return rm();if(h=requestAnimationFrame(C),o-g<30)return;let l=Math.min(.06,(o-g)/1e3)*.72;if(g=o,document.hidden)return;_+=l,y=Math.max(0,y-l/s.userData.recovery);for(let e of[`mark`,`poison`,`slow`,`deep`])d[e]=Math.max(0,(d[e]||0)-l);S||(d.x=1.77+.19*Math.cos(_*2)),c.position.x=d.x,S||(x+=l);let f=t===`phoenix`||t===`bell`?.46+.29*Math.sin(x*1.5):1.19+.36*Math.cos(x*1.7);if(s.userData.angle=f,_>=v){y=1,v=_+1.85;let e=ku(t);b={type:t,lvl:n,tower:u,target:d,mod:r,chain:[d],duration:e,time:e,arcScale:t===`salute`?.52:t===`phoenix`?.73:.9},p.fire(b),m||(t===`venom`&&(d.poison=1.34),t===`rune`&&(d.mark=1.35),t===`quake`&&r===1&&(d.slow=1),t===`chrono`&&r===2&&(d.slow=1.7),b=null)}s.userData.tick(x,f,y),p.ctx.clearRect(0,0,800,440),b&&(b.time-=l,b.time>0?p.shot(b,100):((t===`grove`||t===`frost`||t===`cannon`&&r===2)&&(d.slow=1.24,(t===`grove`||t===`frost`&&r===2)&&(d.deep=1.24)),p.impact(b),b=null)),c.userData.tick(x,x*.67),Yd(c,d,l),tm.render(i,a),p.animate(l,100),Xd(p,d,c,100,_)};h=requestAnimationFrame(C),nm=()=>{cancelAnimationFrame(h),i.traverse(e=>{e.geometry?.dispose(),e.material?.map?.dispose(),e.material?.dispose()}),tm.renderLists.dispose(),e.replaceChildren()}}var am=e=>e===20?3:e>=10?2:+(e>0),om=e=>e===1||e===2||e===3;function sm(e,t){return Array.from({length:100},(n,r)=>Math.max(om(e?.[r])?e[r]:0,om(t?.[r])?t[r]:0))}function cm(e){for(let t=0;t<100;t++)if(!om(e[t]))return t;return 99}function lm(e,t){return Number.isInteger(t)&&t>=0&&t<=cm(e)}function um(e){if(e.phase===`won`||e.phase===`lost`)return!1;let{level:t,towers:n}=e;return e.wave>0||e.builds>0||e.reinforcements>0||e.bonusWave===0||e.gold!==t.startGold+(e.treasury?100:0)||n.length!==t.built.length||n.some(({id:e,type:n,lvl:r})=>r!==1||!t.built.some(([t,r])=>t===e&&r===n))}function dm(e,t){let n={};for(let r=0;r<100;r++){if(!e?.[r]&&!t?.[r])continue;let i=n[r]={};(r+1)%5==0&&[e,t].some(e=>e?.[r]?.sigil===1)&&(i.sigil=1);for(let n of[`wins`,`defeats`,`kills`,`wave`,`lives`,`best`,`builds`,`casts`,`specialties`,`clean`]){let a=[e,t].map(e=>e?.[r]?.[n]).filter(e=>Number.isSafeInteger(e)&&e>0&&e<1e9);i[n]=a.length?n===`best`?Math.min(...a):Math.max(...a):0}}return n}function fm(e,t,n){if(![`won`,`lost`].includes(n.phase)||n.recorded)return!1;let r=n.level.index,i=e[r]||{},a=n.phase===`won`,o=n.frames,s=a&&o>0&&(!i.best||o<i.best);return n.newSigil=!!(a&&n.trophy&&!i.sigil),e[r]={...i.sigil||n.newSigil?{sigil:1}:{},wins:(i.wins||0)+Number(a),defeats:(i.defeats||0)+Number(!a),kills:(i.kills||0)+n.kills,wave:Math.max(i.wave||0,n.wave),lives:Math.max(i.lives||0,a?n.lives:0),best:s?o:i.best||0,builds:(i.builds||0)+n.builds,casts:(i.casts||0)+n.casts,specialties:(i.specialties||0)+n.specialties,clean:(i.clean||0)+Number(a&&!n.treasury&&!n.reinforcements&&!(n.bonusWave>=0))},a&&(t[r]=Math.max(t[r]||0,am(n.lives))),n.recorded=!0,s}function pm(e,t){let n=t=>Object.values(e).reduce((e,n)=>e+(n[t]||0),0);return{wins:n(`wins`),defeats:n(`defeats`),kills:n(`kills`),clean:n(`clean`),casts:n(`casts`),builds:n(`builds`),specialties:n(`specialties`),completed:t.filter(Boolean).length,total:t.reduce((e,t)=>e+(t||0),0)}}function mm(e){if(!e)return`—`;let t=Math.ceil(e/60);return Math.floor(t/60)+`:`+String(t%60).padStart(2,`0`)}var hm=(e,t=48)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${e}</svg>`,gm=hm(`<defs>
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
</defs>`),_m=hm(`<use href="#coinFace"/>`),vm=hm(`<path d="M24 45C17 39 2 30 2 16C2 3 17 0 24 10C32 0 46 3 46 16C46 29 34 38 24 45Z" stroke="#7e1831" stroke-width="3" fill="url(#red)"/>
<path d="M4 18C4 4 17 3 24 13C34 0 44 9 44 17C42 7 29 8 24 17C20 7 7 6 4 18Z" fill="#ffae96"/>
<ellipse cx="12" cy="15" rx="3" ry="5" transform="rotate(36 12 15)" fill="#fff3cb"/><path d="M13 32l11 6 14-9-14 13Z" fill="#ff5261"/>`),ym=hm(`<use href="#sword"/><use href="#sword" transform="translate(48 0) scale(-1 1)"/>`),bm=hm(`
<g stroke-linejoin="round" stroke="#311634" stroke-width="1.5">
  <g>
    <path d="M3 7 24 1 17 20 24 19 14 31 19 32 15 42Q3 33 3 21Z" fill="url(#coinGold)"/>
    <path d="M7 10 20 6 14 23 18 22 10 31 14 33 13 35Q7 29 7 21Z" fill="url(#red)" stroke="#a44429"/>
    <path d="M10 15h3v3h2l-1 5 4-1-5 6H10l1-6-1-1z" fill="#ffefae" stroke="none"/>
  </g>
  <g>
    <path d="M29 4 46 10 44 26Q42 38 24 47L19 44 26 29 21 30 31 15 24 17Z" fill="url(#coinGold)"/>
    <path d="M31 9 42 13 40 25Q38 35 24 42L31 26 27 27 36 11 30 12Z" fill="url(#red)" stroke="#a44429"/>
    <path d="M35 17h3v6l-2 2-1 6-5-1 1-4-4 1 6-7h2z" fill="#ffefae" stroke="none"/>
  </g>
</g>`),xm=hm(`<path d="M5 8L24 2l19 6v16Q41 38 24 47Q7 38 5 24Z" fill="#9b530b" stroke="#18152a" stroke-width="2"/>
<path d="M5 7L24 1l19 6v15Q41 36 24 45Q7 36 5 22Z" fill="url(#coinGold)" stroke="#ffdd73" stroke-width=".9"/>
<path d="M9 10l15-5 15 5v12q-2 11-15 18-13-7-15-18Z" fill="url(#blue)" stroke="#94511d" stroke-width="1.3"/>
<path d="M24 6l14 5v11q-2 10-14 17Z" fill="#183bb6" opacity=".47"/>
<path d="M14 15h4v3h3v-3h6v3h3v-3h4v7l-2 2 1 7H15l1-7-2-2Z" fill="#9b4308"/>
<path d="M14 13h4v3h3v-3h6v3h3v-3h4v7l-2 2 1 7H15l1-7-2-2Z" fill="url(#coinGold)"/>
<path d="M21 30v-4a3 3 0 0 1 6 0v4" fill="#183d86"/><path d="M14 19h20" stroke="#fff495" stroke-width="1.4"/>`),Sm=hm(`<path d="M44 1Q40 12 28 16L40 14Q30 19 28 25L45 18C38 26 38 43 20 46C9 47 1 39 3 29Q5 18 18 10L14 20Q18 11 44 1" fill="url(#fire)" stroke="#9b270d" stroke-width="1"/>
<path d="M35 9L18 26L36 20L26 30L33 28C31 37 28 43 17 43C1 41 5 27 12 22L11 28Z" fill="#fffba0"/>
<path d="M7 32l5-8 10-1 7 7-2 9-10 5-8-4Z" fill="#742340" stroke="#fff955" stroke-width="1.6"/>
<path d="M7 32l5-8 10-1-5 8-6 3Z" fill="#eb5724"/><path d="M12 36l6-4 5 3-6 6Z" fill="#a2343c"/>
<path d="M17 23l1 7 7 4 3-3m-10-1-6 6-4-1" stroke="#ffac17" fill="none" stroke-width="2"/>
<path d="M9 13l4-5m11-2 4-3m10 33 5-7" stroke="#ffb818" fill="none" stroke-width="2.2" stroke-linecap="round"/>`),Cm=hm(`<path d="M24 2l7 14 15 2-11 11 3 16-14-8-14 8 3-16L2 18l15-2z" fill="url(#coinGold)" stroke="#9b5317" stroke-width="2" stroke-linejoin="round"/>`),wm=e=>hm(`<g stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${{winter:`<path d="M24 4v40M7 14l34 20M7 34l34-20M18 8l6 5 6-5M18 40l6-5 6 5M8 21l7-2-1-7M40 27l-7 2 1 7M8 27l7 2-1 7M40 21l-7-2 1-7"/>`,person:`<circle cx="24" cy="15" r="8"/><path d="M8 41v-3c0-7 7-11 16-11s16 4 16 11v3Z"/>`,music:`<path d="M20 33V11l20-5v22M20 19l20-5"/><ellipse cx="13" cy="35" rx="7" ry="6"/><ellipse cx="33" cy="30" rx="7" ry="6"/>`,home:`<path d="M4 22L24 5l20 17M9 18v24h11V28h8v14h11V18"/>`,pause:`<rect x="10" y="6" width="10" height="36" rx="3" fill="currentColor" stroke="none"/><rect x="28" y="6" width="10" height="36" rx="3" fill="currentColor" stroke="none"/>`,play:`<path d="M11 7L40 24 11 41Z" fill="currentColor"/>`,skip:`<path d="m8 10 14 14L8 38m17-28 14 14-14 14" stroke-width="6"/>`,down:`<path d="M11 19l13 12 13-12" stroke-width="6"/>`,close:`<path d="M11 11l26 26m-26 0 26-26" stroke-width="6"/>`,lock:`<rect x="10" y="21" width="28" height="20" rx="4" fill="currentColor"/><path d="M15 21V14a9 9 0 0 1 18 0v7"/>`,up:`<path d="M9 23L24 9l15 14M9 38l15-14 15 14" stroke-width="6"/>`,restart:`<path d="M8 22a16 16 0 1 1 3 12M7 8v15h14"/>`,sound:`<path d="M4 18h8L23 8v32L12 30H4Z" fill="currentColor"/><path d="M31 16q8 8 0 16m6-22q14 14 0 28"/>`,muted:`<path d="M4 18h8L23 8v32L12 30H4Z" fill="currentColor"/><path d="M32 18l11 12m0-12L32 30"/>`,chart:`<path d="M5 42H43M10 33V23M23 33V7M36 33V15" stroke-width="6"/>`,tower:`<path d="M10 40l3-18-5-5V6h7v7h6V6h6v7h6V6h7v11l-5 5 3 18ZM13 22h22M21 40V30h6v10"/>`,bag:`<path d="M8 14h32l3 28H5ZM16 18V11a8 8 0 0 1 16 0v7M24 23l5 6-5 6-5-6z"/>`,map:`<path d="M5 11l13-5 12 5 13-5v30l-13 5-12-5-13 5zm13-5v30m12-25v30"/>`,training:`<path d="M3 16 24 6l21 10-21 10L3 16Zm8 5v12q13 10 26 0V21m8-5v16"/>`,clock:`<circle cx="24" cy="24" r="19"/><path d="M24 12v13l8 5"/>`,help:`<circle cx="24" cy="24" r="19"/><path d="M17 18a7 7 0 1 1 10 6q-3 2-3 4m0 6v.1"/>`}[e]}</g>`),Tm=e=>document.querySelector(e),Em=/^[\p{L}0-9 _-]{1,18}$/u,Dm=e=>`realm-nick-`+(e.storageKey||`local`);function Om(e,t,n){let r=e.web&&e.player&&e.nickname||t(Dm(e))||e.nickname;e.nickname=typeof r==`string`&&Em.test(r)?r:``;let i=e.id||e.player&&e.storageKey?.slice(-8);if(!i&&(i=t(`realm-guest-id`),typeof i!=`string`||!/^[0-9a-f]{8}$/.test(i))){i=[...crypto.getRandomValues(new Uint8Array(4))].map(e=>e.toString(16).padStart(2,`0`)).join(``);try{localStorage.setItem(`realm-guest-id`,JSON.stringify(i))}catch{}}e.label=i.toUpperCase(),Number.isSafeInteger(n?.time)&&e.player&&(e.syncedAt=n.time)}function km(t,n){if(t.demo)return`Пробная игра без сохранения`;if(t.retryDebit)return e(`Проверка перевода`,`Checking transfer`);if(t.conflict)return n?e(`Конфликт`,`Conflict`):e(`Есть более новая сессия. Обновите страницу для сверки прогресса.`,`A newer session exists. Reload to check your progress.`);let r=e=>new Date(e).toLocaleTimeString(`ru`);return t.player&&!t.syncError?t.syncedAt?t.saving||t.queued?n?e(`Сохранение…`,`Saving…`):e(`Последняя синхронизация в `,`Last sync at `)+r(t.syncedAt)+e(`. Сохраняем изменения…`,`. Saving changes…`):n?e(`В облаке`,`In cloud`):e(`Облако · последнее сохранение в `,`Cloud · last saved at `)+r(t.syncedAt)+(t.localError?e(` · локальная копия недоступна`,` · local copy unavailable`):e(` · есть копия в браузере`,` · also saved in this browser`)):e(`Синхронизация…`,`Syncing…`):t.localError||!t.localAt?e(`Не сохранено`,`Not saved`):n?e(`В браузере`,`In browser`):(t.syncError||t.key?e(`Облако недоступно. `,`Cloud unavailable. `):``)+e(`Сохранено в браузере · `,`Saved in this browser · `)+r(t.localAt)+e(`
Очистка данных сайта удалит эту копию.`,`
Clearing site data will erase this copy.`)}function Am(t){let n=(t.nickname||(t.player?e(`Страж`,`Warden`):e(`Гость`,`Guest`)))+` · `+km(t,!0);Tm(`#profileName`).textContent!==n&&(Tm(`#profileName`).textContent=n);let r=Tm(`#homeSave`);r&&r.textContent!==n&&(r.textContent=n);let i=Tm(`#saveState`);i&&i.classList.toggle(`caution`,!!(t.retryDebit||t.conflict||t.syncError||t.localError||!t.player&&(t.key||!t.localAt))),i&&i.textContent!==km(t,!1)&&(i.textContent=km(t,!1))}function jm({a:t,stars:n,records:r,show:i,save:a,profile:o,stats:s,shop:c,hasShop:l}){let u=pm(r,n),d=u.total*100,f=[e(`Новобранец`,`Recruit`),e(`Дозорный`,`Scout`),e(`Рыцарь`,`Knight`),e(`Капитан`,`Captain`),e(`Маршал`,`Marshal`),e(`Легенда`,`Legend`)],p=[0,500,3e3,9e3,18e3,3e4],m=p.findLastIndex(e=>d>=e),h=t.player?t.web?e(`Облачный профиль`,`Cloud profile`):t.network||e(`Яндекс Игры`,`Yandex Games`):e(`Гость`,`Guest`),g=t.sandbox||t.checkout&&!t.live,_=t.web&&t.secure?t.key?t.key===`session`?`<button id="signOut" class="button">${e(`Выйти в гостевой профиль`,`Switch to a guest profile`)}</button>`:`<p>${e(`Для входа с другого устройства сохраните личный код. Любой, у кого есть код, получит доступ к профилю, привязкам и покупкам. Никому его не отправляйте.`,`Save your personal code to sign in on another device. Anyone with it can access your profile, linked accounts and purchases. Keep it private.`)}</p><button id="copyKey" class="button">${e(`Скопировать код входа`,`Copy sign-in code`)}</button><button id="signOut" class="button">${e(`Выйти в гостевой профиль`,`Switch to a guest profile`)}</button>`:(t.providers?.length?`<p>${e(`Также можно сохранить игру без соцсетей и входить по личному коду.`,`You can also save without social networks and sign in with a personal code.`)}</p>`:`<p>${e(`Облачное сохранение даёт код для игры на другом устройстве.`,`Cloud saves give you a code to play on another device.`)}</p>`)+`<button id="enableCloud" class="button primary">${e(`Создать облачный профиль`,`Create cloud profile`)}</button><details><summary>${e(`У меня уже есть код входа`,`I have a sign-in code`)}</summary><p>${e(`Откроется другой профиль. Гостевой прогресс останется в браузере.`,`Another profile will open. Your guest progress stays in this browser.`)}</p><form id="restoreCode" autocomplete="off"><input id="loginCode" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${e(`32 символа`,`32 characters`)}" aria-label="${e(`Личный код`,`Personal code`)}"><button id="login" class="button" type="submit">${e(`Войти по коду`,`Sign in with code`)}</button><div id="codeNotice" role="status"></div></form></details>`:``;i(`cabinet`,e(`Профиль игрока`,`Player profile`),h+` · ID `+t.label,`<div class="profileSummary"><div class="identity">`+xm+`<div><strong>`+f[m]+`</strong><form id="rename"><input id="nick" maxlength="18" autocomplete="off" aria-label="${e(`Игровой псевдоним`,`Nickname`)}" placeholder="${e(`Псевдоним`,`Nickname`)}"><button type="submit" aria-label="${e(`Сохранить имя`,`Save name`)}">${e(`Сохранить`,`Save`)}</button></form></div></div><div class="medals"><div><b>`+d+`</b>${e(`Рейтинг`,`Rating`)}</div><div><b>`+u.total+` / 300</b>${e(`Звёзды`,`Stars`)}</div><div><b>`+u.completed+` / 100</b>${e(`Карты`,`Maps`)}</div></div><p>${e(`Звезда даёт 100 очков.`,`Each star is worth 100 points.`)}`+(m<5?e(` До звания «`+f[m+1]+`» осталось `+(p[m+1]-d)+` очков.`,` Earn `+(p[m+1]-d)+` more points to reach `+f[m+1]+`.`):``)+`</p><div id="place"></div></div><div class="profileAccount"><div class="save-box"><div id="saveState"></div><div id="feedback" role="status"></div></div>`+(t.owned.has(`tower_pass`)?g?`<p>${e(`Тестовый доступ ко всем башням и улучшениям`,`Test access to all towers and upgrades`)}</p>`:`<p>${e(`Все башни и улучшения открыты`,`All towers and upgrades unlocked`)}</p>`:``)+(t.owned.has(`campaign_pass`)?g?`<p>${e(`Тестовый доступ ко всем главам`,`Test access to all chapters`)}</p>`:`<p>${e(`Все главы открыты навсегда`,`All chapters permanently unlocked`)}</p>`:``)+(l?`<button id="profileShop" class="button">`+wm(`bag`)+e(`Магазин`,`Shop`)+(t.web&&!t.reserve?``:e(` · резерв `,` · reserve `)+t.reserve)+`</button>`:``)+(t.openPrivacy?`<button id="vkData" class="button">Мои данные</button>`:``)+(t.web?`<div id="connections"></div>`:``)+_+`</div>`,[[e(`Мои результаты`,`My results`),`chart`,s]]),Am(t);let v=Tm(`#feedback`),y,b=e=>{clearTimeout(y),v.textContent=e,y=setTimeout(()=>{v.textContent===e&&(v.textContent=``)},3200)},x=Tm(`#nick`);if(x.value=t.nickname,l&&(Tm(`#profileShop`).onclick=c),t.openPrivacy&&(Tm(`#vkData`).onclick=()=>t.openPrivacy(o)),Tm(`#rename`).onsubmit=n=>{n.preventDefault();let r=x.value.trim();if(!Em.test(r))b(e(`Введите имя из букв, цифр, пробела или дефиса.`,`Use letters, digits, spaces, underscores or hyphens.`));else{if(t.nickname=r,!t.demo&&t.active)try{localStorage.setItem(Dm(t),JSON.stringify(r))}catch{}a(!0),Am(t),b(e(`Имя изменено`,`Name updated`))}},t.web&&t.secure){if(t.loginControls?.(Tm(`#connections`),t,a,o,v),t.player){let n=Tm(`#place`);n.textContent=e(`Проверяем место в рейтинге…`,`Checking rank…`),t.sequence.then(()=>t.rank()).then(t=>{n.textContent=t.place?e(`Ваше место среди облачных профилей · `,`Your cloud rank · `)+t.place+e(` из `,` of `)+t.total:e(`Первая звезда откроет место в общем рейтинге`,`Earn your first star to join the rankings`)}).catch(()=>{n.textContent=e(`Общий рейтинг пока недоступен`,`Rankings are temporarily unavailable`)})}if(t.key)t.key!==`session`&&(Tm(`#copyKey`).onclick=async()=>{try{await navigator.clipboard.writeText(t.key),b(e(`Личный код скопирован. Сохраните его в надёжном месте.`,`Sign-in code copied. Keep it somewhere safe.`))}catch{let n=document.createElement(`input`);n.readOnly=!0,n.value=t.key,n.setAttribute(`aria-label`,e(`Код для самостоятельного копирования`,`Sign-in code for manual copying`)),v.replaceChildren(n),n.select()}}),Tm(`#signOut`).onclick=async()=>{Tm(`#signOut`).dataset.ready===`yes`?(a(!0),await t.sequence,t.syncError||!t.player?v.textContent=e(`Дождитесь синхронизации перед выходом.`,`Wait for sync to finish before signing out.`):await t.signOut().catch(()=>{v.textContent=e(`Не удалось завершить сессию. Повторите выход.`,`Could not end this session. Try signing out again.`)})):(Tm(`#signOut`).dataset.ready=`yes`,Tm(`#signOut`).textContent=t.key===`session`?e(`Подтвердить выход`,`Confirm sign-out`):e(`Код сохранён, выйти`,`Code saved, sign out`))};else{let n=async n=>{if(Tm(`#login`).disabled)return;let r=n===null?v:Tm(`#codeNotice`);if(n!==null&&!/^[a-zA-Z0-9_-]{32}$/.test(n))r.textContent=e(`Нужен личный код из 32 символов. ID игрока для входа не подходит.`,`Enter your 32-character sign-in code. Your player ID cannot be used here.`),Tm(`#loginCode`).focus();else{Tm(`#enableCloud`).disabled=Tm(`#login`).disabled=!0,r.textContent=e(`Соединение с облаком…`,`Connecting to the cloud…`);try{await t.connect(o(),n)}catch(t){r.textContent=t.status===401?e(`Код не найден. Скопируйте его в исходном профиле.`,`Code not found. Copy it from the original profile.`):e(`Подключение не удалось. Проверьте связь и разрешение сохранять данные сайта.`,`Connection failed. Check your connection and site storage permissions.`),v.isConnected&&(Tm(`#enableCloud`).disabled=Tm(`#login`).disabled=!1)}}};Tm(`#enableCloud`).onclick=()=>n(null),Tm(`#restoreCode`).onsubmit=e=>{e.preventDefault(),n(Tm(`#loginCode`).value.trim())}}}}function Mm(t,n){let{towers:r,gold:i,traits:a}=t;if(!r.length)return e(`Поставьте Стрелка у поворота до начала волны. Там он дольше держит врагов под огнём.`,`Build an Archer near a bend before the wave starts. Enemies stay in range longer there.`);if(n===`boss`&&t.level.index>=90)return e(`Здесь вожак разрушает замок одним прорывом. Сосредоточьте огонь нескольких башен на одном повороте.`,`One boss can destroy this castle. Cover the same bend with several towers.`);let o=r.find(e=>e.lvl===3&&!e.mod);if(o)return e(`У башни «${wu[o.type].name}» III уровня остался бесплатный бонус. Нажмите на неё и выберите специализацию.`,`Your level III ${wu[o.type].name} has a free bonus available. Tap the tower to choose one.`);if((n===`boss`||n===`guard`)&&!r.some(e=>e.type===`archer`&&e.mod===2))return e(`Улучшите Стрелка до III уровня и выберите «Охотника». Он наносит двойной урон вожакам и латникам.`,`Upgrade an Archer to level III and choose Hunter for double damage against bosses and guards.`);let s=r.find(e=>e.lvl<t.rank(e.type)&&t.upgradePrice(e)<=i);if(s){let n=t.upgradePrice(s),r={one:`монету`,few:`монеты`,many:`монет`}[new Intl.PluralRules(`ru`).select(n)];return e(`До прорыва вы могли усилить башню «${wu[s.type].name}» за ${n} ${r}. Улучшите её перед волной.`,`You could afford a ${n}-coin upgrade for ${wu[s.type].name}. Upgrade before enemies reach it.`)}return t.casts?n===`runner`||n===`mage`?t.weather?.code===`m`||a.has(`chill`)||r.some(e=>e.type===`frost`)?e(`Быстрые враги прошли оборону. Прикройте последний участок дороги второй линией огня.`,`Fast enemies broke through. Cover the final stretch with a second line of towers.`):e(`Поставьте Лёд рядом со Стрелком. Замедление даст Стрелку время на дополнительные выстрелы.`,`Place Frost next to an Archer. Slowing enemies gives the Archer time to fire more shots.`):n===`goblin`?e(`Поставьте Пушку у поворота. Её снаряды заденут сразу нескольких гоблинов.`,`Place a Cannon near a bend. Its blast can hit several goblins at once.`):e(`Накройте один поворот огнём нескольких башен. Коснитесь каждой, чтобы проверить радиус стрельбы.`,`Cover one bend with several towers. Tap each tower to check its range.`):e(`Метеорит остался неиспользованным. Цельтесь чуть впереди группы, чтобы удар накрыл сразу нескольких врагов.`,`Your Meteor went unused. Aim just ahead of a group to hit several enemies at once.`)}function Nm(e,t=!1){let n=new Pu(0,e);return n.level={...n.level,waves:1},t&&(n.level.built=[],n.towers=[],n.gold=n.level.startGold=220),n}function Pm(t,{pad:n,chosen:r,focus:i}){return t.wave||n>=0||r||i?null:{text:t.towers.length?e(`Сохраните все 20 жизней. В этой волне есть вожак.`,`Keep all 20 lives. A boss will join this wave.`):e(`Отбейте волну без потерь. Выбирайте башни сами.`,`Keep all 20 lives. Choose your own towers.`)}}function Fm(t,n){return t.lives===20?e(`Вы остановили всю волну и вожака. Попробуйте эту тактику в кампании!`,`You stopped the whole wave, including the boss. Try your strategy in the campaign!`):t.builds?n?e(`Вожак прорвался. Против него особенно силён Стрелок III с бонусом «Охотник».`,`The boss got through. Try a level III Archer with the Hunter bonus against it.`):t.casts?e(`Попробуйте поставить башню между двумя участками дороги. Проверьте радиус огня касанием.`,`Try placing a tower between two stretches of road. Tap it to check its range.`):e(`Попробуйте накрыть метеоритом сразу несколько врагов. Цельтесь немного вперёд.`,`Try hitting several enemies with one Meteor. Aim a little ahead of them.`):e(`Перед запуском поставьте башню у поворота. Так она дольше обстреливает врагов.`,`Build near a bend before starting. Your tower can fire at enemies for longer.`)}function Im(t,{pad:n,chosen:r,focus:i}){if(t.phase===`won`||t.phase===`lost`)return null;let a=t.towers.find(e=>e.id===3);if(!a)return n===3?{step:2,target:`[data-type="archer"]`,text:e(`Выберите Стрелка за 70 монет. Он сам атакует врагов в радиусе башни.`,`Choose Archer for 70 coins. It fires at enemies in range automatically.`)}:{step:1,site:3,text:e(`Нажмите на «+» в кольце. Отсюда видны два участка дороги.`,`Tap the circled +. A tower here can cover two stretches of road.`)};if(!t.wave)return{step:3,target:`#launch`,text:e(`Оборона готова. Начните волну. Каждый прорыв отнимает жизни замка.`,`Your defences are ready. Start the wave. Each enemy that gets through costs lives.`)};if(!t.casts){if(t.enemies.length<3)return{step:4,running:!0,text:e(`Дождитесь группы. Не тратьте метеорит на одиночного врага.`,`Wait for a group. Save your Meteor for more than one enemy.`)};if(r!==`meteor`)return{step:4,target:`#spell`,text:e(`Враги собрались вместе. Нажмите «Метеорит». Время остановлено.`,`The enemies are grouped up. Tap Meteor. The battle is paused.`)};let n=t.enemies[1];return{step:4,aim:t.road.at(n.d+n.speed*.44),text:e(`Ударьте в кольцо. Метеорит летит с задержкой, цельтесь чуть вперёд.`,`Tap the ring. Meteor takes time to land, so aim a little ahead.`)}}if(!t.kills)return{step:4,running:!0,text:e(`Метеорит уже в пути!`,`Meteor incoming!`)};if(a.mod)return{step:6,running:!0,text:e(`Башня усилена! Следите за вожаком. Сохраните все 20 жизней для трёх звёзд.`,`Tower upgraded! Watch the boss. Keep all 20 lives for three stars.`)};let o=a.lvl===3;return i===a?o?{step:6,target:`[data-mod="1"]`,instruction:e(`Выберите любой бонус бесплатно. Сменить его нельзя.`,`Pick either bonus for free. Your choice is permanent.`)}:{step:5,target:`#upgrade`,instruction:a.lvl===1?e(`Улучшите Стрелка. Продажа вернёт лишь 70% монет.`,`Upgrade the Archer. Selling only returns 70% of your coins.`):e(`Улучшите ещё раз. На уровне III откроется бонус.`,`Upgrade again. Level III unlocks a bonus.`)}:{step:o?6:5,site:3,tower:!0,text:o?e(`Нажмите на Стрелка, чтобы выбрать бонус.`,`Tap the Archer to choose a bonus.`):e(`За врагов дают монеты. Нажмите на своего Стрелка, чтобы усилить его.`,`Defeated enemies earn you coins. Tap your Archer to upgrade it.`)}}function Lm(t,{pad:n,chosen:r,focus:i,page:a}){if(t.level.index||t.wave>3||![`ready`,`wave`].includes(t.phase))return null;let o=t.towers.filter(e=>e.mod).length;if(o>=2&&t.wave)return{done:!0};let s=o?6:5;if(i)return!t.wave||i.mod||t.rank(i.type)<3?null:i.lvl===3?{step:s,target:`[data-mod="1"]`,instruction:e(`Выберите бесплатный бонус.`,`Choose a free bonus.`)}:{step:s,target:`#upgrade`,instruction:t.gold<t.upgradePrice(i)?e(`Копите монеты за победы над врагами.`,`Defeat enemies to earn coins.`):e(`Улучшите башню до уровня III.`,`Upgrade this tower to level III.`)};if(r===`meteor`)return{step:4,aim:!0,text:e(`Ударьте по дороге чуть впереди врагов.`,`Strike the road just ahead of the enemies.`)};if(!t.wave){let i=e=>!t.towers.some(t=>t.id===e),o=i(3)?3:t.level.pads.findIndex((e,t)=>i(t));return r&&o>=0?{step:2,site:o,text:e(`Поставьте башню на площадку с «+».`,`Place your tower on a + pad.`)}:n>=0&&t.gold>=t.price(`archer`)?a===0?{step:2,target:`[data-type="archer"]`,text:e(`Выберите «Стрелка». Он стреляет сам.`,`Choose Archer. It fires automatically.`)}:{step:2,target:`#swapPrev`,text:e(`Вернитесь к первому набору башен.`,`Go back to the first tower set.`)}:!t.towers.some(e=>!t.level.built.some(([t])=>t===e.id))&&o>=0&&t.gold>=t.price(`archer`)?{step:1,site:o,text:e(`Защитите замок! Нажмите «+» у дороги.`,`Defend the castle! Tap a + by the road.`)}:{step:3,target:`#launch`,text:e(`Начните волну. Не пропустите врагов к замку!`,`Start the wave. Keep enemies away from the castle!`)}}if(r||n>=0)return null;if(t.wave===1&&t.phase===`wave`&&!t.casts)return{step:4,target:`#spell`,text:e(`Нажмите «Метеорит», чтобы ударить по группе врагов.`,`Tap Meteor to hit a group of enemies.`)};let c=t.towers.find(e=>!e.mod&&t.rank(e.type)===3);return c?c.lvl<3&&t.gold<t.upgradePrice(c)?{step:s,text:e(`За врагов дают монеты. Копите их на улучшения.`,`Defeat enemies to earn coins for upgrades.`)}:{step:s,site:c.id,tower:!0,text:o?e(`Усильте ещё одну башню до уровня III.`,`Upgrade one more tower to level III.`):e(`Нажмите на башню и улучшите её за монеты.`,`Tap a tower and spend coins to upgrade it.`)}:null}function Rm(e=()=>{},t){let n=Nm();n.rival=t,n.drill={health:t.id===`void`?900:420},n.level={...n.level,name:t.name},n.build(0,`archer`,!0),n.build(3,`cannon`,!0),n.build(4,`archer`,!0);let r=t.id===`void`?n.towers[2]:n.towers.at(-1);return n.gold=500,n.upgrade(r),n.upgrade(r),n.emit=e,n}function zm(t,{chosen:n}){if(t.phase===`won`||t.phase===`lost`)return null;let r=t.duel,i=t.rival;return t.wave?!r||t.casts?{step:4,running:!0,text:e(`Башни закончат бой. В кампании срывайте каждую атаку.`,`Let the towers finish. In the campaign, block every attack.`)}:r.blocked?n===`meteor`?{step:4,aim:t.road.at(r.enemy.d+r.enemy.speed*.44),text:e(`Ударьте в кольцо перед владыкой.`,`Strike the ring just ahead of the lord.`)}:{step:4,target:`#spell`,text:e(`Атака сорвана! Вы получили 25 монет. Выберите метеорит.`,`Attack blocked! You earned 25 gold. Select Meteor.`)}:r.casts>=2&&r.warning?{step:3,target:`#ward`,text:e(`Время остановлено. Нажмите «Оберег» или E, пока идёт отсчёт.`,`Time is paused. Tap Ward or press E during the countdown.`)}:{step:2,running:!0,text:r.casts&&!r.warning?i.tip:e(`Посмотрите первую атаку. Оберег опробуем на следующей.`,`Watch the first attack. We’ll use the ward on the next one.`)}:{step:1,target:`#launch`,text:i.name+` · `+i.effect+e(` Начните волну.`,` Start the wave.`)}}var Bm=[`M12 2V22M3 7L21 17M3 17L21 7M9 4L12 7L15 4M9 20L12 17L15 20`,`M4 9L10 3L18 11L12 17ZM11 10L3 18L6 21L14 13M18 5L21 2M19 16L22 19`,`M5 3H19L6 21H18ZM5 21L18 3M9 18H15`,`M12 2C11 6 5 10 5 15A7 7 0 1 0 19 15C19 10 13 6 12 2ZM9 14V16M15 14V16`,`M12 2L21 6L20 14L12 22L4 14L3 6ZM12 6V17M8 10H16`,`M13 2C15 9 23 10 18 19L13 22L15 15L10 18L9 22C2 19 3 12 7 9L8 13Z`,`M14 2L4 14H11L9 22L20 9H13Z`,`M2 8H16Q21 8 19 4M5 12H21M2 16H13Q19 16 15 21`,`M12 8C8 -1 3 5 7 10C-2 12 3 19 8 16C8 24 16 24 16 16C22 20 25 10 17 10C21 5 16 -1 12 8ZM10 12H14`,`M13 4A8 8 0 1 0 20 12A5 5 0 0 0 10 12Q11 16 14 12`,`M2 10L7 4H17L22 10L12 21ZM2 10H22M8 10L12 4L16 10L12 21Z`,`M5 9H9L14 4V20L9 15H5ZM3 3L21 21`,`M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10ZM18 4V8M16 6H20`,`M3 7L11 12L3 17ZM13 7L21 12L13 17Z`,`M3 10H9L20 4V20L9 14H3ZM7 14L10 21`,`M12 21L3 11C0 3 9 2 12 8C15 2 24 3 21 11ZM5 12H9L11 10L13 15L15 12H19`,`M17 3A10 10 0 1 0 21 17A9 9 0 0 1 17 3Z`,`M12 3A9 9 0 1 1 11.9 3ZM16 8H9V12H15V16H8M12 6V18`,`M12 22V10L6 6V2M12 10L18 6V2M12 14L3 10V6M12 14L21 10V6M5 21L12 17L19 21`,`M12 2L15 8L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 8ZM11 13H13`],Vm=(e,t)=>`<i class="sigil${t?` earned`:``}" style="--ink:${e.color};--metal:${e.metal}">
<svg aria-hidden="true" viewBox="0 0 24 24"><path stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${Bm[e.index]}"/></svg></i>`,{sin:Hm,cos:Um,PI:Wm,abs:Gm,hypot:Km}=Math,qm=2*Wm,Jm=[[`#8ccf48`,`#359755`,`#b8df56`,[1275476,1542491,2659666,5680965,2657369],[6601784,8900406,0xa5d837]],[`#cdb74e`,`#948738`,`#f8cd55`,[0xc5612b,0xe8a32f,0xe47226,4818768,3895634],[0xdf8b21,0xffc336,0xc95423]],[`#d6eef8`,`#79b5d6`,`#f3faff`,[3240070,3571351,5019051],[8700901,0xb9e1f7,9158610]],[`#98c667`,`#619963`,`#cfe578`,[0xce659b,0xf98da7,0xe47488,4229990],[0xfd99ad,0xee6391,0xe65269]],[`#548f91`,`#285477`,`#77bdaa`,[2052216,3365e3,7030401,3503996],[9854374,4290743,5288355]],[`#e9b16b`,`#af6141`,`#ffdb8d`,[0xc55647,0xdc7d45,2201198,1934701],[0xdb8034,9420100,0xc2734d]],[`#62be9d`,`#257875`,`#9fe8ac`,[1932933,1676154,4760707,4163480],[3712389,8179845,6083780]],[`#ac6851`,`#663547`,`#d98856`,[9579328,4794689,0xca3c2a,0xee6734],[9520451,0xe58439,0xa93030]],[`#756aa6`,`#35385e`,`#ad83de`,[5260680,3032702,6894209,9850546],[4871342,0xcd87e1,9004462]],[`#714658`,`#402133`,`#b7645d`,[5318980,0xef653b,8790860,0xb53858],[0xef613a,9513554,0xfb9643]]],Ym=(e,t=1)=>new U(e).multiplyScalar(t),Xm=class{constructor(){this.p=[],this.c=[]}tri(e,t,n,r){let i=r.isColor?r:new U(r);this.p.push(...e,...t,...n);for(let e=0;e<3;e++)this.c.push(i.r,i.g,i.b)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}tube(e,t,n,r,i,a,o,s,c=0){for(let l=0;l<o;l++){let u=l*qm/o+c,d=(l+1)*qm/o+c,f=[e+r*Um(u),t,n+r*Hm(u)],p=[e+r*Um(d),t,n+r*Hm(d)],m=[e+i*Um(u),t+a,n+i*Hm(u)],h=[e+i*Um(d),t+a,n+i*Hm(d)];this.quad(p,f,m,h,s),i&&this.tri([e,t+a,n],h,m,s)}}box(e,t,n,r,i,a,o,s=0){let c=(o,c,l)=>[e+o*r*.5*Um(s)-c*a*.5*Hm(s),t+i*l,n+c*a*.5*Um(s)+o*r*.5*Hm(s)],l=[c(1,1,0),c(-1,1,0),c(-1,-1,0),c(1,-1,0)],u=[c(1,1,1),c(-1,1,1),c(-1,-1,1),c(1,-1,1)];for(let e=0;e<4;e++)this.quad(l[(e+1)%4],l[e],u[e],u[(e+1)%4],o);this.quad(u[3],u[2],u[1],u[0],o)}mesh(e={}){let t=new Hr;t.setAttribute(`position`,new Ar(this.p,3)),t.setAttribute(`color`,new Ar(this.c,3)),t.computeVertexNormals();let n=new fi(t,new na({vertexColors:!0,side:2,...e}));return n.receiveShadow=!0,n.castShadow=!0,n}};function Zm(e){let{level:t,road:n}=e,{theme:r,pads:i,path:a}=t,o=t.index*13877+321,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296,c=(e,t)=>e+(t-e)*s(),l=e=>e[Math.floor(e.length*s())],[u,d,f,p,m]=Jm[r],h=new Bn,g=new Xm,v=new Xm,[y,b]=a[0],[x,S]=a.at(-1),C=t.scale,w=C*([7.38,8,7.82,8.1,7.46,7.45,7.8,8.18,-8.36,7.78][t.index]??7.85),T=w<0?-1:1,E=T<0?b:S;function D(e){let n=e-E,r=(w+T*Math.min(1,Gm(n)/3)**2*(1.02+.77*Hm(.65*n-1)+.26*Hm(1.17*n)))*T;if(t.index>0)for(let[t,n]of i)r=Math.max(r,T*t+2.13-.37*(e-n)**2);return T*r}let O=e=>.82+.095*Um(e*1.4)+.11*Hm(e*.9),k=document.createElement(`canvas`),A=46*C,j=40*C,ee=62/C;k.width=A*ee,k.height=j*ee;let M=k.getContext(`2d`,{alpha:!1});M.scale(ee,ee),M.translate(A*.5,j*.5),M.fillStyle=u,M.fillRect(-A/2,-j/2,A,j);function te(e,t,n,r,i,a=0){M.fillStyle=i,M.beginPath(),M.ellipse(e,t,n,r,a,0,qm),M.fill()}function N(e,t,n,r){let i=M.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r),i.addColorStop(1,r.slice(0,7)+`00`),M.fillStyle=i,M.fillRect(e-n,t-n,n*2,2*n)}let ne=(e,t,n)=>N(e,t,n,`#13223c9c`);for(let e=0;e<360;e++)N(c(-19,19)*C,c(-16,16)*C,c(.7,3.6),l([d+`88`,f+`aa`]));for(let e=0;e<10500;e++){let e=c(.022,.21);te(c(-17,17)*C,c(-14,14)*C,e,e*c(.25,.87),l([d+`32`,f+`55`]),c(-.4,.4))}let re=new Path2D;for(let e=0;e<n.len;e+=.12)re.lineTo(...n.at(e));M.lineCap=M.lineJoin=`round`;let ie=(e,t,n)=>{M.lineWidth=t,M.strokeStyle=n,M.stroke(e)};ie(re,2.35,d+`30`),ie(re,2.13,d+`55`),ie(re,1.94,`#8e7d37`),ie(re,1.83,`#bd803e`),ie(re,1.72,`#e6ab5d`),ie(re,1.42,`#f2bc70`),ie(re,1.1,`#f8c87d`);let ae=(e,t)=>{let[r,i]=n.at(e),[a,o]=n.at(e+.04),s=Km(a-r,o-i)||1;return[r+(o-i)*t/s,i-(a-r)*t/s]};for(let e=0;e<2600;e++){let[e,t]=ae(s()*n.len,c(-.8,.8)),r=c(.02,.14);te(e,t,r,r*.6,l([`#ffde994d`,`#ffe4ab46`,`#cf894621`]),c(0,Wm))}for(let e=0;e<750;e++){let[e,t]=ae(s()*n.len,c(.82,1.14)*l([-1,1])),r=c(.025,.105);te(e,t,r,r*.73,l([`#f5c87f`,`#bf873b`,u,`#e7aa5a`]))}for(let e=.9;e<n.len;e+=c(.45,1.36)){let[t,r]=ae(e,c(-.52,.52));for(let e=0;e<3;e++){let e=t+c(-.25,.25),i=r+c(-.22,.22),a=c(.065,.21),o=c(-.7,.7);n.distance(e,i)>.74||(te(e,i+.035,a,a*.6,`#d89550`,o),te(e,i,a,a*.6,l([`#ffda95`,`#ffe4ab`,`#f4b96d`]),o))}}for(let[e,t]of[[y,b],[x,S],...i]){ne(e,t,2.05),ne(e,t,1.32);for(let n=0;n<38;n++){let n=s()*qm,r=c(.7,1.06),i=c(.04,.13);te(e+Um(n)*r,t+Hm(n)*r,i,i*.76,l([`#997040`,`#c5ad5f`,`#947440`,d]))}}N(y,b,2.6,`#792eaee0`),ne(x,S,3.45);let oe=new Path2D;for(let e=-17;e<17;e+=.05)oe.lineTo(D(e),e);ie(oe,2.66,d+`bb`),ie(oe,2.24,`#6d934f`);let se=[];for(let e=-17;e<17;e+=.18)for(let t of[-1,1]){let n=(e,n,r)=>[D(e)+t*n*O(e),r,e],r=0,i=.014;for(let[t,a,o]of[[.6,.014,1617360],[.87,.014,3132376],[.99,.024,9103579],[1.08,.13,9789750],[1.24,.16,8961607],[1.37,-.005,7516486]]){let s=t>=1.2?new U(u).multiplyScalar(t>1.3?.96:.82):o;v.quad(n(e,r,i),n(e+.18,r,i),n(e+.18,t,a),n(e,t,a),Ym(s,c(.95,1.05))),r=t,i=a}}for(let[e,t]of[[-20*C,-17],[17,20.2*C]])for(let n=e;n<t;n+=.2){let e=(e,t)=>[D(e)+t,.02,e];v.quad(e(n,-.86),e(n,.86),e(n+.2,.86),e(n+.2,-.86),2399163)}let ce=new Hi(1,1);ce.rotateX(-Wm/2);let le=new wi(ce,new ei({color:0xc2faff,transparent:!0,opacity:.76}),110);le.frustumCulled=!1,h.add(le);for(let e=0;e<110;e++)se.push([c(-.86,.86),c(-14,14)*C,c(.05,.37)]);let P=new fn,ue=w,de=E;for(let e=-5;e<=5;e++){let t=ue+e*.24,n=.08+.16*Um(e*.3);g.box(t,n-.11,de,.232,.14,c(1.88,2.02),l([0xc67b39,0xb06530,0xe59b4d]),c(-.022,.022));for(let e of[-1,1])g.tube(t,n+.03,de+.71*e,.026,.026,.012,6,5849140)}for(let e of[-1,1]){let t=de+e*.94;g.box(ue,.34,t,2.5,.1,.095,9523244);for(let e of[ue-1.16,ue,ue+1.16])g.tube(e,0,t,.105,.105,.59,8,7813921),g.tube(e,.49,t,.113,.113,.065,8,0xf4bd63),g.tube(e,.59,t,.104,.094,.022,8,0xe39f53)}let fe=new Bi(1,0).getAttribute(`position`);function pe(e,t,n,r,i,a,o,c=g){let l=s()*6.28,u=o=>[e+r*(Um(l)*fe.getX(o)+Hm(l)*fe.getZ(o)),t+i*fe.getY(o),n+a*(Um(l)*fe.getZ(o)-Hm(l)*fe.getX(o))];for(let e=0;e<fe.count;e+=3)c.tri(u(e),u(e+1),u(e+2),o)}function me(e,t,n){let r=l([9804192,9540247,7569031,0xadb0ab,9275010]);pe(e,.16*n,t,n,n*c(.48,1.05),n*c(.6,1),r,n<.24?v:g),n>.25&&(ne(e,t,n*1.75),pe(e+n*.73,.1*n,t+n*.32,n*.5,n*.49,n*.42,Ym(r,.76)))}function he(e,t,n){ne(e,t,n*1.6),g.tube(e,-.04,t,.2*n,.13*n,1.1*n,7,8470820);let i=l(p),a=c(.76,1.04)*n,o=s();if(r===3&&s()<.75||s()<.11)pe(e,n*1.65,t,a*1.14,n*1.18,a*1.14,i),pe(e-.4*a,n*2.15,t-.2*a,a*.82,n*.92,a*.85,Ym(i,1.16)),pe(e+.7*a,n*1.55,t+.36*a,a*.74,n*.69,a*.72,Ym(i,1.25));else for(let s=0;s<3;s++){let l=(.48+s*.62)*n,u=(1.52-.07*s)*n,d=a*(1-.19*s),f=Ym(i,[.71,1,1.27][s]);s===2&&f.lerp(new U(0xc1e942),r<2?.12:0);let p=Array.from({length:9},(r,i)=>{let a=i*qm/9+s*.42+o,u=d*c(.88,1.12);return[e+Um(a)*u,l+c(-.11,.13)*n,t+Hm(a)*u]});for(let i=0;i<9;i++){let a=p[i],o=p[(i+1)%9],s=[e,l+u,t],d=(e,t)=>e.map((e,n)=>e*(1-t)+s[n]*t),m=d(a,.18),h=d(o,.18);g.quad(o,a,m,h,Ym(f,c(.62,.86))),g.tri(h,m,s,Ym(f,c(.96,1.08))),g.tri(a,o,[e,l-.1*n,t],Ym(f,.47)),r===2&&g.tri(d(o,.31),d(a,.31),[e,l+u+.035,t],0xf3fbff)}}}let ge=[];function _e(e,t,r){return Gm(D(t)-e)<O(t)+r+.12||n.distance(e,t)<1.06+r||Km(e-y,t-b)<1.64+r||Km(e-x,t-S)<1.95+r||i.some(([n,i])=>Km(n-e,i-t)<1.05+r)?!1:!ge.some(([n,i,a])=>(e-n)**2+(t-i)**2<(r+a)**2)}function ve(e,t,n,r){for(let i=0;i<=r;i++){let a=e+i*.7*Um(n),o=t+i*.7*Hm(n);if(g.box(a,0,o,.13,c(.46,.58),.14,8671277,n),i!==r)for(let e of[.11,.32])g.box(a+.35*Um(n),e,o+.35*Hm(n),.72,.098,.07,0xd2924b,n);ge.push([a,o,.22])}}t.index||(ve(-6.65,-5.44,-.12,3),ve(-2.36,2.73,1.5,3),ve(1.43,5.08,.08,4),ve(6.22,-4.93,1.49,2));let ye=y+(t.index<10?1.92:.84),be=b+(a[2][1]>b?-1.34:1.22);g.box(ye,0,be,.13,.93,.14,7946529),g.box(ye,.53,be,.77,.36,.13,0xa95d23),g.box(ye,.59,be,.7,.26,.14,0xe8ac55),g.box(ye-.04,.68,be+.08,.37,.07,.02,9318938),g.tri([ye+.06,.6,be+.1],[ye+.27,.71,be+.1],[ye+.06,.82,be+.1],9318938),ge.push([ye,be,.42]);for(let e=0;e<2900;e++){let e=c(-17,17)*C,t=c(-14,14)*C,n=Math.max(Gm(e)-10.7*C,Gm(t)-6.05*C),r=c(.49,1.31)*(n<0?.69:1);n<0&&s()>.04||!_e(e,t,r*.8)||n<0&&t>0&&i.some(([n,r])=>Gm(e-n)<1.14&&t-r<2.55&&t>r)||(ge.push([e,t,r*.57]),he(e,t,r))}for(let e=0;e<570;e++){let e=c(-14,14)*C,t=c(-10,10)*C,n=c(.085,.71);if(_e(e,t,n*.7)){if(ge.push([e,t,n*.68]),s()<.55)me(e,t,n);else{let r=l(m);ne(e,t,1.35*n),pe(e,.35*n,t,n,.92*n,n*.86,r),pe(e+.59*n,n*.27,t+.37*n,n*.64,.59*n,n*.64,Ym(r,.86))}}}for(let e=0;e<85;e++){let e=c(-11,11);Gm(e-de)>1.18&&me(D(e)+O(e)*c(.94,1.28)*l([-1,1]),e,c(.09,.36))}for(let e=0;e<2050;e++){let e=c(-14,14)*C,t=c(-10,10)*C;if(Gm(D(t)-e)<.96||n.distance(e,t)<.99||i.some(([n,r])=>Km(n-e,r-t)<.89))continue;let a=l([d,f,f,`#66ad29`]),o=c(.09,.24);if(r!==2)for(let n of[-1,0,1]){let r=e+n*.059;v.tri([r-.049,0,t],[r+.046,0,t],[r+n*.08,o*c(.5,1.1),t-.035],Ym(a,c(.88,1.24)))}if(s()<.075){let n=l([0xfffdf0,0xfff5db,0xffcd17,0xff8543,0xff6682]);for(let r=0;r<4;r++){let r=e+c(-.19,.19),i=t+c(-.19,.19),a=c(.08,.21);v.tube(r,.018,i,.013,.012,a,3,5736743),v.tube(r,a,i,.033,.071,.062,5,n),v.tube(r,a+.062,i,.025,.022,.012,4,0xffae15)}}}for(let e=0;e<200;e++){let[e,t]=ae(s()*n.len,c(.79,1.04)*l([-1,1]));Gm(D(t)-e)>1.35&&me(e,t,c(.035,.123))}function xe(e,t,n){ne(e,t,.6),g.tube(e,0,t,.09,.065,1.76,7,9194021),g.tube(e,1.67,t,.12,0,.29,6,0xffc03d),g.box(e,1.52,t,.89,.07,.09,0x9c5324);let r=(n,r,i=.09)=>[e+n,r,t+i];for(let i of[-1,1]){let a=(e,t)=>r(e*i,t,.132);g.quad(r(0,.34),r(i*.34,.64),r(i*.34,1.56),r(0,1.56),0xffcc44),g.quad(a(0,.425),a(.3,.68),a(.3,1.55),a(0,1.55),n),g.tri(r(0,.76,.15),r(.16*i,1.02,.15),r(0,1.29,.15),0xffdb4c),g.tube(e+i*.42,1.475,t,.062,.062,.15,6,0xf9b544)}}if(t.index===0&&(xe(6.08,-3.38,1532894),xe(6.08,-.56,1599465),xe(-3.75,-5.42,2517216)),t.index>=10){for(let e of[-1,1])xe(ue-e*.96,de+e*1.35,r===9?0xdc3650:2385087);for(let e=0;e<44;e++){let e=c(-11,11)*C,n=c(-6,6)*C;if(!_e(e,n,.55))continue;let i=[9927265,8160408,6575990,0x9c5b45][t.chapter%4];if(r>=6||r===2)for(let t=0;t<3;t++){let a=e+.28*(t-1),o=c(.36,1.01);g.tube(a,0,n,.18,.13,o,5,i),g.tube(a,o*.56,n,.145,0,o*.74,5,r===9?0xff5c28:r===8?0xef80ff:4840703)}else g.box(e,0,n,.73,.32,.66,i),g.tube(e,.32,n,.32,.24,c(.55,1.18),6,i);ge.push([e,n,.66])}}for(let e=0;e<34;e++){let e=c(-12,12),t=c(-7,7);if(_e(e,t,.13)&&r!==2)for(let n=0;n<3;n++){let r=e+n*.23,i=t+Hm(n*3.64)*.25,a=c(.08,.18);v.tube(r,0,i,.38*a,.25*a,1.2*a,5,0xffe7bd),v.tube(r,a,i,a,.47*a,.8*a,8,0xea3926);for(let e=0;e<3;e++)v.tube(r+Um(2*e)*.31*a,1.8*a,i+Hm(e*2)*a*.32,a*.14,.11*a,.014,5,0xffdab2)}}if(r!==2)for(let e=0;e<32;e++){let e=c(-9,9),t=D(e)+O(e)*l([-1,1])*1.15;if(!(Gm(e-de)<1.18))for(let n=0;n<8;n++){let n=t+c(-.22,.22),r=c(.24,.64);v.tri([n-.054,.04,e],[n+.054,.04,e],[n+c(-.18,.18),r,e+c(-.1,.1)],l([4688433,9026856,0xb1dc4d]))}}for(let e=-19;e<20;e+=1.62)for(let t=-21;t<22;t+=1.64)Gm(t)<17&&Gm(e)<14||Gm(t*C-D(e*C))<1.59||he(t*C+c(-.44,.44),e*C+c(-.46,.46),c(.87,1.52));let Se=new Mi(k);Se.colorSpace=Ye,Se.generateMipmaps=!1,Se.minFilter=_;let Ce=new fi(new Hi(A,j),new na({map:Se}));Ce.rotation.x=-Math.PI/2,Ce.receiveShadow=!0;let we=v.mesh();return we.castShadow=!1,h.add(Ce,g.mesh(),we),h.userData.bx=ue,h.userData.bz=de,h.userData.tick=e=>{for(let t=0;t<se.length;t++){let[n,r,i]=se[t],a=(r+e*.67+14*C)%(28*C)-14*C;P.makeScale(Gm(a-de)<1.04?0:i*(.57+.49*Hm(2*e+t*7)),1,.026).setPosition(D(a)+n*O(a),.03,a),le.setMatrixAt(t,P)}le.instanceMatrix.needsUpdate=!0},h}var Qm=Math.PI*2,$m=Math.sin,eh=Math.cos;function th(){let e=[],t=[],n=new Map;function r(r,i,a=1){n.has(i)||n.set(i,new U(i));let o=n.get(i);for(let n=1;n<r.length-1;n++)for(let i of[0,n,n+1])e.push(...r[i]),t.push(o.r*a,o.g*a,o.b*a)}function i(n,r=!1){let i=new Hr;i.setAttribute(`position`,new Ar(e,3)),i.setAttribute(`color`,new Ar(t,3)),r||i.computeVertexNormals();let a=new fi(i,new(r?ei:na)({vertexColors:!0,side:2}));return a.castShadow=a.receiveShadow=!r,n.add(a),a}function a(e,t,n,i=n){r(e,n),r([...t].reverse(),i);for(let n=0;n<e.length;n++){let a=(n+1)%e.length;r([e[n],t[n],t[a],e[a]],i)}}function o(e,t,n,r,i,o,s,c=0){let l=a=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,s])=>[e+o*r*.5*eh(c)+a*$m(c),t+s*i*.5,n+a*eh(c)-o*r*.5*$m(c)]);a(l(o/2),l(-o/2),s)}function s(e,t,n,i,a=-Math.PI/n){let o=([r,i])=>Array.from({length:n},(o,s)=>{let c=s*Qm/n+a;return[e+$m(c)*i,r,t+eh(c)*i]}),s=o(i[0]);for(let e=1;e<i.length;e++){let[,t,a]=i[e],c=o(i[e]);for(let i=0;i<n;i++){let o=(i+1)%n;r(t?[s[i],s[o],c[o],c[i]]:[s[i],s[o],c[i]],a,1-(i*3+e*7)%5*.027)}s=c}i.at(-1)[1]&&r(s,i.at(-1)[2])}return{face:r,slab:a,box:o,turn:s,finish:i,count:()=>e.length/3}}var nh=0xf9e7bb,rh=0xc5afb0,ih=0xfff2d4,ah=0x998998,oh=2452462,sh=1651320,ch=0xffb42d,lh=0xffde58;function uh(e,t,n,r,i,a){let o=th(),s=(e,t)=>[t,e-.23*e**3*(1-Math.abs(t)),0];for(let e=0;e<10;e++){let t=e/10,n=(e+1)/10;for(let[e,r]of[[-1,-.84],[-.84,0],[0,.84],[.84,1]])o.face([s(t,e),s(n,e),s(n,r),s(t,r)],e===-1||r===1?lh:oh)}o.face([[0,.156,.012],[-.59,.31,.012],[0,.464,.012],[.59,.31,.012]],lh);let c=o.finish(e,!0);c.position.set(t,n,r);let l=c.geometry.attributes.position,u=l.array.slice();return c.userData.tick=e=>{for(let t=0;t<l.count;t++){let n=u[3*t],r=u[3*t+1],o=6*r-e*3.3+a;l.setXYZ(t,i*(r*.59+$m(o)*r*.075+u[3*t+2]),i*(n*.245+r*(.06*eh(o)-.08)),-i*r*.79)}l.needsUpdate=!0},c}function dh(){let e=new Bn;e.rotation.y=-.885;let t=th(),n=th(),r=[],i,a=(e,n)=>r.push({kind:e,delay:n,end:t.count()}),{face:o,box:s,turn:c}=t;s(0,.31,0,2.33,.62,1.99,ah),s(0,.78,0,2.29,.4,1.95,0xb09a99);for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)e<1&&t<1||s(e*.405,.979,t*.35,.395,.018,.342,(e+t)%2==0?0xd8c1ac:0xcebaa4);c(-.31,-.25,12,[[.99,.875],[1.1,.798,ah],[1.15,.705,ih]]),a(`courtyard`,.26);function l(e,t,n){let r=(t,n,r,i,a,o,c)=>s(t*eh(e)+r*$m(e),n,r*eh(e)-t*$m(e),i,a,o,c,e);r(0,.49,t,n,.98,.33,nh),r(0,.14,t,n,.28,.44,ah),r(0,.31,t,n,.085,.4,ih),r(0,.93,t,n,.12,.38,rh),r(0,1.025,t,n,.11,.44,ih);for(let e=-2;e<=2;e++)r(e*.377,1.165,t,.235,.185,.31,nh),r(e*.377,1.258,t,.25,.055,.33,ih);for(let e=0;e<4;e++)r([-.48,.19,.54,-.35][e],.415+e*.124,t+.167,.2,.09,.02,0xe8d1b2)}l(0,1,2.38),a(`wall`,.11),l(Math.PI/2,1.17,2),a(`wall`,.2),l(Math.PI,1,2.38),a(`wall`,.36),l(-Math.PI/2,1.17,2),a(`wall`,.27);function u(t,n,r,a,o,s){c(t,n,12,[[a-.065,r*.76],[a-.05,r,sh],[a+.04,r,2048665],[a+.06,r*.99,4300265],[a+.271*o,r*.713,2383575],[a+.33*o,r*.638,2181816],[a+.33*o,r*.692,sh],[a+.36*o,r*.69,4562925],[a+.565*o,r*.438,2981366],[a+.61*o,r*.39,2184381],[a+.61*o,r*.435,1392812],[a+.64*o,r*.426,5487354],[a+.95*o,r*.093,2785535],[a+.94*o,r*.13,ch],[a+o,r*.1,lh],[a+o+.045,0,ch]]);let l=a+o;if(s){let r=l+.66;c(t,n,7,[[l-.03,.032],[r,.028,ch],[r+.03,.07,ch],[r+.122,0,lh]]),i=uh(e,t,r-.224,n,.97,.2)}else c(t,n,6,[[l-.01,.035],[l+.045,.063,ch],[l+.155,0,lh]])}function d(e,t,r,i,l,d,f=!1){let p=i;c(e,t,12,[[0,r*1.2],[.18,r*1.19,ah],[.28,r*1.04,rh],[.31,r*1.04,ih],[.33,r,nh],[p-.38,r,nh],[p-.345,r*1.08,rh],[p-.3,r*1.09,ih],[p-.26,r*1.16,nh],[p-.14,r*1.16,ih],[p-.095,r*1.16,ch],[p-.05,r*1.15,sh]]);for(let a=0;a<=3;a++){let c=a*Math.PI/3-Math.PI/6,l=(n,a,o=0)=>[e+$m(c)*(r*.969+o)+eh(c)*n,i-.51+a,t+eh(c)*(r*.969+o)-$m(c)*n],u=f?.109:.072,d=f?.42:.235;o([l(-u,-d),l(u,-d),l(u,-.013),l(0,.07),l(-u,-.013)],2634595),n.face([l(-u*.61,-d*.93,.008),l(u*.61,-d*.93,.008),l(u*.61,-.05,.008),l(0,.013,.008),l(-u*.61,-.05,.008)],0xffbd46),s(...l(0,-d-.012),u*2.55,.045,.07,ih,c)}a(`tower`,d),u(e,t,r*(f?1.31:1.43),i,l,f),a(f?`keep`:`roof`,d+.035)}d(-.31,-.25,.68,2.3,1.41,.37,!0),d(-1.17,1,.386,1.6,.81,.21),d(1.17,-1,.386,1.74,.91,.32),d(1.17,1,.377,1.43,.66,.13),s(0,.717,1.09,1.31,1.434,.52,nh),s(0,1.366,1.09,1.4,.1,.61,rh),s(0,1.448,1.09,1.45,.105,.64,ih);for(let e=-1;e<=1;e++)s(e*.536,1.602,1.09,.3,.215,.51,nh);let f=(e,t,n)=>[e*eh(t),.57+e*$m(t),n],p=[[-.474,0,1.36],[.474,0,1.36]];for(let e=0;e<=10;e++)p.push(f(.474,e*Math.PI/10,1.36));o(p,3155269);for(let e=0;e<9;e++){let n=e*Math.PI/9+.012,r=(e+1)*Math.PI/9-.012,i=e===4?.684:.614,a=e=>[f(.475,n,e),f(i,n,e),f(i,r,e),f(.475,r,e)];t.slab(a(1.461),a(1.345),e===4?ch:ih,rh)}for(let e of[-1,1]){for(let t=0;t<3;t++)s(e*.547,.096+t*.195,1.4,.15,.18,.13,ih);s(e*.541,.571,1.41,.21,.087,.16,ch),s(e*.26,.575,1.385,.05,.52,.042,6309210)}s(0,.579,1.386,.93,.07,.055,9067351),a(`gate`,.04);let m=(e,t,n,r,i)=>o([[e,n,t],[e,n-r*.76,t],[e,n-r,0],[e,n-r*.76,-t],[e,n,-t]],i);m(1.412,.285,1.12,.965,ch),m(1.419,.245,1.12,.89,oh),m(1.425,.118,.899,.39,lh),s(1.433,1.119,0,.066,.061,.72,ch),a(`banner`,.18);let h=t.finish(e),g=n.finish(e,!0);return e.userData.shatter=()=>(g.visible=!1,hf(e,h,r,i)),e.userData.tick=i.userData.tick,e.userData.tick(0),e}function fh(e){let t=new $i({uniforms:{time:{value:0},tint:{value:new U(e?.color??0)}},vertexShader:`
      varying vec2 p;
      void main() {
        p = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,fragmentShader:`
      uniform float time;
      uniform vec3 tint;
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
        if (length(tint) > 0.) color = tint * (color.b * .9 + color.r * .4) + vec3(color.g);
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }`});return new fi(new Li(.987,48),t)}function ph(e){let t=new Bn;t.rotation.y=.845;let n=th(),r=th(),i=3483463,a=2498104,o=new Bn;o.position.y=.789,o.rotation.x=-.46,t.add(o);let s=fh(e);s.position.z=.181,o.add(s);let c=o.position,l=o.rotation.x,u=(e,t,n)=>[e*eh(t),c.y+e*$m(t)*eh(l)-n*$m(l),e*$m(t)*$m(l)+n*eh(l)];function d(e,t,n,r,i,a,o,s,c=s){let l=e=>[u(t,r,e),u(n,r,e),u(n,i,e),u(t,i,e)];e.slab(l(o),l(a),s,c)}for(let t=-2;t<=14;t++){let o=Math.PI/12*t,s=o-Math.PI/24,c=o+Math.PI/24,l=(t===6?1.484:t%3==0?1.381:1.3)+.025*$m(t*13),f=t%3==0?.351:.291;d(n,.981,1.208,s,c,-.247,.17,a),d(r,.968,1.24,s,c,.173,.19,e?.color??0xcf40ff),d(n,.981,l,s+.014,c-.014,-.24,f,[4798561,5915502,4273235][(t+3)%3],i),d(n,1.166,l-.025,s+.041,c-.041,f-.011,f+.031,7297414),d(r,.96,1.005,s+.014,c-.014,.19,f+.006,e?.color??0xae42ff,e?.metal??0xb036f6),t%3==0&&r.face([u(1.033,o,f+.037),u(1.174,o-.068,f+.037),u(l-.062,o,f+.037),u(1.174,o+.068,f+.037)],e?.color??0xff76ff)}function f(e,t,n,r,i,a,o,s){let c=(e,s,c)=>[t+o*s+$m(e*Qm/5)*c*i,n+a*s,r+eh(e*Qm/5)*c*i];for(let t=0;t<5;t++){let n=(t+1)%5;e.face([c(t,0,.72),c(n,0,.72),c(n,.67,1),c(t,.67,1)],s[t%s.length]),e.face([c(t,.67,1),c(n,.67,1),c(0,1,0)],s[(t+1)%s.length])}}let p=e?[e.color,e.metal,e.color,0xfffcee]:[0xa62cff,7676868,9188092,0xd145ff,0xff91ff];for(let e of[-1,1])n.turn(e*1.115,.297,6,[[0,.51],[.28,.456,i],[.39,.381,6573170]]),f(n,e*1.064,.022,.083,.244,1.31,.451*e,[a,i,5061477]),f(n,e*1.36,0,.04,.22,.82,.31*e,[i,5126501,6967424]),f(r,e*1.1,.304,.535,.168,.881,.173*e,p),f(r,e*1.26,.214,.521,.126,.588,.288*e,p),f(r,e*.955,.167,.625,.118,.503,-.067*e,p);f(r,0,1.977,-.183,.204,.752,0,e?p:[0xa226fb,8850930,0x9b46ff,0xd124ff,0xff86ff]),n.finish(t),r.finish(t,!0);let m=new fi(new Hi(3.52,3.52),new $i({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,uniforms:{glowColor:{value:e?new U(e.color):new U(.73,.08,.96)}},fragmentShader:`varying vec2 p;
      uniform vec3 glowColor;
      void main(){
        float d=length(p);
        float glow=exp(-24.*(d-.56)*(d-.56))*.45 + exp(-7.*d*d)*.16;
        gl_FragColor=vec4(glowColor,glow * smoothstep(-.55,-.29,p.y));
      }`}));m.position.z=.424,o.add(m);let h=th();for(let e=0;e<26;e++){let t=.012+.022*(.5+.5*$m(e*17));h.face([[-t,0,0],[0,-t*1.42,0],[t,0,0],[0,t*1.42,0]],e%3==0?0xff74ff:0xffd1ff)}let g=h.finish(o,!0);g.frustumCulled=!1;let _=g.geometry.attributes.position,v=_.array.slice();return t.userData.tick=e=>{s.material.uniforms.time.value=e,m.scale.setScalar(1+.044*$m(2.6*e));for(let t=0;t<26;t++){let n=(t*.717+e*(.2+t%6*.022))%1,r=t*2.4+e*.62,i=Math.sin(Math.PI*n),a=(.56+.92*n)*eh(r),o=(.56+.92*n)*$m(r)+n*.451,s=.36+.28*n;for(let e=6*t;e<6*t+6;e++)_.setXYZ(e,a+v[3*e]*i,o+v[3*e+1]*i,s)}_.needsUpdate=!0},t.userData.tick(0),t}var mh=V,hh=Math.PI*2,gh=1.5;function _h(e,t){let n=new Va(0xffedc9,2.16);n.position.set(-8,14,-5),t&&(n.castShadow=!0,Object.assign(n.shadow.camera,{left:-21,right:21,top:20,bottom:-20,near:.1,far:54}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.035,n.shadow.bias=-19e-5,n.shadow.radius=2.45),e.add(n,new Ea(0xfff9ff,0xc6c2fb,1.78));let r=new Va(0xd9ebff,.43);r.position.set(3,4,6),e.add(r)}function vh(e){e.removeFromParent(),e.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose(),e.isInstancedMesh&&e.dispose())})}function yh(){let e=new Xm;e.tube(0,0,0,.925,.93,.103,12,6313297),e.tube(0,.1,0,.913,.88,.11,12,9865347),e.tube(0,.21,0,.86,.82,.05,12,0xe8d6ab),e.tube(0,.26,0,.71,.696,.013,12,0x9e8c79),e.tube(0,.273,0,.672,.664,.012,12,0xb9a78d);for(let t=0;t<12;t++){let n=t*hh/12;e.box(.78*Math.cos(n),.254,.78*Math.sin(n),.145,.008,.026,9140583,n)}let t=new Bn,n=e.mesh();t.add(n);let r=new Xm;for(let[e,t,n,i]of[[.84,0,.055,7296057],[.735,.055,.068,0xfffcdf]])r.box(0,t,0,e,n,e*.32,i),r.box(0,t,0,e*.32,n+.001,e,i);let i=r.mesh({emissive:3155472});return i.castShadow=!1,i.receiveShadow=!1,i.position.y=.304,t.add(i),t}var bh=class{constructor(e){this.canvas=e;let t=this.renderer=new xl({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,this.scene=new Jn,_h(this.scene,!0),this.camera=new za(-12,12,7,-7,.1,100),this.towerObjs=new Map,this.mobs=new Map,this.falls=new Set,this.icons={},this.cache=document.createElement(`canvas`),this.cache.style.cssText=`position:fixed;inset:0;width:100%;height:100%;z-index:-1`,e.before(this.cache),this.fx=new em(this),this.shadowGeo=new Li(.46,14),this.shadowMat=new ei({color:2036525,transparent:!0,opacity:.33,depthWrite:!1}),this.range=new fi(new Li(1,96),new ei({color:3595239,transparent:!0,opacity:.21,depthWrite:!1})),this.range.rotation.x=-Math.PI/2;let n=new fi(new Ui(.989,1,96),new ei({color:0xd2ffff,transparent:!0,opacity:.94,depthWrite:!1}));this.range.add(n),this.scene.add(this.range),this.outline=new fi(new Ui(.964,1.02,48),new ei({color:0xfffbac,transparent:!0,opacity:.96,depthWrite:!1})),this.outline.rotation.x=-Math.PI/2,this.scene.add(this.outline),this.resize(),this.time=0}towerIcon(e){if(this.icons[e])return this.icons[e];let t=new Jn,n=new za(-1.49,1.49,1.49,-1.49,.1,50);n.position.set(0,5.6,10),n.lookAt(0,1.15,0);let r=new Va(0xfff3df,2.45);r.position.set(-6,10,5),t.add(r,new Ea(0xffffff,0xfcd9ff,2.14));let i=vd(e);return t.add(i),this.icons[e]=this.thumbnail(t,n,240),vh(i),this.icons[e]}portraitOf(e,t){let n=t?`boss-`+t.id:e;if(this.icons[n])return this.icons[n];let r=Vd(e,t),i=new Jn,a=r.userData.height,o=a*(t?.57:.69);r.rotation.y=-.39,i.add(r),_h(i,!1);let s=new za(-o,o,o,-o,.1,50);return s.position.set(0,4,9),s.lookAt(0,a*.52,0),this.icons[n]=this.thumbnail(i,s,152),r.userData.material.dispose(),this.icons[n]}thumbnail(e,t,n){let r=this.renderer,i=new ln(n,n,{samples:4,colorSpace:Ye}),a=r.getRenderTarget(),o=new Uint8Array(n*n*4);try{r.setRenderTarget(i),r.render(e,t),r.readRenderTargetPixels(i,0,0,n,n,o)}finally{r.setRenderTarget(a),i.dispose()}let s=document.createElement(`canvas`);s.width=s.height=n;let c=s.getContext(`2d`),l=c.createImageData(n,n),u=n*4;for(let e=0;e<n;e++)l.data.set(o.subarray(e*u,(e+1)*u),(n-e-1)*u);return c.putImageData(l,0,0),s.toDataURL()}resize(){let e=innerWidth,t=innerHeight,n=e/t,r=parseFloat(getComputedStyle(document.documentElement).fontSize),i=Math.min(devicePixelRatio,2,2200/Math.max(e,t)),a=this.game?.level.scale||1,o=this.viewport;if(!o||o.w!==e||o.h!==t||o.dpr!==devicePixelRatio)this.fx.resize(),o?.pixels!==i&&this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1);else if(o.rem===r&&o.scale===a)return;this.viewport={w:e,h:t,dpr:devicePixelRatio,pixels:i,scale:a,rem:r};let s=this.portrait=n<=10/11,c=this.camera,l=a*(s?Math.max(21.9/(1-24.7*r/t),13.6/n):Math.max(14.25,25.2/n)),u=l*n;this.px=e/u,Object.assign(c,{left:-u/2,right:u/2,top:l/2,bottom:-l/2});let d=new mh(s?2.74*r/this.px:0,0,.02);c.position.copy(s?new mh(14,24,0):new mh(0,18,15)).add(d),c.lookAt(d),c.updateProjectionMatrix(),c.updateMatrixWorld(),this.castle&&this.orient(),this.dirty=!0}screen(e,t,n=0){let r=(this.projection??=new mh).set(e,n,t).project(this.camera);return[(r.x+1)*innerWidth/2,(1-r.y)*innerHeight/2]}ground(e,t){let n=new ao;return n.setFromCamera(new B(2*e/innerWidth-1,1-2*t/innerHeight),this.camera),n.ray.intersectPlane(new Kr(new mh(0,1,0),0),new mh)}resetCamera(){if(this.intro?.boss){this.intro.fade(0);let{boss:e,fall:t,scale:n}=this.intro;if(t)t.dispose(),this.falls.delete(t);else{let t=this.mobs.get(e),{shadow:r}=t.userData;r.visible=t.visible=!0,t.scale.setScalar(n),t.rotation.x=0,r.scale.setScalar(1.9)}}this.intro=this.ending=null,this.cache.style.transform=``,this.camera.zoom=1,this.camera.clearViewOffset(),this.px=this.viewport.w/(this.camera.right-this.camera.left),this.dirty=!0}load(e){(this.ending||this.intro)&&this.resetCamera(),this.root&&(this.clearMobs(),vh(this.root),this.fx.list=[],this.ghost=null,this.towerObjs.clear()),this.game=e,this.resize(),this.root=new Bn,this.scene.add(this.root),this.world=Zm(e),this.root.add(this.world),this.flow=this.world.children[0],this.root.add(this.flow);let{path:t,pads:n}=e.level,[r,i]=t[0],[a,o]=t.at(-1);this.castle=dh(),this.gate=ph(e.rival),this.castle.position.set(a,0,o-.69),this.gate.position.set(r,0,i-.35),this.orient(),this.root.add(this.castle,this.gate),this.pads=n.map(([e,t])=>{let n=yh();return n.position.set(e,0,t),this.root.add(n),n}),e.towers.forEach(e=>this.place(e)),this.dirty=!0}orient(){this.castle.rotation.y=this.portrait?.82:-.885,this.gate.rotation.y=this.portrait?1.13:.845}startIntro(e,t){if(e){let n=t?.origin??this.gate.position,r=[];for(let[t,n]of this.mobs)t!==e&&r.push(n);for(let e of this.towerObjs.values())e.position.distanceTo(n)<4.5&&r.push(e);this.intro=tp(e,this.mobs.get(e)?.scale.x,r,t)}else this.intro=zf(this.game.road,this.game.level.scale);this.dirty=!0}prepareCamera(e){let{camera:t}=this;t.zoom=1,t.clearViewOffset(),this.anchor=this.fx.point(this.castle.position,+!!e),t.zoom=1/gh,t.updateProjectionMatrix(),e?.(ff);let{w:n,h:r,pixels:i}=this.viewport,a=this.intro?Math.min(2,2200/Math.max(n,r)):i;a>i&&this.renderer.setPixelRatio(a);try{this.bake()}finally{a>i&&this.renderer.setPixelRatio(i)}}moveCamera(e,t,n){let{camera:r,viewport:{w:i,h:a}}=this;this.px=i*e/(r.right-r.left),r.zoom=e,r.setViewOffset(i,a,t,n,i,a),this.cache.style.transform=`translate(${-t}px,${-n}px) scale(${e*gh})`}followRoad(e){this.dirty&&this.prepareCamera();let{camera:t,viewport:{w:n,h:r}}=this,{x:i,z:a,portal:o,castle:s,retreat:c}=e;t.zoom=1,t.clearViewOffset();let[l,u]=this.screen(i,a),d=1+(.47+(Math.min(3.55,Math.min(.145*r,.17*n)*(t.right-t.left)/n)-1.47)*(o+.83*s))*(1-c),f=(l-n/2)*d,p=(u-r/2)*d-r*(.045+.075*(o+s));this.moveCamera(d,f*(1-c),p*(1-c))}focusBoss({focus:e,advance:t,thud:n,topple:r,shake:i}){this.dirty&&this.prepareCamera();let{camera:a,viewport:{w:o,h:s}}=this,{fall:c}=this.intro;a.zoom=1,a.clearViewOffset();let[l,u]=this.fx.point(c?.origin??this.gate.position,.8),d=o/(a.right-a.left),f=Math.min(5.8,Math.min(.222*s,(c?.192:.216)*o)/d),p=1+(f-1)*e,m=c?-.61*r*e:t,h=c?(.22*r+.14*i)*e:.46*t+.1*n*e,g=(l-o/2)*f*e+d*p*m,_=((u-s/2)*f-.047*s)*e+d*p*h;this.moveCamera(p,g,_)}startEnding(e){this.ending={age:0,collapse:e?this.castle.userData.shatter():null},this.dirty=!0}focusCastle(e){let{camera:t,viewport:{w:n,h:r,scale:i}}=this,{collapse:a}=this.ending;this.dirty&&this.prepareCamera(a),a?.(e);let o=a?Vt.smoothstep(e,0,1.14):Vt.smoothstep(e,.2,1.1),s=1+((a?Math.min(2.35,1.86*i):Math.min(2.8,Math.min(.116*r,.145*n)*(t.right-t.left)/n))-1)*o,c=s-1+(a?.84:1)*o,l=(this.anchor[0]-n/2)*c,u=(this.anchor[1]-r/2)*c-(a?0:.18*r*o);this.moveCamera(s,l,u)}place(e,t=!1){if(this.towerObjs.has(e)&&vh(this.towerObjs.get(e)),this.towerObjs.delete(e),this.pads[e.id].visible=t,!t){let t=vd(e.type,e.lvl,e.mod);t.position.set(e.x,0,e.z),t.userData.angle=e.type===`cannon`?-.75:.7,this.root.add(t),this.towerObjs.set(e,t)}this.dirty=!0}clearMobs(){for(let e of this.falls)e.dispose();this.falls.clear();for(let e of this.mobs.values())e.userData.shadow.removeFromParent(),e.removeFromParent(),e.userData.material.dispose();this.mobs.clear()}bake(){let{renderer:e,cache:t,scene:n,world:r}=this;this.dirty=!1;let i=e.getDrawingBufferSize(new B);t.width!==i.x&&(t.width=i.x),t.height!==i.y&&(t.height=i.y),this.range.visible=!1,this.outline.visible=!1,r.visible=!0,this.flow.visible=!1,n.background=null;let a=[];for(let e of this.root.children)e!==r&&e.traverse(e=>{e.isMesh&&e.material.colorWrite&&(a.push([e.material,e.material.depthWrite]),e.material.colorWrite=!1,e.material.depthWrite=!1)});e.shadowMap.needsUpdate=!0,e.render(n,this.camera);let o=t.getContext(`2d`);o.clearRect(0,0,t.width,t.height),o.drawImage(this.canvas,0,0);for(let[e,t]of a)e.colorWrite=!0,e.depthWrite=t;r.visible=!1,this.flow.visible=!0}event(e,t,n=!0){let r=this.fx;if(e===`spawn`){let e=Vd(t.type,t.rival);e.traverse(e=>{e.castShadow=!1}),e.userData.seed=this.time*2.7,e.userData.trailHP=t.hp/t.max,e.position.set(t.x,0,t.z),this.mobs.set(t,e),this.root.add(e);let n=e.userData.shadow=new fi(this.shadowGeo,this.shadowMat);n.rotation.x=-Math.PI/2,n.scale.setScalar(t.type===`boss`?1.9:1.15),this.root.add(n)}if(e===`kill`||e===`leak`){let i=this.mobs.get(t);if(!i)return;let{x:a,y:o,z:s}=i.position;if(r.departed.set(t,{x:a,y:o,z:s,height:i.userData.height}),this.mobs.delete(t),n&&e===`kill`&&t.type===`boss`){let e=hp(t,i);return this.falls.add(e),e}i.userData.shadow.removeFromParent(),i.removeFromParent(),i.userData.material.dispose(),e===`kill`?(r.pop(t,`+`+t.gold,`#ffdf63`),r.burst(t,`#fff1a6`,.69)):(r.pop(t,`−`+t.damage,`#ff614e`),r.burst(t,`#ff4d3c`,1.15))}if(e===`fire`){let e=this.towerObjs.get(t.tower).userData,n=r.anchor(t.target);e.angle=Math.atan2(n.x-t.tower.x,n.z-t.tower.z),e.fire=1,e.target=t.target,r.fire(t)}e===`impact`&&r.impact(t),(e===`build`||e===`upgrade`)&&(this.towerObjs.get(t).userData.pop=.32,r.burst(t,`#fff19a`,1.39)),e===`sell`&&r.burst(t,`#ffdf88`,1)}selection(){let{chosen:e,pad:t=-1,hover:n=-1,focus:r}=this.intro?{}:this.input,i=r?r.id:t>=0?t:n;this.outline.visible=i>=0&&e!==`meteor`,this.outline.visible&&this.outline.position.copy(this.pads[i].position).setY(.04);let a=e&&e!==`meteor`&&n>=0&&this.pads[n].visible;a&&this.ghost?.name!==e&&(this.ghost&&vh(this.ghost),this.ghost=vd(e),this.ghost.traverse(e=>{e.material&&(e.material.transparent=!0,e.material.opacity=.73,e.castShadow=!1)}),this.root.add(this.ghost)),this.ghost&&(this.ghost.visible=!!a,a&&this.ghost.position.copy(this.pads[n].position).setY(.25));let o=this.game.towers.find(e=>e.id===i),s=a?wu[e].range:o&&o.range*Jl(this.game,o);if(this.range.visible=!!s&&e!==`meteor`,this.range.visible){let[e,t]=this.game.level.pads[i];this.range.position.set(e,.055,t),this.range.scale.set(s,s,1)}this.pads.forEach((t,r)=>{if(!t.visible)return;let o=r===i&&e!==`meteor`,s=t.children[1];s.material.emissive.setHex(o?0xffae27:e&&e!==`meteor`?7828537:3155472),s.scale.setScalar(o?1.22:1),s.visible=!this.intro&&!(r===n&&a),s.position.y=.35+.041*Math.sin(2.6*this.time+r)})}draw(e){let t=e,n=this.intro?.fall;this.intro?(this.intro.age+=e,this.intro.pose=this.intro.frame(this.intro.age),this.intro.boss?(this.intro.fade(this.intro.pose.focus),this.focusBoss(this.intro.pose),n&&(e*=.14+.56*(1-this.intro.pose.focus))):this.followRoad(this.intro.pose)):this.ending&&(this.ending.age+=e,this.focusCastle(this.ending.age)),this.time+=e;let r=this.time;this.intro?.boss&&!n&&(e=0),this.dirty&&this.bake();for(let e of[this.world,this.gate,this.castle])e.userData.tick(r);this.selection();for(let[t,n]of this.towerObjs){let i=n.userData;if(i.target&&i.target.hp>0&&Math.hypot(i.target.x-t.x,i.target.z-t.z)<t.range+.4){let e=this.mobs.get(i.target)?.position||i.target;i.angle=Math.atan2(e.x-t.x,e.z-t.z)}let a=ql(this.game,t);if(a&&i.tick(r,i.angle,i.fire||0),!a&&this.game.rival.id===`ruin`){let e=this.game.duel.active;n.scale.y=Math.max(.13,1-Math.min(this.game.rival.duration-e,e)/22),i.broken=!0}else if(i.broken&&=(n.scale.setScalar(1),!1),i.fire&&=Math.max(0,i.fire-e/i.recovery),i.pop){i.pop=Math.max(0,i.pop-e);let t=1-i.pop/.32;n.scale.setScalar(1-.75*(1-t)**3+.145*Math.sin(t*Math.PI))}}for(let[t,n]of this.mobs){let i=n.userData,[a,o]=this.game.road.at(t.d+.08);n.rotation.y=Math.atan2(a-t.x,o-t.z);let s=Math.abs(t.x-this.world.userData.bx)<1.35&&Math.abs(t.z-this.world.userData.bz)<1?.28:0,c=0;for(let e of this.mobs.keys()){let n=Math.abs(e.d-t.d);if(e===t||n>=1.22)continue;let r=e.speed>t.speed||e.speed===t.speed&&e.d>t.d?1:-1;c+=r*Math.min(.36,(1.22-n)*.72)}i.lane=(i.lane||0)+(Vt.clamp(c,-.38,.38)-(i.lane||0))*Math.min(1,e*11),n.position.set(t.x+Math.cos(n.rotation.y)*i.lane,s,t.z-Math.sin(n.rotation.y)*i.lane),this.intro?.boss===t?np(this,n):(i.shadow.position.copy(n.position),i.shadow.position.y+=.03,i.tick(r,t.d),Yd(n,t,e))}for(let t of this.falls)t===n?t.draw(this.intro.age,this.portrait):(t.age+=e*3,t.age<t.duration?t.draw(t.age,this.portrait):(t.dispose(),this.falls.delete(t)));this.renderer.render(this.scene,this.camera),this.fx.draw(t)}},xh=[[e(`Знамёна|За стеной|Пир у реки|Королевский дозор|Искорки`,`Banners|Beyond the Wall|Riverside Feast|Royal Watch|Sparks`),`1030506032053100 5013500065432030 3350650302123000 1050102087053000 8056305032012050`],[e(`Мираж|Соль и шёлк|Белые дюны|Караван|Песочные часы`,`Mirage|Salt and Silk|White Dunes|Caravan|Hourglass`),`1203502100653200 5067053052032100 3020123056076500 1050565302012300 8076502030212000`],[e(`Подо льдом|Сияние|Северный луч|След кита|Хрусталь`,`Under the Ice|Aurora|Northern Ray|Whale Trail|Crystal`),`8000500090785000 1030050090806000 6070805000301000 5000300020035000 3080070060502030`],[e(`Цвет папоротника|Танец светляков|Первые капли|Старый мост|Дикий мёд`,`Fern Flower|Firefly Dance|First Drops|Old Bridge|Wild Honey`),`1034506050432030 3050865070534030 2031205043201060 5064032013506050 6035089054305010`],[e(`В глубине|Рудная жила|Каменный свод|Шаг титана|Горная тропа`,`In the Depths|Ore Vein|Stone Vault|Titan’s Step|Mountain Path`),`1010501040302010 4030103050301030 5050203040012010 3001050030201050 1051041030502100`],[e(`Гром над рифом|Паруса|Прилив|Синий шквал|Девятый вал`,`Thunder over the Reef|Sails|Rising Tide|Blue Squall|Ninth Wave`),`1503507058087050 6305031020536030 5078705053021050 3705304056078030 1050809350756010`],[e(`Красный пепел|Феникс|Искры горнила|По углям|Пламенный круг`,`Red Ash|Phoenix|Forge Sparks|Across the Coals|Ring of Fire`),`1230152054321000 5087076052301050 3012305056232010 1120350204350210 8050654303201050`],[e(`Созвездия|Призрачный брод|Безмолвие|Сны башен|Лунный сад`,`Constellations|Ghost Ford|Silence|Tower Dreams|Moon Garden`),`5008030060052000 9030800070500300 1050030070021000 7008500030502000 6300805000302000`],[e(`Раскол|Невесомость|Грань кристалла|Падающая звезда|Между мирами`,`The Rift|Weightless|Crystal Edge|Falling Star|Between Worlds`),`1070308052098050 5080309060780300 3038075201065030 9870503070503010 6059018037052010`],[e(`Зов королей|Перед бурей|Решающий час|Клятва|До рассвета`,`Call of Kings|Before the Storm|Decisive Hour|The Oath|Until Dawn`),`1150103050753010 5053053100712010 1305307089053010 8010706050532150 5030807576302010`]],Sh=[[0,2,4,5,7,9,11],[0,1,4,5,7,8,10],[0,2,3,5,7,9,10],[0,2,4,6,7,9,11],[0,2,3,5,7,8,10]],Ch=[0,1,2,3,4,2,1,4,3,4],wh=[62,57,64,60,55,62,57,59,61,62],Th=[91,98,76,105,90,114,111,80,100,118],Eh=[`1645145114634251`,`1564356116534251`,`1341564513672451`,`1465174514536251`,`1637415114364751`],Dh=[`02123212`,`03021021`,`01232321`,`20210312`,`01023203`],Oh=xh.map(([e,t],n)=>e.split(`|`).map((e,r)=>{let i=[...t.split(` `)[r]].map(Number),a=e=>wh[n]+Sh[Ch[n]][(e+70)%7]+12*Math.floor(e/7);return{name:e,notesByBar:Array.from({length:16},(e,t)=>{let n=Number(Eh[r][t])-1,o=n>4?n-7:n;return{chord:[0,2,4,7].map(e=>a(o+e)-12),melody:Array.from({length:8},(e,n)=>{if(t===15)return n===0?a(7):0;let r=t%2*8+n,s=i[t>=8&&t<12?15-r:r];return s?t%4==3&&n>4?n===6?a(o+4):0:a(s-1+(t%4>=2?o:0)+(t>=4&&t<8?2:0)):0})}}),bpm:Th[n]+(r-2)*5,arpeggio:Dh[r],voice:(r+n)%4,accent:[4,3,5,4,3][r]}}));function kh(e=Math.random){let t,n,r=[];return(i,a=!1)=>{if(i!==t)t=i,r=[],n=null;else if(!a&&n)return n;if(!r.length){r=[...Oh[i]];for(let t=r.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[r[t],r[n]]=[r[n],r[t]]}r.at(-1)===n&&r.unshift(r.pop())}return n=r.pop()}}var Ah=[[e(`Звон инея`,`Frost chimes`),64,3,84,1,`8050903506070300`,`1625`,`03213012`],[e(`Молот в ущелье`,`Ravine hammer`),55,1,108,2,`1104102011506100`,`1265`,`00210231`],[e(`Обратный ход`,`Turning back`),59,4,94,1,`3021503140326042`,`1534`,`02130213`],[e(`Чёрный плющ`,`Black ivy`),57,1,80,3,`0203506050210200`,`1321`,`02013012`],[e(`Купол света`,`Canopy of light`),62,0,98,0,`1050650380908500`,`1465`,`01203213`],[e(`Искры в седле`,`Sparks in flight`),60,2,126,2,`1501354103516530`,`1745`,`01020132`],[e(`Перекаты грома`,`Thunder rolls`),58,4,113,2,`1010702150058705`,`1673`,`03120321`],[e(`Ложный берег`,`Phantom shore`),61,3,76,0,`5080070930050420`,`1524`,`02320121`],[e(`Дикий сад`,`Wild garden`),65,2,96,1,`6035604085032030`,`4175`,`12321021`],[e(`На краю ночи`,`Night’s edge`),55,4,72,3,`3002010050760302`,`1654`,`03020120`],[e(`Литой гранит`,`Cast granite`),56,1,104,2,`1001501250302001`,`1215`,`00230021`],[e(`Без эха`,`Echoless`),63,4,83,0,`0700030580020100`,`3145`,`30120123`],[e(`Северный поток`,`North current`),64,0,116,1,`1053687050765302`,`1356`,`12320321`],[e(`Между мирами`,`Between worlds`),59,3,109,0,`4018026060130805`,`2415`,`01230132`],[e(`Зов караула`,`Guard call`),57,2,122,3,`5058013058503065`,`1471`,`02021023`],[e(`Багряный двор`,`Scarlet court`),60,1,90,3,`5020760530201200`,`5261`,`02102310`],[e(`Тень спутника`,`Moon shadow`),61,4,87,0,`9030807050306540`,`6315`,`02310213`],[e(`Счёт монет`,`Counting coins`),62,1,119,1,`3023010256053201`,`1512`,`13020321`],[e(`Под корнями`,`Below the roots`),55,2,93,3,`1003040106705034`,`4716`,`01032012`],[e(`Последнее светило`,`The last star`),58,1,104,3,`8015070125032010`,`1621`,`03012031`]].map(([e,t,n,r,i,a,o,s])=>[0,1].map(c=>{let l=e=>t+Sh[n][(e+70)%7]+12*Math.floor(e/7),u=Array.from({length:16},(e,t)=>{let n=Math.floor(t/4),r=Number(o[(t+(n===2?2:0))%4])-1;return r>3&&(r-=7),t===14&&(r=-3),t===15&&(r=0),{chord:[0,2,4,7].map(e=>l(r+e)-12),melody:Array.from({length:8},(e,i)=>{if(t===15)return i===0?l(7):0;let o=Number(a[t%2*8+(n===2?7-i:i)]);if(!o)return 0;let s=c?9-o:o-1;return l(s+(t%4>=2?r:0)+[0,2,-2,0][n])})}});return{name:e+(c?` · II`:` · I`),notesByBar:u,bpm:r+c*8,voice:(i+c)%4,accent:3+r%3,arpeggio:c?[...s].reverse().join(``):s}})),jh=!0,Mh,Nh,Ph,Fh,Ih,Lh,Rh=new Map,zh=new Set,Bh={click:.04,boss:3,firework:.15,saluteImpact:.19,archerImpact:.11,frostImpact:.17,cannonImpact:.18,prism:.21,moon:.21,chrono:.28,venom:.24,quake:.26,rune:.25,solar:.21,archer:.1,cannon:.24,frost:.18,storm:.2,kill:.1,leak:.24,build:.1,upgrade:.1,sell:.1},Vh=(e,t)=>e+Math.random()*(t-e),Hh=e=>e[Math.floor(Math.random()*e.length)];function Uh(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;Mh=new e,Nh=Mh.createGain(),Nh.gain.value=.74,rg=Mh.createGain(),ng=Mh.createGain(),rg.gain.value=Xh.effects/100,ng.gain.value=Xh.music/100,rg.connect(Nh),ng.connect(Nh);let t=Mh.createDynamicsCompressor();t.threshold.value=-17,t.knee.value=8,t.ratio.value=4,t.attack.value=.003,t.release.value=.14,Ph=Mh.createGain(),Nh.connect(t).connect(Ph).connect(Mh.destination),Ih=Mh.createBuffer(1,Mh.sampleRate,Mh.sampleRate);let n=Ih.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Vh(-1,1);let r=Mh.createBuffer(2,Math.floor(Mh.sampleRate*.58),Mh.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=Math.floor(Mh.sampleRate*.018);e<t.length;e++)t[e]=Vh(-1,1)*(1-e/t.length)**3}Fh=Mh.createConvolver(),Fh.buffer=r;let i=Mh.createGain();i.gain.value=.22,Fh.connect(i).connect(rg),qh()}function Wh(e,t,n,r,i,a){let o=Mh.createGain();o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+a),o.gain.exponentialRampToValueAtTime(1e-5,n+r),t.connect(o),o.connect(ig?ng:rg),ig||o.connect(Fh),zh.add(e),e.onended=()=>zh.delete(e),e.buffer?e.start(n,Vh(0,.2)):e.start(n),e.stop(n+r+.01)}function K(e,t,n,r,i=t,a=`sine`,o=.004){let s=Mh.createOscillator();s.type=a,s.frequency.setValueAtTime(t,e),s.frequency.exponentialRampToValueAtTime(i,e+n*.64),Wh(s,s,e,n,r,o)}function q(e,t,n,r,i,a=.003){let o=Mh.createBufferSource();o.buffer=Ih;let s=Mh.createBiquadFilter();s.type=`bandpass`,s.Q.value=.85,s.frequency.setValueAtTime(t,e),s.frequency.exponentialRampToValueAtTime(n,e+r*.6),o.connect(s),Wh(o,s,e,r,i,a)}function Gh(e,t,n,r=.8){K(e,t,r,n),K(e,t*2.006,r*.54,n*.32),K(e,t*3.86,r*.27,n*.15)}function Kh(e,t,n,r){t.forEach((i,a)=>{let o=e+n*a;Gh(o,i,r,a===t.length-1?1.6:.9),K(o,i/2,.72,r*.82,i/2,`triangle`,.035)})}function qh(){clearTimeout(Lh),Lh=setTimeout(()=>{if(jh&&Mh.state===`running`){if(!document.hidden){let e=Mh.currentTime,t=Vh(1750,2350);K(e,t,.2,.009,t*1.4,`sine`,.042),K(e+.15,t*1.3,.23,.008,t*.8,`sine`,.025)}qh()}},Vh(12e3,26e3))}function Jh(e){if(jh=!!e,!Mh)return;let t=Mh.currentTime;if(Ph.gain.cancelScheduledValues(t),jh)Ph.gain.setTargetAtTime(1,t,.007),qh();else{Ph.gain.setValueAtTime(0,t),clearTimeout(Lh),Rh.clear(),og=0;for(let e of zh)e.stop(t)}}function Yh(e,t){if(!jh||globalThis.document?.hidden)return;if(!Mh){try{Uh()}catch{jh=!1;return}if(!Mh)return}if((Mh.state===`suspended`||Mh.state===`interrupted`)&&Mh.resume().then(()=>{jh&&qh()}).catch(()=>{}),!Xh.effects)return;let n=Mh.currentTime;if(n-(Rh.get(e)??-1/0)<(Bh[e]??.3))return;Rh.set(e,n);let r=n+.005;switch(e){case`rivalWarn`:{let e=sg(Qh(t)+12);for(let t of[0,.21,.42])Gh(r+t,e*(1+t),.07,.65);q(r,290,1700,.73,.085);break}case`rivalStrike`:{let e=sg(Qh(t)),n=t.index%4;if(K(r,e,.78,.17,e/4,`triangle`),q(r,[8200,680,2600,1150][n],180,.91,.17),!n)Kh(r,[4,3,2,1].map(t=>t*e),.069,.065);else if(n===1)q(r+.19,990,58,.58,.21);else for(let t=0;t<5;t++)K(r+t*.092,e*2,.28,.08,e/(t+1));break}case`ward`:q(r,710,5300,.29,.14),Kh(r,[440,660,880,1320],.06,.083);break;case`rift`:q(r,230,2700,.92,.124,.26),K(r,166,.79,.046,520,`sine`,.19);break;case`arrival`:q(r,4300,620,.52,.074,.04),Gh(r,784,.056,1.15);break;case`click`:K(r,735,.108,.103,490),K(r,1320,.055,.038,830);break;case`build`:for(let e=0;e<2;e++){let t=r+e*.095;K(t,235+65*e,.165,.14,132+32*e,`triangle`),q(t,1800,430,.105,.11)}Gh(r+.17,784,.059);break;case`upgrade`:Kh(r,[523,659,784,1047],.075,.08);break;case`sell`:Gh(r,1568,.052,.42),Gh(r+.08,1175,.054,.54);break;case`start`:Kh(r,[294,392,587],.115,.107),q(r,480,130,.46,.18);break;case`archer`:K(r,Vh(490,550),.14,.046,172,`triangle`),q(r,4100,800,.25,.079,.016);break;case`cannon`:K(r,Vh(135,158),.48,.19,36,`triangle`),q(r,1850,172,.29,.2),q(r+.018,360,85,.67,.32);break;case`frost`:Gh(r,Hh([784,988,1175]),.036,.59),q(r,1350,6200,.45,.071,.05);break;case`storm`:q(r,5600,430,.21,.11),q(r+.073,2600,640,.25,.105),K(r,370,.28,.052,68,`triangle`);break;case`venom`:for(let e=0;e<3;e++){let t=Vh(270,470);K(r+.049*e,t,.108,.047,t*2.1,`sine`,.012)}q(r,1200,340,.23,.068);break;case`rune`:Gh(r,659,.028,.45),Gh(r+.066,988,.022,.58),K(r,330,.34,.039,659,`sine`,.04);break;case`solar`:K(r,925,.275,.054,214,`triangle`),K(r,1387,.21,.021,349,`sine`),q(r,4300,1200,.28,.06);break;case`quake`:K(r,146,.52,.145,41,`triangle`),q(r,430,72,.61,.24),q(r+.083,980,150,.31,.12);break;case`prism`:for(let[e,t]of[784,988,1175].entries())Gh(r+e*.034,t,.027,.39);q(r,1980,5300,.12,.058);break;case`chrono`:for(let[e,t]of[880,587,440].entries())K(r+.081*e,t,.16,.039,t*.985,`triangle`),q(r+.081*e,2500,1300,.067,.073);K(r+.12,181,.35,.053,541,`sine`,.1);break;case`moon`:K(r,440,.28,.046,985,`sine`,.044),K(r+.041,660,.28,.024,1477,`sine`,.066),q(r,7600,700,.28,.044,.041);break;case`grove`:q(r,2500,350,.18,.082),K(r,317,.13,.071,110,`triangle`);break;case`gale`:q(r,640,4900,.24,.118,.04),K(r,940,.19,.025,1880);break;case`bell`:Gh(r,392,.049,1.1),Gh(r+.045,588,.02,.72);break;case`tide`:q(r,4200,190,.38,.104,.064),K(r,133,.22,.071,319);break;case`wisp`:K(r,659,.142,.046,1320),K(r+.104,988,.124,.031,1480);break;case`lotus`:for(let[e,t]of[523,659,784,1046].entries())Gh(r+e*.06,t,.022,.34);break;case`phoenix`:q(r,430,3500,.37,.114),K(r,490,.31,.028,1150,`triangle`,.058);break;case`void`:K(r,268,.48,.072,58,`triangle`),K(r,401,.42,.042,81),q(r,4500,260,.48,.079);break;case`groveImpact`:case`phoenixImpact`:q(r,2600,310,.23,.086),K(r,173,.17,.06,58);break;case`galeImpact`:case`tideImpact`:q(r,900,4500,.19,.091);break;case`bellImpact`:case`lotusImpact`:case`wispImpact`:Gh(r,1047,.022,.28);break;case`voidImpact`:K(r,115,.27,.086,42);break;case`firework`:case`salute`:K(r,480,.49,.038,1350,`sine`,.02),q(r,700,5100,.435,.077);break;case`saluteImpact`:q(r,1200,183,.4,.159),K(r,155,.39,.12,62,`triangle`);for(let e=0;e<8;e++)q(r+Vh(.035,.29),Vh(1300,6800),810,.074,.064);break;case`archerImpact`:q(r,1850,420,.092,.053),K(r,293,.082,.035,190,`triangle`);break;case`frostImpact`:for(let e=0;e<4;e++)K(r+e*.023,Vh(1150,2300),.14,.017,Vh(860,1540));q(r,6530,1800,.157,.042);break;case`cannonImpact`:q(r,980,150,.31,.14),K(r,105,.285,.1,45,`sine`);break;case`bossFall`:q(r,1420,94,1.14,.21,.09),K(r,158,1.06,.16,36,`triangle`,.025);break;case`bossShatter`:K(r,124,.78,.29,34,`sine`),q(r,880,92,.63,.34);for(let e of[.02,.06,.09,.16,.22,.34,.41])q(r+e,Vh(2300,5900),620,.19,.13);break;case`bossLanding`:K(r,145,.64,.21,39,`triangle`),q(r,620,90,.69,.28),q(r+.06,3600,620,.44,.12);break;case`boss`:for(let e of[110,164.81])K(r,e,.89,.094,e*.98,`triangle`,.095),K(r+.29,e*1.5,1.03,.055,e*1.49,`triangle`,.07);break;case`meteorImpact`:K(r,163,.85,.29,37,`triangle`),q(r,1540,87,.87,.36),q(r+.17,472,68,.76,.25);break;case`spell`:q(r,330,3850,.78,.19,.18),Kh(r,[392,587,784,988,1175,1568],.05,.057);break;case`kill`:K(r,Vh(250,320),.127,.072,118),q(r,920,300,.145,.066);break;case`leak`:K(r,277,.38,.135,196,`triangle`),K(r+.13,208,.57,.15,131,`triangle`);break;case`wave`:Kh(r,[523,784,988],.097,.077);break;case`win`:Kh(r,[392,523,659,784,988,1047],.127,.085),Gh(r+.635,523,.078,2.1),Gh(r+.635,659,.053,1.85);break;case`collapse`:q(r+.15,1340,155,.49,.21),q(r+.38,510,93,.64,.25,.02),q(r+.78,340,70,.83,.32,.03);for(let e of[.27,.49,.63,.93,1.08,1.23])q(r+e,2170,420,.18,.09);break;case`lose`:Kh(r,[392,349,311,196],.24,.08),K(r+.72,98,1.9,.117,98,`triangle`,.06)}}var Xh={music:55,effects:80};for(let e in Xh)try{let t=localStorage.getItem(`realm-volume-`+e);t!==null&&Number.isFinite(+t)&&(Xh[e]=Math.min(100,Math.max(0,+t)))}catch{}function Zh(e,t){if(Object.hasOwn(Xh,e)&&Number.isFinite(t)){Xh[e]=Math.min(100,Math.max(0,t));try{localStorage.setItem(`realm-volume-`+e,String(Xh[e]))}catch{}Mh&&(e===`music`?ng:rg).gain.setTargetAtTime(Xh[e]/100,Mh.currentTime,.02)}}var Qh=e=>Ah[e.index][0].notesByBar[0].chord[0],$h=kh(),eg;function tg(e,t=!1){let n=e.rival&&Ah[e.rival.index],r=n&&eg===n[1]?1:0,i=n?n[t?1-r:r]:$h(e.level?.chapter??0,t);return eg!==i&&(eg=i,ag=0,og=(Mh?.currentTime??0)+.035),eg.name}var ng,rg,ig=!1,ag=0,og=0,sg=e=>440*2**((e-69)/12);function cg(e,t){if(!jh||!Mh||Mh.state!==`running`||document.hidden)return;tg(e,ag>=128);let n=Mh.currentTime;og<n-.035&&(og=n+.035);let r=e.phase===`wave`&&!t,i=r&&e.enemies.some(e=>e.type===`boss`),a=30/(eg.bpm+(i?14:r?4:-12));ig=!0;try{for(;og<n+.19;){let t=Math.max(n+.004,og),o=Math.floor(ag/8)%16,s=ag%8,{chord:c,melody:l}=eg.notesByBar[o],u=sg(c[0]),d=e.sale,f=l[s],p=eg.voice;if(Xh.music>0){if(s===0){K(t,u*.5,a*9,.103,u*.5,`triangle`,.12);for(let e of c.slice(0,3)){let n=sg(e+12);K(t,n,a*10,.027,n*1.001,`triangle`,.25),K(t,n*.997,a*9,.013,n*.998,`sine`,.37)}}let e=eg.arpeggio;if(r||s%2==0){let n=sg(c[e[s]]+(p===2?0:12));K(t,n,.72,.044,n,`triangle`,.009),K(t,n*2,.31,.011,n*2,`sine`,.01)}if(f){let e=sg(f);p===1?Gh(t,e,.05,1.12):K(t,e,a*[3.1,2,1.7,3.8][p],.061,e*1.002,p===2?`triangle`:`sine`,p===2?.008:.063),p===3&&K(t,e/2,a*2.5,.032,e*.498,`triangle`,.1),K(t,e*2,a*2,.009,e*1.998,`sine`,.078),d&&Gh(t+.018,e*2,.017,.98)}r&&(s===0||s===eg.accent||i&&(s===3||s===6))&&(K(t,129,.325,.131,49,`sine`,.008),q(t,330,90,.25,.091)),r&&(s===2||s===6)&&(q(t,2300,740,.18,.037,.008),K(t,212,.114,.029,165,`triangle`)),i&&s%2==1&&K(t,u,a*.79,.068,u*.999,`triangle`,.02),d&&!r&&s===6&&q(t,8300,5400,.265,.014,.013)}ag++,og+=a}}finally{ig=!1}}async function lg(e){let t=!1,n=!1,r=!1,i=new Set,a=()=>{let e=t&&r&&!i.size;n!==e&&(n=e)};function o(t,n){let r=i.size>0;n?i.add(t):i.delete(t),document.body.inert=[`ad`,`payment`,`sdk`,`selection`].some(e=>i.has(e)),r!==!!i.size&&(e(!!i.size),a())}let s=()=>o(`hidden`,document.hidden);window.addEventListener(`blur`,()=>o(`blur`,!0)),window.addEventListener(`focus`,()=>o(`blur`,!1)),window.addEventListener(`pagehide`,()=>o(`page`,!0)),window.addEventListener(`pageshow`,()=>o(`page`,!1)),document.addEventListener(`visibilitychange`,s),s();let c;return{sdk:null,bindAndroidBack:c,block:o,ready(){t||(t=!0,a())},gameplay(e){r=e,a()}}}var ug=({type:e,id:t,lvl:n,timer:r,mod:i,discounts:a})=>({type:e,id:t,lvl:n,timer:r,mod:i,discounts:a}),dg=({type:e,d:t,hp:n,slow:r,deep:i,poison:a,venom:o,mark:s,expose:c,rewind:l})=>({type:e,d:t,hp:n,slow:r,deep:i,poison:a,venom:o,mark:s,expose:c,rewind:l});function fg(e){let{phase:t,wave:n,gold:r,lives:i,kills:a,cooldown:o,towers:s,enemies:c}=e;if(t!==`ready`&&t!==`wave`)return null;let l=[...c],u=e.shots.map(({type:e,target:t,tower:n,time:r,damage:i,origin:a,mod:o})=>{if(e===`meteor`)return{type:e,time:r,x:t.x,z:t.z};l.includes(t)||l.push(t);let c=s.indexOf(n),{x:u,z:d,h:f=1.6}=a??n;return{type:e,time:r,damage:i,mod:o,origin:{x:u,z:d,h:f},tower:c<0?ug(n):c,target:l.indexOf(t)}});return{version:2,balance:22,sale:e.sale,waveFrames:e.waveFrames,intermission:e.intermission,frames:e.frames,builds:e.builds,casts:e.casts,specialties:e.specialties,reinforcements:e.reinforcements,treasury:e.treasury===!0,bonusWave:e.bonusWave??-1,index:e.level.index,phase:t,wave:n,gold:r,lives:i,kills:a,cooldown:o,timer:e.timer??0,spawned:e.spawned??0,towers:s.map(ug),enemies:l.map(dg),shots:u,...e.duel&&{duel:{...e.duel,targets:[...e.duel.targets],enemy:l.indexOf(e.duel.enemy)}},...e.trophy&&{trophy:!0}}}function pg(e){if(!e)throw Error(`Invalid game save`)}function mg(e,t,n){return pg(Number.isFinite(e)&&e>=t&&e<=n),e}function hg(e,t,n){return pg(Number.isInteger(e)),mg(e,t,n)}function gg(e,t){return pg(Array.isArray(e)&&e.length<=t),e}function _g({id:e,type:t,lvl:n,timer:r,mod:i,discounts:a},o){pg(Eu.includes(t)),hg(e,0,o.length-1),hg(n,1,3),mg(r,0,wu[t].delay),i=hg(i??0,0,n===3?2:0),a=hg(a??0,0,2**n-1);let s=lu(wu[t].cost,a&1);for(let e=1;e<n;e++)s+=lu(Du(t,e).upgrade,a&1<<e);let[c,l]=o[e];return{id:e,type:t,lvl:n,timer:r,spent:s,discounts:a,x:c,z:l,...Du(t,n,i)}}function vg(e,t,n){let{type:r,time:i}=t;if(r===`meteor`){pg(e.spell(mg(t.x,-1e3,1e3),mg(t.z,-1e3,1e3)));let n=e.shots.at(-1);n.time=mg(i,Number.MIN_VALUE,n.time);return}let{damage:a}=t,o=typeof t.tower==`number`?e.towers[hg(t.tower,0,e.towers.length-1)]:_g(t.tower,e.level.pads);pg(r===o.type&&(l(r)||[`archer`,`cannon`,`frost`,`salute`].includes(r)));let s=[1,2,3].find(e=>e<=o.lvl&&Du(r,e).damage===a);pg(s!==void 0);let c=n[hg(t.target,0,n.length-1)],{x:u,z:d,h:f}=t.origin;mg(u,-20,20),mg(d,-20,20),mg(f,0,10);let p=ku(r);mg(i,Number.MIN_VALUE,p);let m=hg(t.mod??0,0,2);pg(!m||m===o.mod),e.shots.push({type:r,tower:o,lvl:s,mod:m,target:c,chain:[c],time:i,duration:p,damage:a,origin:{x:u,z:d,h:f}})}function yg(e,t=()=>{}){try{pg([1,2].includes(e.version)&&typeof t==`function`);let n=new Pu(hg(e.index,0,Cu.length-1));n.sale=e.sale===!0;let{level:r}=n,i=e.phase===`ready`;pg(i||e.phase===`wave`),n.phase=e.phase,n.wave=hg(e.wave,+!i,i?r.waves-1:r.waves);for(let t of[`frames`,`builds`,`casts`,`specialties`,`reinforcements`])n[t]=hg(e[t]??0,0,1e8);n.waveFrames=hg(e.waveFrames??0,0,n.frames),n.event=$l(r,n.wave),n.intermission=hg(e.intermission??420,1,420),n.treasury=e.treasury===!0,n.bonusWave=hg(e.bonusWave??-1,-1,n.wave),n.gold=hg(e.gold,0,1e8),n.lives=hg(e.lives,1,20),n.kills=hg(e.kills,0,1e3),n.towers=[];let a=new Set;for(let t of gg(e.towers,r.pads.length)){let e=_g(t,r.pads);pg(!a.has(e.id)),a.add(e.id),n.towers.push(e)}let o=n.wave?ju(r,n.wave):[],s=hg(e.spawned,i?o.length:0,o.length),c=o.slice(0,s);n.rivalSlot=n.rival&&n.wave===r.waves?o.indexOf(`boss`):-1;let l=e.duel;(l||e.trophy)&&pg(n.rivalSlot>=0&&s>n.rivalSlot),e.trophy&&(pg(!l&&e.trophy===!0&&n.kills>0),n.trophy=!0);let u=[];n.spawned=0;for(let{type:t,d:a,hp:o,slow:d,deep:f,poison:p,venom:m,mark:h,expose:g,rewind:_}of gg(e.enemies,i?0:s)){let i=c.indexOf(t);pg(i!==-1),c.splice(i,1);let s=l?.enemy===u.length;s&&pg(t===`boss`),n.spawn(t,s);let v=n.enemies.at(-1);v.d=mg(a,0,n.road.len),[v.x,v.z]=n.road.at(a);let y=e.balance==null&&gu[r.index],b=y?Mu(t,r.index,n.wave,y):v.max;v.hp=mg(o,-4e3,b),y&&o>0&&(v.hp=o/b*v.max),v.slow=mg(d,-300,2.05),v.deep=mg(f??0,0,2.05),v.poison=mg(p??0,0,3),v.venom=mg(m??0,0,100),v.rewind=mg(_??0,0,3),v.mark=mg(h??0,0,4),v.expose=mg(g??0,0,.85),u.push(v)}n.enemies=u.filter(e=>e.hp>0),n.queue=o.slice(s),pg(i||n.enemies.length+n.queue.length>0),n.wave?(n.spawned=s,n.total=o.length,n.timer=mg(e.timer,-300,2)):(delete n.spawned,pg(e.timer===0));for(let t of gg(e.shots,i?0:n.rival?.id===`gravity`?512:64))vg(n,t,u);for(let e of u)pg(e.hp>0||n.shots.some(t=>t.target===e));if(l){let e=n.duel;pg(e?.enemy.hp>0),e.age=hg(l.age,0,n.waveFrames),e.next=hg(l.next,e.age+1,e.age+570),e.casts=hg(l.casts,0,1+Math.floor(e.age/570)),pg(e.next===24+e.casts*570),e.blocked=hg(l.blocked,0,e.casts),e.warning=hg(l.warning,0,180),e.active=hg(l.active,0,n.rival.duration);let t=e.age-(e.next-570);e.warning&&pg(!e.active&&e.warning===180-t&&e.blocked<e.casts),e.active&&pg(e.active===n.rival.duration+180-t&&e.blocked<e.casts),e.shield=mg(l.shield,0,n.rival.id===`aegis`?Math.ceil(e.enemy.max*.08):0),e.shield&&pg(e.active>0),e.stash=hg(l.stash,0,n.rival.id===`thief`?40*e.casts:0),e.x=mg(l.x,-100,100),e.z=mg(l.z,-100,100),e.targets=gg(l.targets,r.pads.length).map(e=>hg(e,0,r.pads.length-1)),pg(new Set(e.targets).size===e.targets.length)}return n.casts=e.casts??0,n.cooldown=mg(e.cooldown,0,n.spellCooldown),n.emit=t,n}catch{return null}}var bg=`guardiansProgress`,xg=`guardiansWallet`,Sg=6500,Cg={[bg]:79e3,[xg]:121e3};function wg(e,t){let n=Date.now();for(;e.length&&n-e[0]>=3e5;)e.shift();if(e.length>=t)throw Error(`SDK request limit`);e.push(n)}async function Tg(e){let t;try{return await Promise.race([e,new Promise((e,n)=>{t=setTimeout(()=>n(Error(`SDK timeout`)),Sg)})])}finally{clearTimeout(t)}}async function Eg(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,`0`)).join(``)}function Dg(e){if(e==null)return{gold:0,receipts:[]};if(!Number.isSafeInteger(e.gold)||e.gold<0||!Array.isArray(e.receipts)||!e.receipts.every(e=>typeof e==`string`&&/^[a-f0-9]{64}$/.test(e)))throw Error(`Invalid wallet`);return{gold:e.gold,receipts:[...e.receipts]}}function Og(e,t){let n=(e?.unverified?e.baseTime||0:e?.time)>(t?.time??0)?e:t||e,r=sm(e?.stars,t?.stars);return{time:n?.time||0,stars:r,records:dm(e?.records,t?.records),battle:n?.battle??null}}var kg=class{constructor(e,t,{yandex:n=!0}={}){this.sdk=e,this.commerce=t,this.owned=new Set,this.catalog=[],this.reserve=0,this.adSafe=!t||!e,this.sequence=Promise.resolve(),this.nextWrite=0,this.yandexQuota=n&&e?{reads:[]}:null,this.writes=[],this.active=!0,this.storageKey=null,this.available=!1,this.pending=!1,this.withdrawing=!1,this.retryDebit=null}async open(){if(!this.sdk)return null;try{let e=await Tg(this.sdk.getPlayer()),t=e.getUniqueID();if(!t)throw Error(`No player ID`);this.storageKey=`guardians-profile-`+await Eg(t);let n=await this.readPlayerData(e,this.commerce?[bg,xg]:[bg]);this.commerce&&(this.reserve=Dg(n[xg]).gold),this.player=e,this.remote=n[bg]}catch{this.player=null}return this.commerce&&await this.refresh(),this.remote}enqueue(e){let t=this.sequence.then(async()=>{if(!this.active)throw Error(`Player changed`);return e()});return this.sequence=t.catch(()=>{}),t}async readPlayerData(e,t){if(!this.active)throw Error(`Player changed`);return this.yandexQuota&&wg(this.yandexQuota.reads,100),Tg(e.getData(t))}async write(e){if(!this.active||!this.player)throw Error(`Unavailable`);if(this.yandexQuota){for(let[t,n]of Object.entries(e))if(new TextEncoder().encode(JSON.stringify({[t]:n})).length>Cg[t])throw Error(`Cloud save too large`)}wg(this.writes,e[xg]?95:76),await Tg(this.player.setData(e,!0))}schedule(e,t=!1){if(this.player&&this.active&&!this.withdrawing&&!this.retryDebit){if(this.queued=e,this.priority||=t,t||Date.now()>=this.nextWrite)return this.flush();this.timer??=setTimeout(()=>this.flush(),this.nextWrite-Date.now())}}flush(){if(clearTimeout(this.timer),this.timer=null,!this.queued||this.saving||!this.active)return;let e=this.queued;this.queued=null,this.priority=!1,this.saving=!0,this.nextWrite=Date.now()+6500,this.enqueue(()=>this.write({[bg]:e})).then(()=>{this.syncError=!1,this.syncedAt=Date.now()}).catch(()=>{this.syncError=!0,this.active&&!this.withdrawing&&!this.retryDebit&&(this.queued??=e)}).finally(()=>{this.saving=!1,this.queued&&this.active&&this.schedule(this.queued,this.priority)})}async refresh(){if(this.commerce&&this.sdk&&this.active&&!this.retryDebit)try{let e=this.payments??await Tg(this.sdk.getPayments?this.sdk.getPayments():this.sdk.payments);this.payments=e;let t=await Tg(e.getPurchases());if(!Array.isArray(t))throw Error(`Unavailable`);this.owned=new Set(t.map(e=>e.productID).filter(e=>iu.includes(e)&&!ru(e))),this.adSafe=!0,this.pending=!1;for(let e of t)if(ru(e.productID))try{await this.settle(e)}catch{this.pending=!0}if(!this.player)return;let n=await Tg(e.getCatalog());this.catalog=iu.map(e=>n.find(t=>t.id===e)).filter(e=>e&&String(e.priceValue).match(/\d/)&&e.priceCurrencyCode&&typeof e.getPriceCurrencyImage==`function`),this.available=!0}catch{this.available=!1,this.catalog=[]}}async settle(e){if(!this.player||!ru(e.productID)||!e.purchaseToken)throw Error(`Unverified purchase`);let t=e.purchaseToken,n=await Eg(t);return this.enqueue(async()=>{let r=Dg((await this.readPlayerData(this.player,[xg]))[xg]);if(r.receipts.includes(n)||(r.gold+=ru(e.productID),r.receipts.push(n)),r.receipts.length>1800)throw Error(`Pending purchase limit`);if(await this.write({[xg]:r}),this.reserve=r.gold,!this.active)throw Error(`Player changed`);if(await Tg(this.payments.consumePurchase(t)),r.receipts.length>256){let e=new Set;for(let t of await Tg(this.payments.getPurchases()))ru(t.productID)&&e.add(await Eg(t.purchaseToken));r.receipts=r.receipts.filter((t,n,r)=>e.has(t)||n>=r.length-128),await this.write({[xg]:r})}})}async buy(e){if(!this.player||!this.active||!this.available||this.busy||this.retryDebit||this.owned.has(e)||!this.catalog.some(t=>t.id===e)||ru(e)&&this.pending)return`unavailable`;this.busy=!0;try{let t;try{let n=this.catalog.find(t=>t.id===e);if(n.priceCurrencyCode===`YAN`){let t=(await Tg(this.payments.getCatalog())).find(t=>t.id===e);if(!t||t.priceValue!==n.priceValue||t.priceCurrencyCode!==n.priceCurrencyCode)return await this.refresh(),`repriced`}if(!this.active)return`unavailable`;t=await this.payments.purchase({id:e})}catch{return`cancelled`}if(!this.active||t?.productID!==e||!t.purchaseToken)return`unknown`;if(ru(e))try{await this.settle(t)}catch{return this.pending=!0,`pending`}else this.owned.add(e);return`ok`}finally{this.busy=!1}}async withdraw(e){if(!this.commerce||!this.player||!this.active||this.busy||this.retryDebit||this.reserve<100||!e.battle)return!1;this.busy=!0,this.withdrawing=!0;try{return clearTimeout(this.timer),this.timer=null,this.queued=null,this.priority=!1,await this.enqueue(async()=>{let t=Dg((await this.readPlayerData(this.player,[xg]))[xg]);if(this.reserve=t.gold,t.gold<100)return!1;t.gold-=100;let n={...e.battle,gold:e.battle.gold+100,reinforcements:(e.battle.reinforcements??0)+100};return this.retryDebit={reloadOnly:!0},await this.write({[xg]:t,[bg]:{...e,battle:n}}),this.retryDebit=null,this.reserve=t.gold,!0})}finally{this.withdrawing=!1,this.busy=!1}}},Ag=9e4,jg=12e3;function Mg(t,n,{interstitials:r=!0}={}){let i=!1,a=!1,o=Date.now()+Ag,s=!1,c;async function l(e,n=!0){try{let r=e?await t?.showBannerAdv?.():await t?.hideBannerAdv?.();if(e!==c&&r?.stickyAdvIsShowing!==c)return l(c);if(n&&!c&&r?.stickyAdvIsShowing)return l(!1,!1)}catch{if(n&&!c)return l(!1,!1)}}function u(){let e=s&&!a&&!i;e!==c&&typeof t?.hideBannerAdv==`function`&&(c=e,l(e))}function d(e){s=!!e&&!i,u()}function f(e){i=!!e,i&&d(!1)}function p(r,s){return a||i||typeof t?.[r]!=`function`?Promise.resolve(!1):(a=!0,u(),new Promise(i=>{let c=!1,l=!1,d=!1,f=!1,p=setTimeout(()=>m(!1),jg);function m(t){if(!c){c=!0,clearTimeout(p),(l||t)&&(o=Date.now()+Ag),a=!1;try{n(`ad`,!1)}catch(t){console.warn(e(`Ошибка при возобновлении игры`,`Could not resume the game`),t)}u(),i(f)}}function h(){c||(l=!0,clearTimeout(p))}function g(){l||m(!1)}let _={onOpen:h,onError:()=>m(!1),onClose:(e=!0)=>m(e)};s&&(_.onRewarded=()=>{if(!(c||d)){d=!0,h();try{s(),f=!0}catch(t){console.error(e(`Не удалось начислить награду`,`Could not grant the reward`),t)}}});try{n(`ad`,!0),Promise.resolve(t[r]({callbacks:_})).catch(g)}catch{g()}}))}function m(e){return typeof e==`function`?p(`showRewardedVideo`,e):Promise.resolve(!1)}async function h(){d(!1),r&&Date.now()>=o&&await p(`showFullscreenAdv`)}return d(!1),{rewarded:m,interstitial:h,banner:d,setDisabled:f}}var Ng={campaign_pass:[e(`Все главы навсегда`,`All chapters forever`),e(`Доступ ко всем 100 картам в любом порядке. Звёзды и рейтинг даются за победы.`,`Play all 100 maps in any order. Win battles to earn stars and rating points.`)],tower_pass:[e(`Все башни навсегда`,`All towers forever`),e(`20 башен, все уровни и 40 специализаций. Строительство и улучшения в бою стоят монет. Главы открываются отдельно.`,`Unlock 20 towers, all upgrades and 40 specializations. Building and upgrading costs battle coins. Chapters unlock separately.`)],no_ads:[e(`Без рекламы в игре`,`No in-game ads`),e(`Навсегда убирает рекламу внутри игры. Бонус можно брать без ролика. Рекламой до запуска управляет площадка.`,`Permanently removes in-game ads. Claim bonuses without watching videos. The platform controls ads before launch.`)],royal_treasury:[e(`Королевская казна`,`Royal Treasury`),e(`+100 монет сейчас и при каждом старте уровня, в том числе при повторе. Действует всегда.`,`Get 100 coins now and at the start of every battle, including replays. Permanent.`)],reserve_100:[e(`Горсть монет`,`Handful of Coins`),e(`+100 монет в резерв. Хватит на один перевод в бой. Можно купить ещё.`,`Add 100 coins to your reserve. Enough for one transfer. Can be purchased again.`)],reserve_1500:[e(`Сундук гильдии`,`Guild Chest`),e(`+1 500 монет в резерв. 15 переводов по 100 монет в любой бой. Можно купить ещё.`,`Add 1,500 coins to your reserve. Transfer 100 coins at a time, up to 15 times. Can be purchased again.`)],reserve_4000:[e(`Золотой караван`,`Golden Caravan`),e(`+4 000 монет в резерв. 40 переводов по 100 монет в любой бой. Можно купить ещё.`,`Add 4,000 coins to your reserve. Transfer 100 coins at a time, up to 40 times. Can be purchased again.`)],reserve_500:[e(`Мешок золота`,`Bag of Gold`),e(`+500 монет в резерв. Переносите в любой бой по 100 монет за раз. Можно купить ещё.`,`Add 500 coins to your reserve. Transfer 100 at a time to any battle. Can be purchased again.`)]};function Pg(e){return e.owned.has(`no_ads`)||e.adSafe&&(!e.sdk?.vkEmbedded||!!e.played)&&typeof e.sdk?.adv?.showRewardedVideo==`function`}function Fg(e){return e.android||e.web||Pg(e)||e.reserve>0||e.awaiting?.size||e.catalog.length>0||e.commerce&&e.sdk&&(!e.available||e.pending)}function Ig(t){return t.android||t.web||t.catalog.length||t.reserve||t.pending?e(`Магазин`,`Shop`):e(`Бонусы`,`Bonuses`)}function Lg(t,n,r,i,a){let o=n.android?{...Ng,no_ads:[`Без рекламы в игре`,`Навсегда отключает показы. Бонус перед волной доступен без просмотра ролика.`]}:Ng,s=()=>n.decorate(t,o,a,()=>Lg(t,n,r,``,a));if(n.serverProfile&&n.conflict){t.innerHTML=`<p role="alert">${e(`Данные профиля изменились или не подтверждены. Перезагрузите игру, чтобы сверить прогресс и покупки.`,`Profile data changed or could not be verified. Reload to check progress and purchases.`)}</p><button id="resync" class="button primary">${e(`Перезагрузить игру`,`Reload game`)}</button>`,t.querySelector(`#resync`).onclick=()=>a(`resync`);return}if(n.retryDebit?.reloadOnly){t.innerHTML=`<p role="alert">${e(`Результат перевода неизвестен. Сохранение приостановлено. Перезагрузите игру и проверьте резерв и монеты в бою перед новым переводом.`,`Transfer status unknown. Saving is paused. Reload and check both your reserve and battle balance before another transfer.`)}</p><button id="resync" class="button primary">${e(`Перезагрузить игру`,`Reload game`)}</button>`,t.querySelector(`#resync`).onclick=()=>a(`resync`);return}if(n.retryDebit){if(t.innerHTML=`<p>${e(`Сервер не подтвердил перевод. Сохранение временно приостановлено. Повторите тот же перевод или перезагрузите игру для проверки баланса.`,`The server has not confirmed the transfer. Saving is paused. Retry the same transfer or reload to check your balance.`)}</p>
      <div class="market-actions"><button id="withdraw" class="button primary">${e(`Повторить перевод`,`Retry transfer`)}</button>
      <button id="resync" class="button">${e(`Перезагрузить игру`,`Reload game`)}</button></div>`,t.querySelector(`#withdraw`).onclick=()=>a(`withdraw`),t.querySelector(`#resync`).onclick=()=>a(`resync`),n.android){t.querySelector(`p`).textContent=`Проверяем перевод из резерва. Когда появится сеть, повторите перевод. Сервер спишет монеты только один раз. Можно продолжать играть.`;let e=document.createElement(`div`);e.className=`notice`,e.setAttribute(`role`,`status`),e.textContent=i,t.append(e),s()}return}let c=n.owned.has(`no_ads`),l=r.phase===`ready`&&r.bonusWave!==r.wave,u=l?c?e(`Забрать 60 монет`,`Claim 60 coins`):e(`Смотреть рекламу · +60 монет`,`Watch an ad · +60 coins`):r.phase===`wave`?e(`Бонус доступен перед волной`,`Claim a bonus before the wave`):e(`Бонус этой волны получен`,`Bonus claimed for this wave`),d=n.catalog.some(e=>ru(e.id))||n.reserve>0,f=r.sale&&fu(n.catalog),p=n.catalog.map(t=>{let{id:i}=t,[a,s]=o[i],c=n.owned.has(i),l=n.awaiting?.has(i)||!n.android&&ru(i)&&n.pending;return`<article class="product ${c?`purchased`:``}">
      ${i===`campaign_pass`||i===`tower_pass`?`<div class="passArt">`+wm(i===`tower_pass`?`tower`:`map`)+`</div>`:`<img src="./products/`+i+`.png" alt="">`}
      <div><h3>${a}${r.sale&&!c&&du(t)?` <span class="discounted">−20%</span>`:``}</h3><small>${s}</small></div>
      ${c?`<span class="owned">✓ ${e(`Куплено`,`Purchased`)}</span>`:l?`<span class="owned">${e(`Проверка`,`Verifying`)}</span>`:`<button class="button price" data-buy="${i}"><span></span><img alt=""></button>`}
    </article>`}).join(``),m=n.commerce&&(p||!n.available||n.pending||n.awaiting?.size||n.reserve),h=i||(n.android&&!n.available?`Для загрузки цен и восстановления покупок нужен интернет. Кампания работает без сети.`:n.commerce&&!n.android&&!n.player?e(`Облако недоступно. Для проверки покупок перезагрузите игру.`,`Cloud unavailable. Reload to check purchases.`):n.awaiting?.size?`Ожидаем подтверждение оплаты. Не платите повторно. Нажмите «Восстановить покупки» для проверки.`:n.pending?e(`Завершите выдачу кнопкой «Восстановить покупки».`,`Select Restore purchases to claim your items.`):n.commerce&&!n.available?e(`Магазин временно недоступен. Можно продолжать игру.`,`The shop is temporarily unavailable. You can keep playing.`):``);t.innerHTML=`
    ${n.web?n.webOffers(n):``}
    ${f?`<div class="holidayShop">`+wm(`winter`)+` ${e(`Новогодний дозор · −20% на весь магазин до 31 декабря включительно (МСК)`,`New Year Watch · 20% off the entire shop through December 31 (Moscow time)`)}</div>`:``}
    <div class="balances">
      <span>${e(`В бою`,`In battle`)} ${_m}<b>${r.gold}</b></span>
      ${d?`<span>${e(`Резерв`,`Reserve`)} ${_m}<b id="reserve">${n.reserve}</b></span>`:``}
    </div>
    <div class="market-actions">${Pg(n)?`<button class="button primary" id="reward" ${l?``:`disabled`}>
      ${l&&!c?wm(`play`):_m}${u}</button>`:``}${d&&n.reserve>=100?`<button id="withdraw" class="button">${e(`Взять 100 из резерва`,`Use 100 from reserve`)}</button>`:``}</div>
    ${n.reserve?`<small class="reserve-note">${e(`Переведённые монеты действуют до конца боя. Остаток резерва сохраняется.`,`Transferred coins last until the end of the battle. The rest stay in your reserve.`)}</small>`:``}
    <div class="notice" role="status"></div>
    ${p?`<div class="offers-list">`+p+`</div>`:``}
    ${m?`<button id="restore">${n.player||n.android?e(`Восстановить покупки`,`Restore purchases`):e(`Перезагрузить игру`,`Reload game`)}</button>`:``}
  `,t.querySelector(`.notice`).textContent=h;for(let r of n.catalog){let i=t.querySelector(`[data-buy="`+r.id+`"]`);if(i)try{let t=r.priceValue+` `+r.priceCurrencyCode;if(n.android)i.querySelector(`img`).remove();else{let e=r.getPriceCurrencyImage(`small`);if(!e)throw Error(`Missing currency icon`);i.querySelector(`img`).src=e}i.querySelector(`span`).textContent=t,i.setAttribute(`aria-label`,e(`Купить · `,`Buy · `)+Ng[r.id][0]+` · `+t)}catch{i.disabled=!0,i.textContent=e(`Недоступно`,`Unavailable`)}}for(let e of t.querySelectorAll(`button`))e.onclick=()=>{if(n.web&&(n.live||n.robo)&&[`webBuy`,`towerBuy`].includes(e.id))return n.showOrder(t,n,e.id,a,()=>Lg(t,n,r,``,a));a(e.dataset.buy||e.id)};n.android&&s()}var Rg=!1,zg,J,Bg,Vg=!1,Hg=!1,Ug=!1,Wg=()=>!1,Gg=!1,Kg=!1,qg=`realm-battle-v1`;for(let e of[`contextmenu`,`dragstart`,`selectstart`])document.addEventListener(e,e=>e.preventDefault());var Y=e=>document.querySelector(e);document.documentElement.lang=`ru`,document.title=t,Y(`#boot strong`).textContent=t,Y(`#boot span`).textContent=e(`Загрузка карты…`,`Loading map…`);var Jg=Y(`#game`);Jg.setAttribute(`aria-label`,e(`Игровое поле`,`Battlefield`));var X;try{X=new bh(Jg)}catch(t){throw Y(`#boot span`).textContent=e(`Для игры нужен WebGL 2. Включите аппаратное ускорение или откройте игру в другом браузере.`,`This game requires WebGL 2. Enable hardware acceleration or try a different browser.`),Y(`#boot i`).remove(),t}var Yg=e=>`<span class="cost">${_m}${e}</span>`,Xg=[`#649543`,`#a35035`,`#2385b7`,`#8647b1`,`#3b9168`,`#ca822b`,`#9e3a47`,`#993888`,`#0c9fbb`,`#a35a26`,`#4343af`,`#b42843`,`#408942`,`#247fa9`,`#bf6d29`,`#3069c4`,`#168e83`,`#b83783`,`#cb4824`,`#713ebb`],Zg=`1234567890-=`,Qg=matchMedia(`(max-aspect-ratio: 6/5), (max-width: 700px)`),$g=`<button aria-label="${e(`Закрыть`,`Close`)}" class="x">`+wm(`close`)+`</button>`;function e_(t){let n=Eu.indexOf(t);return`<button aria-label="${wu[t].name}, ${wu[t].cost} ${e(`монет`,`coins`)}" data-type="${t}" class="card${n>=12?` smallArt`:``}" style="--back:${Xg[n]}">
  <img alt=""><kbd>${Zg[n]||`⇧`+(n-11)}</kbd><span class="label">${wu[t].name}</span>${Yg(wu[t].cost)}</button>`}document.body.insertAdjacentHTML(`beforeend`,`
<div id="defs">${gm}</div><div id="shade"></div>
<main id="hud">
  <div id="top">
    <button class="panel" id="level" aria-label="${e(`Выбор уровня`,`Select level`)}" title="${e(`Выбор уровня`,`Select level`)}">${xm}<div><small></small><span></span></div>${wm(`down`)}</button>
    <div id="resources" class="panel">
      <div title="${e(`Жизни замка`,`Castle lives`)}">${vm}<span id="lives"></span></div>
      <div><button id="marketBtn" class="row" disabled title="${e(`Монеты`,`Coins`)}">${_m}<span id="gold"></span><b aria-hidden="true">+</b></button></div>
      <div><button id="scout" class="row" aria-label="${e(`Состав волны`,`Wave details`)}" title="${e(`Состав волны`,`Wave details`)}">${ym}<span id="wave">${e(`Волна`,`Wave`)} <span></span> / <b></b></span></button></div>
    </div>
    <button id="holiday" hidden aria-label="${e(`Новогодняя скидка 20% до 31 декабря включительно`,`20% off for New Year through December 31`)}">${wm(`winter`)} −20% <span>${e(`до 31.12`,`to Dec 31`)}</span></button>
    <button class="panel" id="playerBtn" aria-label="${e(`Профиль игрока`,`Player profile`)}">${wm(`person`)}<span>${e(`Профиль`,`Profile`)}<small id="profileName"></small></span></button>
    <button class="panel" id="shopBtn" hidden>${wm(`bag`)} ${e(`Магазин`,`Shop`)}</button>
    <div id="controls" class="row">
      <button id="sound" aria-label="${e(`Звук`,`Sound`)}" title="${e(`Звук (M)`,`Sound (M)`)}" class="panel slot"></button>
      <button id="speed" aria-label="${e(`Скорость`,`Speed`)}" title="${e(`Скорость игры (F)`,`Game speed (F)`)}" class="panel slot">1×</button>
      <button id="pause" aria-label="${e(`Пауза`,`Pause`)}" title="${e(`Пауза (Esc)`,`Pause (Esc)`)}" class="panel slot">${wm(`pause`)}</button>
    </div>
  </div>
  <div id="duel" class="panel" hidden>
    <div id="duelMark"></div><div class="duelText"><strong></strong><div><i></i></div><span></span></div>
    <button id="ward" aria-keyshortcuts="E">${xm}<span>${e(`Оберег`,`Ward`)} <kbd>E</kbd></span><i></i></button>
  </div>
  <div id="guideRing" hidden aria-hidden="true"></div>
  <div id="bottom">
    <button id="spell" aria-label="${e(`Метеорит`,`Meteor`)}"><span class="panel orb">${Sm}<span id="cool"></span><kbd>Q</kbd></span><span>${e(`Метеорит`,`Meteor`)}</span></button>
    <section id="shop" data-page="0" class="panel" aria-label="${e(`Башни`,`Towers`)}">
      <button id="swapPrev" class="trayArrow" aria-label="${e(`Предыдущий набор башен`,`Previous set of towers`)}" aria-keyshortcuts="ArrowLeft">${wm(`down`)}</button>
      ${i.map(e_).join(``)}
      <button id="rosterBtn" hidden>${wm(`tower`)}${e(`Справочник башен`,`Tower guide`)}</button>
      <button id="swap" class="trayArrow" aria-label="${e(`Следующий набор башен`,`Next set of towers`)}" aria-keyshortcuts="ArrowRight">${wm(`down`)}<span></span></button>
    </section>
    <button class="panel" id="launch">${wm(`play`)}${e(`Начать волну`,`Start wave`)}</button>
    <div id="progress" title="${e(`Время волны и оставшиеся враги`,`Wave time and enemies left`)}" class="panel" hidden><span></span><span class="track"><i></i></span></div>
    <div id="tip" hidden></div><div id="hint" role="status" hidden></div>
  </div>
  <div id="alert" role="status" hidden></div><div id="inspect" hidden class="panel"></div><div id="toast" role="status" hidden></div>
</main>
<div id="intro" hidden>
  <div id="introTitle" role="status"><small></small><strong></strong></div>
  <button id="skipIntro" aria-keyshortcuts="Escape Space Enter">${e(`Пропустить`,`Skip`)}${wm(`skip`)}<i></i></button>
</div>
<div id="modal" hidden><div class="dialog panel" role="dialog" aria-modal="true" aria-labelledby="panelTitle"></div></div>
`);var t_=Y(`#hud`),n_=Y(`#intro`),r_=Y(`#skipIntro`),i_=Y(`#skipIntro i`),a_=Y(`#modal`),o_=Y(`.dialog`),s_=Y(`#inspect`),c_=Y(`#tip`),l_=Y(`#hint`),u_=Y(`#guideRing`),d_=Y(`#launch`),f_=Y(`#cool`),p_=Y(`#spell`),m_=Y(`#progress span`),h_=Y(`.track i`),g_=Y(`#alert`),__=Y(`#duel`),v_=Y(`#ward`),y_=Y(`#ward i`),b_=Y(`.duelText i`),x_=Y(`.duelText span`),S_=!1,C_,w_,T_,E_,Z,D_=null,O_=null,k_=null,A_=new WeakSet,j_=matchMedia(`(prefers-reduced-motion: reduce)`),M_=()=>Z&&!Z.solo,Q,N_=1,P_=null,F_=-1,I_=-1,L_=null,R_=null,$=``,z_,B_=W_(`realm-muted`)===1,V_=sm(W_(`realm-stars`)),H_=dm(W_(`realm-records`)),U_=0;function W_(e){try{return JSON.parse(localStorage.getItem(e))}catch{return null}}function G_(){Jh(!B_&&!Rg),Y(`#sound`).innerHTML=wm(B_?`muted`:`sound`),Y(`#sound`).setAttribute(`aria-pressed`,String(!B_))}G_();function K_(e,t=1850){clearTimeout(z_);let n=Y(`#toast`);n.textContent=e,n.hidden=!1,z_=setTimeout(()=>n.hidden=!0,t)}function q_(){return{time:Date.now(),...J.web?{nickname:J.nickname}:{},stars:[...V_],records:{...H_},battle:fg(Q)}}function J_(e=!1){if(Z||!Q||!J?.active||J.demo||Kg||J.retryDebit&&!J.android)return;let t=q_();J.serverProfile&&J.player&&(t.serverRevision=J.revision),J.storageKey&&!J.player&&(t.unverified=!0,t.baseTime=J.baseTime);try{J.storageKey?localStorage.setItem(J.storageKey,JSON.stringify(t)):(t.battle?localStorage.setItem(qg,JSON.stringify(t.battle)):localStorage.removeItem(qg),(e||!t.battle)&&(localStorage.setItem(`realm-records`,JSON.stringify(H_)),localStorage.setItem(`realm-stars`,JSON.stringify(V_)))),J.localAt=t.time,J.localError=!1}catch{J.localError=!0}J.schedule(t,e)}function Y_(){J.owned.has(`royal_treasury`)&&!Q.treasury&&(Q.treasury=!0,Q.gold+=100)}function X_(){Bg.setDisabled(!J.adSafe||J.owned.has(`no_ads`));let t=Y(`#marketBtn`);t.disabled=!Fg(J),Y(`#shopBtn`).hidden=t.disabled,Y(`#shopBtn`).textContent=Ig(J),Y(`#shopBtn`).insertAdjacentHTML(`afterbegin`,wm(`bag`)),t.title=t.disabled?e(`Монеты`,`Coins`):Ig(J),t.setAttribute(`aria-label`,t.title)}function Z_(){let e=innerWidth>=850&&matchMedia(`(pointer: fine)`).matches&&!zg.sdk?.deviceInfo?.isMobile?.()&&!zg.sdk?.deviceInfo?.isTablet?.();Bg.banner(e&&!Z&&!Ug&&!Gg&&[`campaign`,`won`,`lost`].includes($))}function Q_(){Fg(J)&&!Vg&&(Hg=$===`pause`||$===`promo`&&P1,P1=!1,e0(`market`,Ig(J),Q.level.name,`<div id="offers"></div>`,[]),Lg(Y(`#offers`),J,Q,``,$_))}async function $_(t,n){if(Vg||$!==`market`||!J.active)return;if(t===`maps`)return g0();if(J.web&&t===`webProfile`)return Y(`#playerBtn`).click();if(Vg=!0,t===`resync`||t===`restore`&&!J.player&&!J.android)return location.reload();let r=t===`reward`,i=t===`withdraw`,a=``;Kg=i,r||zg.block(`payment`,!0);try{if(J.android&&t===`adsConsent`)J.write(`ads-1`,!J.consent),J.consent=!J.consent,a=J.consent?`Реклама разрешена.`:`Показы отключены на этом устройстве.`;else if(J.android&&t===`recover`)a=await J.refresh(!0,n.code)?`Покупки восстановлены.`:`Проверьте код покупок и подключение к сети.`;else if(J.web&&(t===`webBuy`||t===`towerBuy`||t===`webRestore`)){if(J_(!0),await J.sequence,J.syncError||J.conflict)throw Error(`Save failed`);a=await J.webOrder(t,n)}else if(r){if(!Pg(J)||Q.phase!==`ready`||Q.bonusWave===Q.wave)return;let t=()=>{J.active&&Q.bonusWave!==Q.wave&&(Q.bonusWave=Q.wave,Q.gold+=60,S1(),J_(!0),a=e(`К бою добавлено 60 монет.`,`Added 60 coins to this battle.`))};J.owned.has(`no_ads`)?t():await Bg.rewarded(t)||(a=e(`Видео не завершено или недоступно. Можно играть без бонуса.`,`Video unavailable or not completed. You can keep playing without the bonus.`))}else if(i)await J.withdraw(q_())?(Q.gold+=100,Q.reinforcements+=100,a=e(`Из резерва взято 100 монет.`,`Moved 100 coins from your reserve.`)):a=e(`Перевод недоступен. Проверьте резерв.`,`Transfer unavailable. Check your reserve.`);else if(t===`restore`)await J.refresh(),a=J.available&&!J.pending&&!J.awaiting?.size?e(`Покупки проверены.`,`Purchases checked.`):e(`Проверка не завершена. Повторите позже.`,`Could not verify purchases. Try again later.`);else{let r=await J.buy(t,n);a={ok:ru(t)?e(`В резерв добавлено `,`Reserve increased by `)+ru(t)+e(` монет.`,` coins.`):t===`royal_treasury`?e(`Казна открыта. Добавлено 100 монет.`,`Treasury unlocked. Added 100 coins.`):t===`campaign_pass`?e(`Все 100 карт открыты.`,`All 100 maps unlocked.`):t===`tower_pass`?e(`Все 20 башен и их улучшения открыты.`,`All 20 towers and their upgrades unlocked.`):e(`Реклама в игре отключена.`,`In-game ads disabled.`),pending:J.client===`ok`||J.client===`vk`?`Платёж пока не подтверждён. Не платите повторно. Нажмите «Восстановить покупки» для проверки.`:e(`Для завершения нажмите «Восстановить покупки».`,`Select Restore purchases to finish.`),repriced:e(`Цена изменилась. Проверьте новую стоимость перед покупкой.`,`The price changed. Check the new price before buying.`),unavailable:e(`Товар временно недоступен.`,`This item is temporarily unavailable.`),cancelled:e(`Оплата не подтверждена. Если деньги списались, восстановите покупки.`,`Payment not confirmed. If you were charged, restore your purchases.`),unknown:e(`Проверьте оплату кнопкой «Восстановить покупки».`,`Select Restore purchases to check the payment.`)}[r]}}catch(t){J.web&&t.status===423&&(J.accepting=!1),a=J.android?{400:`Проверьте адрес для чека.`,403:`Профиль магазина недоступен. Проверьте режим кассы.`,409:`Проверьте заказ и цену через «Восстановить покупки».`,422:`Укажите исходный адрес для чека.`,423:`Касса временно закрыта.`}[t.status]||`Нет ответа магазина. Проверьте покупки перед повторной оплатой.`:J.web?{400:e(`Проверьте почту для чека и повторите попытку.`,`Check your receipt email address and try again.`),409:e(`Проверьте покупки или обновите игру перед новым заказом.`,`Check purchases or reload the game before placing another order.`),422:e(`Заказ уже создан с другой почтой. Для продолжения укажите исходный адрес.`,`This order already uses a different email address. Enter the original address to continue.`),423:e(`Магазин временно закрыт. Позже нажмите «Проверить покупки».`,`The shop is temporarily closed. Check purchases later.`)}[t.status]||e(`Проверка не завершена. Проверьте соединение и покупки перед повторной оплатой.`,`Verification incomplete. Check your connection and purchases before paying again.`):e(`Не удалось связаться с Яндексом. Проверьте соединение и повторите позже.`,`Could not reach Yandex. Check your connection and try again later.`)}finally{if(Kg=!1,Vg=!1,r||zg.block(`payment`,!1),J.active&&$===`market`){Y_(),j1(),X_(),S1(),!r&&!i&&J_(!0),i&&J_(),o_.querySelector(`h2`).textContent=Ig(J),Lg(Y(`#offers`),J,Q,a,$_),J.retryDebit?.reloadOnly&&(o_.querySelector(`.x`)?.remove(),Y(`#resync`).focus());let e=o_.querySelector(`.sheet`);if(a){let t=e.querySelector(`.notice`);t&&t.scrollIntoView({block:`nearest`})}o_.querySelector(`.x`)?.focus({preventScroll:!0})}}}Y(`#marketBtn`).onclick=Y(`#shopBtn`).onclick=Q_;var e1=()=>jm({a:J,stars:V_,records:H_,show:e0,save:J_,profile:q_,stats:()=>g0(Q.level.chapter,!0),shop:Q_,hasShop:Fg(J)});Y(`#playerBtn`).onclick=e1;function t1(e){return lm(V_,e)||J.owned.has(`campaign_pass`)&&Number.isInteger(e)&&!!Cu[e]}function n1(){return Q.level.index===0&&Q.wave<=3&&!Lm(Q,{pad:-1})?.done}function r1(e,t=null,n=!1){let r=cu(zg.sdk);Q=t||new Pu(e,k1,r),t&&Wf(t)&&A_.add(Q),Q.sale=r;let i=n1();n?_1(`replay`):w_!==`replay`||t&&i||_1(`closed`),S_=i&&(w_===`replay`||!w_&&!V_.some(Boolean)),zg.sdk?.vkEmbedded&&(Q.wave>1||Q.wave&&Q.phase===`ready`||pm(H_,V_).completed)&&(J.played=!0,X_()),Y_(),d1(),D_=t?null:Q,J_()}function i1(e,t=!1){r1(e,null,t),o1()}function a1(){let{index:t}=Q.level;if(Q.rival){let n=t>=90?e(` Вожак разрушит замок одним прорывом!`,` One breach by a boss destroys the castle!`):``;return K_(Q.rival.name+e(` · В финале прервите атаку оберегом (E).`,` · Use Ward (E) in the final wave.`)+n,4800)}t>=10&&K_(t>=90?e(`Вожак уничтожит замок одним прорывом!`,`One boss getting through will destroy the castle!`):e(`Испытания · `,`Challenges · `)+Q.level.traits.map(e=>bu[e][0]).join(` · `),3800)}function o1(){if(!($||D_!==Q)){if(D_=null,j_.matches)return a1();l1(null,Q.level.name)}}function s1(t){let{first:n,name:r}=t.rival?{first:!0,name:t.rival.name}:Gf(Q);(!Q.rival||t.rival)&&(!n||j_.matches?K_(e(`Вожак · `,`Boss · `)+r,2e3):(U_=0,J_(),l1(t,r)))}function c1(t){let{boss:n}=t;$||!n.rival&&(Q.rival||A_.has(Q))&&Q.phase!==`won`?X.fx.pop(n,`+`+n.gold,`#ffdf63`):(A_.add(Q),U_=0,Q.phase===`wave`&&J_(),l1(n,n.rival?e(`Владыка повержен`,`Lord defeated`):e(`Вожак повержен`,`Boss defeated`),t),Yh(`bossFall`))}function l1(t,n,r=null){$=`intro`,zg.gameplay(!1),c_.hidden=!0,Y(`#toast`).hidden=!0,t_.inert=!0,t_.hidden=!0,n_.classList.toggle(`bossEntrance`,!!t&&!r),n_.classList.toggle(`bossDefeat`,!!r),n_.hidden=!1,Y(`#introTitle small`).textContent=t?.rival?.skill??(t?e(`Вожак`,`Boss`):Y(`#level small`).textContent),r&&(Y(`#introTitle small`).innerHTML=_m+`+`+t.gold),Y(`#introTitle strong`).textContent=n,i_.style.transform=`scaleX(0)`,n_.style.setProperty(`--veil`,+!t),n_.style.setProperty(`--title`,+!t),r_.focus({preventScroll:!0}),X.startIntro(t,r),t||(navigator.userActivation?.hasBeenActive&&Yh(`rift`),M0=performance.now())}function u1(e){if($!==`intro`)return;let{boss:t,fall:n}=X.intro;X.resetCamera(),n_.hidden=!0,$=``,t_.hidden=!1,M0=performance.now(),n&&Q.phase===`won`?(T0(),X.draw(0)):(X.draw(0),t_.inert=!1,!e&&!t&&t_.classList.add(`arriving`),y1(),R_&&U1(!0),t||a1(),n&&Q.phase===`ready`&&O1(),Jg.focus({preventScroll:!0}))}r_.onclick=()=>u1(!0),j_.addEventListener(`change`,()=>{j_.matches&&u1(!0)});function d1(){Q1(),t_.classList.remove(`falling`,`celebrating`,`arriving`),Y(`#toast`).hidden=!0,U_=0,I_=-1,L_=null,Z?t_.dataset.practice=Z.solo?`solo`:`guided`:t_.removeAttribute(`data-practice`);for(let e of t_.querySelectorAll(`#level, #marketBtn, #playerBtn, #shopBtn, #holiday, .trayArrow`))e.inert=!!Z;Y(`#scout`).inert=!!M_(),j1(),R1(0),X.load(Q);for(let e of Q.enemies)X.event(`spawn`,e);Y(`#level small`).textContent=Z?Z.solo?e(`Практика`,`Practice`):e(`Обучение`,`Training`):e(`Уровень `,`Level `)+(Q.level.index+1),Y(`#level span`).textContent=Q.level.name,A1(),X.input={chosen:P_,pad:F_,focus:R_,hover:I_,aim:L_},M0=performance.now()}function f1(e=!1,t=null){Z??={battle:Q,home:Ug,speed:N_},Z.solo=e,Z.bossEscaped=!1,Z.rival=t,Q=t?Rm(k1,t):Nm(k1,e),J1(1),d1()}function p1(){let{battle:e,home:t,speed:n}=Z;Z=null,Q=e,J1(n),d1(),t?s0():Q.phase===`won`||Q.phase===`lost`?E0():c0()}var m1=e=>Q.towers.find(t=>t.id===e);function h1(e,t){e.textContent!==String(t)&&(e.textContent=t)}function g1(e,t){e.hidden!==!t&&(e.hidden=!t)}function _1(e){w_=e;try{J.demo||localStorage.setItem(C_,JSON.stringify(e))}catch{}}function v1(){S_=!1,_1(`closed`)}function y1(){if(T_?.aim){let e=Q.enemies[0];if(!e){u_.hidden=!0;return}let[t,n]=Z?T_.aim:Q.road.at(e.d+e.speed*.44);Z&&(L_={x:t,z:n}),b1(X.screen(t,n),Math.max(32,X.px*1.6))}else if(T_?.site!=null){let[e,t]=Q.level.pads[T_.site];b1(X.screen(e,t,T_.tower?.94:.29),Math.max(36,X.px*2.1))}else u_.hidden=!0}function b1([e,t],n){u_.style.transform=`translate(`+e+`px,`+t+`px)`;let r=Math.round(n)+`px`;u_.style.width!==r&&(u_.style.width=r),g1(u_,!0)}function x1(){let t={pad:F_,chosen:P_,focus:R_,page:Number(Y(`#shop`).dataset.page)};T_=Z?Z.rival?zm(Q,t):Z.solo?Pm(Q,t):Im(Q,t):S_&&Lm(Q,t),!Z&&S_&&(T_?.done||Q.wave>3)&&(T_?.done&&K_(e(`Обучение пройдено! Отбейте все 6 волн.`,`Tutorial complete! Repel all 6 waves.`),3500),v1(),T_=null),t_.toggleAttribute(`data-preparing`,(Z||S_)&&!Q.wave);let n=Y(`#inspectGuide`);if(n){let e=T_?.instruction?T_.step+`/6 · `+T_.instruction:``;n.textContent!==e&&(g1(n,e),n.textContent=e,R_&&U1(!0))}let r=T_?.target?Y(T_.target):null;E_!==r&&(E_?.classList.remove(`guided`),E_=r,E_?.classList.add(`guided`),E_&&T_?.instruction&&E_.scrollIntoView({block:`nearest`})),y1();let i=T_?.text;i||(P_===`meteor`?i=e(`Укажите место удара`,`Choose a target`):P_?i=wu[P_].name+` · `+wu[P_].desc:F_>=0&&(i=e(`Выберите башню для постройки`,`Choose a tower to build`)));let a=!!T_?.text;if(l_.toggleAttribute(`data-coach`,a),g1(l_,i),!i)return;let o=a&&(T_.step?T_.step+(Z?.rival?`/4`:`/6`):e(`Цель`,`Goal`)),s=a?o+`/`+i:i;l_.dataset.label!==s&&(l_.dataset.label=s,l_.innerHTML=a?`<b>${o}</b><span>${i}</span><button>${Z?e(`Выйти`,`Exit`):e(`Пропустить`,`Skip`)}</button>`:i+$g,l_.querySelector(`button`).onclick=()=>{if(a&&Z)return p1();a&&v1(),A1()})}function S1(){h1(Y(`#gold`),Q.gold),h1(Y(`#lives`),Q.lives),h1(Y(`#wave span`),Math.min(Q.level.waves,Q.wave+ +(Q.phase===`ready`))),h1(Y(`#wave b`),Q.level.waves),g1(Y(`#launch`),Q.phase===`ready`),g1(Y(`#progress`),Q.phase===`wave`),document.querySelectorAll(`.card`).forEach(e=>{let t=e.dataset.type;e.classList.toggle(`poor`,Q.rank(t)>0&&Q.gold<Q.price(t)),e.classList.toggle(`on`,t===P_)}),p_.classList.toggle(`on`,P_===`meteor`),R_&&U1(),x1(),D1()}var C1,w1,T1;function E1(){let t=Q.duel;if(g1(__,t&&Q.phase===`wave`),!t)return;let n=Q.rival;__.dataset.rival!==n.id&&(__.dataset.rival=n.id,__.style.setProperty(`--ink`,n.color),Y(`#duelMark`).innerHTML=Vm(n),h1(Y(`.duelText strong`),n.name),v_.title=n.effect+` `+n.tip),b_.style.transform=`scaleX(`+t.enemy.hp/t.enemy.max+`)`;let r=Q.drill&&t.casts===1,i=t.warning||t.active||t.next-t.age,a=t.warning?r?e(`Наблюдайте`,`Watch`):e(`Прервите`,`Block`):n.skill;h1(x_,!t.active&&!t.warning&&t.blocked&&t.next-t.age>370?e(`Отражено · +25`,`Blocked · +25`):a+` · `+Math.ceil(i/60)+e(` с`,`s`)),v_.disabled=!t.warning||r,y_.style.transform=`scaleX(`+t.warning/180+`)`,__.classList.toggle(`casting`,!!t.warning)}v_.onclick=()=>{$||Rg||v_.disabled||!Q.ward()||S1()};function D1(){E1();let t=Q.phase===`ready`&&Q.wave?Math.ceil(Q.intermission/60):0;d_.dataset.seconds!==String(t)&&(d_.dataset.seconds=String(t),d_.lastChild.textContent=t?e(`Авто · `,`Auto · `)+t+e(` с`,`s`):e(`Начать волну`,`Start wave`),d_.title=t?e(`Начать следующую волну досрочно`,`Start the next wave early`):e(`Первая волна запускается вручную`,`Start the first wave manually`));let n=Q.event,r=Q.weather,i=Q.phase===`wave`&&n&&Q.waveFrames<n.end&&Q.waveFrames>=n.start-180;g1(g_,i),i&&h1(g_,n.name+(r?` · `+n.description+` · `:e(` через `,` in `))+Math.ceil(((r?n.end:n.start)-Q.waveFrames)/60)+e(` с`,`s`));let a=Q.silenced?`×`:Math.ceil(Q.cooldown);if(f_.textContent!==(a?String(a):``)&&(f_.textContent=a||``,p_.classList.toggle(`cool`,!!a)),p_.classList.toggle(`ready`,Q.phase===`wave`&&!a),Q.phase!==`wave`)return;let o=Q.enemies.length+Q.queue.length,s=Math.floor(Q.waveFrames/60);(C1!==s||w1!==o||T1!==Q.total)&&(C1=s,w1=o,T1=Q.total,h1(m_,Math.floor(s/60)+`:`+String(s%60).padStart(2,`0`)+e(`　·　Врагов `,`　·　Enemies `)+o),h_.style.transform=`scaleX(`+Math.max(0,1-o/Q.total)+`)`)}function O1(){K_(e(`Волна отбита!  +45 монет`,`Wave cleared!  +45 coins`),2650)}function k1(e,t){!Z&&([`build`,`upgrade`,`sell`,`start`,`spell`,`ward`,`rivalStrike`,`wave`].includes(e)||e===`kill`&&t.rival)&&queueMicrotask(()=>J_(e===`wave`)),e===`spawn`&&t.type===`boss`?(O_=t,Yh(`boss`)):e===`rivalWarn`||e===`rivalStrike`||e===`ward`?(Yh(e,Q.rival),e===`ward`&&(X.fx.burst(t.enemy,`#aaffef`,1.4),X.fx.pop(t.enemy,`+25`,`#ffdf63`)),e===`rivalStrike`&&Q.silenced&&P_===`meteor`&&A1(),e===`rivalStrike`&&Q.rival.id===`thief`&&t.taken&&X.fx.pop(t.enemy,`−`+t.taken,Q.rival.color),S1()):e===`impact`?Yh(t.type+`Impact`):e===`fire`?Yh(t.type):e!==`win`&&e!==`spawn`&&e!==`hit`&&Yh(e),[`build`,`upgrade`,`sell`].includes(e)&&X.place(t,e===`sell`);let n=X.event(e,t,!j_.matches);n&&(!k_||t.rival?k_=n:X.fx.pop(t,`+`+t.gold,`#ffdf63`)),M_()&&e===`spawn`&&x1(),Z?.solo&&e===`leak`&&t.type===`boss`&&(Z.bossEscaped=!0),e===`leak`&&!Q.lives&&(Q.breach={type:t.type,tip:t.rival?.tip??Mm(Q,t.type)}),[`start`,`wave`,`leak`,`kill`,`win`,`lose`].includes(e)&&S1(),e===`leak`&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(Y(`#lives`).parentElement.animate([{transform:`scale(1.25)`,color:`#ff8275`},{}],{duration:410}),Y(`#shade`).animate([{boxShadow:`inset 0 0 7vw #ff2e28a6`},{}],{duration:330})),e===`wave`&&(zg.sdk?.vkEmbedded&&!J.played&&(J.played=!0,X_()),P_===`meteor`&&A1(),(!k_||A_.has(Q))&&O1()),(e===`win`||e===`lose`)&&w0()}function A1(){Jg.style.cursor=`default`,R_=null,F_=-1,P_=null,s_.hidden=!0,s_.dataset.key=``,c_.hidden=!0,Q&&S1()}function j1(){Z||Q.setAccess(V_.filter(Boolean).length,J.owned.has(`tower_pass`)),Y(`#holiday`).hidden=!Q.sale,Y(`#shop`).classList.toggle(`sale`,Q.sale);for(let t of document.querySelectorAll(`.card`)){let r=t.dataset.type,i=Q.price(r),a=!Q.rank(r);t.classList.toggle(`locked`,a);let o=n[r][0];t.querySelector(`.cost`).innerHTML=a?wm(`lock`)+o:(Q.sale?`<s>`+wu[r].cost+`</s>`:``)+_m+i,t.setAttribute(`aria-label`,wu[r].name+(a?e(`, пройти карт: `,`, maps required: `)+o+e(`. Предпросмотр`,`. Preview`):`, `+i+e(` монет`,` coins`)))}}for(let e of[`pointerdown`,`click`,`keydown`,`focus`,`pageshow`])window.addEventListener(e,()=>{Q&&zg&&N1()},{capture:!0});var M1=0;function N1(){if(!Q||Z||Vg)return;let t=cu(zg.sdk);t!==Q.sale&&(Q.sale=t,j1(),A1(),$===`atlas`&&x0(),$===`promo`&&F1(),$===`market`&&Lg(Y(`#offers`),J,Q,``,$_),J_(),K_(t?e(`Новогодняя скидка −20%`,`New Year discount −20%`):e(`Новогодняя акция завершена`,`The New Year event has ended`),3400))}var P1=!1;function F1(){P1?(P1=!1,c0()):Z1()}function I1(){if(!Q.sale)return;let t=fu(J.catalog);e0(`promo`,e(`Новогодний дозор`,`New Year Watch`),e(`Стражи рубежа · Событие`,`Wardens of the Frontier · Event`),`<div class="snowcase"><b>−20%</b><span>${e(`до 31 декабря включительно`,`through December 31`)}</span></div><p>${e(`Стройте и улучшайте любые башни за 80% обычной цены. Скидка уже учтена на всех 100 картах.`,`Build and upgrade any tower for 80% of the usual cost. The discount is already applied on all 100 maps.`)}</p>`+(t?`<p>${e(`На все шесть товаров в магазине тоже действует скидка 20%.`,`All six shop items are also 20% off.`)}</p>`:``)+`<p>${e(`Акция закончится 1 января 2027 года в 00:00 по Москве. Башни в текущем бою сохранятся.`,`The event ends at midnight on January 1, 2027, Moscow time. You keep your towers in the current battle.`)}</p>`,[[e(`К обороне`,`Defend`),`play`,F1,!0],...t?[[Ig(J),`bag`,Q_]]:[]])}Y(`#holiday`).onclick=I1;function L1(){return Z||Qg.matches?4:6}function R1(t){let n=L1(),r=Math.ceil(i.length/n),a=(t%r+r)%r;Y(`#rosterBtn`).hidden=n!==6||a!==r-1,Y(`#shop`).dataset.page=String(a),Y(`#swap span`).textContent=a+1+`/`+r;let o=e(`. Набор `,`. Set `)+(a+1)+e(` из `,` of `)+r;Y(`#swapPrev`).setAttribute(`aria-label`,e(`Предыдущий набор башен`,`Previous set of towers`)+o),Y(`#swap`).setAttribute(`aria-label`,e(`Следующий набор башен`,`Next set of towers`)+o),document.querySelectorAll(`.card`).forEach((e,t)=>{if(e.hidden=Math.floor(t/n)!==a,!e.hidden){let t=e.querySelector(`img`);t.src||=X.towerIcon(e.dataset.type)}})}function z1(e){R1(Math.floor(i.indexOf(e)/L1()))}Qg.addEventListener(`change`,()=>{z1(i.includes(P_)?P_:Y(`#shop .card:not([hidden])`).dataset.type)}),Y(`#rosterBtn`).onclick=()=>{A1(),x0()};function B1(e){Z||$||Rg||!Q||(P_=null,c_.hidden=!0,R1(Number(Y(`#shop`).dataset.page)+e),Yh(`click`),S1())}Y(`#swapPrev`).onclick=()=>B1(-1),Y(`#swap`).onclick=()=>B1(1);function V1(t){if(M_()&&t!==E_?.dataset.type)return K1();if(Z?.solo&&!Q.rank(t))return K_(e(`В этом бою доступны четыре стартовые башни.`,`Use the four starting towers in this battle.`));if(z1(t),c_.hidden=!0,!Q.rank(t))return A1(),S0(t,1,!0);if(P_===t)return A1();Q.gold<Q.price(t)?K_(e(`Не хватает монет: нужно ещё `,`You need more coins. Short by `)+(Q.price(t)-Q.gold)):(Yh(`click`),F_>=0?(Q.build(F_,t),A1()):(A1(),P_=t,S1()))}function H1(t){c_.hidden=!0;let n=m1(t);if(n){if(R_===n)return A1();A1(),R_=n,S1(),Yh(`click`)}else P_?(Q.build(t,P_)||K_(e(`Не хватает монет`,`Not enough coins`)),A1()):(Yh(`click`),F_=t===F_?-1:t,R_=null,s_.hidden=!0,S1())}function U1(t=!1){let r=R_,i=r.type,a=Q.upgradePrice(r);s_.hidden&&=!1;let o=r.lvl>=Q.rank(i),s=[r.id,r.lvl,r.mod,a,Q.gold>=a,o].join(),c=s_.dataset.key!==s||s_.dataset.type!==i;if(!c&&!t)return;if(c){let t=Du(i,Math.min(r.lvl+1,3));s_.dataset.key=s,s_.dataset.type=i;let c=r.mod&&{frost:r.mod===2?e(`Замедляет врагов на 70%`,`Slows enemies by 70%`):r.desc,storm:r.mod===1?e(`Молния поражает до пяти целей`,`Lightning hits up to five targets`):r.desc,venom:r.mod===2?e(`Яд наносит 150% урона в секунду в течение 3 с`,`Poison deals 150% damage per second for 3s`):r.desc,rune:r.mod===2?e(`Метка на 4 с усиливает урон по цели на 85%`,`Marks a target for 4s, increasing damage taken by 85%`):r.desc}[i]||r.desc,l=i===`solar`&&r.mod===1?(r.damage*1.2).toLocaleString(`ru`):r.damage;s_.innerHTML=`${$g}<h3 style="color:${r.color}">${r.name}</h3><small>${e(`УРОВЕНЬ`,`LEVEL`)} ${r.lvl} / 3</small>
      <p>${c}</p><p>${e(`Урон`,`Damage`)} ${l}${a?` → `+t.damage:``} · ${e(`Радиус`,`Range`)} ${r.range.toFixed(1)}</p>
      <p id="inspectGuide" role="status" hidden></p>
      ${a?`<button id="upgrade" class="button primary" ${o||Q.gold<a?`disabled`:``}>${o?wm(`lock`)+e(` Карт: `,` Maps: `)+Q.clears+` / `+n[i][r.lvl]:e(`Улучшить `,`Upgrade `)+Yg(a)}</button>`:``}
      ${r.mod?`<p class="talent"><b>${Tu[i][r.mod-1][0]}</b> · ${Tu[i][r.mod-1][1]}</p>`:r.lvl===3?`<small>${e(`ВЫБЕРИТЕ ОДИН БОНУС`,`CHOOSE ONE BONUS`)}</small>${Tu[i].map(([e,t],n)=>`<button class="talent" data-mod="${n+1}"><b>${e}</b>${t}</button>`).join(``)}`:``}
      <button id="sell" class="button">${e(`Продать`,`Sell`)} ${Yg(Ou(r))}</button>`,s_.querySelector(`.x`).onclick=A1,a&&(Y(`#upgrade`).onclick=()=>{Q.upgrade(r)&&S1()}),s_.querySelectorAll(`[data-mod]`).forEach(e=>e.onclick=()=>{Q.specialize(r,+e.dataset.mod)&&(T_?.instruction?A1():S1())}),Y(`#sell`).onclick=()=>{Q.sell(r),A1()}}let[l,u]=X.screen(r.x,r.z,1),d=Y(`#top`).getBoundingClientRect(),f=Math.min(s_.offsetWidth,d.width),p=X.px*1.18,m=l+f+p<=d.right?l+p:l-p-f,h=Math.max(Y(`#resources`).getBoundingClientRect().bottom,Y(`#playerBtn`).getBoundingClientRect().bottom)+9,g=Math.min(Y(`#shop`).getBoundingClientRect().top,Y(`#spell`).getBoundingClientRect().top,(Y(`#launch`).hidden?Y(`#progress`):Y(`#launch`)).getBoundingClientRect().top)-9;s_.style.maxHeight=Math.max(72,g-h)+`px`;let _=s_.offsetHeight;s_.style.left=Math.round(Math.max(d.left,Math.min(d.right-f,m)))+`px`,s_.style.top=Math.round(Math.max(h,Math.min(g-_,u-_/2)))+`px`}function W1(e,t){let n=-1,r=1/0;return Q.level.pads.forEach(([i,a],o)=>{let s=m1(o),[c,l]=X.screen(i,a,s?.94:.29),u=Math.hypot(c-e,Math.max(0,Math.abs(l-t)-(s?.46:0)*X.px));u<r&&u<Math.max(X.px*1.04,18)&&(r=u,n=o)}),n}function G1(e){I_=W1(e.clientX,e.clientY),L_=X.ground(e.clientX,e.clientY),Jg.style.cursor=P_===`meteor`?`crosshair`:I_>=0?`pointer`:`default`}Jg.onpointermove=e=>{$||G1(e)},Jg.onpointerleave=()=>{I_=-1,L_=null},Jg.oncontextmenu=e=>{e.preventDefault(),$||A1()};function K1(){if(Z?.rival)return K_(T_?.text||Q.rival.tip);if(T_?.step===1)return K_(e(`Сначала выберите площадку в кольце у поворота.`,`First select the circled pad by the bend.`));if(T_?.step===2)return K_(e(`Выберите Стрелка. Оставьте 150 монет на два улучшения.`,`Choose Archer. Save 150 coins for two upgrades.`));T_&&!T_.running&&K_(T_.instruction||T_.text)}t_.addEventListener(`click`,e=>{if(!M_())return;let t=e.target.closest(`button`);t&&(t===E_||t.matches(`#pause, #sound, #speed, #hint button, #inspect .x, [data-mod]`)?Y(`#toast`).hidden=!0:(e.stopPropagation(),K1()))},!0),Jg.onclick=t=>{if(!$){if(G1(t),M_()){if(T_?.aim){let[n,r]=X.screen(...T_.aim);if(Math.hypot(t.clientX-n,t.clientY-r)>Math.max(22,X.px))return K_(e(`Цель за пределами кольца. Попробуйте ещё раз, заряд сохранён.`,`Outside the ring. Try again, your Meteor is still ready.`))}else if(I_!==T_?.site)return K1();Y(`#toast`).hidden=!0}P_===`meteor`?(M_()?Q.spell(...T_.aim):Q.spell(L_.x,L_.z),A1()):I_>=0?H1(I_):A1(),(Z||t.pointerType===`touch`)&&(I_=-1)}};function q1(t,r){t.onpointerenter=i=>{if(i.pointerType!==`mouse`||$||P_||F_>=0||T_)return;let a=t.dataset.type;c_.innerHTML=a&&!Q.rank(a)?wu[a].name+e(` · Пройдено карт: `,` · Maps cleared: `)+Q.clears+` / `+n[a][0]+e(` · Нажмите для просмотра`,` · Tap to preview`):r,c_.hidden=!1},t.onpointerleave=()=>c_.hidden=!0}document.querySelectorAll(`.card`).forEach(t=>{let n=t.dataset.type,r=wu[n],i=null,a=!1,o=!1;t.onpointerdown=e=>{o=!1,M_()||$||e.button!==0||!e.isPrimary||(i={x:e.clientX,y:e.clientY,top:Y(`#shop`).getBoundingClientRect().top,game:Q},t.setPointerCapture(e.pointerId))},t.onpointermove=e=>{if(i&&e.isPrimary){if($||M_()||i.game!==Q)return s();if(!a&&e.clientY<i.top&&Math.hypot(e.clientX-i.x,e.clientY-i.y)>9){if(!Q.rank(n)||Q.gold<Q.price(n))return;a=!0,A1(),P_=n,S1()}a&&G1(e)}},t.onpointerup=e=>{if(i&&e.isPrimary){if($||M_()||i.game!==Q)return s();if(!a){let t=e.clientX-i.x,n=e.clientY-i.y;e.clientY>=i.top&&Math.abs(t)>=Math.max(32,1.4*Math.abs(n))&&(o=!0,B1(t<0?1:-1))}a&&(G1(e),I_>=0&&!m1(I_)&&Q.build(I_,n),I_=-1,o=!0,A1()),i=null,a=!1}};function s(){i&&(a&&i.game===Q&&A1(),i=null,a=!1,I_=-1)}t.onpointercancel=t.onlostpointercapture=s,t.onclick=e=>{o&&e.detail?o=!1:V1(n)},q1(t,`<strong>${r.name}</strong> · ${r.desc}<br>${e(`Урон`,`Damage`)} ${r.damage} · ${e(`Радиус`,`Range`)} ${r.range.toFixed(1)} · ${e(`Раз в`,`Every`)} ${r.delay} ${e(`с`,`s`)}`)}),q1(Y(`#spell`),`<strong>${e(`Метеорит`,`Meteor`)}</strong> · ${e(`Удар по области`,`Area damage`)}<br>${e(`Выберите точку на дороге`,`Choose a spot on the road`)}`),Y(`#spell`).onclick=()=>{if(P_===`meteor`)return A1();if(Q.phase!==`wave`)K_(e(`Метеорит доступен во время волны`,`Meteor is only available during a wave`));else{if(Q.silenced)return K_(Q.rival.effect);Q.cooldown?K_(e(`Перезарядка: `,`Cooldown: `)+Math.ceil(Q.cooldown)+e(` с`,`s`)):(A1(),P_=`meteor`,Yh(`click`),S1())}},Y(`#launch`).onclick=()=>{A1(),Y(`#toast`).hidden=!0,Q.start()};function J1(e){N_=e,Y(`#speed`).textContent=N_+`×`,Y(`#speed`).classList.toggle(`fast`,N_!==1)}Y(`#speed`).onclick=()=>{J1(N_===3?1:N_+1),Yh(`click`)},Y(`#sound`).onclick=()=>{B_=!B_,G_(),Yh(`click`);try{localStorage.setItem(`realm-muted`,B_?`1`:`0`)}catch{}},Y(`#level`).onclick=()=>{Yh(`click`),g0()},Y(`#pause`).onclick=()=>{Yh(`click`),c0()};var Y1={goblin:[e(`Гоблин`,`Goblin`),e(`Идёт в строю. Пушка накрывает сразу нескольких.`,`Marches in formation. A cannon can hit several at once.`)],runner:[e(`Лис`,`Fox`),e(`Быстро бежит. Ледяная башня его замедлит.`,`Runs fast. Slow it down with Frost.`)],guard:[e(`Латник`,`Guard`),e(`Медленный и живучий. Нужен долгий обстрел.`,`Slow and tough. Focus your fire on it.`)],mage:[e(`Колдун`,`Mage`),e(`Быстро движется. Перекройте выход ударом по площади.`,`Moves fast. Cover the exit with area damage.`)],boss:[e(`Вожак`,`Boss`),e(`Огромный запас здоровья. Замедление действует меньше секунды.`,`Very high health. Slows last less than a second.`)]};function X1(){let t=Q.wave+Number(Q.phase===`ready`),n=$l(Q.level,t),r=n?`<div><b>`+n.name+` · `+n.start/60+`–`+n.end/60+` ${e(`с`,`s`)}</b> · `+n.description+`</div>`:``;return!Q.level.traits.length&&!n?``:`<div class="conditions">`+r+(Q.level.index>=90?`<b>${e(`Любой прорыв вожака уничтожит замок.`,`A single boss reaching the castle will destroy it.`)}</b>`:``)+Q.level.traits.map(t=>`<div><b>${bu[t][0]}</b> · ${t===`siege`&&Q.level.index>=90?e(`Вожак отнимает 20 жизней, остальные враги — на одну больше обычного`,`Bosses cost 20 lives. Other enemies cost one extra life`):bu[t][1]}</div>`).join(``)+`</div>`}Y(`#scout`).onclick=function(){Yh(`click`);let t=Q.wave+ +(Q.phase===`ready`),n=ju(Q.level,t),r=Object.keys(Y1).map(e=>[e,n.filter(t=>e===t).length]).filter(([,e])=>e).map(([n,r])=>{let[i,a]=Y1[n];return`<div class="unit"><img alt="" src="${X.portraitOf(n)}"><div><span>${i} × ${r}</span> · ${Mu(n,Q.level.index,t)} ${e(`ОЗ`,`HP`)}<small>${a}</small></div><div class="row">${vm}−${n===`boss`&&Q.level.index>=90?20:Q.traits.has(`siege`)?n===`boss`?10:Au[n][3]+1:Au[n][3]}</div></div>`}).join(``),i=Q.phase===`ready`;e0(`scout`,e(`Волна `,`Wave `)+t+e(` из `,` of `)+Q.level.waves,Q.level.name,(Q.rival?B0(Q.rival):``)+`<p>${e(`Врагов в волне ·`,`Enemies in this wave ·`)} `+n.length+`. ${e(`Справа указаны потери жизней при прорыве.`,`The number on the right shows how many lives each enemy costs if it gets through.`)}</p>`+r+X1(),[[i?e(`Начать волну`,`Start wave`):e(`Продолжить`,`Resume`),`play`,()=>{Z1(),i&&Y(`#launch`).click()},!0]])},q1(Y(`#launch`),e(`Нажмите на счётчик волны, чтобы изучить врагов`,`Tap the wave counter to scout enemies`));function Z1(){Q1(),o1()}function Q1(){rm(),Ug=!1,a_.classList.remove(`atHome`),$=``,Bg.banner(!1),a_.hidden=!0,t_.inert=!1,Jg.focus({preventScroll:!0})}function $1(){if($===`lords`)return R0();if($===`intro`)return u1(!0);if(!($===`ending`||Vg||Gg||$===`market`&&J.retryDebit?.reloadOnly)&&$!==`home`){if($===`preview`)return y0?Z1():x0(!0);if($===`promo`)return F1();if($===`market`&&J.retryDebit&&!J.android&&K_(e(`Сохранение приостановлено. Проверьте перевод в магазине.`,`Saving paused. Check your transfer in the shop.`),5500),$===`confirm`)return a0();if(Ug)return s0();$===`campaign`&&h0===`pause`||$===`mixer`||$===`atlas`||$===`help`||$===`market`&&Hg?c0():$===`campaign`&&[`won`,`lost`].includes(Q.phase)?E0():[`won`,`lost`].includes($)||Z1()}}function e0(e,t,n,r,i,a=!0){rm(),zg?.gameplay(!1),!Ug&&e!==`won`&&e!==`lost`&&J_(),$=e,a_.classList.toggle(`atHome`,e===`home`),Z_(),a_.hidden=!1,t_.inert=!0,o_.className=`panel dialog `+e;let o=i.map(([e,t,,n],r)=>`<button data-action="${r}" class="button ${n?`primary`:t===`training`?`training`:``}">${wm(t)}${e}</button>`).join(``),s=e===`won`||e===`lost`?`<div class="resultSummary">${r}</div><div class="resultActions">${o}</div>`:r+o;o_.innerHTML=(a?$g:``)+(e===`lost`?`<div class="fallenCrest">${bm}</div>`:``)+`<span class="kicker">${n}</span><h2 id="panelTitle">${t}</h2><div class="sheet">${s}</div>`,a&&(o_.querySelector(`.x`).onclick=$1),o_.querySelectorAll(`[data-action]`).forEach(e=>e.onclick=()=>{Yh(`click`),i[e.dataset.action][2]()}),o_.querySelector(`button`)?.focus({preventScroll:!0})}a_.onclick=e=>{e.target===a_&&$1()};var t0=[e(`Выбрать уровень`,`Select level`),`map`,g0],n0=[e(`Обучение`,`Training`),`training`,f1],r0=e(`Самостоятельный бой`,`Solo practice`),i0=()=>f1(!0),a0;function o0(t,n=!1){if(t1(t)){if(!um(Q))return i1(t,n);a0=n?u0:$===`campaign`?()=>g0(p0):c0,e0(`confirm`,n?e(`Начать обучение?`,`Start tutorial?`):e(`Начать заново?`,`Restart?`),Cu[t].name,`<p>${e(`Текущий бой и его монеты будут потеряны. Звёзды за пройденные уровни сохранятся.`,`You will lose the current battle and its coins. Stars earned on completed maps are safe.`)}</p>`,[[e(`Начать`,`Start`),`play`,()=>i1(t,n),!0],[e(`Отмена`,`Cancel`),`close`,a0]])}}function s0(){Ug=!0;let{level:t,wave:n}=Q,r=um(Q),{completed:i,total:a}=pm(H_,V_),o=n?e(`Волна `,`Wave `)+Math.min(n+Number(Q.phase===`ready`),t.waves)+e(` из `,` of `)+t.waves:e(`Карта `,`Map `)+(t.index+1),s=S_&&!r?e(`Защитите замок · 6 волн`,`Defend the castle · 6 waves`):o+` · `+t.name,c=r?e(`Продолжить бой`,`Resume battle`):i?e(`Продолжить`,`Continue`):e(`Играть`,`Play`);e0(`home`,`${e(`Стражи`,`Wardens of`)} <em>${e(`рубежа`,`the Frontier`)}</em>`,`${xm} <span>${e(`Карты`,`Maps`)} ${i} / 100</span> ${Cm} <span>${a} / 300</span>`,`<div class="homeSave" id="homeSave"></div>`+(zg.sdk?.vkEmbedded?`<div class="homeMap">${s}</div>`:``),[[zg.sdk?.vkEmbedded?c:`<span>${c}<small>${s}</small></span>`,`play`,Z1,!0],n0,[e(`Кампания`,`Campaign`),`map`,g0],[e(`Башни`,`Towers`),`tower`,x0],[e(`Профиль`,`Profile`),`person`,e1],Fg(J)?[Ig(J),`bag`,Q_]:[e(`Статистика`,`Stats`),`chart`,()=>g0(Q.level.chapter,!0)],[e(`Звук`,`Sound`),`sound`,l0],[e(`Как играть`,`How to play`),`help`,u0]],!1),Am(J)}function c0(){if(Z)return e0(`pause`,Z.solo?r0:e(`Обучение`,`Training`),Q.level.name,`<p>${Z.solo?e(`Защитите замок без потерь. Учебный бой не влияет на кампанию.`,`Keep all 20 lives. Practice does not affect the campaign.`):e(`Тренировка занимает одну волну. Ваш бой в кампании приостановлен.`,`Practise for one wave. Your campaign battle is paused.`)}</p>`,[[e(`Продолжить`,`Resume`),`play`,Z1,!0],[e(`Заново`,`Restart`),`restart`,Z.solo?i0:()=>f1(!1,Z.rival)],[e(`Выйти из обучения`,`Leave training`),`close`,p1]]);if(Ug)return s0();e0(`pause`,e(`Пауза`,`Paused`),Q.level.name,``,[[e(`Продолжить`,`Resume`),`play`,Z1,!0],...Wg()?[[e(`Главное меню`,`Main menu`),`home`,s0]]:[],[e(`Заново`,`Restart`),`restart`,()=>o0(Q.level.index)],t0,...Fg(J)?[[Ig(J),`bag`,Q_]]:[],[e(`Статистика`,`Stats`),`chart`,()=>g0(Q.level.chapter,!0)],[e(`Башни`,`Towers`),`tower`,x0],[e(`Звук и музыка`,`Audio settings`),`sound`,l0],[e(`Как играть`,`How to play`),`help`,u0],n0])}function l0(){let t=[[`music`,e(`Музыка`,`Music`)],[`effects`,e(`Звуки боя и меню`,`Battle and menu sounds`)]];e0(`mixer`,e(`Звук и музыка`,`Audio settings`),e(`Настройки`,`Settings`),t.map(([e,t])=>`<label class="mix">`+t+`<output id="`+e+`Val">`+Xh[e]+`%</output><input id="`+e+`" type="range" min="0" max="100" value="`+Xh[e]+`"></label>`).join(``)+`<button class="button" id="skipTrack" title="${e(`Следующая мелодия`,`Next track`)}">`+wm(`music`)+`<span></span></button><p>${e(`Клавиша M включает и выключает звук.`,`Press M to toggle sound.`)}</p>`,[[B_?e(`Включить звук`,`Unmute`):e(`Выключить звук`,`Mute`),B_?`muted`:`sound`,()=>{Y(`#sound`).click(),l0()}],[e(`Готово`,`Done`),`play`,c0,!0]]),Y(`#skipTrack span`).textContent=tg(Q)+e(` · Следующая`,` · Next`),Y(`#skipTrack`).onclick=()=>{Y(`#skipTrack span`).textContent=tg(Q,!0)+e(` · Следующая`,` · Next`)};for(let[e]of t){let t=Y(`#`+e);t.oninput=()=>{Zh(e,+t.value),Y(`#`+e+`Val`).textContent=t.value+`%`},t.onchange=()=>Yh(e===`effects`?`build`:`click`)}}function u0(){let n=!Ug&&n1();if(e0(`help`,e(`Как играть`,`How to play`),t,`
    <button id="practice" class="button primary">${wm(`training`)}${e(`Обучение · Одна волна`,`Training · One wave`)}</button>
    <button id="lordTraining" class="button">${xm}${e(`Владыки · Обучение`,`Lords · Training`)}</button>
    <button id="solo" class="button">${wm(`play`)}${r0}</button>
    <p>${e(`Пройдите шесть шагов с подсказками или защитите замок самостоятельно. Ваш бой в кампании и монеты сохранятся.`,`Follow six guided steps or defend the castle on your own. You keep your campaign battle and coins.`)}</p>
    ${n?`<button id="toggleHints" class="button" aria-pressed="${S_}">${e(`Подсказки в этом бою`,`Hints in this battle`)}<b></b></button>`:``}
    <button id="tutorial" class="button">${wm(`restart`)}${e(`Уровень 1 с подсказками`,`Level 1 with hints`)}</button>
    <p><b>${e(`Защитите замок.`,`Defend the castle.`)}</b> ${e(`Враги идут из фиолетового портала. Каждый прорыв отнимает жизни. На картах 91–100 вожак разрушит замок с первой попытки.`,`Enemies emerge from the purple portal. Each one that gets through costs lives. On maps 91–100, a single boss can destroy the castle.`)}</p>
    <p><b>${e(`Поставьте башню.`,`Build a tower.`)}</b> ${e(`Нажмите на + и выберите башню. Она стреляет сама. На повороте под огнём могут оказаться сразу два участка дороги. Коснитесь башни, чтобы увидеть радиус стрельбы, улучшить её или продать за 70% вложенной суммы.`,`Tap a + and pick a tower. It fires automatically. A tower near a bend can cover two stretches of road. Tap the tower to see its range, upgrade it or sell it for 70% of your investment.`)}</p>
    <p><b>${e(`Запустите первую волну.`,`Start the first wave.`)}</b> ${e(`Следующие начнутся сами через 7 секунд. «Авто» пропускает ожидание. Меню останавливает таймер.`,`Each new wave begins after 7 seconds. Tap Auto to skip the wait. Opening a menu stops the timer.`)}</p>
    <p><b>${e(`Разведка.`,`Scout ahead.`)}</b> ${e(`Нажмите на счётчик волн, чтобы узнать о врагах и событиях. Отключённые башни восстановятся сами.`,`Tap the wave counter to see enemies and events. Disabled towers recover automatically.`)}</p>
    <p><b>${e(`Метеорит`,`Meteor`)}</b> ${e(`падает с задержкой. Цельтесь на шаг вперёд. Перезарядка занимает 24 секунды боя, при затмении — 32.`,`takes time to land. Aim ahead of the group. It recharges in 24 seconds of battle, or 32 during an eclipse.`)}</p>
    <p><b>${e(`Победа`,`Victory`)}</b> ${e(`открывает следующую карту. Сохраните 20 жизней для трёх звёзд или хотя бы 10 для двух.`,`unlocks the next map. Keep all 20 lives for three stars, or at least 10 for two.`)}</p>
    <p><b>${e(`Новые башни и улучшения.`,`Unlock towers and upgrades.`)}</b> ${e(`Открытые башни стоят первыми. Листайте наборы стрелками или проведите по ним вбок. Число у замка показывает, сколько карт нужно пройти. Нажмите на закрытую башню для просмотра. На третьем уровне выберите одну из двух специализаций.`,`Unlocked towers come first. Swipe the tray or use the arrows to browse. Each lock shows how many maps you must clear. Tap a locked tower to preview it. At level three, choose one of two specializations.`)}</p>
    <p>1–9, 0, −, =, Shift + 1–8 · ${e(`Башни &nbsp; Q · Метеорит`,`Towers &nbsp; Q · Meteor`)}<br>${e(`Пробел · Начать волну / Пауза`,`Space · Start wave / Pause`)}<br>F · ${e(`Скорость &nbsp; M · Звук`,`Speed &nbsp; M · Sound`)}</p>
    ${Wg()?`<p id="gameSupport">${e(`Вернуться в главное меню можно через паузу.`,`Return to the main menu from the pause screen.`)}</p>`:``}`,[[e(`Назад`,`Back`),`play`,c0,!0]]),Y(`#practice`).onclick=()=>f1(),Y(`#lordTraining`).onclick=()=>V0(Q.rival??Rl[0],u0),Y(`#solo`).onclick=i0,n){let t=Y(`#toggleHints`),n=()=>{t.setAttribute(`aria-pressed`,String(S_)),t.querySelector(`b`).textContent=S_?e(`Вкл`,`On`):e(`Выкл`,`Off`)};n(),t.onclick=()=>{S_=!S_,_1(S_?`replay`:`closed`),A1(),n()}}Y(`#tutorial`).onclick=()=>o0(0,!0),Wg()&&J.contact&&Y(`#gameSupport`).append(e(` Поддержка игры · `,` Game support · `)+J.contact)}function d0(t,n=!1){let r=e(`Звёзды · `,`Stars · `)+t+e(` из 3`,` of 3`)+(n?e(`. Одна за победу, две за 10 жизней, три за 20.`,`. One for victory, two for 10 lives, three for 20.`):``),i=n&&[e(`Победа`,`Victory`),e(`10+ жизней`,`10+ lives`),e(`20 жизней`,`20 lives`)];return`<div class="stars" role="img" aria-label="${r}">${[1,2,3].map(e=>{let r=e<=t?Cm:Cm.replace(`<svg`,`<svg class="dim"`);return n?`<span class="${e<=t?`earned`:``}">${r}<small>${i[e-1]}</small></span>`:r}).join(``)}</div>`}function f0(e){let[t,n,r]=[[`#9dcf4d`,`#35965a`,`#18663e`],[`#e7b852`,`#b16d32`,`#7c4729`],[`#d9ecf8`,`#70a3c5`,`#427696`],[`#eeb2ba`,`#bd627f`,`#993764`],[`#67adb0`,`#4e5b93`,`#303566`],[`#ffe6ac`,`#db8053`,`#218586`],[`#6dddb7`,`#296679`,`#21794b`],[`#ed905a`,`#93412e`,`#651f2c`],[`#b39de5`,`#694c8d`,`#422c77`],[`#c15f6c`,`#561832`,`#301441`]][e.theme],i=e.index+382,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296,o=e.path.map(t=>t.map(t=>t/e.scale)),s=mu(o),c=[];for(let e=0;e<=s.len;e+=.26){let[t,n]=s.at(e);c.push(Math.round((t+13)*6)+`,`+Math.round((n+7)*6))}let l=``;for(let e=0;e<91;e++){let t=a()*26-13,i=a()*14-7;if(s.distance(t,i)<1.65||Math.abs(i)<5&&Math.abs(t)<10&&a()<.63)continue;let o=(.4+a()*.68).toFixed(1);l+=`<path transform="translate(${Math.round((t+13)*6)} ${Math.round((i+7)*6)})scale(${o})" fill="${e%2?n:r}" d="M-5 3l3-5h-2l4-7 4 7H2l3 5z"/>`}let[[u,d]]=o,[f,p]=o.at(-1),m=e.index===8?28:124;return`<svg class="mini" viewBox="0 0 156 84" preserveAspectRatio="none">
    <defs><radialGradient id="meadow${e.index}" r=".72"><stop stop-color="${t}"/><stop offset="1" stop-color="${n}"/></radialGradient></defs>
    <rect width="156" height="84" fill="url(#meadow${e.index})"/>
    <path d="M${m} -5c-18 36 16 50 0 95" stroke="#36bee2" stroke-width="8" fill="none"/>
    ${l}
    <polyline points="${c.join(` `)}" stroke="#ab713c" stroke-linecap="round" stroke-linejoin="round" stroke-width="12" fill="none"/>
    <polyline points="${c.join(` `)}" stroke="#ffda90" stroke-linecap="round" stroke-linejoin="round" stroke-width="9" fill="none"/>
    <g transform="translate(${(u+13)*6} ${(d+7)*6})"><circle r="7" fill="#8635c9" stroke="#4a235b" stroke-width="3"/><circle r="4" fill="#451065" stroke="#ec98ff" stroke-width="2"/></g>
    <g transform="translate(${(f+13)*6} ${(p+7)*6})"><path fill="#ffe8b7" stroke="#623f42" stroke-width="1.5" d="M-9 5V-6h4v3h2v-6h6v6h2v-3h4v11Z"/>
    <path fill="#1958bf" d="M-5-8l5-8 5 8ZM-11-5l4-7 4 7ZM3-5l4-7 4 7Z"/><path fill="#654552" d="M-2 5V2a2 2 0 0 1 4 0v3Z"/></g>
  </svg>`}var p0=0,m0=!1,h0=``;function g0(t=Q.level.chapter,n=!1){[`campaign`,`confirm`,`lords`].includes($)||(h0=$),p0=Math.max(0,Math.min(9,t)),m0=n;let r=pm(H_,V_),i=Cu.slice(p0*10,p0*10+10),a=cm(V_),o=`<div class="booknav">
   <button data-turn="-1" aria-label="${e(`Предыдущая глава`,`Previous chapter`)}" ${p0?``:`disabled`}>${wm(`down`)}</button>
   <button id="chapter" aria-expanded="false">${e(`Глава`,`Chapter`)} ${p0+1} · ${vu[p0]} ${wm(`down`)}</button>
   <button data-turn="1" aria-label="${e(`Следующая глава`,`Next chapter`)}" ${p0<9?``:`disabled`}>${wm(`down`)}</button></div>
   <div id="chapters" hidden>${vu.map((e,t)=>`<button data-chapter="${t}" class="${t===p0?`active`:``}">${t+1}. ${e}</button>`).join(``)}</div>`,s=`<div class="booktabs"><button id="mapTab" class="${n?``:`active`}">${wm(`map`)} ${e(`Карты`,`Maps`)}</button><button id="statsTab" class="${n?`active`:``}">${wm(`chart`)} ${e(`Статистика`,`Stats`)}</button></div>`,c=n?``:i.map(t=>{let n=t.index,r=t1(n);return`<button data-lvl="${n}" ${r?``:`disabled`} aria-label="${n+1}. ${t.name}${r?``:e(`, закрыто`,`, locked`)}" class="${n===Q.level.index?`current`:``} ${a===n&&!V_[n]?`next`:``}">
    ${f0(t)}${zl(n)?Vm(zl(n),H_[n]?.sigil):``}<small>${n+1}</small>${r?``:wm(`lock`)}<span>${t.name}</span>${d0(V_[n]||0)}</button>`}).join(``),l=n?i.map(e=>{let t=H_[e.index]||{};return`<tr><td>${e.index+1}. ${e.name}</td><td>${V_[e.index]||`–`}</td><td>${t.wins||0}/${t.defeats||0}</td><td>${t.wave||`–`}</td><td>${t.kills||0}</td><td>${t.lives||`–`}</td><td>${mm(t.best)}</td></tr>`}).join(``):``,u=`<div class="metrics">${[[e(`Победы`,`Wins`),r.wins],[e(`Поражения`,`Losses`),r.defeats],[e(`Без бонусов`,`No bonuses`),r.clean],[e(`Враги`,`Enemies`),r.kills],[e(`Постройки`,`Towers built`),r.builds],[e(`Метеориты`,`Meteors`),r.casts]].map(([e,t])=>`<div><strong>${t}</strong>${e}</div>`).join(``)}</div>
     <div class="ledgertable"><table><thead><tr><th>${e(`Карта`,`Map`)}</th><th>${Cm}</th><th>${e(`В/П`,`W/L`)}</th><th>${e(`Волна`,`Wave`)}</th><th>${e(`Враги`,`Enemies`)}</th><th>${vm}</th><th>${e(`Время`,`Time`)}</th></tr></thead><tbody>${l}</tbody></table></div>
     <p>${e(`В/П — победы и поражения. Для каждой карты показаны лучшая волна, максимум жизней при победе и лучшее время.`,`W/L means wins and losses. Each map shows the highest wave reached, the most lives left in a win and your fastest time.`)}</p>`,d=`<div class="bookfoot"><button id="lordBook">${e(`Владыки`,`Lords`)} · ${z0()}/20</button>${r.completed===100?e(`Все карты пройдены!`,`All maps cleared!`):`<button id="frontier">${e(`К уровню`,`Go to level`)} ${a+1} · ${Cu[a].name}</button>`}</div>`;e0(`campaign`,e(`Кампания`,`Campaign`),`${e(`Карты`,`Maps`)} ${r.completed}/100 · ${e(`Звёзды`,`Stars`)} ${r.total}/300`,s+o+(n?u:`<div class="levels">`+c+`</div>`)+d,[]),Y(`#lordBook`).onclick=()=>V0(Rl[p0*2],()=>g0(p0,m0)),Y(`#chapter`).onclick=()=>{Y(`#chapters`).hidden=!Y(`#chapters`).hidden,Y(`#chapter`).setAttribute(`aria-expanded`,String(!Y(`#chapters`).hidden))},Y(`#mapTab`).onclick=()=>g0(p0,!1),Y(`#statsTab`).onclick=()=>g0(p0,!0),Y(`#frontier`)&&(Y(`#frontier`).onclick=()=>{a===Q.level.index&&![`won`,`lost`].includes(Q.phase)?Z1():o0(a)}),o_.querySelectorAll(`[data-turn]`).forEach(e=>e.onclick=()=>g0(p0+Number(e.dataset.turn),m0)),o_.querySelectorAll(`[data-chapter]`).forEach(e=>e.onclick=()=>g0(+e.dataset.chapter,m0)),o_.querySelectorAll(`[data-lvl]`).forEach(e=>e.onclick=()=>{Yh(`click`);let t=+e.dataset.lvl;t===Q.level.index&&![`won`,`lost`].includes(Q.phase)?Z1():o0(t)})}function _0(e){let t=e%100>=11&&e%100<=14?`карт`:e%10==1?`карту`:e%10>=2&&e%10<=4?`карты`:`карт`;return e+` `+t}var v0=0,y0=!1,b0=[`I`,`II`,`III`];function x0(t=!1){let r=Eu.filter(e=>Q.rank(e)>0).length;t!==!0&&(v0=0);let a=i.map(t=>{let r=wu[t],i=Q.rank(t);return`<article>
      <div class="miniature" aria-hidden="true"><img alt="" src="${X.towerIcon(t)}"><span>${wm(`play`)} 3D</span></div>
      <div><h3>${r.name} ${Yg(Q.price(t))}</h3><p>${r.desc}</p>
      <small class="access">${i===0?wm(`lock`)+e(` Пройдите `,` Clear `)+_0(n[t][0]):i===3?e(`Все уровни доступны`,`All levels unlocked`):e(`Уровень `,`Level `)+b0[i-1]+` · `+b0[i]+e(` за `,` after `)+_0(n[t][i])}</small>
      <small>${Tu[t].map(([e])=>e).join(` / `)}</small></div>
      <button data-preview="${t}" aria-label="${e(`Смотреть в бою ·`,`See in action ·`)} ${r.name}"></button></article>`}).join(``);e0(`atlas`,e(`Башни`,`Towers`),e(`Открыто `,`Unlocked `)+r+e(` из `,` of `)+Eu.length,`<p>${e(`Пройдено карт ·`,`Maps cleared ·`)} ${Q.clears} ${e(`из 100. Выберите башню, чтобы увидеть её в бою.`,`of 100. Pick a tower to see it in action.`)}</p><section>${a}</section>`,[[e(`Назад`,`Back`),`play`,c0,!0]]);let o=o_.querySelector(`.sheet`);o.scrollTop=v0;for(let e of o.querySelectorAll(`[data-preview]`))e.onclick=()=>{v0=o.scrollTop,S0(e.dataset.preview)}}function S0(t,r=1,a=!1){y0=a;let o=Q.rank(t),s=wu[t],c=[...b0,...Tu[t].map(([e])=>e)];e0(`preview`,s.name,e(`Башни · `,`Towers · `)+(i.indexOf(t)+1)+` / `+i.length,`<div class="theatre" style="--glow:${s.color}"></div>
    <div class="ranks">${c.map((e,t)=>`<button data-stage="${t+1}">${e}</button>`).join(``)}</div>
    <div class="stageInfo"></div>
    <div class="browse"><button aria-label="${e(`Предыдущая башня`,`Previous tower`)}">‹</button>
    <button class="button" id="allTowers">${wm(`tower`)}${e(`Все башни`,`All towers`)}</button>
    <button aria-label="${e(`Следующая башня`,`Next tower`)}">›</button></div>`,[]);let l=o_.querySelectorAll(`[data-stage]`),u=i=>{let a=Math.min(i,3),c=i-a,u=Tu[t][c-1],d=Du(t,a,c),f=n[t][a-1],p=o>=a?e(`Доступно`,`Available`):wm(`lock`)+` `+e(`Пройдено карт`,`Maps cleared`)+` · `+Q.clears+` / `+f;o_.querySelector(`.stageInfo`).innerHTML=`<div class="stageStats"><span>${p}</span><span>${e(`Урон`,`Damage`)} <b>${d.damage}</b></span><span>${e(`Радиус`,`Range`)} <b>${d.range.toFixed(1).replace(`.`,e(`,`,`.`))}</b></span></div>
      <p>${u?`<b>`+u[0]+`</b> · `+u[1]:s.desc}</p>`;for(let e of l)e.setAttribute(`aria-pressed`,String(+e.dataset.stage===i));im(o_.querySelector(`.theatre`),t,a,c),r=i};for(let e of l)e.onclick=()=>u(+e.dataset.stage);let d=e=>S0(i[(i.indexOf(t)+e+i.length)%i.length],r,a);o_.querySelector(`.browse button:first-child`).onclick=()=>d(-1),o_.querySelector(`.browse button:last-child`).onclick=()=>d(1),Y(`#allTowers`).onclick=()=>x0(!a),u(r)}async function C0(e,t){if(Gg)return;Gg=!0;let n;try{if(zg.sdk?.vkEmbedded&&!t)return;zg.sdk?.vkEmbedded&&(n=document.createElement(`div`),n.id=`vkTransition`,n.setAttribute(`role`,`status`),n.textContent=`Загружаем…`,document.body.append(n),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)))),await Bg.interstitial()}finally{n?.remove(),Gg=!1,J.active&&e()}}function w0(){if(I_=-1,L_=null,A1(),Y(`#toast`).hidden=!0,zg.gameplay(!1),!Z&&!Q.recorded){let e=Q.clears;Q.newBest=fm(H_,V_,Q),j1(),Q.clears>e&&!Q.allTowers&&(Q.unlockMessage=a(Q.clears).map(({type:e,rank:t})=>wu[e].name+` `+[``,`I`,`II`,`III`][t]).join(` · `)),J_(!0)}Q.phase===`won`&&k_||T0()}function T0(){if(Q.phase===`won`&&Yh(`win`),j_.matches)return E0();$=`ending`,t_.inert=!0;let e=Q.phase===`lost`;t_.classList.add(e?`falling`:`celebrating`),X.startEnding(e),e&&Yh(`collapse`)}function E0(e=!1){let t=Q.phase===`won`,n=Q.level.index,r=am(Q.lives),i=t?d0(r,!0):``;Z?k0(t,i):j0(t,n,i),e&&o_.classList.add(`reveal`)}function D0(){let t=Q.newBest?e(`Рекорд`,`Best time`):e(`Время`,`Time`),n=Q.phase===`lost`;return`<div class="resultStats">
    <div><small>${n?e(`Монеты`,`Coins left`):e(`Жизни`,`Lives`)}</small><b>${n?_m+Q.gold:vm+Q.lives+`/20`}</b></div>
    <div><small>${e(`Побеждено`,`Defeated`)}</small><b>${ym}${Q.kills}</b></div>
    <div class="${Q.newBest?`best`:``}"><small>${t}</small><b>${wm(`clock`)}${mm(Q.frames)}</b></div>
  </div>`}function O0(){let{type:t,tip:n}=Q.breach;return`<div class="defeatAdvice">
    <img alt="" src="${X.portraitOf(t)}">
    <b>${e(`Последний прорыв`,`Last breach`)} · ${Y1[t][0]}</b>
    <p>${n}</p>
  </div>`}function k0(t,n){let r=[Z.home?e(`Главное меню`,`Main menu`):e(`Вернуться к игре`,`Back to game`),Z.home?`home`:`close`,p1],i=[e(`Повторить обучение`,`Repeat training`),`restart`,()=>f1(!1,Z.rival)],a=[e(`Владыки · Обучение`,`Lords · Training`),`training`,()=>V0(Z.rival||Rl[0],E0)];if(Z.rival)return a[3]=!0,e0(t?`won`:`lost`,e(`Оберег освоен!`,`Ward mastered!`),Z.rival.name,n+`<p>`+Z.rival.tip+`</p><p>`+e(`В кампании прерывайте атаки, чтобы получить по 25 монет. Учебные награды не сохраняются.`,`Block attacks in the campaign for 25 gold each. Training rewards are temporary.`)+`</p>`,[a,i,r],!1);let o=Q.lives===20,s=Z.solo?o?e(`Без потерь!`,`Flawless defence!`):e(`Замок выстоял`,`Castle defended`):e(`Обучение пройдено!`,`Training complete!`),c=Z.solo?D0()+`<p>${Fm(Q,Z.bossEscaped)}</p>`:`<p>${e(`Готовы защитить замок сами? В следующем бою у вас 220 монет и ни одной готовой башни.`,`Ready to defend the castle on your own? Start with 220 coins and no towers.`)}</p>`,l=[e(`Ещё попытка`,`Try again`),`restart`,i0],u=Z.solo?o?[r,l,i]:[l,i,r]:[[r0,`play`,i0],i,r];Z.solo||u.push(a),u[0][3]=!0,e0(t?`won`:`lost`,t?s:e(`Замок пал`,`Castle lost`),Z.solo?r0:e(`Учебный бой`,`Training battle`),t?n+c+`<p class="practiceNote">${e(`Учебные звёзды не идут в зачёт кампании.`,`Training stars do not count towards the campaign.`)}</p>`:D0()+O0(),u,!1)}function A0(){let t=V_[Q.level.index],n=am(Q.lives);if(n<t)return t===3?e(`Рекорд сохранён · 3 из 3 звёзд`,`Best kept · 3 of 3 stars`):e(`Рекорд · 2 из 3. Сохраните все 20 жизней для третьей звезды.`,`Best · 2 of 3. Keep all 20 lives for the third star.`);if(n===3)return``;let r=(n===1?10:20)-Q.lives;return e(`До ${n===1?`второй`:`третьей`} звезды не хватило ${r} ${r===1?`жизни`:`жизней`}.`,`Keep ${r} more ${r===1?`life`:`lives`} for the ${n===1?`second`:`third`} star.`)}function j0(t,n,r){let i=t&&A0(),a=[[e(`Повторить`,`Retry`),`restart`,()=>i1(n),!t],t0];Wg()&&a.push([e(`Главное меню`,`Main menu`),`home`,()=>{r1(t?cm(V_):n),s0()}]),t&&n<Cu.length-1&&a.unshift([e(`Следующий уровень`,`Next level`),`play`,()=>i1(n+1),!0]),e0(t?`won`:`lost`,t?e(`Победа!`,`Victory!`):e(`Замок пал`,`Castle lost`),Q.level.name+` · `+e(`Волна `,`Wave `)+Q.wave+`/`+Q.level.waves,r+D0()+(t?``:O0())+(Q.newSigil?`<p class="newSeal">${Vm(Q.rival,!0)}${e(`Новая печать`,`New seal`)} · ${Q.rival.name} · ${z0()}/20</p>`:``)+(i?`<p class="starTip">${i}</p>`:``)+(Q.unlockMessage?`<p class="reward">${e(`Открыто ·`,`Unlocked ·`)} `+Q.unlockMessage+`</p>`:``)+(t&&n<99?`<p>${e(`Дальше ·`,`Next ·`)} ${n+2}. ${Cu[n+1].name}</p>`:``)+(t&&Cu.every((e,t)=>V_[t])?`<p><b>${e(`Вся кампания пройдена!`,`Campaign complete!`)}</b></p>`:``),a.map(([e,t,n,r])=>[e,t,()=>C0(n,t===`play`||t===`restart`),r]),!1)}window.addEventListener(`keydown`,e=>{if(!Q||Rg||Gg||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;if($===`intro`){[`Escape`,`Space`,`Enter`].includes(e.code)&&(e.preventDefault(),u1(!0));return}if(e.target instanceof HTMLInputElement&&e.code!==`Escape`||e.code===`Space`&&e.target instanceof HTMLButtonElement&&$&&!e.target.classList.contains(`x`))return;if(e.code===`Space`&&e.preventDefault(),$){(e.code===`Escape`||e.code===`Space`&&$===`pause`)&&$1();return}if(e.code===`Escape`)return P_||F_>=0||R_?A1():c0();if(e.code===`ArrowLeft`||e.code===`ArrowRight`)return e.preventDefault(),B1(e.code===`ArrowLeft`?-1:1);if(e.code===`Space`)return Q.phase===`ready`?Y(`#launch`).click():c0();let t=/^Digit[0-9]$/.test(e.code)?e.code.slice(-1):e.code===`Minus`?`-`:e.code===`Equal`?`=`:null;t&&V1(Eu[e.shiftKey&&/^[1-8]$/.test(t)?11+Number(t):Zg.indexOf(t)]);let n={KeyE:`#ward`,KeyQ:`#spell`,KeyM:`#sound`,KeyF:`#speed`,KeyP:`#pause`}[e.code];n&&Y(n).click()});var M0=performance.now(),N0=M0;async function P0(){zg=await lg(e=>{Rg=e,Jh(!B_&&!Rg),e&&J_(!0),M0=performance.now()});let e=zg.sdk;Bg=Mg(e?.adv,zg.block,{interstitials:![`yandex`,`yandex-ads`,`yandex-server`].includes(`production`)}),e?.vkEmbedded&&(e.closeProfile=()=>{Bg.setDisabled(!0),zg.block(`deleted`,!0)}),J=new kg(e,!1),e?.EVENTS?.ACCOUNT_SELECTION_DIALOG_OPENED&&e.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED&&(e.on(e.EVENTS.ACCOUNT_SELECTION_DIALOG_OPENED,()=>{J.active=!1,Bg.setDisabled(!0),zg.block(`selection`,!0)}),e.on(e.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED,()=>location.reload()));let t=await J.open();if(Om(J,W_,t),!J.active)return;let n=null;if(J.storageKey){let e;try{e=JSON.parse(localStorage.getItem(J.storageKey)),J.serverProfile&&t&&e&&e.serverRevision<J.revision&&(e.time=0),J.serverProfile||e||t||localStorage.getItem(`guardians-imported`)||(e={stars:V_,records:H_,battle:W_(qg)}),localStorage.setItem(`guardians-imported`,`1`)}catch{}J.baseTime=e?.unverified?e.baseTime:e?.time||0;let r=Og(e,t);V_=r.stars,H_=r.records,n=yg(r.battle,k1)}else n=yg(W_(qg),k1);C_=`realm-tutorial-`+(J.storageKey||`local`),w_=W_(C_),X_(),e?.onOffersReady?.(X_),n&&!t1(n.level.index)&&(n=null),r1(n?.level.index??cm(V_),n),Am(J),setInterval(()=>Am(J),1e3),window.onresize=()=>{F0=!0},await document.fonts.ready,X.input={chosen:P_,pad:F_,focus:R_,hover:I_,aim:L_},Wg()?s0():n?.wave&&c0();let r=zg.sdk?.environment?.referrer;if(Q.sale&&r?.type===`promo`&&r.intent===`new_year_2026`&&($===`pause`&&(P1=!0),I1()),J.web&&location.hash===`#towers`&&x0(),J.web&&location.hash===`#shop`&&Q_(),J.web&&location.hash.startsWith(`#tower-`)){let e=location.hash.slice(7);Eu.includes(e)&&S0(e,4,!1)}J.web&&J.result&&Y(`#playerBtn`).click(),J.web&&J.returning&&J.checkout&&(Q_(),$_(`webRestore`)),o1(),X.draw(0),Y(`#boot`).remove(),zg.ready(),zg.gameplay(!$),M0=performance.now(),requestAnimationFrame(L0)}var F0=!1,I0=()=>M_()&&!T_?.running;function L0(t){requestAnimationFrame(L0),F0&&(F0=!1,Z_(),X.resize(),y1(),R_&&U1(!0),Rg&&X.dirty&&X.input&&X.draw(0));let n=Math.max(0,Math.min((t-M0)/1e3,.25));if(M0=t,Rg)return;if(t>=M1&&(M1=t+500,N1()),cg(Q,$),$===`mixer`){let t=tg(Q)+e(` · Следующая`,` · Next`);Y(`#skipTrack span`).textContent!==t&&(Y(`#skipTrack span`).textContent=t)}if(zg.gameplay(!$),$===`intro`){let e=X.intro.pose;X.draw(n);let{age:t,duration:r,pose:i,boss:a,fall:o}=X.intro;a?(!e?.impact&&i.impact>0&&Yh(o?`bossShatter`:`bossLanding`),n_.style.setProperty(`--title`,i.title)):(!e||e.arrival<0)&&i.arrival>=0&&navigator.userActivation?.hasBeenActive&&Yh(`arrival`),i_.style.transform=`scaleX(${Math.min(1,t/r)})`,n_.style.setProperty(`--veil`,a?i.focus:1-i.retreat),t>=r&&u1(!1);return}if($===`ending`){let e=Q.phase===`won`;e&&xf(X.ending.age,n,Yh),X.draw(n),X.ending.age>=(e?bf:1.65)&&E0(!0);return}if($){X.dirty&&X.input&&X.draw(0);return}let r=n*(Q.phase===`wave`&&!Q.duel?.warning?N_:1);for(U_+=r;U_>=1/60&&!$&&!I0();)Q.phase===`ready`?Q.countdown():Q.update(1/60),U_-=1/60,k_&&=(c1(k_),null),O_&&=(!$&&Q.phase===`wave`&&O_.hp>0&&s1(O_),null);I0()&&(U_=0),D1(),T_?.aim&&y1(),X.input={chosen:P_,pad:F_,focus:R_,hover:I_,aim:L_},X.draw($===`ending`||$===`intro`?0:$||I0()?n:r),!$&&!Z&&Q.wave&&t-N0>=2e3&&(J_(),N0=t)}P0().catch(t=>{let n=Y(`#boot`);if(!n)throw t;n.querySelector(`span`).textContent=e(`Не удалось открыть игру. Проверьте соединение и повторите попытку.`,`Could not start the game. Check your connection and try again.`);let r=document.createElement(`button`);r.className=`button primary`,r.textContent=e(`Повторить`,`Retry`),r.onclick=()=>location.reload(),n.querySelector(`i`)?.replaceWith(r)});var R0;function z0(){return Rl.filter(e=>H_[e.map-1]?.sigil).length}function B0(t){return`<div class="lordInfo" style="--ink:${t.color};--metal:${t.metal}">
    <img alt="" src="${X.portraitOf(`boss`,t)}">
    <div><small>${e(`Карта`,`Map`)} ${t.map} · ${e(`Последняя волна`,`Final wave`)}</small>
    <h3>${t.name}</h3>
    <b>${t.skill}</b> · ${t.effect}</div>
    <div class="lordTip">${t.tip}</div>
    </div>`}function V0(t,n){R0=n;let r=Rl.map(n=>{let r=H_[n.map-1]?.sigil,i=n.map+` · `+n.name+(r?e(` · Печать получена`,` · Seal earned`):``);return`<button data-lord="${n.index}" aria-label="${i}" title="${i}" aria-pressed="${t===n}">
      ${Vm(n,r)}<small>${n.map}</small></button>`}).join(``);e0(`lords`,e(`Владыки рубежа`,`Lords of the realm`),e(`Коллекция печатей`,`Seals collected`)+` · `+z0()+`/20`,`<div class="lordGrid">${r}</div><div id="lordDetail">${B0(t)}</div>
     <p>${e(`Нажмите «Оберег» или E за 3 секунды до удара. Отражение даёт 25 монет, гибель владыки ещё `,`Tap Ward or E in the 3s before impact. A block earns 25 gold, defeating the lord adds `)}75${e(` к награде. Победите его и выиграйте карту, чтобы получить печать.`,` to the bounty. Defeat the lord and win the map for its seal.`)}</p>`,[[e(`Тренироваться`,`Practise`),`training`,()=>f1(!1,t),!0],[e(`Назад`,`Back`),`close`,n]]);for(let e of o_.querySelectorAll(`[data-lord]`))e.onclick=()=>{t=Rl[e.dataset.lord],o_.querySelector(`[aria-pressed="true"]`).setAttribute(`aria-pressed`,`false`),e.setAttribute(`aria-pressed`,`true`),Y(`#lordDetail`).innerHTML=B0(t),Yh(`click`)}}