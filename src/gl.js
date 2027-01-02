/* ======================= renderer (WebGL2) =======================
   shadow maps + floor lightmap -> mirrored pass for glossy floors ->
   HDR main pass (instanced boxes, decals, halos) -> bloom -> occlusion,
   ink outline and grade                                              */
const GFX={st:0,map:0,sm:1,q:2,auto:1,pbr:1,refl:1,bloom:1,rays:1,grade:1,ink:1};
try{Object.assign(GFX,JSON.parse(localStorage.getItem('sh796-gfx3')||'{}'))}catch(e){}
const LOOK=[
 {fl:[1.02,1.02,1.03],fk:.05,L:[.42,.72,1.15],sun:[1.5,1.36,1.12],amb:[.50,.56,.68],ck:.55,lk:.22,hk:.2,ex:.86,sky:[[.16,.42,.78],[.42,.70,.92]],cl:[1.5,1.5,1.5]},
 {fl:[1.0,.87,.74],fk:.16,L:[1,.42,.72],sun:[1.55,.82,.42],amb:[.38,.31,.42],ck:.9,lk:.6,hk:.45,ex:1,sky:[[.30,.16,.34],[.95,.45,.22]],cl:[1.25,.68,.45]},
 {fl:[.34,.40,.60],fk:.36,L:[.30,.70,1.1],sun:[.30,.34,.54],amb:[.17,.19,.34],ck:.8,lk:1.15,hk:.7,ex:1.0,sky:[[.008,.012,.045],[.03,.035,.10]],cl:[.09,.10,.20]}];
const GLR=(()=>{
 const cvs=document.getElementById('cv'),gl=cvs.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
 if(!gl||!gl.getExtension('EXT_color_buffer_float'))return null;gl.getExtension('OES_texture_float_linear');const AN=gl.getExtension('EXT_texture_filter_anisotropic');
 const H0=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
`;
 const BOXV=`layout(location=0)in vec4 aC;layout(location=1)in vec4 aS;layout(location=2)in vec4 aK;
uniform vec4 uP[3];uniform vec3 uV;uniform float uMir;
void bx(out vec3 p,out vec3 n,out vec3 l){int f=gl_VertexID/6,k=gl_VertexID%6;vec2 q=vec2((k==1||k==2||k==4)?.5:-.5,(k==2||k==4||k==5)?.5:-.5);
 float cy=cos(aC.w),sy=sin(aC.w),cp=cos(aS.w),sp=sin(aS.w);mat3 R=mat3(cy,sy,0.,-sy*cp,cy*cp,sp,sy*sp,-cy*sp,cp);
 float s=dot(R[f],uV)>=0.?.5:-.5;l=f==0?vec3(s,q):f==1?vec3(q.x,s,q.y):vec3(q,s);n=R[f]*s*2.;l*=aS.xyz;p=aC.xyz+R*l;}
vec4 pj(vec3 p){p.z*=uMir;vec4 h=vec4(p,1.);return vec4(dot(uP[0],h),dot(uP[1],h),dot(uP[2],h),1.);}
`;
 const SMV=`layout(location=0)in vec4 aC;layout(location=1)in vec4 aS;layout(location=2)in vec4 aK;layout(location=3)in vec4 aX;layout(location=4)in vec3 aG;
uniform vec4 uP[3];uniform vec3 uV;uniform float uMir;
/* one point of the visible half of a superellipsoid, found from its normal */
void bx(out vec3 p,out vec3 n,out vec3 l,out vec3 q){float cy=cos(aC.w),sy=sin(aC.w),cp=cos(aS.w),sp=sin(aS.w),cr=cos(aX.w),sr=sin(aX.w);
 mat3 R=mat3(cy,sy,0.,-sy*cp,cy*cp,sp,sy*sp,-cy*sp,cp)*mat3(cr,0.,-sr,0.,1.,0.,sr,0.,cr);vec3 v=uV*R;vec3 t=normalize(abs(v.z)<.9?cross(v,vec3(0,0,1)):cross(v,vec3(1,0,0))),b=cross(v,t),m=normalize(t*aG.x+b*aG.y+v*aG.z);
 vec3 a=aS.xyz*.5,s=mix(vec3(-1),vec3(1),step(0.,m)),w=max(a*abs(m),vec3(1e-4));float kh=aX.x,kv=aX.y,qh=kh/(kh-1.),qv=kv/(kv-1.);
 float sh=pow(pow(w.x,qh)+pow(w.y,qh),1./qh);vec2 h=pow(w.xy/sh,vec2(1./(kh-1.)));float dn=pow(pow(sh,qv)+pow(w.z,qv),1./qv);float rad=pow(sh/dn,1./(kv-1.)),z=pow(w.z/dn,1./(kv-1.));
 q=vec3(s.xy*h*rad,s.z*z);l=a*q;l.xy*=1.+aX.z*q.z;vec3 nn=normalize(vec3(m.xy,m.z-aX.z*sh/a.z));n=R*nn;p=aC.xyz+R*l;}
vec4 pj(vec3 p){p.z*=uMir;vec4 h=vec4(p,1.);return vec4(dot(uP[0],h),dot(uP[1],h),dot(uP[2],h),1.);}
`;
 const NOI=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*ns(p);p=p*2.03+7.1;k*=.5;}return a;}
`;
 const LIT=NOI+`uniform sampler2DShadow uS0,uS1;uniform sampler2D uLM,uRf;uniform vec4 uLP[3];uniform vec3 uL,uSun,uAmb,uVw,uFl;uniform float uFk;uniform float uT,uLK,uPx;uniform vec2 uRes;uniform vec3 uOn;
float sh(vec3 p,vec3 n){vec4 h=vec4(p+n*.9,1.);vec3 q=vec3(dot(uLP[0],h),dot(uLP[1],h),dot(uLP[2],h))*.5+.5;if(min(q.x,q.y)<0.||max(q.x,q.y)>1.)return 1.;q.z-=.0012;float s=0.;
 for(int i=0;i<4;i++){vec2 o=vec2((i&1)*2-1,(i&2)-1)*.00028;s+=texture(uS0,vec3(q.xy+o,q.z))*texture(uS1,vec3(q.xy+o*1.3,q.z));}return s*.25;}
uniform vec4 uCk;
float cook(vec3 p){vec2 q=(p.xy-uL.xy/uL.z*max(p.z,0.)-uCk.xy)/uCk.z;float r=length(q);if(r>2.6)return 1.-.05*uCk.w;float e=clamp(uPx/uCk.z*1.5,.012,.05);
 float g=smoothstep(.80-e,.80+e,r)*(1.-smoothstep(1.-e,1.+e,r)),b=0.,k=.055*(1.-r*r*.5);for(int i=-1;i<2;i++){float o=float(i)*.24;b=max(b,1.-smoothstep(.020,.020+e,abs(q.x-o*(1.-.25*q.y*q.y))));b=max(b,1.-smoothstep(.020,.020+e,abs(q.y-o*(1.-.25*q.x*q.x))));}
 float in1=1.-smoothstep(.80-e,.80+e,r),a=atan(q.y,q.x)*10.18,u=(1.-smoothstep(.10,.10+.25*e/.02*.3+.02,abs(fract(a)-.5)))*step(1.,r)*(1.-smoothstep(1.2,2.5,r));
 return 1.+uCk.w*(in1*(.085-.20*b)-g*.17-u*.075-.05*smoothstep(1.,2.4,r));}
vec3 flt(vec3 a,vec3 n,vec3 p){a*=cook(p);float b=dot(n,vec3(.20,.50,.843)),t=mix(.77,.895,smoothstep(.30,.36,b));t=mix(t,1.,smoothstep(.60,.66,b));vec3 lm=p.z<-1.?vec3(0):texture(uLM,(p.xy+n.xy*3.+20.)/vec2(${FX+44}.,${FY+64}.)).rgb;lm/=1.+dot(lm,vec3(.33))*.7;
 float s=dot(n,uL)>.05?sh(p,n):1.;return a*(uFl*t*mix(vec3(.79,.81,.87),vec3(1),s)+lm*uFk*(.6+.4*t));}
float Ld(float d,float px){return 1.-smoothstep(.32*px,1.1*px,abs(d));}
vec3 KK(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}
float L1(float v,float s,float px){float d=abs(fract(v/s+.5)-.5)*s;return(1.-smoothstep(.30*px,1.05*px,d))*clamp(s/px/9.-.45,0.,1.);}
vec3 lit(vec3 a,vec3 n,vec3 p,float gl,float mt){if(uFl.x>0.)return flt(a,n,p);a*=cook(p);float nl=max(dot(n,uL),0.);float s=nl>0.?sh(p,n):0.;
 vec3 lm=p.z<-1.?vec3(0):texture(uLM,(p.xy+n.xy*3.+20.)/vec2(${FX+44}.,${FY+64}.)).rgb*uLK*(1.05-.35*clamp(p.z/60.,0.,1.));lm/=1.+dot(lm,vec3(.33))*.55;
 float fk=n.z*.5+.5;fk=.62+.38*fk+n.y*.10-n.x*.06;
 a=min(a,vec3(.85));a/=1.+.42*max(0.,dot(a,vec3(.33))-.28);vec3 e=uSun*nl*s+uAmb*fk+lm*fk;vec3 c=a*e*(1.-mt*.35);
 vec3 hv=normalize(uL+uVw);float sp=pow(max(dot(n,hv),0.),mix(12.,90.,gl))*gl;c+=(uSun*s*sp*1.6+lm*sp*.9)*mix(vec3(1),a*2.,mt);
 c+=mt*a*(lm+uAmb)*(.35+.5*pow(abs(sin(p.z*.35+(p.x-p.y)*.12)),6.));return c;}
`;
 const P={
 box:[H0+BOXV+`out vec3 vp,vl,vq,vn;flat out vec3 vc;flat out vec4 vm;void main(){vec3 n;bx(vp,n,vl);vq=vl/aS.xyz*2.;vn=n;vc=aK.rgb;vm=vec4(floor(aK.w),fract(aK.w),h1o(aC.xy),max(aS.x,aS.y));gl_Position=pj(vp);}`.replace('void main','float h1o(vec2 p){return fract(sin(dot(floor(p),vec2(12.98,78.23)))*43758.5);}void main'),
 H0+LIT+`in vec3 vp,vl,vq,vn;flat in vec3 vc;flat in vec4 vm;out vec4 o;uniform float uStat,uClip;
float ln(float x,float w,float px){float d=abs(fract(x+.5)-.5);return 1.-smoothstep(w,w+px,d);}
void main(){if(uClip>.5&&(vp.z<.35))discard;vec3 n=normalize(vn),w=uStat>.5?vp:vl+vm.z*40.,a=vc;int m=int(vm.x+.5);float em=vm.y;
 vec2 q=abs(n.z)>.7?w.xy:abs(n.x)>.7?w.yz:w.xz;float g=.12,mt=0.,fd=uOn.x*clamp(2.2/max(uPx,.001)*.30,0.,1.);float px=uPx;
 if(m==11){vec2 v=vp.xy-900.,d=abs(v)/900.;float e=pow(d.x*d.x*d.x+d.y*d.y*d.y,.33333),s=(e-1.)*900.,R=length(v),an=atan(v.y,v.x),L=0.,fa=clamp(2.4-px*1.6,0.,1.),w=px/23.;if(s>0.||n.z<.5)discard;
  if(s>-74.){a=KK(.925,.865,.755);L=max(L1(R,13.,px)*.3,Ld(s+74.,px));float u=(s+40.)/24.,k=abs(fract(an*26.)-.5)*2.,g=px*.06+.02;if(u>0.&&u<1.){a=KK(.74,.33,.25);a=mix(a,KK(.96,.86,.62),smoothstep(-g,g,1.-u*1.05-k));a=mix(a,KK(.22,.47,.55),smoothstep(-g,g,.60-u*1.05-k));}L=max(L,max(Ld(s+40.,px),Ld(s+16.,px)));}
  else if(R<214.){float n1=R<62.?16.:R<118.?32.:48.,r0=R<62.?0.:R<118.?62.:R<172.?118.:172.;L=max(max(Ld(R-62.,px),Ld(R-90.,px)),max(Ld(R-118.,px),Ld(R-145.,px)));L=max(L,max(Ld(R-214.,px*1.3),Ld(R-193.,px)*.6));float q1=an/6.28318*n1+(R<90.?0.:R<118.?.5:R<145.?0.:.5);if(R<172.&&R>34.)L=max(L,Ld((fract(q1+.5)-.5)/n1*6.28318*R,px));if(R>172.)L=max(L,Ld((fract(an/6.28318*56.)-.5)/56.*6.28318*R,px)*.7);
   a=R<172.?(R>118.&&R<145.?KK(.935,.895,.82):KK(.965,.945,.905)):KK(.955,.945,.925);
   if(R>150.&&R<170.){float u=(R-150.)/20.,k=abs(fract(an/6.28318*72.)-.5)*2.,g=px*.07+.02;a=KK(.77,.36,.27);a=mix(a,KK(.97,.89,.70),smoothstep(-g,g,1.-u*1.02-k));a=mix(a,KK(.25,.50,.58),smoothstep(-g,g,.56-u*1.02-k));L=max(Ld(R-150.,px),Ld(R-170.,px));}}
  else{vec2 c=floor(vp.xy/23.),f=fract(vp.xy/23.)-.5,z=f*23.;float dm=max(abs(f.x),abs(f.y)),od=mod(c.x+c.y,2.),hh=h1(c+7.),de=clamp(2.6-px*3.2,0.,1.);a=KK(.935,.948,.958);a*=1.-.045*h1(c+3.)*fa;L=max(L1(vp.x,23.,px),L1(vp.y,23.,px))*.8;
    /* plates: cut corners, gratings, hatches, bolts, a small ornament */
    float oc=max(dm*23.,(abs(z.x)+abs(z.y))*.707+1.9);L=max(L,Ld(oc-9.6,px)*.38*de);vec2 q4=abs(z)-vec2(9.9);L=max(L,(1.-smoothstep(.45,.45+px,length(q4)))*.8*de);
    if(hh<.10&&oc<7.6){L=max(L,max(L1(z.x+z.y*0.,1.9,px*.8),Ld(oc-7.5,px))*.9*de);a*=mix(1.,.90,fa);}
    else if(hh<.20){L=max(L,Ld(oc-6.2,px)*.5*de);a=mix(a,KK(.86,.90,.925),step(oc,6.2)*fa);}
    else if(hh<.27){float s=abs(fract((z.x+z.y)/5.)-.5);if(abs(z.y)<2.6&&abs(z.x)<9.){a=mix(a,mix(KK(.97,.83,.45),KK(.45,.50,.56),smoothstep(.25-px*.1,.25+px*.1,s)),fa*.85);}L=max(L,(abs(z.x)<9.?Ld(abs(z.y)-2.6,px):0.)*.7*de);}
    else if(hh<.36){float k=abs(z.x)+abs(z.y),g1=px;a=mix(a,KK(.55,.74,.84),(1.-smoothstep(4.6-g1,4.6+g1,k))*fa);a=mix(a,KK(.95,.96,.965),(1.-smoothstep(2.9-g1,2.9+g1,k))*fa);a=mix(a,KK(.80,.42,.33),(1.-smoothstep(1.5-g1,1.5+g1,k))*fa);}
   if(abs(v.x)<28.){float y=vp.y/46.,k=max(abs(fract(y)-.5)*46.,abs(v.x));L=max(Ld(abs(v.x)-27.,px),L1(vp.y,46.,px)*.4);a=KK(.965,.95,.915);a=mix(a,KK(.80,.42,.33),1.-smoothstep(15.-px,15.+px,k));a=mix(a,KK(.97,.90,.74),1.-smoothstep(11.-px,11.+px,k));a=mix(a,KK(.28,.52,.60),1.-smoothstep(6.-px,6.+px,k));}}
  a*=1.-L*.36;m=0;em=0.;}
 bool F=uFl.x>0.;float nz=F?.5:ns(q*.9)*.6+ns(q*3.1)*.4;float LN=0.;
 if(F&&m!=6&&m!=16&&m<20){fd=0.;float big=uStat*step(9.,vm.w);
  if(m==1){vec2 r=q.yx;if(abs(n.z)>.7)r=q;float id=floor(r.y/6.);a*=.95+.07*h1(vec2(id,3.));LN=L1(r.y,6.,px)*.8;LN=max(LN,L1(r.x+id*17.,46.,px)*.6*step(.5,fract(r.y/6.)+1.));}
  else if(m==2){LN=max(L1(q.x,12.,px),L1(q.y,12.,px))*.55;a*=.975+.035*h1(floor(q/12.+.5));}
  else if(m==3||m==8||m==19||m==0){LN=max(L1(q.x,m==8?26.:20.,px),abs(n.z)>.7?L1(q.y,m==8?26.:20.,px):L1(q.y+4.,m==3?12.:17.,px))*.5*big;}
  else if(m==14){LN=max(L1(q.x,24.,px)*.45,max(Ld(q.y-5.,px),Ld(q.y-31.5,px))*.6)*step(abs(n.z),.7);if(abs(n.z)<.7&&q.y<5.)a*=vec3(.93,.90,.85);}
  else if(m==15){float z=step(abs(n.z),.7)*step(5.5,q.y)*step(q.y,30.);LN=max(L1(q.x+q.y,10.,px),L1(q.x-q.y,10.,px))*.34*z;LN=max(LN,max(Ld(q.y-5.,px),Ld(q.y-30.5,px))*.6*step(abs(n.z),.7));if(abs(n.z)<.7&&q.y<5.)a*=vec3(.93,.90,.85);}
  else if(m==7&&uStat<.5){float u=atan(vq.x,vq.y+.001)*2.1+vm.z*57.,k=ns(vec2(u,vl.z*.34+vm.z*31.))*.7+ns(vec2(u*2.1+3.,vl.z*.22))*.3;a*=mix(1.,mix(.85,1.,smoothstep(.40,.45,k)),clamp(1.5-px*3.,0.,1.));}
  else if(m==4){float ro=floor(q.y/3.4);LN=max(L1(q.y,3.4,px),L1(q.x+mod(ro,2.)*4.5,9.,px))*.55;a*=.95+.08*h1(vec2(floor(q.x/9.+mod(ro,2.)*.5),ro));}
  else if(m==5){float k=ns(q*.10)+.35*ns(q*.4);a*=mix(.93,1.03,smoothstep(.62,.66,k));vec2 c=floor(q/5.),f=fract(q/5.);float h=h1(c);a*=1.-.20*step(h,.42)*step(abs(f.x-.5+.12*(f.y-.5)),.05)*step(abs(f.y-.5),.2)*clamp(2.2-px*2.5,0.,1.);}
  else if(m==9){a*=mix(.94,1.,smoothstep(.5,.54,ns(q*.09)));}
  else if(m==10){float w=q.x*.5+q.y*.32+ns(q*.05)*7.;a*=mix(.95,1.,smoothstep(.45,.5,ns(q*.08)));LN=L1(w*3.,9.,px)*.35*step(.42,ns(q*.12+5.));}
  else if(m==13){float d=abs(fract(q.x/12.)-.5)*2.,e=fract(q.y/12.);a*=1.-.10*step(abs(d-e),.16);}
  else if(m==17){a*=mix(.86,1.06,smoothstep(.47,.5,ns(q*1.1+vm.z*7.)));}
  else if(m==18){a*=mix(.86,1.04,smoothstep(.46,.49,fb(q*.16+vm.z*5.)));}
  a*=1.-LN*.42;}
 else if(m==0){a*=1.+(nz-.5)*.10*fd;}
 else if(m==1){vec2 r=q.yx;if(abs(n.z)>.7)r=q;float id=floor(r.y/7.);a*=mix(1.,(.86+.26*h1(vec2(id,3.)))*(1.-.28*ln(r.y/7.,.02,px*.2))*(.92+.16*ns(vec2(r.x*.25+id*9.,r.y*3.))),fd);g=.35;}
 else if(m==2){float s=14.;float l=max(ln(q.x/s,.012,px*.09),ln(q.y/s,.012,px*.09));vec2 id=floor(q/s);a*=mix(1.,(1.-.34*l)*(.93+.14*h1(id)),fd);g=.75;}
 else if(m==3){float r=smoothstep(.56,.78,fb(q*.13+vm.z*9.));float sc=smoothstep(.93,1.,ns(vec2(q.x*.35+q.y*.2,q.y*7.)));a=mix(a,vec3(.20,.075,.03),r*.55*fd);a*=1.+sc*.35*fd-(ln(q.y/9.,.015,px*.12)*.22)*fd;mt=.75-r*.5*fd;g=.7-r*.4;}
 else if(m==4){float ro=floor(q.y/3.);vec2 b=vec2(q.x/8.+mod(ro,2.)*.5,q.y/3.);float l=max(ln(b.x,.02,px*.14),ln(b.y,.05,px*.34));a*=mix(1.,(.84+.3*h1(floor(b)))*(1.-.35*l),fd);}
 else if(m==5){float k=ns(q*.18),j=ns(q*2.4);a*=.78+.32*k+.34*j*fd;a+=vec3(.02,.03,0)*step(.9,h1(floor(q*1.4)))*fd;}
 else if(m==6&&F){float r=ns(q*.16+uT*.20)+ns(q*.21-uT*.17);a*=mix(.94,1.,smoothstep(.95,.98,r));a=mix(a,vec3(1),.55*(1.-smoothstep(.012,.03,abs(r-1.22))));g=0.;}
 else if(m==6){float r=ns(q*.35+uT*.35)+ns(q*.6-uT*.28);a*=.75+.3*r;a+=vec3(.5,.6,.7)*smoothstep(1.42,1.6,r)*.55;g=1.;}
 else if(m==7){a*=1.+(ns(q*1.6)-.5)*.13*fd;g=.04;}
 else if(m==8){a*=mix(1.,.82+.28*ns(q*.35)+.10*nz,fd);g=.25;}
 else if(m==9){a*=.78;a*=.93+.1*ns(q*.3);a+=step(.985,h1(floor(q*2.)+floor(uT*2.)))*.5*fd;}
 else if(m==10){a*=.9+.14*(.5+.5*sin(q.x*.55+q.y*.35+ns(q*.12)*9.))*fd+.08*nz;}
 else if(m==13){float d=abs(fract(q.x/12.)-.5)*2.,e=fract(q.y/12.);a*=1.+(.13*step(abs(d-e),.18)-.05+.1*(nz-.5))*fd;}
 else if(m==16){vec2 c=floor(q/3.);float h=h1(c);vec2 f=fract(q/3.)-.5;a+=vec3(.10,.03,.20)*smoothstep(.45,.75,fb(q*.025))*.7;em=max(em,0.);a+=step(.9,h)*(1.-smoothstep(.10,.22,length(f)))*(.4+.6*sin(uT*2.+h*90.)*.5+.3)*vec3(1.6,1.7,2.2);g=.8;}
 else if(m==17){a*=.76+.5*ns(q*1.5+vm.z*7.);}
 else if(m==18){a*=.66+.62*fb(q*.22+vm.z*5.);}
 else if(m==19){float v=abs(fb(q*.06+vm.z)-.5);a*=mix(1.,.95+.08*nz-.22*(1.-smoothstep(0.,.035,v)),fd);g=.7;}
 else if(m==21){vec3 gd=vec3(.88,.47,.06);float k=0.;if(abs(n.z)<.75){k=max(step(vq.z,-.80),step(.0,vq.y)*(1.-smoothstep(.05,.09,abs(vq.x))));float z=fract(atan(vq.x,vq.y)*4.5);k*=.62+.38*step(.35,abs(z-.5)*2.);}if(!F)a*=1.+(ns(q*1.6)-.5)*.12*fd;a=mix(a,F?vec3(.80,.50,.12):gd,k);em=0.;g=.2+k*.4;mt=k*.4;}
 else if(m==22){float s=ns(vec2(q.x*2.6+vm.z*9.,q.y*.9))*.6+ns(q*3.4)*.4;if(F)a=a*mix(.88,1.10,smoothstep(.46,.52,s));else a=a*(.72+.62*s)+.012*s;g=.03;}
 vec3 c=lit(a,n,vp,g,mt*uOn.x);if(uStat<.5&&!F){float rm=pow(1.-clamp(dot(n,uVw),0.,1.),2.6);c+=(a*.7+.05)*rm*(uAmb*1.5+uSun*.22);}
 if(uStat>.5&&n.z>.9&&vp.z<.25&&vp.z>-.5&&uOn.y>.5&&g>.4){vec2 uv=gl_FragCoord.xy/uRes;float r=(m==6)?1.:g;vec2 d=(vec2(ns(q*.5),ns(q*.5+9.))-.5)*(m==6?.016:.0035);vec3 f=(texture(uRf,uv+d).rgb*2.+texture(uRf,uv+d*2.+vec2(0,.0025)).rgb+texture(uRf,uv+d+vec2(.0016,-.002)).rgb)*.25;f=min(f,vec3(1.4));c=mix(c,f,.05)+f*r*r*.42;}
 if(F){vec3 e=mix(vc,vec3(1),.05*em);c=mix(c,e,smoothstep(.02,.6,em));}else c=mix(c,vc*(1.3+em*2.6),smoothstep(.02,.6,em));o=vec4(c,F?em>.988?1.:(uStat>.5?.03:.54)+.42*fract(dot(floor(vc*97.+.5),vec3(.317,.571,.193))+float(m)*.137):1.);}`],
 smo:[H0+SMV+`out vec3 vp,vl,vq,vn;flat out vec3 vc;flat out vec4 vm;float h1o(vec2 p){return fract(sin(dot(floor(p),vec2(12.98,78.23)))*43758.5);}void main(){vec3 n;bx(vp,n,vl,vq);vn=n;vc=aK.rgb;vm=vec4(floor(aK.w),fract(aK.w),h1o(aS.xy*7.+aK.xy*31.),max(aS.x,aS.y));gl_Position=pj(vp);}`,0],
 ssd:[H0+SMV+`void main(){vec3 p,n,l,q;bx(p,n,l,q);gl_Position=pj(p);}`,H0+`void main(){}`],
 shd:[H0+BOXV+`void main(){vec3 p,n,l;bx(p,n,l);gl_Position=pj(p);}`,H0+`void main(){}`],
 dec:[H0+`layout(location=0)in vec4 aO;layout(location=1)in vec4 aU;layout(location=2)in vec4 aW;layout(location=3)in vec4 aR;uniform vec4 uP[3];uniform float uMir;out vec3 vp;out vec2 vt;flat out vec3 vn;flat out float ve;
void main(){int k=gl_VertexID;vec2 q=vec2((k==1||k==2||k==4)?1.:0.,(k==2||k==4||k==5)?1.:0.);vp=aO.xyz+aU.xyz*q.x+aW.xyz*q.y;vn=normalize(cross(aU.xyz,aW.xyz));if(vn.x+vn.y+vn.z<0.)vn=-vn;ve=aO.w;vt=(aR.xy+aR.zw*q)/vec2(4096.,${ATH}.);vec3 p=vp;p.z*=uMir;vec4 h=vec4(p,1.);gl_Position=vec4(dot(uP[0],h),dot(uP[1],h),dot(uP[2],h)-.00008,1.);}`,
 H0+LIT+`in vec3 vp;in vec2 vt;flat in vec3 vn;flat in float ve;out vec4 o;uniform sampler2D uA;uniform float uClip,uFin;void main(){if(uClip>.5&&vp.z<.35)discard;vec4 t=texture(uA,vt);if(t.a<.02)discard;vec3 a=t.rgb/t.a;vec3 c=lit(a,vn,vp,.1,0.);c=mix(c,uFl.x>0.?a:a*(.75+ve*1.5),smoothstep(0.,.5,ve));if(uFin>.5)c=pow(c,vec3(1./2.2));o=vec4(c*t.a,t.a);}`],
 lm:[H0+`layout(location=0)in vec4 a0;layout(location=1)in vec4 a1;layout(location=2)in vec4 a2;out vec2 q,w;flat out vec4 c,rc;uniform float uT;void main(){int k=gl_VertexID;q=vec2((k==1||k==2||k==4)?1.:-1.,(k==2||k==4||k==5)?1.:-1.);w=a0.xy+q*a0.z;rc=a2;float f=a1.w>0.?.86+.14*sin(uT*9.+a0.x)+.08*sin(uT*23.+a0.y):1.;c=vec4(a1.rgb*a0.w*f,1.);gl_Position=vec4((w+20.)/vec2(${FX+44}.,${FY+64}.)*2.-1.,0.,1.);}`,
 H0+`in vec2 q,w;flat in vec4 c,rc;out vec4 o;void main(){float d=1.-dot(q,q);if(d<=0.)discard;vec2 e=min(w-rc.xy,rc.zw-w);d*=d*clamp(min(e.x,e.y)*.5+.5,0.,1.);o=vec4(c.rgb*d,1.);}`],
 hal:[H0+`layout(location=0)in vec4 a0;layout(location=1)in vec4 a1;uniform vec4 uP[3];uniform vec2 uSc;out vec2 q;flat out vec3 c;void main(){int k=gl_VertexID;q=vec2((k==1||k==2||k==4)?1.:-1.,(k==2||k==4||k==5)?1.:-1.);vec4 h=vec4(a0.xyz,1.);c=a1.rgb*a1.w;gl_Position=vec4(dot(uP[0],h)+q.x*a0.w*uSc.x,dot(uP[1],h)+q.y*a0.w*uSc.y,dot(uP[2],h)-.02,1.);}`,
 H0+`in vec2 q;flat in vec3 c;out vec4 o;uniform float uK;void main(){float d=max(0.,1.-length(q));o=vec4(c*uK*d*d*d,0.);}`],
 bg:[H0+`void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,1.,1.);}`,
 H0+LIT+`out vec4 o;uniform vec3 uCam;
vec3 K(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}
void main(){vec2 w=(gl_FragCoord.xy-.5*uRes)*uPx*vec2(1,-1)+uCam.xy;float A=(w.x-${OU}.)/${Q2},B=(w.y-${OV}.-6.*${CE})/${Q2*SE};vec2 p=vec2(A+B,B-A)*.5,d=(p-vec2(${YC[0]}.,${YC[1]}.))/vec2(${YA}.,${YB}.);
 float e=pow(pow(abs(d.x),3.)+pow(abs(d.y),3.),1./3.),s=(e-1.)*900.,aa=uPx*1.2,t=atan(d.y,d.x)*48.;vec3 c;
 if(s<0.){c=K(.93,.90,.84);}
 else{float n=ns(p*.006),m=ns(p*.021+4.);c=mix(K(.79,.86,.58),K(.86,.88,.64),smoothstep(.40,.60,n));c=mix(c,K(.73,.83,.54),smoothstep(.58,.66,m)*.7);
  vec2 g=floor(p/7.),f=fract(p/7.);c*=1.-.16*step(h1(g),.34)*step(abs(f.x-.5+.16*(f.y-.5)),.07)*step(abs(f.y-.5),.24)*clamp(1.8-uPx,0.,1.);
  float path=smoothstep(34.,30.,abs(s-92.+8.*sin(t*.5)));path=max(path,step(0.,d.x)*step(0.,d.y)*smoothstep(46.,42.,abs(p.x-p.y+${YC[1]-YC[0]}.+30.*sin((p.x+p.y)*.006))));c=mix(c,K(.86,.77,.56),path);
  float rv=abs(p.x+620.+90.*sin(p.y*.0052)+40.*sin(p.y*.013));float W1=34.;c=mix(c,K(.93,.87,.66),smoothstep(W1+14.,W1+10.,rv));if(rv<W1){c=K(.45,.72,.86);c=mix(c,K(.80,.92,.96),.8*(1.-smoothstep(.8,2.2,abs(ns(vec2(p.x*.05,p.y*.02-uT*.12))-.5)*60.)));}
  c*=mix(.80,1.,smoothstep(0.,26.,s));c=mix(c,K(.84,.89,.88),.55*smoothstep(-300.,-1500.,p.x+p.y));}
 vec3 z=vec3(p,-6.);if(uFl.x>0.)c=(s<0.?c*cook(z):c)*uFl;else c=c*(uSun*.55+uAmb)*(s<0.?cook(z)*.8:1.);o=vec4(c,1.);}`],
 dn:[0,H0+`out vec4 o;uniform sampler2D uH;uniform vec2 uR;uniform float uTh;void main(){vec2 u=gl_FragCoord.xy/uR,t=1./vec2(textureSize(uH,0));vec3 c=vec3(0);for(int i=0;i<4;i++)c+=min(texture(uH,u+vec2((i&1)*2-1,(i&2)-1)*t).rgb,vec3(12.));c*=.25;if(uTh>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uTh,uTh*2.2,l);}o=vec4(c,1.);}`],
 up:[0,H0+`out vec4 o;uniform sampler2D uH;uniform vec2 uR;void main(){vec2 u=gl_FragCoord.xy/uR,t=1./vec2(textureSize(uH,0));vec3 c=texture(uH,u).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2((i&1)*2-1,(i&2)-1);c+=texture(uH,u+d*t).rgb+texture(uH,u+(i<2?vec2(d.x,0):vec2(0,d.x))*t).rgb*2.;}o=vec4(c/16.,1.);}`],
 cmp:[0,H0+NOI+`out vec4 o;uniform sampler2D uH,uB,uD;uniform vec2 uRes;uniform float uEx,uPxu,uT,uM;uniform vec4 uOn;uniform vec3 uFl;
float D(vec2 u){return -texture(uD,u).r*3200.;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=gl_FragCoord.xy/uRes,t=1./uRes;vec3 c=texture(uH,u).rgb;float d=D(u);
 if(uFl.x>0.){float f=clamp((uPxu-.55)*.75,0.,1.);if(d>-3199.){
   if(uOn.y>.5&&uPxu>.9&&texture(uH,u).a<.985){float r=clamp(3.*uPxu,2.,18.),a=0.,j0=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));for(int i=0;i<7;i++){float an=(float(i)+j0)*2.39996;vec2 q=vec2(cos(an),sin(an))*r*sqrt((float(i)+j0)/7.)*t;float k=D(u+q)+D(u-q)-2.*d;a+=clamp(k*.15,0.,1.)*(1.-smoothstep(9.,24.,k));}c*=1.-vec3(.27,.23,.17)*min(a/7.*1.7,1.);}
   if(uOn.w>.5){float i0=texture(uH,u).a,i1=texture(uH,u+vec2(t.x,0)).a,i2=texture(uH,u+vec2(0,t.y)).a,i3=texture(uH,u-vec2(t.x,0)).a,i4=texture(uH,u-vec2(0,t.y)).a,mxi=max(max(max(i0,i1),max(i2,i3)),i4),fg=step(.5,mxi),no=step(.985,mxi);
   float w=mix(clamp(uPxu*.13,.8,1.3),clamp(uPxu*.19,1.,2.1),fg);vec2 x=vec2(w,0)*t,y=vec2(0,w)*t;float l=D(u-x),r=D(u+x),b=D(u-y),e=D(u+y),k=uPxu/w,p=2.*d-l-r,q=2.*d-b-e,cr=max(abs(p),abs(q))*k,si=max(p,q),id=max(abs(i0-i1),abs(i0-i2));
   float ink=max(max(smoothstep(.75,1.5,cr)*mix(.40,.44,fg),smoothstep(1.2,3.,si)*mix(.62,.92,fg)),smoothstep(.035,.10,id)*mix(.34,.62,fg));c=mix(c,mix(c*c*.34+.02*uFl,c*c*.10+.006*uFl,fg),ink*f*(1.-no));}}
  c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.05)*.972+.020;o=vec4(c,0.);return;}
 if(d>-3199.){float a=0.;float r=3.6*uPxu,j0=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));for(int i=0;i<9;i++){float fi=(float(i)+j0)/9.,an=(float(i)+j0)*2.39996;vec2 q=vec2(cos(an),sin(an))*r*(.25+1.75*sqrt(fi))*t;float k=D(u+q)+D(u-q)-2.*d;a+=.5*clamp(k*.10,0.,1.)*(1.-smoothstep(7.,20.,k));}
  float lm=dot(c,vec3(.33));c*=1.-min(a*.24,.5)*(1.-smoothstep(.9,2.,lm));
  if(uOn.w>.5){float w=clamp(uPxu*.42,.8,2.2);vec2 x=vec2(w,0)*t,y=vec2(0,w)*t;float l=D(u-x),rr=D(u+x),up=D(u+y),dw=D(u-y);float e=max(2.*d-l-rr,2.*d-up-dw);float ink=smoothstep(1.6,4.5,e)*clamp((uPxu-.7)*.8,0.,1.);c*=1.-ink*.62;}}
 if(uOn.x>.5)c+=texture(uB,u).rgb*.55;c*=uEx;
 if(uOn.z>.5){c=aces(c*.86);c=pow(c,vec3(1./2.2));vec3 lo=uM<.5?vec3(1.,1.,1.02):uM<1.5?vec3(1.05,.97,.98):vec3(.96,.98,1.09);float l=dot(c,vec3(.3,.59,.11));c=mix(c*lo,c,smoothstep(.2,.8,l));c=mix(vec3(l),c,1.14);vec2 v=u-.5;c*=1.-dot(v,v)*.42;}else c=pow(clamp(c,0.,1.),vec3(1./2.2));
 o=vec4(c+(h1(gl_FragCoord.xy+fract(uT))-.5)/200.,1.);}`]};
 P.fxa=[0,H0+`out vec4 o;uniform sampler2D uH;uniform vec2 uR;float Y(vec2 u){return dot(texture(uH,u).rgb,vec3(.3,.59,.11));}
void main(){vec2 u=gl_FragCoord.xy/uR,t=1./uR;vec4 m4=texture(uH,u);vec3 m=m4.rgb;/* a drawn figure is smooth already */if(m4.a>.5){o=vec4(m,1.);return;}float M=dot(m,vec3(.3,.59,.11)),a=Y(u+vec2(-1,-1)*t),b=Y(u+vec2(1,-1)*t),c=Y(u+vec2(-1,1)*t),d=Y(u+vec2(1,1)*t),lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));
 if(hi-lo<max(.04,hi*.10)){o=vec4(m,1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=1./(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03125,.0078));g=clamp(g*r,-6.,6.)*t;
 vec3 A=.5*(texture(uH,u-g/6.).rgb+texture(uH,u+g/6.).rgb),B=A*.5+.25*(texture(uH,u-g*.5).rgb+texture(uH,u+g*.5).rgb);float l=dot(B,vec3(.3,.59,.11));o=vec4(l<lo||l>hi?A:B,1.);}`];
 P.drw=[H0+`layout(location=0)in vec3 aP;layout(location=1)in vec2 aT;uniform vec4 uP[3];out vec3 vp;out vec2 vt;void main(){vp=aP;vt=aT;vec4 h=vec4(aP,1.);gl_Position=vec4(dot(uP[0],h),dot(uP[1],h),dot(uP[2],h)-.00012,1.);}`,
 H0+`in vec3 vp;in vec2 vt;out vec4 o;uniform sampler2D uA,uLM;uniform vec3 uFl,uSun,uAmb;uniform float uFk,uLK;
void main(){vec4 t=texture(uA,vt);if(t.a<.4)discard;vec3 a=t.rgb/t.a;a=mix(a/12.92,pow((a+.055)/1.055,vec3(2.4)),step(.04045,a));vec3 lm=texture(uLM,(vp.xy+20.)/vec2(${FX+44}.,${FY+64}.)).rgb;lm/=1.+dot(lm,vec3(.33))*.7;o=vec4(a*(uFl.x>0.?uFl+lm*uFk:uSun*.52+uAmb*.7+lm*uLK*.5),.992);}`];
 /* figures: a cut-out that stands upright at the feet; its lowest part lies on the floor (not for a rider, whose legs hang by the horse). The corner of the picture falls exactly on a pixel */
 P.spr=[H0+`layout(location=0)in vec4 a0;layout(location=1)in vec4 a1;layout(location=2)in vec4 a2;layout(location=3)in vec4 a3;uniform vec4 uP[3];uniform vec2 uRes;uniform float uPx;uniform sampler2D uLM;out vec2 vt;flat out float vs;flat out vec3 vl;
void main(){int b=gl_VertexID/6,k=gl_VertexID%6;vec2 q=vec2((k==1||k==2||k==4)?1.:0.,(k==2||k==4||k==5)?1.:0.);float S=1./(uPx*a2.x),hp=max(a0.w,0.)*a2.x,ya=b==0?0.:b==1?a2.w-hp:a2.w,yb=b==0?a2.w-hp:b==1?a2.w:a1.w;vec2 c=vec2(q.x*a1.z,mix(ya,yb,q.y));
 vec4 h=vec4(a0.xyz,1.);vec3 p=vec3(dot(uP[0],h),dot(uP[1],h),dot(uP[2],h));vec2 s=(p.xy*.5+.5)*uRes;s=floor(vec2(s.x-a2.z*S,s.y+a2.w*S)+.5)+vec2(c.x,-c.y)*S;float dv=(a2.w-c.y)/a2.x,K=1./1600.;
 p.z+=(a0.w<-.9||dv<0.&&a0.w>-.1?${CE/SE}*dv:-${SE/CE}*dv)*K-(a3.x+(b>0&&a0.w>0.?4.6:0.))*K;gl_Position=vec4(s/uRes*2.-1.,p.z,1.);vt=(a1.xy+c)/vec2(${SPR.SW}.,${SPR.SH}.);vs=a2.y;vec3 lm=texture(uLM,(a0.xy+20.)/vec2(${FX+44}.,${FY+64}.)).rgb;vl=lm/(1.+dot(lm,vec3(.33))*.7);}`,
 H0+`in vec2 vt;flat in float vs;flat in vec3 vl;out vec4 o;uniform sampler2D uA,uB;uniform vec3 uFl,uSun,uAmb;uniform float uFk,uLK,uLf;void main(){vec4 t=vs<.5?texture(uA,vt):texture(uB,vt);if(t.a<.05)discard;vec3 a=t.rgb/t.a;if(uFl.x>0.){a=pow(a,vec3(uLf));o=vec4(min(a*pow(uFl+vl*uFk*.6,vec3(1./2.2)),vec3(1))*t.a,t.a);return;}a=mix(a/12.92,pow((a+.055)/1.055,vec3(2.4)),step(.04045,a));o=vec4(a*(uSun*.52+uAmb*.7+vl*uLK*.5)*t.a,t.a);}`];
 /* a soft spot under the feet */
 P.spt=[H0+`layout(location=0)in vec4 a0;layout(location=3)in vec4 a3;uniform vec4 uP[3];out vec2 q;void main(){int k=gl_VertexID;q=vec2((k==1||k==2||k==4)?1.:-1.,(k==2||k==4||k==5)?1.:-1.);float c=cos(a3.w),s=sin(a3.w);vec2 r=q*a3.yz;vec4 h=vec4(a0.xy+vec2(r.x*c-r.y*s,r.x*s+r.y*c),a0.z+.3,1.);gl_Position=vec4(dot(uP[0],h),dot(uP[1],h),dot(uP[2],h)-.0006,1.);}`,H0+`in vec2 q;out vec4 o;void main(){float d=length(q);if(d>1.)discard;o=vec4(vec3(.02,.02,.06),1.)*.26*(1.-smoothstep(.55,1.,d));}`];
 P.smo[1]=P.box[1];for(const k of['dn','up','cmp','fxa'])P[k][0]=P.bg[0];
 const G={};
 /* the big surface shader is made in two versions, one for each style; only the wanted one is translated,
    because the translation is the longest part of the first visit */
 {const S=P.box[1],V=(fn,st)=>{let q=fn(S);for(const[x,y]of[['bool F=uFl.x>0.;','const bool F='+(st?'false':'true')+';']]){if(!q.includes(x))console.error('style shader',x);q=q.replace(x,()=>y)}return q},line=(q,ok)=>q.split('\n').filter(l=>!/^ else if\(m==\d+(&&F)?\)/.test(l)||ok(+l.match(/m==(\d+)/)[1],l.includes('&&F)'))).join('\n');
  const flat=V(q=>{const i=q.indexOf('vec3 lit('),j=q.indexOf('return c;}',i)+10;return line(q.slice(0,i)+'vec3 lit(vec3 a,vec3 n,vec3 p,float gl,float mt){return flt(a,n,p);}'+q.slice(j),(m,F)=>m===6?F:m===16||m>=20)},0),
   rich=V(q=>{const i=q.indexOf(' if(F&&m!=6'),j=q.indexOf('\n else if(m==0)',i);return line(q.slice(0,i)+' if(m<0){}'+q.slice(j),(m,F)=>!F).replace('if(uFl.x>0.)return flt(a,n,p);','')},1);
  P.boxR=[P.box[0],rich];P.smoR=[P.smo[0],rich];P.box=[P.box[0],flat];P.smo=[P.smo[0],flat]}
 /* programs go to the driver together and are translated side by side; nobody waits for them here,
    link() is called from the first picture, when ready() says that they are done */
 const PSC=gl.getExtension('KHR_parallel_shader_compile'),PAIR=[['box','smo'],['boxR','smoR']];
 const begin=k=>{if(G[k])return;const pr=gl.createProgram(),sh=[gl.VERTEX_SHADER,gl.FRAGMENT_SHADER].map((ty,i)=>{const s=gl.createShader(ty);gl.shaderSource(s,P[k][i]);gl.compileShader(s);gl.attachShader(pr,s);return s});gl.linkProgram(pr);G[k]={pr,sh}};
 const done=k=>!!G[k]&&(!!G[k].U||!PSC||gl.getProgramParameter(G[k].pr,PSC.COMPLETION_STATUS_KHR));
 function read(k){const{pr,sh,U:u}=G[k];if(u)return;if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){const m=k+' '+sh.map(s=>gl.getShaderInfoLog(s)||'').join(' ')+' '+gl.getProgramInfoLog(pr);console.error(m);throw new Error('shader '+m)}
  const U={},n=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);let tu=0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(pr,i),nm=a.name.replace('[0]','');U[nm]={l:gl.getUniformLocation(pr,a.name),t:a.type,s:a.size,u:(a.type===gl.SAMPLER_2D||a.type===gl.SAMPLER_2D_SHADOW)?tu++:-1}}G[k].U=U}
 /* rs: the style on the screen; it follows the setting as soon as its programs are there */
 let rs=GFX.st?1:0;PAIR[rs].forEach(begin);for(const k in P)if(!PAIR.flat().includes(k))begin(k);gl.flush();
 const ready=()=>Object.keys(G).every(done),link=()=>Object.keys(G).forEach(read),has=st=>PAIR[st?1:0].every(k=>G[k]&&G[k].U);
 function style(){const w=GFX.st?1:0;if(w===rs)return;PAIR[w].forEach(begin);if(!PAIR[w].every(done))return;PAIR[w].forEach(read);rs=w}
 let cur;function use(k,u){cur=G[k];gl.useProgram(cur.pr);set(u)}
 function set(u){for(const n in u){const a=cur.U[n],v=u[n];if(!a)continue;if(a.u>=0){gl.activeTexture(gl.TEXTURE0+a.u);gl.bindTexture(gl.TEXTURE_2D,v);gl.uniform1i(a.l,a.u)}else if(a.t===gl.FLOAT)gl.uniform1f(a.l,v);else if(a.t===gl.FLOAT_VEC2)gl.uniform2fv(a.l,v);else if(a.t===gl.FLOAT_VEC3)gl.uniform3fv(a.l,v);else gl.uniform4fv(a.l,v)}}
 function geo(n){const vao=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(let i=0;i<n;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,n*16,i*16);gl.vertexAttribDivisor(i,1)}return{vao,b,n:0,s:n*4}}
 /* half-sphere of directions around the camera axis, two levels of detail */
 function dome(rings,seg){const v=[0,0,1],ix=[];rings.forEach((a,r)=>{for(let i=0;i<seg;i++){const q=(i+r*.5)/seg*2*PI,s=sin(a*PI/180);v.push(cos(q)*s,sin(q)*s,cos(a*PI/180));const n=(i+1)%seg;if(!r)ix.push(0,1+i,1+n);else{const A=1+(r-1)*seg,B=1+r*seg;ix.push(A+i,B+i,A+n,A+n,B+i,B+n)}}});const vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return{vb,ib,n:ix.length}}
 const DO=[dome([40,92],8),dome([26,58,94],10),dome([16,34,52,70,84,96],18),dome([12,26,40,54,67,79,90,97],30)];
 function geoS(){const b=gl.createBuffer(),va=DO.map(m=>{const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,64,i*16);gl.vertexAttribDivisor(i,1)}gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.bindVertexArray(null);return a});return{b,va,n:0,s:16}}
 /* smooth shapes are sorted into four groups by their size on the screen; each group gets its own level of detail */
 const OB=new Float32Array(16*76000),OG=new Uint8Array(76000);
 function order(g,s,n,px,dyn){const k=GFX.q>0?px:px*.62,c=[0,0,0,0];for(let i=0;i<n;i++){const j=i*16,a=Math.max(s[j+4],s[j+5],s[j+6])*k,b=a<10?0:a<30?1:a<90?2:3;OG[i]=b;c[b]++}
  const o=[0,c[0],c[0]+c[1],c[0]+c[1]+c[2]];g.c=c;for(let i=0;i<n;i++){let j=i*16,d=o[OG[i]]++*16;for(const e=j+16;j<e;)OB[d++]=s[j++]}g.px=px;fill(g,OB.subarray(0,n*16),dyn)}
 /* still scenery: only what is near the window is sent, with a margin so that it is seldom done again */
 const CB=[-1,0,0,0,0];let CT=null;
 function cull(c,px){const hw=vw/2/c.z,hh=vh/2/c.z,x0=c.x-hw*1.5-40,x1=c.x+hw*1.5+40,y0=c.y-hh*1.5-60,y1=c.y+hh*1.5+60,n=SMA.length/16;CT=CT||new Float32Array(SMA.length);let k=0;for(let i=0;i<n;i++){const j=i*16,m=Math.max(SMA[j+4],SMA[j+5],SMA[j+6]);if(m*px<1)continue;const u=(SMA[j]-SMA[j+1])*Q2+OU,v=(SMA[j]+SMA[j+1])*Q2*SE-SMA[j+2]*CE+OV;if(u+m<x0||u-m>x1||v+m<y0||v-m>y1)continue;for(let e=0;e<16;e++)CT[k++]=SMA[j+e]}order(gSs,CT,k/16,px);CB[0]=px;CB[1]=c.x-hw*.5;CB[2]=c.x+hw*.5;CB[3]=c.y-hh*.5;CB[4]=c.y+hh*.5}
 const instS=(g,mx)=>{if(!g.n)return;const dr=(q,o,n)=>{gl.bindVertexArray(g.va[q]);gl.bindBuffer(gl.ARRAY_BUFFER,g.b);for(let i=0;i<4;i++)gl.vertexAttribPointer(i,4,gl.FLOAT,false,64,o*64+i*16);gl.drawElementsInstanced(gl.TRIANGLES,DO[q].n,gl.UNSIGNED_SHORT,0,n)};
  if(!mx||!g.c){dr(0,0,g.n);return}let o=0;for(let q=0;q<4;q++){if(g.c[q])dr(Math.min(q,mx),o,g.c[q]);o+=g.c[q]}};
 function fill(g,d,dyn){gl.bindBuffer(gl.ARRAY_BUFFER,g.b);gl.bufferData(gl.ARRAY_BUFFER,d,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);g.n=d.length/g.s}
 function inst(g,v){if(!g.n)return;gl.bindVertexArray(g.vao);gl.drawArraysInstanced(gl.TRIANGLES,0,v,g.n)}
 const gS=geo(3),gD=geo(3),gE=geo(4),gG=geo(4),gLs=geo(3),gLd=geo(3),gHs=geo(2),gHd=geo(2),gF=geo(4),gSs=geoS(),gSd=geoS(),e0=gl.createVertexArray();
 const tex=(w,h,f,lin,cmp)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);const m=lin?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(cmp){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)}return t};
 const D24=gl.DEPTH_COMPONENT24,HF=gl.RGBA16F;
 function tgt(w,h,o={}){const f=gl.createFramebuffer(),r={f,w,h};gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(!o.noc){r.t=tex(w,h,o.f||HF,true);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,r.t,0)}else{gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)}if(o.d){r.d=tex(w,h,D24,o.noc,o.noc);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,r.d,0)}return r}
 const kill=r=>{if(!r)return;gl.deleteFramebuffer(r.f);if(r.f2)gl.deleteFramebuffer(r.f2);for(const k of['t','d'])if(r[k])gl.deleteTexture(r[k]);for(const k of r.rb||[])gl.deleteRenderbuffer(k)};
 const s0=tgt(4096>gl.getParameter(gl.MAX_TEXTURE_SIZE)?2048:4096,4096>gl.getParameter(gl.MAX_TEXTURE_SIZE)?2048:4096,{noc:1,d:1}),s1=tgt(3072,3072,{noc:1,d:1}),LM=tgt((FX+44)>>1,(FY+64)>>1);
 let SMA,ln=-1,hdr,ms,rf,ld,bl=[],sw=0,sh=0,sq=-1,smode=-1,aT;
 const to=r=>{gl.bindFramebuffer(gl.FRAMEBUFFER,r?r.f:null);gl.viewport(0,0,r?r.w:cvs.width,r?r.h:cvs.height)};
 function size(){const w=cvs.width,h=cvs.height;const qk=GFX.q*2+rs;if(w===sw&&h===sh&&sq===qk)return;sw=w;sh=h;sq=qk;[hdr,ms,rf,ld,...bl].forEach(kill);hdr=tgt(w,h,{d:1});ld=tgt(w,h,{f:gl.RGBA8});/* the same picture together with the depth of the world: for figures and glass */ld.f2=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,ld.f2);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ld.t,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,hdr.d,0);rf=tgt(Math.max(1,w>>1),Math.max(1,h>>1),{d:1});ms=null;
  if(GFX.q>0){const n=Math.min(GFX.q>1&&rs?4:2,...[gl.getInternalformatParameter(gl.RENDERBUFFER,HF,gl.SAMPLES)[0]||0]);if(n>1){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);const rb=[HF,D24].map((k,i)=>{const b=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,b);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,k,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,i?gl.DEPTH_ATTACHMENT:gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,b);return b});ms={f,w,h,rb};if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){kill(ms);ms=null}}}
  bl=[];let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(1,a>>1);b=Math.max(1,b>>1);bl.push(tgt(a,b))}}
 function atlas(){aT=aT||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,aT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,atl);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(AN)gl.texParameterf(gl.TEXTURE_2D,AN.TEXTURE_MAX_ANISOTROPY_EXT,4);was=''}
 const pL=a=>{const o=new Float32Array(a.length*12);a.forEach((l,i)=>o.set([l[0],l[1],l[2],l[4],...l[3],l[6]||0,...(l[5]||[-999,-999,9999,9999])],i*12));return o},pH=a=>{const o=new Float32Array(a.length*8);a.forEach((h,i)=>o.set([h[0],h[1],h[2],h[3],...h[4],h[5]],i*8));return o};
 function init(){fill(gS,new Float32Array(SA));SMA=new Float32Array(SM);order(gSs,SMA,SMA.length/16,2);ln=-1;fill(gE,new Float32Array(DEC));fill(gG,new Float32Array(GLZ));fill(gLs,pL(LTS));fill(gHs,pH(HALO));atlas();smode=-1;lms=-1;was=''}
 const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 function lightM(L){const X=nrm(crs([0,0,1],L)),Y=crs(L,X),out=[];for(const[ax,sg]of[[X,1],[Y,1],[L,-1]]){let lo=1e9,hi=-1e9;for(const x of[-16,FX+16])for(const y of[-16,FY+4])for(const z of[-36,100]){const d=dt3(ax,[x,y,z]);lo=Math.min(lo,d);hi=Math.max(hi,d)}const k=2/(hi-lo)*sg;out.push(ax[0]*k,ax[1]*k,ax[2]*k,-(hi+lo)/2*k)}return new Float32Array(out)}
 function view(c,w,h){const a=c.z/(w/2),b=c.z/(h/2),k=1/1600;return new Float32Array([Q2*a,-Q2*a,0,(OU-c.x)*a, -Q2*SE*b,-Q2*SE*b,CE*b,(c.y-OV)*b, -Q2*CE*k,-Q2*CE*k,-SE*k,900*k])}
 const V=[Q2*CE,Q2*CE,SE],Vm=[Q2*CE,Q2*CE,-SE];
 function shadow(t,LP,L,g,gs,q){to(t);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);use('shd',{uP:LP,uV:L,uMir:1});inst(g,18);use('ssd',{uP:LP,uV:L,uMir:1});instS(gs,q);gl.disable(gl.POLYGON_OFFSET_FILL)}
 /* nothing new to show: the last picture stays on the screen */
 let was='',lms=-1,pend=0,fdr=-1;
 function frame(c,t,hold){style();/* never put the same picture off twice, or a slow machine would not show it at all */hold=hold&&!pend;pend=hold;const key=[c.x,c.y,c.z,MODE,cvs.width,cvs.height,JSON.stringify(GFX),rs,hold?ln:LN,DRN].join();if(key===was)return;was=key;size();const K=LOOK[MODE],L=nrm(K.L),LP=lightM(L),w=cvs.width,h=cvs.height;
  gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);
  const px=c.z*w/vw,fresh=!hold&&ln!==LN;if(fresh)ln=LN;const seen=smode===MODE&&CB[0]>0&&abs(Math.log(px/CB[0]))<.16&&c.x>=CB[1]&&c.x<=CB[2]&&c.y>=CB[3]&&c.y<=CB[4];if(smode!==MODE)order(gSs,SMA,SMA.length/16,px);if(fresh){fill(gD,DA.subarray(0,dn*12),true);order(gSd,DM,dm,px,true);fill(gLd,pL(DLT),true);fill(gHd,pH(DHA),true)}
  if(smode!==MODE){smode=MODE;shadow(s0,LP,L,gS,gSs,1);shadow(s1,LP,L,gD,gSd,0)}else if(fresh)shadow(s1,LP,L,gD,gSd,0);if(!seen)cull(c,px);
  if(fresh||lms<0){lms=1;gl.disable(gl.DEPTH_TEST);to(LM);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);use('lm',{uT:t});inst(gLs,6);inst(gLd,6);gl.disable(gl.BLEND)}
  const vp=view(c,vw,vh),FL=!rs,refl=GFX.refl&&GFX.q>0&&!FL,fl=FL?K.fl:[0,0,0];
  const base={uP:vp,uS0:s0.d,uS1:s1.d,uLM:LM.t,uLP:LP,uL:L,uSun:K.sun,uAmb:K.amb,uVw:V,uT:t,uLK:K.lk,uFl:fl,uFk:K.fk,uCk:[YC[0]+sin(t/64)*120,YC[1]+cos(t/51)*140,172,K.ck],uA:aT};
  /* the sky is drawn last, only where nothing covers it */
  const sky=()=>{gl.bindVertexArray(e0);gl.depthMask(false);use('bg',{...base,uRes:[w,h],uCam:[c.x,c.y,c.z],uPx:1/px});gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true)};
  /* rooms drawn by hand: one picture on the walls and the floor */
  const drawnPass=()=>{for(const R of DRL){if(!R.t)continue;use('drw',{...base,uA:R.t});gl.bindVertexArray(R.vao);gl.drawArrays(gl.TRIANGLES,0,R.v.length/5)}};
  const scene=(r,mir)=>{const b={...base,uV:mir?Vm:V,uMir:mir?-1:1,uClip:mir?1:0,uRf:mir?LM.t:rf.t,uRes:[r.w,r.h],uFin:0,uPx:1/px*(mir?2:1),uOn:[GFX.pbr,refl&&!mir?1:0,0]};
   gl.enable(gl.DEPTH_TEST);use(rs?'boxR':'box',{...b,uStat:1});inst(gS,18);set({uStat:0});inst(gD,18);use(rs?'smoR':'smo',{...b,uStat:1});instS(gSs,mir?1:3);set({uStat:0});instS(gSd,mir?0:3);if(!mir){drawnPass();sky()}
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.depthMask(false);use('dec',b);inst(gE,6);
   if(!mir&&gF.n){use('spt',b);inst(gF,6);if(!FL){gl.depthMask(true);use('spr',{...b,uA:cT[0],uB:cT[1]});inst(gF,18);gl.depthMask(false)}}
   if(!FL||mir){use('dec',b);inst(gG,6)}
   gl.disable(gl.BLEND);gl.depthMask(true)};
  if(refl){to(rf);gl.clearColor(...K.sky[0].map(x=>x*.4),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);scene(rf,true)}
  if(fresh||fdr!==DRN){fdr=DRN;const n=SPR.data();fill(gF,SPR.D.subarray(0,n*16),true)}
  const M=ms||hdr;to(M);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  scene(M,false);
  if(GFX.rays&&!FL){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);use('hal',{uP:vp,uSc:[c.z/(vw/2),c.z/(vh/2)],uK:K.hk*.5});inst(gHs,6);inst(gHd,6);gl.depthMask(true);gl.disable(gl.BLEND)}
  if(ms){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,hdr.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)}
  gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(e0);const full=()=>gl.drawArrays(gl.TRIANGLES,0,3);
  if(FL){to(ld);use('cmp',{uH:hdr.t,uB:bl[0].t,uD:hdr.d,uRes:[w,h],uPxu:px,uOn:[0,GFX.q>0?1:0,0,GFX.ink],uFl:fl});full();
   /* figures come after the ink and the soft shadows, so their own fine lines stay clean; glass comes last */
   gl.bindFramebuffer(gl.FRAMEBUFFER,ld.f2);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const b2={...base,uV:V,uMir:1,uClip:0,uRf:LM.t,uRes:[w,h],uPx:1/px,uOn:[0,0,0],uFin:1};if(gF.n){use('spr',{...b2,uA:cT[0],uB:cT[1],uLf:Math.max(.76,Math.min(.92,.70+px*.03))});inst(gF,18)}gl.depthMask(false);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);use('dec',b2);inst(gG,6);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(e0);to(null);use('fxa',{uH:ld.t,uR:[w,h]});full();return}
  if(GFX.bloom){let s=hdr.t;bl.forEach((b,i)=>{to(b);use('dn',{uH:s,uR:[b.w,b.h],uTh:i?0:.95});full();s=b.t});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=bl.length-1;i>0;i--){const b=bl[i-1];to(b);use('up',{uH:bl[i].t,uR:[b.w,b.h]});full()}gl.disable(gl.BLEND)}
  to(null);use('cmp',{uH:hdr.t,uB:bl[0].t,uD:hdr.d,uRes:[w,h],uEx:K.ex,uPxu:px,uT:t,uM:MODE,uOn:[GFX.bloom,0,GFX.grade,GFX.ink],uFl:fl});full()}
 let sT,sF;const cT=[0,1].map(()=>{const t=tex(SPR.SW,SPR.SH,gl.RGBA8,true);return t});
 /* the pictures go from the scratch canvas into their cells */
 function cells(cv2,L){gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);/* the whole canvas goes over at once inside the card, then every picture is copied into its cell */if(!sT){sT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,sT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv2);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);sF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,sF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,sT,0)}else{gl.bindTexture(gl.TEXTURE_2D,sT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv2);gl.bindFramebuffer(gl.FRAMEBUFFER,sF)}let s=-1;for(const[,c,x,y,w,h]of L){if(c.s!==s){s=c.s;gl.bindTexture(gl.TEXTURE_2D,cT[s])}gl.copyTexSubImage2D(gl.TEXTURE_2D,0,c.x,c.y,x,y,w,h)}gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 function drawn(R,c){if(!R.vao){R.vao=gl.createVertexArray();const b=gl.createBuffer();gl.bindVertexArray(R.vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,R.v,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);gl.bindVertexArray(null);R.t=gl.createTexture()}
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,R.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);/* plain RGBA8: a canvas goes straight from one part of the card to the other, sRGB would take it through the processor (40 ms a pose) */if(R.tw===c.width)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,c);else{R.tw=c.width;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c)}gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);was=''}
 return{init,frame,atlas,drawn,cells,gl,ready,link,has}})();
