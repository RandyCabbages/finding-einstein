/* The endless zoom: painting, portrait, painting, portrait… each one sits inside the one before. */
{
const $=i=>document.getElementById(i),cv=$('view'),KEY='finding-einstein-3',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
let E,W=1,H=1,D=1,at=0,view={x:0,y:0,z:1},goal=null,playing=false,last=performance.now(),ringAt=null,hints=0,misses=0,hintsUsed=0,moving=0,failed=false,doneAll=false;
const ROOM=1.45,OPEN=1.2,N=PLACES.length*2-1,nodes=[...Array.from({length:N},(_,i)=>({i,world:i%2==0,n:i>>1,depth:i,par:i-1,tune:i>>1,full:null,found:false,glow:0})),...SIDES.map((_,j)=>({i:N+j,world:true,side:j,n:_.home|0,depth:2*(_.home|0)+2,par:2*(_.home|0)+1,tune:[2,8,7,5,3,1,7,9,4,2,11,8,0,6,10,5,3,9][j],full:null,found:false,glow:0}))];
/* the first Einstein holds five worlds; which hiding place leads where is dealt afresh each game */
let deal={},been=[],out=[];const LEADS={};for(const k of nodes)if(!k.world&&k.i+1<N)LEADS[k.i]=[k.i+1,...nodes.filter(s=>s.side>=0&&s.par==k.i).map(s=>s.i)];
const hub=i=>(LEADS[i]?.length||0)>1,seenOn=i=>been.filter(b=>nodes[b].par==i).length,shuffle=()=>{deal={};for(const i in LEADS){const a=[...LEADS[i]];for(let n=a.length-1;n>0;n--){const j=Math.random()*(n+1)|0;[a[n],a[j]]=[a[j],a[n]]}deal[i]=a}},place=k=>k.wild?k.P??=wild(k.seed):k.side>=0?SIDES[k.side]:PLACES[k.n],guess=k=>k.world&&!k.wild&&hub(k.par);
const A=()=>W/H,cover=()=>Math.max(1,A()/ASPECT);
const kids=i=>{const k=nodes[i];if(k.side>=0||i+1>=N||!k.P)return[];if(k.wild)return[];if(k.world)return k.P.hero?.c?[{cx:k.P.hero.c[0],cy:k.P.hero.c[1],s:k.P.hero.s,to:i+1,him:true}]:[];return k.P.doors.map((d,j)=>({...d,to:(deal[i]||LEADS[i])[j]}))};
const inner=(i,v)=>{const a=kids(i);if(a.length<2)return a[0]||null;v=v||(i==at&&goal)||view;return a.reduce((m,d)=>Math.hypot(d.cx-v.x,d.cy-v.y)<Math.hypot(m.cx-v.x,m.cy-v.y)?d:m)};
/* every way deeper from here that is open: the real ones, and the makeshift ones under wherever you zoom */
const open=i=>[...kids(i).filter(d=>!d.him||nodes[i].found),...(nodes[i].wilds||[])],away=(d,v)=>Math.hypot(d.cx-v.x,d.cy-v.y);
const near=(i,v)=>{let m=null,b=1e9;for(const d of open(i)){const r=away(d,v)/d.s;if(r<b){b=r;m=d}}return m},by=(d,v,r)=>d.him?Math.abs(v.x-d.cx)<ASPECT/2*d.s&&Math.abs(v.y-d.cy)<.5*d.s:away(d,v)<d.s*r;
const upper=i=>nodes[i].par<0?null:[...kids(nodes[i].par),...(nodes[nodes[i].par].wilds||[])].find(d=>d.to==i);
let seed=1+Math.random()*1e6|0;const idle=[];
function sprout(k){const i=idle.pop()??nodes.length;nodes[i]={i,world:true,wild:true,seed:++seed,n:k.n,depth:k.depth+1,par:k.i,tune:seed%12,full:null,found:true,glow:0};const d={cx:99,cy:99,s:k.wild?.0036:.0042,to:i,wild:true,ang:seed*2.4%3,thin:1.8,a:0};(k.wilds??=[]).push(d);return d}
function strip(k){if(k.full)E.free(k.full);k.full=null;const P=k.P;if(P){for(const t of[P.data?.tex,P.mask])if(t)E.g.deleteTexture(t);k.P=null}if(fg?.k===k)fg=null;if(bg?.k===k)bg=null}
function uproot(k,d){k.wilds.splice(k.wilds.indexOf(d),1);const n=nodes[d.to];for(const e of[...(n.wilds||[])])uproot(n,e);strip(n);for(const[key,t]of tiles)if(t.node==n.i){E.free(t);tiles.delete(key)}idle.push(n.i)}
/* make sure there is somewhere to arrive under this spot */
function aim(x,y,z){const k=nodes[at],v={x,y};if(!k.full)return null;const d=near(at,v);if(d&&by(d,v,3))return d;const s=k.wild?.0036:.0042;if(z*s<.02)return null;const hx=A()/2/view.z,hy=.5/view.z,spare=d=>view.z*d.s<.045||Math.abs(d.cx-view.x)>hx+d.s||Math.abs(d.cy-view.y)>hy+d.s;
 for(const d of[...(k.wilds||[])])if(d.used&&spare(d))uproot(k,d);const a=(k.wilds||[]).filter(spare).sort((p,q)=>!!nodes[q.to].full-!!nodes[p.to].full);const e=a[0]||sprout(k);e.cx=x;e.cy=y;e.a=0;return e}
const seen=c=>ss(.020,.085,c);
/* ---------- painting jobs, a few tiles a frame ---------- */
function*dress(k,P){E.cam(P);const range=P.near||P.hero;E.probe(P);yield'tile';const c=new Crowd(P,E,k.wild?k.seed:k.side>=0?(k.side<4?2:20+k.side):k.n+1);for(const t of P.troupe){c.group(TROUPE[t],3.2,[range[0]*.9,range[1]*1.1]);yield'tile'}if(P.signs)c.boards(P.signs,P.near);c.fill(P.crowd);yield'tile';c.hide(range);c.done();E.maskOf(P);P.map=null;yield'tile'}
function*makeFull(k){const w=Math.round(clamp(H*1.05,560,1050)*ASPECT),h=Math.round(w/ASPECT);
 if(!k.P)k.P=k.world?place(k):portrait(k.n);const P=k.P,hn=k.world?k:nodes[k.par],hp=hn.P??=place(hn),sp=E.sceneProg(P);for(;;){const a=E.warm(),b=E.ready(sp);if(a&&b)break;yield'wait'}
 if(!hp.data)yield*dress(hn,hp);
 const o=E.target(w,h,'byte');yield*E.paint(P,{x:0,y:0,z:1},w,h,o,h/900);k.full=o;k.t=performance.now()}
/* The sharp picture is kept as tiles, like a map: each zoom level twice as fine as the last. What you have seen stays,
   and what you are about to see (around the screen, then one level deeper, then the way in) is painted ahead. */
const TS=512,PAD=24,LMAX=8,CAP=matchMedia('(pointer:coarse)').matches?96:280,tiles=new Map();let fg=null,bg=null,mouse=null,clock=0;
const rho=(k,L)=>k.full.h*2**L,lev=(k,z)=>clamp(Math.ceil(Math.log2(z*H/k.full.h/1.3)),0,LMAX);
function span(k,L,v,grow){const r=rho(k,L)/TS,hx=A()/2/v.z*grow,hy=.5/v.z*grow,mx=Math.ceil(ASPECT*r-.001)-1,my=Math.ceil(r-.001)-1,f=(q,o,m)=>clamp(Math.floor((q+o)*r),0,m);return[f(v.x-hx,ASPECT/2,mx),f(v.x+hx,ASPECT/2,mx),f(v.y-hy,.5,my),f(v.y+hy,.5,my)]}
/* first piece still missing from a view, nearest the middle; everything already there is marked as wanted */
function missing(k,L,v,grow=1){if(L<1||L>LMAX)return null;const[x0,x1,y0,y1]=span(k,L,v,grow),r=rho(k,L)/TS,cx=(v.x+ASPECT/2)*r-.5,cy=(v.y+.5)*r-.5;let m=null,bd=1e9;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=tiles.get(k.i+'/'+L+'/'+x+'/'+y);if(t){t.used=clock;continue}const d=Math.hypot(x-cx,y-cy);if(d<bd){bd=d;m={L,x,y}}}return m}
function urgent(k){const L=lev(k,view.z);return missing(k,L,view)&&missing(k,L-1,view)||missing(k,L,view)||missing(k,L,view,1.5)}
function ahead(k){const z=view.z,L=lev(k,z),m=mouse||[W/2,H/2],qx=view.x+(m[0]-W/2)/H/z,qy=view.y-(m[1]-H/2)/H/z,deep=f=>({x:qx-(qx-view.x)/f,y:qy-(qy-view.y)/f,z:z*f});
 let t=missing(k,L+1,deep(2),1.15);if(t)return t;if(CAP<200)return null;
 const d=inner(k.i);if(d)for(let l=1;l<=LMAX;l++){const zz=rho(k,l)/H;if(zz*d.s>cover()*.9)break;if(t=missing(k,l,{x:d.cx,y:d.cy,z:zz},.8))return t}
 return missing(k,L+2,deep(4),1)||missing(k,L-1,{...view,z:z/2},1)}
function room(must){if(tiles.size<CAP)return true;let o=null,ok='';for(const[key,t]of tiles)if(!o||t.used<o.used){o=t;ok=key}if(!must&&clock-o.used<2000)return false;E.free(o);tiles.delete(ok);return true}
function*makeTile(k,t){const r=rho(k,t.L),w=TS+2*PAD,o=E.target(TS,TS,'byte');yield*E.paint(k.P,{x:(t.x+.5)*TS/r-ASPECT/2,y:(t.y+.5)*TS/r-.5,z:r/w},w,w,o,k.full.h/900,[t.x*TS-PAD,t.y*TS-PAD],PAD);Object.assign(o,{node:k.i,L:t.L,x:t.x,y:t.y,used:clock,show:0});tiles.set(k.i+'/'+t.L+'/'+t.x+'/'+t.y,o)}
let stuck=0;
function nextFull(){const v=goal||view,a=kids(at).sort((p,q)=>Math.hypot(p.cx-v.x,p.cy-v.y)-Math.hypot(q.cx-v.x,q.cy-v.y)).map(d=>d.to),me=nodes[at],b=me.side>=0?[]:me.world?(LEADS[at+1]||[]):[at+3];for(const i of[...(stuck||view.z<cover()*2.2?[me.par]:[]),...(stuck&&nodes[at].full?(me.wilds||[]).filter(d=>d.cx<9).map(d=>d.to):[]),...a,...(me.full?(me.wilds?.length?me.wilds:[sprout(me)]).map(d=>d.to):[]),...b,me.par]){const k=nodes[i];if(k&&!k.full){if(!k.P)k.P=k.world?place(k):portrait(k.n);if(E.ready(E.sceneProg(k.P))&&E.warm())return{g:makeFull(k),k}}}return null}
function work(ms){const t0=performance.now();try{for(;;){const k=nodes[at];
  if(!fg){if(!k.full){if(bg&&bg.k===k){fg=bg;bg=null}else fg={g:makeFull(k),k}}else{const t=urgent(k);if(t&&room(true))fg={g:makeTile(k,t)}}}
  let j=fg;if(!j){if(!bg&&(moving<.05||stuck))bg=nextFull();if(bg&&(moving<.05||stuck))j=bg;else{const t=ahead(k);if(!t||!room(false))break;j=fg={g:makeTile(k,t)}}}
  const r=j.g.next();if(r.done){if(j===fg)fg=null;else bg=null}else if(r.value=='wait')break;if(performance.now()-t0>ms)break}}catch(e){fail(e);return}
 const line=new Set();for(let i=at;i>=0;i=nodes[i].par)line.add(i);
 for(const k of nodes){const far=Math.abs(k.depth-nodes[at].depth);if(k.wild&&k.P&&far>3)strip(k);else if(k.full&&(far>3||k.wild&&k.par!=at&&!line.has(k.i))){E.free(k.full);k.full=null}}
 for(const[key,t]of tiles)if(Math.abs(nodes[t.node].depth-nodes[at].depth)>1){E.free(t);tiles.delete(key)}}
function fail(e){if(failed)return;failed=true;console.error(e);$('card').hidden=true;$('oops').hidden=false;$('why').textContent=/nogl|nofloat/.test(e.message)?"This browser can't run the painting engine. It needs WebGL 2, so try a recent Chrome, Edge, Firefox or Safari.":'The graphics chip gave up partway through a painting. Your place is saved.'}
/* ---------- moving between layers ---------- */
/* the picture carries on past the edge of his portrait, because it is the same picture */
function bound(){const c=cover(),z=view.z,me=nodes[at];if(!me.world){const a=ASPECT/2-A()/2/z+1e-4,b=.5-.5/z+1e-4,u=(Math.abs(view.x)>a||Math.abs(view.y)>b)&&nodes[me.par].full&&upper(at);if(u){view={x:u.cx+view.x*u.s,y:u.cy+view.y*u.s,z:view.z/u.s};if(goal)goal={...goal,x:u.cx+goal.x*u.s,y:u.cy+goal.y*u.s,z:goal.z/u.s};at=me.par;stat();return bound()}}
 const hx=Math.max(0,ASPECT/2-A()/2/z),hy=Math.max(0,.5-.5/z);view.x=clamp(view.x,-hx,hx);view.y=clamp(view.y,-hy,hy);if(at==0)view.z=Math.max(view.z,c)}
const inside=(d,c)=>d.him?Math.abs(view.x-d.cx)/d.s<=ASPECT/2-A()/2/c&&Math.abs(view.y-d.cy)/d.s<=.5-.5/c:Math.hypot(view.x-d.cx,view.y-d.cy)<d.s*1.6;
function hop(){stuck=0;for(let g=0;g<3;g++){const d=near(at,view),k=nodes[at];
  if(d&&nodes[d.to].full){const c=view.z*d.s;if(c>=cover()*1.001&&inside(d,c)){d.used=true;view={x:(view.x-d.cx)/d.s,y:(view.y-d.cy)/d.s,z:c};if(goal)goal={...goal,x:(goal.x-d.cx)/d.s,y:(goal.y-d.cy)/d.s,z:goal.z*d.s};at=d.to;arrive();continue}}
  if(at>0&&view.z<cover()*.999){const u=upper(at);if(!u)return;if(!nodes[nodes[at].par].full){view.z=cover();stuck=1;moving=0;return}view={x:u.cx+view.x*u.s,y:u.cy+view.y*u.s,z:view.z/u.s};if(goal?.home)goal=nodes[nodes[at].par].wild?{x:0,y:0,z:cover()*.55,home:1}:{x:0,y:0,z:cover()*OPEN,quick:1};else if(goal)goal={x:u.cx+goal.x*u.s,y:u.cy+goal.y*u.s,z:goal.z/u.s};at=nodes[at].par;hints=0;ringAt=null;stat();continue}return}}
let best=0;
let strayed=false;
function arrive(){hints=0;ringAt=null;const k=nodes[at];if(k.wild){stat();if(!strayed){strayed=true;say('You have wandered off the map. He is never out here, but it goes on forever. Press Back to return.',7000)}return}if(guess(k)&&!been.includes(at)){been.push(at);save();stat();best=Math.max(best,k.side>=0?0:at);say(place(k).name+'. Is he in here?',4600);chime(3);return}stat();if(k.side>=0||at<=best)return;best=at;save();if(k.world){say(PLACES[k.n].finale?'The Opera. An Einstein lookalike contest, and the real one is in it.':PLACES[k.n].name+'. He is in here somewhere.',PLACES[k.n].finale?9000:4600);chime(3)}else say(hub(at)?`${at==1?'There he is.':'There he is again.'} ${{2:'Two',3:'Three',5:'Five'}[LEADS[at].length]} paintings are hidden on him, and he is only in one. Zoom right in and hunt.`:'There he is again. The next painting is hidden on him. Zoom right in and hunt.',7000)}
/* a pull toward the middle of whatever is opening up */
function settle(){const d=near(at,view);if(!d||d.him||!nodes[d.to].full)return;const c=view.z*d.s,w=ss(.22,1,c/cover());if(w<=0)return;const z=Math.max(c,cover()),hx=Math.max(0,ASPECT/2-A()/2/z),hy=Math.max(0,.5-.5/z),lx=clamp((view.x-d.cx)/d.s,-hx,hx),ly=clamp((view.y-d.cy)/d.s,-hy,hy);if(Math.hypot((view.x-d.cx)/d.s,(view.y-d.cy)/d.s)<1.4){view.x=mix(view.x,d.cx+lx*d.s,w);view.y=mix(view.y,d.cy+ly*d.s,w)}}
function zoomAt(px,py,f){const qx=view.x+(px-W/2)/H/view.z,qy=view.y-(py-H/2)/H/view.z;let z=view.z*f;const d=f>1?aim(qx,qy,z):null;let wait=false;if(d&&!nodes[d.to].full&&z>.5/d.s){z=Math.max(.5/d.s,Math.min(z,view.z));wait=true}f=z/view.z;view.z=z;view.x=qx-(qx-view.x)/f;view.y=qy-(qy-view.y)/f;goal=null;step();if(wait)stuck=1}
function step(){moving=1;settle();hop();bound();const k=nodes[at],h=k.world&&!k.found&&!k.wild&&!(k.side>=0)&&!place(k).finale&&kids(at)[0];if(h&&view.z*h.s>.72*cover()&&away(h,view)<h.s*.3){k.found=true;save();chime(5);say('Found him!',1800)}}
function fly(x,y,z){aim(x,y,z);goal={x,y,z}}
function glide(dt){if(!goal)return;const r=goal.z/view.z,t=1-Math.exp(-dt*(calm?30:4.5)),l=Math.log(r);if(Math.abs(l)<.004&&Math.hypot(goal.x-view.x,goal.y-view.y)*view.z<.004){view={...goal};goal=null;step();return}
 const D0=near(at,goal),d=!D0||nodes[D0.to].full||goal.z*D0.s<.9||!by(D0,goal,3),top=dt*(goal.home||goal.quick?4.2:1.7);let v=clamp(l*t,-top,top);if(!d&&view.z*D0.s>.5){moving=0;stuck=1;return}const nz=view.z*Math.exp(v),k=Math.abs(l)<1e-6?t:1-(1/nz-1/goal.z)/(1/view.z-1/goal.z);const g=goal;view.x=mix(view.x,g.x,clamp(k,t*.6,1));view.y=mix(view.y,g.y,clamp(k,t*.6,1));view.z=nz;step()}
/* ---------- drawing ---------- */
const rect=(cx,cy,w,h,v=view)=>[W/2+(cx-w/2-v.x)*v.z*H,H/2+(cy-h/2-v.y)*v.z*H,w*v.z*H,h*v.z*H];
function draw(dt=0){const g=E.g,k=nodes[at];g.bindFramebuffer(g.FRAMEBUFFER,null);g.disable(g.SCISSOR_TEST);g.clearColor(.95,.92,.85,1);g.clear(g.COLOR_BUFFER_BIT);if(!k.full)return;
 /* just arrived: the last ragged edge of where you came from melts away */
 const u=k.world&&k.wv<1&&view.z<cover()*1.6?upper(at):null,pn=u&&nodes[k.par];if(k.world&&k.wv<1)k.wv=Math.min(1,k.wv+dt*2);
 if(u&&pn.full&&k.wv<1){const pv={x:u.cx+view.x*u.s,y:u.cy+view.y*u.s,z:view.z/u.s};E.blit(pn.full.tex,rect(0,0,ASPECT,1,pv));E.soak(k.full.tex,pn.full.tex,[u.cx/ASPECT+.5,u.cy+.5,u.s,u.s],rect(0,0,ASPECT,1),1,2.7,[0,1],1,k.wv)}else E.blit(k.full.tex,rect(0,0,ASPECT,1));
 /* a finer level only appears once all of it is ready, so the picture sharpens in one go instead of in patches */
 const L=lev(k,view.z),la=k.la??=Array(LMAX+1).fill(0),full=!missing(k,L,view);if(k.lw!==L){k.lw=L;k.lt=clock}const go=full||clock-k.lt>1200,list=[];
 for(let l=1;l<=LMAX;l++){if(l==L&&go||l<L&&!full&&la[l]<1&&!missing(k,l,view))la[l]=Math.min(1,la[l]+dt*(calm?99:7));else if(l>L&&(full||l>L+2))la[l]=Math.max(0,la[l]-dt*5);if(la[l]<.01)continue;
  const[x0,x1,y0,y1]=span(k,l,view,1),r=rho(k,l),q=TS/r;if((x1-x0)*(y1-y0)>400){la[l]=0;continue}for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=tiles.get(k.i+'/'+l+'/'+x+'/'+y);if(!t)continue;t.used=clock;if(!t.show)t.show=la[l]<.3?clock-999:clock;list.push([t.tex,rect((x+.5)*q-ASPECT/2,(y+.5)*q-.5,q,q),la[l]*clamp((clock-t.show)/220,0,1)])}}
 E.tiles(list);
 const v=view,edge=(n,c)=>{const t=ss(.60*cover(),1.25*cover(),c);return n.wv=n.wv===undefined?t:n.wv+clamp(t-n.wv,-dt*2,dt*2)};for(const d of kids(at)){const n=nodes[d.to];if(!n.full||(k.world&&place(k).finale))continue;const c=v.z*d.s,cc=cover();if(k.world){if(k.glow>.01)E.blit(n.full.tex,rect(d.cx,d.cy,ASPECT*d.s,d.s),k.glow*ss(.16,.45,c)*(1-ss(1.05*cc,1.5*cc,c)),mix(.62,2.6,ss(.30*cc,.8*cc,c)))}else{/* nothing at all from a distance; close to, a sliver between two brush strokes; then it opens */const w=ss(.06,.42*cc,c),al=been.includes(d.to)?ss(.004,.02,c):seen(c);if(al>.01)E.soak(n.full.tex,k.full.tex,[d.cx/ASPECT+.5,d.cy+.5,d.s,d.s],rect(d.cx,d.cy,ASPECT*d.s,d.s),al,mix(.62,2.7,ss(.26*cc,.86*cc,c)),[d.ang*(1-w),mix(d.thin,1,w)],ss(.055,.56*cc,c),edge(n,c))}}
 for(const d of k.wilds||[]){const n=nodes[d.to],c=v.z*d.s,cc=cover();if(!n.full||c<.045||d.cx>9)continue;d.a=Math.min(1,d.a+dt*2.5);const w=ss(.06,.42*cc,c);E.soak(n.full.tex,k.full.tex,[d.cx/ASPECT+.5,d.cy+.5,d.s,d.s],rect(d.cx,d.cy,ASPECT*d.s,d.s),ss(.06,.26,c)*d.a,mix(.62,2.7,ss(.22*cc,.86*cc,c)),[d.ang*(1-w),mix(d.thin,1,w)],ss(.07,.54*cc,c),edge(n,c))}}
/* ---------- movement ---------- */
let fxAt=-1,fxK=0,fxT=0;const CROWD=CAP<200?14:32;
function alive(dt){const k=nodes[at];if(calm||!k.full||!playing)return;const b=k.world?k:nodes[k.par],u=k.world?null:upper(at),vw=u?{x:u.cx+view.x*u.s,y:u.cy+view.y*u.s,z:view.z/u.s}:view;if(!b.P?.people)return;if(fxAt!==b.i){fxAt=b.i;fxK=0;for(const p of b.P.people)p.sw=0}fxT+=dt;
 const d=near(at,view),c=d&&!d.him&&by(d,view,3)?view.z*d.s/cover():0,open=1-ss(.10,.45,c);fxK=Math.min(open,fxK+dt*.8);const L=[];
 {const view=vw,hx=A()/2/view.z,hy=.5/view.z;let n=0;for(const p of b.P.order??=b.P.people.filter(p=>p.q).sort((a,b)=>a.seed-b.seed)){const on=Math.abs(p.q[0]-view.x)<hx+p.h&&Math.abs(p.q[1]-view.y)<hy+p.h&&p.h*view.z*H>13*D&&n<CROWD;if(on)n++;p.sw=clamp((p.sw||0)+(on?dt*1.6:-dt*1.6),0,1);if(p.sw>.01&&L.length<32)L.push([p.q[0],p.q[1],p.h,Math.floor(p.seed*99)+Math.min(.99,p.sw*.99*Math.min(1,240*D/(p.h*view.z*H)))])}}
 if(fxK>.004)E.life(b.P,vw,fxT%3600,fxK,L,D)}
/* ---------- the game ---------- */
let sayT=0;function say(t,ms=2600){$('say').textContent=t;$('say').classList.remove('off');clearTimeout(sayT);sayT=setTimeout(()=>$('say').classList.add('off'),ms)}
function stat(){const k=nodes[at];$('hint').textContent=k.wild?'Back':'Hint';if(k.wild){$('stat').textContent=place(k).name;return}$('stat').textContent=guess(k)&&!k.found?place(k).name+(out.includes(at)?'. Not here':'. Is he here?'):k.world?`${k.n+1} of ${PLACES.length}. ${PLACES[k.n].name}`:hub(at)?`Paintings found on him: ${seenOn(at)} of ${LEADS[at].length}`:`${k.n+1} of ${PLACES.length}. Find the way in`}
function found(){const k=nodes[at],P=PLACES[k.n];if(k.found)return dive();k.found=true;save();chime(5);if(P.finale){finish();return}say('Found him!',1800);dive()}
function dive(d=inner(at)){if(!nodes[d.to].full)say('Hold on, still painting that one.',5000);fly(d.cx,d.cy,cover()*(nodes[at].world?1.02:OPEN)/d.s)}
function finish(){doneAll=true;save();const P=PLACES[nodes[at].n],h=P.hero;P.won=true;fly(h.c[0]-Math.min(.3,A()*.14)*h.s,h.c[1]+.05*h.s,.92/h.s);setTimeout(()=>{$('score').textContent=`${misses} wrong ${misses==1?'person':'people'} accused, ${hintsUsed} ${hintsUsed==1?'hint':'hints'} used.`;$('end').hidden=false;$('bar').hidden=true;$('again').focus()},3200)}
function click(px,py){if(!playing||goal)return;const k=nodes[at],qx=view.x+(px-W/2)/H/view.z,qy=view.y-(py-H/2)/H/view.z,closer=(m)=>fly(qx,qy,view.z*m);
 if(!k.full)return;const d=inner(at);
 if(k.world){const P=k.P,hit=P.people.filter(p=>p.q&&Math.abs(qx-p.q[0])<p.h*.30&&Math.abs(qy-p.q[1])<p.h).sort((a,b)=>a.z-b.z);const h=hit.find(p=>p.hero)||P.people.find(p=>p.sign!=null&&p.q&&Math.abs(qx-p.q[0])<p.h*.34&&Math.abs(qy-p.q[1])<p.h*.9)||hit[0];
  if(P.wordAt&&view.z>1.9){const w=E.project(P,P.wordAt);if(Math.hypot((qx-w[0])*.6,qy-w[1])<P.wordR*.62&&!hit.length)return rule()}
  if(!h){closer(1.9);return}
  if(h.h*2*view.z*H<46*D){closer(2.6);return}
  if(h.hero&&!k.wild)return found();if(h.sign!=null)return rule();if(k.found||out.includes(at)){closer(2.2);return}misses++;note(150,0,.25,'sine',.06);save();
  say(h.white?'Right hair. No mustache.':h.tash?'Right mustache. Wrong hair.':'Not him.',1700);return}
 for(const d of kids(at))if((been.includes(d.to)||view.z*d.s>.028)&&Math.hypot(qx-d.cx,qy-d.cy)<Math.max(d.s*.5,16*D/H/view.z)){if(nodes[d.to].full)say('In you go.',1500);return dive(d)}
 closer(2.2)}
function hint(){const d=inner(at),k=nodes[at];if(k.wild&&playing)return climb();if(!k.full||!playing)return;let c;if(k.side>=0);else if(k.world)c=k.P.hero.q;else c=[d.cx,d.cy];
 if(k.found&&k.world&&!k.P.finale)return dive();if(k.side>=0){if(out.includes(at))return climb();const s=k.P.people.filter(p=>p.sign!=null&&p.q);c=s.length?s[s.length>>1].q:E.project(k.P,k.P.wordAt)}if(hub(at)){const a=kids(at),n=a.find(d=>!been.includes(d.to))||a.find(d=>d.to==at+1);c=[n.cx,n.cy]}hints++;hintsUsed++;save();const j=rng(at*7+hints),R=k.world?[.30,.11,.045]:[.13,.05,.02],r=Math.min(R[Math.min(hints,3)-1],A()*.40),a=j()*6.28;ringAt={x:c[0]+Math.cos(a)*r*.55,y:c[1]+Math.sin(a)*r*.55,r,t:performance.now()};say(guess(k)?'Have a look in the ring.':hints<3?'Somewhere in the ring. Ask again for a smaller one.':'Right there. Keep zooming.',3000);const vx=A()/2/view.z,vy=.5/view.z;if(Math.abs(ringAt.x-view.x)+r>vx||Math.abs(ringAt.y-view.y)+r>vy)fly(ringAt.x,ringAt.y,Math.max(cover(),Math.min(view.z,.42/r,A()*.46/r)))}
/* worked out that he isn't here: this one gets crossed off on his portrait */
function rule(){if(!out.includes(at)){out.push(at);save();chime(2);stat()}say('So he is not in this one. Zoom back out and try another.',5200)}
function climb(){goal={x:0,y:0,z:cover()*.55,home:1}}
function save(){try{localStorage.setItem(KEY,JSON.stringify({best,deal,been,out,found:nodes.filter(k=>k.found).map(k=>k.i),misses,hintsUsed}))}catch{}}
function start(i=0){playing=true;$('card').hidden=$('end').hidden=true;$('bar').hidden=false;cv.classList.add('on');cv.focus({preventScroll:true});stat()}
/* ---------- sound ---------- */
let ac=null,sound=true,nextN=0,beat=0;
function audio(){const C=window.AudioContext||window.webkitAudioContext;if(ac||!C)return;try{ac=new C()}catch{ac=null}}
function note(f,t,d,type='triangle',v=.05){if(!ac||!sound)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.05)}
const chime=n=>{for(let i=0;i<n;i++)note(392*2**([0,4,7,12,16][i]/12),i*.09,.9,'triangle',.06)};
const TUNES=[[0,2,4,7,9],[0,3,5,7,10],[0,1,5,7,8],[0,1,4,5,8],[0,4,5,7,11],[0,2,3,7,9],[0,2,5,7,10],[0,2,6,7,11],[0,4,7,9,10],[0,3,6,7,10],[0,2,4,6,9],[0,3,7,8,11]];
function music(){if(!ac||!sound||!playing||document.hidden||ac.state!='running')return;if(ac.currentTime<nextN)return;const n=nodes[at].tune,s=TUNES[n],r=rng(n*99+beat),root=130.8*2**([0,-3,2,-5,3,5,-1,-7,1,-4,4,-2][n]/12),slow=[.42,.55,.36,.6,.7,.62,.48,.85,.34,.66,.5,.58][n];if(beat%8==0)note(root/2,0,slow*7,'sine',.05);if(r()<.72)note(root*2**((s[r()*5|0]+(r()<.35?12:0))/12)*(nodes[at].world?1:2),0,slow*3.2,n%3?'triangle':'sine',.022);beat++;nextN=ac.currentTime+slow}
/* ---------- hands ---------- */
const pts=new Map();let drag=0,pin=0;const P2=e=>[e.clientX*D,e.clientY*D];
cv.onpointerdown=e=>{audio();if(!playing)return;try{cv.setPointerCapture(e.pointerId)}catch{}pts.set(e.pointerId,P2(e));if(pts.size==1)drag=0;else drag=99;pin=0};
cv.onpointermove=e=>{if(e.pointerType!='touch')mouse=P2(e);const a=pts.get(e.pointerId);if(!a||!playing)return;const b=P2(e);if(pts.size==1){drag+=Math.hypot(b[0]-a[0],b[1]-a[1])/D;if(drag>5){if(goal)goal=null;/* zoomed right out there is no room to slide, so a drag eases in to make some, keeping hold of the spot you grabbed */
   const gx=view.x+(a[0]-W/2)/H/view.z,gy=view.y-(a[1]-H/2)/H/view.z,room=nodes[at].world?cover()*ROOM:0;if(view.z<room)view.z=Math.min(room,view.z*Math.exp(Math.hypot(b[0]-a[0],b[1]-a[1])/D/260));
   view.x=gx-(b[0]-W/2)/H/view.z;view.y=gy+(b[1]-H/2)/H/view.z;bound();moving=1}pts.set(e.pointerId,b)}
 else{pts.set(e.pointerId,b);const[p,q]=[...pts.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(pin)zoomAt(m[0],m[1],clamp(d/pin,.7,1.4));pin=d}};
cv.onpointerup=e=>{const had=pts.delete(e.pointerId);pin=0;if(had&&!pts.size&&drag<=5){const p=P2(e);click(p[0],p[1])}};cv.onpointercancel=e=>{pts.delete(e.pointerId);pin=0};
cv.addEventListener('wheel',e=>{e.preventDefault();if(!playing)return;audio();const d=e.deltaY*(e.deltaMode==1?18:e.deltaMode==2?300:1);const p=P2(e);zoomAt(p[0],p[1],Math.exp(-clamp(d,-160,160)*(e.ctrlKey?.009:.0022)))},{passive:false});
const zb=f=>{audio();if(!playing)return;const z=view.z*f;if(f<1&&at>0&&z<cover()){zoomAt(W/2,H/2,.75);return}fly(view.x,view.y,z)};
$('in').onclick=()=>zb(1.8);$('out').onclick=()=>zb(1/1.8);$('hint').onclick=()=>{audio();hint()};
$('snd').onclick=()=>{audio();sound=!sound;$('snd').textContent=sound?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',sound)};
addEventListener('keydown',e=>{if(!playing||e.ctrlKey||e.metaKey||e.altKey)return;const s=.12/view.z,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,s],ArrowDown:[0,-s]}[e.key];if(m){goal=null;if(nodes[at].world)view.z=Math.max(view.z,cover()*ROOM);view.x+=m[0];view.y+=m[1];bound();moving=1;e.preventDefault()}else if(e.key=='+'||e.key=='=')zb(1.5);else if(e.key=='-')zb(1/1.5);else if(e.key=='h')hint()});
$('go').onclick=()=>{audio();reset();start();say(PLACES[0].name+'. Find him.',3600)};
$('again').onclick=()=>{reset();start();say(PLACES[0].name+'. Find him, again.',3600)};$('more').onclick=()=>{$('end').hidden=true;$('bar').hidden=false};
function reset(){for(const k of nodes.slice(0,N+SIDES.length))for(const d of[...(k.wilds||[])])uproot(k,d);been=[];out=[];shuffle();for(const k of nodes){k.found=false;k.glow=0}at=0;best=0;view={x:0,y:0,z:cover()*OPEN};goal=null;hints=misses=hintsUsed=0;ringAt=null;doneAll=false;save()}
/* ---------- each frame ---------- */
function size(){const r=Math.min(devicePixelRatio||1,1.6),k=Math.min(1,2600/(innerWidth*r));D=r*k;const w=Math.max(2,Math.round(innerWidth*D)),h=Math.max(2,Math.round(innerHeight*D));if(w==W&&h==H)return;W=w;H=h;cv.width=w;cv.height=h;fg=bg=null;bound();if(view.z<cover())view.z=cover();moving=1}
let shown=false;
/* on his portrait, a pencil ring round each painting you have been in, crossed out if he wasn't there */
const MK=Array.from({length:5},()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');$('ring').append(p);return p});
function marks(){const a=playing&&hub(at)?kids(at):[];MK.forEach((p,j)=>{const d=a[j],c=d?view.z*d.s:9;if(!d||!been.includes(d.to)||c>.09){p.setAttribute('d','');return}const x=(W/2+(d.cx-view.x)*view.z*H)/D,y=(H/2-(d.cy-view.y)*view.z*H)/D,r=Math.max(13,c*H/D*.62),q=r*.72;p.setAttribute('d',out.includes(d.to)?`M${x-q},${y-q}L${x+q},${y+q}M${x+q},${y-q}L${x-q},${y+q}`:`M${x-r},${y}a${r},${r*.94} 0 1 1 ${r*1.9},${r*.34}a${r},${r} 0 0 1 -${r*1.86},-${r*.1}`)})}
function frame(t){if(failed)return;requestAnimationFrame(frame);const dt=Math.min(.12,(t-last)/1000);last=t;size();glide(dt);if(!goal&&!pts.size)moving=Math.max(0,moving-dt*4);clock=t;const k=nodes[at];for(const n of nodes)if(n.found)n.glow=Math.min(1,n.glow+dt*2);
 work(k.full&&missing(k,lev(k,view.z),view)?13:moving>.1?8:13);if(failed)return;draw(dt);alive(dt);
 if(!shown&&k.full&&E.prime()){shown=true;$('go').disabled=false;$('go').textContent='Start looking';cv.classList.add('on')}
 const c=$('ring').firstElementChild;if(ringAt&&t-ringAt.t<9000){c.setAttribute('cx',(W/2+(ringAt.x-view.x)*view.z*H)/D);c.setAttribute('cy',(H/2-(ringAt.y-view.y)*view.z*H)/D);c.setAttribute('r',ringAt.r*view.z*H/D)}else c.setAttribute('r',0);marks();music()}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail(new Error('lost'))});
try{E=new Painter(cv)}catch(e){fail(e)}
if(E){let s=null;try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
 if(s&&s.best>0){$('resume').hidden=false;$('resume').onclick=()=>{audio();for(const i of s.found||[])if(nodes[i])nodes[i].found=true;shuffle();if(s.deal&&!Array.isArray(s.deal))for(const i in LEADS)if(s.deal[i]?.length==LEADS[i].length)deal[i]=s.deal[i];been=s.been||[];out=s.out||[];misses=s.misses|0;hintsUsed=s.hintsUsed|0;best=clamp(s.best|0,0,N-1);resumeAt(best)}}
 size();requestAnimationFrame(frame)}
/* layers above need their positions before you can zoom back out of a resumed place */
function resumeAt(i){at=i;view={x:0,y:0,z:cover()*(nodes[i].world?OPEN:1.02)};goal=null;start();say('Welcome back.',5000)}
}
