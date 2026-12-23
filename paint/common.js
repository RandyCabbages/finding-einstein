/* Renders a lit 3D scene, then turns it into a watercolour: washes, pigment, paper, pencil. */
const VS=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const LIB=`#version 300 es
precision highp float;precision highp int;
float h11(float n){return fract(sin(n*127.1)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y*3.);}
vec2 h22(vec2 p){return vec2(h21(p),h21(p+71.7));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 o=vec2(37.,17.);float a=vn2(0.);return 0.;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r1,r2,h);}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/r/r);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
`.replace(/float vn3.*\n/,'float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float r=0.;for(int k=0;k<2;k++){vec2 q=i.xy+(i.z+float(k))*vec2(37.,17.);float v=mix(mix(h21(q),h21(q+vec2(1,0)),f.x),mix(h21(q+vec2(0,1)),h21(q+vec2(1,1)),f.x),f.y);r+=v*(k==0?1.-f.z:f.z);}return r;}\n');
const SMOOTH=LIB+`uniform sampler2D A;uniform vec2 S,OFF;uniform float K;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy,n0=u+OFF;float fine=smoothstep(.5,.54,texture(A,u/S).a);u+=(1.-.72*fine)*(vec2(fbm(n0*.035),fbm(n0*.035+40.))-.48)*7.*K+(1.-.7*fine)*(vec2(vn(n0*.18),vn(n0*.18+9.))-.5)*2.2*K;
 float R=mix(5.,1.7,fine)*K;vec4 best=vec4(0);float ws=0.;
 for(int s=0;s<8;s++){float a=float(s)*.7854;vec3 m=vec3(0),q=vec3(0);float n=0.;
  for(int i=1;i<=4;i++)for(int j=-1;j<=1;j++){float b=a+float(j)*.3;vec3 c=texture(A,(u+vec2(cos(b),sin(b))*R*float(i)/4.)/S).rgb;m+=c;q+=c*c;n+=1.;}
  m/=n;q=abs(q/n-m*m);float w=1./(1.+pow(dot(q,vec3(1))*900.,4.));best+=vec4(m,1.)*w;ws+=w;}
 o=vec4(best.rgb/ws,texture(A,u/S).a);}`;
const WATER=LIB+`uniform sampler2D A,B;uniform vec2 S,OFF;uniform float K,line,PAD;out vec4 o;
vec3 T(vec2 u){return texture(A,u/S).rgb;}
float Z(vec2 u){return texture(B,u/S).a;}
float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 dens(vec3 c,float d){return clamp(c-(c-c*c)*(d-1.),0.,1.);}
void main(){vec2 u=gl_FragCoord.xy+PAD,n0=u+OFF;vec3 c=T(u);
 /* pigment gathers at the edge of a wash */
 vec3 g=vec3(0);for(int i=0;i<8;i++){float a=float(i)*.7854;g+=T(u+vec2(cos(a),sin(a))*3.2*K);}g/=8.;
 float e=length(T(u+vec2(1.6*K,0))-T(u-vec2(1.6*K,0)))+length(T(u+vec2(0,1.6*K))-T(u-vec2(0,1.6*K)));
 float darkSide=clamp((L(g)-L(c))*9.,0.,1.);
 float l=L(c);c=mix(vec3(l),c,1.22);
 float step_=6.;float ql=(floor(l*step_)+smoothstep(.25,.75,fract(l*step_)))/step_;c*=mix(1.,(ql+.05)/(l+.05),.55);
 c=mix(c,vec3(1.,.985,.94),.10+.12*smoothstep(.55,.95,l));
 float flow=fbm(n0*.006/K),blot=fbm(n0*.021/K+flow*3.),gran=vn(n0*.62/K)*.6+vn(n0*1.3/K)*.4;
 float bloom=smoothstep(.03,.0,abs(fbm(n0*.0075/K+7.)-.52))*.22;
 c=dens(c,1.+(blot-.48)*1.5+(flow-.48)*.8+darkSide*1.5+smoothstep(.05,.5,e)*.45+bloom);
 float pap=fbm(n0*.33/K)*.6+vn(n0*.9/K)*.4;
 c=dens(c,1.+(gran-.5)*.42*(1.-l*.55)+(pap-.5)*.4);
 /* dry brush: paper sparkling through light washes */
 c=mix(c,vec3(.99,.97,.92),smoothstep(.70,.80,pap)*smoothstep(.35,.8,l)*.6);
 /* pencil underdrawing where forms overlap */
 vec2 w=u+(vec2(vn(n0*.05),vn(n0*.05+5.))-.5)*3.*K;float q=1.1*K,z=Z(w);
 float d=abs(Z(w+vec2(q,0))+Z(w-vec2(q,0))-2.*z)+abs(Z(w+vec2(0,q))+Z(w-vec2(0,q))-2.*z);
 float pen=smoothstep(.006,.03,d)*smoothstep(.22,.55,vn(n0*.09/K)*.6+pap*.55)*line;
 c=mix(c,c*vec3(.34,.27,.27),pen*.8);
 vec3 paper=vec3(.975,.955,.905)-(pap-.5)*.05;
 c=min(c,paper+.02)*(.975+pap*.04);
 o=vec4(pow(c,vec3(1.)),1);}`;
async function paint(canvas,W,H,scene,K=1,line=1,uni={}){
 canvas.width=W;canvas.height=H;const g=canvas.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});g.getExtension('EXT_color_buffer_float');
 const mk=f=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error('link '+g.getProgramInfoLog(p));return p};
 const buf=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,W,H,0,g.RGBA,g.HALF_FLOAT,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f}};
 g.bindVertexArray(g.createVertexArray());g.viewport(0,0,W,H);const a=buf(),b=buf(),u=(p,n)=>g.getUniformLocation(p,n);
 const p=mk(LIB+scene);g.useProgram(p);g.uniform2f(u(p,'S'),W,H);for(const k in uni)g.uniform1f(u(p,k),uni[k]);g.bindFramebuffer(g.FRAMEBUFFER,a.f);g.enable(g.SCISSOR_TEST);
 const t0=performance.now(),Q=uni.tile||48,px=new Float32Array(4);for(let y=0;y<H;y+=Q){for(let x=0;x<W;x+=Q){g.scissor(x,y,Q,Q);g.drawArrays(g.TRIANGLES,0,3);g.readPixels(x,y,1,1,g.RGBA,g.FLOAT,px)}if(g.isContextLost())throw new Error('lost')}
 g.disable(g.SCISSOR_TEST);
 const pass=(f,to,tx,q={})=>{const p=mk(f);g.useProgram(p);g.uniform2f(u(p,'S'),W,H);g.uniform1f(u(p,'K'),K);for(const k in q)g.uniform1f(u(p,k),q[k]);tx.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u(p,'AB'[i]),i)});g.bindFramebuffer(g.FRAMEBUFFER,to);g.drawArrays(g.TRIANGLES,0,3)};
 pass(SMOOTH,b.f,[a.t]);pass(WATER,null,[b.t,a.t],{line});g.finish();return Math.round(performance.now()-t0)}
