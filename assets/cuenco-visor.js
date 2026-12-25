/* Visor 3D del cuenco. WebGL puro, sin librerias. Usa el STL real de Space Store. */
(function(){
  const VS=`attribute vec3 p;attribute vec3 n;uniform mat4 m;uniform mat4 v;varying vec3 N;varying vec3 P;varying vec3 E;
  void main(){P=p;N=mat3(m[0].xyz,m[1].xyz,m[2].xyz)*n;vec4 w=m*vec4(p,1.);E=w.xyz;gl_Position=v*w;}`;
  const FS=`precision highp float;varying vec3 N;varying vec3 P;varying vec3 E;uniform vec3 c;uniform float metal;uniform float txt;uniform sampler2D t;uniform vec3 eye;uniform vec3 nameCol;uniform float a0;
  float samp(vec2 u){return (u.x<0.||u.x>1.||u.y<0.||u.y>1.)?0.:texture2D(t,u).a;}
  void main(){vec3 n=normalize(N);vec3 V=normalize(eye-E);if(dot(n,V)<0.)n=-n;
    vec3 L=normalize(vec3(-.45,.75,.65));vec3 L2=normalize(vec3(.8,.25,.35));
    vec3 col=c;float lines=0.;
    if(metal<.5){lines=sin(P.z*7.)*.012*smoothstep(.2,.9,1.-abs(n.y));}
    if(txt>.5){float a=atan(P.y,P.x)-a0;a=mod(a+3.14159,6.28318)-3.14159;float r=length(P.xy);if(P.z>28.&&P.z<114.){float dv=125.-.1242*P.z-r;if(dv>.7&&dv<2.6)col*=.72;}
      if(r>107.&&P.z>30.&&P.z<112.){vec2 u=vec2(a*112./150.+.5,1.-(P.z-52.)/50.);
        float s=samp(u);float hi=samp(u+vec2(.006,.016))-s;float lo=samp(u-vec2(.006,.016))-s;
        col=mix(col,nameCol,s);lines+=clamp(-hi,0.,1.)*.10*s;lines-=clamp(hi,0.,1.)*.16*(1.-s);}}
    float d=max(dot(n,L),0.);float d2=max(dot(n,L2),0.);float h=pow(max(dot(n,normalize(L+V)),0.),metal>.5?60.:28.);
    float f=pow(1.-max(dot(n,V),0.),3.);
    vec3 o;
    if(metal>.5){vec3 R=reflect(-V,n);float b=.5+.5*R.y;float s=smoothstep(.35,.6,b)*.5+smoothstep(.75,.98,b)*.45+.22+.1*sin(R.x*7.);o=vec3(.86,.9,.97)*s+h*.8;}
    else o=col*(.44+.62*d+.2*d2+.1*n.y)+h*.16+f*.09*vec3(.75,.85,1.)+lines;
    gl_FragColor=vec4(o,1.);}`;
  function mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
  const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,1));
  window.VisorCuenco=function(cv,opt){
    const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:!!(opt&&opt.keep)});if(!gl)return null;
    const D=window.CUENCO,bin=Uint8Array.from(atob(D.d),c=>c.charCodeAt(0)).buffer;
    const pr=gl.createProgram();for(const[ty,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const sh=gl.createShader(ty);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(sh));return null}gl.attachShader(pr,sh)}
    gl.linkProgram(pr);gl.useProgram(pr);
    const pos=new Int16Array(bin.slice(0,D.n*6)),pf=new Float32Array(D.n*3);for(let i=0;i<pf.length;i++)pf[i]=pos[i]/200;
    const buf=(loc,data,type,norm)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,loc);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,type,norm,0,0)};
    buf('p',pf,gl.FLOAT,false);
    const ni=new Int8Array(bin.slice(D.n*6,D.n*9)),nf=new Float32Array(ni.length);for(let i=0;i<nf.length;i++)nf[i]=ni[i]/120;buf('n',nf,gl.FLOAT,false);
    const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(bin.slice(D.n*9)),gl.STATIC_DRAW);
    const U={};['m','v','c','metal','txt','t','eye','nameCol','a0'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
    const tc=document.createElement('canvas');tc.width=1024;tc.height=340;const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const S={yaw:opt.yaw||0,c1:'#ffffff',c2:'#888888',nc:'#ffffff',name:''};let raf=0;
    function setText(){const x=tc.getContext('2d');x.clearRect(0,0,1024,340);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let s=230;do{x.font='700 '+s+'px '+(opt.font||'sans-serif');s-=6}while(x.measureText(S.name).width>960&&s>40);x.fillText(S.name,512,180);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc)}
    function draw(){raf=0;const w=cv.clientWidth||600,h=cv.clientHeight||400,dp=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*dp)||cv.height!==Math.round(h*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp)}
      gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
      const c=Math.cos(S.yaw),s=Math.sin(S.yaw);
      /* z del STL hacia arriba, giro sobre el eje vertical */
      const M=new Float32Array([c,0,s,0, s,0,-c,0, 0,1,0,0, 0,-56,0,1]);
      const pitch=.36,cp=Math.cos(pitch),sp=Math.sin(pitch),asp=w/h,fov=.5;let dist=540;if(asp<1.55)dist*=1.55/asp;
      const Vw=new Float32Array([1,0,0,0, 0,cp,sp,0, 0,-sp,cp,0, 0,0,-dist,1]);
      const f=1/Math.tan(fov/2),n=50,fr=3000,P=new Float32Array([f/asp,0,0,0, 0,f,0,0, 0,0,(fr+n)/(n-fr),-1, 0,0,2*fr*n/(n-fr),0]);
      gl.uniformMatrix4fv(U.m,false,M);gl.uniformMatrix4fv(U.v,false,mul(P,Vw));gl.uniform3f(U.eye,0,dist*sp,dist*cp);gl.uniform1f(U.a0,opt.a0||0);gl.uniform3fv(U.nameCol,hex(S.nc));
      const part=(i,col,me,t)=>{gl.uniform3fv(U.c,hex(col));gl.uniform1f(U.metal,me);gl.uniform1f(U.txt,t);gl.drawElements(gl.TRIANGLES,D.r[i][1],gl.UNSIGNED_SHORT,D.r[i][0]*2)};
      part(0,S.c1,0,1);part(1,S.c2,0,0);part(2,'#ffffff',1,0)}
    const ask=()=>{if(!raf)raf=requestAnimationFrame(draw)};
    setText();
    return {S,draw,set(o){const t=o.name!==undefined&&o.name!==S.name;Object.assign(S,o);if(t)setText();ask()},refont(){setText();ask()}};
  };
})();
