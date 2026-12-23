/* Dealing out a crowd: everyone gets their own pose, clothes and face, and nothing is dealt too often. */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255)**1.6);
const SKINS=['#eec6a8','#ecbd98','#e0a67c','#d29a70','#b87a50','#94593a','#6f4029','#4d2c1e','#e8b896'].map(hex);
const HAIRS=['#1d1512','#1d1512','#3a2417','#5d3a20','#8a5526','#b8752c','#d9b25a','#a03f1c','#777475','#a9a6a4','#2b1a2a'].map(hex);
const WHITE=[.95,.94,.92];
/* poses: hands, feet, hips, lean. A standing hip is .94 high; feet are on 0. */
const POSES={
 stand:{},hips:{hL:[-.21,1.02,.06],hR:[.21,1.02,.06]},walk:{hL:[-.24,.98,.26],hR:[.24,.94,-.16],fL:[-.09,.02,-.26],fR:[.09,0,.26],py:.92},
 run:{hL:[-.26,1.22,.34],hR:[.26,1.06,-.26],fL:[-.08,.38,-.44],fR:[.09,.02,.36],py:.90,pitch:.28},
 wave:{hR:[.42,1.92,.10]},cheer:{hL:[-.38,1.94,.05],hR:[.38,1.94,.05]},point:{hR:[.50,1.50,.42]},pointup:{hR:[.34,1.98,.38],hp:-.35},
 sit:{py:.16,fL:[-.16,0,.66],fR:[.16,0,.62],hL:[-.32,.05,-.10],hR:[.18,.42,.42],pitch:-.12},knees:{py:.15,fL:[-.12,0,.42],fR:[.12,0,.42],hL:[-.05,.42,.42],hR:[.05,.42,.42]},
 crouch:{py:.42,fL:[-.15,0,.10],fR:[.16,0,.02],hL:[-.16,.42,.46],hR:[.16,.42,.46],pitch:.35},kneel:{py:.50,fL:[-.12,.02,-.42],fR:[.14,0,.32],hR:[.12,.72,.48],hL:[-.16,.62,.40],pitch:.2},
 dance1:{hL:[-.52,1.78,.05],hR:[.12,1.12,.30],fR:[.30,.34,.20],roll:.12},dance2:{hL:[-.55,1.38,.10],hR:[.55,1.70,.0],fL:[-.36,.05,.05],roll:-.14},kick:{hL:[-.48,1.50,.15],hR:[.45,1.30,-.20],fR:[.10,.62,.66],pitch:-.16},
 bow:{pitch:1.05,hL:[-.12,.86,.62],hR:[.30,1.06,-.10],hp:.2},think:{hR:[.05,1.36,.24],hL:[.12,1.10,.24]},cross:{hL:[.16,1.22,.26],hR:[-.16,1.18,.27]},shrug:{hL:[-.46,1.32,.22],hR:[.46,1.32,.22]},
 head:{hL:[-.20,1.80,.05],hR:[.20,1.80,.05]},shade:{hR:[.10,1.72,.20]},reach:{hL:[-.10,1.96,.32],hR:[.16,2.02,.30],fL:[-.09,.06,0],fR:[.09,.06,0],hp:-.4},push:{hL:[-.16,1.26,.56],hR:[.16,1.26,.56],pitch:.42,fL:[-.10,0,-.52],fR:[.10,0,.02],py:.86},
 stretch:{hL:[-.40,1.98,-.06],hR:[.06,1.02,.12],roll:.30},slump:{pitch:.42,hL:[-.20,.80,.30],hR:[.20,.80,.30],hp:.5},lie:{py:.14,pitch:-1.42,fL:[-.10,.02,.88],fR:[.12,.02,.84],hL:[-.34,.06,-.30],hR:[.05,.32,-.26]},
 hand:{py:1.05,pitch:3.02,hL:[-.24,.05,.02],hR:[.24,.05,.02],fL:[-.10,1.88,.05],fR:[.12,1.80,.22]},jump:{py:1.28,fL:[-.24,.62,-.18],fR:[.24,.60,-.14],hL:[-.46,2.20,.05],hR:[.46,2.20,.05]},
 pull:{pitch:-.52,py:.80,fL:[-.10,0,.48],fR:[.12,0,.22],hL:[-.07,1.10,.44],hR:[.07,1.10,.62]},cart:{roll:1.5,py:.95,hL:[-1.0,.10,.0],hR:[-.62,1.62,.1],fL:[.40,.42,0],fR:[.62,1.62,0]}};
/* what a prop does to the arms, and what it can sensibly be dealt with */
const PROPS={1:{hR:[.27,.96,.08]},2:{hL:[-.24,1.92,.02],hR:[.24,1.92,.02]},3:{hL:[-.16,1.20,.36],hR:[.16,1.20,.36],hp:.35},4:{hL:[.38,1.26,.20],hR:[-.06,1.10,.30]},5:{hR:[.03,1.52,.40],hL:[-.05,1.48,.32]},6:{hL:[-.14,1.22,.40],hR:[.16,1.30,.42]},7:{hR:[.20,1.50,.22]},8:{hR:[.26,1.66,.22]},9:{hR:[.20,1.00,.34],hL:[.10,1.26,.28]},10:{hR:[.28,.92,.04]},11:{hR:[.18,1.14,.42],hL:[.0,1.04,.32]},12:{hR:[.30,1.46,.22]},13:{hR:[.27,.90,.04]},14:{hL:[-.20,1.10,.34],hR:[.22,1.12,.34]},15:{hL:[-.19,1.14,.40],hR:[.19,1.14,.40]},16:{hR:[.17,1.32,.20]},17:{hR:[.24,1.54,.10]},18:{hR:[.20,1.02,.30],hL:[.04,1.22,.28]},19:{hR:[.36,1.38,.36]},20:{hL:[-.12,1.14,.30],hR:[.12,1.14,.30]},21:{hR:[.12,1.66,.40],hL:[.02,1.62,.24]},22:{hL:[-.26,1.18,.32],hR:[.26,1.18,.32]},23:{hL:[-.36,1.16,.30],hR:[.36,1.16,.30]},24:{hR:[.30,1.52,.22]},25:{hL:[-.17,1.16,.38],hR:[.17,1.16,.38]},26:{hR:[.32,.90,.14]},27:{hR:[.24,1.50,.24]},28:{sitting:1,py:.52,fL:[-.34,0,.34],fR:[.34,0,.34],hL:[.10,1.26,.46],hR:[.26,.78,.52]},30:{hL:[-.10,1.18,.32],hR:[.10,1.18,.32]},31:{hL:[-.29,1.10,.36],hR:[.29,1.10,.36]}};
class Crowd{
 constructor(P,E,n){this.P=P;this.E=E;this.r=rng(n*9973+77);this.rows=[];this.all=[];this.used={};this.pal=P.pal.map(hex)}
 pick(a){return a[this.r()*a.length|0]}
 /* at most two of anything in one painting, and a second one only on the far side of it */
 deal(kind,pile,p){const u=this.used[kind]??={},q=this.E.project(this.P,p)||[9,9];const ok=pile.filter(k=>!u[k]||(u[k].length<2&&Math.hypot(u[k][0][0]-q[0],u[k][0][1]-q[1])>.75));if(!ok.length)return 0;const m=Math.min(...ok.map(k=>u[k]?.length||0)),k=this.pick(ok.filter(k=>(u[k]?.length||0)==m));(u[k]??=[]).push(q);return k}
 note(kind,k,p){((this.used[kind]??={})[k]??=[]).push(this.E.project(this.P,p)||[9,9])}
 apart(c,skin){return Math.hypot(c[0]-skin[0],c[1]-skin[1],c[2]-skin[2])>.36}
 make(p,light,o={}){const r=this.r,P=this.P,pose=POSES[o.pose||'stand'],prop=o.prop||0,pp=PROPS[prop]||{},fem=o.fem??r()<.5,kid=o.kid??(!o.pose||!['lie','hand'].includes(o.pose))*(r()<.14),still=!o.pose||['stand','hips'].includes(o.pose);
  const j=k=>(o[k]||(k[0]=='h'&&pp[k])||pose[k]||{hL:[-.25,.88,.10],hR:[.25,.88,.10],fL:[-.10,0,.0],fR:[.10,0,.04]}[k]).slice();
  const hL=j('hL'),hR=j('hR'),fL=j('fL'),fR=j('fR');if(still&&!o.exact){fR[2]+=(r()-.3)*.18;fL[0]-=r()*.06;if(!prop){hL[2]+=r()*.12;hR[2]+=r()*.12}}
  const py=o.py??pp.py??pose.py??(.94-r()*.02),pitch=(o.pitch??pose.pitch??0)+(r()-.5)*.08,roll=(o.roll??pose.roll??0)+(r()-.5)*(still?.12:.05);
  let hairT=o.hair??(fem?this.pick([2,3,4,4,6,7,8,10,11,12]):this.pick([2,2,2,5,0,9,8,6,2]));let beard=o.beard??(fem||kid?0:this.pick([0,0,0,0,1,2,2,3]));let hairC=o.hairC||this.pick(HAIRS);if(hairT==9)hairC=this.pick(this.pal);
  const hat=o.hat??((r()<(P.hatty??.42)&&prop!=2&&hairT!=9&&hairT!=12&&hairT!=1&&hairT!=10)?this.deal('hat',P.hats||[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],p):0);if(o.hat)this.note('hat',o.hat,p);if(o.gag&&prop)this.note('prop',prop,p);
  const low=py<.8||(o.pose&&['run','kick','hand','cart','jump','push','pull'].includes(o.pose));const skirt=o.skirt??(low?0:fem?this.pick([1,1,2,2,0,3]):r()<.05?3:0);
  const skin=o.skin||this.pick(SKINS);let top=o.top||this.pick(this.pal),leg=o.leg||this.pick(this.pal);for(let i=0;i<9&&!o.top&&!this.apart(top,skin);i++)top=this.pick(this.pal);for(let i=0;i<9&&!o.leg&&(leg===top||!this.apart(leg.map(x=>x*.75),skin));i++)leg=this.pick(this.pal);const mute=.62+r()*.3;leg=o.leg||leg.map(x=>x*mute);const hatC=o.hatC||({9:[.94,.92,.88],14:[.55,.57,.62],23:[.42,.40,.42],24:[.50,.44,.38],1:[.78,.60,.30],16:[.74,.58,.30],3:[.10,.08,.09],22:[.09,.09,.12],6:[.86,.62,.16],19:[.42,.25,.13],8:[.16,.13,.13]}[hat]&&r()<.75?{9:[.94,.92,.88],14:[.55,.57,.62],23:[.42,.40,.42],24:[.50,.44,.38],1:[.78,.60,.30],16:[.74,.58,.30],3:[.10,.08,.09],22:[.09,.09,.12],6:[.86,.62,.16],19:[.42,.25,.13],8:[.16,.13,.13]}[hat]:this.pick(this.pal));
  const sc=(o.sc||1)*(P.size||1)*(kid?.60+r()*.14:.93+r()*.15)*(o.hero?1:1),wide=o.wide??(kid?.92:.86+r()*r()*.6),seed=r();
  const row=[...p,sc, o.turn??0,pitch,roll,py, ...hL,hat, ...hR,prop, ...fL,hairT, ...fR,light, ...top,o.pat??this.pick([0,0,0,1,2,3,4,5,6,7,8,9]), ...leg,skirt, ...skin,beard, ...hairC,wide, ...hatC,o.hy??(r()-.5)*.8, ...(o.propC||this.pick(this.pal)),o.hp??pose.hp??pp.hp??(r()-.5)*.25, o.nose??.7+r()*.75,o.smile??(o.pose=='cheer'||r()<.10?8:(r()-.3)*9),o.eyes??this.pick([0,0,0,0,0,1,2]),seed, kid?1.42:1.24,o.hero?1:0,p.air||o.air?1:0,o.sign??0, ...Array(8).fill(0)];
  const it={p,sc,row,o,kid,py};this.all.push(it);return it}
 /* the ground under a world x,z near an anchor */
 foot(a,x,z){let y=a.p[1];for(let i=0;i<4;i++){const q=this.E.project(this.P,[x,y,z]);if(!q)return null;const h=this.E.at(this.P,q[0],q[1]);if(!h||h.walk<.5)return null;const d=Math.hypot(h.p[0]-x,h.p[2]-z);if(Math.abs(h.p[1]-y)<.05&&d<.7+h.t*.012)return{p:[x,h.p[1],z],light:h.light,t:h.t};y=h.p[1]}return null}
 face(p,to){return Math.atan2(to[0]-p[0],to[2]-p[2])}
 spot(ok){const m=this.P.map,r=this.r;for(let k=0;k<400;k++){const qx=(r()-.5)*ASPECT*.97,qy=(r()-.5)*.97,h=this.E.at(this.P,qx,qy);if(!h||h.walk<.5||h.t>(this.P.far||120))continue;if(!ok||ok(h,qx,qy))return h}return null}
 /* nobody stands in front of a sign */
 blocks(p){for(const a of this.all){if(a.o.sign==null)continue;const s=this.E.project(this.P,[a.p[0],a.p[1]+1.1,a.p[2]]),q=this.E.project(this.P,[p[0],p[1]+2.1,p[2]]);if(q&&q[2]<s[2]&&Math.abs(q[0]-s[0])<.75/q[2]*this.P.fl&&q[1]>s[1]-.25/s[2]*this.P.fl&&q[1]-s[1]<2.3/q[2]*this.P.fl)return true}return false}
 clear(p,d){return !this.blocks(p)&&this.all.every(a=>Math.hypot(a.p[0]-p[0],a.p[2]-p[2])>d||Math.abs(a.p[1]-p[1])>1.5)}
 near(p,k=1){const q=this.E.project(this.P,p);return q&&Math.abs(q[0])<ASPECT*.47*k&&Math.abs(q[1])<.47*k}
 group(fn,rad,range){const P=this.P,C=P.cam,R=V.norm([C.CR[0],0,C.CR[2]]),F=V.norm([-C.CF[0],0,-C.CF[2]]),back=Math.atan2(F[0],F[2]);
  for(let k=0;k<60;k++){const a=this.spot((h,qx,qy)=>h.t>range[0]&&h.t<range[1]&&this.clear(h.p,rad*1.05)&&Math.abs(qx)<ASPECT*.40);if(!a)continue;const n0=this.all.length;let bad=false;
   const put=(x,d,o={},y=0)=>{const w=[a.p[0]+R[0]*x+F[0]*d,0,a.p[2]+R[2]*x+F[2]*d],f=this.foot(a,w[0],w[2]);if(!f){bad=true;return}if(y)f.p[1]+=y;return this.make(f.p,f.light,{kid:0,gag:1,...o,air:y?1:0,turn:back+(o.turn||0)})};
   fn(put,this);if(bad){this.all.length=n0;continue}return true}return false}
 fill(n,gap=.8){const P=this.P,C=P.cam,singles=['stand','stand','hips','walk','walk','wave','point','think','cross','shrug','shade','sit','knees','crouch','run','stretch','slump','dance1','reach','bow','cheer','kneel','pointup'],props=P.props||[1,3,4,5,7,8,9,10,12,13,14,15,17,18,20,21,23,24,25,26,27,30];
  let made=0;for(let k=0;k<n*14&&made<n;k++){const lone=this.r()<.45;const a=this.spot((h,x,y)=>this.clear(h.p,gap)&&(!P.where||P.where(h.p,x,y,this.r)));if(!a)continue;const back=Math.atan2(-C.CF[0],-C.CF[2]);
   const one=(p,l,o)=>{const prop=o.prop??(this.r()<(P.proppy??.24)?this.deal('prop',props,p):0);const pose=prop?(this.r()<.5?'stand':'walk'):this.pick(singles);this.make(p,l,{prop,pose,turn:back+(this.r()<.8?(this.r()-.5)*2.4:this.r()*6.28),...o});made++};
   if(lone){one(a.p,a.light,{});continue}
   /* little knots of people facing each other */
   const m=2+(this.r()*2.4|0),R=.42+m*.12,s=this.r()*6.28;for(let i=0;i<m;i++){const g=s+i/m*6.28,f=this.foot(a,a.p[0]+Math.sin(g)*R,a.p[2]+Math.cos(g)*R);if(f&&this.clear(f.p,.5))one(f.p,f.light,{turn:this.face(f.p,a.p)+(this.r()-.5)*.6})}}
  return made}
 /* people who already know he isn't here, holding up a board to say so */
 boards(ids,range){for(const s of ids){let best=null;for(let k=0;k<140&&!best;k++){const a=this.spot((h,x,y)=>h.t>range[0]&&h.t<range[1]&&Math.abs(x)<ASPECT*.44&&y<.30&&this.clear(h.p,1.9));if(!a)continue;const q=this.E.project(this.P,[a.p[0],a.p[1]+1.1,a.p[2]]),h=q&&this.E.at(this.P,q[0],q[1]);if(h&&h.t>q[2]*.99&&this.all.every(o=>{if(o.o.sign==null)return true;const p=this.E.project(this.P,o.p);return Math.hypot(p[0]-q[0],p[1]-q[1])>.30}))best=a}
  if(best){const C=this.P.cam;this.make(best.p,best.light,{sign:s,gag:1,prop:31,kid:0,pose:'stand',exact:1,turn:Math.atan2(-C.CF[0],-C.CF[2])+(this.r()-.5)*.24,smile:[6,-6,8,0][s%4]})}}}
 /* lookalikes have the hair or the moustache, never both; then he goes in where he can be seen */
 hide(range=[10,40]){if(this.P.finale)return this.finale();const back=Math.atan2(-this.P.cam.CF[0],-this.P.cam.CF[2]),L=[];const T=this.P.ein.top,grey=()=>{const k=.82+this.r()*.36;return T.map(v=>v*k)};
  for(const a of this.all){if(a.o.gag)continue;const v=this.r();if(v<.075&&!a.row[11]){a.row[19]=1;a.row.splice(36,3,...WHITE);a.row[35]=0;if(this.r()<.5)a.row.splice(24,4,...grey(),0)}else if(v<.17&&!a.kid&&a.row[31]!=1){a.row[35]=1;a.row.splice(36,3,...WHITE);if([1,8,12,10,7].includes(a.row[19]))a.row[19]=5;if(this.r()<.5)a.row.splice(24,4,...grey(),0)}}
  if(this.P.side)return;
  const E=this.E,P=this.P;const pr=this.all.map(a=>({a,q:E.project(P,[a.p[0],a.p[1]+1.6*a.sc,a.p[2]])})).filter(x=>x.q);
  let c=pr.filter(({a,q})=>!a.o.gag&&!a.kid&&!a.row[15]&&['stand','hips','walk','think','cross','shrug','wave'].includes(a.o.pose||'stand')&&q[2]>range[0]&&q[2]<range[1]&&Math.abs(q[0])<ASPECT*.42&&Math.abs(q[1])<.42&&pr.every(({a:b,q:s})=>b===a||s[2]>q[2]||Math.abs(s[0]-q[0])>.30/s[2]*P.fl+.16/q[2]*P.fl||s[1]<q[1]-.42/q[2]*P.fl||s[1]>q[1]+1.9/s[2]*P.fl)).filter(({a,q})=>{const h=E.at(P,q[0],q[1]);return h&&h.t>q[2]*.98});
  if(!c.length)c=pr.filter(({a,q})=>!a.kid&&q[2]>range[0]*.7&&q[2]<range[1]*1.5&&Math.abs(q[0])<.8&&Math.abs(q[1])<.42);const lit=c.filter(({a})=>a.row[23]>.6);if(lit.length)c=lit;const h=this.pick(c).a,keep='stand';
  const i=this.all.indexOf(h),t=this.make(h.p,h.row[23],{pose:keep,hero:1,kid:0,fem:false,hair:1,hairC:WHITE,beard:1,hat:0,prop:0,skirt:0,top:this.P.ein.top,leg:[.14,.13,.17],skin:SKINS[1],turn:back+(this.r()-.5)*.5,hy:0,hp:0,eyes:0,smile:4,wide:1.05,nose:1.25,pat:(SITTINGS[PLACES.indexOf(P)]||{pat:0}).pat});this.all.pop();t.row[5]=t.row[6]=0;t.row[51]=.1;t.row[7]=t.py=.94;this.all[i]=t;this.hero=t;const x=E.project(P,[t.p[0],t.p[1]+1.66*t.sc+(t.py-.94)*t.sc,t.p[2]]);t.q=x;P.hero={q:[x[0],x[1]],size:.30*t.sc/x[2]*P.fl,i,...this.frame(t)};return t}
 /* the frame round his head and shoulders, and how far away that is */
 frame(h){const E=this.E,P=this.P,m=E.project(P,[h.p[0],h.p[1]+1.549*h.sc,h.p[2]]);return{c:[m[0],m[1]],s:.72*h.sc/m[2]*P.fl,dist:Math.hypot(...V.sub([h.p[0],h.p[1]+1.63*h.sc,h.p[2]],P.eye)),sc:h.sc}}
 /* the last room is a lookalike contest: everybody has the hair or the moustache, and only he has both */
 finale(){for(const a of this.all){const r=a.row;a.kid=0;r[31]=0;r[3]=(this.P.size||1)*(.93+this.r()*.14);r[11]=0;r[52]=1.24;r.splice(36,3,...WHITE);
   if(this.r()<.55){r[19]=1;r[35]=0}else{r[35]=1;r[19]=this.pick([0,2,2,5,5,6,9])}
   const skin=r.slice(32,35);for(const at of[24,28])for(let i=0;i<9&&!this.apart(r.slice(at,at+3),skin);i++)r.splice(at,3,...this.pick(this.pal).map(v=>v*.8))}
  const E=this.E,P=this.P,pr=this.all.map(a=>({a,q:E.project(P,[a.p[0],a.p[1]+1.62*a.sc,a.p[2]])})).filter(x=>x.q);
  let c=pr.filter(({a,q})=>['stand','hips'].includes(a.o.pose||'stand')&&!a.o.prop&&a.sc>.85&&q[2]>14&&q[2]<36&&Math.abs(q[0])<.8&&Math.abs(q[1])<.44).filter(({a,q})=>{const h=E.at(P,q[0],q[1]);return h&&h.t>q[2]*.98&&pr.every(({a:b,q:s})=>b==a||s[2]>q[2]||Math.hypot(s[0]-q[0],s[1]-q[1])>.5/s[2]*P.fl)});if(!c.length)c=pr;
  const h=this.pick(c).a,back=Math.atan2(-P.cam.CF[0],-P.cam.CF[2]);h.row[4]=back+.15;h.row[43]=0;h.row[35]=1;h.row[19]=1;h.row.splice(32,3,...SKINS[1]);h.row.splice(24,4,...P.ein.top,0);h.row[48]=1.25;h.row[51]=.1;h.row[11]=0;h.row[15]=0;h.row[5]=0;h.row[6]=0;h.row[31]=0;h.row[27]=(SITTINGS[PLACES.indexOf(P)]||{pat:0}).pat;h.row[50]=0;h.o.hero=1;this.hero=h;const x=E.project(P,[h.p[0],h.p[1]+1.66*h.sc,h.p[2]]);P.hero={q:[x[0],x[1]],size:.3*h.sc/x[2]*P.fl,...this.frame(h)};return h}
 done(){if(this.hero){const H=this.P.hero;H.id=this.all.indexOf(this.hero);H.light=this.hero.row[23];H.top=this.hero.row.slice(24,27)}this.E.upload(this.P,this.all.map(a=>a.row));this.P.people=this.all.map(a=>{const q=this.E.project(this.P,[a.p[0],a.p[1]+.95*a.sc,a.p[2]]);return{q,h:1.05*a.sc/(q?q[2]:1)*this.P.fl,z:q?q[2]:1e9,hero:!!a.o.hero,sign:a.o.sign,white:a.row[19]==1,tash:a.row[35]==1&&a.row[36]>.9,seed:a.row[51]}});return this.all.length}
}
/* people doing something together. Every one of these is used once in the whole game. */
const TROUPE={
 tug:(p)=>{for(let i=0;i<4;i++){p(-1.0-i*.85,(i%2)*.05,{pose:'pull',prop:29,turn:1.57,propC:[.55,.42,.25]});p(1.0+i*.85,(i%2)*.05,{pose:'pull',prop:29,turn:-1.57,propC:[.55,.42,.25]})}},
 band:(p)=>{p(-1.7,0,{prop:5,turn:.3});p(-.85,.1,{prop:4,pose:'walk'});p(0,.15,{prop:6});p(.95,0,{prop:28,turn:-.2,skirt:0});p(2.0,-.1,{prop:5,turn:-.4,hat:12});p(.1,1.7,{pose:'cheer',turn:3.14,hat:3})},
 ring:(p)=>{for(let i=0;i<9;i++){const a=i/9*6.28;p(Math.sin(a)*1.75,Math.cos(a)*1.75,{turn:a+3.14,hL:[-.60,1.22,.10],hR:[.60,1.22,.10],fR:i%2?[.10,.30,.24]:[.1,0,0],fL:i%2?[-.1,0,0]:[-.10,.30,.24],exact:1})}},
 pyramid:(p)=>{for(let i=0;i<3;i++)p(-.6+i*.6,0,{hL:[-.15,1.52,.05],hR:[.15,1.52,.05],skirt:0,hat:0,hair:2});for(let i=0;i<2;i++)p(-.3+i*.6,0,{hL:[-.15,1.52,.05],hR:[.15,1.52,.05],skirt:0,hat:0,hair:5},1.42);p(0,0,{pose:'cheer',kid:0,skirt:0},2.84)},
 conga:(p)=>{for(let i=0;i<8;i++)p(-3.1+i*.86,Math.sin(i*.8)*.35,{turn:1.57+Math.cos(i*.8)*.3,hL:[-.12,1.34,.60],hR:[.12,1.34,.60],fR:i%2?[.10,.26,.20]:[.1,0,.1],roll:i%2?.16:-.16,exact:1})},
 leap:(p)=>{for(let i=0;i<4;i++)p(-1.6+i*1.15,0,{pose:'bow',turn:1.57,skirt:0,hR:[.12,.86,.60],hat:0});p(.12,0,{pose:'jump',turn:1.57,skirt:0,fL:[-.5,.80,.1],fR:[.5,.80,.1],hL:[-.2,.90,.4],hR:[.2,.90,.4]},.55)},
 race:(p)=>{for(let i=0;i<6;i++)p(-2.6+i*.95,(i%3)*.5-.5,{pose:'run',turn:1.57,pat:7});p(3.2,.2,{pose:'cheer',turn:-1.57,prop:0})},
 fish:(p)=>{p(-.62,0,{prop:22,turn:.2});p(.8,.2,{pose:'cheer'});p(1.5,-.1,{pose:'shrug',turn:-.7});p(-1.7,.3,{pose:'point',turn:1.2})},
 stars:(p)=>{p(0,0,{prop:21,hp:-.35,hR:[.12,1.86,.36],hL:[.02,1.80,.22]});for(let i=0;i<5;i++)p([-1.5,-.8,.8,1.5,2.1][i],[.1,-.3,-.3,.2,-.2][i],{pose:i%2?'pointup':'shade',turn:(r=>r)([.5,.3,-.3,-.5,-.6][i]),hp:-.45})},
 bread:(p)=>{p(-.62,0,{prop:14,turn:1.4,hL:[-.1,1.5,.4],hR:[.2,1.7,.4]});p(.62,0,{prop:14,turn:-1.4,hL:[-.1,1.3,.4],hR:[.2,1.5,.5]});p(-1.6,-.5,{pose:'cheer',turn:.6});p(1.5,-.5,{pose:'head',turn:-.6,hat:9});p(0,-1.1,{pose:'head',hat:9})},
 gym:(p)=>{p(-1.8,0,{pose:'hand',skirt:0,hat:0});p(-.6,.1,{pose:'cart',skirt:0,hat:0});p(.8,0,{pose:'jump',skirt:0},.10);p(2.0,.2,{pose:'kick'});p(.1,-1.0,{pose:'cross'})},
 sleep:(p)=>{p(0,0,{pose:'lie',turn:1.2,eyes:1,smile:1,skirt:0});p(-1.3,-.2,{pose:'walk',turn:1.3,fL:[-.09,.10,-.2],hL:[-.3,1.4,.3],hR:[.05,1.52,.22]});p(1.4,-.3,{pose:'crouch',turn:-1.4});p(2.1,-.1,{prop:5,turn:-1.5})},
 paint:(p)=>{p(-1.0,0,{prop:23,turn:.9,hat:11});p(.9,0,{pose:'stretch',turn:-.4,hat:6});p(1.8,-.4,{pose:'think',turn:-.8});p(-2.0,-.3,{pose:'think',turn:.9})},
 cake:(p)=>{p(0,0,{prop:15});for(let i=0;i<6;i++){const a=.6+i*.82;p(Math.sin(a)*1.35,Math.cos(a)*1.1,{turn:a+3.14,pose:['cheer','wave','reach','cheer','head','bow'][i],kid:i%3==0?1:0})}},
 ball:(p)=>{p(-1.4,0,{pose:'kick',turn:1.5,skirt:0});p(.6,.4,{prop:25,turn:-1.2,pose:'run',skirt:0});p(1.6,-.3,{pose:'run',turn:-1.57,skirt:0});p(-.4,-.9,{pose:'jump',skirt:0},.12);p(2.5,.2,{pose:'cheer',turn:-1.4,hat:0})},
 ladder:(p)=>{p(-1.0,0,{prop:8,pose:'walk',turn:1.57});p(.7,.0,{pose:'crouch',turn:-1.57,hL:[-.2,1.0,.1],hR:[.2,1.0,.1]});p(1.6,.3,{pose:'point',turn:-1.3});p(-2.5,.1,{pose:'bow',turn:1.57})},
 stack:(p)=>{p(0,0,{hL:[-.16,1.50,.10],hR:[.16,1.50,.10],hat:0,hair:5,skirt:0,wide:1.4});p(0,0,{prop:7,hat:0,skirt:0},1.42);p(1.1,.2,{pose:'head',turn:-.8});p(-1.1,.1,{pose:'reach',turn:.8})},
 duel:(p)=>{p(-.9,0,{prop:9,turn:1.57,hR:[.15,1.3,.5],pitch:.15,hat:14});p(.9,0,{prop:18,turn:-1.57,hR:[.15,1.2,.5],pitch:.15,hat:23});p(-2.0,-.5,{pose:'cheer',turn:1.0});p(2.0,-.5,{pose:'cheer',turn:-1.0});p(0,-1.2,{pose:'cross',hat:8})},
 rug:(p)=>{p(-.5,0,{prop:27,pose:'walk',turn:1.57});p(-1.9,.1,{prop:27,pose:'walk',turn:1.57});p(1.1,0,{pose:'push',turn:-1.57,hL:[-.2,1.5,.4],hR:[.2,1.5,.4]})},
 duel2:(p)=>{p(0,0,{prop:2,pose:'walk',turn:1.2});p(-1.2,.2,{pose:'reach',turn:1.2,kid:1});p(-2.0,.1,{pose:'run',turn:1.4,kid:1});p(-2.9,.3,{pose:'run',turn:1.4,prop:18});p(1.4,-.2,{pose:'shrug',turn:-1.2})},
 leap2:(p)=>{p(-1.0,0,{prop:7,turn:.3});p(0,.3,{prop:7,turn:0,kid:1});p(1.0,0,{prop:7,turn:-.3});p(1.9,.4,{pose:'reach',turn:-1.0,kid:1});p(-1.9,.3,{prop:16,turn:.6})},
 lesson:(p)=>{p(0,-.9,{prop:3,turn:0,hat:22});for(let i=0;i<7;i++)p(-1.5+(i%4)*1.0+(i>3?.5:0),.6+(i>3?.9:0),{pose:i==5?'lie':i%2?'knees':'sit',kid:1,turn:3.14+(1.5-(i%4))*.25,skirt:0,hat:i==2?20:0,eyes:i==5?1:0})}};
