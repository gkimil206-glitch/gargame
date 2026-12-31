
/* GA Engine: mesin 3D WebGL2 buatan sendiri (tanpa pustaka luar) */
var T=(function(){
'use strict';
class V2{constructor(x,y){this.x=x||0;this.y=y||0}set(x,y){this.x=x;this.y=y;return this}}
class V3{
 constructor(x,y,z){this.x=x||0;this.y=y||0;this.z=z||0}
 set(x,y,z){this.x=x;this.y=y;this.z=z;return this}
 copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}
 clone(){return new V3(this.x,this.y,this.z)}
 add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}
 sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}
 addScaledVector(v,s){this.x+=v.x*s;this.y+=v.y*s;this.z+=v.z*s;return this}
 length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}
 divideScalar(s){this.x/=s;this.y/=s;this.z/=s;return this}
 normalize(){return this.divideScalar(this.length()||1)}
 lerp(v,f){this.x+=(v.x-this.x)*f;this.y+=(v.y-this.y)*f;this.z+=(v.z-this.z)*f;return this}
 multiplyScalar(s){this.x*=s;this.y*=s;this.z*=s;return this}
 distanceToSquared(v){var a=this.x-v.x,b=this.y-v.y,c=this.z-v.z;return a*a+b*b+c*c}
 distanceTo(v){return Math.sqrt(this.distanceToSquared(v))}
 setY(y){this.y=y;return this}
 crossVectors(a,b){return this.set(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x)}
 applyQuaternion(q){var x=this.x,y=this.y,z=this.z,a=q.x,b=q.y,c=q.z,w=q.w,tx=2*(b*z-c*y),ty=2*(c*x-a*z),tz=2*(a*y-b*x);return this.set(x+w*tx+b*tz-c*ty,y+w*ty+c*tx-a*tz,z+w*tz+a*ty-b*tx)}
 applyEuler(e){return this.applyQuaternion(new Quat().setFromEuler(e))}
}
class Euler{constructor(x,y,z,o){this.x=x||0;this.y=y||0;this.z=z||0;this.order=o||'XYZ'}set(x,y,z,o){this.x=x;this.y=y;this.z=z;if(o)this.order=o;return this}}
class Quat{
 constructor(){this.x=0;this.y=0;this.z=0;this.w=1;this.used=false}
 set(x,y,z,w){this.x=x;this.y=y;this.z=z;this.w=w;this.used=true;return this}
 setFromEuler(e){var c=Math.cos,s=Math.sin,c1=c(e.x/2),c2=c(e.y/2),c3=c(e.z/2),s1=s(e.x/2),s2=s(e.y/2),s3=s(e.z/2),k=e.order==='YXZ'?-1:1;
  return this.set(s1*c2*c3+c1*s2*s3,c1*s2*c3-s1*c2*s3,c1*c2*s3+k*s1*s2*c3,c1*c2*c3-k*s1*s2*s3)}
 setFromUnitVectors(a,b){var r=a.x*b.x+a.y*b.y+a.z*b.z+1,x,y,z;
  if(r<1e-6){r=0;if(Math.abs(a.x)>Math.abs(a.z)){x=-a.y;y=a.x;z=0}else{x=0;y=-a.z;z=a.y}}else{x=a.y*b.z-a.z*b.y;y=a.z*b.x-a.x*b.z;z=a.x*b.y-a.y*b.x}
  var l=Math.sqrt(x*x+y*y+z*z+r*r)||1;return this.set(x/l,y/l,z/l,r/l)}
 setFromRotationMatrix(M){var e=M.e,a=e[0],b=e[4],c=e[8],d=e[1],f=e[5],g=e[9],h=e[2],i=e[6],j=e[10],t=a+f+j,s;
  if(t>0){s=.5/Math.sqrt(t+1);return this.set((i-g)*s,(c-h)*s,(d-b)*s,.25/s)}
  if(a>f&&a>j){s=2*Math.sqrt(1+a-f-j);return this.set(.25*s,(b+d)/s,(c+h)/s,(i-g)/s)}
  if(f>j){s=2*Math.sqrt(1+f-a-j);return this.set((b+d)/s,.25*s,(g+i)/s,(c-h)/s)}
  s=2*Math.sqrt(1+j-a-f);return this.set((c+h)/s,(g+i)/s,.25*s,(d-b)/s)}
}
class M4{
 constructor(){this.e=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}
 compose(p,q,s){var e=this.e,x=q.x,y=q.y,z=q.z,w=q.w,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
  e[0]=(1-yy-zz)*s.x;e[1]=(xy+wz)*s.x;e[2]=(xz-wy)*s.x;e[3]=0;e[4]=(xy-wz)*s.y;e[5]=(1-xx-zz)*s.y;e[6]=(yz+wx)*s.y;e[7]=0;
  e[8]=(xz+wy)*s.z;e[9]=(yz-wx)*s.z;e[10]=(1-xx-yy)*s.z;e[11]=0;e[12]=p.x;e[13]=p.y;e[14]=p.z;e[15]=1;return this}
 makeBasis(a,b,c){var e=this.e;e.set([a.x,a.y,a.z,0,b.x,b.y,b.z,0,c.x,c.y,c.z,0,0,0,0,1]);return this}
 multiply(a,b){var o=this.e,x=a.e,y=b.e;for(var c=0;c<4;c++){var b0=y[c*4],b1=y[c*4+1],b2=y[c*4+2],b3=y[c*4+3];for(var r=0;r<4;r++)o[c*4+r]=x[r]*b0+x[4+r]*b1+x[8+r]*b2+x[12+r]*b3}return this}
 /* kebalikan matriks kamera (rotasi + posisi tanpa skala) */
 invertRigid(m){var a=m.e,o=this.e,tx=a[12],ty=a[13],tz=a[14];o[0]=a[0];o[1]=a[4];o[2]=a[8];o[4]=a[1];o[5]=a[5];o[6]=a[9];o[8]=a[2];o[9]=a[6];o[10]=a[10];o[3]=o[7]=o[11]=0;
  o[12]=-(a[0]*tx+a[1]*ty+a[2]*tz);o[13]=-(a[4]*tx+a[5]*ty+a[6]*tz);o[14]=-(a[8]*tx+a[9]*ty+a[10]*tz);o[15]=1;return this}
}
class Color{constructor(c){this.r=1;this.g=1;this.b=1;if(c!==undefined)this.set(c)}
 set(c){if(c instanceof Color){this.r=c.r;this.g=c.g;this.b=c.b;return this}if(typeof c==='string')c=parseInt(c.slice(1),16);this.r=(c>>16&255)/255;this.g=(c>>8&255)/255;this.b=(c&255)/255;return this}}

/* ---------- geometri ---------- */
class Attr{constructor(a,n){this.array=a instanceof Float32Array?a:new Float32Array(a);this.itemSize=n;this.needsUpdate=false}
 setXY(i,x,y){this.array[i*2]=x;this.array[i*2+1]=y}getX(i){return this.array[i*2]}getY(i){return this.array[i*2+1]}
 setXYZ(i,x,y,z){this.array[i*3]=x;this.array[i*3+1]=y;this.array[i*3+2]=z}}
class Geo{
 constructor(){this.attributes={};this.index=null;this.gl=null;this.sphere=null}
 setAttribute(n,a){this.attributes[n]=a;return this}
 fill(p,n,u){this.attributes={position:new Attr(p,3),normal:new Attr(n,3),uv:new Attr(u,2)};return this}
 setFromPoints(pts){var a=[];pts.forEach(function(v){a.push(v.x,v.y,v.z)});this.attributes={position:new Attr(a,3)};return this}
 toNonIndexed(){var g=new Geo(),ix=this.index,A=this.attributes;Object.keys(A).forEach(function(k){var s=A[k],n=s.itemSize,o=new Float32Array(ix.length*n);for(var i=0;i<ix.length;i++)for(var j=0;j<n;j++)o[i*n+j]=s.array[ix[i]*n+j];g.attributes[k]=new Attr(o,n)});return g}
 applyMatrix4(m){var e=m.e,p=this.attributes.position.array,n=this.attributes.normal&&this.attributes.normal.array,i,x,y,z;
  for(i=0;i<p.length;i+=3){x=p[i];y=p[i+1];z=p[i+2];p[i]=e[0]*x+e[4]*y+e[8]*z+e[12];p[i+1]=e[1]*x+e[5]*y+e[9]*z+e[13];p[i+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}
  if(n){var a=1/(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]),b=1/(e[4]*e[4]+e[5]*e[5]+e[6]*e[6]),c=1/(e[8]*e[8]+e[9]*e[9]+e[10]*e[10]);
   for(i=0;i<n.length;i+=3){x=n[i]*a;y=n[i+1]*b;z=n[i+2]*c;var u=e[0]*x+e[4]*y+e[8]*z,v=e[1]*x+e[5]*y+e[9]*z,w=e[2]*x+e[6]*y+e[10]*z,l=Math.sqrt(u*u+v*v+w*w)||1;n[i]=u/l;n[i+1]=v/l;n[i+2]=w/l}}
  return this}
 dispose(){this.disposed=true;if(this.gl&&this.gl.free)this.gl.free();this.gl=null}
}
function grid(cols,rows,fn){ /* permukaan parametris -> segitiga */
 var p=[],n=[],u=[];function put(i,j){var v=fn(i/cols,j/rows);p.push(v[0],v[1],v[2]);n.push(v[3],v[4],v[5]);u.push(i/cols,j/rows)}
 for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){put(i,j);put(i+1,j);put(i+1,j+1);put(i,j);put(i+1,j+1);put(i,j+1)}
 return new Geo().fill(p,n,u);
}
function Box(w,h,d){
 var p=[],n=[],u=[],ix=[],x=w/2,y=h/2,z=d/2;
 [[[1,0,0],[x,y,z],[0,0,-d],[0,-h,0]],[[-1,0,0],[-x,y,-z],[0,0,d],[0,-h,0]],[[0,1,0],[-x,y,-z],[w,0,0],[0,0,d]],[[0,-1,0],[-x,-y,z],[w,0,0],[0,0,-d]],[[0,0,1],[-x,y,z],[w,0,0],[0,-h,0]],[[0,0,-1],[x,y,-z],[-w,0,0],[0,-h,0]]].forEach(function(f,k){
  var o=f[1],a=f[2],b=f[3];[[0,0],[1,0],[0,1],[1,1]].forEach(function(c){p.push(o[0]+a[0]*c[0]+b[0]*c[1],o[1]+a[1]*c[0]+b[1]*c[1],o[2]+a[2]*c[0]+b[2]*c[1]);n.push(f[0][0],f[0][1],f[0][2]);u.push(c[0],1-c[1])});
  var s=k*4;ix.push(s,s+2,s+1,s+2,s+3,s+1)});
 var g=new Geo().fill(p,n,u);g.index=ix;return g;
}
function Plane(w,h){var g=new Geo().fill([-w/2,h/2,0,w/2,h/2,0,-w/2,-h/2,0,w/2,-h/2,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,0,0,1,0]);g.index=[0,2,1,2,3,1];return g}
function Sphere(r,ws,hs,ps,pl,ts,tl){
 ps=ps||0;pl=pl===undefined?Math.PI*2:pl;ts=ts||0;tl=tl===undefined?Math.PI:tl;
 return grid(ws||8,hs||6,function(a,b){var ph=ps+a*pl,th=ts+(1-b)*tl,nx=-Math.cos(ph)*Math.sin(th),ny=Math.cos(th),nz=Math.sin(ph)*Math.sin(th);return[r*nx,r*ny,r*nz,nx,ny,nz]});
}
function tube(rt,rb,h,seg){
 var side=grid(seg,1,function(a,b){var t=a*Math.PI*2,r=rb+(rt-rb)*b,s=Math.sin(t),c=Math.cos(t),sl=(rb-rt)/h,l=Math.sqrt(1+sl*sl);return[r*s,h*(b-.5),r*c,s/l,sl/l,c/l]});
 var p=Array.from(side.attributes.position.array),n=Array.from(side.attributes.normal.array),u=Array.from(side.attributes.uv.array);
 [[rt,h/2,1],[rb,-h/2,-1]].forEach(function(c){if(c[0]<=0)return;for(var i=0;i<seg;i++){var a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2;p.push(0,c[1],0,c[0]*Math.sin(a),c[1],c[0]*Math.cos(a),c[0]*Math.sin(b),c[1],c[0]*Math.cos(b));for(var k=0;k<3;k++){n.push(0,c[2],0);u.push(.5,.5)}}});
 return new Geo().fill(p,n,u);
}
function Cylinder(rt,rb,h,seg){return tube(rt,rb,h,seg||8)}
function Cone(r,h,seg){return tube(0,r,h,seg||8)}
function Torus(R,r,rs,ts){return grid(ts||24,rs||8,function(a,b){var u=a*Math.PI*2,v=b*Math.PI*2,x=(R+r*Math.cos(v))*Math.cos(u),y=(R+r*Math.cos(v))*Math.sin(u),z=r*Math.sin(v);return[x,y,z,Math.cos(v)*Math.cos(u),Math.cos(v)*Math.sin(u),Math.sin(v)]})}
function Circle(r,seg){var p=[],n=[],u=[];for(var i=0;i<seg;i++){var a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2;p.push(0,0,0,r*Math.cos(a),r*Math.sin(a),0,r*Math.cos(b),r*Math.sin(b),0);n.push(0,0,1,0,0,1,0,0,1);u.push(.5,.5,.5+Math.cos(a)/2,.5+Math.sin(a)/2,.5+Math.cos(b)/2,.5+Math.sin(b)/2)}return new Geo().fill(p,n,u)}
function Lathe(pts,seg){
 seg=seg||12;var N=pts.length,nr=pts.map(function(q,i){var a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return[dy/l,-dx/l]});
 var p=[],n=[],u=[];
 function put(s,i){var t=s/seg*Math.PI*2,sn=Math.sin(t),c=Math.cos(t);p.push(pts[i].x*sn,pts[i].y,pts[i].x*c);n.push(nr[i][0]*sn,nr[i][1],nr[i][0]*c);u.push(s/seg,i/(N-1))}
 for(var s=0;s<seg;s++)for(var i=0;i<N-1;i++){put(s,i);put(s+1,i);put(s+1,i+1);put(s,i);put(s+1,i+1);put(s,i+1)}
 return new Geo().fill(p,n,u);
}
class Shape{constructor(){this.pts=[]}moveTo(x,y){this.pts.push([x,y])}lineTo(x,y){this.pts.push([x,y])}}
function triangulate(P){ /* ear clipping */
 var ix=P.map(function(_,i){return i}),out=[],guard=0;
 function cr(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
 while(ix.length>3&&guard++<500){var done=false;
  for(var i=0;i<ix.length;i++){var a=ix[(i+ix.length-1)%ix.length],b=ix[i],c=ix[(i+1)%ix.length];if(cr(P[a],P[b],P[c])<=0)continue;
   if(ix.some(function(k){return k!==a&&k!==b&&k!==c&&cr(P[a],P[b],P[k])>=0&&cr(P[b],P[c],P[k])>=0&&cr(P[c],P[a],P[k])>=0}))continue;
   out.push([a,b,c]);ix.splice(i,1);done=true;break}
  if(!done)ix.splice(0,1)}
 if(ix.length===3)out.push(ix.slice());return out;
}
/* poligon ditebalkan sepanjang Z dengan tepi miring (bevel) */
function Extrude(shape,o){
 var P=shape.pts.slice(),area=0,i,N=P.length;for(i=0;i<N;i++){var a=P[i],b=P[(i+1)%N];area+=a[0]*b[1]-b[0]*a[1]}if(area<0)P.reverse();
 var bv=o.bevelEnabled?o.bevelSize:0,bt=o.bevelEnabled?o.bevelThickness:0,D=o.depth;
 var In=P.map(function(p,i){var a=P[(i+N-1)%N],c=P[(i+1)%N],e1=[p[0]-a[0],p[1]-a[1]],e2=[c[0]-p[0],c[1]-p[1]],l1=Math.hypot(e1[0],e1[1])||1,l2=Math.hypot(e2[0],e2[1])||1,
  n1=[-e1[1]/l1,e1[0]/l1],n2=[-e2[1]/l2,e2[0]/l2],bx=n1[0]+n2[0],by=n1[1]+n2[1],k=bv/Math.max(.5,1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+bx*k,p[1]+by*k]});
 var pos=[],nor=[],uv=[];
 function tri(a,b,c){var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1;
  [a,b,c].forEach(function(v){pos.push(v[0],v[1],v[2]);nor.push(nx/l,ny/l,nz/l);uv.push(v[0]+v[2]*.5,v[1]+v[2]*.5)})}
 triangulate(In).forEach(function(t){var a=In[t[0]],b=In[t[1]],c=In[t[2]];tri([a[0],a[1],D+bt],[b[0],b[1],D+bt],[c[0],c[1],D+bt]);tri([a[0],a[1],-bt],[c[0],c[1],-bt],[b[0],b[1],-bt])});
 var rings=[[In,-bt],[P,0],[P,D],[In,D+bt]];
 for(var r=0;r<3;r++)for(i=0;i<N;i++){var j=(i+1)%N,A=rings[r],B=rings[r+1];
  var a0=[A[0][i][0],A[0][i][1],A[1]],a1=[A[0][j][0],A[0][j][1],A[1]],b0=[B[0][i][0],B[0][i][1],B[1]],b1=[B[0][j][0],B[0][j][1],B[1]];tri(a0,a1,b1);tri(a0,b1,b0)}
 return new Geo().fill(pos,nor,uv);
}

/* ---------- objek, bahan, cahaya ---------- */
class Obj{
 constructor(){this.position=new V3();this.rotation=new Euler();this.quaternion=new Quat();this.scale=new V3(1,1,1);this.children=[];this.userData={};this.visible=true;this.castShadow=false;this.frustumCulled=true;this.world=new M4();this.parent=null}
 add(o){if(o.parent)o.parent.remove(o);o.parent=this;this.children.push(o);return this}
 remove(o){var i=this.children.indexOf(o);if(i>=0){this.children.splice(i,1);o.parent=null}return this}
 lookAt(x,y,z){var p=this.position,dx=x-p.x,dy=y-p.y,dz=z-p.z;this.rotation.set(Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(-dx,-dz),0,'YXZ')}
}
class Mesh extends Obj{constructor(g,m){super();this.geometry=g;this.material=m;this.kind=4}}
class Line extends Mesh{constructor(g,m){super(g,m);this.kind=1}}
class Points extends Mesh{constructor(g,m){super(g,m);this.kind=0}}
class Mat{constructor(o){this.color=new Color(0xffffff);this.emissive=new Color(0);this.emissiveIntensity=1;this.roughness=1;this.metalness=0;this.opacity=1;this.transparent=false;this.lit=true;this.map=null;this.vertexColors=false;this.blending=0;this.depthWrite=true;this.size=.1;
 for(var k in o||{}){if(k==='color'||k==='emissive')this[k]=new Color(o[k]);else this[k]=o[k]}}}
class Unlit extends Mat{constructor(o){super(o);this.lit=false}}
class CanvasTexture{constructor(c){this.image=c;this.gl=null}}
class Hemi extends Obj{constructor(sky,ground,i){super();this.isHemi=true;this.color=new Color(sky);this.groundColor=new Color(ground);this.intensity=i}}
class Dir extends Obj{constructor(c,i){super();this.isDir=true;this.color=new Color(c);this.intensity=i;this.shadow={mapSize:new V2(1024,1024),camera:{left:-40,right:40,top:40,bottom:-40,far:120},bias:0}}}
class Camera extends Obj{constructor(fov,aspect,near,far){super();this.fov=fov;this.aspect=aspect;this.near=near;this.far=far;this.proj=new M4();this.updateProjectionMatrix()}
 updateProjectionMatrix(){var t=1/Math.tan(this.fov*Math.PI/360),n=this.near,f=this.far,e=this.proj.e;e.fill(0);e[0]=t/this.aspect;e[5]=t;e[10]=(f+n)/(n-f);e[11]=-1;e[14]=2*f*n/(n-f)}}

/* ---------- renderer ---------- */
var VS=`#version 300 es
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in vec3 aC;
uniform mat4 uM,uVP,uS;uniform float uPoint;out vec3 vN,vC,vW;out vec2 vU;out vec4 vS;
void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vN=mat3(uM)*aN;vU=aU;vC=aC;vS=uS*vec4(w.xyz+normalize(vN+vec3(0,1e-5,0))*.06,1.);gl_Position=uVP*w;gl_PointSize=uPoint/max(gl_Position.w,.1);}`;
var FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vN,vC,vW;in vec2 vU;in vec4 vS;out vec4 o;
uniform vec3 uCol,uEm,uCam,uSky,uGnd,uD1,uD2,uL1,uL2,uFog;uniform vec2 uFogR;uniform float uLit,uUseMap,uVC,uOp,uMetal,uRough,uShadow;
uniform sampler2D uMap;uniform sampler2DShadow uSM;uniform float uHQ,uTexel,uWet,uSoft;uniform vec4 uPt;uniform vec3 uPtC;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
void main(){
 vec4 base=vec4(uCol,uOp);if(uUseMap>.5){vec4 t=texture(uMap,vU);base*=t;}if(uVC>.5)base.rgb*=vC;
 vec3 al=pow(base.rgb,vec3(2.2)),c;
 if(uLit>.5){
  vec3 n=normalize(vN),v=normalize(uCam-vW);
  float sh=1.;if(uShadow>.5){vec3 s=vS.xyz/vS.w*.5+.5;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){float d=uTexel;s.z-=.0009;
    if(uHQ>.5||uSoft>.5){sh=0.;float sp2=uHQ>.5?1.3:1.8;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sh+=texture(uSM,s+vec3(float(i)*d*sp2,float(j)*d*sp2,0));sh/=9.;}
    else sh=(texture(uSM,s+vec3(d,d,0)*.5)+texture(uSM,s-vec3(d,d,0)*.5))*.5;}}
  if(uHQ>.5){ /* detail permukaan dan bayangan sudut */
   vec2 q=abs(n.y)>.5?vW.xz:vec2(vW.x+vW.z,vW.y);al*=.88+.24*(ns(q*.45)*.6+ns(q*3.)*.4);
   if(abs(n.y)<.5)al*=mix(.62,1.,smoothstep(0.,1.3,vW.y));}
  vec3 amb=mix(uGnd,uSky,n.y*.5+.5);
  c=al*(amb+uD1*max(dot(n,uL1),0.)*sh+uD2*max(dot(n,uL2),0.));
  float gl=1.-uRough,sp=pow(max(dot(n,normalize(uL1+v)),0.),6.+gl*gl*90.)*gl*(.25+uMetal)*sh;
  float rim=pow(1.-max(dot(n,v),0.),3.);
  c+=uD1*sp+amb*rim*(.08+uMetal*.25)+uEm;
  if(uWet>0.&&n.y>.7){vec3 rf=reflect(-v,n);float fr=pow(1.-max(dot(n,v),0.),3.);vec3 skc=mix(uGnd,uSky,clamp(rf.y*.5+.5,0.,1.));c+=skc*(.08+.5*fr)*uWet;c+=uD1*pow(max(dot(rf,uL1),0.),80.)*uWet*sh*1.3;}
  if(uPt.w>0.){vec3 l=uPt.xyz-vW;float dl=length(l),at=max(0.,1.-dl/uPt.w);c+=al*uPtC*at*at*(max(dot(n,l/max(dl,.01)),0.)*.8+.2);}
 }else c=al;
 c=max(c,vec3(0.));
 if(uHQ>.5){c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}
 else{c=c*(1.+c/6.)/(1.+c*.55);}
 c=pow(max(c,vec3(0.)),vec3(1./2.2));
 if(uHQ>.5){float lu=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(lu),c,1.03);}
 float f=smoothstep(uFogR.x,uFogR.y,length(vW-uCam));c=mix(c,uFog,f);
 o=vec4(c,base.a);
}`;
var SVS=`#version 300 es
out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(q,.999,1.);}`;
var SFS=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform vec3 uR,uU,uF,uTop,uHor,uSunD,uSunC;uniform float uCloud;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(uF+uR*q.x+uU*q.y);vec3 c=mix(uHor,uTop,pow(clamp(d.y,0.,1.),.55));
 float s=max(dot(d,uSunD),0.);c+=uSunC*(pow(s,600.)*1.2+pow(s,12.)*.18);
 if(uCloud>0.&&d.y>.02){vec2 p=d.xz/(d.y+.12)*1.6;float n=ns(p)*.55+ns(p*2.3)*.3+ns(p*5.)*.15;c=mix(c,vec3(1.),smoothstep(.52,.8,n)*uCloud*smoothstep(.02,.2,d.y));}
 o=vec4(c,1.);}`;
var DVS=`#version 300 es
layout(location=0) in vec3 aP;uniform mat4 uM,uVP;void main(){gl_Position=uVP*uM*vec4(aP,1.);}`;
var DFS=`#version 300 es
precision mediump float;void main(){}`;
function Renderer(opt){
 var canvas=opt.canvas,gl=canvas.getContext('webgl2',{antialias:!!opt.antialias,powerPreference:'high-performance',alpha:false});
 if(!gl)throw new Error('WebGL2 unavailable');
 function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  var U={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var nm=gl.getActiveUniform(p,i).name;U[nm]=gl.getUniformLocation(p,nm)}return{p:p,u:U}}
 var main=prog(VS,FS),depth=prog(DVS,DFS),sky=prog(SVS,SFS),ratio=1,self=this,maxTex=gl.getParameter(gl.MAX_TEXTURE_SIZE),emptyVao=gl.createVertexArray();
 var SM=2048,smTex=gl.createTexture(),fbo=gl.createFramebuffer();
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SM,SM,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1])});
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smTex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 this.hq=false;this.wet=0;this.soft=false;this.point={x:0,y:0,z:0,r:0,k:0,color:new Color(0xffb060)};
 this.setShadowSize=function(n){n=Math.min(n,maxTex);if(n===SM)return;SM=n;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SM,SM,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);self.shadowMap.needsUpdate=true};
 this.shadowMap={enabled:true,autoUpdate:false,needsUpdate:false};
 this.info={draws:0};
 var lightVP=new M4(),hasShadow=false,shadowScene=null;
 this.setPixelRatio=function(r){ratio=r};
 this.setSize=function(w,h){canvas.width=Math.max(1,w*ratio|0);canvas.height=Math.max(1,h*ratio|0)};
 this.clear=function(){gl.depthMask(true);gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);self.info.draws=0};
 this.clearDepth=function(){gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT)};
 function upload(g){
  if(!g.gl){var vao=gl.createVertexArray(),bufs=[];gl.bindVertexArray(vao);
   ['position','normal','uv','color'].forEach(function(n,i){var a=g.attributes[n];if(!a)return;var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a.array,gl.STATIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,a.itemSize,gl.FLOAT,false,0,0);bufs.push({b:b,a:a});a.needsUpdate=false});
   var p=g.attributes.position.array,cx=0,cy=0,cz=0,n=p.length/3,i,r=0;for(i=0;i<p.length;i+=3){cx+=p[i];cy+=p[i+1];cz+=p[i+2]}cx/=n;cy/=n;cz/=n;for(i=0;i<p.length;i+=3)r=Math.max(r,(p[i]-cx)*(p[i]-cx)+(p[i+1]-cy)*(p[i+1]-cy)+(p[i+2]-cz)*(p[i+2]-cz));
   var idx=null;if(g.index){idx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(g.index),gl.STATIC_DRAW)}
   g.gl={vao:vao,bufs:bufs,count:g.index?g.index.length:n,idx:!!idx,c:[cx,cy,cz],r:Math.sqrt(r),free:function(){bufs.forEach(function(x){gl.deleteBuffer(x.b)});if(idx)gl.deleteBuffer(idx);gl.deleteVertexArray(vao)}};
  }else{gl.bindVertexArray(g.gl.vao);g.gl.bufs.forEach(function(x){if(x.a.needsUpdate){gl.bindBuffer(gl.ARRAY_BUFFER,x.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,x.a.array);x.a.needsUpdate=false}})}
  return g.gl;
 }
 function texture(t){
  gl.activeTexture(gl.TEXTURE0);
  if(t.needsUpdate){if(t.gl)gl.deleteTexture(t.gl);t.gl=null;t.needsUpdate=false}
  if(!t.gl){t.gl=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t.gl);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,t.image);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
  else gl.bindTexture(gl.TEXTURE_2D,t.gl);
 }
 var list=[],lights=[],q=new Quat();
 function walk(o,parent){
  if(!o.visible)return;
  var qq=o.quaternion.used?o.quaternion:q.setFromEuler(o.rotation);
  o.world.compose(o.position,qq,o.scale);if(parent)o.world.multiply(parent,o.world);
  if(o.geometry)list.push(o);else if(o.isHemi||o.isDir)lights.push(o);
  for(var i=0;i<o.children.length;i++)walk(o.children[i],o.world);
 }
 function ortho(dl,H){ /* matriks cahaya untuk bayangan */
  var p=dl.position,l=Math.hypot(p.x,p.y,p.z),zx=p.x/l,zy=p.y/l,zz=p.z/l,xx=zz,xz=-zx,xl=Math.hypot(xx,xz)||1;xx/=xl;xz/=xl;var yx=zy*xz,yy=zz*xx-zx*xz,yz=-zy*xx;
  var s=1/H,n=1/(H*2.2),e=lightVP.e;e.set([xx*s,yx*s,-zx*n,0,0,yy*s,-zy*n,0,xz*s,yz*s,-zz*n,0,0,0,0,1]);
 }
 this.render=function(scene,camera){
  list.length=0;lights.length=0;walk(scene,null);if(!camera.parent)walk(camera,null);
  var sun=null,sun2=null,hemi=null,i;for(i=0;i<lights.length;i++){var L=lights[i];if(L.isHemi)hemi=L;else if(!sun)sun=L;else sun2=L}
  if(self.shadowMap.enabled&&sun&&sun.castShadow&&(self.shadowMap.needsUpdate||shadowScene!==scene&&!hasShadow)){
   ortho(sun,sun.shadow.camera.right);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,SM,SM);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(depth.p);gl.uniformMatrix4fv(depth.u.uVP,false,lightVP.e);
   for(i=0;i<list.length;i++){var o=list[i];if(!o.castShadow||o.kind!==4)continue;var G=upload(o.geometry);gl.uniformMatrix4fv(depth.u.uM,false,o.world.e);if(G.idx)gl.drawElements(4,G.count,gl.UNSIGNED_SHORT,0);else gl.drawArrays(4,0,G.count)}
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);self.shadowMap.needsUpdate=false;hasShadow=true;shadowScene=scene;
  }
  var bg=scene.background;if(bg){gl.clearColor(bg.r,bg.g,bg.b,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT)}
  var sk=scene.sky;if(sk){var w=camera.world.e,th=Math.tan(camera.fov*Math.PI/360),tw=th*camera.aspect,S_=sky.u;gl.useProgram(sky.p);gl.bindVertexArray(emptyVao);gl.depthMask(false);gl.disable(gl.BLEND);
   gl.uniform3f(S_.uR,w[0]*tw,w[1]*tw,w[2]*tw);gl.uniform3f(S_.uU,w[4]*th,w[5]*th,w[6]*th);gl.uniform3f(S_.uF,-w[8],-w[9],-w[10]);
   gl.uniform3f(S_.uTop,sk.top.r,sk.top.g,sk.top.b);gl.uniform3f(S_.uHor,sk.hor.r,sk.hor.g,sk.hor.b);gl.uniform3f(S_.uSunC,sk.sun.r,sk.sun.g,sk.sun.b);
   var sp=sun?sun.position:{x:0,y:1,z:0},sl=Math.hypot(sp.x,sp.y,sp.z)||1;gl.uniform3f(S_.uSunD,sp.x/sl,sp.y/sl,sp.z/sl);gl.uniform1f(S_.uCloud,self.hq?sk.cloud:0);
   gl.drawArrays(4,0,3);gl.depthMask(true)}
  var U=main.u;gl.useProgram(main.p);gl.uniform1f(U.uHQ,self.hq?1:0);gl.uniform1f(U.uTexel,1/SM);gl.uniform1f(U.uWet,self.wet||0);gl.uniform1f(U.uSoft,self.soft?1:0);
  var pt=self.point;gl.uniform4f(U.uPt,pt.x,pt.y,pt.z,scene.sky&&pt.k>0?pt.r:0);gl.uniform3f(U.uPtC,pt.color.r*pt.k,pt.color.g*pt.k,pt.color.b*pt.k);
  var view=new M4().invertRigid(camera.world),vp=new M4().multiply(camera.proj,view),v=vp.e;
  gl.uniformMatrix4fv(U.uVP,false,v);gl.uniformMatrix4fv(U.uS,false,lightVP.e);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smTex);gl.uniform1i(U.uSM,1);gl.uniform1i(U.uMap,0);
  var ce=camera.world.e;gl.uniform3f(U.uCam,ce[12],ce[13],ce[14]);
  function lin(u,c,k){gl.uniform3f(u,Math.pow(c.r,2.2)*k,Math.pow(c.g,2.2)*k,Math.pow(c.b,2.2)*k)}
  if(hemi){lin(U.uSky,hemi.color,hemi.intensity*1.25);lin(U.uGnd,hemi.groundColor,hemi.intensity*1.25)}
  [[sun,U.uL1,U.uD1],[sun2,U.uL2,U.uD2]].forEach(function(s){var d=s[0];if(!d){gl.uniform3f(s[2],0,0,0);gl.uniform3f(s[1],0,1,0);return}var p=d.position,l=Math.hypot(p.x,p.y,p.z)||1;gl.uniform3f(s[1],p.x/l,p.y/l,p.z/l);lin(s[2],d.color,d.intensity*1.9)});
  var fog=scene.fog;if(fog){gl.uniform3f(U.uFog,fog.color.r,fog.color.g,fog.color.b);gl.uniform2f(U.uFogR,fog.near,fog.far)}else gl.uniform2f(U.uFogR,1e5,2e5);
  var planes=[];for(i=0;i<3;i++)[1,-1].forEach(function(s){var a=v[3]+s*v[i],b=v[7]+s*v[4+i],c=v[11]+s*v[8+i],d=v[15]+s*v[12+i],l=Math.hypot(a,b,c)||1;planes.push([a/l,b/l,c/l,d/l])});
  var last=null;
  function draw(o){
   var G=upload(o.geometry),m=o.material,w=o.world.e;
   if(o.frustumCulled){var c=G.c,x=w[0]*c[0]+w[4]*c[1]+w[8]*c[2]+w[12],y=w[1]*c[0]+w[5]*c[1]+w[9]*c[2]+w[13],z=w[2]*c[0]+w[6]*c[1]+w[10]*c[2]+w[14],r=G.r*Math.max(Math.hypot(w[0],w[1],w[2]),Math.hypot(w[4],w[5],w[6]),Math.hypot(w[8],w[9],w[10]));
    for(var k=0;k<6;k++){var p=planes[k];if(p[0]*x+p[1]*y+p[2]*z+p[3]<-r)return}}
   gl.uniformMatrix4fv(U.uM,false,w);
   if(m!==last){last=m;gl.uniform3f(U.uCol,m.color.r,m.color.g,m.color.b);var k2=m.emissiveIntensity;lin(U.uEm,m.emissive,k2);gl.uniform1f(U.uOp,m.opacity);gl.uniform1f(U.uLit,m.lit?1:0);gl.uniform1f(U.uMetal,m.metalness);gl.uniform1f(U.uRough,m.roughness);gl.uniform1f(U.uVC,m.vertexColors?1:0);gl.uniform1f(U.uUseMap,m.map?1:0);if(m.map)texture(m.map)}
   gl.uniform1f(U.uShadow,hasShadow&&self.shadowMap.enabled&&shadowScene===scene?1:0);
   gl.uniform1f(U.uPoint,o.kind===0?m.size*canvas.height:1);
   if(!o.geometry.attributes.normal)gl.vertexAttrib3f(1,0,1,0);if(!o.geometry.attributes.color)gl.vertexAttrib3f(3,1,1,1);
   if(G.idx)gl.drawElements(o.kind,G.count,gl.UNSIGNED_SHORT,0);else gl.drawArrays(o.kind,0,G.count);self.info.draws++;
  }
  gl.disable(gl.BLEND);gl.depthMask(true);
  for(i=0;i<list.length;i++)if(!list[i].material.transparent)draw(list[i]);
  gl.enable(gl.BLEND);gl.depthMask(false);
  for(i=0;i<list.length;i++){var m=list[i].material;if(m.transparent){gl.blendFunc(gl.SRC_ALPHA,m.blending===2?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);draw(list[i])}}
  gl.depthMask(true);gl.bindVertexArray(null);
 };
}
return{Vector2:V2,Vector3:V3,Euler:Euler,Quaternion:Quat,Matrix4:M4,Color:Color,BufferGeometry:Geo,Float32BufferAttribute:Attr,BoxGeometry:Box,PlaneGeometry:Plane,SphereGeometry:Sphere,CylinderGeometry:Cylinder,ConeGeometry:Cone,TorusGeometry:Torus,CircleGeometry:Circle,LatheGeometry:Lathe,ExtrudeGeometry:Extrude,Shape:Shape,
 Group:Obj,Scene:Obj,Mesh:Mesh,Line:Line,Points:Points,MeshStandardMaterial:Mat,MeshLambertMaterial:Mat,MeshBasicMaterial:Unlit,LineBasicMaterial:Unlit,PointsMaterial:Unlit,AdditiveBlending:2,CanvasTexture:CanvasTexture,HemisphereLight:Hemi,DirectionalLight:Dir,PerspectiveCamera:Camera,Fog:function(c,n,f){this.color=new Color(c);this.near=n;this.far=f},WebGLRenderer:Renderer};
})();
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var V=T.Vector3;
var rnd=function(a,b){return a+Math.random()*(b-a)},clamp=function(v,a,b){return v<a?a:v>b?b:v};
var touch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
var FG_SIMPLE_MODELS=false;try{FG_SIMPLE_MODELS=localStorage.getItem('fg_simple_models')==='on'}catch(e){}

/* ---------- data ---------- */
var WEAPONS={
 p9:{n:'Deer P9',t:'Pistol',dmg:28,rate:.22,mag:12,res:60,spread:.012,rec:.018,rel:1.4,price:0,cost:200,len:.32,snd:[.13,1800,.7]},
 smg:{n:'Swift 45',t:'SMG',dmg:22,rate:.075,mag:30,res:150,spread:.028,rec:.012,rel:1.9,price:1200,cost:1500,auto:1,len:.55,snd:[.1,2600,.55]},
 ar:{n:'Eagle AR',t:'Senapan serbu',dmg:33,rate:.1,mag:30,res:120,spread:.015,rec:.017,rel:2.2,price:0,cost:2700,auto:1,len:.8,snd:[.17,1400,.8]},
 sg:{n:'Rhino 12',t:'Shotgun',dmg:17,pel:8,rate:.85,mag:7,res:35,spread:.075,rec:.07,rel:2.6,price:2200,cost:1800,len:.75,snd:[.35,800,1]},
 sn:{n:'Far Hawk',t:'Sniper',dmg:105,rate:1.25,mag:5,res:25,spread:.06,rec:.09,rel:2.9,price:4000,cost:4500,zoom:22,len:1.05,snd:[.55,900,1]},
 sn0:{n:'Sparrow Scout',t:'Sniper ringan',dmg:78,rate:.9,mag:10,res:40,spread:.045,rec:.05,rel:2.2,price:1800,cost:1700,zoom:30,len:.9,snd:[.35,1300,.8]},
 snx:{n:'Heavy Garuda',t:'Sniper berat',dmg:150,rate:1.7,mag:5,res:20,spread:.07,rec:.13,rel:3.4,price:6000,cost:5500,zoom:18,len:1.2,snd:[.75,600,1]},
 kobra:{n:'Cobra .44',t:'Revolver',dmg:66,rate:.45,mag:6,res:36,spread:.01,rec:.06,rel:2.4,price:1400,cost:700,len:.42,snd:[.3,1100,.9]},
 lebah:{n:'Mini Bee',t:'SMG ringkas',dmg:17,rate:.058,mag:40,res:160,spread:.034,rec:.009,rel:1.7,price:1500,cost:1300,auto:1,len:.45,snd:[.08,3000,.5]},
 asg:{n:'Auto Wolf',t:'Shotgun otomatis',dmg:13,pel:7,rate:.3,mag:10,res:40,spread:.085,rec:.045,rel:3,price:3200,cost:2600,auto:1,len:.75,snd:[.28,900,.95]},
 dmr:{n:'Stag DMR',t:'Senapan jitu semi',dmg:56,rate:.27,mag:15,res:60,spread:.008,rec:.035,rel:2.4,price:3000,cost:3000,len:.92,snd:[.28,1100,.9]},
 lmg:{n:'Elephant LMG',t:'Machine gun',dmg:30,rate:.085,mag:100,res:200,spread:.028,rec:.014,rel:4.6,price:4500,cost:4200,auto:1,len:.95,snd:[.18,1000,.85]},
 rail:{n:'Rail Dragon',t:'Legendaris',dmg:60,rate:.28,mag:20,res:80,spread:.004,rec:.02,rel:2,price:-1,cost:5000,auto:1,len:.9,snd:[.25,3500,.7]},
 knife:{n:'Dagger',t:'Pisau',dmg:55,rate:.5,mag:0,res:0,spread:0,rec:0,rel:0,price:0,cost:0,len:.3}
};
var OPTICS={none:{n:'No scope',cost:0},dot:{n:'Red Dot',cost:200,fov:55},holo:{n:'Holographic',cost:300,fov:50},x2:{n:'Scope 2x',cost:400,fov:38},x4:{n:'Scope 4x',cost:700,fov:22},x8:{n:'Scope 8x',cost:900,fov:11}};
var RAR=[['Biasa','#9fb2c0',400],['Langka','#3aa0ff',700],['Epik','#b35cff',1200],['Legendaris','#ffb423',2500]];
/* setiap senjata punya koleksi skin sendiri: nama,warna1,warna2,pola,kelangkaan */
var SKINDATA={
 p9:'Little Desert,#b89a63,#6d5634,loreng,0|Thin Ice,#cfeaf5,#3d8fb5,ombak,1|Pocket Bee,#3a2a05,#ffc933,sarang,2|Night Rose,#4a0f2e,#ff8fb0,bunga,2|Gold King,#d9a520,#fff0a8,sisik,3',
 smg:'Jungle,#4f6b35,#23301a,loreng,0|Red Wire,#24090a,#ff3b3b,sirkuit,1|Neon Swift,#25104a,#2dffc4,garis,2|Storm,#0b1140,#7fd4ff,petir,2|Nebula,#150a35,#d07bff,bintang,3',
 ar:'War Sand,#a58a58,#57452a,loreng,0|Deep Sea,#10507a,#35c6c0,ombak,1|Tiger,#e08a1e,#1a1208,garis,2|Dragon Scale,#7a0f0f,#ffcf4a,sisik,3|Lava Core,#140b08,#ff4d0d,petir,3',
 sg:'Teak Wood,#7b4a24,#3d2210,ombak,0|Steel Plaid,#2b3138,#8d99a6,kotak,1|Blast,#8c1c16,#ff7a1a,api,2|Green Circuit,#06281c,#38ff9c,sirkuit,2|Golden Bull,#241600,#ffd25a,sarang,3',
 sn0:'Bush,#66713b,#2f381c,loreng,0|Blue Sky,#2f78c4,#cfe8ff,ombak,1|Sakura,#ff8fb0,#fff1f5,bunga,2|Aurora,#06202a,#4affc0,petir,2|Comet,#0a0f2c,#8ec5ff,bintang,3',
 sn:'Snow,#e8eef2,#8ea6b8,loreng,0|Carbon Fiber,#1b1d21,#4a515b,kotak,1|Hawk Ember,#5c0e0a,#ff9a2a,api,2|Purple Lightning,#1d0b38,#c48bff,petir,2|Prism Rainbow,#ff3d81,#2de2ff,pelangi,3',
 snx:'Old Iron,#585048,#8a5a34,loreng,0|Armor,#31404e,#93aabf,sisik,1|Reactor,#10220a,#a6ff2a,sirkuit,2|Magma,#190806,#ff2d00,api,3|Galaxy,#120a30,#ff7ae0,bintang,3',
 rail:'Crystal,#0d3b4a,#9ffcff,sarang,2|Sun,#4a1d00,#ffc21a,api,3|Spectrum,#8a5cff,#3dff8f,pelangi,3',
 kobra:'Cowboy Dust,#8a6a45,#4a3520,loreng,0|Steel Blue,#1d3552,#8fb8e8,ombak,1|Snake Venom,#10240c,#7dff4a,sisik,2|Fire Bullet,#3a0d05,#ff8a1a,api,2|Sultan,#c99716,#fff3b0,bunga,3',
 lebah:'City Ash,#6d747c,#343a41,loreng,0|Honey,#3a2a05,#ffc933,sarang,1|Sting,#111111,#ffe600,garis,2|Electric Purple,#22063a,#d24bff,petir,2|Mini Galaxy,#0c0a2c,#6ad8ff,bintang,3',
 asg:'Mud,#6a5536,#3a2d1c,loreng,0|Fang,#2a0d0d,#e8e0d0,garis,1|Rampage,#5c0e0a,#ff9a2a,api,2|Circuit Trail,#04202a,#2de2ff,sirkuit,2|Silver Wolf,#aab6c2,#ffffff,sisik,3',
 dmr:'Plains,#9a8a55,#5a4d2a,loreng,0|Ink,#101820,#4a7a9a,ombak,1|Golden Antler,#2a1a05,#ffcf4a,petir,2|Fire Blossom,#40101c,#ff6a8a,bunga,2|Aurora Stag,#071a2a,#5dffb8,pelangi,3',
 lmg:'Green Tank,#4a5a32,#27301a,loreng,0|Steel Plate,#444b53,#9aa4ae,kotak,1|Ivory,#e8dcc0,#8a6a3a,sisik,2|Furnace,#1a0a05,#ff5a0d,api,2|Royal Elephant,#3b0a54,#ffd25a,sarang,3',
 knife:'Camouflage,#5b6b46,#2a3320,loreng,0|Damascus,#59626c,#c3ccd6,ombak,1|Red Fang,#4d0606,#ff4040,garis,2|Dusk Butterfly,#5a1f6e,#ffb3d9,bunga,2|Golden Dagger,#c99716,#fff3b0,sisik,3'
};
var SKINS={std:['Standard','#2b3036','#555d66','polos',0,0,'']};
Object.keys(SKINDATA).forEach(function(w){SKINDATA[w].split('|').forEach(function(t,i){var v=t.split(','),r=+v[4];SKINS[w+i]=[v[0],v[1],v[2],v[3],r,r===0?600:r===1?1500:-1,w]})});
SKINS.evo_ar=['Ember Dragon','#3a0a06','#ff5a14','api',3,-2,'ar'];SKINS.evo_sn=['Thunder Hawk','#0a1438','#5fd8ff','petir',3,-2,'sn'];SKINS.evo_smg=['Neon Cobra','#06240f','#39ff88','sisik',3,-2,'smg'];
var MODES={
 br:['Battle Royale','Drop into the city, grab weapons from gold crates, and survive as the safe zone shrinks. Every opponent is hunting you.'],
 rank:['Ranked','5 vs 5. Win 4 rounds to earn points. Leaving mid-match counts as a loss.'],
 tim:['Team Rounds','Win 3 rounds. If you die, you spectate your team.'],
 dm:['Team Deathmatch','Respawn after 4 seconds. First team to 30 kills wins.'],
 wave:['Survival','Survive 5 waves. More enemies appear each wave.'],
 sniper:['Sniper War','Special rounds with Far Hawk and daggers only.'],
 pisau:['Dagger Duel','Knives only. Win 3 rounds.'],
 duel:['Duel 1v1','One on one. Win 5 rounds.']
};

var S={rank:{pts:0,w:0,l:0,top:0},pending:false,core:5,evo:{},emoteOwn:[],allies:3,foes:5,cos:null,cosOwn:[],coin:200,gem:100,own:['p9','ar','knife'],skins:['std'],eq:{},primary:'ar',armor:0,pity:0,stat:{kill:0,head:0,win:0,play:0},lb:{bw:0,bk:0,bp:0,cw:0,ck:0,cp:0},claimed:{},daily:'',mute:false,map:12,mode:'br',diff:'normal',set:null};
function ico(n,c){return '<img class="ico'+(c?' '+c:'')+'" src="assets/icons/'+n+'.svg" alt="" draggable="false">'}
var TIER_ICON=[0,1,2,3,4,5].map(function(i){return ico('rank-'+i)});
var TIERS=[['Bronze',0,'#c08457'],['Silver',100,'#c8d2dc'],['Gold',250,'#ffcf4a'],['Platinum',450,'#5fe0d0'],['Diamond',700,'#6aa8ff'],['Master',1000,'#ff6a8a']];
var DEF=JSON.stringify(S),DB={},USER=null;
try{DB=JSON.parse(localStorage.getItem('garisapi_akun'))||{};var ses=localStorage.getItem('garisapi_sesi');if(ses&&Object.prototype.hasOwnProperty.call(DB,ses))USER=ses}catch(e){DB={}}
function isVIP(){return USER==='u:doo'}
function loadData(data){
 Object.keys(S).forEach(function(k){delete S[k]});Object.assign(S,JSON.parse(DEF),data?JSON.parse(JSON.stringify(data)):{});
 S.set=Object.assign({keyHints:'on',sens:1,vol:.7,reverb:.7,cityFx:true,scale:100,shadow:'auto',rain:'auto',rainAmt:.7,fpsCap:0,autoFull:true,view:'tps',look:'sinema',hudStyle:'bulat',weaponVol:.85,stepVol:.8,q:'sedang',photoAssets:true,adaptive:true,fps:false,cross:'#7dffb0',csize:1,alpha:.75,hud:{}},S.set);
 /* skin lama (dipakai semua senjata) diganti koin */
 var stale=S.skins.filter(function(k){return !SKINS[k]});if(stale.length){S.coin+=stale.length*1000;S.skins=S.skins.filter(function(k){return SKINS[k]})}
 if(S.skins.indexOf('std')<0)S.skins.push('std');delete S.skin;S.eq=S.eq||{};
 if(isVIP())S.coin=S.gem=999999999;
 /* aplikasi ditutup di tengah ranked dihitung kalah */
 if(S.pending){S.pending=false;applyRank(false,0)}
}
function isSide(w){return w==='p9'||w==='kobra'}
function myCos(){S.cos=Object.assign({},DEFAULT_COS,S.cos);Object.keys(DEFAULT_COS).forEach(function(k){if(!COS[S.cos[k]]||COS[S.cos[k]].slot!==k)S.cos[k]=DEFAULT_COS[k]});return S.cos}
function skinOf(w){var k=S.eq[w];return k&&SKINS[k]&&SKINS[k][6]===w?k:'std'}
function save(){if(!USER)return;DB[USER].data=S;storeDB()}

loadData(USER?DB[USER].data:null);
/* ---------- suara ---------- */
var AC,master,noise,voices=0,revSend=null,revTarget=.12,revT=0;
var sfxBuffers={},sfxLoading=false,sfxReady=0,sfxFailed=0,stepVariant=0;
function audio(){
 if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  AC=new C();master=AC.createGain();var cmp=AC.createDynamicsCompressor();master.connect(cmp);cmp.connect(AC.destination);
  try{var conv=AC.createConvolver(),len=Math.floor(AC.sampleRate*1.7),ir=AC.createBuffer(2,len,AC.sampleRate);for(var ch=0;ch<2;ch++){var dd=ir.getChannelData(ch);for(var q=0;q<len;q++)dd[q]=(Math.random()*2-1)*Math.pow(1-q/len,2.8)}conv.buffer=ir;revSend=AC.createGain();revSend.gain.value=0;master.connect(revSend);revSend.connect(conv);conv.connect(cmp)}catch(e){revSend=null}
  noise=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var d=noise.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 loadSFX();volume();if(AC.state==='suspended')AC.resume().catch(function(){});
}
function applyReverb(){if(revSend&&AC)revSend.gain.setTargetAtTime(S.mute?0:clamp(revTarget*(S.set.reverb===undefined?.7:S.set.reverb),0,.9),AC.currentTime,.18)}
function volume(){if(master)master.gain.value=S.mute?0:S.set.vol*.8;applyReverb()}
var reverbDirs=[];for(var rdi=0;rdi<8;rdi++)reverbDirs.push(new T.Vector3(Math.cos(rdi*Math.PI/4),0,Math.sin(rdi*Math.PI/4)));
function reverbUpdate(dt){revT-=dt;if(revT>0)return;revT=.25;var wet=.12;if(mode==='game'&&P&&P.hp>0&&!P.chute){var o=eye(),sum=0;for(var i=0;i<reverbDirs.length;i++)sum+=Math.min(14,rayWorld(o,reverbDirs[i]));var room=1-clamp(sum/(reverbDirs.length*14),0,1);wet=.07+room*.7}revTarget=wet;applyReverb()}
function voice(src,g,t,dur){voices++;src.onended=function(){voices--;g.disconnect()};src.stop(t+dur+.02)}
function hiss(dur,freq,vol,type,delay){
 if(!AC||vol<.01||voices>28)return;var t=AC.currentTime+(delay||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=noise;f.type=type||'lowpass';f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.4);voice(s,g,t,dur);
}
function tone(f0,f1,dur,vol,type,delay){
 if(!AC||vol<.01||voices>28)return;var t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();
 o.type=type||'square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);voice(o,g,t,dur);
}
function audioStatus(){var e=document.getElementById('fg-sfx-status');if(e)e.textContent='Audio bawaan: '+sfxReady+'/19 ready'+(sfxFailed?' • '+sfxFailed+' failed, using fallback sound':'')}
function loadSFX(){if(!AC||sfxLoading)return;sfxLoading=true;var names=['pistol','smg','rifle','shotgun','sniper','lmg','rail'];['concrete','metal','wood','sand','snow','grass'].forEach(function(k){names.push('step_'+k+'_0','step_'+k+'_1')});
 names.forEach(async function(name){var controller=new AbortController(),timer=setTimeout(function(){controller.abort()},12000);try{var r=await fetch('assets/audio/'+name+'.wav',{signal:controller.signal});if(!r.ok)throw Error('audio HTTP '+r.status);var data=await r.arrayBuffer();sfxBuffers[name]=await AC.decodeAudioData(data);sfxReady++}catch(e){sfxFailed++}finally{clearTimeout(timer);audioStatus()}});
}
function spatialPan(pos){if(!pos||typeof P==='undefined'||!P||!P.pos)return 0;var dx=pos.x-P.pos.x,dz=pos.z-P.pos.z,d=Math.hypot(dx,dz);return d>.01?clamp((dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d,-1,1)*.85:0}
function sampleSFX(name,vol,rate,pos,pan){var buffer=sfxBuffers[name];if(!AC||!buffer||AC.state!=='running')return false;if(S.mute||vol<=.005||voices>=28)return true;
 var src=AC.createBufferSource(),gain=AC.createGain(),panner=AC.createStereoPanner?AC.createStereoPanner():null;src.buffer=buffer;src.playbackRate.value=rate||1;gain.gain.value=clamp(vol,0,1.3);
 src.connect(gain);if(panner){panner.pan.value=pos?spatialPan(pos):(pan||0);gain.connect(panner);panner.connect(master)}else gain.connect(master);
 voices++;src.onended=function(){voices=Math.max(0,voices-1);src.disconnect();gain.disconnect();if(panner)panner.disconnect()};src.start();return true;
}
function sShot(id,vol,pos){var w=WEAPONS[id];if(!w)return;vol*=S.set.weaponVol===undefined?.85:S.set.weaponVol;if(vol<=.005)return;
 var name=id==='rail'?'rail':id==='p9'?'pistol':id==='sg'||id==='asg'?'shotgun':id==='sn'||id==='sn0'||id==='snx'?'sniper':id==='lmg'?'lmg':id==='smg'||id==='lebah'?'smg':'rifle';
 if(sampleSFX(name,vol*.65,rnd(.96,1.04),pos))return;var s=w.snd;hiss(s[0],s[1],s[2]*vol);tone(180,40,s[0]*.8,.5*vol,'triangle');hiss(.04,4000,.4*vol,'highpass');if(id==='rail')tone(1600,200,.18,.2*vol,'sawtooth');
}
function footSurface(pos){if(!pos&&typeof P!=='undefined'&&P)pos=P.pos;var n=S.map;if(n===1||n===3)return 'metal';if(n===2)return 'snow';if(pos&&pos.y>1.8)return 'wood';return n===0||n===7?'sand':n===6?'grass':'concrete'}
function sStep(vol,pos,event){vol*=S.set.stepVol===undefined?.8:S.set.stepVol;if(vol<=.005)return;var side=stepVariant++%2,rate=event==='land'?rnd(.8,.9):rnd(.95,1.07);if(sampleSFX('step_'+footSurface(pos)+'_'+side,vol*(event==='land'?1.15:1),rate,pos,side?.06:-.06))return;hiss(.07,rnd(500,800),vol);tone(90,50,.06,vol*.6,'sine')}
function sReload(d){hiss(.05,2500,.4,'bandpass');hiss(.07,1500,.5,'bandpass',d*.5);hiss(.04,3500,.5,'bandpass',d*.85)}
function sUI(){tone(500,700,.05,.12)}
function sWin(ok){(ok?[440,554,660,880]:[400,330,260,180]).forEach(function(f,i){tone(f,f,.18,.2,'square',i*.13)})}
function sBody(v){hiss(.18,300,v);tone(80,35,.18,v*.6,'sine')}

/* ---------- gambar pola skin ---------- */
var patCache={};
function pattern(id){
 if(patCache[id])return patCache[id];
 var s=SKINS[id],c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),i,x,y,seed=7;
 function r(n){seed=(seed*9301+49297)%233280;return seed/233280*n}
 g.fillStyle=s[1];g.fillRect(0,0,128,128);g.fillStyle=g.strokeStyle=s[2];g.lineWidth=4;
 var p=s[3];
 if(p==='polos'){g.globalAlpha=.35;g.fillRect(0,40,128,12);g.globalAlpha=1}
 if(p==='loreng')for(i=0;i<38;i++){g.globalAlpha=i%2?1:.55;g.beginPath();g.ellipse(r(128),r(128),6+r(16),4+r(8),r(3),0,7);g.fill()}
 if(p==='ombak')for(y=8;y<140;y+=18){g.beginPath();for(x=0;x<=128;x+=4)g.lineTo(x,y+Math.sin(x/10+y)*7);g.stroke()}
 if(p==='kotak')for(x=0;x<128;x+=12)for(y=0;y<128;y+=12)if((x+y)/12%2)g.fillRect(x,y,11,11);
 if(p==='garis')for(i=-128;i<256;i+=26){g.beginPath();g.moveTo(i,0);g.lineTo(i+50,128);g.lineTo(i+60,128);g.lineTo(i+20,52);g.fill()}
 if(p==='api')for(i=0;i<16;i++){x=i*9;g.beginPath();g.moveTo(x-10,128);g.quadraticCurveTo(x+14,80,x+2,20+r(70));g.quadraticCurveTo(x+4,90,x+18,128);g.fill()}
 if(p==='sirkuit'){g.lineWidth=2;for(i=0;i<34;i++){x=r(16)*8|0;y=r(16)*8|0;x=Math.round(x/8)*8;y=Math.round(y/8)*8;var x2=x+24;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y);g.lineTo(x2+12,y+12);g.stroke();g.fillRect(x-3,y-3,6,6)}}
 if(p==='sarang'){g.lineWidth=3;for(y=0;y<9;y++)for(x=0;x<8;x++){var hx=x*21+(y%2)*10,hy=y*18;g.beginPath();for(i=0;i<7;i++)g.lineTo(hx+11*Math.sin(i*1.047),hy+11*Math.cos(i*1.047));g.stroke()}}
 if(p==='petir'){g.shadowColor=s[2];g.shadowBlur=8;g.lineWidth=2.5;for(i=0;i<7;i++){x=0;y=r(128);g.beginPath();g.moveTo(x,y);while(x<128){x+=8+r(16);y+=r(36)-18;g.lineTo(x,y)}g.stroke()}g.shadowBlur=0}
 if(p==='bunga')for(i=0;i<20;i++){x=r(128);y=r(128);var rr=4+r(5);for(var k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.256)*rr,y+Math.sin(k*1.256)*rr,rr*.7,0,7);g.fill()}g.fillStyle='#ffd25a';g.beginPath();g.arc(x,y,rr*.5,0,7);g.fill();g.fillStyle=s[2]}
 if(p==='sisik')for(y=0;y<150;y+=13)for(x=0;x<150;x+=18){g.beginPath();g.arc(x+(y/13%2)*9,y,10,0,Math.PI);g.stroke()}
 if(p==='bintang'){var gr=g.createRadialGradient(80,50,4,64,64,90);gr.addColorStop(0,s[2]);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);g.fillStyle='#fff';for(i=0;i<90;i++){var sz=r(1)<.1?3:1.2;g.fillRect(r(128),r(128),sz,sz)}}
 if(p==='pelangi'){var lg=g.createLinearGradient(0,0,128,128);['#ff3d81','#ffb423','#f5ff4a','#3dff8f','#2de2ff','#8a5cff'].forEach(function(col,n){lg.addColorStop(n/5,col)});g.fillStyle=lg;g.fillRect(0,0,128,128)}
 return patCache[id]=c;
}
/* gambar 2D untuk kartu toko & lucky royale */
var picCache={};
function pic(kind,id){
 var key=kind+id+(kind==='gun'?skinOf(id):'');if(picCache[key])return picCache[key];
 var c=document.createElement('canvas');c.width=240;c.height=120;var g=c.getContext('2d');
 if(kind==='coin'){for(var i=0;i<3;i++){g.fillStyle='#c98e12';g.beginPath();g.arc(92+i*28,66-i*8,30,0,7);g.fill();g.fillStyle='#ffd25a';g.beginPath();g.arc(92+i*28,62-i*8,26,0,7);g.fill()}g.fillStyle='#7a5200';g.font='bold 26px sans-serif';g.fillText('K',139,55)}
 else if(kind==='gem'){g.fillStyle='#35c6c0';g.beginPath();g.moveTo(120,105);g.lineTo(70,48);g.lineTo(95,18);g.lineTo(145,18);g.lineTo(170,48);g.fill();g.fillStyle='#a8fff8';g.beginPath();g.moveTo(95,18);g.lineTo(145,18);g.lineTo(120,48);g.fill()}
 else if(kind==='armor'){g.fillStyle='#4d6475';g.beginPath();g.moveTo(85,15);g.lineTo(105,15);g.quadraticCurveTo(120,35,135,15);g.lineTo(155,15);g.lineTo(175,45);g.lineTo(158,55);g.lineTo(158,108);g.lineTo(82,108);g.lineTo(82,55);g.lineTo(65,45);g.fill();g.fillStyle='#22303b';g.fillRect(92,68,24,28);g.fillRect(124,68,24,28)}
 else if(kind==='he'||kind==='smoke'){g.fillStyle=kind==='he'?'#5c7d3a':'#9aa6b0';g.beginPath();g.ellipse(118,68,26,38,0,0,7);g.fill();g.fillStyle='#2a3038';g.fillRect(104,18,28,18);g.strokeStyle='#d8dee4';g.lineWidth=5;g.beginPath();g.moveTo(132,24);g.quadraticCurveTo(162,30,150,66);g.stroke();g.fillStyle=kind==='he'?'#ffd25a':'#35c6c0';g.fillRect(94,64,48,9)}
 else if(kind==='optic'){
  g.strokeStyle='#dbe6ee';g.lineWidth=7;g.beginPath();g.arc(120,60,id==='none'?30:44,0,7);g.stroke();g.fillStyle=g.strokeStyle='#ff4a4a';g.lineWidth=2;
  if(id==='dot'){g.beginPath();g.arc(120,60,6,0,7);g.fill()}
  else if(id==='holo'){g.beginPath();g.arc(120,60,20,0,7);g.stroke();g.fillRect(118,58,4,4)}
  else if(id!=='none'){g.beginPath();g.moveTo(76,60);g.lineTo(164,60);g.moveTo(120,16);g.lineTo(120,104);g.stroke();g.fillStyle='#ffd25a';g.font='bold 24px sans-serif';g.fillText(id.slice(1)+'x',176,66)}
 }else{
  var wid=kind==='gun'?id:SKINS[id][6]||'ar',skin=kind==='gun'?skinOf(id):id,list=MODELS[wid].parts,x0=9,x1=-9,y0=9,y1=-9;
  list.forEach(function(q){(q.r?[[q.f0,q.y-q.r],[q.f1,q.y+q.r]]:q.p).forEach(function(v){x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0]);y0=Math.min(y0,v[1]);y1=Math.max(y1,v[1])})});
  var sc=Math.min(224/(x1-x0),100/(y1-y0)),X=function(f){return 120+(f-(x0+x1)/2)*sc},Y=function(y){return 60-(y-(y0+y1)/2)*sc};
  var fill={m:'#6b7682',g:'#343a41',a:SKINS[skin][2],glow:'#6dffd8',s:g.createPattern(pattern(skin),'repeat')};
  list.forEach(function(q){g.fillStyle=fill[q.k];g.strokeStyle='rgba(220,235,245,.4)';g.lineWidth=1;g.beginPath();
   if(q.r)g.rect(X(q.f0),Y(q.y+q.r),(q.f1-q.f0)*sc,q.r*2*sc);else{q.p.forEach(function(v,n){if(n)g.lineTo(X(v[0]),Y(v[1]));else g.moveTo(X(v[0]),Y(v[1]))});g.closePath()}
   g.fill();g.stroke()});
 }
 var url=c.toDataURL();return picCache[key]=url;
}

/* ---------- renderer & bahan ---------- */
var renderer;
try{renderer=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('err').textContent='This device/browser does not support WebGL2. '+e.message;$('err').hidden=false;$('boot').hidden=true;return}
var matCache={};
function mat(color,extra){var k=color+JSON.stringify(extra||0);return matCache[k]||(matCache[k]=new T.MeshStandardMaterial(Object.assign({color:color,roughness:.8,metalness:.05},extra)))}
var bodyMat=new T.MeshLambertMaterial({vertexColors:true});
var skinTexCache={};
function skinMat(id){return skinTexCache[id]||(skinTexCache[id]=(function(){var t=new T.CanvasTexture(pattern(id));t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;return new T.MeshStandardMaterial({map:t,roughness:.4,metalness:.45})})())}
function mesh(geo,m,x,y,z,parent){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(parent)parent.add(o);return o}
function cube(w,h,d,m,x,y,z,p){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p)}
/* gabungkan banyak bentuk jadi satu mesh agar ringan */
function merge(list){
 var pos=[],nor=[],uv=[],col=[],c=new T.Color();
 list.forEach(function(it){var g=it[0].index?it[0].toNonIndexed():it[0];g.applyMatrix4(it[2]);
  var p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array,i;c.set(it[1]);
  for(i=0;i<p.length;i++){pos.push(p[i]);nor.push(n[i])}for(i=0;i<u.length;i++)uv.push(u[i]);for(i=0;i<p.length;i+=3)col.push(c.r,c.g,c.b)});
 var out=new T.BufferGeometry();out.setAttribute('position',new T.Float32BufferAttribute(pos,3));out.setAttribute('normal',new T.Float32BufferAttribute(nor,3));out.setAttribute('uv',new T.Float32BufferAttribute(uv,2));out.setAttribute('color',new T.Float32BufferAttribute(col,3));return out;
}
function mx(x,y,z,sx,sy,sz,rx,ry,rz){var m=new T.Matrix4(),q=new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0));return m.compose(new V(x,y,z),q,new V(sx||1,sy||1,sz||1))}
function lathe(pts,seg){return new T.LatheGeometry(pts.map(function(p){return new T.Vector2(p[0],p[1])}),seg||10)}
function ball(r,a,b){return new T.SphereGeometry(r,a||10,b||8)}
function bx(w,h,d){return new T.BoxGeometry(w,h,d)}

/* ---------- senjata 3D ---------- */
/* bentuk senjata: poli [bahan, tebal, titik(depan,atas)...], tabung [bahan, radius, dari, sampai, tinggi] */
function P_(k,d,s){return{k:k,d:d,p:s.split(' ').map(function(v){return v.split(',').map(Number)})}}
function C_(k,r,f0,f1,y){return{k:k,r:r,f0:f0,f1:f1,y:y}}
function teeth(f0,f1,y){var o=[];for(var f=f0;f<f1;f+=.028)o.push(P_('m',.03,f+','+y+' '+(f+.016)+','+y+' '+(f+.016)+','+(y+.013)+' '+f+','+(y+.013)));return o}
var MODELS={
 p9:{mag:[3],grip:[-.06,-.07],fore:[-.055,-.1],muz:.19,sight:.095,parts:[
  P_('s',.05,'-.1,.022 .155,.022 .165,.038 .165,.074 -.09,.076 -.102,.062'),P_('m',.042,'-.092,.022 .13,.022 .13,-.004 .02,-.008 -.02,-.016 -.092,0'),
  P_('g',.046,'-.085,.002 -.022,-.006 -.046,-.15 -.108,-.142'),P_('a',.05,'-.112,-.142 -.044,-.15 -.047,-.168 -.115,-.16'),
  P_('m',.01,'-.02,-.012 .045,-.008 .04,-.05 -.035,-.052 -.033,-.043 .03,-.042 .033,-.018'),C_('m',.011,.16,.182,.05),
  P_('m',.014,'.13,.075 .148,.075 .142,.095 .134,.095'),P_('m',.03,'-.085,.075 -.065,.075 -.065,.093 -.085,.093')]},
 ar:{mag:[10],grip:[-.115,-.09],fore:[.25,-.045],muz:.62,sight:.102,parts:[
  P_('s',.06,'-.165,-.035 .14,-.035 .14,.05 -.14,.058 -.172,.034'),P_('a',.066,'.142,-.032 .385,-.02 .385,.042 .142,.048'),
  P_('m',.068,'.17,-.008 .23,-.006 .23,.016 .17,.014'),P_('m',.068,'.26,-.005 .32,-.003 .32,.018 .26,.017'),
  C_('m',.013,.38,.56,.014),C_('m',.023,.545,.615,.014),C_('m',.009,.38,.47,.044),
  P_('s',.048,'-.168,.034 -.168,-.012 -.27,-.03 -.375,-.088 -.415,-.088 -.415,.046 -.3,.052'),P_('g',.052,'-.415,-.088 -.435,-.088 -.435,.046 -.415,.046'),
  P_('g',.04,'-.125,-.033 -.068,-.033 -.103,-.158 -.158,-.146'),P_('m',.036,'-.02,-.033 .058,-.033 .072,-.12 .108,-.198 .044,-.218 .002,-.13'),
  P_('m',.008,'-.07,-.033 -.015,-.033 -.02,-.075 -.085,-.078 -.083,-.068 -.028,-.066 -.026,-.04'),
  P_('m',.02,'.335,.042 .368,.042 .358,.102 .347,.102'),P_('a',.064,'-.06,.004 .02,.004 .02,.028 -.06,.028')].concat(teeth(-.13,.37,.052))},
 smg:{mag:[6],grip:[-.075,-.09],fore:[.142,-.065],muz:.38,sight:.1,parts:[
  P_('s',.062,'-.12,-.035 .15,-.035 .192,-.008 .192,.05 -.12,.055'),P_('a',.066,'.02,-.006 .15,-.006 .165,.016 .02,.016'),
  C_('m',.013,.19,.26,.012),C_('g',.026,.245,.37,.012),
  P_('m',.02,'-.12,.046 -.285,.046 -.285,-.085 -.258,-.085 -.258,.018 -.12,.018'),
  P_('g',.04,'-.085,-.033 -.028,-.033 -.062,-.152 -.116,-.14'),P_('m',.034,'.035,-.033 .092,-.033 .104,-.232 .05,-.234'),
  P_('g',.036,'.128,-.033 .165,-.033 .158,-.108 .126,-.108'),P_('m',.016,'.15,.052 .17,.052 .165,.09 .155,.09')].concat(teeth(-.1,.13,.054))},
 sg:{grip:[-.11,-.085],fore:[.28,-.05],muz:.55,sight:.09,parts:[
  P_('s',.066,'-.14,-.042 .11,-.042 .11,.05 -.12,.058'),C_('m',.022,.1,.54,.027),C_('m',.019,.1,.47,-.022),
  P_('a',.064,'.2,-.056 .365,-.056 .378,-.004 .19,-.004'),P_('m',.066,'.23,-.05 .245,-.05 .245,-.008 .23,-.008'),P_('m',.066,'.29,-.05 .305,-.05 .305,-.008 .29,-.008'),
  P_('a',.052,'-.12,.046 -.14,-.035 -.2,-.06 -.385,-.122 -.415,-.112 -.405,.018'),P_('g',.05,'-.105,-.04 -.058,-.04 -.1,-.142 -.148,-.126'),
  P_('m',.014,'.5,.045 .52,.045 .515,.072 .505,.072'),C_('m',.026,.52,.55,.027)]},
 sn:{mag:[6],grip:[-.135,-.095],fore:[.2,-.04],muz:.77,sight:.125,scope:'x4',parts:[
  P_('s',.062,'-.43,-.105 -.43,.04 -.3,.062 -.14,.045 .14,.045 .14,.004 .31,-.004 .31,-.032 .04,-.042 -.2,-.04 -.29,-.078 -.34,-.112'),
  P_('g',.066,'-.43,-.105 -.455,-.105 -.455,.04 -.43,.04'),P_('a',.05,'-.34,.052 -.22,.05 -.23,.078 -.33,.082'),
  C_('m',.015,.14,.7,.022),C_('m',.027,.69,.775,.022),P_('g',.044,'-.14,-.038 -.088,-.04 -.122,-.152 -.176,-.14'),
  P_('m',.038,'-.02,-.04 .055,-.04 .06,-.118 -.012,-.118'),C_('m',.011,-.1,.02,.052),
  P_('m',.014,'.26,-.03 .278,-.03 .36,-.17 .343,-.172')]},
 sn0:{mag:[5],grip:[-.13,-.09],fore:[.19,-.038],muz:.61,sight:.12,scope:'x2',parts:[
  P_('a',.052,'-.4,-.1 -.4,.028 -.26,.04 -.14,.03 .12,.03 .12,.002 .28,-.006 .26,-.03 -.19,-.036 -.28,-.07 -.33,-.104'),
  P_('s',.056,'-.14,.004 .13,.004 .13,.05 -.14,.05'),C_('m',.012,.12,.58,.028),C_('g',.019,.52,.61,.028),
  P_('g',.04,'-.135,-.034 -.085,-.036 -.118,-.142 -.168,-.13'),P_('m',.032,'-.01,-.034 .05,-.034 .048,-.09 -.008,-.09'),C_('m',.01,-.11,0,.056),P_('g',.056,'-.4,-.1 -.418,-.1 -.418,.028 -.4,.028')]},
 snx:{mag:[9],grip:[-.14,-.095],fore:[.22,-.045],muz:.9,sight:.135,scope:'x4',parts:[
  P_('s',.084,'-.3,-.06 -.3,.055 .24,.055 .3,.02 .3,-.03 .06,-.046 -.2,-.046'),P_('a',.088,'-.2,-.012 .2,-.012 .2,.02 -.2,.02'),
  P_('m',.026,'-.3,.045 -.46,.045 -.46,-.11 -.425,-.11 -.425,-.03 -.3,-.04'),P_('g',.07,'-.46,-.12 -.492,-.12 -.492,.06 -.46,.06'),
  C_('m',.022,.3,.82,.018),C_('a',.03,.3,.5,.018),P_('m',.09,'.8,-.018 .9,-.03 .9,.066 .8,.054'),P_('g',.094,'.83,.0 .848,.0 .848,.036 .83,.036'),
  P_('g',.046,'-.145,-.044 -.092,-.046 -.126,-.158 -.182,-.146'),P_('m',.056,'-.03,-.044 .085,-.044 .09,-.16 -.02,-.162'),C_('m',.013,-.12,.01,.062),
  P_('m',.014,'.34,-.02 .36,-.02 .47,-.18 .45,-.182'),P_('m',.03,'-.1,.055 .2,.055 .2,.068 -.1,.068')]},
 rail:{mag:[0].slice(1).concat([15]),grip:[-.12,-.09],fore:[.14,-.058],muz:.56,sight:.11,parts:[
  P_('s',.078,'-.2,-.042 .1,-.05 .18,-.02 .18,.06 -.1,.072 -.2,.04'),P_('a',.084,'-.12,.0 .1,-.012 .14,.02 -.12,.035'),
  P_('s',.04,'.17,.042 .54,.042 .56,.066 .17,.07'),P_('s',.04,'.17,-.028 .54,-.028 .56,-.004 .17,-.002'),
  C_('glow',.011,.18,.52,.02),P_('glow',.06,'.22,.004 .235,.004 .235,.038 .22,.038'),P_('glow',.06,'.3,.004 .315,.004 .315,.038 .3,.038'),P_('glow',.06,'.38,.004 .395,.004 .395,.038 .38,.038'),P_('glow',.06,'.46,.004 .475,.004 .475,.038 .46,.038'),
  P_('s',.05,'-.2,.036 -.2,-.03 -.3,-.1 -.4,-.1 -.4,.04'),P_('g',.042,'-.128,-.04 -.072,-.042 -.106,-.158 -.162,-.146'),P_('g',.038,'.115,-.048 .165,-.035 .16,-.098 .12,-.1'),P_('glow',.082,'-.06,.045 .06,.042 .06,.052 -.06,.055'),P_('a',.05,'-.03,-.046 .05,-.048 .052,-.14 -.028,-.138')]},
 kobra:{grip:[-.075,-.075],fore:[-.07,-.105],muz:.3,sight:.1,parts:[
  P_('s',.04,'-.08,.0 .04,.0 .055,.03 .04,.072 -.07,.075 -.095,.045'),C_('a',.034,-.045,.03,.038),C_('m',.016,.035,.3,.055),P_('s',.026,'.035,.018 .28,.026 .28,.045 .035,.045'),
  P_('a',.044,'-.08,.002 -.035,-.004 -.07,-.135 -.135,-.148 -.14,-.11'),P_('m',.012,'-.035,-.004 .03,.0 .024,-.04 -.04,-.045 -.04,-.035 .012,-.032 .018,-.008'),
  P_('m',.012,'.26,.07 .285,.07 .278,.098 .266,.098'),P_('m',.016,'-.095,.07 -.075,.075 -.1,.11 -.115,.095')]},
 lebah:{grip:[-.04,-.085],fore:[.11,-.04],muz:.27,sight:.098,mag:[4],parts:[
  P_('s',.07,'-.13,-.03 .16,-.03 .19,.0 .19,.05 -.13,.055'),P_('a',.074,'-.07,.008 .12,.008 .12,.026 -.07,.026'),C_('m',.012,.19,.27,.012),
  P_('g',.042,'-.05,-.028 .005,-.03 -.025,-.15 -.08,-.14'),P_('m',.038,'-.046,-.13 -.01,-.138 -.028,-.24 -.068,-.232'),
  P_('g',.038,'.085,-.028 .14,-.028 .132,-.085 .09,-.085'),P_('m',.018,'-.13,.04 -.22,.035 -.22,-.04 -.2,-.04 -.2,.015 -.13,.018'),P_('m',.03,'.0,.052 .13,.052 .13,.064 .0,.064')]},
 asg:{grip:[-.115,-.09],fore:[.25,-.052],muz:.56,sight:.1,mag:[5],parts:[
  P_('s',.07,'-.16,-.04 .16,-.04 .18,.05 -.14,.062'),P_('a',.076,'.16,-.042 .38,-.03 .38,.035 .17,.045'),C_('m',.024,.37,.55,.012),C_('m',.032,.51,.57,.012),
  P_('g',.044,'-.125,-.04 -.07,-.04 -.105,-.158 -.16,-.146'),P_('m',.07,'-.03,-.04 .075,-.04 .095,-.17 -.005,-.19'),
  P_('s',.052,'-.16,.045 -.165,-.025 -.3,-.04 -.4,-.09 -.425,-.08 -.425,.045'),P_('m',.03,'-.09,.06 .2,.052 .2,.078 -.09,.085'),P_('a',.074,'-.1,.0 .06,.0 .06,.022 -.1,.022')].concat(teeth(-.08,.3,.082))},
 dmr:{grip:[-.12,-.09],fore:[.25,-.04],muz:.75,sight:.11,scope:'x2',mag:[7],parts:[
  P_('s',.06,'-.17,-.038 .15,-.038 .15,.048 -.14,.058'),P_('s',.056,'.15,-.028 .42,-.018 .42,.036 .15,.048'),C_('m',.013,.42,.68,.018),C_('m',.022,.66,.76,.018),
  P_('a',.064,'.2,-.006 .37,.0 .37,.018 .2,.014'),P_('a',.048,'-.17,.03 -.17,-.02 -.3,-.04 -.42,-.1 -.455,-.095 -.455,.045 -.31,.052'),P_('g',.042,'-.13,-.036 -.075,-.038 -.11,-.158 -.165,-.146'),
  P_('m',.04,'-.03,-.038 .065,-.038 .075,-.13 -.02,-.135'),P_('m',.014,'.36,-.02 .378,-.02 .46,-.15 .443,-.152')].concat(teeth(-.12,.38,.052))},
 lmg:{grip:[-.14,-.095],fore:[.22,-.06],muz:.74,sight:.118,mag:[7,8],parts:[
  P_('s',.09,'-.2,-.045 .14,-.045 .16,.055 -.18,.065'),P_('a',.08,'.14,-.035 .36,-.025 .36,.03 .14,.045'),C_('m',.018,.36,.7,.02),C_('m',.03,.66,.75,.02),C_('m',.01,.36,.62,.055),
  P_('s',.056,'-.2,.045 -.2,-.035 -.3,-.04 -.4,-.11 -.44,-.11 -.44,.05'),P_('g',.044,'-.15,-.043 -.095,-.045 -.13,-.165 -.185,-.152'),
  P_('m',.11,'-.05,-.05 .1,-.05 .1,-.19 -.05,-.19'),P_('a',.116,'-.04,-.09 .09,-.09 .09,-.11 -.04,-.11'),
  P_('m',.016,'.45,-.01 .47,-.01 .57,-.17 .55,-.172'),P_('m',.03,'-.03,.065 .12,.06 .12,.09 -.03,.095'),P_('a',.094,'-.15,.0 -.05,.0 -.05,.028 -.15,.028')].concat(teeth(.14,.34,.045))},
 knife:{grip:[-.045,0],fore:[-.045,0],muz:.3,sight:0,parts:[
  P_('s',.009,'.02,-.022 .23,-.026 .31,.028 .21,.036 .02,.032'),P_('m',.03,'.005,-.045 .025,-.045 .025,.048 .005,.048'),
  P_('g',.028,'-.11,-.024 .005,-.022 .005,.028 -.11,.022'),P_('m',.032,'-.128,-.028 -.11,-.028 -.11,.026 -.128,.026')]}
};
function profile(q){
 var sh=new T.Shape();q.p.forEach(function(v,i){if(i)sh.lineTo(v[0],v[1]);else sh.moveTo(v[0],v[1])});
 var bev=FG_SIMPLE_MODELS?0:Math.min(.004,q.d*.2),g=new T.ExtrudeGeometry(sh,{depth:q.d-bev*2,bevelEnabled:!FG_SIMPLE_MODELS,bevelThickness:bev,bevelSize:bev*.7,bevelOffset:-bev*.7,bevelSegments:1});
 var u=g.attributes.uv;if(u)for(var i=0;i<u.array.length;i++)u.array[i]*=4;
 return[g,mx(-(q.d/2-bev),0,0,1,1,1,0,Math.PI/2,0)];
}
function gunParts(id){
 var mg=MODELS[id].mag||[];return MODELS[id].parts.map(function(q,qi){
  if(q.r)return{k:q.k,mg:mg.indexOf(qi)>=0,v:[new T.CylinderGeometry(q.r,q.r,q.f1-q.f0,FG_SIMPLE_MODELS?6:12),mx(0,q.y,-(q.f0+q.f1)/2,1,1,1,Math.PI/2)]};
  return{k:q.k,mg:mg.indexOf(qi)>=0,v:profile(q)}});
}
/* scope di atas senjata */
function opticParts(kind,y){
 var o=[],put=function(k,g,m){o.push({k:k,v:[g,m]})},Z=Math.PI/2;
 if(kind==='dot'||kind==='holo'){
  put('m',bx(.04,.022,.08),mx(0,y-.04,-.02));
  if(kind==='dot'){put('m',new T.TorusGeometry(.028,.006,8,20),mx(0,y,-.04));put('m',bx(.012,.02,.02),mx(0,y-.03,-.04))}
  else{put('m',bx(.008,.06,.03),mx(-.034,y,-.035));put('m',bx(.008,.06,.03),mx(.034,y,-.035));put('m',bx(.076,.008,.03),mx(0,y+.033,-.035));put('glow',bx(.05,.004,.004),mx(0,y-.026,-.02))}
 }else if(kind!=='none'){
  var len=kind==='x2'?.14:kind==='x4'?.23:.3,r=kind==='x2'?.024:.028,cy=y+.012;
  put('m',new T.CylinderGeometry(r,r,len,16),mx(0,cy,-.02,1,1,1,Z));
  put('m',new T.CylinderGeometry(r*1.4,r*1.05,.055,16),mx(0,cy,-.02-len/2,1,1,1,-Z));put('m',new T.CylinderGeometry(r*1.25,r*1.05,.045,16),mx(0,cy,-.02+len/2,1,1,1,Z));
  put('lens',new T.CircleGeometry(r*1.05,16),mx(0,cy,-.02+len/2+.024));
  put('a',new T.CylinderGeometry(.011,.011,.025,10),mx(0,cy+r+.008,-.02));put('a',new T.CylinderGeometry(.011,.011,.025,10),mx(r+.008,cy,-.02,1,1,1,0,0,Z));
  put('m',bx(.022,.05,.022),mx(0,cy-r-.018,-.02-len*.28));put('m',bx(.022,.05,.022),mx(0,cy-r-.018,-.02+len*.28));
 }
 return o;
}
var gunCache={};
function gun(id,skin,optic){
 var g=new T.Group(),col=SKINS[skin][2],M_=MODELS[id];
 var kind=optic&&optic!=='none'?optic:M_.scope,key=id+'|'+(kind||''),groups=gunCache[key];
 if(!groups){var list=gunParts(id);if(kind)list=list.concat(opticParts(kind,M_.sight));var raw={};
  list.forEach(function(q){(raw[(q.mg?'!':'')+q.k]||(raw[(q.mg?'!':'')+q.k]=[])).push([q.v[0],0xffffff,q.v[1]])});groups=gunCache[key]={};Object.keys(raw).forEach(function(k){groups[k]=merge(raw[k])})}
 var mats={s:skinMat(skin),m:mat(0x23272d,{metalness:.75,roughness:.32}),g:mat(0x121416,{roughness:.75}),a:mat(col,{metalness:.45,roughness:.4}),
  glow:mat(col,{emissive:col,emissiveIntensity:.9}),lens:mat(0x2a6f9a,{emissive:0x0d3550,metalness:.9,roughness:.1})};
 var mag=new T.Group();g.add(mag);g.userData.mag=mag;
 Object.keys(groups).forEach(function(k){(k.charAt(0)==='!'?mag:g).add(new T.Mesh(groups[k],mats[k.replace('!','')]))});
 if(evoOf(skin))evoDress(g,id,skin,S.evo[skin]||1);
 return g;
}

/* ---------- prajurit berbentuk manusia ---------- */
function limb(len,r0,rm,r1,col){return [lathe([[0,-len-r1*.5],[r1,-len],[rm,-len*.6],[r0*1.04,-len*.2],[r0,0],[0,r0*.6]],14),col,mx(0,0,0)]}
var LOOK=[[0x8a5a34,0x4a2f20,0xff5a2a],[0x2f6a70,0x17363d,0x35e0d6]],SKINTONE=[0xc99670,0xa8714a,0xe0b28c,0x8a5a3c],partCache={};
/* id,nama,model,warna1,warna2,harga,mata uang ('c' koin,'g' permata,'b' hanya lewat bundle) */
var SLOTS=[['bundle','Full Bundle'],['hair','Hair'],['mask','Mask'],['shirt','Shirt'],['pants','Pants'],['shoes','Shoes']];
var COS={};
function addCos(slot,rows){rows.split('|').forEach(function(t){var v=t.split(',');COS[v[0]]={id:v[0],slot:slot,n:v[1],st:v[2],c1:parseInt(v[3],16),c2:parseInt(v[4],16),price:+v[5],cur:v[6]}})}
addCos('hair','h0,Team Helmet,helm,17363d,35e0d6,0,c|h1,Black Crew Cut,cepak,1b1410,1b1410,300,c|h2,Blond Spikes,jabrik,e8c24a,b8902a,600,c|h3,Red Mohawk,mohawk,d8262a,7a1014,900,c|h4,Brown Ponytail,kuncir,6a3d1e,c23b4a,700,c|h5,Afro,kribo,2a1a10,2a1a10,800,c|h6,Long Silver,panjang,cfd6e0,8e98a8,60,g|h7,Backwards Cap,topi,c4352b,f2f2f2,500,c|hb1,Jungle Beret,baret,3f5a2a,d9b23a,0,b|hb2,Dusk Headband,ikat,7a1020,111118,0,b|hb3,Neon Helmet,pembalap,17112e,2dffc4,0,b|hb4,War Crown,mahkota,d9a520,fff0a8,0,b|hb5,Snow Beanie,kupluk,dfe9f2,3d8fd0,0,b|hb6,Champion Blangkon,blangkon,4a2a14,d9a860,0,b');
addCos('mask','m0,No Mask,none,000000,000000,0,c|m1,Red Bandana,bandana,b3242c,f2e8d8,400,c|m2,Black Balaclava,balaklava,15171a,33373d,600,c|m3,Medical Mask,medis,7fc4e8,eef6fa,200,c|m4,Gas Mask,gas,3a4038,9fb0a0,1200,c|m5,Tactical Glasses,kacamata,111418,ffb423,500,c|m6,Skull Mask,tengkorak,ece8dc,1a1a1a,80,g|mb1,Cat Camouflage,loreng,35461f,151d0c,0,b|mb2,Dusk Veil,balaklava,2a0a12,7a1020,0,b|mb3,Neon Visor,visor,17112e,2dffc4,0,b|mb4,Gold Mask,tengkorak,d9a520,3a2800,0,b|mb5,Snow Scarf,bandana,3d8fd0,dfe9f2,0,b|mb6,Champion Mustache,kumis,1a100a,1a100a,0,b');
addCos('shirt','s0,Team Uniform,seragam,2f6a70,17363d,0,c|s1,White T-Shirt,kaos,e8e8e4,30343a,300,c|s2,Purple Hoodie,hoodie,5a2e8a,d8c8f0,900,c|s3,Leather Jacket,jaket,4a2a18,1c1410,1200,c|s4,Camo Vest,loreng,6a6a3e,33361f,800,c|s5,Plaid Shirt,kotak,a82a2a,1c1c24,500,c|s6,Yellow Jersey,jersey,f2c21a,15305a,50,g|sb1,Jungle Armor,zirah,4f6b35,d9b23a,0,b|sb2,Dusk Robe,jubah,1a1420,b3243c,0,b|sb3,Neon Jacket,neon,17112e,2dffc4,0,b|sb4,Gold Armor,zirah,c99716,fff0a8,0,b|sb5,Snow Parka,parka,dfe9f2,3d8fd0,0,b|sb6,Batik Jacket,batik,3a1f10,d9a860,0,b');
addCos('pants','p0,Team Pants,kargo,2f6a70,17363d,0,c|p1,Blue Jeans,jeans,35598a,22395c,300,c|p2,Cream Cargo,kargo,b09a6a,7a6840,500,c|p3,Forest Camo,loreng,55663a,2c351c,700,c|p4,Black Track Pants,garis,17181c,f2f2f2,400,c|p5,Shorts,pendek,2a5a8a,15304a,350,c|pb1,Jungle Pants,kargo,44572e,d9b23a,0,b|pb2,Dusk Hakama,lebar,1a1420,b3243c,0,b|pb3,Neon Pants,garis,17112e,2dffc4,0,b|pb4,Gold Guards,pelindung,7a5a0c,ffd25a,0,b|pb5,Snow Pants,kargo,b8c8d8,3d8fd0,0,b|pb6,Champion Cloth,batik,2a150a,d9a860,0,b');
addCos('shoes','f0,Boots,bot,1c1f23,0d0f11,0,c|f1,White Sneakers,sneaker,eceff2,d8262a,400,c|f2,Red Sneakers,sneaker,c4252b,f2f2f2,600,c|f3,Desert Boots,bot,9a7a4a,5a4528,500,c|f4,Casual Sandals,sandal,2a2a30,3aa0ff,150,c|f5,Rocket Shoes,neon,30343c,ff7a1a,60,g|fb1,Jungle Boots,bot,3a2c18,d9b23a,0,b|fb2,Dusk Tabi,sneaker,15101a,b3243c,0,b|fb3,Neon Shoes,neon,17112e,2dffc4,0,b|fb4,Gold Boots,neon,a87c10,fff0a8,0,b|fb5,Snow Boots,bulu,8aa8c4,ffffff,0,b|fb6,Champion Slippers,sandal,3a1f10,d9a860,0,b');
/* bundle: nama, harga, mata uang */
var BUNDLES=[['Jungle Commander',2500,'c'],['Dusk Ninja',150,'g'],['Neon Racer',220,'g'],['Golden Knight',350,'g'],['Snow Guardian',3000,'c'],['Batik Champion',180,'g']];
function bundleItems(i){var n=i+1;return{hair:'hb'+n,mask:'mb'+n,shirt:'sb'+n,pants:'pb'+n,shoes:'fb'+n}}
var DEFAULT_COS={hair:'h0',mask:'m0',shirt:'s0',pants:'p0',shoes:'f0'};

function lathe2(pts,sc){return[lathe(pts,14),sc]}
var simplePartCache={};
function simpleParts(team,tone,cos){
 var skin=SKINTONE[tone]||SKINTONE[0],uniform=LOOK[team][0],accent=LOOK[team][2],dark=0x202630;
 function color(slot,fallback){return cos&&COS[cos[slot]]?COS[cos[slot]].c1:fallback}
 var shirt=color('shirt',uniform),pants=color('pants',dark),boots=color('shoes',0x12161b),hair=color('hair',0x30271f),mask=color('mask',dark);
 var key=[team,skin,shirt,pants,boots,hair,mask,cos&&cos.mask].join('|');if(simplePartCache[key])return simplePartCache[key];
 var M=function(a){return merge(a)},o={};
 o.torso=M([[bx(.37,.45,.22),shirt,mx(0,.29,0)],[bx(.31,.22,.035),dark,mx(0,.31,-.13)],[bx(.075,.1,.045),accent,mx(-.09,.27,-.16)],[bx(.075,.1,.045),accent,mx(.09,.27,-.16)],[bx(.29,.07,.2),pants,mx(0,.035,0)],[bx(.25,.23,.09),dark,mx(0,.31,.16)]]);
 var head=[[new T.SphereGeometry(.125,8,6),skin,mx(0,0,0,1,1.15,.88)],[bx(.24,.065,.2),hair,mx(0,.1,.01)],[bx(.026,.015,.014),dark,mx(-.044,.02,-.102)],[bx(.026,.015,.014),dark,mx(.044,.02,-.102)],[bx(.026,.035,.03),skin,mx(0,-.013,-.113)]];
 if((cos&&COS[cos.mask]&&COS[cos.mask].st!=='none')||!cos)head.push([bx(.19,.07,.025),mask,mx(0,-.055,-.104)]);
 o.head=M(head);
 o.uarm=M([[new T.CylinderGeometry(.065,.055,.27,6),shirt,mx(0,-.135,0)]]);
 o.farm=M([[new T.CylinderGeometry(.052,.04,.235,6),skin,mx(0,-.118,0)],[bx(.075,.075,.075),dark,mx(0,-.27,0)]]);
 o.thigh=M([[new T.CylinderGeometry(.085,.065,.39,6),pants,mx(0,-.195,0)],[bx(.09,.1,.035),dark,mx(0,-.35,-.065)]]);
 o.shin=M([[new T.CylinderGeometry(.064,.046,.36,6),pants,mx(0,-.18,0)],[bx(.12,.11,.21),boots,mx(0,-.44,-.04)]]);
 return simplePartCache[key]=o;
}
function parts(team,tone,cos){
 if(FG_SIMPLE_MODELS)return simpleParts(team,tone,cos);
 var key=team+'_'+tone+(cos?'_'+[cos.hair,cos.mask,cos.shirt,cos.pants,cos.shoes].join():'');if(partCache[key])return partCache[key];
 var v=LOOK[team][1],mk=LOOK[team][2],sk=SKINTONE[tone],dk=0x1c1f23,o={};
 var H_=cos?COS[cos.hair]:{st:team?'helm':'cepak_tim',c1:team?v:0x241a12,c2:mk};
 var K=cos?COS[cos.mask]:{st:team?'none':'bandana',c1:mk,c2:mk};
 var U=cos?COS[cos.shirt]:{st:'seragam',c1:LOOK[team][0],c2:v};
 var L=cos?COS[cos.pants]:{st:'kargo',c1:LOOK[team][0],c2:v};
 var F=cos?COS[cos.shoes]:{st:'bot',c1:dk,c2:0x0d0f11};
 function M(l){return merge(l)}
 var u=U.c1,u2=U.c2,st=U.st,i,y;
 /* baju */
 var t=[[lathe([[0,-.08],[.15,-.04],[.155,.04],[.135,.14],[.165,.28],[.2,.4],[.215,.47],[.15,.54],[.06,.58],[0,.59]],14),u,mx(0,0,0,1,1,.66)],
  [lathe([[.155,-.02],[.163,.02],[.16,.07]],14),dk,mx(0,0,0,1,1,.7)],[ball(.075),u,mx(-.195,.47,0)],[ball(.075),u,mx(.195,.47,0)]];
 function vest(col,f){t.push([lathe([[.142,.12],[.178,.27],[.215,.39],[.212,.45],[.16,.5]],14),col,mx(0,0,0,f||1,1,.74*(f||1))])}
 if(st==='seragam'||st==='loreng'){vest(u2);[-.09,0,.09].forEach(function(x){t.push([bx(.075,.11,.045),dk,mx(x,.2,-.137)])});t.push([bx(.24,.28,.11),u2,mx(0,.3,.17)],[bx(.3,.025,.02),mk,mx(0,.43,-.155)])}
 if(st==='loreng')for(i=0;i<16;i++)t.push([ball(.035,6,5),i%2?0x26301a:0x9a9060,mx(Math.sin(i*2.4)*.13,.12+(i%6)*.07,(i%3?-1:1)*.125,1.3,.8,.3)]);
 if(st==='kaos')t.push([new T.TorusGeometry(.066,.014,6,16),u2,mx(0,.555,0,1,1,1,Math.PI/2)],[ball(.045),u2,mx(0,.33,-.13,1,1,.2)]);
 if(st==='jersey'){t.push([bx(.04,.16,.012),u2,mx(-.02,.3,-.14)],[bx(.07,.03,.012),u2,mx(.035,.37,-.14)],[bx(.07,.03,.012),u2,mx(.035,.23,-.14)]);[-.2,.2].forEach(function(x){t.push([bx(.04,.1,.13),u2,mx(x,.45,0)])})}
 if(st==='hoodie')t.push([ball(.11,12,8),u,mx(0,.54,.11,1.1,.8,.85)],[bx(.2,.09,.03),u,mx(0,.13,-.11)],[bx(.014,.18,.012),u2,mx(-.04,.4,-.15)],[bx(.014,.18,.012),u2,mx(.04,.4,-.15)]);
 if(st==='jaket'||st==='neon'){t.push([bx(.014,.5,.012),st==='neon'?u2:0xc8ccd2,mx(0,.25,-.143)],[bx(.09,.1,.02),u2,mx(-.07,.52,-.085,1,1,1,.4,0,.5)],[bx(.09,.1,.02),u2,mx(.07,.52,-.085,1,1,1,.4,0,-.5)])}
 if(st==='neon')t.push([bx(.32,.018,.29),u2,mx(0,.36,0)],[bx(.3,.018,.25),u2,mx(0,.1,0)],[bx(.14,.2,.09),dk,mx(0,.3,.17)],[bx(.1,.02,.02),u2,mx(0,.34,.22)]);
 if(st==='kotak'){for(y=.08;y<.5;y+=.1)t.push([lathe([[.172,y],[.176,y+.02]],14),u2,mx(0,0,0,y<.2?.88:1.12,1,y<.2?.62:.72)]);[-.08,0,.08].forEach(function(x){t.push([bx(.018,.42,.012),u2,mx(x,.27,-.14)])})}
 if(st==='zirah'){vest(u,1.05);t.push([bx(.3,.16,.05),u2,mx(0,.37,-.15)],[bx(.18,.08,.05),u,mx(0,.22,-.135)],[new T.ConeGeometry(.03,.06,4),u2,mx(0,.37,-.19,1,1,1,-Math.PI/2)]);[-1,1].forEach(function(s){t.push([ball(.115,10,8),u,mx(s*.235,.5,0,1,.6,1)],[ball(.085,10,8),u2,mx(s*.26,.535,0,1,.45,1)])})}
 if(st==='jubah')t.push([bx(.4,.82,.035),u,mx(0,.02,.2,1,1,1,-.14)],[bx(.42,.04,.04),u2,mx(0,-.39,.255)],[bx(.035,.5,.02),u2,mx(-.06,.3,-.14,1,1,1,0,0,.35)],[bx(.035,.5,.02),u2,mx(.06,.3,-.14,1,1,1,0,0,-.35)],[new T.TorusGeometry(.085,.03,6,16),u2,mx(0,.54,0,1,1,1,Math.PI/2)]);
 if(st==='parka'){vest(u,1.08);t.push([new T.TorusGeometry(.1,.04,8,18),0xffffff,mx(0,.55,.02,1,1,1,Math.PI/2)],[bx(.014,.46,.012),u2,mx(0,.24,-.17)],[bx(.09,.05,.02),u2,mx(-.1,.17,-.15)],[bx(.09,.05,.02),u2,mx(.1,.17,-.15)])}
 if(st==='batik'){for(i=0;i<22;i++)t.push([bx(.035,.035,.01),u2,mx(((i*7)%5-2)*.055,.06+((i*3)%9)*.052,(i%2?-.135:.135),1,1,1,0,0,.785)]);t.push([bx(.012,.46,.012),u2,mx(.02,.27,-.147)],[lathe([[.158,-.02],[.168,.03],[.16,.09]],14),u2,mx(0,0,0,1,1,.72)])}
 o.torso=M(t);
 /* kepala */
 var hd=[[lathe([[.055,-.16],[.05,-.09],[.05,-.06]],9),sk,mx(0,0,0)],[ball(.108,16,12),sk,mx(0,0,0,.95,1.14,1.02)],[ball(.075,10,8),sk,mx(0,-.055,-.025,1,.8,1)],
  [new T.ConeGeometry(.02,.05,6),sk,mx(0,-.01,-.118,1,1,1,-.35)],[ball(.014,6,5),0xf5f0ea,mx(-.038,.022,-.1)],[ball(.014,6,5),0xf5f0ea,mx(.038,.022,-.1)],
  [ball(.008,6,4),0x20140c,mx(-.038,.022,-.113)],[ball(.008,6,4),0x20140c,mx(.038,.022,-.113)],[bx(.038,.009,.012),0x2a1a10,mx(-.04,.048,-.105)],[bx(.038,.009,.012),0x2a1a10,mx(.04,.048,-.105)],
  [bx(.045,.009,.01),0x8a4038,mx(0,-.058,-.1)],[ball(.022,6,5),sk,mx(-.103,0,0,.5,1,.8)],[ball(.022,6,5),sk,mx(.103,0,0,.5,1,.8)]];
 function cap(col,r,phi,yy,sy){hd.push([new T.SphereGeometry(r,16,8,0,Math.PI*2,0,Math.PI*phi),col,mx(0,yy,.01,1,sy||1.12,1.07)])}
 var a1=H_.c1,a2=H_.c2,h_=H_.st;
 if(h_==='helm'){cap(a1,.132,.46,.025,1.05);hd.push([bx(.2,.018,.02),a2,mx(0,.082,-.129)])}
 if(h_==='cepak_tim'||h_==='cepak')cap(a1,.116,.42,.022,1.15);
 if(h_==='jabrik'){cap(a1,.116,.38,.022,1.15);for(i=0;i<13;i++){var an=i*2.4,rr=i<1?0:i<6?.045:.085;hd.push([new T.ConeGeometry(.028,.1,5),i%3?a1:a2,mx(Math.cos(an)*rr,.15-rr*.55,Math.sin(an)*rr,1,1,1,Math.sin(an)*rr*6,0,-Math.cos(an)*rr*6)])}}
 if(h_==='mohawk'){cap(a2,.113,.36,.02,1.12);for(i=0;i<7;i++){var p=-.9+i*.33;hd.push([bx(.03,.09,.045),a1,mx(0,Math.cos(p)*.15,Math.sin(p)*.13,1,1,1,p)])}}
 if(h_==='kuncir'){cap(a1,.118,.46,.02,1.12);hd.push([ball(.052),a1,mx(0,.02,.15)],[ball(.038),a1,mx(0,-.06,.18,1,1.7,1)],[ball(.022),a2,mx(0,.02,.12)])}
 if(h_==='kribo'){for(i=0;i<34;i++){var th=i*2.4,ph=Math.acos(1-(i+.5)/34*1.05);var z=Math.sin(ph)*Math.sin(th);if(z<-.55&&ph>.7)continue;hd.push([ball(.052,8,6),a1,mx(Math.sin(ph)*Math.cos(th)*.13,.04+Math.cos(ph)*.14,z*.13+.015)])}}
 if(h_==='panjang'){cap(a1,.119,.45,.022,1.12);[-1,1].forEach(function(s){hd.push([ball(.05),a1,mx(s*.095,-.04,.035,.6,2.2,1.1)])});hd.push([ball(.09),a1,mx(0,-.07,.08,1.15,1.6,.6)])}
 if(h_==='topi'){cap(a1,.122,.4,.035,1.05);hd.push([bx(.12,.016,.1),a1,mx(0,.085,.15,1,1,1,.15)],[bx(.06,.03,.012),a2,mx(0,.1,-.128)])}
 if(h_==='baret'){cap(a1,.116,.3,.04);hd.push([ball(.13,14,8),a1,mx(.035,.12,.01,1.05,.34,1.05)],[ball(.022),a2,mx(-.055,.11,-.1,1,1,.5)])}
 if(h_==='ikat'){cap(0x141018,.116,.42,.022,1.15);hd.push([new T.TorusGeometry(.112,.02,6,20),a1,mx(0,.062,.005,1,1.04,1,Math.PI/2)],[bx(.025,.16,.012),a1,mx(.03,0,.14,1,1,1,-.5,0,.3)],[bx(.025,.19,.012),a1,mx(-.02,-.02,.145,1,1,1,-.45,0,-.2)])}
 if(h_==='pembalap'){cap(a1,.142,.55,.012,1.05);hd.push([bx(.03,.05,.22),a2,mx(0,.165,.01)],[bx(.02,.07,.1),a2,mx(-.14,.04,.02)],[bx(.02,.07,.1),a2,mx(.14,.04,.02)])}
 if(h_==='mahkota'){cap(a1,.128,.44,.025);for(i=0;i<7;i++){var m=-1.5+i*.5;hd.push([new T.ConeGeometry(.022,i===3?.14:.085,4),a2,mx(Math.sin(m)*.118,i===3?.19:.145,-Math.cos(m)*.118)])}hd.push([new T.TorusGeometry(.122,.018,6,24),a2,mx(0,.075,.01,1,1.05,1,Math.PI/2)])}
 if(h_==='kupluk'){cap(a1,.128,.45,.03,1.18);hd.push([new T.TorusGeometry(.119,.024,6,20),a2,mx(0,.062,.008,1,1.05,1,Math.PI/2)],[ball(.042),0xffffff,mx(0,.195,.02)])}
 if(h_==='blangkon'){cap(a1,.122,.4,.03,1.05);hd.push([new T.TorusGeometry(.114,.022,6,20),a1,mx(0,.072,.008,1,1.05,1,Math.PI/2)],[ball(.04),a1,mx(0,.035,.13)],[bx(.06,.02,.012),a2,mx(-.04,.11,-.11,1,1,1,0,0,.4)],[bx(.06,.02,.012),a2,mx(.04,.11,-.11,1,1,1,0,0,-.4)])}
 var k1=K.c1,k2=K.c2,ks=K.st;
 if(ks==='bandana')hd.push([ball(.085,10,8),k1,mx(0,-.075,-.035,1.15,.62,1.05)],[new T.ConeGeometry(.06,.09,4),k1,mx(0,-.14,-.085,1,1,.3,Math.PI+.3)]);
 if(ks==='balaklava'){hd.push([ball(.114,16,12),k1,mx(0,-.04,.004,.98,.82,1.04)],[new T.SphereGeometry(.115,16,8,0,Math.PI*2,0,Math.PI*.33),k1,mx(0,.006,.002,.98,1.18,1.05)],[lathe([[.06,-.17],[.062,-.08]],10),k1,mx(0,0,0)],[bx(.13,.012,.012),k2,mx(0,-.012,-.117)])}
 if(ks==='medis')hd.push([bx(.11,.068,.035),k1,mx(0,-.052,-.098)],[bx(.11,.008,.04),k2,mx(0,-.042,-.098)],[bx(.11,.008,.04),k2,mx(0,-.064,-.098)],[bx(.215,.008,.008),k2,mx(0,-.025,-.06)]);
 if(ks==='gas'){hd.push([ball(.082,12,8),k1,mx(0,-.035,-.065,1,1,.85)]);[-1,1].forEach(function(s){hd.push([new T.CylinderGeometry(.03,.03,.03,12),k2,mx(s*.042,.022,-.12,1,1,1,Math.PI/2)],[new T.CylinderGeometry(.032,.032,.045,12),k1,mx(s*.06,-.07,-.12,1,1,1,Math.PI/2,0,0)])})}
 if(ks==='kacamata')hd.push([bx(.072,.038,.016),k2,mx(-.04,.024,-.117)],[bx(.072,.038,.016),k2,mx(.04,.024,-.117)],[bx(.215,.014,.012),k1,mx(0,.046,-.11)],[bx(.012,.014,.11),k1,mx(-.108,.035,-.055)],[bx(.012,.014,.11),k1,mx(.108,.035,-.055)]);
 if(ks==='tengkorak'){hd.push([ball(.098,14,10),k1,mx(0,-.012,-.038,1,1.1,.9)],[ball(.026,8,6),k2,mx(-.038,.02,-.122,1,.85,.4)],[ball(.026,8,6),k2,mx(.038,.02,-.122,1,.85,.4)],[new T.ConeGeometry(.012,.022,3),k2,mx(0,-.022,-.128)]);for(i=-2;i<=2;i++)hd.push([bx(.006,.028,.008),k2,mx(i*.016,-.065,-.12)])}
 if(ks==='loreng')[[-.055,-.02],[.06,.0],[-.03,-.075],[.045,-.055],[0,.075]].forEach(function(q,n){hd.push([bx(.042,.014,.008),n%2?k2:k1,mx(q[0],q[1],-.103,1,1,1,0,q[0]*-5,q[0]*8+.3)])});
 if(ks==='visor')hd.push([bx(.19,.055,.03),k1,mx(0,.024,-.108)],[bx(.17,.016,.012),k2,mx(0,.026,-.128)],[ball(.07,10,8),k1,mx(0,-.07,-.05,1.2,.6,1)],[bx(.05,.012,.012),k2,mx(0,-.07,-.122)]);
 if(ks==='kumis')hd.push([ball(.022),k1,mx(-.028,-.042,-.108,1.6,.55,.8,0,0,-.25)],[ball(.022),k1,mx(.028,-.042,-.108,1.6,.55,.8,0,0,.25)]);
 o.head=M(hd);
 /* lengan */
 var short_=st==='kaos'||st==='jersey',ua=[limb(.28,.068,.058,.046,short_?sk:u)];
 if(short_)ua.push([lathe([[.062,-.15],[.074,-.1],[.076,0],[0,.04]],9),u,mx(0,0,0)],[lathe([[.066,-.145],[.067,-.12]],9),u2,mx(0,0,0)]);
 else ua.push([lathe([[.063,-.13],[.065,-.08]],9),cos?u2:mk,mx(0,0,0)]);
 o.uarm=M(ua);
 var glove=st==='kaos'||st==='jersey'||st==='kotak'?sk:st==='seragam'?dk:u2;
 var fa=[limb(.26,.048,.044,.03,short_?sk:u),[ball(.04),glove,mx(0,-.285,0,1,1.25,.75)],[ball(.017,6,5),glove,mx(.03,-.28,-.015)]];
 if(st==='zirah')fa.push([lathe([[.042,-.23],[.056,-.14],[.054,-.06]],9),u2,mx(0,0,0)]);
 if(st==='neon')fa.push([lathe([[.042,-.2],[.043,-.18]],9),u2,mx(0,0,0)]);
 o.farm=M(fa);
 /* celana */
 var l1=L.c1,l2=L.c2,ls=L.st,th=[ls==='lebar'?limb(.44,.11,.11,.105,l1):limb(.44,.095,.078,.062,l1),[ball(.095),l1,mx(0,-.01,0)]];
 var sn=[[ball(.062),ls==='pendek'?sk:l1,mx(0,-.02,-.02)],ls==='lebar'?[lathe([[0,-.42],[.115,-.38],[.085,-.2],[.072,0],[0,.02]],10),l1,mx(0,0,0)]:limb(.42,.064,.058,.046,ls==='pendek'?sk:l1)];
 if(ls==='kargo')th.push([bx(.05,.12,.08),l2,mx(.085,-.17,0)]),sn.push([ball(.062),l2,mx(0,-.02,-.028,1,1,.7)]);
 if(ls==='jeans')th.push([bx(.006,.36,.02),l2,mx(.083,-.2,0)]),sn.push([lathe([[.054,-.36],[.056,-.32]],9),l2,mx(0,0,0)]);
 if(ls==='garis')th.push([bx(.014,.4,.026),l2,mx(.086,-.21,0)]),sn.push([bx(.014,.36,.024),l2,mx(.058,-.2,0)]);
 if(ls==='loreng')for(i=0;i<7;i++)th.push([ball(.03,6,5),i%2?l2:0x8a8050,mx(Math.sin(i*2.6)*.068,-.05-i*.055,Math.cos(i*2.6)*.068,1,.7,1)]),sn.push([ball(.024,6,5),i%2?l2:0x8a8050,mx(Math.sin(i*3.1)*.048,-.04-i*.05,Math.cos(i*3.1)*.048)]);
 if(ls==='pendek')sn.push([lathe([[.068,-.06],[.07,0],[0,.03]],9),l1,mx(0,0,0)]);
 if(ls==='pelindung')th.push([bx(.11,.22,.05),l2,mx(0,-.2,-.08)]),sn.push([ball(.075),l2,mx(0,-.02,-.035,1,1,.8)],[bx(.085,.24,.04),l2,mx(0,-.21,-.052)]);
 if(ls==='batik'){for(i=0;i<9;i++)th.push([bx(.028,.028,.01),l2,mx(Math.sin(i*2)*.05,-.05-i*.042,-.082,1,1,1,0,0,.785)]);th.push([lathe([[.085,-.3],[.1,0]],10),l1,mx(0,0,0)])}
 o.thigh=M(th);
 /* sepatu */
 var f1=F.c1,f2=F.c2,fs=F.st;
 if(fs==='bot'||fs==='bulu'){sn.push([lathe([[.062,-.47],[.058,-.33],[.05,-.3]],9),f1,mx(0,0,0)],[ball(.068),f1,mx(0,-.455,-.045,.95,.7,1.65)],[bx(.12,.022,.21),f2,mx(0,-.495,-.04)]);if(fs==='bulu')sn.push([new T.TorusGeometry(.058,.022,6,14),f2,mx(0,-.31,0,1,1,1,Math.PI/2)])}
 if(fs==='sneaker')sn.push([ball(.066),f1,mx(0,-.45,-.045,.95,.75,1.65)],[bx(.125,.035,.22),0xf4f4f4,mx(0,-.49,-.043)],[bx(.128,.014,.12),f2,mx(0,-.455,-.03)],[bx(.05,.01,.07),f2,mx(0,-.403,-.07)]);
 if(fs==='neon')sn.push([lathe([[.064,-.46],[.062,-.36],[.052,-.33]],9),f1,mx(0,0,0)],[ball(.07),f1,mx(0,-.45,-.045,.98,.75,1.7)],[bx(.135,.022,.23),f2,mx(0,-.495,-.043)],[bx(.02,.06,.09),f2,mx(.068,-.43,.01)],[bx(.02,.06,.09),f2,mx(-.068,-.43,.01)]);
 if(fs==='sandal')sn.push([ball(.05),sk,mx(0,-.455,-.045,.95,.6,1.7)],[bx(.12,.03,.23),f1,mx(0,-.49,-.043)],[bx(.12,.016,.03),f2,mx(0,-.425,-.06)],[bx(.016,.016,.09),f2,mx(0,-.425,-.1)]);
 o.shin=M(sn);
 return partCache[key]=o;
}
var botGunCache={},BOTCOL={s:0x3a4048,m:0x1d2126,g:0x121416,a:0x565e68,glow:0x2dffc4,lens:0x2a6f9a};
function botGun(id){
 if(!botGunCache[id]){var list=gunParts(id);if(MODELS[id].scope)list=list.concat(opticParts(MODELS[id].scope,MODELS[id].sight));
  botGunCache[id]=merge(list.map(function(q){return[q.v[0],BOTCOL[q.k],q.v[1]]}))}
 return botGunCache[id];
}
var JN=['pelvis','chest','head','shL','shR','elL','elR','haL','haR','hipL','hipR','knL','knR','ftL','ftR'];
var blobTex=(function(){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
var blobMat=new T.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false}),blobGeo=new T.PlaneGeometry(1,1);
function soldier(team,weapon,cos){
 var g=new T.Group(),p=parts(team,cos?0:Math.random()*4|0,cos),m={};
 function add(n,geo){var o=new T.Mesh(geo,bodyMat);g.add(o);m[n]=o}
 add('torso',p.torso);add('head',p.head);['L','R'].forEach(function(s){add('uarm'+s,p.uarm);add('farm'+s,p.farm);add('thigh'+s,p.thigh);add('shin'+s,p.shin)});
 add('gun',botGun(weapon||'ar'));
 var nm=new T.Mesh(new T.SphereGeometry(.075,10,8),mat(0x3f5a2a,{metalness:.5}));nm.visible=false;g.add(nm);m.nade=nm;
var hc=cos&&COS[cos.hair],tail=null;
 if(hc&&(hc.st==='kuncir'||hc.st==='panjang')){var long_=hc.st==='panjang',L_=long_?.5:.34,R_=long_?.085:.04;
  tail=new T.Mesh(merge([[lathe([[0,-L_],[R_*.55,-L_*.86],[R_,-L_*.4],[R_*.8,-.02],[0,.02]],10),hc.c1,mx(0,0,0,long_?1.3:1,1,long_?.45:1)]]),bodyMat);g.add(tail);
  tail.userData={L:L_,tip:new V(0,-L_,.1),vel:new V()}}
 var j={};JN.forEach(function(n){j[n]=new V()});
 var blob=new T.Mesh(blobGeo,blobMat);blob.rotation.x=-Math.PI/2;
 return {g:g,m:m,j:j,blob:blob,tail:tail,knife:weapon==='knife',w:weapon||'ar'};
}
var DOWN=new V(0,-1,0),UP=new V(0,1,0),t1=new V(),t2=new V(),t3=new V(),basis=new T.Matrix4();
var ikd=new V(),ikp=new V();
var poseDt=1/60,SM_KEYS=['pelvis','chest','head','shL','shR','hipL','hipR','haL','haR'];
function smoothJoints(a,names,rate){
 if(!a._s){a._s={};names.forEach(function(n){a._s[n]=a.j[n].clone()});return}
 var f=1-Math.exp(-poseDt*rate);
 names.forEach(function(n){var s=a._s[n]||(a._s[n]=a.j[n].clone());if(s.distanceToSquared(a.j[n])>.64)s.copy(a.j[n]);else s.lerp(a.j[n],f);a.j[n].copy(s)});
}
function ik(root,target,l1,l2,px,py,pz,mid){
 ikd.copy(target).sub(root);var d=clamp(ikd.length(),.05,l1+l2-.001);ikd.normalize();
 var a=(l1*l1-l2*l2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,l1*l1-a*a)),dot=px*ikd.x+py*ikd.y+pz*ikd.z;
 ikp.set(px-ikd.x*dot,py-ikd.y*dot,pz-ikd.z*dot).normalize();mid.copy(root).addScaledVector(ikd,a).addScaledVector(ikp,hh);
}
/* pose dalam koordinat lokal (depan = -Z). o: arah gerak, hentakan, isi ulang, arah bidik */
function pose(a,walk,amp,o){
 o=o||{};if(o.em){a._s=null;emotePose(a,o.em,o.et||0);return}var j=a.j,cr=o.cr||0,th=o.th||0,dx=o.dx||0,dz=o.dz===undefined?-1:o.dz,t=o.t||0,kick=o.kick||0,rel=o.rel||0,pit=o.pitch||0;
 var br_=Math.sin(t*1.7)*(1-amp*.6),bob=(Math.abs(Math.cos(walk))*.05-.03)*amp+br_*.009-cr*.42,lx=dx*amp*.07,lz=dz*amp*.09-cr*.12,tw=Math.sin(walk)*amp*.05;
 j.pelvis.set(Math.sin(walk)*.04*amp+Math.sin(t*.7)*.014*(1-amp),.95+bob,Math.cos(walk*2)*.012*amp);j.chest.set(lx-Math.sin(walk)*.018*amp+j.pelvis.x*.4,1.4+bob+br_*.004,-.03+lz+kick*.03);j.head.set(lx*1.15-Math.sin(walk)*.012*amp+Math.sin(t*.8)*.006*(1-amp),1.66+bob+br_*.005,-.05+lz*1.15+kick*.02);
 j.shL.set(-.2+lx,1.43+bob,-.02+lz-tw);j.shR.set(.2+lx,1.43+bob,-.02+lz+tw);j.hipL.set(-.1+j.pelvis.x,.93+bob,tw*.6);j.hipR.set(.1+j.pelvis.x,.93+bob,-tw*.6);
 smoothJoints(a,['pelvis','chest','shL','shR','hipL','hipR'],20);smoothJoints(a,['head'],13);
 for(var i=0;i<2;i++){var s=i?1:-1,ph=walk+(i?Math.PI:0),sw=Math.cos(ph)*amp*.34,lift=Math.max(0,-Math.sin(ph))*amp*.2,c=i?'R':'L';
  j['ft'+c].set(.11*s+dx*sw,.07+lift,dz*sw+(amp<.5?s*.06:0));ik(j['hip'+c],j['ft'+c],.44,.43,s*.08,0,-1,j['kn'+c])}
 var swing=Math.sin(walk)*amp;
 if(a.knife){j.haR.set(.2,1.14+bob+swing*.08,-.34-swing*.12+kick*-.25);j.haL.set(-.24,1.0+bob,-.12+swing*.18)}
 else{var md=MODELS[a.w],reach=clamp(md.fore[0]-md.grip[0],0,.3);
  j.haR.set(.09+lx,1.27+bob+pit*.2-rel*.08+Math.sin(walk*2)*.012*amp,-.24+lz+kick*.05);
  j.haL.set(j.haR.x-(reach?.05:.075),j.haR.y+md.fore[1]-md.grip[1]+pit*reach,j.haR.z-Math.max(.015,reach));
  if(rel){var k=Math.sin(rel*Math.PI);j.haL.x+=-.12*k;j.haL.y-=.32*k;j.haL.z+=reach*.8*k}}
 if(th){var T_=[[0,j.haR.x,j.haR.y,j.haR.z],[.3,.34,1.62+bob,.22],[.45,.33,1.78+bob,.18],[.68,.14,1.62+bob,-.52],[.82,.02,1.2+bob,-.42],[1,j.haR.x,j.haR.y,j.haR.z]],q=keyf(T_,th);j.haR.set(q[0],q[1],q[2]);
  var kl=Math.sin(Math.PI*th);j.haL.x+=(-.22-j.haL.x)*kl;j.haL.y+=(1.45+bob-j.haL.y)*kl*.8;j.haL.z+=(-.42-j.haL.z)*kl*.8}
 smoothJoints(a,['haR','haL'],24);
 ik(j.shR,j.haR,.29,.29,.8,-.5,.2,j.elR);ik(j.shL,j.haL,.29,.29,-.8,-.55,.1,j.elL);
}
function aimPart(o,from,to){o.position.copy(from);t1.copy(to).sub(from).normalize();o.quaternion.setFromUnitVectors(DOWN,t1)}
function draw(a){
 var j=a.j,m=a.m;
 t2.copy(j.chest).sub(j.pelvis).normalize();t1.copy(j.shR).sub(j.shL);t3.crossVectors(t1,t2).normalize();t1.crossVectors(t2,t3);
 basis.makeBasis(t1,t2,t3);m.torso.quaternion.setFromRotationMatrix(basis);m.torso.position.copy(j.pelvis);
 m.head.position.copy(j.head);t1.copy(j.head).sub(j.chest).normalize();t2.set(0,0,1).applyQuaternion(m.torso.quaternion);t3.crossVectors(t1,t2).normalize();t2.crossVectors(t3,t1);basis.makeBasis(t3,t1,t2);m.head.quaternion.setFromRotationMatrix(basis);
 aimPart(m.uarmL,j.shL,j.elL);aimPart(m.farmL,j.elL,j.haL);aimPart(m.uarmR,j.shR,j.elR);aimPart(m.farmR,j.elR,j.haR);
 aimPart(m.thighL,j.hipL,j.knL);aimPart(m.shinL,j.knL,j.ftL);aimPart(m.thighR,j.hipR,j.knR);aimPart(m.shinR,j.knR,j.ftR);
 if(a.tail)hairStep(a);
}
var hv_=new V(),ha_=new V(),hr_=new V();
function hairStep(a){
 var tl=a.tail,d=tl.userData,j=a.j,dt=Math.min(.05,poseDt);
 ha_.set(0,.03,.11).applyQuaternion(a.m.head.quaternion).add(j.head);
 if(!d.pa){d.pa=ha_.clone()}
 hv_.copy(ha_).sub(d.pa).divideScalar(Math.max(dt,.001));d.pa.copy(ha_);
 hr_.set(0,-d.L,.12).add(ha_);
 d.vel.x+=((hr_.x-d.tip.x)*140-d.vel.x*11-hv_.x*14)*dt;d.vel.y+=((hr_.y-d.tip.y)*140-d.vel.y*11-hv_.y*10)*dt;d.vel.z+=((hr_.z-d.tip.z)*140-d.vel.z*11-hv_.z*14)*dt;
 d.tip.addScaledVector(d.vel,dt);
 t1.copy(d.tip).sub(ha_);var len=t1.length();if(len>d.L*1.15){t1.multiplyScalar(d.L*1.15/len);d.tip.copy(ha_).add(t1);len=d.L*1.15}
 if(len<.001)return;tl.position.copy(ha_);t1.normalize();tl.quaternion.setFromUnitVectors(DOWN,t1);tl.scale.set(1,Math.max(.6,Math.min(1.15,len/d.L)),1);
}
var gq=new T.Euler();
function holdGun(a,pitch,rel){var g=MODELS[a.w].grip,h=a.j.haR;gq.set((pitch||0)+(rel?-Math.sin(rel*Math.PI)*.5:0),rel?Math.sin(rel*Math.PI)*.35:0,0,'YXZ');
 a.m.gun.position.set(h.x-.015,h.y-g[1],h.z+g[0]);a.m.gun.quaternion.setFromEuler(gq)}

/* ---------- peta ---------- */
var scene=new T.Scene(),camera=new T.PerspectiveCamera(75,1,.08,420);camera.rotation.order='YXZ';
var hemi=new T.HemisphereLight(0xcfe6ff,0x8a6a45,.75),sun=new T.DirectionalLight(0xffe2b0,1);
scene.add(hemi);scene.add(sun);sun.position.set(25,40,15);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);var sc=sun.shadow.camera;sc.right=104;
var H=72,SPREAD=1.7,boxes=[],smokes=[],world=new T.Group(),snow=null;scene.add(world);
var texCache={};
var photoPool={},photoTargets=[],photoPending=0,photoLoaded=0,photoFailed=0;
function photoStatus(){var e=document.getElementById('photo-asset-status');if(e)e.textContent='Photo textures: '+photoLoaded+' ready • '+photoPending+' loading • '+photoFailed+' failed. Needs internet during first load.'}
function photoAsset(id){
 if(photoPool[id])return photoPool[id];photoPending++;photoStatus();
 photoPool[id]=(async function(){
 var ctrl=new AbortController(),timer=setTimeout(function(){ctrl.abort()},15000);
 try{
 var res=await fetch('https://api.polyhaven.com/files/'+id,{signal:ctrl.signal});if(!res.ok)throw Error('HTTP '+res.status);var files=await res.json();
 var spec=files.diff&&files.diff['1k']&&files.diff['1k'].jpg;
 if(!spec||!spec.url)throw Error('Diffuse 1K JPG unavailable');
 var src=new URL(spec.url);if(src.protocol!=='https:'||!(src.hostname==='polyhaven.com'||src.hostname.endsWith('.polyhaven.com')||src.hostname==='polyhaven.org'||src.hostname.endsWith('.polyhaven.org')))throw Error('Asset host not allowed');
 var image=await new Promise(function(resolve,reject){var im=new Image(),timeout=setTimeout(function(){im.onload=im.onerror=null;reject(Error('Gambar timeout'))},20000);im.crossOrigin='anonymous';im.onload=function(){clearTimeout(timeout);resolve(im)};im.onerror=function(){clearTimeout(timeout);reject(Error('Image could not be loaded'))};im.src=src.href});
 photoLoaded++;return image;
 }catch(e){photoFailed++;console.warn('FireGame photo asset',id,e.message);return null}finally{clearTimeout(timer);photoPending--;photoStatus()}
 })();return photoPool[id];
}
function bindPhoto(texture,kind){
 var id=kind==='metal'?'metal_plate':kind==='crate'?'rough_wood':kind==='brick'||kind==='floor'?'concrete_floor_02':null;if(!id)return;
 var target={texture:texture,fallback:texture.image,photo:null};photoTargets.push(target);
 if(S.set.photoAssets===false)return;
 photoAsset(id).then(function(image){if(!image)return;target.photo=image;if(S.set.photoAssets!==false){texture.image=image;texture.needsUpdate=true}});
}
function togglePhotoAssets(on){S.set.photoAssets=on;
 photoTargets.forEach(function(a){a.texture.image=on&&a.photo?a.photo:a.fallback;a.texture.needsUpdate=true});save();
 if(on&&photoTargets.some(function(a){return !a.photo})){toast('Reload the page to retry loading photo assets.')}photoStatus();
}
function tex(kind,base){
 var k=kind+base;if(texCache[k])return texCache[k];
 var c=document.createElement('canvas');c.width=c.height=256;var g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);
 for(var i=0;i<2600;i++){g.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+rnd(.02,.09)+')';g.fillRect(rnd(0,256),rnd(0,256),rnd(1,5),rnd(1,5))}
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;
 if(kind==='brick')for(var y=0;y<256;y+=42){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke();for(var x=(y/42%2)*42;x<256;x+=84){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+42);g.stroke()}}
 if(kind==='crate'){g.lineWidth=18;g.strokeStyle='rgba(50,25,5,.55)';g.strokeRect(9,9,238,238);g.beginPath();g.moveTo(16,16);g.lineTo(240,240);g.stroke()}
 if(kind==='metal')for(var n=0;n<256;n+=32){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(n,0,10,256);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(n+10,0,4,256)}
 if(kind==='floor'){g.strokeStyle='rgba(0,0,0,.18)';g.strokeRect(0,0,256,256)}
 var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;
 bindPhoto(t,kind);return texCache[k]=new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:kind==='metal'?.5:.9,metalness:kind==='metal'?.6:0});
}
var WALL=['brick','#c9a878'],RED=['brick','#a8604a'],CRATE=['crate','#b9803f'],BLUE=['metal','#3f6f88'],GREEN=['metal','#5d7a55'],RUST=['metal','#a4472f'],YEL=['metal','#c99a2c'],WOOD=['brick','#7b5236'],ICE=['brick','#9fb4c4'],STEEL=['metal','#56606c'];
var MAPS=[
 {n:'Sand City',sky:0x9cc4e4,fog:[0xcfd9dc,40,110],floor:['floor','#b99f77'],light:[.75,1.05,0xffe2b0],wall:WALL,deco:'palm',
  b:[[-14,-10,10,1.2,4,RED],[14,10,10,1.2,4,RED],[-12,12,1.2,10,4,WALL],[12,-12,1.2,10,4,WALL],[0,0,6,6,3.2,WALL],[-22,2,7,3,3,BLUE],[22,-2,7,3,3,GREEN],[0,-17,8,2.6,2.8,GREEN],[0,17,8,2.6,2.8,BLUE],
   [-7,-3,1.6,1.6,1.1,CRATE],[7,3,1.6,1.6,1.1,CRATE],[-5.3,-3,1.6,1.6,2.2,CRATE],[5.3,3,1.6,1.6,2.2,CRATE],[-20,-20,2.4,2.4,2.2,CRATE],[20,20,2.4,2.4,2.2,CRATE],[18,-22,1.6,1.6,1.1,CRATE],[-18,22,1.6,1.6,1.1,CRATE],[8,-8,2,2,1.4,CRATE],[-8,8,2,2,1.4,CRATE]]},
 {n:'Blue Harbor',sky:0x7fb0d0,fog:[0x9fbfcf,35,105],floor:['floor','#7d848a'],light:[.8,.95,0xfff0d8],wall:STEEL,deco:'crane',
  b:[[-18,-12,3,9,3,RUST],[-18,4,3,9,3,BLUE],[-18,18,3,6,6,YEL],[-8,-16,9,3,3,GREEN],[-8,-4,3,8,3,YEL],[-8,12,9,3,3,RUST],[2,-10,3,7,6,BLUE],[2,6,3,7,3,GREEN],[11,-17,8,3,3,YEL],[11,-1,9,3,3,RUST],[11,15,8,3,3,BLUE],[20,-8,3,9,3,GREEN],[20,9,3,9,6,RUST],
   [-13,-4,1.8,1.8,1.2,CRATE],[-1,1,1.8,1.8,1.2,CRATE],[7,8,1.8,1.8,1.2,CRATE],[25,-18,2,2,2,CRATE],[-25,10,2,2,2,CRATE]]},
 {n:'Snow Village',sky:0xb9cad8,fog:[0xd6e0e8,25,85],floor:['floor','#e4ebf0'],light:[.85,.6,0xdfe8ff],wall:ICE,deco:'pine',
  b:[[-16,-12,9,7,4,WOOD],[15,-13,8,6,4,RED],[-14,11,8,6,4,RED],[16,12,9,7,4,WOOD],[0,0,4,4,1.3,ICE],[-3,-13,7,1,1.3,ICE],[4,13,7,1,1.3,ICE],[-24,0,1,9,2.4,WOOD],[24,0,1,9,2.4,WOOD],[-7,2,1,6,2.4,WOOD],[8,-2,1,6,2.4,WOOD],
   [-22,-21,2,2,1.2,CRATE],[22,21,2,2,1.2,CRATE],[12,0,1.6,1.6,1.2,CRATE],[-12,-1,1.6,1.6,1.2,CRATE]]},
 {n:'Night Warehouse',sky:0x0b1020,fog:[0x141b2c,22,80],floor:['floor','#565d66'],light:[.8,.45,0x8fb0ff],wall:STEEL,deco:'lamp',
  b:[[-18,-8,8,1.6,3,STEEL],[-6,-8,8,1.6,3,STEEL],[8,-8,8,1.6,3,STEEL],[20,-8,6,1.6,3,STEEL],[-20,8,6,1.6,3,STEEL],[-8,8,8,1.6,3,STEEL],[6,8,8,1.6,3,STEEL],[18,8,8,1.6,3,STEEL],[0,0,2,2,6,RUST],[-13,0,2,2,6,RUST],[13,0,2,2,6,RUST],
   [-6,1,1.8,1.8,1.8,CRATE],[7,-1,1.8,1.8,1.2,CRATE],[-22,-18,3,3,2.4,CRATE],[22,18,3,3,2.4,CRATE],[-10,-18,2,2,1.2,CRATE],[10,18,2,2,1.2,CRATE],[14,-20,2,4,2,YEL],[-14,20,2,4,2,YEL]]},
 {n:'Jasmine Estate',sky:0xa8d4f0,top:0x2f7fd0,sun:0xfff0c0,cloud:.5,fog:[0xd4e4ea,45,115],floor:['floor','#8f9c70'],light:[.8,1.05,0xfff2d0],wall:WALL,deco:'palm',tall:.95,
  walls:[WALL,RED,GREEN,BLUE],roofs:[0xa4462f,0x3f6b86,0x6d4a35],b:[[0,0,5,5,1.3,WALL],[-9,3,1.6,1.6,1.1,CRATE],[9,-3,1.6,1.6,1.1,CRATE],[0,-14,7,1,1.3,RED],[0,14,7,1,1.3,RED]]},
 {n:'Dusk Old Town',sky:0xe8a070,top:0x4a4a8a,sun:0xffb060,cloud:.6,fog:[0xd9a184,35,105],floor:['floor','#8a7468'],light:[.75,.95,0xffb878],wall:RED,deco:'lamp',tall:1,
  walls:[RED,WOOD,WALL],roofs:[0x8a3a2a,0x5a2f2a,0x6d4a35],b:[[0,0,2,2,5,WALL],[-8,0,8,1.2,2.4,RED],[8,0,8,1.2,2.4,RED],[0,-12,2,2,1.2,CRATE],[0,12,2,2,1.2,CRATE],[-22,-6,3,3,2.4,CRATE],[22,6,3,3,2.4,CRATE]]},
 {n:'Forest Village',sky:0x9fc8b0,top:0x3a7a8a,sun:0xf4ffd0,cloud:.75,fog:[0xaac4a8,30,95],floor:['floor','#5f7a42'],light:[.8,.85,0xeaffd8],wall:WOOD,deco:'palm',tall:.6,trees:70,
  walls:[WOOD,GREEN,RED],roofs:[0x5a4a2a,0x7a5a30,0x3f5a3a],b:[[0,0,6,2,1.2,WOOD],[-12,8,2,2,1.4,CRATE],[12,-8,2,2,1.4,CRATE],[-20,0,1,9,2.4,WOOD],[20,0,1,9,2.4,WOOD]]},
 {n:'Red Mine',sky:0xd8b090,top:0x5a86b8,sun:0xfff0c0,cloud:.3,fog:[0xd0ab8c,40,110],floor:['floor','#a86a48'],light:[.75,1.05,0xffdcae],wall:RUST,deco:'crane',tall:.45,
  walls:[RUST,YEL,STEEL],roofs:[0x56606c,0x8a3a2a],b:[[0,0,7,7,3,RUST],[-18,-8,3,10,3,YEL],[18,8,3,10,3,YEL],[-6,-16,10,3,3,STEEL],[6,16,10,3,3,STEEL],[-26,14,4,4,5,RUST],[26,-14,4,4,5,RUST],[-10,6,2,2,1.4,CRATE],[10,-6,2,2,1.4,CRATE]]},
 {n:'Coral Island',sky:0x8fd6ea,top:0x3b92d6,sun:0xfff0c0,cloud:.5,fog:[0xc5e8ee,40,115],floor:['floor','#d8c48e'],light:[.85,1.05,0xfff0cc],wall:WOOD,deco:'palm',trees:42,walls:[WOOD,YEL,BLUE],roofs:[0xb85a3a,0xd0a050,0x3f7a8a],
  b:[[0,0,7,7,3,WOOD],[-16,-10,9,1.2,3,BLUE],[16,10,9,1.2,3,BLUE],[-10,14,1.2,9,3,YEL],[10,-14,1.2,9,3,YEL],[-24,0,5,5,2.4,CRATE],[24,0,5,5,2.4,CRATE],[0,-20,10,2,2.4,WOOD],[0,20,10,2,2.4,WOOD],[-6,-6,1.6,1.6,1.1,CRATE],[6,6,1.6,1.6,1.1,CRATE],[-20,22,2,2,1.4,CRATE],[20,-22,2,2,1.4,CRATE]]},
 {n:'Rain Station',sky:0x7f8f9c,top:0x3a4654,sun:0xb8c4d0,cloud:.9,fog:[0x8b98a3,28,90],floor:['floor','#59626a'],light:[.7,.7,0xc8d4e0],wall:STEEL,deco:'lamp',tall:.5,walls:[STEEL,RUST,BLUE],roofs:[0x2a3350,0x56606c],
  b:[[-20,0,5,22,3.2,STEEL],[20,0,5,22,3.2,STEEL],[0,-14,16,2,2.4,RUST],[0,14,16,2,2.4,RUST],[0,0,4,4,1.2,CRATE],[-8,-24,3,3,2.4,CRATE],[8,24,3,3,2.4,CRATE],[-30,-16,4,8,2.8,BLUE],[30,16,4,8,2.8,BLUE],[-10,8,1.6,1.6,1.1,CRATE],[10,-8,1.6,1.6,1.1,CRATE]]},
 {n:'Ice Tower',sky:0xb8d4ea,top:0x5a8ac0,sun:0xf0f8ff,cloud:.6,fog:[0xdce8f2,30,95],floor:['floor','#cfdce6'],light:[.85,.9,0xf0f6ff],wall:ICE,deco:'lamp',walls:[ICE,WALL,STEEL],roofs:[0xf2f7fb,0xdde8f0],
  b:[[0,0,8,8,5,ICE],[-14,-14,6,1.2,3,ICE],[14,14,6,1.2,3,ICE],[-14,14,1.2,6,3,ICE],[14,-14,1.2,6,3,ICE],[-26,0,3,12,2.8,STEEL],[26,0,3,12,2.8,STEEL],[0,-24,12,2,2.4,ICE],[0,24,12,2,2.4,ICE],[-6,8,1.6,1.6,1.1,CRATE],[6,-8,1.6,1.6,1.1,CRATE]]},
 {n:'Rock Valley',sky:0xe0b080,top:0x6a8cb8,sun:0xffe0a0,cloud:.25,fog:[0xd8b08c,45,120],floor:['floor','#a07a58'],light:[.8,1.05,0xffdcae],wall:RUST,deco:'palm',trees:10,walls:[RUST,WOOD,YEL],roofs:[0x7a4a30,0x56606c],
  b:[[-12,-6,6,10,4.5,RUST],[12,6,6,10,4.5,RUST],[0,0,5,5,2.6,WOOD],[-24,14,8,6,4,RUST],[24,-14,8,6,4,RUST],[-22,-20,3,3,2.4,CRATE],[22,20,3,3,2.4,CRATE],[0,-18,14,1.4,2.8,WOOD],[0,18,14,1.4,2.8,WOOD]]},
 {n:'City Street',urban:1,br:1,signs:['CITY STREET','FIREGAME CITY'],sunPos:[-32,30,22],sky:0x2f6cff,top:0x1236e0,sun:0xfff4d8,cloud:.3,fog:[0x93b6ff,60,150],floor:['floor','#363a42'],light:[.95,1.15,0xfff2d4],wall:STEEL,deco:'none',walls:[RED,WALL,BLUE],roofs:[0x7a4a30,0x56606c],
  b:[[-34,-26,13,11,10,RED],[34,-26,13,11,8,WALL],[-34,26,13,11,11,WALL],[34,26,13,11,9,RED],[-34,0,9,9,7,BLUE],[34,0,9,9,7,STEEL],[0,-12,1.2,9,1.1,STEEL],[0,12,1.2,9,1.1,STEEL],[-9,6,4.2,2,1.5,BLUE],[9,-6,4.2,2,1.5,YEL],[-14,-14,4.2,2,1.5,RUST],[14,14,4.2,2,1.5,GREEN],[-20,0,1.6,1.6,1.1,CRATE],[20,0,1.6,1.6,1.1,CRATE],[0,0,3,3,.9,STEEL]]},
 {n:'Neon Downtown',urban:1,br:1,night:1,signs:['NEON DOWNTOWN','OPEN ALL NIGHT'],sunPos:[20,30,-25],sky:0x0a1230,top:0x040715,sun:0x8fa8e0,cloud:0,fog:[0x141b3c,24,90],floor:['floor','#262a34'],light:[.6,.55,0x9fb4ff],wall:STEEL,deco:'none',walls:[STEEL,BLUE,RED],roofs:[0x1a2036,0x2a2040],
  b:[[-30,-24,12,12,12,STEEL],[30,-24,12,10,14,BLUE],[-30,24,12,12,13,RED],[30,24,12,10,11,STEEL],[-34,0,8,10,9,BLUE],[34,0,8,10,9,STEEL],[0,-14,2,6,1.1,STEEL],[0,14,2,6,1.1,STEEL],[-10,8,4.2,2,1.5,YEL],[10,-8,4.2,2,1.5,GREEN],[-16,-16,4.2,2,1.5,BLUE],[16,16,4.2,2,1.5,RUST],[0,0,5,5,1,CRATE],[-22,-6,1.6,1.6,1.1,CRATE],[22,6,1.6,1.6,1.1,CRATE]]},
 {n:'Harbor District',urban:1,br:1,signs:['HARBOR DISTRICT','FRESH CATCH DAILY'],sunPos:[-38,22,10],sky:0xf0a875,top:0x4a6ab8,sun:0xffb060,cloud:.5,fog:[0xe6b090,45,125],floor:['floor','#4a4d54'],light:[.85,1.05,0xffc890],wall:STEEL,deco:'none',walls:[RUST,BLUE,YEL],roofs:[0x7a4a30,0x56606c],
  b:[[-24,-18,3,10,3,RUST],[-24,2,3,10,3,BLUE],[-24,20,3,8,3,YEL],[24,-18,3,10,3,GREEN],[24,2,3,10,3,RUST],[24,20,3,8,3,BLUE],[0,-22,16,2,2.4,STEEL],[0,22,16,2,2.4,STEEL],[-36,-6,9,9,8,RED],[36,6,9,9,8,WALL],[-8,-6,4.2,2,1.5,BLUE],[8,6,4.2,2,1.5,YEL],[0,0,3,3,.9,STEEL]]},
 {n:'Old Quarter',urban:1,br:1,signs:['OLD QUARTER','MARKET DAY'],sunPos:[28,34,-18],sky:0x6fa8f0,top:0x2f6fd8,sun:0xfff0d0,cloud:.45,fog:[0xb5cff0,50,135],floor:['floor','#6b5f58'],light:[.95,1.05,0xffe8c8],wall:WALL,deco:'none',walls:[WALL,RED,WOOD],roofs:[0xa4462f,0x8a3a2a],
  b:[[-28,-20,10,8,7,WALL],[-16,-26,8,6,8,RED],[16,-26,8,6,6,WALL],[28,-20,10,8,7,RED],[-28,20,10,8,8,RED],[-16,26,8,6,7,WALL],[16,26,8,6,8,WALL],[28,20,10,8,6,RED],[-12,-8,6,1.6,2.4,WOOD],[12,8,6,1.6,2.4,WOOD],[-32,0,6,6,5,WALL],[32,0,6,6,5,RED],[0,-10,3,3,1.1,CRATE],[0,10,3,3,1.1,CRATE]]}
];
var curMap=-1,ups=[],stairs=[],mapWet=0,cityDecals=[],shadowDir={x:.5,z:.3,az:0},decalTex=null;
function updShadowDir(){var sx=sun.position.x,sz=sun.position.z,l=Math.hypot(sx,sz)||1;shadowDir.x=-sx/l;shadowDir.z=-sz/l;shadowDir.az=Math.atan2(-shadowDir.x,-shadowDir.z)}
function cityDecal(x,z,w,d,col,alpha){
 if(!decalTex){var c=document.createElement('canvas');c.width=c.height=128;var cx=c.getContext('2d'),gr=cx.createRadialGradient(64,64,2,64,64,62);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,128,128);decalTex=new T.CanvasTexture(c)}
 var m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:decalTex,color:col,transparent:true,opacity:alpha,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.055,z);m.scale.set(w,d,1);world.add(m);cityDecals.push(m);return m;
}
function applyCityFx(){var on=S.set.cityFx!==false;cityDecals.forEach(function(m){m.visible=on})}
function buildMap(n){
 var M=MAPS[n];if(curMap===n)return;curMap=n;
 world.children.slice().forEach(function(o){world.remove(o);if(o.geometry)o.geometry.dispose()});boxes=[];snow=null;ups=[];stairs=[];
 scene.background=new T.Color(M.sky);scene.fog=new T.Fog(M.fog[0],M.fog[1]*2,M.fog[2]*2.1);
 scene.sky={top:new T.Color(M.top||[0x3f86d6,0x2a6ea8,0x7fa0c0,0x050816][n]),hor:new T.Color(M.fog[0]),sun:new T.Color(M.sun||[0xfff0c0,0xffe8c0,0xe8f0ff,0x8fa8e0][n]),cloud:M.cloud!==undefined?M.cloud:[.55,.7,.85,0][n]};hemi.intensity=M.light[0];sun.intensity=M.light[1];sun.color.set(M.light[2]);sun.position.set.apply(sun.position,M.sunPos||[25,40,15]);updShadowDir();mapWet=M.urban?.8:(M.wet||0);cityDecals=[];
 var groups={},deco=[],glow=[];
 function put(m,geo,matrix,col){var k=m[0]+m[1];(groups[k]||(groups[k]={m:m,l:[]})).l.push([geo,col||0xffffff,matrix])}
 function block(x,z,w,d,h,m){
  var g=bx(w,h,d),u=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  if(u&&u.setXY)for(var f=0;f<6;f++)for(var i=0;i<4;i++){var id=f*4+i;if(m!==CRATE)u.setXY(id,u.getX(id)*dims[f][0]/3,u.getY(id)*dims[f][1]/3)}
  put(m,g,mx(x,h/2,z));
  if(m===WALL||m===RED||m===WOOD||m===ICE)deco.push([bx(w+.25,.2,d+.25),n===2?0xf4f8fb:0x6d5540,mx(x,h+.1,z)]);
  boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h:h});
 }
 [[0,-H,H*2,1],[0,H,H*2,1],[-H,0,1,H*2],[H,0,1,H*2]].forEach(function(a){block(a[0],a[1],a[2],a[3],6,M.wall)});
 M.b.forEach(function(a){block(a[0]*SPREAD,a[1]*SPREAD,a[2]>6?a[2]*1.2:a[2],a[3]>6?a[3]*1.2:a[3],a[4],a[5])});
 /* kawasan perumahan: rumah berpintu, pagar, dan peti di kavling berjajar */
 var seed=1234+n*977,rr=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
 function free(x,z,w,d){return Math.abs(z)<H-17&&Math.abs(x)<H-4&&!boxes.some(function(o){return x+w/2+1.6>o.x0&&x-w/2-1.6<o.x1&&z+d/2+1.6>o.z0&&z-d/2-1.6<o.z1})}
 var walls=M.walls||(n===1?[RUST,BLUE,YEL,GREEN]:n===2?[WOOD,RED,ICE]:n===3?[STEEL,RUST,YEL]:[WALL,RED,GREEN,BLUE]);
 var roofs=M.roofs||(n===2?[0xf2f7fb,0xdde8f0]:n===3?[0x2a3350,0x3a2e40]:[0xa4462f,0x8a3a2a,0x4a5d73,0x6d4a35]);
 function glass(x,y,z,w,dp){(n===3&&rr()<.6?glow:deco).push([bx(w,1.05,dp),n===3?0xffd98a:0x274a66,mx(x,y,z)]);
  deco.push([bx(w+.14,.09,dp+.05),0xe8ddc8,mx(x,y-.57,z)],[bx(w+.14,.09,dp+.05),0xe8ddc8,mx(x,y+.57,z)],[bx(w>dp?.07:w+.04,1.05,w>dp?dp+.04:.07),0xe8ddc8,mx(x,y,z)])}
 function house(cx,cz,w,dp,m,alongX){
  var t=.5,ht=3.4,door=3;
  [-1,1].forEach(function(s){
   if(alongX){var seg=(dp-door)/2;block(cx+s*(w/2),cz-door/2-seg/2,t,seg,ht,m);block(cx+s*(w/2),cz+door/2+seg/2,t,seg,ht,m);
    block(cx,cz+s*(dp/2),w,t,ht,m);deco.push([bx(t,ht-2.5,door),0x6d5540,mx(cx+s*w/2,(ht+2.5)/2,cz)]);
    glass(cx-w/4,1.8,cz+s*dp/2,1.3,t+.08);glass(cx+w/4,1.8,cz+s*dp/2,1.3,t+.08)}
   else{var sg=(w-door)/2;block(cx-door/2-sg/2,cz+s*(dp/2),sg,t,ht,m);block(cx+door/2+sg/2,cz+s*(dp/2),sg,t,ht,m);
    block(cx+s*(w/2),cz,t,dp,ht,m);deco.push([bx(door,ht-2.5,t),0x6d5540,mx(cx,(ht+2.5)/2,cz+s*dp/2)]);
    glass(cx+s*w/2,1.8,cz-dp/4,t+.08,1.3);glass(cx+s*w/2,1.8,cz+dp/4,t+.08,1.3)}});
  var span=alongX?dp:w,len=(alongX?w:dp)+.9,sh=new T.Shape();sh.moveTo(-span/2-.6,0);sh.lineTo(span/2+.6,0);sh.lineTo(0,2.3);
  var roof=new T.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false}),col=roofs[rr()*roofs.length|0];
  deco.push([roof,col,alongX?mx(cx-len/2,ht+.2,cz,1,1,1,0,Math.PI/2,0):mx(cx,ht+.2,cz-len/2)]);
  deco.push([bx(.55,1.5,.55),0x7a5a48,mx(cx+(alongX?w/4:span/4),ht+1.7,cz+(alongX?span/4:dp/4))]);
  if(rr()<.6&&free(cx,cz,0,0)===false)block(cx+w/2-1.2,cz+dp/2-1.2,1.1,1.1,1.1,CRATE);
 }
 /* ---- rumah dua tingkat: tangga luar, lantai atas berjendela ---- */
 function solid(x0,x1,z0,z1,y0,y1,m,st,fl){
  var w=x1-x0,d=z1-z0,h=y1-y0;if(w<.05||d<.05)return;var g=bx(w,h,d),u=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  if(u&&u.setXY)for(var f=0;f<6;f++)for(var i=0;i<4;i++){var id=f*4+i;u.setXY(id,u.getX(id)*dims[f][0]/3,u.getY(id)*dims[f][1]/3)}
  put(m,g,mx((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));boxes.push({x0:x0,x1:x1,z0:z0,z1:z1,y0:y0,h:y1,st:st,fl:fl});
 }
 /* dinding berjendela sepanjang sumbu x (ax) atau z */
 function winWall(ax,fix,a,b,m){
  function seg(u,v,y0,y1){ax?solid(u,v,fix-.22,fix+.22,y0,y1,m):solid(fix-.22,fix+.22,u,v,y0,y1,m)}
  var len=b-a;if(len<.3)return;if(len<2.4){seg(a,b,3.45,6.4);return}
  seg(a,b,3.45,4.45);seg(a,b,5.75,6.4);var n=Math.max(1,Math.round(len/3.4));
  for(var i=0;i<=n;i++){var c=a+len*i/n;seg(Math.max(a,c-.3),Math.min(b,c+.3),4.45,5.75)}
  for(i=0;i<n;i++){var cc=a+len*(i+.5)/n,ww=len/n-.6;
   deco.push([ax?bx(ww+.1,.1,.56):bx(.56,.1,ww+.1),0xf0e4cc,mx(ax?cc:fix,4.47,ax?fix:cc)],[ax?bx(ww+.1,.1,.56):bx(.56,.1,ww+.1),0xf0e4cc,mx(ax?cc:fix,5.73,ax?fix:cc)])}
 }
 function house2(cx,cz,w,dp,m){
  var s=rr()<.5?-1:1,t=.5,door=3,x0=cx-w/2,x1=cx+w/2,z0=cz-dp/2,z1=cz+dp/2,col=roofs[rr()*roofs.length|0],i;
  /* lantai bawah: pintu depan dan belakang */
  [z0,z1].forEach(function(z){solid(x0,cx-door/2,z-t/2,z+t/2,0,3.2,m);solid(cx+door/2,x1,z-t/2,z+t/2,0,3.2,m);
   deco.push([bx(door,.7,t),0x6d5540,mx(cx,2.85,z)]);glass(cx-(w+door)/4,1.8,z,1.3,t+.08);glass(cx+(w+door)/4,1.8,z,1.3,t+.08)});
  [x0,x1].forEach(function(x){solid(x-t/2,x+t/2,z0+t/2,z1-t/2,0,3.2,m);glass(x,1.8,cz,t+.08,1.4)});
  /* plat lantai atas */
  solid(x0-.25,x1+.25,z0-.25,z1+.25,3.2,3.45,WOOD,false,true);
  /* tangga di sisi s */
  var sx=cx+s*(w/2+.95),zb=z1,zd=zb-4.95-.8;
  for(i=0;i<9;i++)solid(sx-.7,sx+.7,zb-(i+1)*.55,zb-i*.55,0,.345*(i+1),STEEL,true);
  solid(sx-.7,sx+.7,zb-4.95-1.6,zb-4.95,3.2,3.45,STEEL,true);
  for(i=0;i<10;i++)deco.push([bx(.07,1,.07),0x2a3038,mx(sx+s*.66,.345*Math.min(i+1,10)+.5,zb-(i+.5)*.55)]);
  deco.push([bx(.09,.09,6.1),0x2a3038,mx(sx+s*.66,2.95,zb-2.6,1,1,1,.56,0,0)],[bx(.1,3.2,.1),0x2a3038,mx(sx+s*.6,1.6,zd-.6)]);
  /* lantai atas: dinding berjendela, pintu di sisi tangga */
  winWall(true,z0,x0,x1,m);winWall(true,z1,x0,x1,m);
  winWall(false,cx-s*w/2,z0+.22,z1-.22,m);
  var dx=cx+s*w/2;winWall(false,dx,z0+.22,zd-.85,m);winWall(false,dx,zd+.85,z1-.22,m);
  solid(dx-.22,dx+.22,zd-.85,zd+.85,5.75,6.4,m);
  solid(x0-.3,x1+.3,z0-.3,z1+.3,6.4,6.6,WOOD);
  var sh=new T.Shape();sh.moveTo(-w/2-.5,0);sh.lineTo(w/2+.5,0);sh.lineTo(0,2);
  deco.push([new T.ExtrudeGeometry(sh,{depth:dp+.9,bevelEnabled:false}),col,mx(cx,6.6,z0-.45)]);
  solid(cx-.8,cx+.8,cz-.8,cz+.8,3.45,4.5,CRATE);
  var A={x:sx,z:zb+.8,y:0},B={x:sx,z:zd,y:3.45},C={x:cx+s*(w/2-1.5),z:zd,y:3.45};
  stairs.push({a:A,b:B,c:C});ups.push({x:cx-s*(w/4),z:cz+dp/4,x0:x0+.8,x1:x1-.8,z0:z0+.8,z1:z1-.8});
 }
 [-60,-40,-20,0,20,40,60].forEach(function(lx){[-46,-27,-9,9,27,46].forEach(function(lz){
  var x=lx+(rr()-.5)*3,z=lz+(rr()-.5)*2,w=8+rr()*3,dp=7+rr()*2.5,m=walls[rr()*walls.length|0];
  if(rr()<(M.tall===undefined?.4:M.tall)&&free(x,z,w+4.2,dp+1.4))house2(x,z,Math.max(8.5,w),Math.max(8,dp),m);
  else if(free(x,z,w,dp))house(x,z,w,dp,m,rr()<.5);
  else if(free(x,z,5,3)){block(x,z,1.7,1.7,1.1+(rr()<.4?1.1:0),CRATE);block(x+1.9,z+.3,1.5,1.5,1.1,CRATE)}
 })});
 /* pagar rendah di jalan dan tiang lampu */
 for(var f=0,tr=0;f<26&&tr<500;tr++){var fx=(rr()*2-1)*(H-6),fz=(rr()*2-1)*(H-18),hz=rr()<.5,fw=hz?4+rr()*3:.6,fd=hz?.6:4+rr()*3;if(free(fx,fz,fw,fd)){block(fx,fz,fw,fd,1.2,walls[0]);f++}}
 for(var tn=0,tt=0;tn<(M.trees||0)&&tt<900;tt++){var qx=(rr()*2-1)*(H-4),qz=(rr()*2-1)*(H-18);if(free(qx,qz,.8,.8)){tn++;var th=3+rr()*2;
  deco.push([new T.CylinderGeometry(.2,.32,th,7),0x5a3d28,mx(qx,th/2,qz)],[ball(1.5,8,6),0x2f6a34,mx(qx,th+.6,qz,1,.8,1)],[ball(1,8,6),0x3f8440,mx(qx+.8,th+.2,qz+.3)]);boxes.push({x0:qx-.3,x1:qx+.3,z0:qz-.3,z1:qz+.3,h:th})}}
 for(var lp=-50;lp<=50;lp+=20)[-10,30].forEach(function(px){deco.push([new T.CylinderGeometry(.08,.1,4.6,6),0x2a3038,mx(px,2.3,lp+8)],[bx(.9,.1,.16),0x2a3038,mx(px+.4,4.55,lp+8)]);(n===3?glow:deco).push([ball(.17),0xffe6a8,mx(px+.8,4.45,lp+8)])});
 var fg=new T.PlaneGeometry(H*2,H*2),fu=fg.attributes.uv,i;for(i=0;i<4;i++)fu.setXY(i,fu.getX(i)*24,fu.getY(i)*24);
 put(M.floor,fg,mx(0,0,0,1,1,1,-Math.PI/2));
 for(i=0;i<26;i++){var a=i/26*Math.PI*2,h=6+(i*7%11),col=n===3?0x1b2233:n===1?[0x59707f,0x6b7f8c,0x4a5f70][i%3]:n===2?[0x8d9aa6,0xaab6c0,0x7c8894][i%3]:[0xc2a07a,0xa9886a,0xd0b48c][i%3];
  deco.push([bx(5+i%4,h,5+i%3),col,mx(Math.cos(a)*H*1.5,h/2,Math.sin(a)*H*1.5)]);
  if(n===3)for(var k=0;k<4;k++)glow.push([bx(.5,.5,.5),0xffd98a,mx(Math.cos(a)*H*1.4,2+k*1.4,Math.sin(a)*H*1.4)])}
 [[-47,-47],[47,47],[-47,46],[46,-47],[-47,-3],[47,3],[-47,24],[47,-24]].forEach(function(p,pi){var x=p[0],z=p[1],j;
  if(M.deco==='palm'){deco.push([new T.CylinderGeometry(.18,.3,5,7),0x6b4a2b,mx(x,2.5,z)]);for(j=0;j<7;j++)deco.push([ball(1,6,4),0x3f7d3a,mx(x+Math.cos(j*.9)*1.1,4.9,z+Math.sin(j*.9)*1.1,1.4,.09,.35,0,-j*.9,-.3)])}
  if(M.deco==='pine'){deco.push([new T.CylinderGeometry(.2,.3,2,7),0x5a3d28,mx(x,1,z)]);for(j=0;j<3;j++){deco.push([new T.ConeGeometry(1.8-j*.4,2,8),0x2f5d46,mx(x,2.5+j*1.1,z)],[new T.ConeGeometry((1.8-j*.4)*.55,.8,8),0xf2f7fb,mx(x,3.15+j*1.1,z)])}}
  if(M.deco==='crane'&&pi<4){deco.push([bx(.6,12,.6),0xd8a21e,mx(x*1.12,6,z*1.12)],[bx(9,.5,.5),0xd8a21e,mx(x*.98,12,z*1.12)])}
  if(M.deco==='lamp'){deco.push([new T.CylinderGeometry(.08,.1,6,6),0x2a3038,mx(x*.93,3,z*.93)]);glow.push([ball(.35),0xffe2a0,mx(x*.93,6.1,z*.93)])}});
 if(M.deco==='lamp')[[-24,-28],[24,-28],[-24,28],[24,28],[0,-8],[0,8],[-30,0],[30,0]].forEach(function(p){glow.push([bx(1.6,.12,.3),0xbfe0ff,mx(p[0],5.6,p[1])])});
 
 if(M.urban){
  for(var rz=-60;rz<=60;rz+=8){deco.push([bx(.35,.025,3.2),0xf1f1ea,mx(0,.03,rz)])}
  for(var rx=-60;rx<=60;rx+=8){deco.push([bx(3.2,.025,.35),0xf1f1ea,mx(rx,.03,0)])}
  [-8,8].forEach(function(z){for(var cx=-12;cx<=12;cx+=2)deco.push([bx(1.2,.03,.55),0xf4f4f0,mx(cx,.035,z)])});
  [[-20,-8],[20,8],[-20,18],[20,-18]].forEach(function(q){var hx=q[0]+(q[0]<0?3.8:-3.8);deco.push([new T.CylinderGeometry(.09,.11,6.2,8),0x2d333a,mx(q[0],3.1,q[1])],[bx(4,.12,.12),0x2d333a,mx(q[0]+(q[0]<0?2:-2),6.1,q[1])],[bx(.34,1.05,.28),0x15181d,mx(hx,5.55,q[1])]);glow.push([ball(.1),0xff3b30,mx(hx,5.9,q[1]-.15)],[ball(.1),0xffd23d,mx(hx,5.55,q[1]-.15)],[ball(.1),0x35e07a,mx(hx,5.2,q[1]-.15)])});
  [[-18,-30,0],[18,30,Math.PI]].forEach(function(q,qi){deco.push([bx(.35,7,.35),0x2d333a,mx(q[0]-3,3.5,q[1])],[bx(.35,7,.35),0x2d333a,mx(q[0]+3,3.5,q[1])]);var c=document.createElement('canvas');c.width=512;c.height=256;var gx=c.getContext('2d');gx.fillStyle=M.night?'#12162a':'#f3efe2';gx.fillRect(0,0,512,256);gx.fillStyle='#ff4f9a';gx.fillRect(0,170,512,86);gx.fillStyle=M.night?'#7ff6ff':'#17202c';gx.font='700 52px sans-serif';gx.textAlign='center';gx.fillText((M.signs||['CITY STREET','FIREGAME CITY'])[qi],256,105);gx.fillStyle='#fff';gx.font='700 34px sans-serif';gx.fillText(qi?'DROP · SHOOT · SURVIVE':'BATTLE ROYALE',256,224);
   var tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;var bm=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshBasicMaterial({map:tx}));bm.position.set(q[0],6.8,q[1]);bm.rotation.y=q[2];world.add(bm);cityDecal(q[0],q[1]+(q[2]?-5:5),11,8,0xfff2c8,.42);cityDecal(q[0],q[1]+(q[2]?-11:11),3,16,0xdbeaff,.22)});
  [[-20,-8,0xff3b30],[20,8,0x35e07a],[-20,18,0xffd23d],[20,-18,0xff3b30]].forEach(function(q){var hx=q[0]+(q[0]<0?3.8:-3.8);cityDecal(hx,q[1],5,5,q[2],.5);cityDecal(hx,q[1]+(q[1]<0?7:-7),1.2,12,q[2],.32)});
  [[-14,-4],[14,4],[-8,16],[8,-16],[-28,-4],[28,4]].forEach(function(q){cityDecal(q[0],q[1],7,6,0xffd9a0,.26)});
  if(M.night){[[-12,-18,0xff4fd8],[12,18,0x35c6ff],[-30,-6,0x35c6ff],[30,6,0xff4fd8],[0,-26,0xffd23d],[0,26,0xff4fd8]].forEach(function(q){cityDecal(q[0],q[1],9,7,q[2],.5);glow.push([bx(3.4,.5,.15),q[2],mx(q[0],5.5+(q[0]%5),q[1])])})}
  applyCityFx();
 }
 function chunk(it){var e=it[2].e;return Math.min(2,Math.max(0,(e[12]+H)/(H*2/3)|0))*3+Math.min(2,Math.max(0,(e[14]+H)/(H*2/3)|0))}
 function split(l){var o={};l.forEach(function(it){var k=chunk(it);(o[k]||(o[k]=[])).push(it)});return Object.keys(o).map(function(k){return o[k]})}
 Object.keys(groups).forEach(function(k){var G=groups[k];split(G.l).forEach(function(l){var o=new T.Mesh(merge(l),tex(G.m[0],G.m[1]));o.castShadow=G.m!==M.floor;world.add(o)})});
 split(deco).forEach(function(l){var d=new T.Mesh(merge(l),bodyMat);d.castShadow=true;world.add(d)});
 if(glow.length)world.add(new T.Mesh(merge(glow),new T.MeshBasicMaterial({vertexColors:true})));
 if(n===2){var pts=[];for(i=0;i<2200;i++)pts.push(new V(rnd(-H,H),rnd(0,14),rnd(-H,H)));snow=new T.Points(new T.BufferGeometry().setFromPoints(pts),new T.PointsMaterial({color:0xffffff,size:.09}));world.add(snow)}
 buildGrid();renderer.shadowMap.needsUpdate=true;
}

/* ---------- tabrakan, garis pandang, jalur ---------- */
var hash={},EMPTY=[];
function hkey(x,z){return Math.floor(x/8)*1000+Math.floor(z/8)}
function near(p){return hash[hkey(p.x,p.z)]||EMPTY}
function buildHash(){hash={};boxes.forEach(function(b){for(var x=Math.floor((b.x0-1)/8);x<=Math.floor((b.x1+1)/8);x++)for(var z=Math.floor((b.z0-1)/8);z<=Math.floor((b.z1+1)/8);z++){var k=x*1000+z;(hash[k]||(hash[k]=[])).push(b)}})}
function push(p,r,feet){var L=near(p);for(var i=0;i<L.length;i++){var b=L[i];
 if(feet>=b.h-(b.st?.46:.05)||(b.y0||0)>=feet+1.7)continue;var cx=clamp(p.x,b.x0,b.x1),cz=clamp(p.z,b.z0,b.z1),dx=p.x-cx,dz=p.z-cz,d=dx*dx+dz*dz;
 if(d>=r*r)continue;
 if(d>1e-8){d=Math.sqrt(d);p.x=cx+dx/d*r;p.z=cz+dz/d*r}
 else{var a=p.x-b.x0,c=b.x1-p.x,e=p.z-b.z0,f=b.z1-p.z,m=Math.min(a,c,e,f);if(m===a)p.x=b.x0-r;else if(m===c)p.x=b.x1+r;else if(m===e)p.z=b.z0-r;else p.z=b.z1+r}
}}
function floorAt(p){var f=0,L=near(p);for(var i=0;i<L.length;i++){var b=L[i];if(p.x>b.x0-.2&&p.x<b.x1+.2&&p.z>b.z0-.2&&p.z<b.z1+.2&&p.y>=b.h-.45&&b.h>f)f=b.h}return f}
var lo,hi;
function slab(o,d,a,b){if(d>-1e-9&&d<1e-9)return o>=a&&o<=b;var u=(a-o)/d,v=(b-o)/d,t;if(u>v){t=u;u=v;v=t}if(u>lo)lo=u;if(v<hi)hi=v;return lo<=hi}
function rayBox(o,d,x0,x1,y0,y1,z0,z1){lo=0;hi=1e9;return slab(o.x,d.x,x0,x1)&&slab(o.y,d.y,y0,y1)&&slab(o.z,d.z,z0,z1)?lo:null}
function rayWorld(o,d){var best=200;if(d.y<0)best=Math.min(best,-o.y/d.y);for(var i=0;i<boxes.length;i++){var b=boxes[i],t=rayBox(o,d,b.x0,b.x1,b.y0||0,b.h,b.z0,b.z1);if(t!==null&&t<best)best=t}return best}
var sd=new V();
function sees(a,b){sd.copy(b).sub(a);var L=sd.length();sd.divideScalar(L||1);if(rayWorld(a,sd)<L-.1)return false;
 for(var i=0;i<smokes.length;i++){var s=smokes[i];if(s.r<1.5)continue;var t=clamp((s.p.x-a.x)*sd.x+(s.p.y-a.y)*sd.y+(s.p.z-a.z)*sd.z,0,L),x=a.x+sd.x*t-s.p.x,y=a.y+sd.y*t-s.p.y,z=a.z+sd.z*t-s.p.z;if(x*x+y*y+z*z<s.r*s.r)return false}
 return true}
var N=96,CS=H*2/N,grid=[];
var links={},prevG=new Int32Array(N*N*2),queue=new Int32Array(N*N*2),via=new Array(N*N*2),NB=[[1,0],[-1,0],[0,1],[0,-1]];
function cell(v){return clamp(Math.floor((v+H)/CS),0,N-1)}
function node(p,l){return l*N*N+cell(p.z)*N+cell(p.x)}
function buildGrid(){buildHash();grid=new Uint8Array(N*N*2);
 for(var z=0;z<N;z++)for(var x=0;x<N;x++){var px=-H+(x+.5)*CS,pz=-H+(z+.5)*CS,g0=0,fl=0,w1=0,L=hash[hkey(px,pz)]||EMPTY;
  for(var i=0;i<L.length;i++){var b=L[i],y0=b.y0||0,over=px>b.x0-.4&&px<b.x1+.4&&pz>b.z0-.4&&pz<b.z1+.4;
   if(over&&y0<1.5)g0=1;if(over&&y0>=3.4&&y0<5)w1=1;if(b.fl&&px>b.x0+.3&&px<b.x1-.3&&pz>b.z0+.3&&pz<b.z1-.3)fl=1}
  grid[z*N+x]=g0;grid[N*N+z*N+x]=fl&&!w1?0:1}
 links={};stairs.forEach(function(s){var a=node(s.a,0),c=node(s.c,1),A={x:s.a.x,z:s.a.z,y:0,k:1},B={x:s.b.x,z:s.b.z,y:3.45,k:1},C={x:s.c.x,z:s.c.z,y:3.45,k:1};
  grid[a]=0;grid[c]=0;(links[a]||(links[a]=[])).push({to:c,pts:[A,B,C]});(links[c]||(links[c]=[])).push({to:a,pts:[C,B,A]})});
}
function path(from,to){
 var s=node(from,from.y>1.8?1:0),e=node(to,to.y>1.8?1:0),tail=1,i;prevG.fill(-1);queue[0]=s;prevG[s]=s;via[s]=null;
 for(var h=0;h<tail;h++){var c=queue[h];if(c===e)break;var l=(c/(N*N))|0,x=c%N,z=((c/N)|0)%N;
  for(i=0;i<4;i++){var nx=x+NB[i][0],nz=z+NB[i][1],k=l*N*N+nz*N+nx;if(nx>=0&&nz>=0&&nx<N&&nz<N&&prevG[k]<0&&(!grid[k]||k===e)){prevG[k]=c;via[k]=null;queue[tail++]=k}}
  var lk=links[c];if(lk)for(i=0;i<lk.length;i++)if(prevG[lk[i].to]<0){prevG[lk[i].to]=c;via[lk[i].to]=lk[i].pts;queue[tail++]=lk[i].to}}
 if(prevG[e]<0)return[];var out=[];
 for(var q=e;q!==s;q=prevG[q]){if(via[q]){for(i=via[q].length-1;i>=0;i--)out.push(via[q][i])}else out.push({x:-H+(q%N+.5)*CS,z:-H+(((q/N)|0)%N+.5)*CS,y:q>=N*N?3.45:0})}
 return out.reverse();
}

/* ---------- ragdoll (simulasi Verlet) ---------- */
var LINKS=[['pelvis','chest'],['pelvis','shL'],['pelvis','shR'],['chest','shL'],['chest','shR'],['shL','shR'],['hipL','hipR'],['pelvis','hipL'],['pelvis','hipR'],['chest','hipL'],['chest','hipR'],['shL','hipL'],['shR','hipR'],['shL','hipR'],['shR','hipL'],['chest','head'],['shL','head'],['shR','head'],
 ['shL','elL'],['elL','haL'],['shR','elR'],['elR','haR'],['hipL','knL'],['knL','ftL'],['hipR','knR'],['knR','ftR']];
function ragdoll(b,dir,head){
 var a=b.a,g=a.g,c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y),pts={},list=[];
 JN.forEach(function(n){var v=a.j[n],x=v.x*c+v.z*s+g.position.x,z=-v.x*s+v.z*c+g.position.z;v.set(x,v.y+g.position.y,z);
  var k=(n==='head'?(head?.26:.13):n==='chest'||n==='shL'||n==='shR'?.12:n==='pelvis'?.07:.03);
  var p={p:v,o:new V(x-dir.x*k+rnd(-.012,.012),v.y-(k>.08?.035:.01),z-dir.z*k+rnd(-.012,.012))};pts[n]=p;list.push(p)});
 var gp=a.m.gun.position,gx=gp.x*c+gp.z*s+g.position.x,gz=-gp.x*s+gp.z*c+g.position.z;gp.set(gx,gp.y+g.position.y,gz);
 g.position.set(0,0,0);g.rotation.y=0;
 var links=LINKS.map(function(l){var u=pts[l[0]],w=pts[l[1]];return[u,w,u.p.distanceTo(w.p)]});
 /* cegah lutut dan siku terlipat rapat */
 [['hipL','ftL',.5],['hipR','ftR',.5],['shL','haL',.3],['shR','haR',.3],['chest','knL',.45],['chest','knR',.45]].forEach(function(l){links.push([pts[l[0]],pts[l[1]],l[2],1])});
 b.rag={list:list,links:links,t:0,acc:0,thud:false,gunV:new V(dir.x*.03,.04,dir.z*.03)};
}
function stepRag(b,dt){
 var r=b.rag;r.t+=dt;if(r.t>3.5)return;r.acc+=dt;
 while(r.acc>=1/60){r.acc-=1/60;
  for(var i=0;i<r.list.length;i++){var q=r.list[i],p=q.p,o=q.o,vx=(p.x-o.x)*.99,vy=(p.y-o.y)*.99,vz=(p.z-o.z)*.99;o.copy(p);p.x+=vx;p.y+=vy-14/3600;p.z+=vz}
  for(var it=0;it<5;it++)for(var l=0;l<r.links.length;l++){var k=r.links[l],u=k[0].p,w=k[1].p,dx=w.x-u.x,dy=w.y-u.y,dz=w.z-u.z,d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-4;if(k[3]&&d>=k[2])continue;var f=(d-k[2])/d*.5;u.x+=dx*f;u.y+=dy*f;u.z+=dz*f;w.x-=dx*f;w.y-=dy*f;w.z-=dz*f}
  for(i=0;i<r.list.length;i++){q=r.list[i];p=q.p;push(p,.09,p.y);var fl=floorAt(p)+.075;
   if(p.y<fl){if(!r.thud&&i<2){r.thud=true;if(P)sBody(clamp(1-p.distanceTo(P.pos)/25,0,.5))}p.y=fl;q.o.x+=(p.x-q.o.x)*.35;q.o.z+=(p.z-q.o.z)*.35;q.o.y=p.y}}
 }
 var gm=b.a.m.gun;r.gunV.y-=.006*dt*60;gm.position.addScaledVector(r.gunV,dt*60);var gf=floorAt(gm.position)+.05;if(gm.position.y<gf){gm.position.y=gf;r.gunV.set(0,0,0);gm.quaternion.set(0,0,.707,.707)}
 draw(b.a);b.a.blob.position.set(b.a.j.pelvis.x,floorAt(b.a.j.pelvis)+.02,b.a.j.pelvis.z);b.a.blob.scale.set(1.4,1.4,1);
}

/* ---------- efek (dipakai ulang agar tidak patah-patah) ---------- */
var sparkGeo=new T.BoxGeometry(.06,.06,.06),sparkMats={},sparksP=[],tracers=[],si=0,ti=0;
for(var i=0;i<50;i++){var sm=new T.Mesh(sparkGeo);sm.visible=false;scene.add(sm);sparksP.push({o:sm,t:0,v:new V()})}
for(i=0;i<14;i++){var tg=new T.BufferGeometry().setFromPoints([new V(),new V()]),tl=new T.Line(tg,new T.LineBasicMaterial({transparent:true,opacity:.75}));tl.visible=false;tl.frustumCulled=false;scene.add(tl);tracers.push({o:tl,t:0})}
function sparks(p,color,n){var m=sparkMats[color]||(sparkMats[color]=new T.MeshBasicMaterial({color:color}));for(var i=0;i<n;i++){var s=sparksP[si++%sparksP.length];s.o.material=m;s.o.position.copy(p);s.o.visible=true;s.t=rnd(.2,.45);s.v.set(rnd(-2,2),rnd(0,3),rnd(-2,2))}}
function tracer(a,b,color){var t=tracers[ti++%tracers.length],at=t.o.geometry.attributes.position;if(at&&at.setXYZ){at.setXYZ(0,a.x,a.y,a.z);at.setXYZ(1,b.x,b.y,b.z);at.needsUpdate=true}t.o.material.color.set(color);t.o.visible=true;t.t=.06}
function stepFx(dt){
 for(var i=0;i<sparksP.length;i++){var s=sparksP[i];if(!s.o.visible)continue;s.t-=dt;s.v.y-=9*dt;s.o.position.addScaledVector(s.v,dt);if(s.t<=0)s.o.visible=false}
 for(i=0;i<tracers.length;i++){var t=tracers[i];if(t.o.visible&&(t.t-=dt)<=0)t.o.visible=false}
}
function clearFx(){sparksP.forEach(function(s){s.o.visible=false});tracers.forEach(function(t){t.o.visible=false})}

/* ---------- bom peledak & bom asap ---------- */
var nades=[],booms=[];
var smokeTex=(function(){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');for(var i=0;i<26;i++){var x=64+rnd(-30,30),y=64+rnd(-30,30),r=g.createRadialGradient(x,y,2,x,y,rnd(18,32));var v=rnd(170,215)|0;r.addColorStop(0,'rgba('+v+','+v+','+(v+6)+',.55)');r.addColorStop(1,'rgba('+v+','+v+','+v+',0)');g.fillStyle=r;g.fillRect(0,0,128,128)}return new T.CanvasTexture(c)})();
var puffGeo=new T.PlaneGeometry(1,1),nadeGeo=new T.SphereGeometry(.09,10,8),fireGeo=new T.SphereGeometry(1,16,12);
function spawnNade(kind,from,vel,owner){
 var o=new T.Mesh(nadeGeo,mat(kind==='he'?0x3f5a2a:0x8a96a0,{metalness:.5,roughness:.4}));o.position.copy(from);scene.add(o);
 nades.push({o:o,k:kind,v:vel,t:kind==='he'?1.9:1.6,by:owner});hiss(.18,1500,.3,'bandpass');
}
function stepNades(dt){
 for(var i=nades.length-1;i>=0;i--){var g=nades[i],p=g.o.position,v=g.v;g.t-=dt;
  v.y-=12*dt;var hit=false,ax=['x','y','z'];
  for(var k=0;k<3;k++){var c=ax[k],old=p[c];p[c]+=v[c]*dt;var L=near(p),inside=p.y<.09;
   for(var n=0;!inside&&n<L.length;n++){var b=L[n];if(p.x>b.x0-.08&&p.x<b.x1+.08&&p.z>b.z0-.08&&p.z<b.z1+.08&&p.y<b.h+.08&&p.y>(b.y0||0)-.08)inside=true}
   if(inside){p[c]=old;if(Math.abs(v[c])>2)hit=true;v[c]*=-.45;if(c==='y'){v.x*=.75;v.z*=.75}}}
  if(hit&&P)hiss(.05,3000,clamp(.3-p.distanceTo(P.pos)/100,0,.3),'bandpass');
  g.o.rotation.x+=dt*9;g.o.rotation.z+=dt*6;
  if(g.t<=0){scene.remove(g.o);nades.splice(i,1);if(g.k==='he')explode(p,g.by);else smokePop(p)}
 }
}
function smokePop(p){
 var m=new T.MeshBasicMaterial({map:smokeTex,transparent:true,opacity:0,depthWrite:false}),s={p:new V(p.x,p.y+1.5,p.z),r:0,t:0,m:m,puffs:[]};
 for(var i=0;i<34;i++){var o=new T.Mesh(puffGeo,m),a=rnd(0,6.28),d=Math.sqrt(Math.random())*3.4,sz=rnd(2.6,4.2);scene.add(o);s.puffs.push({o:o,x:Math.cos(a)*d,y:rnd(-1,1.6),z:Math.sin(a)*d,s:sz,w:rnd(0,6)})}
 smokes.push(s);if(P)hiss(1.6,2500,clamp(.45-p.distanceTo(P.pos)/90,0,.45),'highpass');
}
function stepSmoke(dt){
 var fog=0;
 for(var i=smokes.length-1;i>=0;i--){var s=smokes[i];s.t+=dt;var grow=clamp(s.t/1.2,0,1),fade=clamp((13-s.t)/2.5,0,1);s.r=3.9*grow*(fade>.4?1:fade);s.m.opacity=.93*grow*fade;
  for(var k=0;k<s.puffs.length;k++){var q=s.puffs[k];q.o.position.set(s.p.x+q.x*grow,s.p.y+q.y*grow+Math.sin(s.t*.8+q.w)*.12,s.p.z+q.z*grow);var z=q.s*(.35+.65*grow);q.o.scale.set(z,z,z);q.o.rotation.set(camera.rotation.x,camera.rotation.y,q.w+s.t*.08*(k%2?1:-1),'YXZ')}
  var d=camera.position.distanceTo(s.p);if(d<s.r)fog=Math.max(fog,clamp((s.r-d)/1.5,0,1)*fade);
  if(s.t>13){s.puffs.forEach(function(q){scene.remove(q.o)});smokes.splice(i,1)}}
 $('fogv').style.opacity=fog*.92;
}
function clearNades(){nades.forEach(function(g){scene.remove(g.o)});nades.length=0;smokes.forEach(function(s){s.puffs.forEach(function(q){scene.remove(q.o)})});smokes.length=0;booms.forEach(function(q){scene.remove(q.o)});booms.length=0;renderer.point.k=0;$('fogv').style.opacity=0}
function stepBooms(dt){
 for(var i=booms.length-1;i>=0;i--){var q=booms[i];q.t+=dt;var k=q.t/q.d;if(k>=1){scene.remove(q.o);booms.splice(i,1);continue}var z=q.s*(.3+Math.sqrt(k));q.o.scale.set(z,z,z);q.o.material.opacity=(1-k)*.9}
 if(renderer.point.k>0)renderer.point.k=Math.max(0,renderer.point.k-dt*9);
}
function lightAt(p,k,r){var l=renderer.point;l.x=p.x;l.y=p.y+.3;l.z=p.z;l.k=k;l.r=r}

/* ---------- viewmodel ---------- */
var vScene=new T.Scene(),vCam=new T.PerspectiveCamera(60,1,.01,10),vm=new T.Group();
vScene.add(new T.HemisphereLight(0xffffff,0x665544,1));var vl=new T.DirectionalLight(0xffeecc,.8);vl.position.set(1,2,1);vScene.add(vl);vScene.add(vm);
var flash=mesh(new T.PlaneGeometry(.24,.24),new T.MeshBasicMaterial({color:0xffc04a,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),0,0,0,vScene);flash.visible=false;

/* ---------- pertandingan ---------- */
var mode='lobby',paused=false,buyOpen=false,M=null,P=null,bots=[],keys={},fire=false,aim=false,semiDone=false,leanT=0,joy={x:0,y:0},locked=false;
var DIFF={mudah:{acc:.34,dmg:8,react:.7},normal:{acc:.5,dmg:11,react:.4},sulit:{acc:.66,dmg:14,react:.22}};
var NAMES=['Bima','Sari','Jaka','Dewi','Raka','Putri','Gilang','Ayu','Bayu','Nanda'];
var isRounds=function(){return M.mode!=='dm'&&M.mode!=='wave'};
function startMatch(){
 if(S.mode==='br'&&!MAPS[S.map].br)S.map=MAPS.findIndex(function(m){return m.br});
 hideEmoteRing();audio();buildMap(S.map);applyWeather();autoFull();
 M={mode:S.mode,us:0,them:0,round:0,kills:0,deaths:0,heads:0,cash:S.mode==='duel'?5000:4500,armor:S.armor>0,done:false,spec:0};
 if(M.armor){S.armor--;save()}
 if(M.mode==='rank'){M.diff=rankDiff();S.pending=true;save()}
 P=null;mode='game';paused=false;keys={};$('lobby').hidden=true;$('hud').hidden=false;$('touch').hidden=false;document.body.classList.toggle('pc',!touch);$('feed').innerHTML='';
 applyHud();
 if(S.mode==='br'){paused=true;$('hud').hidden=true;$('touch').hidden=true;dropPicker(function(pt){M.drop=pt;paused=false;$('hud').hidden=false;$('touch').hidden=false;newRound()});return}
 newRound();
}
function clearBots(){bots.forEach(function(b){scene.remove(b.a.g);scene.remove(b.a.blob)});bots=[]}
function newPlayer(){
 var keep=P&&P.hp>0?P:null,old=P,inv,am={};
 if(M.mode==='br')inv=['p9','knife'];else if(M.mode==='pisau')inv=['knife'];else if(M.mode==='sniper')inv=keep?keep.inv.slice():['sn','knife'];
 else if(keep)inv=keep.inv.slice();else inv=[isSide(S.primary)?'ar':S.primary,isSide(S.primary)?S.primary:'p9','knife'];
 inv.forEach(function(id){am[id]={mag:WEAPONS[id].mag,res:WEAPONS[id].res}});
 P={pos:M.mode==='br'?new V(M.drop.x,46,M.drop.z):new V(M.mode==='duel'?0:rnd(-2,2),0,H-11),vy:0,yaw:0,pitch:0,hp:100,ap:keep?keep.ap:(M.armor?100:0),inv:inv,cur:0,ammo:am,cd:0,rel:0,kick:0,step:0,lean:0,dead:0,crouch:false,cr:0,optic:keep?keep.optic:'none',optics:keep?keep.optics:{none:1},nade:keep?keep.nade:(M.mode==='pisau'||M.mode==='br'?{he:0,smoke:0}:{he:1,smoke:1}),throwT:0,insp:0,draw:1,swx:0,swy:0,lyaw:0,lpit:0,land:0};
 P.home=P.pos.clone();if(M.mode==='br')P.chute=true;equip(0);
}
function newRound(){
 stopEmote();closeWheel();clearBots();clearFx();clearNades();M.round++;clearLoot();hideZone();M.time=M.mode==='dm'?360:M.mode==='br'?900:210;M.over=0;M.buy=M.mode==='br'?0:15;M.spec=0;
 newPlayer();
 var duel=M.mode==='duel',ranked=M.mode==='rank',allies=duel||M.mode==='br'?0:ranked?4:clamp(S.allies|0,0,9),foes=duel?1:ranked?5:M.mode==='wave'?Math.min(16,Math.max(1,Math.round(S.foes*.4))+M.round):clamp(S.foes|0,1,12),i;
 var nm=function(i,o){return NAMES[(i+o)%10]+(i>=10?' 2':'')};
 for(i=0;i<allies;i++)spawn(1,[[-9,-5,5,9,13][i%5],H-12.5-((i/5)|0)*2.5],'Ally '+nm(i,0));
 for(i=0;i<foes;i++)spawn(0,M.mode==='br'?brSpot():[foes===1?0:-14+(i%6)*5.6,-(H-10)+((i/6)|0)*2.5],'Enemy '+nm(i,3));
 say(M.mode==='br'?'DROP! Steer toward your landing spot':(M.mode==='wave'?'Wave ':'Round ')+M.round);
 if(M.mode==='br'){startBR();lock()}else if(M.mode!=='pisau')openBuy();else lock();
 hud();
}
function spawn(team,p,name){
 var w=M.mode==='pisau'?'knife':M.mode==='sniper'?['sn','sn0','snx'][Math.random()*3|0]:['smg','ar','ar','sg','sn0','dmr','lmg','lebah','ar'][Math.random()*9|0];
 var a=soldier(team,w),b={a:a,team:team,name:name,w:w,home:p};a.g.position.set(p[0],0,p[1]);revive(b);
 scene.add(a.g);scene.add(a.blob);bots.push(b);
}
function revive(b){
 b.hp=100;b.em=0;b.hurt=null;b.last=null;b.strafe=Math.random()<.5?1:-1;b.flip=0;b.stuck=0;b.flank=(Math.random()<.5?-1:1)*rnd(14,55);b.amp=0;b.cr=0;b.duck=0;b.th=0;b.kick=0;b.rel=0;b.shots=0;b.nade=Math.random()<.45?1:0;b.pitch=0;b.t=rnd(0,9);b.path=[];b.think=rnd(0,.5);b.seen=0;b.cd=rnd(.3,1);b.target=null;b.walk=0;b.rag=null;b.dead=0;
 var p=b.a.g.position;b.vy=0;p.set(b.home[0],0,b.home[1]);push(p,.4,0);b.a.g.rotation.set(0,b.team?0:Math.PI,0);b.a._s=null;
 pose(b.a,0,0);draw(b.a);holdGun(b.a);b.a.m.gun.visible=true;b.a.blob.position.set(p.x+shadowDir.x*.85,.02,p.z+shadowDir.z*.85);b.a.blob.rotation.z=shadowDir.az;b.a.blob.scale.set(1,1.9,1);
}

/* ---------- Battle Royale orisinal FireGame ---------- */
var LOOT_W=['smg','ar','sg','dmr','lmg','sn0','lebah','asg','kobra'],ZONE_R=[66,46,30,16,6],ZONE_BY={name:'Zone',a:{g:{position:new V(0,0,0)}}},zoneRings=[],zoneEl=null;
function brSpot(){for(var i=0;i<60;i++){var x=rnd(-H+12,H-12),z=rnd(-H+12,H-12);if(!M.drop||Math.hypot(x-M.drop.x,z-M.drop.z)>24)return[x,z]}return[rnd(-H+12,H-12),-(H-12)]}
function clearLoot(){if(M&&M.loot)M.loot.forEach(function(l){world.remove(l.m)});if(M)M.loot=[]}
function hideZone(){zoneRings.forEach(function(r){scene.remove(r)});zoneRings=[];if(zoneEl){zoneEl.remove();zoneEl=null}}
function spawnLoot(){clearLoot();M.loot=[];var tries=0;while(M.loot.length<26&&tries<500){tries++;var x=rnd(-H+8,H-8),z=rnd(-H+8,H-8);if(boxes.some(function(b){return x>b.x0-1.4&&x<b.x1+1.4&&z>b.z0-1.4&&z<b.z1+1.4}))continue;
  var m=new T.Mesh(new T.BoxGeometry(.8,.55,.55),mat(0xffc400,{emissive:0xffa000,emissiveIntensity:.8,metalness:.3,roughness:.4}));m.position.set(x,.5,z);world.add(m);M.loot.push({m:m,x:x,z:z,t:rnd(0,6)})}}
function startBR(){
 hideZone();M.zone={cx:rnd(-18,18),cz:rnd(-18,18),r:ZONE_R[0],phase:0,timer:35,shrink:false,r0:ZONE_R[0],r1:ZONE_R[1],accP:0};
 var rm=new T.MeshBasicMaterial({color:0x35c6ff,transparent:true,opacity:.75,depthWrite:false});
 for(var i=0;i<6;i++){var r=new T.Mesh(new T.TorusGeometry(1,.006,5,128),rm);r.rotation.x=Math.PI/2;r.position.set(M.zone.cx,.15+i*.9,M.zone.cz);r.scale.set(M.zone.r,M.zone.r,M.zone.r);scene.add(r);zoneRings.push(r)}
 zoneEl=document.createElement('div');zoneEl.id='fg-zone';$('hud').appendChild(zoneEl);spawnLoot();
}
function lootGive(l){
 world.remove(l.m);M.loot.splice(M.loot.indexOf(l),1);var r=Math.random();
 if(r<.65){var id=LOOT_W[Math.random()*LOOT_W.length|0],w=WEAPONS[id];P.ammo[id]={mag:w.mag,res:w.res};if(P.inv.indexOf(id)<0){if(isSide(id)||P.inv[0]==='knife'||isSide(P.inv[0]))P.inv.unshift(id);else P.inv[0]=id}equip(P.inv.indexOf(id));say('Dapat '+w.n,2)}
 else if(r<.85){P.ap=Math.min(100,P.ap+40);say('Armor +40',2)}else{P.hp=Math.min(100,P.hp+35);say('Health +35',2)}
 tone(660,990,.12,.2);hud();
}
function brStep(dt){
 var z=M.zone;if(!z)return;ZONE_BY.a.g.position.set(z.cx,0,z.cz);
 if(!z.shrink){z.timer-=dt;if(z.timer<=0&&z.phase<4){z.shrink=true;z.timer=25;z.r0=z.r;z.r1=ZONE_R[z.phase+1];z.phase++;say('The zone is shrinking!',2.2);tone(300,200,.25,.25,'sawtooth')}}
 else{z.timer-=dt;var k=clamp(1-z.timer/25,0,1);z.r=z.r0+(z.r1-z.r0)*k;if(z.timer<=0){z.shrink=false;z.r=z.r1;z.timer=z.phase<4?30:9999}}
 zoneRings.forEach(function(r){r.scale.set(z.r,z.r,z.r)});
 var dp=Math.hypot(P.pos.x-z.cx,P.pos.z-z.cz);
 if(P.hp>0&&!P.chute&&dp>z.r){z.accP+=dt*(3+z.phase*3);if(z.accP>=1){var d=Math.floor(z.accP);z.accP-=d;hurt(d,'Zone')}}
 bots.forEach(function(b){if(b.hp<=0)return;var p=b.a.g.position;if(Math.hypot(p.x-z.cx,p.z-z.cz)>z.r){b.zacc=(b.zacc||0)+dt*(3+z.phase*3);b.zt=(b.zt||0)-dt;if(b.zt<=0){b.zt=2.5;goTo(b,z.cx+rnd(-6,6),z.cz+rnd(-6,6),0)}if(b.zacc>=1){var d2=Math.floor(b.zacc);b.zacc-=d2;damage(b,d2,ZONE_BY,false,new V(z.cx-p.x,0,z.cz-p.z).normalize())}}});
 if(M.loot&&!P.chute&&P.hp>0)for(var i=M.loot.length-1;i>=0;i--){var l=M.loot[i];l.t+=dt;l.m.rotation.y=l.t*1.5;l.m.position.y=.5+Math.sin(l.t*2.5)*.08;if(Math.abs(P.pos.x-l.x)<1.6&&Math.abs(P.pos.z-l.z)<1.6)lootGive(l)}
 if(zoneEl){zoneEl.textContent='ZONE '+(z.phase+1)+'/5 · '+Math.round(z.r)+' m · '+(dp>z.r?'OUTSIDE THE ZONE!':'distance '+Math.max(0,Math.round(dp-z.r))+' m')+' · '+(z.shrink?'shrinking '+Math.ceil(z.timer)+' s':z.phase<4?'next in '+Math.ceil(z.timer)+' s':'final zone')+' · enemies '+alive(0);zoneEl.className=dp>z.r?'out':''}
}
function dropPicker(cb){
 M.picking=true;var wrap=document.createElement('div');wrap.id='fg-drop';
 wrap.innerHTML='<div class="box"><h2>Drop Zone</h2><p class="dim">Tap the map to choose your landing spot. After landing, find gold crates for weapons.</p><canvas id="fg-drop-map" width="320" height="320"></canvas><div class="row"><button type="button" id="fg-drop-random">Random</button><button type="button" class="go" id="fg-drop-go">DROP</button><button type="button" id="fg-drop-cancel">Cancel</button></div></div>';
 document.body.appendChild(wrap);var cv=wrap.querySelector('#fg-drop-map'),cx=cv.getContext('2d'),pt={x:rnd(-H+14,H-14),z:rnd(-H+14,H-14)},S2=320/(H*2);
 function draw(){cx.clearRect(0,0,320,320);var gr=cx.createLinearGradient(0,0,320,320);gr.addColorStop(0,'#14304a');gr.addColorStop(1,'#1d4f55');cx.fillStyle=gr;cx.fillRect(0,0,320,320);cx.fillStyle='#4d6475';boxes.forEach(function(b){if((b.y0||0)>1)return;cx.fillRect((b.x0+H)*S2,(b.z0+H)*S2,Math.max(2,(b.x1-b.x0)*S2),Math.max(2,(b.z1-b.z0)*S2))});cx.strokeStyle='#ffc400';cx.lineWidth=3;cx.beginPath();cx.arc((pt.x+H)*S2,(pt.z+H)*S2,10,0,7);cx.stroke();cx.fillStyle='#ffc400';cx.beginPath();cx.arc((pt.x+H)*S2,(pt.z+H)*S2,3,0,7);cx.fill()}
 cv.onpointerdown=function(e){var r=cv.getBoundingClientRect();pt.x=clamp(((e.clientX-r.left)/r.width)*H*2-H,-H+8,H-8);pt.z=clamp(((e.clientY-r.top)/r.height)*H*2-H,-H+8,H-8);draw()};
 wrap.querySelector('#fg-drop-random').onclick=function(){pt.x=rnd(-H+14,H-14);pt.z=rnd(-H+14,H-14);draw()};
 wrap.querySelector('#fg-drop-go').onclick=function(){wrap.remove();M.picking=false;cb({x:pt.x,z:pt.z})};
 wrap.querySelector('#fg-drop-cancel').onclick=function(){wrap.remove();M.picking=false;mode='lobby';paused=false;$('pause').hidden=$('hud').hidden=$('touch').hidden=true;$('lobby').hidden=false;P=null;clearBots();show('home')};
 draw();
}

function say(t,d){$('msg').textContent=t;M.msgT=d||2}
function cur(){return P.inv[P.cur]}
var handCache={},armCache={};
function armFor(){var s=COS[myCos().shirt],k=s.id;return armCache[k]||(armCache[k]=merge([[lathe([[0,-.4],[.042,-.39],[.038,-.2],[.029,-.04],[.028,0],[0,.01]],10),s.st==='kaos'||s.st==='jersey'?0xc99670:s.c1,mx(0,0,0)],[lathe([[.031,-.075],[.033,-.035]],10),s.c2,mx(0,0,0)]]))}
function handGeoFor(side){
 var su=COS[myCos().shirt],hk=side+su.id;
 if(!handCache[hk]){var sk=0xc99670,gl=su.id==='s0'?0x20252a:su.st==='kaos'||su.st==='jersey'||su.st==='kotak'?sk:su.c2,l=[[bx(.03,.085,.07),gl,mx(side*.033,0,0)],[ball(.024),gl,mx(side*.03,-.04,.012)]];
  for(var i=0;i<4;i++){var y=.03-i*.024;
   l.push([bx(.052,.021,.022),gl,mx(side*.014,y,-.041)],[bx(.022,.02,.03),sk,mx(-side*.02,y,-.028,1,1,1,0,side*.35,0)],[ball(.011,7,6),sk,mx(-side*.026,y,-.012)])}
  l.push([bx(.022,.026,.06),sk,mx(-side*.022,.046,.004,1,1,1,.15,0,0)],[ball(.013,7,6),sk,mx(-side*.022,.05,-.03)]);
  handCache[hk]=merge(l)}
 return handCache[hk];
}
function armsFor(id){
 var M_=MODELS[id],two=id!=='knife';
 var armGeoV=armFor();
 function arm(side,f,y,dx,dy,dz){
  var x=side*(isSide(id)&&side<0?.012:0),grp=side<0?vm.userData.left:vm,h=new T.Mesh(handGeoFor(side),bodyMat);h.position.set(x,y,-f);grp.add(h);
  var fa=new T.Mesh(armGeoV,bodyMat);fa.position.set(x+side*.035,y-.03,-f+.035);fa.quaternion.setFromUnitVectors(DOWN,new V(dx,dy,dz).normalize());grp.add(fa);
 }
 arm(1,M_.grip[0],M_.grip[1],.42,-.55,.6);
 if(two)arm(-1,M_.fore[0],M_.fore[1],-.62,-.6,.42);else arm(-1,-.02,-.11,-.55,-.4,.45);
}
function opticOf(id){return P&&id===P.inv[0]&&!isSide(id)&&id!=='knife'?P.optic:'none'}
function zoomOf(id){var o=opticOf(id);return o!=='none'?OPTICS[o].fov:(WEAPONS[id].zoom||(MODELS[id].scope?30:55))}
function viewGun(){
 while(vm.children.length)vm.remove(vm.children[0]);
 var id=cur(),g=gun(id,skinOf(id),opticOf(id)),left=new T.Group();vm.add(g);vm.add(left);vm.userData={gun:g,left:left};armsFor(id);
}
function equip(i){
 P.cur=(i+P.inv.length)%P.inv.length;P.rel=0;P.cd=.35;aim=false;P.insp=0;P.draw=1;viewGun();
 hiss(.08,2000,.3,'bandpass');hud();
}
function reload(){var id=cur(),a=P.ammo[id],w=WEAPONS[id];if(P.rel>0||!w.mag||a.mag>=w.mag||a.res<=0)return;P.rel=w.rel;aim=false;P.insp=0;sReload(w.rel)}
/* posisi mata, ikut bergeser saat mengintip */
function eye(){var k=P.lean*.62,o=new V(P.pos.x,P.pos.y+1.62-P.cr*.6-Math.abs(P.lean)*.07,P.pos.z);
 if(k){var d=new V(Math.cos(P.yaw)*Math.sign(k),0,-Math.sin(P.yaw)*Math.sign(k)),m=Math.min(Math.abs(k),Math.max(0,rayWorld(o,d)-.2));o.addScaledVector(d,m)}return o}
var sdir=new V(),sEul=new T.Euler();
function shoot(){
 var id=cur(),w=WEAPONS[id],a=P.ammo[id];
 if(w.mag&&a.mag<=0){tone(200,150,.05,.2);P.cd=.25;reload();return}
 P.cd=w.rate;P.kick=1;P.insp=0;if(w.mag){var mz=eye(),fw=new V(0,0,-1).applyEuler(sEul.set(P.pitch,P.yaw,0,'YXZ'));lightAt(mz.addScaledVector(fw,1.2),1.6,7)}
 if(!w.mag)hiss(.18,1200,.4,'bandpass');else{a.mag--;sShot(id,.8);flash.visible=true;M.flashT=.05}
 if(w.mag)bots.forEach(function(e){if(!e.team&&e.hp>0&&!e.target&&e.a.g.position.distanceTo(P.pos)<34){e.last={x:P.pos.x,z:P.pos.z};e.path=[]}});
 var o=(tps&&tps.on)?camera.position.clone():eye(),moving=(keys.w||keys.a||keys.s||keys.d||joy.x||joy.y)?1:0;
 var sp=w.spread*(moving?1.8:1)*(P.pos.y>floorAt(P.pos)+.05?2:1);
 if(aim)sp*=w.zoom?.03:.45;if(P.cr>.5)sp*=.65;
 var hit=false,head=false,killed=false;
 for(var i=0;i<(w.pel||1);i++){
  var d=sdir.set(rnd(-sp,sp),rnd(-sp,sp),-1).normalize().applyEuler(sEul.set(P.pitch,P.yaw,0,'YXZ'));
  var far=w.mag?rayWorld(o,d):Math.min(2.4,rayWorld(o,d)),victim=null,isHead=false;
  for(var n=0;n<bots.length;n++){var b=bots[n];if(b.hp<=0||b.team===1)continue;var p=b.a.g.position;
   var dr=b.cr*.45-p.y,th=rayBox(o,d,p.x-.16,p.x+.16,1.52-dr,1.84-dr,p.z-.16,p.z+.16),tb=rayBox(o,d,p.x-.33,p.x+.33,p.y,1.52-dr,p.z-.27,p.z+.27);
   if(th!==null&&th<far){far=th;victim=b;isHead=true}if(tb!==null&&tb<far){far=tb;victim=b;isHead=false}}
  var end=o.clone().addScaledVector(d,far);
  if(w.mag&&i<3){var st=o.clone().addScaledVector(d,.9);st.y-=.12;tracer(st,end,id==='rail'?0x2dffc4:evoTracer(id)||0xffd890)}
  if(victim){hit=true;head=head||isHead;sparks(end,0xd23b2b,5);
   var dmg=w.dmg*(isHead?3:1);if(id==='sg')dmg*=clamp(1.3-far/25,.3,1);
   if(victim.hp>0){damage(victim,dmg,null,isHead,d.clone());if(victim.hp<=0)killed=true}}
  else if(w.mag&&far<190)sparks(end,0xd9c29a,3);
 }
 if(hit){var h=$('hitm');h.style.color=killed?'#ff4a4a':head?'#ffd25a':'#fff';h.style.opacity=1;M.hitT=.18;tone(head?1500:900,head?1100:700,.06,.25)}
 P.pitch=clamp(P.pitch+w.rec*(aim?.6:1),-1.5,1.5);P.yaw+=rnd(-w.rec,w.rec)*.4;hud();
}
function feed(t){var d=document.createElement('div');d.textContent=t;$('feed').appendChild(d);setTimeout(function(){d.remove()},3500)}
/* by = null artinya pemain */
function damage(b,dmg,by,head,dir){
 b.hp-=dmg;if(b.hp<=0){b.th=0;b.a.m.nade.visible=false;b.a.m.gun.visible=true}if(b.hp>0){var hs=by?by.a.g.position:P.pos;b.hurt={x:hs.x,z:hs.z,y:hs.y,t:3};b.think=0;return}
 ragdoll(b,dir,head);b.dead=0;
 feed((by?by.name:'You')+' > '+b.name+(head?' (headshot)':''));
 if(!by){S.core+=head?2:1;evoKill(b);M.kills++;M.cash+=300;S.stat.kill++;S.coin+=50;if(head){S.stat.head++;M.heads++}save()}
 if(M.mode==='dm'){if(b.team)M.them++;else M.us++}
 hud();
}
function hurt(dmg,by){
 if(P.hp<=0)return;stopEmote();closeWheel();if(P.ap>0){var ab=Math.min(P.ap,dmg*.5);P.ap-=ab;dmg-=ab}
 P.hp=Math.max(0,P.hp-Math.round(dmg));$('dmg').style.opacity=.8;tone(130,60,.12,.35,'sawtooth');
 if(P.hp<=0){M.deaths++;fire=aim=false;leanT=0;P.dead=0;closeBuy();if(M.mode==='dm')M.them++;feed(by+' > You');say(M.mode==='dm'?'You were eliminated. Respawning soon':'You were eliminated. Spectating a teammate',3);sBody(.5)}
 hud();
}
var av=new V(),bv=new V(),wa=new V(),wb=new V();
function walkable(a,b){var wy=(a.y>1.8?3.45:0)+.5;wa.set(a.x,wy,a.z);wb.set(b.x,wy,b.z);if(!sees(wa,wb))return false;var dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1,ox=-dz/l*.38,oz=dx/l*.38;
 wa.set(a.x+ox,wy,a.z+oz);wb.set(b.x+ox,wy,b.z+oz);if(!sees(wa,wb))return false;wa.set(a.x-ox,wy,a.z-oz);wb.set(b.x-ox,wy,b.z-oz);return sees(wa,wb)}
function goTo(b,x,z,y){var p=b.a.g.position,t={x:clamp(x,-H+2,H-2),z:clamp(z,-H+2,H-2),y:y||0};
 if(p.y>.2&&p.y<3.3){ /* sedang di tangga: selesaikan dulu */
  var s=null,sd=1e9;stairs.forEach(function(q){var d=Math.hypot(p.x-q.a.x,p.z-q.a.z);if(d<sd){sd=d;s=q}});
  if(s){b.path=t.y>1.8?[{x:s.b.x,z:s.b.z,y:3.45,k:1},{x:s.c.x,z:s.c.z,y:3.45,k:1}]:[{x:s.a.x,z:s.a.z,y:0,k:1}];return}}
 b.path=path(p,t)}
/* tentukan tujuan baru: tidak pernah diam di tempat */
function plan(b,near){
 var p=b.a.g.position;
 if(b.hurt){goTo(b,b.hurt.x,b.hurt.z,b.hurt.y);return}
 if(b.last){goTo(b,b.last.x,b.last.z,b.last.y);b.last=null;return}
 if(p.y>1.8){var u=null;ups.forEach(function(q){if(p.x>q.x0-1&&p.x<q.x1+1&&p.z>q.z0-1&&p.z<q.z1+1)u=q});if(u&&Math.random()<.65){goTo(b,rnd(u.x0,u.x1),rnd(u.z0,u.z1),3.45);return}}
 else if(ups.length&&Math.random()<.22){ /* naik ke lantai atas terdekat */
  var c=ups.filter(function(q){return Math.hypot(q.x-p.x,q.z-p.z)<34});if(c.length){var v=c[Math.random()*c.length|0];goTo(b,v.x,v.z,3.45);return}}
 if(near&&Math.random()<.6){ /* mendekat, kadang memutar lewat samping */
  if(near.y>1.8)goTo(b,near.x,near.z,near.y);else if(Math.abs(p.z-near.z)>22&&Math.random()<.65)goTo(b,b.flank+rnd(-5,5),(p.z+near.z)/2+rnd(-6,6));else goTo(b,near.x+rnd(-7,7),near.z+rnd(-7,7))}
 else goTo(b,p.x+rnd(-18,18),p.z+rnd(-18,18)+(b.team?-7:7));
}
function botAI(b,dt){
 var a=b.a,p=a.g.position;
 if(b.hp<=0){stepRag(b,dt);if(M.mode==='dm'){b.dead+=dt;if(b.dead>4)revive(b)}return}
 var D=M.diff||DIFF[S.diff],from=av.set(p.x,p.y+1.6,p.z),sniper=!!WEAPONS[b.w].zoom,melee=b.w==='knife';
 b.think-=dt;b.cd-=dt;b.flip-=dt;b.t+=dt;b.kick=Math.max(0,b.kick-dt*7);b.duck-=dt;b.cr+=((b.duck>0?1:0)-b.cr)*Math.min(1,dt*9);
 if(b.th>0){var was=b.th;b.th+=dt/.95;if(was<.62&&b.th>=.62)spawnNade(b.thk,new V(p.x-Math.sin(a.g.rotation.y)*.6,p.y+1.8,p.z-Math.cos(a.g.rotation.y)*.6),b.thv,b);if(b.th>=1)b.th=0}if(b.rel>0){b.rel+=dt/2.2;if(b.rel>=1)b.rel=0}if(b.hurt&&(b.hurt.t-=dt)<=0)b.hurt=null;
 if(b.think<=0){b.think=rnd(.2,.4);
  var best=null,bd=1e9,near=null,nd=1e9;
  var consider=function(x,y,z,who){bv.set(x,y,z);var d=bv.distanceTo(from);if(d<nd){nd=d;near={x:x,z:z,y:y>3?3.45:0}}if(d<(sniper?95:62)&&d<bd&&sees(from,bv)){bd=d;best={b:who}}};
  for(var i=0;i<bots.length;i++){var o=bots[i];if(o.team!==b.team&&o.hp>0)consider(o.a.g.position.x,o.a.g.position.y+1.4,o.a.g.position.z,o)}
  if(!b.team&&P.hp>0){var e=eye();consider(e.x,e.y,e.z,null)}
  if(!best){if(b.target){var q=b.target.b?b.target.b.a.g.position:P.pos;b.last={x:q.x,z:q.z,y:q.y};b.path=[]}b.seen=0}
  b.target=best;b.near=near;
 }
 var mvx=0,mvz=0,speed=0,fx=0,fz=0,facing=false,t=b.target;
 if(t&&(t.b?t.b.hp<=0:P.hp<=0)){t=b.target=null}
 if(t){
  var tv=t.b?new V(t.b.a.g.position.x,t.b.a.g.position.y+1.4,t.b.a.g.position.z):eye();fx=tv.x;fz=tv.z;facing=true;b.seen+=dt;
  var dx=tv.x-p.x,dz=tv.z-p.z,dist=Math.hypot(dx,dz)||1;dx/=dist;dz/=dist;
  /* gerak menyamping sambil maju atau mundur sesuai jenis senjata */
  if(b.flip<=0){b.flip=rnd(.35,1.1);b.strafe=Math.random()<.12?0:-b.strafe||(Math.random()<.5?1:-1);if(!melee&&Math.random()<.2)b.duck=rnd(.6,1.6)}
  var want=melee?0:sniper?30:b.w==='sg'?7:14,adv=dist>want+4?1:dist<want-5||b.hp<35?-.8:0;
  if(melee){mvx=dx+-dz*b.strafe*.35;mvz=dz+dx*b.strafe*.35;speed=5}
  else{mvx=-dz*b.strafe+dx*adv*.7;mvz=dx*b.strafe+dz*adv*.7;speed=sniper?2.4:3.4}
  b.pitch=Math.atan2(tv.y-p.y-1.35,dist);
  if(b.nade&&!melee&&b.seen>.5&&dist>11&&dist<26&&Math.random()<dt*.25){b.nade=0;b.th=.001;b.thk=Math.random()<.65?'he':'smoke';b.thv=new V(dx*dist*.62,5.5,dz*dist*.62)}
  if(b.seen>D.react&&b.cd<=0&&!b.rel&&!b.th&&(!melee||dist<=1.9)){
   b.cd=sniper?rnd(1.2,2):b.w==='sg'?rnd(.8,1.2):rnd(.16,.55);
   if(!sees(from,tv)){b.target=null;return}
   b.kick=1;if(!melee&&++b.shots>=(sniper?5:24)){b.shots=0;b.rel=.001}
   if(melee)hiss(.15,1200,.2,'bandpass');else sShot(b.w,clamp(1-p.distanceTo(P.pos)/65,0,.4),p);
   var ok=Math.random()<(melee?.85:D.acc*clamp(1.35-dist/55,.25,1));
   if(!melee){var end=tv.clone();if(!ok)end.set(end.x+rnd(-1.2,1.2),end.y+rnd(-.6,.8),end.z+rnd(-1.2,1.2));end.y-=.2;tracer(new V(p.x,p.y+1.3,p.z),end,0xffb060)}
   if(ok){var dm=(sniper?4:melee?3.5:b.w==='sg'?1.8:1)*D.dmg;
    if(t.b)damage(t.b,sniper?90:melee?45:D.dmg+5,b,false,new V(tv.x-p.x,0,tv.z-p.z).normalize());else hurt(dm*rnd(.8,1.3),b.name)}
  }
 }else{
  if(!b.path.length)plan(b,b.near);
  while(b.path.length>1&&!b.path[0].k&&!b.path[1].k&&walkable(p,b.path[1]))b.path.shift();
  var n=b.path[0];
  if(n){var ex=n.x-p.x,ez=n.z-p.z,d=Math.hypot(ex,ez);if(d<(n.k?.45:.6))b.path.shift();else{mvx=ex/d;mvz=ez/d;speed=melee?5:4.3;fx=n.x;fz=n.z;facing=true}}
  if(b.hurt){fx=b.hurt.x;fz=b.hurt.z;facing=true}
 }
 if(b.cr>.3)speed*=.45;
 var ml=Math.hypot(mvx,mvz),moving=ml>.05&&speed>0,ox=p.x,oz=p.z;
 if(moving){p.x+=mvx/ml*speed*dt;p.z+=mvz/ml*speed*dt}
 /* jaga jarak antar pasukan */
 for(var j=0;j<bots.length;j++){var m=bots[j];if(m===b||m.hp<=0)continue;var sx=p.x-m.a.g.position.x,sz=p.z-m.a.g.position.z,sd2=sx*sx+sz*sz;if(sd2<.7&&sd2>1e-4&&Math.abs(p.y-m.a.g.position.y)<2){var sl=Math.sqrt(sd2);p.x+=sx/sl*dt*2;p.z+=sz/sl*dt*2}}
 push(p,.35,p.y);var bf=floorAt(p);if(bf>=p.y-.02){p.y=bf;b.vy=0}else{b.vy-=17*dt;p.y=Math.max(bf,p.y+b.vy*dt)}
 if(moving&&Math.hypot(p.x-ox,p.z-oz)<speed*dt*.35){b.stuck+=dt;if(b.stuck>.3){b.stuck=0;b.strafe=-b.strafe;b.path=[];if(!t)goTo(b,p.x+rnd(-9,9),p.z+rnd(-9,9))}}else b.stuck=0;
 if(facing){var yaw=Math.atan2(-(fx-p.x),-(fz-p.z)),df=Math.atan2(Math.sin(yaw-a.g.rotation.y),Math.cos(yaw-a.g.rotation.y));a.g.rotation.y+=df*Math.min(1,dt*12)}
 if(moving){var before=Math.sin(b.walk);b.walk+=dt*speed*2.3;if(before*Math.sin(b.walk)<0){var far=p.distanceTo(P.pos);if(far<18)sStep((1-far/18)*.25,p)}}
 b.amp+=((moving?1:0)-b.amp)*Math.min(1,dt*9);if(!t)b.pitch*=.9;
 var yw=a.g.rotation.y;if(moving){var wx=mvx/ml,wz=mvz/ml,k3=Math.min(1,dt*10);b.dx=(b.dx||0)+(wx*Math.cos(yw)-wz*Math.sin(yw)-(b.dx||0))*k3;b.dz=(b.dz===undefined?-1:b.dz)+(wx*Math.sin(yw)+wz*Math.cos(yw)-(b.dz===undefined?-1:b.dz))*k3}
 pose(a,b.walk,b.amp,{dx:b.dx,dz:b.dz,kick:b.kick,rel:b.rel,pitch:b.pitch,t:b.t,cr:b.cr,th:b.th});draw(a);holdGun(a,b.pitch,b.rel);
 a.m.gun.visible=!b.th;a.m.nade.visible=b.th>0&&b.th<.62;if(a.m.nade.visible)a.m.nade.position.copy(a.j.haR);a.blob.position.set(p.x+shadowDir.x*.85,p.y+.02,p.z+shadowDir.z*.85);a.blob.rotation.z=shadowDir.az;a.blob.scale.set(1,1.9,1);
}
function explode(p,by){
 lightAt(p,7,18);var fm=new T.MeshBasicMaterial({color:0xffb347,transparent:true,blending:T.AdditiveBlending,depthWrite:false});var o=new T.Mesh(fireGeo,fm);o.position.set(p.x,p.y+.5,p.z);scene.add(o);booms.push({o:o,t:0,d:.4,s:2.6});
 sparks(p,0xffc04a,18);sparks(p,0x555555,14);
 var far=P?p.distanceTo(P.pos):99;hiss(.9,600,clamp(1.2-far/80,.08,1.2));tone(110,28,.6,clamp(.9-far/90,.05,.9),'sine');
 var src=new V(p.x,p.y+.5,p.z),mine=by===null,hitAny=false;
 bots.forEach(function(e){if(e.hp<=0||by&&e.team===by.team&&e!==by||mine&&e.team===1)return;var ep=e.a.g.position,d=Math.hypot(ep.x-p.x,ep.z-p.z);if(d>8||Math.abs(ep.y+1-p.y)>3.5||!sees(src,new V(ep.x,ep.y+1.2,ep.z)))return;
  damage(e,140*(1-d/9),by,false,new V(ep.x-p.x,0,ep.z-p.z).normalize().addScaledVector(new V(0,.01,0),1));if(e.hp<=0&&e.rag){e.rag.list.forEach(function(q){q.o.y-=.09;q.o.x-=(q.p.x-p.x)*.012;q.o.z-=(q.p.z-p.z)*.012})}hitAny=true});
 if(P&&P.hp>0){var d=Math.hypot(P.pos.x-p.x,P.pos.z-p.z);M.shake=clamp(1-d/18,0,1);if(d<8&&(mine||by&&!by.team)&&sees(src,eye()))hurt((mine?70:110)*(1-d/9),mine?'Own grenade':by.name)}
 if(mine&&hitAny){var h=$('hitm');h.style.color='#ffd25a';h.style.opacity=1;M.hitT=.2}
}
var THROW=.95,tg=new T.Group(),tR=new T.Group(),tL=new T.Group(),tNade=new T.Group(),tPin,tKey='';tg.add(tR);tg.add(tL);vScene.add(tg);tg.visible=false;
function buildThrow(){
 var k=myCos().shirt;if(k===tKey)return;tKey=k;[tR,tL,tNade].forEach(function(g){while(g.children.length)g.remove(g.children[0])});
 [[tR,1],[tL,-1]].forEach(function(s){var h=new T.Mesh(handGeoFor(s[1]),bodyMat);s[0].add(h);var f=new T.Mesh(armFor(),bodyMat);f.position.set(s[1]*.035,-.03,.035);f.quaternion.setFromUnitVectors(DOWN,new V(s[1]*.4,-.6,.55).normalize());s[0].add(f)});
 mesh(new T.SphereGeometry(.052,14,10),mat(0x3f5a2a,{metalness:.5,roughness:.4}),0,0,0,tNade).scale.set(1,1.25,1);
 cube(.04,.035,.04,mat(0x23272d,{metalness:.7}),0,.075,0,tNade);cube(.012,.09,.022,mat(0xb8c0c8,{metalness:.8}),.038,.04,0,tNade).rotation.z=.35;
 tPin=mesh(new T.TorusGeometry(.022,.005,6,16),mat(0xd8dee4,{metalness:.9,roughness:.2}),-.03,.085,0,tNade);
 tNade.position.set(-.025,.025,-.055);tR.add(tNade);
}
/* [t, x,y,z, rx,rz] tangan kanan lalu kiri */
var TR=[[0,.3,-.5,-.45,0,0],[.18,.09,-.15,-.5,.1,.1],[.34,.1,-.15,-.5,.1,.1],[.52,.3,-.03,-.34,.9,-.35],[.66,.03,.0,-.74,-.75,.25],[.8,-.08,-.2,-.68,-1.1,.5],[1,.15,-.55,-.5,-.6,.2]],
    TL=[[0,-.3,-.5,-.45,0,0],[.18,-.05,-.1,-.53,.2,-.2],[.27,-.05,-.1,-.53,.2,-.2],[.4,-.22,-.17,-.48,.1,-.5],[.62,-.3,-.24,-.5,0,-.4],[1,-.34,-.55,-.45,0,0]];
function animThrow(){
 var on=P.throwT>0&&P.hp>0;tg.visible=on;if(!on)return;buildThrow();
 var t=1-P.throwT/THROW,r=keyf(TR,t),l=keyf(TL,t),sx=camera.aspect<1?.55:1;
 tR.position.set(r[0]*sx,r[1],r[2]);tR.rotation.set(r[3],0,r[4]);tL.position.set(l[0]*sx,l[1],l[2]);tL.rotation.set(l[3],0,l[4]);
 tNade.visible=t<.64;tNade.children[0].material=mat(P.throwK==='he'?0x3f5a2a:0x8a96a0,{metalness:.5,roughness:.4});
 /* pin dicabut lalu ikut tangan kiri */
 tPin.visible=t<.27;
}
function throwNade(k){
 if(!P||P.hp<=0||paused||M.buy>0||M.over>0||!(P.nade[k]>0)||P.throwT>0)return;
 P.nade[k]--;P.throwT=THROW;fire=false;P.throwK=k;aim=false;P.insp=0;P.rel=0;hud();
}
function inspect(){if(P&&P.hp>0&&!paused&&P.rel<=0){aim=false;P.insp=.001}}

/* ---------- animasi tangan & senjata ---------- */
function ease(x){x=clamp(x,0,1);return x*x*(3-2*x)}
/* nilai halus dari daftar [waktu,v1,v2,...] */
function keyf(list,t){for(var i=1;i<list.length;i++)if(t<=list[i][0]){var a=list[i-1],b=list[i],k=ease((t-a[0])/(b[0]-a[0]||1));return a.map(function(v,n){return v+(b[n]-v)*k}).slice(1)}return list[list.length-1].slice(1)}
/* [t, x,y,z, rx,ry,rz] */
var INSPECT=[[0,0,0,0,0,0,0],[.14,-.11,.05,.04,.12,.95,-.5],[.38,-.12,.055,.04,.16,1.15,-.62],[.54,-.1,.07,.02,.38,-.25,.95],[.76,-.11,.065,.02,.44,-.45,1.15],[.88,-.05,.03,.02,.7,.1,.2],[1,0,0,0,0,0,0]];
var INSPECTK=[[0,0,0,0,0,0,0],[.18,-.1,.07,.05,.2,1.2,-.3],[.45,-.1,.07,.05,.2,1.35,-.4],[.7,-.08,.09,.05,6.48,.4,.3],[1,0,0,0,6.283,0,0]];
/* [t, tanganX,Y,Z, magY] */
var MAGSEQ=[[0,0,0,0,0],[.16,0,-.04,0,0],[.28,0,-.05,0,0],[.42,-.05,-.3,.08,-.26],[.54,-.09,-.42,.12,-.4],[.56,-.09,-.42,.12,-.3],[.72,0,-.07,0,-.02],[.78,0,-.03,0,0],[.86,.02,.07,.07,0],[.91,.02,.07,.16,0],[1,0,0,0,0]];
function animView(dt,w,md){
 var g=vm.userData.gun,left=vm.userData.left,mag=g.userData.mag,o={x:0,y:0,z:0,rx:0,ry:0,rz:0};
 left.position.set(0,0,0);left.visible=true;mag.position.set(0,0,0);
 if(P.rel>0){var t=1-P.rel/w.rel,id=cur(),tilt=ease(t/.15)*ease((1-t)/.12);
  o.rz=tilt*.35;o.rx=tilt*.28;o.ry=tilt*.7;o.y=tilt*.085;o.x=-tilt*.1;o.z=-tilt*.05;
  if(!md.mag){ /* shotgun & sejenis: isi peluru satu per satu */
   var n=5,k=(clamp((t-.12)/.72,0,.999)*n)%1,f=Math.sin(k*Math.PI);left.position.set(-.04*tilt,(-.26+.22*f)*tilt,(.16*f)*tilt);if(t>.86){var pu=Math.sin((t-.86)/.14*Math.PI);left.position.set(0,0,pu*.12)}}
  else{var v=keyf(MAGSEQ,t),reach=md.fore[0]-(md.parts[md.mag[0]].p[0][0]);
   var toMag=ease(t/.2)*ease((.8-t)/.1);left.position.set(v[0],v[1]-.05*toMag,v[2]+reach*toMag);mag.position.y=v[3];mag.visible=!(t>.5&&t<.58);
   if(t>.72&&t<.8)o.y+=Math.sin((t-.72)/.08*Math.PI)*.02;if(t>.86&&t<.96)o.z+=Math.sin((t-.86)/.1*Math.PI)*.04}
 }else mag.visible=true;
 if(P.insp>0){P.insp+=dt/(cur()==='knife'?2.6:3.6);if(P.insp>=1)P.insp=0;else{var q=keyf(cur()==='knife'?INSPECTK:INSPECT,P.insp);o.x+=q[0];o.y+=q[1];o.z+=q[2];o.rx+=q[3];o.ry+=q[4];o.rz+=q[5];if(cur()!=='knife'&&P.insp>.45&&P.insp<.82){var lf=ease((P.insp-.45)/.1)*ease((.82-P.insp)/.1);left.position.set(-.16*lf,-.3*lf,.05*lf)}}}
 if(P.throwT>0){var tt=1-P.throwT/THROW,env=ease(tt/.16)*ease((1-tt)/.18);o.y-=env*.55;o.rx-=env*.7;o.rz-=env*.3;left.visible=false}
 if(w.zoom&&P.cd>0&&P.rel<=0&&P.cd<w.rate*.75){var bt=Math.sin(Math.PI*clamp((w.rate*.75-P.cd)/(w.rate*.6),0,1));o.rz+=bt*.28;o.z+=bt*.05;o.rx+=bt*.08}
 return o;
}

function alive(team){var n=0;for(var i=0;i<bots.length;i++)if(bots[i].team===team&&bots[i].hp>0)n++;return n}
function endRound(won){
 M.over=4;if(won)M.us++;else M.them++;bots.forEach(function(b){if(b.hp>0&&b.team===(won?1:0)){b.em=['hormat','lambai','joget','tepuk','silat'][Math.random()*5|0];b.et=Math.random();b.th=0;b.a.m.nade.visible=false;b.a.m.gun.visible=false}});M.cash+=won?3000:1900;say(won?'ROUND WON':'ROUND LOST',4);sWin(won);hud();
}
function matchOver(){
 if(M.mode==='dm')return M.us>=30||M.them>=30||M.time<=0;
 if(M.mode==='wave')return M.them>0||M.us>=5;
 var need=M.mode==='duel'?5:M.mode==='rank'?4:3;return M.us>=need||M.them>=need;
}
function endMatch(){
 M.done=true;closeBuy();clearLoot();hideZone();
 var won=M.mode==='wave'?M.us>=5:M.us>M.them,coin=(won?600:200)+M.kills*20,gem=won?40:10;
 S.coin+=coin;S.gem+=gem;if(won)S.core+=5;S.stat.play++;if(won)S.stat.win++;S.lb=S.lb||{bw:0,bk:0,bp:0,cw:0,ck:0,cp:0};if(M.mode==='br'){S.lb.bp++;if(won)S.lb.bw++;S.lb.bk+=M.kills}else if(M.mode==='tim'){S.lb.cp++;if(won)S.lb.cw++;S.lb.ck+=M.kills}var rk='';if(M.mode==='rank'){S.pending=false;rk=' · '+applyRank(won,M.kills)}save();publishLB();sWin(won);
 paused=true;fire=false;unlock();$('ptitle').textContent=won?'VICTORY':'DEFEAT';
 $('pinfo').textContent=(rk?rk.slice(3)+' · ':'')+(M.mode==='br'?(won?'Last one standing · Placement #1':'Eliminated in zone phase '+((M.zone?M.zone.phase:0)+1)+' · Placement #'+(alive(0)+1)):M.mode==='wave'?'Waves cleared '+M.us+'/5':'Score '+M.us+' - '+M.them)+' · Kill '+M.kills+' · Headshot '+M.heads+' · Deaths '+M.deaths+' · Reward '+coin+' coins, '+gem+' gems';
 $('resume').hidden=true;$('pause').hidden=false;
}

/* ---------- toko dalam pertandingan (15 detik) ---------- */
function openBuy(){if(M.mode==='pisau')return;buyOpen=true;fire=false;keys={};unlock();$('buy').hidden=false;drawBuy()}
function closeBuy(){if(!buyOpen)return;buyOpen=false;$('buy').hidden=true;if(mode==='game'&&!paused)lock()}
function canBuy(){return mode==='game'&&!M.done&&M.mode!=='pisau'&&(M.buy>0||P.hp<=0&&M.mode==='dm')}
function tile(g,src,name,note,off,on,fn){
 var b=document.createElement('button');b.innerHTML='<img alt="" src="'+src+'"><b>'+name+'</b><span>'+note+'</span>';b.disabled=off;if(on)b.className='sel';
 b.onclick=function(){fn();sUI();hud();drawBuy()};g.appendChild(b);
}
function drawBuy(){
 var g=$('bgrid'),top=$('buy').scrollTop;g.innerHTML='';$('bcash').textContent='Cash: $'+M.cash;
 function head(t){var h=document.createElement('h4');h.textContent=t;g.appendChild(h)}
 function weapon(id){
  var w=WEAPONS[id],have=P.inv.indexOf(id)>=0,cost=S.own.indexOf(id)>=0?0:w.cost;
  tile(g,pic('gun',id),w.n,have?(cur()===id?'Dipegang':'Owned'):cost?'$'+cost:'Gratis',!have&&M.cash<cost,cur()===id,function(){
   if(!have){M.cash-=cost;var side=P.inv.filter(isSide)[0]||'p9',prim=P.inv[0];
    if(M.mode==='sniper')P.inv=[id,'knife'];else if(isSide(id))P.inv=isSide(prim)||prim==='knife'?[id,'knife']:[prim,id,'knife'];else P.inv=[id,side,'knife'];P.ammo[id]={mag:w.mag,res:w.res}}
   equip(P.inv.indexOf(id))});
 }
 head('Sniper');['sn0','sn','snx'].forEach(weapon);
 if(M.mode!=='sniper'){head('Other weapons');['ar','dmr','lmg','smg','lebah','sg','asg','kobra','p9'].forEach(weapon);if(S.own.indexOf('rail')>=0)weapon('rail')}
 head('Scope (primary weapon)');
 var primary=P.inv[0],usable=!isSide(primary)&&primary!=='knife';
 Object.keys(OPTICS).forEach(function(id){
  var o=OPTICS[id],have=P.optics[id];
  tile(g,pic('optic',id),id==='none'?'Bawaan':o.n,!usable?'Needs a primary weapon':have?(P.optic===id?'Terpasang':'Pasang'):'$'+o.cost,!usable||!have&&M.cash<o.cost,usable&&P.optic===id,function(){
   if(!have){M.cash-=o.cost;P.optics[id]=1}P.optic=id;equip(0)});
 });
 head('Perlengkapan');
 [['he','Explosive Grenade',300],['smoke','Smoke Grenade',250]].forEach(function(n){tile(g,pic(n[0],''),n[1],P.nade[n[0]]>=3?'Full (3)':'$'+n[2]+' · punya '+P.nade[n[0]],P.nade[n[0]]>=3||M.cash<n[2],false,function(){M.cash-=n[2];P.nade[n[0]]++})});
 tile(g,pic('armor',''),'Vest',P.ap>=100?'Already full':'$650',P.ap>=100||M.cash<650,false,function(){M.cash-=650;P.ap=100});
 $('buy').scrollTop=top;
}

var vOff=new V(),zoomWas='',radarT=0,lastScore='';
function update(dt){
 reverbUpdate(dt);
 if(M.msgT>0){M.msgT-=dt;if(M.msgT<=0)$('msg').textContent=''}
 if(M.hitT>0){M.hitT-=dt;if(M.hitT<=0)$('hitm').style.opacity=0}
 if(M.flashT>0){M.flashT-=dt;if(M.flashT<=0)flash.visible=false}
 if(M.dmgA!==undefined||+$('dmg').style.opacity>0){$('dmg').style.opacity=Math.max(0,+$('dmg').style.opacity-dt*2)}
 var w=WEAPONS[cur()],live=P.hp>0,i;
 if(M.buy>0){
  var before=Math.ceil(M.buy);M.buy-=dt;var now=Math.ceil(M.buy);
  if(now!==before&&now<=3&&now>0)tone(660,660,.15,.25);
  if(now>0){$('msg').textContent='Perang dimulai dalam '+now;M.msgT=1;if(buyOpen)$('btime').textContent=now+' detik'}
  else{closeBuy();say('START!',1.5);tone(880,880,.35,.25)}
 }else if(M.over<=0){
  M.time-=dt;for(i=0;i<bots.length;i++)botAI(bots[i],dt);
  var us=alive(1)+(P.hp>0?1:0),them=alive(0);
  if(M.mode==='dm'){if(matchOver()){endMatch();return}}
  else if(M.mode==='wave'){
   if(!them){M.us++;M.cash+=1500;if(M.us>=5){endMatch();return}M.over=3;say('WAVE CLEARED',3);sWin(true)}
   else if(!us||M.time<=0){M.them=1;endMatch();return}
  }else if(M.mode==='br'){brStep(dt);if(!them){M.us=1;endMatch();return}if(!us){M.them=1;endMatch();return}if(M.time<=0){M.them=1;endMatch();return}}else if(!them)endRound(true);else if(!us)endRound(false);else if(M.time<=0)endRound(us>them);
 }else{
  M.over-=dt;for(i=0;i<bots.length;i++){var eb=bots[i];if(eb.hp<=0)stepRag(eb,dt);else if(eb.em){eb.et+=dt;pose(eb.a,0,0,{em:eb.em,et:eb.et});draw(eb.a)}}
  if(M.over<=0){if(matchOver()){endMatch();return}newRound();return}
 }
 if(P&&P.hp>0){var stL=1-Math.exp(-dt*26),ay=(P.dyaw||0)*stL,ap=(P.dpitch||0)*stL;P.yaw+=ay;P.dyaw=(P.dyaw||0)-ay;P.pitch=clamp(P.pitch+ap,-1.5,1.5);P.dpitch=(P.dpitch||0)-ap}
 live=P.hp>0;
 $('bBuy').hidden=!canBuy();$('bSpec').hidden=live;
 if(live){
  var stepX=P.pos.x,stepZ=P.pos.z;
  var mX=(keys.d?1:0)-(keys.a?1:0)+joy.x,mZ=(keys.s?1:0)-(keys.w?1:0)+joy.y,L=Math.hypot(mX,mZ);if(L>1){mX/=L;mZ/=L}
  var duck=P.crouch||keys.z||keys.control;P.cr+=((duck?1:0)-P.cr)*Math.min(1,dt*10);
  var walk=duck||keys.shift||aim||leanT||keys.q||keys.e,run_=sprint&&!walk&&mZ<-.3,speed=(duck?2.3:walk?2.6:(cur()==='knife'?6.4:5.2))*(run_?1.28:1);if(walk&&sprint){sprint=false;$('bRun').classList.remove('on')}
  var c=Math.cos(P.yaw),s=Math.sin(P.yaw);var tvx=(mX*c+mZ*s)*speed,tvz=(-mX*s+mZ*c)*speed,ak=1-Math.exp(-dt*(L?13:20));P.mvx=(P.mvx||0)+(tvx-(P.mvx||0))*ak;P.mvz=(P.mvz||0)+(tvz-(P.mvz||0))*ak;P.pos.x+=P.mvx*dt;P.pos.z+=P.mvz*dt;
  if(M.buy>0){P.pos.x=clamp(P.pos.x,P.home.x-6,P.home.x+6);P.pos.z=clamp(P.pos.z,P.home.z-4,P.home.z+3)}
  push(P.pos,.38,P.pos.y);
  var fl=floorAt(P.pos),ground=P.pos.y<=fl+.02;
  if(keys[' ']&&ground){P.crouch=false;$('bCrouch').classList.remove('on');P.vy=6.4;ground=false;sStep(.3)}
  P.vy-=17*dt;if(P.chute&&P.vy<-7)P.vy=-7;P.pos.y+=P.vy*dt;
  if(P.pos.y<=fl){if(P.vy<-3)P.land=Math.min(1,-P.vy/8);if(P.vy<-6)sStep(.5,P.pos,'land');P.pos.y=fl;P.vy=0;ground=true;if(P.chute){P.chute=false;say('Mendarat! Cari peti emas.',2.2)}}
  var stepDist=Math.hypot(P.pos.x-stepX,P.pos.z-stepZ);if(ground&&L>.1&&stepDist>.0005){var stride=duck?1.35:walk?1.6:2.1;P.step+=stepDist;if(P.step>=stride){P.step%=stride;sStep(duck?.045:walk?.085:.3)}}else if(L<.1)P.step=0;
  P.draw=Math.max(0,P.draw-dt*3);if(P.throwT>0){var was=P.throwT;P.throwT-=dt;if(was>THROW*.36&&P.throwT<=THROW*.36){hiss(.25,900,.35,'bandpass');var f=new V(0,0,-1).applyEuler(sEul.set(P.pitch,P.yaw,0,'YXZ'));spawnNade(P.throwK,eye().addScaledVector(f,.5),new V(f.x*19,f.y*19+3.2,f.z*19),null)}}
  var want=(keys.e?1:0)-(keys.q?1:0)||leanT;P.lean+=(want-P.lean)*Math.min(1,dt*12);if(Math.abs(P.lean)<.01&&!want)P.lean=0;
  P.cd-=dt;
  if(P.rel>0){P.rel-=dt;if(P.rel<=0){var am=P.ammo[cur()],take=Math.min(WEAPONS[cur()].mag-am.mag,am.res);am.mag+=take;am.res-=take;hud()}}
  if(!fire)semiDone=false;
  if(fire&&P.cd<=0&&P.rel<=0&&P.throwT<=0&&M.over<=0&&M.buy<=0&&(w.auto||!semiDone)){semiDone=true;shoot()}
  w=WEAPONS[cur()];
  camera.position.copy(eye());camera.rotation.set(P.pitch,P.yaw,-P.lean*.17);
  var bob=(L>.2&&ground)?Math.sin(performance.now()/90)*.008:0;
  P.kick=Math.max(0,P.kick-dt*7);
  var op=opticOf(cur()),md=MODELS[cur()],sightY=op==='dot'||op==='holo'?md.sight:md.sight||.1,narrow=camera.aspect<1;
  if(P.insp>0&&(aim||fire))P.insp=0;
  var tx=aim?0:(narrow?.08:.15),ty=aim?-sightY-.006:(narrow?-.2:-.165),dip=P.rel>0?Math.sin(Math.PI*(1-P.rel/w.rel)):0;
  vm.position.sub(vOff);vm.position.set(vm.position.x+(tx-vm.position.x)*Math.min(1,dt*14),vm.position.y+(ty-vm.position.y)*Math.min(1,dt*14)+(aim?0:bob)-dip*.03,(aim?-.76:-.64)+P.kick*.07-(cur()==='knife'?P.kick*.3:0));
  vm.rotation.set(aim?P.kick*.05:P.kick*.12,cur()==='knife'?P.kick*.9:(aim?0:.06),-P.lean*.12);
  var an=animView(dt,w,md),dyaw=Math.atan2(Math.sin(P.yaw-P.lyaw),Math.cos(P.yaw-P.lyaw)),k4=Math.min(1,dt*9),am=aim?.25:1;P.lyaw=P.yaw;
  P.swx+=(clamp(dyaw*1.4,-.06,.06)-P.swx)*k4;P.swy+=(clamp(-(P.pitch-P.lpit)*1.4,-.05,.05)-P.swy)*k4;P.lpit=P.pitch;P.land=Math.max(0,P.land-dt*4);
  var bx2=(L>.2&&ground&&!aim)?Math.sin(performance.now()/180)*.008:0,br=Math.sin(performance.now()/700)*.003,dr=ease(P.draw);
  vOff.set(an.x+(P.swx+bx2)*am,an.y+(P.swy+br-Math.sin(P.land*Math.PI)*.04)*am-dr*.28,an.z);vm.position.add(vOff);
  animThrow();vm.rotation.x+=an.rx-dr*.8+P.swy*am;vm.rotation.y+=an.ry+P.swx*1.6*am;vm.rotation.z+=an.rz+P.swx*am;
  flash.position.set(vm.position.x,vm.position.y+.02,vm.position.z-md.muz);flash.rotation.z=Math.random()*6;
  $('spec').textContent='';
 }else{
  tg.visible=false;
  P.dead+=dt;
  if(M.mode==='dm'&&P.dead>4){P=null;newPlayer();say('You respawned',1.5);closeBuy();return}
  var mates=bots.filter(function(b){return b.team&&b.hp>0});
  if(mates.length){
   var m=mates[M.spec%mates.length],p=m.a.g.position,y=m.a.g.rotation.y,head=new V(p.x,p.y+1.75,p.z),back=new V(Math.sin(y)*2.8+Math.cos(y)*.6,.8,Math.cos(y)*2.8-Math.sin(y)*.6),len=back.length();back.divideScalar(len);
   len=Math.min(len,rayWorld(head,back)-.25);
   var goal=head.clone().addScaledVector(back,Math.max(.4,len));if(P.specName!==m.name){camera.position.copy(goal);P.specName=m.name}else camera.position.x+=(goal.x-camera.position.x)*Math.min(1,dt*8),camera.position.y+=(goal.y-camera.position.y)*Math.min(1,dt*8),camera.position.z+=(goal.z-camera.position.z)*Math.min(1,dt*8);
   camera.rotation.set(-.18,y,0);$('spec').textContent='Spectating '+m.name;
  }else{camera.position.set(0,32,22);camera.rotation.set(-1,0,0);$('spec').textContent=''}
 }
 var inTps=live?tpsUpdate(dt):(tpsOff(),false);
 emoteUpdate(dt);rainStep(dt);
 var zoom=aim&&live?zoomOf(cur()):75;
 if(Math.abs(camera.fov-zoom)>.3){camera.fov+=(zoom-camera.fov)*Math.min(1,dt*14);camera.updateProjectionMatrix()}
 var opn=live?opticOf(cur()):'none',scoped=!!(aim&&live&&cur()!=='knife'&&zoomOf(cur())<=40),sk=scoped?(opn!=='none'?opn:MODELS[cur()].scope||'x2'):'';
 if(sk!==zoomWas){zoomWas=sk;$('scope').hidden=!sk;$('scope').className=sk}
 var dot=aim&&live&&(opn==='dot'||opn==='holo')?opn:'';$('reticle').className=dot;
 vm.visible=live&&!scoped&&!emo;if(emo)tg.visible=false;$('cross').hidden=!live||!!w.zoom||!!dot;
 stepFx(dt);stepNades(dt);stepSmoke(dt);stepBooms(dt);
 if(M.shake>0){M.shake=Math.max(0,M.shake-dt*2.2);camera.rotation.z+=rnd(-.05,.05)*M.shake;camera.position.y+=rnd(-.08,.08)*M.shake}
 if(snow){snow.position.y-=dt*1.2;if(snow.position.y<-7)snow.position.y=0}
 var score=(M.mode==='wave'?'Wave '+M.round+'/5  |  '+alive(0)+' enemies':'ALLIES '+M.us+'  |  '+Math.max(0,Math.ceil(M.time))+'s  |  '+M.them+' ENEMY');
 if(score!==lastScore)$('score').textContent=lastScore=score;
 radarT-=dt;if(radarT<=0){radarT=.1;radar()}
}
function hud(){
 if(!P||!P.inv)return;var id=cur(),a=P.ammo[id],w=WEAPONS[id];
 var sl=$('fg-slots');if(!sl){sl=document.createElement('div');sl.id='fg-slots';$('hud').appendChild(sl)}
 sl.innerHTML='<div class="slotrow">'+P.inv.map(function(sid,si){var sw=WEAPONS[sid],sa=P.ammo[sid];return '<div class="slot'+(si===P.cur?' on':'')+(evoOf(skinOf(sid))?' evo':'')+'"><small>'+(si+1)+'</small><b>'+wpnIcons(sid)+'</b><span>'+(sw.mag&&sa?sa.mag+'/'+sa.res:'—')+'</span></div>'}).join('')+'</div><div class="hpbar"><em>'+Math.max(0,Math.round(P.hp))+' / 100</em><i style="width:'+clamp(P.hp,0,100)+'%"></i></div>';
 $('hp').innerHTML='+'+P.hp+(P.ap>0?'  '+ico('armor','sm')+Math.round(P.ap):'');
 $('ammo').innerHTML='<small>'+wpnIcons(id)+' '+ico('coin','sm')+M.cash+'</small>'+(w.mag&&a?a.mag+' / '+a.res:'—');
 $('bHe').querySelector('.cnt').textContent=P.nade.he;$('bSmoke').querySelector('.cnt').textContent=P.nade.smoke;
}
function radar(){
 var g=$('radar').getContext('2d');g.clearRect(0,0,220,220);g.save();g.translate(110,110);g.rotate(P.yaw);g.scale(2.3,2.3);g.translate(-P.pos.x,-P.pos.z);
 g.fillStyle='#8fa6b8';smokes.forEach(function(s){g.beginPath();g.arc(s.p.x,s.p.z,s.r,0,7);g.fill()});g.fillStyle='#4b5f70';boxes.forEach(function(b){if(b.y0>1)return;g.fillRect(b.x0,b.z0,b.x1-b.x0,b.z1-b.z0)});
 var e=eye();bots.forEach(function(b){if(b.hp<=0)return;var p=b.a.g.position;if(!b.team&&!sees(e,bv.set(p.x,p.y+1.5,p.z)))return;g.fillStyle=b.team?'#35c6c0':'#ff4a4a';g.beginPath();g.arc(p.x,p.z,1.1,0,7);g.fill()});
 if(M&&M.zone){g.strokeStyle='#35c6ff';g.lineWidth=1.2;g.beginPath();g.arc(M.zone.cx,M.zone.cz,M.zone.r,0,7);g.stroke()}
 g.restore();g.fillStyle='#fff';g.beginPath();g.moveTo(110,101);g.lineTo(117,118);g.lineTo(103,118);g.fill();
}
/* ---------- senjata evolusi, emote, dan gambar kartu 3D ---------- */
var EVO=[
 {id:'evo_ar',w:'ar',ic:'evo-ar',n:'Ember Dragon',em:'naga',style:'naga',d:'Horns, flame fins, and an ember burst on kills.'},
 {id:'evo_sn',w:'sn',ic:'evo-sn',n:'Thunder Hawk',em:'petir',style:'petir',d:'Wings, a lightning fork, and a flash on kills.'},
 {id:'evo_smg',w:'smg',ic:'evo-smg',n:'Neon Cobra',em:'kobra',style:'kobra',d:'Cobra hood, neon rings, and a venom burst.'}];
var EVOCOST=[5,10,20],EVOTXT=['Cat khusus','Glowing lights and colored bullets','New shape and a kill effect','Pulsing aura and a special emote'];
function evoIcon(skin){var e=evoOf(skin);return e?ico(e.ic)+' ':''}
var WCLASS={p9:'pistol',kobra:'pistol',smg:'smg',lebah:'smg',ar:'rifle',dmr:'sniper',sg:'shotgun',asg:'shotgun',sn:'sniper',sn0:'sniper',snx:'sniper',lmg:'lmg',rail:'rail',knife:'knife'};
function wIco(id,c){return '<img class="hi wic'+(c?' '+c:'')+'" src="assets/hud/w_'+(WCLASS[id]||'rifle')+'.png" alt="" draggable="false">'}
function wpnIcons(id){var e=evoOf(skinOf(id));return wIco(id)+(e?ico(e.ic,'sm'):'')}
function wpnLabel(id){var e=evoOf(skinOf(id));return (e?ico(e.ic)+' ':'')+WEAPONS[id].n}
function evoOf(skin){for(var i=0;i<EVO.length;i++)if(EVO[i].id===skin)return EVO[i];return null}
function evoLv(id){return S.evo[id]||0}
var evoMats={};
function evoMat(col){return evoMats[col]||(evoMats[col]=new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:1,roughness:.4}))}
function evoPulse(now){for(var k in evoMats)evoMats[k].emissiveIntensity=1+Math.sin(now/220)*.55}
/* hiasan 3D di senjata; depan = -Z, semua di samping/bawah supaya bidikan tidak tertutup */
function evoDress(g,id,skin,lv){
 var e=evoOf(skin),md=MODELS[id],col=SKINS[skin][2],by=0,far=0,back=0;
 MODELS[id].parts.forEach(function(q){(q.r?[[q.f0,q.y],[q.f1,q.y]]:q.p).forEach(function(v){if(v[0]>far){far=v[0];by=v[1]}back=Math.min(back,v[0])})});
 var glow=lv>=4?evoMat(col):mat(col,{emissive:col,emissiveIntensity:.9}),body=mat(SKINS[skin][1],{metalness:.6,roughness:.35});
 function add(geo,m,x,y,f,rx,ry,rz){var o=new T.Mesh(geo,m);o.position.set(x,y,-f);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o}
 function tri(a,b,h){var s=new T.Shape();s.moveTo(0,0);s.lineTo(a,0);s.lineTo(b,h);return new T.ExtrudeGeometry(s,{depth:.008,bevelEnabled:false})}
 var mid=far*.45,i,s;
 if(lv>=2)for(s=-1;s<=1;s+=2){add(new T.BoxGeometry(.006,.012,far*.5),glow,s*.036,by-.012,mid);add(new T.SphereGeometry(.011,8,6),glow,s*.038,by+.012,far*.2)}
 if(lv<3)return;
 for(s=-1;s<=1;s+=2){
  if(e.style==='naga'){
   add(new T.ConeGeometry(.018,.13,7),body,s*.035,by+.035,far-.1,.9,0,-s*.5);add(new T.ConeGeometry(.009,.06,7),glow,s*.062,by+.085,far-.17,.9,0,-s*.5);
   for(i=0;i<4;i++)add(tri(.07,-.01,.075-i*.01),i%2?glow:body,s*.04,by-.02,far*.62-i*.09,0,Math.PI/2,s*.55);
   add(new T.SphereGeometry(.016,8,6),glow,s*.04,by+.018,far-.09)}
  if(e.style==='petir'){
   for(i=0;i<3;i++)add(tri(.17,-.07,.05),i===1?glow:body,s*.045,by-.01-i*.028,far*.4-i*.05,0,Math.PI/2,s*.35);
   for(i=0;i<5;i++)add(new T.BoxGeometry(.008,.008,.09),glow,s*(.03+(i%2)*.012),by,far*.55+i*.075,0,(i%2?1:-1)*.35,0);
   add(new T.BoxGeometry(.012,.012,.14),glow,s*.035,by,far+.05)}
  if(e.style==='kobra'){
   add(new T.SphereGeometry(.05,10,8),body,s*.035,by,far-.09).scale.set(.35,1.5,1.1);
   add(new T.ConeGeometry(.008,.055,6),mat(0xf2f0e0),s*.016,by-.04,far-.02,Math.PI,0,0);add(new T.SphereGeometry(.012,8,6),glow,s*.053,by+.03,far-.08)}
 }
 if(e.style==='kobra')for(i=0;i<3;i++)add(new T.TorusGeometry(.03,.006,6,16),glow,0,by,far*.55+i*.07);
 if(lv>=4){for(i=0;i<3;i++)add(new T.TorusGeometry(.055-i*.008,.004,6,20),glow,0,by,far+.04+i*.05);
  for(i=0;i<7;i++)add(new T.SphereGeometry(.007,6,5),glow,(i%2?1:-1)*(.07+(i%3)*.012),by-.05+(i*37%11)/100,back+(far-back)*i/7)}
}
function curEvo(wid){var k=skinOf(wid),e=evoOf(k);return e?{e:e,lv:evoLv(k)||1,col:SKINS[k][2]}:null}
function evoTracer(wid){var v=curEvo(wid);return v&&v.lv>=2?parseInt(v.col.slice(1),16):null}
function evoKill(b){
 var v=curEvo(cur());if(!v||v.lv<3)return;var p=b.a.g.position,c=parseInt(v.col.slice(1),16),at=new V(p.x,p.y+1,p.z);
 sparks(at,c,v.lv>=4?26:14);sparks(at,0xffffff,6);lightAt(at,v.lv>=4?5:3,10);
 if(v.lv>=4){var m=new T.MeshBasicMaterial({color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),o=new T.Mesh(fireGeo,m);o.position.copy(at);scene.add(o);booms.push({o:o,t:0,d:.5,s:1.3})}
}

/* ---------- emote ---------- */
var EMOTES={
 hormat:{n:'Salute',price:150,cur:'c'},lambai:{n:'Wave',price:150,cur:'c'},tepuk:{n:'Applause',price:300,cur:'c'},joget:{n:'Dance',price:500,cur:'c'},
 pushup:{n:'Push Up',price:800,cur:'c'},silat:{n:'Silat Moves',price:100,cur:'g'},salto:{n:'Backflip',price:150,cur:'g'},
 naga:{n:'Dragon Dance',evo:'evo_ar',col:0xff6a14},petir:{n:'Call Lightning',evo:'evo_sn',col:0x5fd8ff},kobra:{n:'Cobra Sway',evo:'evo_smg',col:0x39ff88}};
function hasEmote(id){var e=EMOTES[id];if(!e)return false;return e.evo?evoLv(e.evo)>=4:(S.emoteOwn||[]).indexOf(id)>=0}
function ownedEmotes(){return Object.keys(EMOTES).filter(hasEmote)}
function emotePose(a,id,t){
 var j=a.j,i,s,c;
 j.pelvis.set(0,.95,0);j.chest.set(0,1.4,-.02);j.head.set(0,1.66,-.04);j.shL.set(-.2,1.43,-.01);j.shR.set(.2,1.43,-.01);j.hipL.set(-.1,.93,0);j.hipR.set(.1,.93,0);
 j.ftL.set(-.13,.07,0);j.ftR.set(.13,.07,0);j.haL.set(-.27,.9,-.02);j.haR.set(.27,.9,-.02);
 var up=function(x,y,z){[j.pelvis,j.chest,j.head,j.shL,j.shR,j.hipL,j.hipR,j.haL,j.haR].forEach(function(v){v.x+=x;v.y+=y;v.z+=z})};
 if(id==='hormat'){var k=ease(t/.4);j.haR.set(.27-.13*k,.9+.8*k,-.02-.13*k)}
 else if(id==='lambai'){j.haR.set(.4+Math.sin(t*9)*.13,1.82,-.08);j.head.x=Math.sin(t*3)*.03}
 else if(id==='tepuk'){var o=Math.abs(Math.sin(t*9))*.16+.025;j.haL.set(-o,1.32,-.34);j.haR.set(o,1.32,-.34);up(0,Math.abs(Math.sin(t*4.5))*.04,0)}
 else if(id==='joget'){var w=Math.sin(t*6);j.haR.set(.34,1.4+w*.34,-.22);j.haL.set(-.34,1.4-w*.34,-.22);up(w*.11,-Math.abs(Math.cos(t*6))*.08,0);j.chest.x-=w*.06;j.head.x-=w*.1;j.ftR.y+=Math.max(0,w)*.12;j.ftL.y+=Math.max(0,-w)*.12}
 else if(id==='pushup'){var h=.27+(Math.sin(t*4)+1)*.13;j.pelvis.set(0,h-.03,.25);j.chest.set(0,h+.05,-.18);j.head.set(0,h+.12,-.44);j.shL.set(-.2,h+.07,-.2);j.shR.set(.2,h+.07,-.2);j.hipL.set(-.1,h-.04,.27);j.hipR.set(.1,h-.04,.27);j.ftL.set(-.11,.09,1.06);j.ftR.set(.11,.09,1.06);j.haL.set(-.25,.05,-.24);j.haR.set(.25,.05,-.24)}
 else if(id==='silat'){var p=t*2.6;j.ftL.set(-.36,.07,-.14);j.ftR.set(.36,.07,.14);up(Math.sin(p*.5)*.12,-.17,0);j.haR.set(.12+Math.cos(p)*.36,1.14+Math.sin(p)*.34,-.42);j.haL.set(-.12-Math.cos(p+2)*.34,1.14-Math.sin(p+2)*.3,-.3)}
 else if(id==='salto'){var q=(t%1.9)/1.9,f=clamp((q-.2)/.6,0,1),low=Math.sin(Math.PI*clamp(q/.2,0,1))+Math.sin(Math.PI*clamp((q-.8)/.2,0,1));
  j.haL.set(-.3,1.3+f,-.2);j.haR.set(.3,1.3+f,-.2);up(0,-low*.22,0);
  if(f>0&&f<1){var an=ease(f)*Math.PI*2,cs=Math.cos(an),sn=Math.sin(an),lift=Math.sin(Math.PI*f)*.9,tuck=Math.sin(Math.PI*f);j.ftL.y+=tuck*.38;j.ftR.y+=tuck*.38;
   [j.pelvis,j.chest,j.head,j.shL,j.shR,j.hipL,j.hipR,j.haL,j.haR,j.ftL,j.ftR].forEach(function(v){var y=v.y-.95,z=v.z;v.y=.95+y*cs-z*sn+lift;v.z=y*sn+z*cs})}}
 else if(id==='naga'){var r=ease(t/.9);up(0,-(1-r)*.3+Math.sin(t*5)*.03*r,0);j.haL.set(-.22-.3*r,1+.85*r+Math.sin(t*7)*.08,-.1);j.haR.set(.22+.3*r,1+.85*r-Math.sin(t*7)*.08,-.1);j.ftL.x=-.24;j.ftR.x=.24}
 else if(id==='petir'){var r2=ease(t/.5);j.haR.set(.22,1+1.02*r2,-.14);j.haL.set(-.2,1.03,-.06);j.head.z+=.05*r2;j.ftL.set(-.22,.07,-.1);j.ftR.set(.2,.07,.08);up(0,-.04,0)}
 else if(id==='kobra'){var z=Math.sin(t*4);j.haR.set(.16+z*.2,1.3+Math.sin(t*8)*.14,-.4);j.haL.set(-.16+z*.2,1.3-Math.sin(t*8)*.14,-.4);up(z*.08,-.12,0);j.chest.x+=Math.sin(t*4+1)*.1;j.head.x+=Math.sin(t*4+2)*.16;j.ftL.x=-.24;j.ftR.x=.24}
 for(i=0;i<2;i++){s=i?1:-1;c=i?'R':'L';
  ik(j['hip'+c],j['ft'+c],.44,.43,id==='pushup'?0:s*.08,id==='pushup'?-1:0,id==='pushup'?0:-1,j['kn'+c]);
  ik(j['sh'+c],j['ha'+c],.29,.29,s*.8,-.5,id==='pushup'?.6:.2,j['el'+c])}
}
/* pasang senjata 3D penuh (dengan skin) pada karakter emote */
function emoteGun(a,wid){a.g.remove(a.m.gun);var g=gun(wid,skinOf(wid));a.m.gun=g;a.g.add(g);a.w=wid;a.knife=wid==='knife'}
function emoteActor(look,id,wid){
 var a=soldier(1,wid,look),e=EMOTES[id];if(e.evo){var v=evoOf(e.evo);emoteGun(a,v.w)}else emoteGun(a,wid);
 if(e.evo){a.fx=[];var m=new T.MeshBasicMaterial({color:e.col,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false});
  for(var i=0;i<22;i++){var o=new T.Mesh(sparkGeo,m);a.g.add(o);a.fx.push(o)}}
 return a;
}
function emoteStep(a,id,t,yaw){
 var e=EMOTES[id];pose(a,0,0,{em:id,et:t});draw(a);
 a.g.rotation.y=yaw+(id==='naga'?t*2.6:id==='petir'?Math.sin(t)*.2:0);
 a.m.gun.visible=!!e.evo&&id!=='kobra';if(e.evo)holdGun(a,id==='petir'?1.45:id==='naga'?.6:0,0);a.m.nade.visible=false;
 if(a.fx)a.fx.forEach(function(o,i){var k=(i/22+t*.45)%1,an=i*2.4+t*3,r=.55+.15*Math.sin(i),z=1.6+Math.sin(t*9+i)*.6;
  if(id==='petir'){var bolt=(t*3+i/22)%1;o.position.set(Math.sin(i*7+Math.floor(t*9))*.12+.22,3.4-bolt*1.4,-.14+Math.cos(i*5+Math.floor(t*9))*.12);o.scale.set(1,4,1)}
  else{o.position.set(Math.cos(an)*r,id==='kobra'?.1+k*1.9:k*2.3,Math.sin(an)*r);o.scale.set(z,z,z)}
  o.rotation.set(an,an*.7,0)});
}
var emo=null;
function startEmote(id){
 closeWheel();if(!P||P.hp<=0||P.throwT>0||!hasEmote(id))return;stopEmote();
 var a=emoteActor(myCos(),id,cur());a.g.position.set(P.pos.x,floorAt(P.pos),P.pos.z);scene.add(a.g);
 emo={a:a,id:id,t:0,yaw:P.yaw,pitch:P.pitch};fire=aim=false;P.pitch=-.12;tone(520,880,.18,.2);
}
function stopEmote(){if(!emo)return;scene.remove(emo.a.g);if(P){P.yaw=emo.yaw;P.pitch=emo.pitch}emo=null}

/* ---------- kamera orang ketiga ---------- */
var tps=null,tpsKey='',tpsWalk=0,tpsT=0;
function tpsWanted(){return S.set.view==='tps'&&mode==='game'&&P&&P.hp>0&&!emo&&!(M&&M.picking)&&!(aim&&zoomOf(cur())<55)}
function tpsOff(){if(tps&&tps.on){scene.remove(tps.g);scene.remove(tps.blob);tps.on=false}}
function tpsUpdate(dt){
 if(!tpsWanted()){tpsOff();return false}
 var key=JSON.stringify(myCos())+'|'+cur()+'|'+skinOf(cur());
 if(!tps||tpsKey!==key){tpsOff();tps=soldier(1,cur(),myCos());emoteGun(tps,cur());tpsKey=key;tps.on=false}
 if(!tps.on){scene.add(tps.g);scene.add(tps.blob);tps.on=true}
 var mX=(keys.d?1:0)-(keys.a?1:0)+joy.x,mZ=(keys.s?1:0)-(keys.w?1:0)+joy.y,ml=Math.hypot(mX,mZ),sp=Math.hypot(P.mvx||0,P.mvz||0),amp=clamp(sp/5.2,0,1),fl=floorAt(P.pos);
 if(P.pos.y>fl+.12||P.chute)amp=0;
 tpsWalk+=dt*sp*2.3;tpsT+=dt;var w=WEAPONS[cur()];
 pose(tps,tpsWalk,amp,{dx:ml>.05?mX/ml:0,dz:ml>.05?mZ/ml:-1,t:tpsT,pitch:P.pitch,cr:P.cr,kick:P.kick,rel:P.rel>0&&w.rel?1-P.rel/w.rel:0,th:0});
 draw(tps);holdGun(tps,P.pitch,0);tps.m.nade.visible=false;
 tps.g.position.set(P.pos.x,P.pos.y,P.pos.z);tps.g.rotation.y=P.yaw;tps.blob.position.set(P.pos.x+shadowDir.x*.85,fl+.02,P.pos.z+shadowDir.z*.85);tps.blob.rotation.z=shadowDir.az;tps.blob.scale.set(1,1.9,1);
 var cp=Math.cos(P.pitch),fx=-Math.sin(P.yaw)*cp,fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*cp,rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),head=new V(P.pos.x,P.pos.y+1.5-P.cr*.55,P.pos.z),dist=aim?1.65:2.55,side=aim?.5:.72;
 var want=new V(head.x-fx*dist+rx*side,head.y-fy*dist+.18,head.z-fz*dist+rz*side),dir=want.clone().sub(head),len=dir.length();dir.divideScalar(len||1);
 len=Math.max(.35,Math.min(len,rayWorld(head,dir)-.3));
 camera.position.copy(head).addScaledVector(dir,len);camera.rotation.set(P.pitch,P.yaw,0);
 return true;
}

function emoteUpdate(dt){
 if(!emo)return;
 if(P.hp<=0||fire||aim||keys[' ']||keys.w||keys.a||keys.s||keys.d||Math.hypot(joy.x,joy.y)>.35||P.throwT>0||M.over<=0&&emo.t>12){stopEmote();return}
 emo.t+=dt;var p=emo.a.g.position;emoteStep(emo.a,emo.id,emo.t,emo.yaw);
 var ang=P.yaw,at=new V(p.x,p.y+1.25,p.z),dir=new V(-Math.sin(ang),.22,-Math.cos(ang)).normalize(),d=Math.min(3.4,rayWorld(at,dir)-.25);
 camera.position.copy(at).addScaledVector(dir,Math.max(.6,d));camera.rotation.set(-.2,ang+Math.PI,0);
}
function openWheel(){
 if(!P||P.hp<=0||mode!=='game')return;var w=$('ewheel');if(!w.hidden){closeWheel();return}if(emo){stopEmote();return}
 var g=$('egrid');g.innerHTML='';if(!ownedEmotes().length){say('You have no emotes yet. Buy one in the STORE.',2.5);return}unlock();
 Object.keys(EMOTES).forEach(function(id){if(!hasEmote(id))return;var b=document.createElement('button');b.type='button';b.textContent=EMOTES[id].n;if(EMOTES[id].evo)b.className='go';b.onclick=function(){startEmote(id);lock()};g.appendChild(b)});
 w.hidden=false;
}
function closeWheel(){$('ewheel').hidden=true}

/* ---------- gambar kartu: dirender 3D sekali lalu disimpan ---------- */
var shotScene=new T.Scene(),shotCam=new T.PerspectiveCamera(30,1,.05,30),shots={};
shotScene.background=new T.Color(0x1b2833);
shotScene.add(new T.HemisphereLight(0xe0f0ff,0x504030,1.15));
(function(){var a=new T.DirectionalLight(0xfff0dd,1);a.position.set(2,3,4);shotScene.add(a);var b=new T.DirectionalLight(0x35c6c0,.6);b.position.set(-3,2,-2);shotScene.add(b)})();
/* obj dilihat dari depan; tinggi = tinggi dunia yang harus masuk bingkai, pusat y = cy */
function snap(obj,outW,outH,tall,cy){
 var cv=$('c'),W=cv.width,Hh=cv.height,ch=Math.min(Hh,W*outH/outW),cw=ch*outW/outH,dist=6;
 shotCam.aspect=W/Hh;shotCam.fov=2*Math.atan(tall/2/dist*Hh/ch)*180/Math.PI;shotCam.updateProjectionMatrix();
 shotCam.position.set(0,cy,dist);shotCam.lookAt(0,cy,0);
 shotScene.add(obj);renderer.point.k=0;renderer.clear();renderer.render(shotScene,shotCam);
 var c=document.createElement('canvas');c.width=outW;c.height=outH;c.getContext('2d').drawImage(cv,(W-cw)/2,(Hh-ch)/2,cw,ch,0,0,outW,outH);
 shotScene.remove(obj);return c.toDataURL('image/jpeg',.9);
}
var FRAME={bundle:[240,300,2.2,.98],hair:[240,180,.62,1.7],mask:[240,180,.62,1.66],shirt:[240,180,1.05,1.22],pants:[240,180,1.1,.55],shoes:[240,180,.62,.14]};
function lookPic(look,kind){
 var key=kind+JSON.stringify(look);if(shots[key])return shots[key];
 var a=soldier(1,'ar',look);pose(a,0,0);draw(a);holdGun(a);a.g.rotation.y=Math.PI-(kind==='shoes'?.9:.42);a.m.gun.visible=kind==='bundle';
 var f=FRAME[kind];return shots[key]=snap(a.g,f[0],f[1],f[2],f[3]);
}
function evoPic(e,lv){
 var key=e.id+lv;if(shots[key])return shots[key];
 var keep=S.evo[e.id];S.evo[e.id]=lv;var g=gun(e.w,e.id),md=MODELS[e.w],back=0,far=0;S.evo[e.id]=keep;
 MODELS[e.w].parts.forEach(function(q){(q.r?[[q.f0],[q.f1]]:q.p).forEach(function(v){far=Math.max(far,v[0]);back=Math.min(back,v[0])})});
 var h=new T.Group();h.add(g);g.position.z=(far+back)/2;h.rotation.set(.12,Math.PI/2-.3,0);
 var len=far-back+.2;return shots[key]=snap(h,320,160,len*.54,0);
}
/* ---------- akun (tersimpan di perangkat ini) & ranked ---------- */
function hsh(s){var a=2166136261,b=5381;for(var r=0;r<500;r++)for(var i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b,33)^s.charCodeAt(i)}return (a>>>0).toString(36)+(b>>>0).toString(36)}
var OWNER='jbg0g9129y5vp';
function keyOf(n){return 'u:'+n.toLowerCase()}
function hasAcc(k){return Object.prototype.hasOwnProperty.call(DB,k)}
function storeDB(){try{localStorage.setItem('garisapi_akun',JSON.stringify(DB));return true}catch(e){return false}}
function loginErr(t){$('lmsg').textContent=t}
function newAcc(name,pw){
 var data=null;
 if(!Object.keys(DB).length)try{data=JSON.parse(localStorage.getItem('garisapi'))}catch(e){} /* bawa progres lama ke akun pertama */
 DB[keyOf(name)]={id:genId(),name:name,pw:pw,data:data||JSON.parse(DEF)};
}
function genId(){var c='0123456789abcdefghijklmnopqrstuvwxyz',r='gar';for(var i=0;i<8;i++)r+=c[Math.random()*c.length|0];return r}
function fgSync(k){try{if(window.FG&&DB[k])window.FG.saveUser(DB[k].id,DB[k].name)}catch(e){}}
function enter(k){
 USER=k;try{localStorage.setItem('garisapi_sesi',k)}catch(e){}
 if(!DB[k].id){DB[k].id=genId();storeDB()}fgSync(k);
 loadData(DB[k].data);save();$('login').hidden=true;$('lpw').value='';loginErr('');
 lobbyEm=null;heroKey='';shots={};autoScale=1;volume();resize();applyHud();buildMap(S.map);renderer.shadowMap.needsUpdate=true;show('home');
 toast('Selamat datang, '+DB[k].name);
}
function creds(){
 var n=$('luser').value.trim(),p=$('lpw').value;
 if(!/^[A-Za-z0-9_]{3,16}$/.test(n)){loginErr('Name must be 3 to 16 characters: letters, numbers, or underscores.');return null}
 if(p.length<4){loginErr('Password must be at least 4 characters.');return null}
 return{n:n,k:keyOf(n),h:hsh(n.toLowerCase()+'|'+p),owner:n.toLowerCase()==='doo'};
}
function doLogin(){
 var c=creds();if(!c)return;audio();
 if(c.owner){if(c.h!==OWNER){loginErr('Password salah.');return}if(!hasAcc(c.k))newAcc('Doo',c.h)}
 if(!hasAcc(c.k)){loginErr('Account not found on this device. Tap Sign Up, or restore from a backup code.');return}
 if(DB[c.k].pw!==c.h){loginErr('Password salah.');return}
 storeDB();enter(c.k);
}
function doRegister(){
 var c=creds();if(!c)return;audio();
 if(c.owner||hasAcc(c.k)){loginErr('That name is already taken.');return}
 newAcc(c.n,c.h);storeDB();enter(c.k);
}
function backupCode(){save();var a=DB[USER];return 'GA1.'+btoa(unescape(encodeURIComponent(JSON.stringify({i:a.id,n:a.name,p:a.pw,d:a.data}))))}
function doRestore(){
 try{
  var o=JSON.parse(decodeURIComponent(escape(atob($('lcode').value.trim().replace(/^GA1\./,'').replace(/\s/g,'')))));
  if(!/^[A-Za-z0-9_]{3,16}$/.test(o.n)||typeof o.p!=='string'||!o.d||typeof o.d!=='object')throw 0;
  var k=keyOf(o.n);if(k==='u:doo'&&o.p!==OWNER||hasAcc(k)&&DB[k].pw!==o.p){loginErr('The code does not match an account on this device.');return}
  DB[k]={id:o.i||genId(),name:o.n,pw:o.p,data:o.d};storeDB();$('lcode').value='';$('lrest').hidden=true;$('luser').value=o.n;loginErr('Account '+o.n+' restored. Enter your password and press Log In.');
 }catch(e){loginErr('Backup code could not be read.')}
}
function logout(){save();try{localStorage.removeItem('garisapi_sesi')}catch(e){}USER=null;stopLobbyEm();loadData(null);show('home');$('luser').value='';$('login').hidden=false}
function setupLogin(){
 var mode='login';
 function open(m){mode=m;$('lchoose').hidden=true;$('lform').hidden=false;$('lmode').hidden=false;$('lmode').textContent=m==='login'?'LOG IN':'SIGN UP';
  $('lsubmit').hidden=m!=='login';$('lreg').hidden=m!=='signup';$('ltoggle').hidden=m!=='login';$('lrest').hidden=true;loginErr('');$('luser').focus()}
 function back(){$('lform').hidden=true;$('lmode').hidden=true;$('lchoose').hidden=false;$('lrest').hidden=true;loginErr('')}
 $('bmasuk').onclick=function(){open('login')};$('bdaftar').onclick=function(){open('signup')};$('lback').onclick=back;
 $('lform').onsubmit=function(e){e.preventDefault();if(mode==='login')doLogin();else doRegister()};
 $('lreg').onclick=doRegister;$('ltoggle').onclick=function(){$('lrest').hidden=!$('lrest').hidden};$('lgo').onclick=doRestore;
 $('me').onclick=function(){sUI();show('rank')};
 $('login').hidden=!!USER;
}
function accountBox(){
 var b=el('div','box');b.appendChild(el('h3','','Account: '+(USER?DB[USER].name:'-')));b.appendChild(el('small','dim','Account ID: '+(USER&&DB[USER].id||'-')));
 b.appendChild(el('small','dim','Progress is saved on this device and browser. Keep a backup code so you can restore your account if data is cleared or you change phones.'));
 var out=el('textarea');out.readOnly=true;out.hidden=true;out.rows=3;
 var r=el('div','row');r.appendChild(btn('Buat kode cadangan',function(){out.value=backupCode();out.hidden=false;out.select();
  var ok=function(){toast('Code copied. Paste it into your notes.')},no=function(){toast('Press and hold the code text, then copy it manually.')};
  try{navigator.clipboard.writeText(out.value).then(ok,no)}catch(e){no()}},false,'go'));
 r.appendChild(btn('Log out',logout));b.appendChild(r);b.appendChild(out);return b;
}

/* ---------- ranked ---------- */
function tierOf(p){for(var i=TIERS.length-1;i>0;i--)if(p>=TIERS[i][1])return i;return 0}
function rankDiff(){var i=tierOf(S.rank.pts);return{acc:.36+i*.065,dmg:8+i*1.3,react:.68-i*.095}}
/* ubah poin; kembalikan teks ringkasan */
function applyRank(won,kills){
 var r=S.rank,before=tierOf(r.pts),d=won?25+Math.min(10,kills):-(18-Math.min(8,kills));
 var old=r.pts;r.pts=Math.max(0,r.pts+d);if(won)r.w++;else r.l++;
 var t=tierOf(r.pts),txt='Ranked '+(r.pts-old>=0?'+':'')+(r.pts-old)+' pts · '+TIERS[t][0]+' '+r.pts;
 if(t>r.top){var c=0,g=0;for(var i=r.top+1;i<=t;i++){c+=500*i;g+=40*i}r.top=t;S.coin+=c;S.gem+=g;txt+=' · Tier up! +'+c+' coins, +'+g+' gems'}
 else if(t<before)txt+=' · Tier down';
 return txt;
}


/* ---------- leaderboard ---------- */
var LBK=[['r','Rank','rank-2','pts'],['b','BR','mode-br','wins'],['c','CS','mode-tim','wins'],['co','Coin','coin','coins'],['g','Diamond','gem','gems']],lbKind='r',lbPub=0;
function lbSelf(){var lb=S.lb||{};return{n:USER&&DB[USER]?String(DB[USER].name||'Player').slice(0,16):'Guest',r:S.rank.pts|0,b:lb.bw|0,bk:lb.bk|0,c:lb.cw|0,co:isVIP()?0:S.coin|0,g:isVIP()?0:S.gem|0,t:Date.now()}}
function publishLB(force){
 if(isVIP()||!USER||!window.FGLB||!FGLB.ready())return Promise.resolve(false);
 if(!force&&Date.now()-lbPub<20000)return Promise.resolve(false);lbPub=Date.now();
 return FGLB.publish(lbSelf()).then(function(){return true},function(){return false});
}
function lbValue(row,k){return k==='r'?row.r:k==='b'?row.b:k==='c'?row.c:k==='co'?row.co:row.g}
function lbPage(pg){
 var box=el('div','box');box.appendChild(el('h2','',ico('trophy')+' Leaderboard'));
 var tabs=el('div','row lb-tabs');LBK.forEach(function(k){var b=el('button',k[0]===lbKind?'go':'',ico(k[2])+' '+k[1]);b.onclick=function(){audio();sUI();lbKind=k[0];show('lb',true)};tabs.appendChild(b)});
 box.appendChild(tabs);
 var kd=LBK.filter(function(k){return k[0]===lbKind})[0];
 box.appendChild(el('small','dim',lbKind==='r'?'Ranked points. Higher tiers on top.':lbKind==='b'?'Battle Royale wins, then kills.':lbKind==='c'?'CS = Team Rounds wins.':lbKind==='co'?'Total coins.':'Total gems.'));
 var list=el('div','lb-list');box.appendChild(list);pg.appendChild(box);
 var me=lbSelf();
 function row(i,r,own){var medal=i<3?ico('medal-'+(i+1),'lb-medal'):'<span class="lb-pos">'+(i+1)+'</span>';
  var v=lbValue(r,lbKind),extra=lbKind==='r'?' '+TIER_ICON[tierOf(r.r|0)]:lbKind==='b'?' · '+(r.bk|0)+' kills':'';
  var d=el('div','lb-row'+(own?' me':''));d.innerHTML=medal+'<b class="lb-name"></b><span class="lb-val">'+v+' '+kd[3]+extra+'</span>';
  d.querySelector('.lb-name').textContent=r.n||'Player';return d}
 function offline(msg){list.innerHTML='';list.appendChild(el('small','dim',msg));list.appendChild(row(0,me,true).cloneNode(true))}
 if(!window.FGLB||!FGLB.ready()){offline('The online leaderboard needs the Friends service (Firebase). Open Friends, enable Anonymous sign-in, publish the rules, and press Retry. Your own stats:');return}
 list.appendChild(el('small','dim','Loading...'));
 publishLB(true).then(function(){return FGLB.top(lbKind,50)}).then(function(rows){
  if(!list.isConnected)return;list.innerHTML='';
  if(!rows.length){list.appendChild(el('small','dim','No players yet. Finish a match to appear here.'));return}
  var uid=FGLB.uid(),pos=-1;rows.forEach(function(r,i){if(r.uid===uid)pos=i;list.appendChild(row(i,r,r.uid===uid))});
  list.insertBefore(el('small','dim',pos>=0?'Your position: #'+(pos+1):'You are not in the top 50 yet. Your value: '+lbValue(me,lbKind)+' '+kd[3]),list.firstChild);
 }).catch(function(e){if(!list.isConnected)return;list.innerHTML='';list.appendChild(el('small','dim','Could not load the leaderboard: '+(/permission/i.test(String(e&&e.message))?'database rules do not allow it yet (see SETUP-TEMAN-UID.txt).':'check your connection.')))});
}
function rankPage(pg){
 var r=S.rank,t=tierOf(r.pts),next=TIERS[t+1],total=r.w+r.l,wr=total?Math.round(r.w/total*100):0;
 var top=el('div','box rank-hero');top.appendChild(el('h2','',TIER_ICON[t]+' '+TIERS[t][0]));
 top.appendChild(rankCard());
 top.appendChild(el('small','dim',r.pts+' points · '+r.w+' wins · '+r.l+' losses · '+wr+'% win rate · highest tier: '+TIER_ICON[r.top]+' '+TIERS[r.top][0]));
 pg.appendChild(top);
 var lad=el('div','box');lad.appendChild(el('h3','','Rank ladder'));
 TIERS.forEach(function(x,i){var d=rankDiffAt(i),reward=i?'First time reward: '+(500*i)+' coins + '+(40*i)+' gems':'Starting tier';
  var row=el('div','rank-row'+(i===t?' now':''),'<span class="rank-ic">'+TIER_ICON[i]+'</span><div><b class="f" style="color:'+x[2]+'">'+x[0]+'</b><small>'+x[1]+'+ points · '+reward+'</small><small>Bot accuracy '+Math.round(d.acc*100)+'% · reaction '+d.react.toFixed(2)+'s</small></div>');lad.appendChild(row)});
 pg.appendChild(lad);
 var how=el('div','box');how.appendChild(el('h3','','How ranked works'));
 ['Play Ranked mode: 5 vs 5, first team to 4 rounds wins.','Win: +25 points, plus up to +10 for kills.','Loss: -18 points, reduced by up to 8 depending on your kills.','Leaving a ranked match early counts as a loss.','Each new highest tier gives a one-time coin and gem reward.','Opponents are bots; they get faster and more accurate every tier.'].forEach(function(s,i){how.appendChild(el('small','dim',(i+1)+'. '+s))});
 how.appendChild(btn('Play Ranked',function(){S.mode='rank';save();startMatch()},false,'go'));pg.appendChild(how);
}
function rankDiffAt(i){return{acc:.36+i*.065,dmg:8+i*1.3,react:.68-i*.095}}
function rankCard(){
 var r=S.rank,t=tierOf(r.pts),next=TIERS[t+1],b=el('div','rank');
 var pct=next?Math.round((r.pts-TIERS[t][1])/(next[1]-TIERS[t][1])*100):100;
 b.innerHTML='<b class="f" style="color:'+TIERS[t][2]+'">'+TIER_ICON[t]+' '+TIERS[t][0]+'</b><span>'+r.pts+' pts · '+r.w+' wins, '+r.l+' losses</span><div class="bar"><i style="width:'+pct+'%;background:'+TIERS[t][2]+'"></i></div><small class="dim">'+(next?(next[1]-r.pts)+' more points to '+next[0]:'Top tier reached')+'. Opponents are bots, and they get smarter every tier.</small>';
 return b;
}

/* ---------- HUD kustom & pengaturan ---------- */
var HUDS={joy:'Joystick',bFire:'Fire',bAim:'Aim',bJump:'Jump',bRel:'Reload',bSwap:'Swap',bLeanL:'Lean left',bLeanR:'Lean right',bPause:'Pause',bBuy:'Shop',bCrouch:'Crouch',bHe:'Grenade',bSmoke:'Smoke',bInspect:'Inspect weapon',bEmote:'Emote',bWalk:'Walk',bRun:'Sprint',hp:'Health',ammo:'Ammo',radar:'Radar',score:'Score'};
var baseCss={};
function place(id,c){var e=$(id);if(!(id in baseCss))baseCss[id]=e.getAttribute('style')||'';
 var hid=e.hidden;e.setAttribute('style',baseCss[id]);
 if(c){e.style.left=(c.x*100)+'%';e.style.top=(c.y*100)+'%';e.style.right=e.style.bottom='auto';e.style.transform='translate(-50%,-50%) scale('+c.s+')'}e.hidden=hid}
function applyHud(){
 Object.keys(HUDS).forEach(function(id){place(id,S.set.hud[id])});
 $('touch').style.opacity=S.set.alpha;
 var c=$('cross');c.innerHTML='';var z=S.set.csize;[[-10,-1,7,2],[3,-1,7,2],[-1,-10,2,7],[-1,3,2,7]].forEach(function(r){var i=document.createElement('i');i.style.cssText='background:'+S.set.cross+';left:'+r[0]*z+'px;top:'+r[1]*z+'px;width:'+r[2]*z+'px;height:'+r[3]*z+'px';c.appendChild(i)});
 $('fps').hidden=!S.set.fps;
 $('c').style.filter=S.set.look==='sinema'?'saturate(1.5) contrast(1.17) brightness(1.02)':S.set.look==='cerah'?'saturate(1.32) contrast(1.1) brightness(1.03)':'';document.body.classList.toggle('vig',S.set.look==='sinema');document.body.classList.toggle('hud-round',S.set.hudStyle!=='kotak');document.body.classList.toggle('keyhints',S.set.keyHints==='on'||(S.set.keyHints==='auto'&&!touch));
}
var editing=false,sel=null,dragId=null;
function editHud(on){
 editing=on;sel=null;$('lobby').hidden=on;$('editbar').hidden=!on;$('hud').hidden=!on;$('touch').hidden=!on;document.body.classList.toggle('editing',on);
 if(on){$('bBuy').hidden=$('bPause').hidden=false;$('bSpec').hidden=true;$('hp').textContent='+100';$('ammo').innerHTML='<small>'+wIco('ar')+'</small>30 / 120';$('score').textContent='ALLIES 0 | 120s | 0 ENEMIES';$('msg').textContent='';applyHud();$('selname').textContent='Drag a button to move it'}
 else{save();show('set')}
}
function hudCfg(id){var h=S.set.hud[id];if(!h){var r=$(id).getBoundingClientRect();h=S.set.hud[id]={x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,s:1}}return h}
document.addEventListener('pointerdown',function(e){
 if(!editing)return;var t=e.target;while(t&&t!==document.body&&!HUDS[t.id])t=t.parentNode;if(!t||!HUDS[t.id])return;
 e.preventDefault();sel=dragId=t.id;hudCfg(sel);$('selname').textContent='Terpilih: '+HUDS[sel];
},true);
document.addEventListener('pointermove',function(e){if(!editing||!dragId)return;var h=hudCfg(dragId);h.x=clamp(e.clientX/innerWidth,.04,.96);h.y=clamp(e.clientY/innerHeight,.04,.96);place(dragId,h)});
document.addEventListener('pointerup',function(){dragId=null});document.addEventListener('pointercancel',function(){dragId=null});
function resizeSel(d){if(!sel){$('selname').textContent='Touch one of the buttons first';return}var h=hudCfg(sel);h.s=clamp(h.s+d,.6,1.8);place(sel,h)}
$('eMin').onclick=function(){resizeSel(-.1)};$('ePlus').onclick=function(){resizeSel(.1)};
$('eReset').onclick=function(){S.set.hud={};applyHud();sel=null};$('eDone').onclick=function(){editHud(false)};

/* ---------- kontrol ---------- */
function lock(){if(touch)return;try{var r=$('c').requestPointerLock();if(r&&r.catch)r.catch(function(){})}catch(e){}}
function unlock(){try{if(document.exitPointerLock)document.exitPointerLock()}catch(e){}}
function look(dx,dy,s){if(!P||P.hp<=0)return;var k=s*S.set.sens*(aim?Math.max(.15,camera.fov/75):1);P.dyaw=(P.dyaw||0)-dx*k;P.dpitch=(P.dpitch||0)-dy*k}
function pause(v){if(mode!=='game'||M.done)return;paused=v;fire=false;keys={};$('pause').hidden=!v;$('ptitle').textContent='Pause';$('resume').hidden=false;
 $('pinfo').textContent=touch?'Drag left to move, drag right to look.':'WASD move · Z crouch · G grenade · C smoke · F inspect · V emote · Q/E lean · Shift walk · Space jump · R reload · 1/2/3 weapons · B shop · right click aim · P pause';if(v)unlock();else if(!buyOpen)lock()}
function lean(d){leanT=leanT===d?0:d;$('bLeanL').classList.toggle('on',leanT<0);$('bLeanR').classList.toggle('on',leanT>0)}
function toggleCrouch(){P.crouch=!P.crouch;$('bCrouch').classList.toggle('on',P.crouch)}
function spec(){if(M&&P&&P.hp<=0)M.spec++}
addEventListener('keydown',function(e){
 if(mode!=='game'||(M&&M.picking))return;var k=e.key.toLowerCase();if(k===' ')e.preventDefault();
 if(k==='p'||k==='escape'){if(buyOpen&&k==='escape')closeBuy();else pause(!paused);return}
 if(paused)return;
 if(k==='b'){if(buyOpen)closeBuy();else if(canBuy())openBuy();return}
 keys[k]=true;
 if(k==='x'&&P&&P.hp>0){toggleSprint();return}
 if(k==='h'){S.set.keyHints=S.set.keyHints==='off'?'on':'off';applyHud();save();toast('Key hints '+(S.set.keyHints==='off'?'hidden':'shown'));return}
 if(k==='v')openWheel();if(k==='g')throwNade('he');if(k==='c')throwNade('smoke');if(k==='f')inspect();if(k===' ')spec();if(k==='r'&&P.hp>0)reload();if(k>='1'&&k<='3'&&P.hp>0&&+k<=P.inv.length)equip(+k-1);
});
addEventListener('keyup',function(e){keys[e.key.toLowerCase()]=false});
addEventListener('blur',function(){keys={};fire=false});
var drag=null;
$('c').addEventListener('mousedown',function(e){if(mode!=='game'||paused||touch||buyOpen)return;if(!locked)lock();if(P.hp<=0){spec();return}if(e.button===0)fire=true;if(e.button===2)aim=!aim;drag=[e.clientX,e.clientY]});
addEventListener('mouseup',function(e){if(e.button===0){fire=false;drag=null}});
addEventListener('mousemove',function(e){if(mode!=='game'||paused||buyOpen)return;if(locked)look(e.movementX,e.movementY,.0022);else if(drag&&!touch){look(e.clientX-drag[0],e.clientY-drag[1],.005);drag=[e.clientX,e.clientY]}});
addEventListener('wheel',function(e){if(mode==='game'&&!paused&&!buyOpen&&P.hp>0)equip(P.cur+(e.deltaY>0?1:-1))},{passive:true});
addEventListener('contextmenu',function(e){if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault()});
document.addEventListener('pointerlockchange',function(){var was=locked;locked=document.pointerLockElement===$('c');if(was&&!locked&&mode==='game'&&!paused&&!buyOpen&&$('ewheel').hidden&&!(M&&M.picking))pause(true)});
var moveId=null,lookId=null,mo,lo_;
$('c').addEventListener('touchstart',function(e){
 e.preventDefault();if(mode!=='game')return;
 Array.prototype.forEach.call(e.changedTouches,function(t){
  var r=$('joy').getBoundingClientRect(),onJoy=Math.hypot(t.clientX-r.left-r.width/2,t.clientY-r.top-r.height/2)<r.width,cx=r.left+r.width/2;
  if((onJoy||(cx<innerWidth/2?t.clientX<innerWidth*.4:t.clientX>innerWidth*.6))&&moveId===null){moveId=t.identifier;mo=[t.clientX,t.clientY]}else if(lookId===null){lookId=t.identifier;lo_=[t.clientX,t.clientY]}});
},{passive:false});
(function(){var L={bFire:'LMB',bAim:'RMB',bJump:'Space',bRel:'R',bSwap:'1-3 / Wheel',bLeanL:'Q',bLeanR:'E',bPause:'P / Esc',bHe:'G',bSmoke:'C',bInspect:'F',bCrouch:'Ctrl / Z',bEmote:'V',bBuy:'B',bSpec:'Space',bWalk:'Shift',bRun:'X'};Object.keys(L).forEach(function(id){var e=$(id);if(e)e.setAttribute('data-key',L[id])})})();
function joyKnob(){$('joy').firstElementChild.style.transform='translate('+joy.x*32+'px,'+joy.y*32+'px)'}
$('c').addEventListener('touchmove',function(e){
 e.preventDefault();if(mode!=='game'||paused)return;
 Array.prototype.forEach.call(e.changedTouches,function(t){
  if(t.identifier===moveId){joy.x=clamp((t.clientX-mo[0])/45,-1,1);joy.y=clamp((t.clientY-mo[1])/45,-1,1);joyKnob()}
  else if(t.identifier===lookId){look(t.clientX-lo_[0],t.clientY-lo_[1],.006);lo_=[t.clientX,t.clientY]}});
},{passive:false});
function tend(e){Array.prototype.forEach.call(e.changedTouches,function(t){if(t.identifier===moveId){moveId=null;joy.x=joy.y=0;joyKnob()}if(t.identifier===lookId)lookId=null})}
$('c').addEventListener('touchend',tend);$('c').addEventListener('touchcancel',tend);
function hold(id,down,up){var el=$(id),last;
 el.addEventListener('touchstart',function(e){e.preventDefault();if(editing)return;var t=e.changedTouches[0];last=[t.clientX,t.clientY];if(!paused)down()},{passive:false});
 el.addEventListener('mousedown',function(e){if(touch||editing||e.button!==0)return;e.preventDefault();e.stopPropagation();if(!paused)down()});
 ['mouseup','mouseleave'].forEach(function(n){el.addEventListener(n,function(e){if(touch||editing)return;if(up)up()})});
 el.addEventListener('touchmove',function(e){e.preventDefault();if(editing)return;var t=e.changedTouches[0];if(id==='bFire')look(t.clientX-last[0],t.clientY-last[1],.006);last=[t.clientX,t.clientY]},{passive:false});
 ['touchend','touchcancel'].forEach(function(n){el.addEventListener(n,function(e){e.preventDefault();if(up)up()},{passive:false})});
}
var sprint=false;function toggleSprint(){sprint=!sprint;$('bRun').classList.toggle('on',sprint)}
var up=function(f){return function(){if(P&&P.hp>0)f()}};
hold('bFire',up(function(){fire=true}),function(){fire=false});
hold('bAim',up(function(){aim=!aim}));hold('bRel',up(reload));hold('bSwap',up(function(){equip(P.cur+1)}));
hold('bLeanL',up(function(){lean(-1)}));hold('bLeanR',up(function(){lean(1)}));
hold('bHe',function(){throwNade('he')});hold('bSmoke',function(){throwNade('smoke')});hold('bInspect',inspect);
hold('bRun',up(toggleSprint));hold('bCrouch',up(toggleCrouch));hold('bEmote',up(openWheel));hold('bWalk',function(){keys.shift=true},function(){keys.shift=false});$('eclose').onclick=function(){closeWheel();lock()};
hold('bJump',function(){keys[' ']=true},function(){keys[' ']=false});
hold('bPause',function(){pause(true)});hold('bBuy',function(){if(canBuy())openBuy()});hold('bSpec',spec);
if(!touch){$('bSpec').onclick=spec}
$('resume').onclick=function(){pause(false)};$('bclose').onclick=closeBuy;
$('quit').onclick=function(){if(M&&M.mode==='rank'&&!M.done){M.done=true;S.pending=false;toast(applyRank(false,0));save()}stopEmote();closeWheel();clearNades();clearLoot();hideZone();tpsOff();setRainSound(false);mode='lobby';paused=false;closeBuy();unlock();$('pause').hidden=$('hud').hidden=$('touch').hidden=true;$('lobby').hidden=false;fire=aim=false;leanT=0;tg.visible=false;$('bCrouch').classList.remove('on');sprint=false;$('bRun').classList.remove('on');keys={};joy.x=joy.y=0;moveId=lookId=null;clearBots();P=null;show('home')};

/* ---------- lobby ---------- */
var lScene=new T.Scene();lScene.background=new T.Color(0x10161c);lScene.fog=new T.Fog(0x10161c,6,16);
var lCam=new T.PerspectiveCamera(45,1,.1,50);
lScene.add(new T.HemisphereLight(0x9fc4e0,0x302015,.9));
var k1=new T.DirectionalLight(0xff9a45,1.1);k1.position.set(3,3,2);lScene.add(k1);
var k2=new T.DirectionalLight(0x35c6c0,.8);k2.position.set(-3,2,-1);lScene.add(k2);
var stage=new T.Group();lScene.add(stage);
mesh(new T.CylinderGeometry(1,1.1,.14,48),mat(0x1d2a36,{metalness:.5,roughness:.4}),0,-.07,0,stage);
mesh(new T.TorusGeometry(1.02,.015,8,64),mat(0xff7a1a,{emissive:0xff7a1a}),0,.01,0,stage).rotation.x=Math.PI/2;
var hero=null,heroKey='',tryCos=null,cosTab='bundle';
function dressHero(){if(heroKey==='emote')return;var look=tryCos||myCos(),k=JSON.stringify(look)+S.primary;if(k===heroKey)return;heroKey=k;if(hero)stage.remove(hero.g);
 hero=soldier(1,S.primary,look);hero.g.rotation.y=Math.PI;pose(hero,0,0);draw(hero);holdGun(hero);stage.add(hero.g)}
var prevKey='';
function toast(t){var e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},2200)}
function wallet(){$('mc').innerHTML=ico('coin')+' '+(isVIP()?'∞':S.coin)+' coins';$('mg').innerHTML=ico('gem')+' '+(isVIP()?'∞':S.gem)+' gems';var me=$('me');me.hidden=!USER;if(USER){var t=TIERS[tierOf(S.rank.pts)];me.textContent='';me.insertAdjacentHTML('afterbegin',TIER_ICON[tierOf(S.rank.pts)]+' ');me.appendChild(document.createTextNode(DB[USER].name+' · '+t[0]));me.style.borderColor=t[2]}$('snd').textContent=S.mute?'Sound: off':'Sound: on'}
var tab='home';
var TABS=[['home','Lobby'],['hero','Character'],['char','Outfit'],['emote','Emote'],['evo','Evo Gun'],['shop','STORE'],['royale','Lucky Royale'],['weapon','Weapons'],['rank','Rank'],['lb','Leaderboard'],['event','Event'],['set','Settings'],['friends','Friends'],['about','About']];
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function btn(text,fn,dis,cls){var b=el('button',cls,text);b.disabled=!!dis;b.onclick=function(){audio();sUI();fn()};return b}
function card(title,sub,extra,button){var c=el('div','card','<h3>'+title+'</h3><small>'+sub+'</small>'+(extra||''));if(button)c.appendChild(button);return c}
function img(src){return '<img class="pic" alt="" src="'+src+'">'}
function pay(cur,n){if(isVIP())return true;if(S[cur]<n){toast((cur==='coin'?'Coins':'Gems')+' is not enough. Play a match or check Events.');return false}S[cur]-=n;return true}
function redraw(){save();wallet();show(tab,true)}
function skinCard(id){var s=SKINS[id],w=s[6],own=S.skins.indexOf(id)>=0,on=skinOf(w)===id,c=card(evoIcon(id)+s[0],'<span style="color:'+RAR[s[4]][1]+'">'+RAR[s[4]][0]+'</span> · '+WEAPONS[w].n,img(pic('skin',id)),
 btn(on?'Unequip':own?'Equip':s[5]<0?'From Lucky Royale':'Buy '+s[5]+' coins',function(){if(!own){if(!pay('coin',s[5]))return;S.skins.push(id)}S.eq[w]=on?'std':id;redraw()},!own&&s[5]<0));c.style.borderColor=on?'var(--hot)':RAR[s[4]][1];return c}
var skinTab='ar';
function weaponPicker(parent){var r=el('div','row tabs');Object.keys(WEAPONS).forEach(function(id){r.appendChild(btn(WEAPONS[id].n,function(){skinTab=id;show(tab,true)},false,id===skinTab?'go':''))});parent.appendChild(r)}
function skinGrid(g){Object.keys(SKINS).forEach(function(id){if(SKINS[id][6]===skinTab&&SKINS[id][5]!==-2)g.appendChild(skinCard(id))})}
function has(id){var it=COS[id];return (it.cur!=='b'&&it.price===0)||S.cosOwn.indexOf(id)>=0}
function money(n,cur){return n+(cur==='c'?' coins':' gems')}
function hex(c){return typeof c==='number'?'#'+('00000'+c.toString(16)).slice(-6):c}
function swatch(a1,a2){return'<div class="sw" style="background:linear-gradient(110deg,'+hex(a1)+' 60%,'+hex(a2)+' 60%)"></div>'}
function wear(set){S.cos=Object.assign(myCos(),set);tryCos=null;redraw()}
function preview_(set){tryCos=Object.assign({},myCos(),set);show('char',true)}
function heroPage(pg){
 var panel=el('div','charpanel fg-roster');
 var head=el('div','box');head.appendChild(el('h3','','Choose character'));
 head.appendChild(el('small','dim','Choose a fighter look. All characters have the same stats; there are no hidden bonuses.'));panel.appendChild(head);
 var roster=el('div','grid fg-roster-grid'),mine=myCos();
 var list=[{n:'Raka',role:'Standard fighter',set:Object.assign({},DEFAULT_COS),price:0,cur:'c'}];
 var names=['Arga','Ren','Vega','Bara','Nara','Jaya'];
 BUNDLES.forEach(function(b,i){list.push({n:names[i],role:b[0],set:bundleItems(i),price:b[1],cur:b[2]})});
 list.forEach(function(a){var own=!a.price||Object.keys(a.set).every(function(k){return has(a.set[k])});var on=Object.keys(a.set).every(function(k){return mine[k]===a.set[k]});
 var c=card(a.n,a.role,'');c.classList.add('fg-hero-card');if(on)c.classList.add('fg-equipped');
 var portrait=el('img','pic body');portrait.alt=a.n;portrait.src=lookPic(Object.assign({},DEFAULT_COS,a.set),'bundle');c.appendChild(portrait);
 c.appendChild(el('small','fg-status',on?'EQUIPPED':own?'OWNED':'NOT OWNED'));
 var row=el('div','row');row.appendChild(btn('Preview',function(){tryCos=Object.assign({},DEFAULT_COS,a.set);show('hero',true)}));
 row.appendChild(btn(on?'Equipped':own?'Equip':'Unlock '+money(a.price,a.cur),function(){
 if(!own){if(!pay(a.cur==='c'?'coin':'gem',a.price))return;Object.keys(a.set).forEach(function(k){if(S.cosOwn.indexOf(a.set[k])<0)S.cosOwn.push(a.set[k])})}
 S.cos=Object.assign({},DEFAULT_COS,a.set);tryCos=null;save();show('hero',true);toast(a.n+' equipped');
 },on,'go'));c.appendChild(row);roster.appendChild(c);
 });panel.appendChild(roster);
 var footer=el('div','box row');footer.appendChild(btn('Edit outfit',function(){tryCos=null;show('char')}));footer.appendChild(btn('Choose weapon',function(){show('weapon')}));footer.appendChild(btn('Choose emote',function(){show('emote')}));footer.appendChild(btn('Back to lobby',function(){tryCos=null;show('home')},false,'go'));panel.appendChild(footer);pg.appendChild(panel);
}
function charPage(pg){
 var panel=el('div','charpanel'),r=el('div','row tabs');SLOTS.forEach(function(s){r.appendChild(btn(s[1],function(){cosTab=s[0];show('char',true)},false,s[0]===cosTab?'go':''))});panel.appendChild(r);
 var g=el('div','grid cos'),mine=myCos();
 if(cosTab==='bundle'){
  BUNDLES.forEach(function(b,i){var set=bundleItems(i),own=S.cosOwn.indexOf(set.shirt)>=0,on=Object.keys(set).every(function(k){return mine[k]===set[k]});
   var c=card(b[0],'Hair, mask, shirt, pants, shoes','<img class="pic body" alt="'+b[0]+'" src="'+lookPic(Object.assign({},DEFAULT_COS,set),'bundle')+'">'),row=el('div','row');
   row.appendChild(btn('Try',function(){preview_(set)}));
   row.appendChild(btn(on?'Equipped':own?'Equip':money(b[1],b[2]),function(){if(!own){if(!pay(b[2]==='c'?'coin':'gem',b[1]))return;Object.keys(set).forEach(function(k){S.cosOwn.push(set[k])});toast('Bundle '+b[0]+' unlocked')}wear(set)},on,'go'));
   c.appendChild(row);g.appendChild(c)});
 }else Object.keys(COS).filter(function(id){return COS[id].slot===cosTab}).forEach(function(id){
  var it=COS[id],own=has(id),on=mine[cosTab]===id,set={};set[cosTab]=id;
  var c=card(it.n,it.cur==='b'?'Bagian bundle':own?'Owned':money(it.price,it.cur),'<img class="pic item" alt="'+it.n+'" src="'+lookPic(Object.assign({},DEFAULT_COS,set),cosTab)+'">'),row=el('div','row');
  row.appendChild(btn('Try',function(){preview_(set)}));
  row.appendChild(btn(on?'Equipped':own?'Equip':it.cur==='b'?'Buy bundle':'Buy',function(){if(!own){if(it.cur==='b'){cosTab='bundle';show('char',true);return}if(!pay(it.cur==='c'?'coin':'gem',it.price))return;S.cosOwn.push(id)}wear(set)},on,'go'));
  c.appendChild(row);g.appendChild(c)});
 panel.appendChild(g);pg.appendChild(panel);
}
var lobbyEm=null;
function stopLobbyEm(){if(!lobbyEm)return;lobbyEm=null;heroKey='';stage.rotation.y=0}


/* ---------- weather: rain ---------- */
var rainMesh=null,rainShift=0,rainNoiseGain=null,rainSrc=null;
function rainWanted(){var a=S.set.rain||'auto';if(a==='off')return false;if(a==='on')return true;var nm=MAPS[curMap]&&MAPS[curMap].n;return nm==='City Street'||nm==='Rain Station'||nm==='Harbor District'}
function buildRain(){
 if(rainMesh)return;var list=[],i;for(i=0;i<1100;i++){var x=rnd(-19,19),z=rnd(-19,19),y=rnd(0,20),len=rnd(.7,1.25);list.push([new T.BoxGeometry(.012,len,.012),0xcfe3ff,mx(x,y,z,1,1,1,0,0,rnd(-.06,-.02))],[new T.BoxGeometry(.012,len,.012),0xcfe3ff,mx(x,y+20,z,1,1,1,0,0,rnd(-.06,-.02))])}
 rainMesh=new T.Mesh(merge(list),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.42,depthWrite:false}));rainMesh.frustumCulled=false;rainMesh.visible=false;scene.add(rainMesh);
}
function applyWeather(){
 var on=rainWanted(),M0=MAPS[curMap];
 if(on&&!rainMesh)buildRain();if(rainMesh){rainMesh.visible=on;rainMesh.material.opacity=.18+.4*(S.set.rainAmt||.7)}
 if(M0&&scene.fog){var f=on?(.55+.35*(1-(S.set.rainAmt||.7))):1;scene.fog.near=M0.fog[1]*2*f;scene.fog.far=M0.fog[2]*2.1*f;scene.fog.color.set(on?0x7d8896:M0.fog[0])}
 mapWet=M0&&M0.urban?(on?1:.8):(on?.9:(M0&&M0.wet)||0);
 setRainSound(on&&mode==='game');
}
function setRainSound(on){
 if(!AC||!master)return;
 if(!rainSrc){rainSrc=AC.createBufferSource();rainSrc.buffer=noise;rainSrc.loop=true;var f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=.4;rainNoiseGain=AC.createGain();rainNoiseGain.gain.value=0;rainSrc.connect(f);f.connect(rainNoiseGain);rainNoiseGain.connect(master);rainSrc.start()}
 rainNoiseGain.gain.setTargetAtTime(on&&!S.mute?.05+.09*(S.set.rainAmt||.7):0,AC.currentTime,.4);
}
function rainStep(dt){
 if(!rainMesh||!rainMesh.visible)return;rainShift=(rainShift+dt*(16+8*(S.set.rainAmt||.7)))%20;
 rainMesh.position.set(camera.position.x,camera.position.y-14-rainShift+10,camera.position.z);
}

var emoteRing=null;
function hideEmoteRing(){if(emoteRing){emoteRing.remove();emoteRing=null}}
function lobbyHeroPoint(){
 var w=innerWidth,h=innerHeight,wide=w>h,viewTab=tab==='emote'||tab==='char'||tab==='hero',dist=wide?(viewTab?5.2:4.6):7.4,look=wide?(viewTab?1.12:1.05):(viewTab?.05:.55),half=dist*Math.tan(22.5*Math.PI/180),sx=stage.position.x||0;
 return{x:w/2+sx/(half*w/h)*(w/2),y:h/2-((1-look)/half)*(h/2),sx:sx,look:look,half:half,w:w,h:h};
}
function openEmoteRing(){
 hideEmoteRing();var c=lobbyHeroPoint(),list=ownedEmotes(),ring=document.createElement('div');ring.id='fg-emote-ring';ring.setAttribute('role','menu');
 var close=document.createElement('button');close.type='button';close.className='fg-emote-close';close.textContent='×';close.setAttribute('aria-label','Close emotes');close.style.left=c.x+'px';close.style.top=c.y+'px';close.onclick=function(e){e.stopPropagation();hideEmoteRing()};ring.appendChild(close);
 var items=list.length?list:['__shop'],dot=c.h<480?62:74,R=clamp(dot*1.12*items.length/(Math.PI*2),dot*1.05,Math.max(dot*1.05,Math.min(c.w,c.h)*.42));ring.style.setProperty('--dot',dot+'px');
 items.forEach(function(id,i){var a=-Math.PI/2+i*Math.PI*2/items.length,b=document.createElement('button');b.type='button';b.className='fg-emote-dot';var cx=clamp(c.x+Math.cos(a)*R,dot/2+4,c.w-dot/2-4),cy=clamp(c.y+Math.sin(a)*R,dot/2+4,c.h-dot/2-4);b.style.left=cx+'px';b.style.top=cy+'px';
  if(id==='__shop'){b.textContent='STORE';b.onclick=function(e){e.stopPropagation();hideEmoteRing();show('shop')}}else{b.textContent=EMOTES[id].n;b.onclick=function(e){e.stopPropagation();hideEmoteRing();playLobbyEm(id)}}
  ring.appendChild(b)});
 document.body.appendChild(ring);emoteRing=ring;
}
$('lobby').addEventListener('click',function(e){
 if(mode==='game'||modeOpen||(tab!=='home'&&tab!=='emote'))return;
 var t=e.target;if(t.closest&&t.closest('button,input,select,.box,.card,nav,.top,.pick'))return;
 var c=lobbyHeroPoint(),wx=((e.clientX/c.w)*2-1)*c.half*(c.w/c.h),wy=c.look+(1-(e.clientY/c.h)*2)*c.half;
 if(Math.abs(wx-c.sx)<.75&&wy>-.05&&wy<2.05)openEmoteRing();else hideEmoteRing();
});
addEventListener('resize',hideEmoteRing);
function playLobbyEm(id){
 var e=EMOTES[id];stopLobbyEm();if(hero)stage.remove(hero.g);hero=emoteActor(myCos(),id,S.primary);stage.add(hero.g);heroKey='emote';lobbyEm={id:id,t:0};tone(520,880,.18,.2);
}
function emotePage(pg){
 var panel=el('div','charpanel'),g=el('div','grid cos');panel.appendChild(el('small','dim','Emotes are bought in the STORE. In the lobby, tap your character, then pick an emote circle. In a match: EMOTE button (keyboard: V).'));
 Object.keys(EMOTES).forEach(function(id){var e=EMOTES[id],own=hasEmote(id),on=lobbyEm&&lobbyEm.id===id;
  var c=card(e.n,e.evo?'Reward '+evoOf(e.evo).n+' level 4':own?'Owned':money(e.price,e.cur),''),row=el('div','row');
  row.appendChild(btn(on?'Stop':'Preview',function(){if(on){stopLobbyEm()}else playLobbyEm(id);show('emote',true)},false,on?'go':''));
  if(!own)row.appendChild(btn(e.evo?'Go to Evo Gun':'Buy in STORE',function(){show(e.evo?'evo':'shop')},false,'go'));
  c.appendChild(row);g.appendChild(c)});
 panel.appendChild(g);pg.appendChild(panel);
}
var evoView={};
function evoPage(pg){
 pg.appendChild(el('h3','','Evolution Weapons'));
 pg.appendChild(el('small','dim','Inti Evo: <b>'+S.core+'</b>. Earn 1 per kill, 2 per headshot, 5 for a win.'));
 var g=el('div','grid evo');
 EVO.forEach(function(e){
  var lv=evoLv(e.id),v=evoView[e.id]||4,on=skinOf(e.w)===e.id;
  var c=card(ico(e.ic)+' '+e.n,'EVO · '+WEAPONS[e.w].n+' · '+(lv?'Level '+lv+' of 4':'Locked'),'<img class="pic" alt="'+e.n+'" src="'+evoPic(e,v)+'">'),lr=el('div','row lv');
  [1,2,3,4].forEach(function(n){lr.appendChild(btn('Lv '+n,function(){evoView[e.id]=n;show('evo',true)},false,n===v?'go':''))});c.appendChild(lr);
  c.appendChild(el('small','dim','Lv '+v+': '+EVOTXT[v-1]+(v===4?' "'+EMOTES[e.em].n+'"':'')));
  var row=el('div','row');
  if(!lv)row.appendChild(btn('Unlock 100 gems',function(){if(!pay('gem',100))return;S.evo[e.id]=1;S.skins.push(e.id);if(S.own.indexOf(e.w)<0)S.own.push(e.w);S.eq[e.w]=e.id;S.primary=e.w;shots={};toast(e.n+' unlocked');redraw()},false,'go'));
  else{
   if(lv<4)row.appendChild(btn('Level up: '+EVOCOST[lv-1]+' cores',function(){var cost=EVOCOST[lv-1];if(S.core<cost){toast('Not enough Evo Cores. Collect them from kills.');return}S.core-=cost;S.evo[e.id]=lv+1;evoView[e.id]=lv+1;prevKey='';heroKey='';toast(lv+1===4?'Max level! Emote '+EMOTES[e.em].n+' terbuka':e.n+' reached level '+(lv+1));sWin(true);redraw()},false,'go'));
   row.appendChild(btn(on&&S.primary===e.w?'Equipped':'Equip',function(){S.eq[e.w]=e.id;S.primary=e.w;prevKey='';heroKey='';redraw()},on&&S.primary===e.w));
  }
  c.appendChild(row);g.appendChild(c)});
 g.appendChild(card('Add Evo Cores','10 cores. In-game currency only, not real money.','',btn('Trade 40 gems',function(){if(pay('gem',40)){S.core+=10;redraw()}})));
 pg.appendChild(g);
}
function stepper(parent,label,key,lo,hi){var r=el('div','row step');r.appendChild(el('span','',label));
 function go(d){return function(){S[key]=clamp((S[key]|0)+d,lo,hi);save();show(tab,true)}}
 r.appendChild(btn('−',go(-1),S[key]<=lo));r.appendChild(el('b','f',String(S[key])));r.appendChild(btn('+',go(1),S[key]>=hi));parent.appendChild(r)}
function options(parent,list,value,set){var r=el('div','row');list.forEach(function(o){r.appendChild(btn(o[1],function(){set(o[0]);save();show(tab,true)},false,o[0]===value?'go':''))});parent.appendChild(r)}
var modeOpen=false;
function modeInfo(){
 if(S.mode==='rank')return TIERS[tierOf(S.rank.pts)][0]+' '+S.rank.pts+' pts';
 var d={mudah:'Easy',normal:'Normal',sulit:'Hard'}[S.diff];
 if(S.mode==='br')return 'Shrinking zone · '+S.foes+' enemies · '+d;
 return (S.mode==='duel'?'1 vs 1':S.mode==='wave'?S.allies+' allies':(S.allies+1)+' vs '+S.foes)+' · '+d;
}
function modePage(pg){
 var box=el('div','box modebox'),head=el('div','row head');head.appendChild(el('h3','','Match mode'));
 head.appendChild(btn('Back',function(){modeOpen=false;show('home')}));box.appendChild(head);
 function title(t){box.appendChild(el('b','f',t))}
 title('Choose mode');var cards=el('div','fg-modes');Object.keys(MODES).forEach(function(k,i){var tile=btn('',function(){S.mode=k;save();show('home',true)},false,'fg-mode '+(S.mode===k?'selected':''));tile.style.setProperty('--mode-hue',String(185+i*29));if(k==='br')tile.classList.add('br-art');tile.appendChild(el('span','fg-mode-symbol',ico('mode-'+(['br','rank','tim','dm','wave','sniper','pisau','duel'].indexOf(k)>=0?k:'dm'))));tile.appendChild(el('strong','',MODES[k][0]));tile.appendChild(el('small','',MODES[k][1]));tile.setAttribute('aria-pressed',String(S.mode===k));cards.appendChild(tile)});box.appendChild(cards);
 box.appendChild(el('small','dim',MODES[S.mode][1]));
 if(S.mode==='br'&&!MAPS[S.map].br){S.map=MAPS.findIndex(function(m){return m.br})}
 title(S.mode==='br'?'City map':'Map');options(box,MAPS.map(function(m,i){return[i,m.n]}).filter(function(o){return S.mode!=='br'||MAPS[o[0]].br}),S.map,function(v){S.map=v});if(S.mode==='br')box.appendChild(el('small','dim','Battle Royale is played on city maps only.'));
 if(S.mode==='rank')box.appendChild(rankCard());else{
  if(S.mode==='duel')box.appendChild(el('small','dim','Duels are always 1 vs 1.'));else{
   title('Players');if(S.mode!=='br')stepper(box,'Teammates','allies',0,9);stepper(box,S.mode==='wave'?'Wave strength':'Enemies','foes',1,12)}
  title('Kesulitan');options(box,[['mudah','Easy'],['normal','Normal'],['sulit','Hard']],S.diff,function(v){S.diff=v});
 }
 var foot=el('div','row main');foot.appendChild(btn('Selesai',function(){modeOpen=false;show('home')}));foot.appendChild(btn('START',function(){modeOpen=false;startMatch()},false,'go'));box.appendChild(foot);
 pg.appendChild(box);
}
function show(t,keep){
 tab=t;document.body.dataset.fgTab=t;var pg=$('page'),top=pg.scrollTop;pg.innerHTML='';wallet();
 Array.prototype.forEach.call($('nav').children,function(b){b.className=b.dataset.t===t?'on':''});
 hideEmoteRing();if(t!=='emote'&&t!=='home')stopLobbyEm();stage.visible=(t==='home'&&!modeOpen||t==='char'||t==='hero'||t==='emote');if(t!=='char'&&t!=='hero')tryCos=null;dressHero();document.body.classList.toggle('chartab',t==='char'||t==='hero'||t==='emote');
 var g=el('div','grid');
 if(t==='home'){
  if(modeOpen)modePage(pg);else{
   var h=el('div','home');h.appendChild(el('div','space'));
   var top=el('div','row main');top.appendChild(btn('START',startMatch,false,'go start'));top.appendChild(btn('MODE',function(){modeOpen=true;stopLobbyEm();show('home')},false,'start mode'));h.appendChild(top);
   h.appendChild(el('div','pick','<b>'+MODES[S.mode][0]+'</b> · '+MAPS[S.map].n+' · '+modeInfo()+' · '+TIER_ICON[tierOf(S.rank.pts)]+' '+TIERS[tierOf(S.rank.pts)][0]));
   var box=el('div','box');box.appendChild(el('b','f','Emote'));box.appendChild(el('small','dim',ownedEmotes().length?'Tap your character, then pick an emote circle.':'You have no emotes yet. Buy one in the STORE, then tap your character.'));box.appendChild(btn('Stop emote',function(){stopLobbyEm();dressHero()}));h.appendChild(box);
   pg.appendChild(h);
  }
 }
 if(t==='friends'){var fh=el('div','box');fh.id='fg-friends';fh.textContent='Connecting to friends service…';pg.appendChild(fh);if(window.FGFriends)window.FGFriends.mount(fh)}
 if(t==='hero')heroPage(pg);
 if(t==='char')charPage(pg);
 if(t==='emote')emotePage(pg);
 if(t==='evo')evoPage(pg);
 if(t==='shop'){
  pg.appendChild(el('h3','','Skins by weapon'));weaponPicker(pg);skinGrid(g);
  g.appendChild(card('Armor vest','Menyerap separuh damage 1 pertandingan. Punya: '+S.armor,img(pic('armor','')),btn('Buy 300 coins',function(){if(pay('coin',300)){S.armor++;redraw()}})));
  g.appendChild(card('Trade gems','800 coins. In-game currency only, not real money.',img(pic('coin','')),btn('Trade 50 gems',function(){if(pay('gem',50)){S.coin+=800;redraw()}})));
  pg.appendChild(g);
  pg.appendChild(el('h3','','Emote'));pg.appendChild(el('small','dim','New accounts start with no emotes. After buying one, tap your character in the lobby to use it.'));
  var eg=el('div','grid');Object.keys(EMOTES).forEach(function(id){var e=EMOTES[id];if(e.evo)return;var own=hasEmote(id);eg.appendChild(card(e.n,own?'Owned':money(e.price,e.cur),'',btn(own?'Owned':'Buy',function(){if(own||!pay(e.cur==='c'?'coin':'gem',e.price))return;S.emoteOwn.push(id);toast('Emote '+e.n+' unlocked');redraw()},own,'go')))});pg.appendChild(eg);
 }
 if(t==='weapon'){
  Object.keys(WEAPONS).forEach(function(id){var w=WEAPONS[id],own=S.own.indexOf(id)>=0,side=id==='p9'||id==='knife';
   var bars=[['Damage',w.dmg*(w.pel||1)/150],['Kecepatan',.075/w.rate],['Akurasi',1-w.spread/.08]].map(function(b){return '<small>'+b[0]+'</small><div class="bar"><i style="width:'+Math.round(clamp(b[1],.05,1)*100)+'%"></i></div>'}).join('');
   g.appendChild(card(w.n,w.t+(w.mag?' · '+w.mag+' rounds':''),img(pic('gun',id))+bars+'<small>Skin: '+evoIcon(skinOf(id))+SKINS[skinOf(id)][0]+'</small>',
    btn(side?'Always carried':S.primary===id?'Equipped':own?'Equip':w.price<0?'From Lucky Royale':'Buy '+w.price+' coins',function(){if(!own){if(!pay('coin',w.price))return;S.own.push(id)}S.primary=id;redraw()},side||S.primary===id||(!own&&w.price<0))));var cd=g.lastChild;cd.appendChild(btn('Choose skin',function(){skinTab=id;show('shop');var pgx=$('page');pgx.scrollTop=0}))});
  pg.appendChild(g);
 }
 if(t==='royale'){
  var b=el('div','box','<h2>Lucky Royale</h2><div id="reelwrap"><div id="reel"></div></div><p class="dim">Odds: Legendary 3% · Epic 10% · Rare 22% · 60 gems 10% · armor 10% · coins 45%. A Legendary is guaranteed by spin 30 (current count: '+S.pity+'). Duplicate skins are refunded as coins.</p>');
  var r2=el('div','row');r2.appendChild(btn('Spin 1x · 40 gems',function(){spin(1,40)},spinning,'go'));r2.appendChild(btn('Spin 10x · 360 gems',function(){spin(10,360)},spinning));b.appendChild(r2);pg.appendChild(b);
  if(!spinning){var rl=$('reel');if(lastWin.length)lastWin.slice(0,1).forEach(function(p){rl.appendChild(prizeCard(p))});else ['ar3','snx4','p94','sn4','knife4'].forEach(function(id){rl.appendChild(prizeCard({k:'skin',id:id,n:SKINS[id][0],r:3}))})}
  if(lastWin.length&&!spinning){pg.appendChild(el('h3','','Latest results'));var res=el('div','grid');lastWin.forEach(function(p){res.appendChild(prizeCard(p))});pg.appendChild(res)}
  pg.appendChild(el('h3','','Skin rewards for each weapon'));weaponPicker(pg);skinGrid(g);pg.appendChild(g);
 }
 if(t==='event'){
  var now=new Date(),day=now.getFullYear()+'-'+(now.getMonth()+1)+'-'+now.getDate(),ny=now<new Date(2027,0,8);
  g.appendChild(card('Login harian','300 coins and 30 gems every day','',btn(S.daily===day?'Claimed':'Claim',function(){S.daily=day;S.coin+=300;S.gem+=30;redraw();toast('Daily reward received')},S.daily===day)));
  g.appendChild(card('Pesta Tahun Baru 2027','400 free gems until January 7, 2027','',btn(S.claimed.ny?'Claimed':ny?'Claim':'Event berakhir',function(){S.claimed.ny=1;S.gem+=400;redraw();toast('Happy New Year! +400 gems')},S.claimed.ny||!ny)));
  [['k20','Pemburu','kill',20,1000,50],['h5','Penembak Jitu','head',5,800,60],['w1','Juara Pertama','win',1,600,80],['p5','Veteran','play',5,1500,100]].forEach(function(m){
   var v=Math.min(S.stat[m[2]],m[3]),what={kill:'Kalahkan '+m[3]+' enemies',head:'Headshot '+m[3]+' kali',win:'Menangkan '+m[3]+' pertandingan',play:'Mainkan '+m[3]+' pertandingan'}[m[2]];
   g.appendChild(card(m[1],what+' · '+m[4]+' coins + '+m[5]+' gems','<small>'+v+'/'+m[3]+'</small><div class="bar"><i style="width:'+v/m[3]*100+'%"></i></div>',
    btn(S.claimed[m[0]]?'Claimed':'Claim',function(){S.claimed[m[0]]=1;S.coin+=m[4];S.gem+=m[5];redraw()},S.claimed[m[0]]||v<m[3])))});
  pg.appendChild(g);
 }
 if(t==='rank')rankPage(pg);
 if(t==='lb')lbPage(pg);
 if(t==='about'){
  var ab=el('div','box');ab.appendChild(el('h3','','About FireGame'));
  ab.appendChild(el('small','dim','FireGame is a tactical 3D FPS that runs in your browser. All characters, weapons, and visuals are original and not affiliated with any other game.'));
  [['Version','1.4'],['Developer','GarZx'],['Team','Team FireGame'],['Engine','Custom WebGL2 renderer'],['Platform','Browser & Android (WebView)'],['Website','firegamecd.vercel.app']].forEach(function(r){ab.appendChild(el('div','row','<b class="f">'+r[0]+'</b><span>'+r[1]+'</span>'))});
  var trust=el('div','box');trust.appendChild(el('h3','','Team FireGame'));
  trust.appendChild(el('small','dim','FireGame is made by Team FireGame. Developer: GarZx. FireGame never asks for passwords from other services and never asks you to pay real money. Coins and gems are in-game only.'));
  var links=el('div','row');links.appendChild(btn('About page',function(){window.open('about.html','_blank','noopener')}));links.appendChild(btn('Privacy',function(){window.open('privacy.html','_blank','noopener')}));trust.appendChild(links);
  var evo=el('div','box');evo.appendChild(el('h3','','Evo Guns'));evo.appendChild(el('small','dim','Evo Guns are special weapons with their own icon: '+ico('evo-ar')+' Ember Dragon, '+ico('evo-sn')+' Thunder Hawk, '+ico('evo-smg')+' Neon Cobra. Level them up to level 4 to unlock their special emote.'));
  pg.appendChild(ab);pg.appendChild(trust);pg.appendChild(evo);
  var how=el('div','box');how.appendChild(el('h3','','How to play'));
  ['Move your character with the left joystick.','Drag the right side of the screen to aim, press Fire to shoot.','Pick up weapons and items on the map and stay inside the safe zone.','Survive to the end to win and climb the ranks.'].forEach(function(s,i){how.appendChild(el('small','dim',(i+1)+'. '+s))});
  pg.appendChild(how);
  var lg=el('div','box');lg.appendChild(el('h3','','Privacy & terms'));
  lg.appendChild(el('small','dim','Coins and gems are in-game currency only, not real money. Progress is saved on your device and in your account when you are logged in.'));
  lg.appendChild(btn('Open Settings',function(){show('set')},false,'go'));
  pg.appendChild(lg);
 }
 if(t==='set'){
  var box2=el('div','box'),gfx=el('div','box');
  function slider(label,key,min,max,step,host,after){var l=el('label','sl','<span>'+label+'</span>'),i=el('input'),vv=el('b','f',String(S.set[key]));i.type='range';i.min=min;i.max=max;i.step=step;i.value=S.set[key];i.id='set-'+key;i.oninput=function(){S.set[key]=+i.value;vv.textContent=String(Math.round(+i.value*100)/100);volume();applyHud();if(after)after();save()};l.appendChild(i);l.appendChild(vv);(host||box2).appendChild(l)}
  function head(host,t){host.appendChild(el('b','f',t))}
  gfx.appendChild(el('h3','','Graphics'));
  head(gfx,'Quality preset');options(gfx,[['rendah','Low'],['sedang','Medium'],['tinggi','High']],S.set.q,function(v){S.set.q=v;autoScale=1;resize();renderer.shadowMap.needsUpdate=true});
  slider('Render scale (%)','scale',50,100,5,gfx,function(){resize()});
  head(gfx,'Shadows');options(gfx,[['auto','Auto'],['off','Off'],['low','Low'],['high','High']],S.set.shadow,function(v){S.set.shadow=v;resize();renderer.shadowMap.needsUpdate=true});
  head(gfx,'Soft shadows & city light reflections');options(gfx,[[true,'On'],[false,'Off']],S.set.cityFx!==false,function(v){S.set.cityFx=v;applyCityFx();resize();renderer.shadowMap.needsUpdate=true});
  head(gfx,'Weather');options(gfx,[['auto','Auto (rain in City Street and Rain Station)'],['on','Always rain'],['off','No rain']],S.set.rain,function(v){S.set.rain=v;applyWeather()});
  slider('Rain intensity','rainAmt',.2,1,.1,gfx,function(){applyWeather()});
  head(gfx,'Color look');options(gfx,[['sinema','Cinematic'],['cerah','Vivid city'],['alami','Natural']],S.set.look,function(v){S.set.look=v;applyHud()});
  head(gfx,'Frame rate limit');options(gfx,[[0,'Unlimited'],[30,'30 FPS'],[45,'45 FPS'],[60,'60 FPS']],S.set.fpsCap,function(v){S.set.fpsCap=v});
  head(gfx,'Adaptive performance');options(gfx,[[true,'On'],[false,'Off']],S.set.adaptive!==false,function(v){S.set.adaptive=v;autoScale=1;slow=0;resize()});
  head(gfx,'Photo textures (online)');options(gfx,[[true,'On'],[false,'Off']],S.set.photoAssets!==false,togglePhotoAssets);var ps=el('small','dim');ps.id='photo-asset-status';gfx.appendChild(ps);setTimeout(photoStatus,0);
  head(gfx,'Character & weapon models');gfx.appendChild(el('small','dim',FG_SIMPLE_MODELS?'Simple low-poly models are active.':'Detailed built-in models are active.'));
  gfx.appendChild(btn(FG_SIMPLE_MODELS?'Switch to detailed models':'Switch to simple models',function(){if(!confirm('Save and reload to change models?'))return;try{localStorage.setItem('fg_simple_models',FG_SIMPLE_MODELS?'off':'on');save();location.reload()}catch(e){toast('Could not save the model choice.')}},false,'go'));
  head(gfx,'Show FPS');options(gfx,[[true,'On'],[false,'Off']],S.set.fps,function(v){S.set.fps=v;applyHud()});
  gfx.appendChild(btn('Reset graphics to defaults',function(){S.set.q='sedang';S.set.scale=100;S.set.shadow='auto';S.set.cityFx=true;S.set.rain='auto';S.set.rainAmt=.7;S.set.look='sinema';S.set.fpsCap=0;S.set.adaptive=true;autoScale=1;applyHud();applyWeather();resize();renderer.shadowMap.needsUpdate=true;save();show('set',true)}));
  box2.appendChild(el('h3','','Controls & audio'));
  slider('Sensitivity','sens',.3,2.5,.1);slider('Master volume','vol',0,1,.05);slider('Weapon volume','weaponVol',0,1,.05);slider('Room echo','reverb',0,1,.05);slider('Footstep volume','stepVol',0,1,.05);
  var tests=el('div','row');tests.appendChild(btn('Test weapon',function(){sShot('ar',.65)}));tests.appendChild(btn('Test footsteps',function(){sStep(.3)}));box2.appendChild(tests);var ss=el('small','dim');ss.id='fg-sfx-status';box2.appendChild(ss);setTimeout(audioStatus,0);
  slider('Crosshair size','csize',.6,2,.1);slider('Button opacity','alpha',.3,1,.05);
  head(box2,'Crosshair color');options(box2,[['#7dffb0','Green'],['#ffffff','White'],['#ffe14a','Yellow'],['#ff5ad0','Pink']],S.set.cross,function(v){S.set.cross=v;applyHud()});
  head(box2,'Camera');options(box2,[['tps','Third person'],['fps','First person']],S.set.view,function(v){S.set.view=v});
  head(box2,'Key hints on buttons (H toggles in a match)');options(box2,[['on','Always'],['auto','PC only'],['off','Off']],S.set.keyHints,function(v){S.set.keyHints=v;applyHud()});
  head(box2,'Button style');options(box2,[['bulat','Round'],['kotak','Square']],S.set.hudStyle,function(v){S.set.hudStyle=v;applyHud()});
  head(box2,'Auto fullscreen & landscape');options(box2,[[true,'On'],[false,'Off']],S.set.autoFull!==false,function(v){S.set.autoFull=v;if(v)enterFull()});
  box2.appendChild(btn('Edit HUD (drag & resize buttons)',function(){editHud(true)},false,'go'));
  pg.appendChild(gfx);pg.appendChild(box2);pg.appendChild(sysBox());pg.appendChild(accountBox());var ab2=el('div','box');ab2.appendChild(el('h3','','Info'));ab2.appendChild(btn('About the game',function(){show('about')},false,'go'));pg.appendChild(ab2);
 }
 pg.scrollTop=keep?top:0;
}

/* ---------- layar penuh & sistem ---------- */
function isFull(){return !!document.fullscreenElement}
async function enterFull(){
 var d=document.documentElement;
 try{if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen()}catch(e){}
 try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}
 updateRotateHint();
}
function updateRotateHint(){var h=document.getElementById('fg-rotate-hint');if(h)h.hidden=!(touch&&innerWidth<innerHeight&&document.activeElement&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA')}
addEventListener('fullscreenchange',function(){updateRotateHint();if(document.fullscreenElement&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})});
addEventListener('resize',updateRotateHint);addEventListener('focusin',updateRotateHint);addEventListener('focusout',function(){setTimeout(updateRotateHint,100)});

function toggleFull(){if(isFull()){try{document.exitFullscreen()}catch(e){}}else enterFull()}
/* sekali saat sentuhan pertama, supaya langsung layar penuh */
$('fg-landscape-button').onclick=enterFull;updateRotateHint();
$('fg-landscape-button').onclick=enterFull;updateRotateHint();
function autoFull(){if(S.set.autoFull===false||!document.documentElement)return;if(isFull()&&(!touch||!screen.orientation||!screen.orientation.type||screen.orientation.type.indexOf('landscape')===0))return;enterFull()}
['pointerdown','touchend','click','keydown'].forEach(function(n){addEventListener(n,autoFull,{capture:true,passive:true})});
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(autoFull,200)});
function sysBox(){
 var b=el('div','box');b.appendChild(el('h3','','System'));
 b.appendChild(el('small','dim','Fullscreen gives you more room. On iPhone, add the game to your home screen from the Share menu.'));
 var r=el('div','row');
 r.appendChild(btn(isFull()?'Exit fullscreen':'Fullscreen',function(){toggleFull();setTimeout(function(){show('set',true)},400)},false,'go'));
 r.appendChild(btn('Language: English',function(){setLang(getLang()==='en'?'id':'en');show('set',true)},false,'go'));
 if(USER)r.appendChild(btn('Log Out',function(){if(confirm('Log out of this account?'))logout()},false,'go'));
 b.appendChild(r);return b;
}

/* ---------- lucky royale ---------- */
var spinning=false,lastWin=[];
function prize(){
 S.pity++;var r=Math.random()*100;if(S.pity>=30)r=Math.random()*3;
 function skin(rar){var list=Object.keys(SKINS).filter(function(k){return k!=='std'&&SKINS[k][5]!==-2&&SKINS[k][4]===rar});if(rar===3)list.push('rail');
  var id=list[Math.random()*list.length|0];
  if(id==='rail'){if(S.own.indexOf('rail')>=0){S.coin+=RAR[3][2];return{k:'gun',id:'rail',n:'Rail Dragon (duplicate, +2500 coins)',r:3}}S.own.push('rail');return{k:'gun',id:'rail',n:'Rail Dragon Weapon',r:3}}
  if(S.skins.indexOf(id)>=0){S.coin+=RAR[rar][2];return{k:'skin',id:id,n:SKINS[id][0]+' (duplicate, +'+RAR[rar][2]+' coins)',r:rar}}S.skins.push(id);return{k:'skin',id:id,n:SKINS[id][0]+' · '+WEAPONS[SKINS[id][6]].n,r:rar}}
 if(r<3){S.pity=0;return skin(3)}
 if(r<13)return skin(2);
 if(r<35)return skin(Math.random()<.65?1:0);
 if(r<45){S.gem+=60;return{k:'gem',id:'',n:'60 gems',r:1}}
 if(r<55){S.armor++;return{k:'armor',id:'',n:'Armor vest',r:0}}
 var c=[100,150,250,400][Math.random()*4|0];S.coin+=c;return{k:'coin',id:'',n:c+' coins',r:0};
}
function prizeCard(p){var c=el('div','card prize',img(pic(p.k,p.id))+'<b>'+p.n+'</b><small style="color:'+RAR[p.r][1]+'">'+RAR[p.r][0]+'</small>');c.style.borderColor=RAR[p.r][1];return c}
function filler(){var ids=Object.keys(SKINS).filter(function(k){return SKINS[k][5]!==-2}),x=Math.random();if(x<.6){var id=ids[1+(Math.random()*(ids.length-1)|0)];return{k:'skin',id:id,n:SKINS[id][0],r:SKINS[id][4]}}return x<.75?{k:'coin',id:'',n:'250 coins',r:0}:x<.88?{k:'gem',id:'',n:'60 gems',r:1}:{k:'gun',id:'rail',n:'Rail Dragon',r:3}}
function spin(n,cost){
 if(spinning||mode!=='lobby'||!pay('gem',cost))return;spinning=true;
 var got=[];for(var i=0;i<n;i++)got.push(prize());save();got.sort(function(a,b){return b.r-a.r});show('royale',true);
 var reel=$('reel'),STOP=28;for(i=0;i<STOP+4;i++)reel.appendChild(prizeCard(i===STOP?got[0]:filler()));
 $('page').scrollTop=0;
 var W=reel.children[0].offsetWidth+8;reel.getBoundingClientRect();reel.style.transition='transform 3.6s cubic-bezier(.1,.7,.15,1)';reel.style.transform='translateX(calc(50% - '+(STOP*W+W/2-4)+'px))';
 var tick=0,iv=setInterval(function(){tone(900,600,.03,.12);if(++tick>16)clearInterval(iv)},180);
 setTimeout(function(){spinning=false;lastWin=got;sWin(true);toast('You got '+got[0].n);wallet();if(tab==='royale'&&mode==='lobby'&&!editing)show('royale',true)},4100);
}
TABS.forEach(function(t){var b=btn(t[1],function(){modeOpen=false;show(t[0])});b.dataset.t=t[0];$('nav').appendChild(b)});
$('snd').onclick=function(){S.mute=!S.mute;save();audio();wallet()};

/* ---------- loop utama ---------- */
var autoScale=1,frames=0,acc=0,slow=0;
function resize(){
 var w=innerWidth,h=innerHeight,q=S.set.q,dpr=window.devicePixelRatio||1;
 var ratio=(q==='rendah'?Math.min(dpr,1)*.7:q==='sedang'?Math.min(dpr,1.15):Math.min(dpr,touch?1.35:1.6))*autoScale*clamp((S.set.scale||100)/100,.5,1);
 var budget=q==='tinggi'?2200000:q==='sedang'?1500000:900000;ratio=Math.min(ratio,Math.sqrt(budget/Math.max(1,w*h)));
 var high=q==='tinggi'&&autoScale>=.7,sq=S.set.shadow||'auto',shOn=sq==='off'?false:(sq==='auto'?q!=='rendah':true)&&autoScale>=.65;
 var shSize=sq==='low'?1024:sq==='high'?(touch?2048:4096):(high?(touch?2048:4096):1024);
 renderer.setPixelRatio(ratio);renderer.hq=high;renderer.setShadowSize(shSize);document.body.classList.toggle('hq',high);renderer.setSize(w,h,false);renderer.shadowMap.enabled=shOn;renderer.soft=shOn&&S.set.cityFx!==false&&(sq==='high'||q!=='rendah')&&autoScale>=.7;renderer.shadowMap.needsUpdate=true;
 vCam.fov=w<h?68:60;[camera,vCam,lCam].forEach(function(c){c.aspect=w/h;c.updateProjectionMatrix()})
}
addEventListener('resize',resize);resize();applyHud();buildMap(S.map);setupLogin();show('home');
var last=performance.now();
var capLast=0;
function loop(now){
 requestAnimationFrame(loop);if(S.set.fpsCap>0&&now-capLast<1000/S.set.fpsCap-1.5)return;capLast=now;var raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;poseDt=Math.max(.001,dt);
 frames++;acc+=raw;
 if(acc>=1){var f=Math.round(frames/acc);if(S.set.fps)$('fps').textContent=f+' FPS';
  /* turunkan resolusi otomatis kalau tersendat */
  if(S.set.adaptive!==false&&mode==='game'&&!paused&&raw<.5&&!document.hidden){slow=f<40?slow+1:0;if(slow>=3&&autoScale>.55){autoScale=Math.max(.55,autoScale*.85);slow=0;resize()}}
  frames=0;acc=0}
 evoPulse(now);renderer.clear();renderer.wet=(mode==='game'&&S.set.cityFx!==false)?mapWet:0;
 if(mode==='game'){
  if(!paused)update(dt);
  if(mode!=='game'||!P)return;
  renderer.render(scene,camera);
  if(P.hp>0&&!(tps&&tps.on)){renderer.clearDepth();renderer.render(vScene,vCam)}
 }else if(!editing){
  renderer.point.k=0;var wide=innerWidth>innerHeight,x=wide?.55:0;stage.position.x=x;
  stage.rotation.y=Math.sin(now/2600)*.5;
  lCam.position.set(0,1.3,wide?4.6:7.4);lCam.lookAt(0,wide?1.05:.55,0);
  if(lobbyEm){lobbyEm.t+=dt;emoteStep(hero,lobbyEm.id,lobbyEm.t,Math.PI)}else if(hero&&heroKey!=='emote'){pose(hero,0,0,{t:now/1000});draw(hero);holdGun(hero,0,0)}
  if(tab==='char'||tab==='emote'){stage.rotation.y=tab==='emote'?0:now/1800;if(wide){stage.position.x=1.05;lCam.position.set(0,1.3,5.2);lCam.lookAt(0,1.12,0)}else{lCam.position.set(0,1.1,7.4);lCam.lookAt(0,.05,0)}}
  renderer.render(lScene,lCam);
 }else{renderer.render(scene,camera)}
}
requestAnimationFrame(loop);
window.__gameReady=true;
window.__ga={ups:function(){return ups},stairs:function(){return stairs},keys:function(){return keys},scene:scene,camera:camera,renderer:renderer,maps:MAPS,build:buildMap,path:path,state:function(){return{M:M,P:P,bots:bots,paused:paused,buyOpen:buyOpen,mode:mode}}};
})();
