import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,V as g,_,a as v,b as y,c as b,d as x,f as S,g as C,h as w,i as T,j as E,k as D,l as O,m as k,n as A,o as j,p as M,r as N,s as P,t as F,u as I,v as L,w as R,x as z,y as B,z as V}from"./three-TMay0yOE.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var H={summer_noon:{bg:2110783,exposure:1.12,sunElev:52,sunAz:-38,sunCol:0xfff3dc,sunIntensity:3.35,hemiSky:0x9ec8e8,hemiGround:2244936,hemiIntensity:1.05,envIntensity:.78,poolCol:2679996,poolIntensity:2.35,accentCol:0xffb34d,accentIntensity:0,zenith:[.34,.56,.74],horizon:[.68,.78,.8],ground:[.1,.22,.24],sunGlow:[1,.95,.82]},golden_hour:{bg:2369073,exposure:1.15,sunElev:25,sunAz:-52,sunCol:0xffc67d,sunIntensity:3.55,hemiSky:9349842,hemiGround:2960434,hemiIntensity:1,envIntensity:.74,poolCol:2415540,poolIntensity:2.45,accentCol:0xffae48,accentIntensity:2.4,zenith:[.24,.36,.58],horizon:[.92,.66,.44],ground:[.12,.16,.19],sunGlow:[1,.76,.42]},summer_night:{bg:1055780,exposure:1.08,sunElev:44,sunAz:30,sunCol:9483488,sunIntensity:1.18,hemiSky:3889272,hemiGround:1056808,hemiIntensity:.78,envIntensity:.55,poolCol:2552008,poolIntensity:3.4,accentCol:0xffaa44,accentIntensity:5.8,zenith:[.06,.11,.2],horizon:[.15,.24,.34],ground:[.04,.1,.14],sunGlow:[.45,.62,.92]}},U=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.78, h));
  col = mix(col, uGround, smoothstep(0.0, -0.35, h));
  gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), 1.0);
}
`;function W(e,t){let r=`summer_noon`,i=new g(-.5,.75,-.45).normalize(),o=new k(0xfff3dc,3.35);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.near=1,o.shadow.camera.far=42,o.shadow.camera.left=-9.2,o.shadow.camera.right=9.2,o.shadow.camera.top=9.2,o.shadow.camera.bottom=-9.2,o.shadow.bias=-35e-5,o.shadow.normalBias=.018,o.shadow.radius=2,o.target.position.set(0,2.8,0),e.add(o),e.add(o.target);let l=new B(0x9ec8e8,2244936,1.05);e.add(l);let u=new D(2679996,2.35,9,1.6);u.position.set(-1.1,2.2,1.2),e.add(u);let d=new D(0xffb34d,0,7.5,1.65);d.position.set(3.2,4.1,1.7),e.add(d);let f=null,p=null;try{f=new N(t)}catch{f=null}let m={uZenith:{value:new x},uHorizon:{value:new x},uGround:{value:new x}},h=new a,_=new s({uniforms:m,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:U,side:1,depthWrite:!1}),v=new c(60,24,14);h.add(new n(v,_));let y=new R({color:new x(7,6.5,5.2)}),b=new c(4,10,8),S=new n(b,y);h.add(S);let C=t=>{if(f)try{m.uZenith.value.setRGB(...t.zenith),m.uHorizon.value.setRGB(...t.horizon),m.uGround.value.setRGB(...t.ground),S.position.copy(i).multiplyScalar(48),y.color.setRGB(t.sunGlow[0]*7.5,t.sunGlow[1]*7,t.sunGlow[2]*6);let n=f.fromScene(h,.03);p?.dispose(),p=n.texture,e.environment=p}catch{}},w=(n,a)=>{r=n;let s=H[n],c=z.degToRad(s.sunElev),f=z.degToRad(s.sunAz);o.position.set(Math.cos(c)*Math.sin(f)*19,2.8+Math.sin(c)*19,Math.cos(c)*Math.cos(f)*19),i.copy(o.position).sub(o.target.position).normalize(),o.color.setHex(s.sunCol),o.intensity=s.sunIntensity,l.color.setHex(s.hemiSky),l.groundColor.setHex(s.hemiGround),l.intensity=s.hemiIntensity,u.color.setHex(s.poolCol),u.intensity=s.poolIntensity,d.color.setHex(s.accentCol),d.intensity=s.accentIntensity,e.environmentIntensity=s.envIntensity,e.background=new x(a??s.bg),t.toneMappingExposure=s.exposure,C(s)};return w(`summer_noon`),{sunLight:o,hemiLight:l,poolBounceLight:u,accentLight:d,sunDir:i,getMood:()=>r,applyMood:w,setPoolLightPos:(e,t,n)=>u.position.set(e,t,n),setAccentLightPos:(e,t,n)=>d.position.set(e,t,n),dispose:()=>{p?.dispose(),v.dispose(),_.dispose(),b.dispose(),y.dispose(),f?.dispose()}}}function G(){let e=null,t=null,n=null,r=null,i=null,a=!0,o=`summer_noon`,s=null,c=()=>{if(e)return;let c=window.AudioContext||window.webkitAudioContext;if(!c)return;e=new c,t=e.createGain(),t.gain.value=0,t.connect(e.destination);let l=e.sampleRate*3,u=e.createBuffer(1,l,e.sampleRate),d=u.getChannelData(0),f=0,p=0,m=0;for(let e=0;e<l;e++){let t=Math.random()*2-1;f=.997*f+t*.029,p=.985*p+t*.032,m=.95*m+t*.048,d[e]=(f+p+m)*.35}let h=e.createBufferSource();h.buffer=u,h.loop=!0;let g=e.createBiquadFilter();g.type=`bandpass`,g.frequency.value=520,g.Q.value=.85,i=e.createGain(),i.gain.value=.24,h.connect(g).connect(i).connect(t),h.start();let _=e.createOscillator();_.type=`sawtooth`,_.frequency.value=4150;let v=e.createBiquadFilter();v.type=`bandpass`,v.frequency.value=4400,v.Q.value=4.5;let y=e.createOscillator();y.frequency.value=11.5;let b=e.createGain();b.gain.value=.015,n=e.createGain(),n.gain.value=.035,y.connect(b).connect(n.gain),_.connect(v).connect(n).connect(t),_.start(),y.start(),r=e.createGain(),r.gain.value=0,r.connect(t),s=window.setInterval(()=>{if(!e||a)return;let n=e.currentTime;if(o===`summer_night`)for(let r=0;r<2;r++){let i=e.createOscillator(),a=e.createGain();i.type=`sine`,i.frequency.value=3850+Math.random()*140,a.gain.setValueAtTime(1e-4,n+r*.09),a.gain.exponentialRampToValueAtTime(.028,n+r*.09+.015),a.gain.exponentialRampToValueAtTime(1e-4,n+r*.09+.065),i.connect(a).connect(t),i.start(n+r*.09),i.stop(n+r*.09+.075)}else if(Math.random()<.48){let r=e.createOscillator(),i=e.createGain(),a=760+Math.random()*280;r.type=`sine`,r.frequency.setValueAtTime(a,n),r.frequency.exponentialRampToValueAtTime(a*1.48,n+.085),i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(.032,n+.01),i.gain.exponentialRampToValueAtTime(1e-4,n+.14),r.connect(i).connect(t),r.start(n),r.stop(n+.15)}},1750)},l=()=>{if(!e||!t||!n||!r)return;let i=e.currentTime;t.gain.setTargetAtTime(a?0:.72,i,.12),n.gain.setTargetAtTime(o===`summer_night`?1e-4:o===`golden_hour`?.022:.036,i,.25),r.gain.setTargetAtTime(o===`summer_night`?.05:1e-4,i,.25)};return{isMuted:()=>a,setMuted:t=>{a=t,a||c(),e&&e.state===`suspended`&&e.resume(),l()},setMood:e=>{o=e,l()},playWaterPlop:()=>{if(a||(c(),!e||!t))return;let n=e.currentTime,r=e.createOscillator(),i=e.createGain(),o=540+Math.random()*140;r.type=`sine`,r.frequency.setValueAtTime(o,n),r.frequency.exponentialRampToValueAtTime(o*1.75,n+.095),i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(.085,n+.012),i.gain.exponentialRampToValueAtTime(1e-4,n+.22),r.connect(i).connect(t),r.start(n),r.stop(n+.24)},dispose:()=>{s!==null&&clearInterval(s),e&&e.close()}}}function K(e){let n=document.getElementById(`canvas`),i=new T({canvas:n,antialias:!0,powerPreference:`high-performance`});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(window.innerWidth,window.innerHeight),i.outputColorSpace=f,i.toneMapping=4,i.toneMappingExposure=1.12,i.shadowMap.enabled=!0,i.shadowMap.type=1;let o=new a,s=W(o,i),c=G(),u=e.build({scene:o,renderer:i,lighting:{getMood:s.getMood,setPoolLightPos:s.setPoolLightPos,setAccentLightPos:s.setAccentLightPos,sunDir:s.sunDir}});o.add(u.group);let d=new r(34,window.innerWidth/window.innerHeight,.2,120);d.position.set(...u.defaultCamera.pos);let p=new A(d,n);p.target.set(...u.defaultCamera.target),p.enableDamping=!0,p.dampingFactor=.06,p.enablePan=!1,p.minDistance=8.5,p.maxDistance=30,p.minPolarAngle=.22,p.maxPolarAngle=Math.PI*.49,p.autoRotate=!1,p.autoRotateSpeed=.55,p.update();let m=document.getElementById(`plaque-title`),h=document.getElementById(`plaque-sub`);m&&(m.textContent=`${e.index} · ${e.title}`),h&&(h.textContent=e.subtitle);let g=t=>{s.applyMood(t,e.bgColors[t]),u.setMood(t),c.setMood(t),document.querySelectorAll(`.mood-btn`).forEach(e=>{e.classList.toggle(`active`,e.getAttribute(`data-mood`)===t)})};g(`summer_noon`),document.querySelectorAll(`.mood-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-mood`);t&&g(t)})});let _=document.getElementById(`btn-sound`),v=()=>{if(!_)return;let e=!c.isMuted();_.textContent=e?`🔊`:`🔇`,_.classList.toggle(`active`,e)};v(),_?.addEventListener(`click`,()=>{c.setMuted(!c.isMuted()),v()});let y=document.getElementById(`btn-orbit`),b=()=>{y?.classList.toggle(`active`,p.autoRotate)};y?.addEventListener(`click`,()=>{p.autoRotate=!p.autoRotate,b()});let x=()=>{d.position.set(...u.defaultCamera.pos),p.target.set(...u.defaultCamera.target),p.update()};document.getElementById(`btn-reset`)?.addEventListener(`click`,x),window.addEventListener(`keydown`,e=>{e.repeat||(e.code===`KeyH`?document.getElementById(`hud`)?.classList.toggle(`hud-hidden`):e.code===`KeyM`?(c.setMuted(!c.isMuted()),v()):e.code===`KeyO`?(p.autoRotate=!p.autoRotate,b()):e.code===`KeyR`&&x())});let S=new l,C=new t,w=0,E=0;n.addEventListener(`pointerdown`,e=>{w=e.clientX,E=e.clientY}),n.addEventListener(`pointerup`,e=>{if(Math.hypot(e.clientX-w,e.clientY-E)>6||!u.waterHitMeshes||u.waterHitMeshes.length===0||!u.triggerRipple)return;C.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1),S.setFromCamera(C,d);let t=S.intersectObjects(u.waterHitMeshes,!1);t.length>0&&(u.triggerRipple(t[0].point),c.playWaterPlop())}),window.addEventListener(`resize`,()=>{d.aspect=window.innerWidth/Math.max(1,window.innerHeight),d.updateProjectionMatrix(),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(window.innerWidth,window.innerHeight)});let D=16.67,O=performance.now(),k=0;window.__dioramaSetView=(e,t)=>{d.position.set(...e),p.target.set(...t),p.update()},window.__dioramaSetMood=g,window.__dioramaDebug=()=>({sceneId:e.id,mood:s.getMood(),fps:Number((1e3/Math.max(1,D)).toFixed(1)),avgMs:Number(D.toFixed(2)),calls:i.info.render.calls,triangles:i.info.render.triangles,geometries:i.info.memory.geometries,textures:i.info.memory.textures,programs:i.info.programs?.length??0,dpr:Number(i.getPixelRatio().toFixed(2))});function j(e){requestAnimationFrame(j);let t=Math.max(.5,e-O),n=Math.min(.05,Math.max(.001,t/1e3));O=e,k+=n,D=D*.9+Math.min(200,t)*.1,p.update(),u.update(n,k),i.render(o,d)}requestAnimationFrame(j)}var q=`
uniform float uTime;
uniform vec4 uRipples[4];

float surfaceWave(vec2 xz, float t) {
  float w = 0.0;
  w += sin(xz.x * 2.1 + t * 1.85 + xz.y * 0.8) * 0.014;
  w += cos(xz.y * 2.6 - t * 1.45 + xz.x * 0.6) * 0.011;
  w += sin((xz.x - xz.y) * 4.1 + t * 2.4) * 0.006;
  // Gentle continuous splash ripple from seated swimmer near (-0.35, -1.15)
  float dFoot = length(xz - vec2(-0.35, -1.12));
  w += sin(dFoot * 12.0 - t * 5.2) * exp(-dFoot * 1.25) * 0.011;
  for (int i = 0; i < 4; i++) {
    vec4 rp = uRipples[i];
    if (rp.w > 0.001) {
      float age = max(0.0, t - rp.z);
      if (age < 3.6) {
        float d = length(xz - rp.xy);
        float front = age * 2.3;
        float env = exp(-abs(d - front) * 3.0) * exp(-age * 0.85) * rp.w;
        w += sin((d - front) * 16.0) * env * 0.036;
      }
    }
  }
  return w;
}
`,J=`
attribute float aDepth;
varying vec3 vWorldPos;
varying float vDepth;
${q}

void main() {
  vDepth = aDepth;
  vec3 pos = position;
  float damp = smoothstep(0.0, 0.25, aDepth);
  pos.y += surfaceWave(pos.xz, uTime) * damp;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ee=`
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uSkyRef;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform float uNightMix;
varying vec3 vWorldPos;
varying float vDepth;
${q}

float wHash(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}

float wNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x),
    mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float detailRipple(vec2 p, float t) {
  float a = wNoise(p * 2.6 + vec2(t * 0.42, -t * 0.31));
  float b = wNoise(p * 5.8 + vec2(-t * 0.55, t * 0.48));
  float c = wNoise(p * 11.4 + vec2(t * 0.85, t * 0.62));
  return a * 0.5 + b * 0.32 + c * 0.18 + surfaceWave(p, t) * 7.0;
}

float roundGlint(vec2 p, float t) {
  vec2 uv = p * 3.8 + vec2(0.0, -t * 0.55);
  vec2 id = floor(uv);
  vec2 f = fract(uv) - 0.5;
  vec2 off = (vec2(wHash(id + 3.1), wHash(id + 17.7)) - 0.5) * 0.5;
  float tw = 0.5 + 0.5 * sin(t * 4.4 + wHash(id) * 25.1);
  return smoothstep(0.22, 0.03, length(f - off)) * smoothstep(0.55, 0.98, tw);
}

void main() {
  if (vDepth < -0.02) discard;
  vec2 wp = vWorldPos.xz;
  float e = 0.045;
  float h0 = detailRipple(wp, uTime);
  float hx = detailRipple(wp + vec2(e, 0.0), uTime);
  float hz = detailRipple(wp + vec2(0.0, e), uTime);
  vec2 g = vec2(h0 - hx, h0 - hz) / e;
  vec3 nW = normalize(vec3(g.x * 0.085, 1.0, g.y * 0.085));
  vec3 viewW = normalize(cameraPosition - vWorldPos);
  float fresnel = 0.04 + 0.96 * pow(1.0 - clamp(dot(nW, viewW), 0.0, 1.0), 4.0);

  float dNorm = smoothstep(0.05, 1.85, vDepth);
  vec3 waterBody = mix(uShallow, uDeep, dNorm);
  vec3 col = mix(waterBody, uSkyRef, 0.06 + fresnel * 0.46);

  // Subtle shoreline rock contact foam
  float foamNoise = wNoise(wp * 4.8 + vec2(uTime * 0.25, -uTime * 0.2));
  float shoreFoam = (1.0 - smoothstep(0.03, 0.28, vDepth)) * smoothstep(0.42, 0.72, foamNoise) * smoothstep(0.0, 0.06, vDepth);
  col = mix(col, vec3(0.84, 0.95, 0.92), clamp(shoreFoam * 0.55, 0.0, 1.0));

  // Crisp sunlight glints
  vec3 refl = reflect(-normalize(uSunDir), normalize(vec3(g.x * 0.19, 1.0, g.y * 0.19)));
  float rv = max(dot(refl, viewW), 0.0);
  float spec = pow(rv, 180.0) * 4.5 + roundGlint(wp, uTime) * pow(rv, 12.0) * 2.4;
  col += uSunCol * spec * (1.0 - 0.5 * uNightMix);

  float edgeClear = smoothstep(0.0, 0.08, vDepth);
  float alpha = clamp((0.18 + 0.24 * dNorm + fresnel * 0.28 + shoreFoam * 0.24 + clamp(spec * 0.28, 0.0, 0.36)) * edgeClear, 0.0, 0.76);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,te=`
attribute float aVFrac;
uniform float uWaterY;
varying vec3 vWorldPos;
varying vec3 vNormW;
varying float vVFrac;
${q}

void main() {
  vVFrac = aVFrac;
  vec3 pos = position;
  if (aVFrac > 0.02) {
    float wave = surfaceWave(pos.xz, uTime) * aVFrac;
    pos.y += wave;
  }
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vNormW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ne=`
uniform float uWaterY;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform float uNightMix;
varying vec3 vWorldPos;
varying vec3 vNormW;
varying float vVFrac;
${q}

float sHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}

float sNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(sHash(i), sHash(i + vec2(1.0, 0.0)), f.x),
    mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  float depth = max(0.0, uWaterY - vWorldPos.y);
  float dNorm = smoothstep(0.0, 2.0, depth);
  vec3 glassCol = mix(uShallow * 0.62, uDeep * 0.82, dNorm);

  // Shimmering vertical sunbeams / caustic curtains inside the cutaway aquarium wall
  float horizCoord = abs(vNormW.x) > 0.5 ? vWorldPos.z : vWorldPos.x;
  float shaft1 = sNoise(vec2(horizCoord * 2.6 + uTime * 0.25 + depth * 0.22, depth * 0.35 - uTime * 0.12));
  float shaft2 = sNoise(vec2(horizCoord * 5.2 - uTime * 0.32 - depth * 0.16, depth * 0.55 + uTime * 0.18));
  float shaft = pow(clamp(shaft1 * 0.6 + shaft2 * 0.55, 0.0, 1.0), 2.8) * (1.0 - dNorm * 0.55);
  glassCol += vec3(0.24, 0.92, 0.78) * shaft * (0.42 - 0.16 * uNightMix);

  // Thin crisp luminous aqua meniscus edge right along the animated top wave contour
  float rim = smoothstep(0.955, 0.998, vVFrac);
  glassCol = mix(glassCol, vec3(0.76, 1.0, 0.94), rim * 0.78);

  vec3 viewW = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - clamp(abs(dot(normalize(vNormW), viewW)), 0.0, 1.0), 3.2);
  glassCol += uSunCol * fresnel * 0.18;

  float alpha = clamp(0.22 + 0.26 * dNorm + fresnel * 0.20 + rim * 0.30, 0.22, 0.60);
  gl_FragColor = vec4(glassCol, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Y(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=[],f=[];for(let f=0;f<=i;f++){let p=f/i,m=e+(n-e)*p,h=t+(r-t)*p,g=Math.min(o,c(m,h));for(let e=0;e<=a;e++){let t=e/a,n=g+(o-g)*t;l.push(m,n,h),u.push(s[0],s[1],s[2]),d.push(t)}}for(let s=0;s<i;s++){let l=c(e+(n-e)*(s/i),t+(r-t)*(s/i)),u=c(e+(n-e)*((s+1)/i),t+(r-t)*((s+1)/i));if(!(Math.min(l,u)>=o-.02))for(let e=0;e<=a-1;e++){let t=s*(a+1)+e,n=(s+1)*(a+1)+e,r=s*(a+1)+e+1,i=(s+1)*(a+1)+e+1;f.push(t,n,r,n,i,r)}}let p=new P;return p.setAttribute(`position`,new _(l,3)),p.setAttribute(`normal`,new _(u,3)),p.setAttribute(`aVFrac`,new _(d,1)),p.setIndex(f),p}function re(e){let{x0:t,x1:r,z0:i,z1:a,westZ0:c=i,southX1:l=r,waterY:u,floorHeightFn:d}=e,f=new L;f.name=`cutawayWater`;let p=[new o(0,0,-99,0),new o(0,0,-99,0),new o(0,0,-99,0),new o(0,0,-99,0)],m=0,h={uTime:{value:0},uWaterY:{value:u},uSunDir:{value:new g(-.5,.75,-.45).normalize()},uSunCol:{value:new x(0xfff1d0)},uSkyRef:{value:new x(6662328)},uShallow:{value:new x(2668698)},uDeep:{value:new x(609868)},uNightMix:{value:0},uRipples:{value:p}},v=[],y=[],b=[],S=(e,n)=>{let o=t+(r-t)*(e/44),s=i+(a-i)*(n/44);return{gx:o,gz:s,d:u-d(o,s)}};for(let e=0;e<44;e++)for(let t=0;t<44;t++){let n=S(t,e),r=S(t+1,e),i=S(t,e+1),a=S(t+1,e+1);if(!(Math.max(n.d,r.d,i.d,a.d)<-.05))for(let e of[n,i,r,r,i,a])v.push(e.gx,u,e.gz),y.push(0,1,0),b.push(e.d)}let C=new P;C.setAttribute(`position`,new _(v,3)),C.setAttribute(`normal`,new _(y,3)),C.setAttribute(`aDepth`,new _(b,1));let w=new s({uniforms:h,vertexShader:J,fragmentShader:ee,transparent:!0,depthWrite:!1}),T=new n(C,w);T.renderOrder=3,f.add(T);let E=new s({uniforms:h,vertexShader:te,fragmentShader:ne,transparent:!0,depthWrite:!1,side:2}),D=Y(t,a,l,a,44,10,u,[0,0,1],d),O=new n(D,E);O.renderOrder=4,f.add(O);let k=Y(t,c,t,a,44,10,u,[-1,0,0],d),A=new n(k,E);A.renderOrder=4,f.add(A);let j=0;return{group:f,hitMesh:T,uniforms:h,triggerRipple:e=>{p[m].set(e.x,e.z,j,1),m=(m+1)%p.length},update:(e,t)=>{j=e,h.uTime.value=e,h.uSunDir.value.copy(t)},setMoodColors:({sunCol:e,skyRef:t,shallow:n,deep:r,nightMix:i})=>{h.uSunCol.value.setHex(e),h.uSkyRef.value.setHex(t),h.uShallow.value.setHex(n),h.uDeep.value.setHex(r),h.uNightMix.value=i}}}function ie(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256);let n=9187,r=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296);t.strokeStyle=`#4c3823`,t.lineWidth=4,t.lineCap=`round`,t.beginPath(),t.moveTo(128,224),t.quadraticCurveTo(124,150,132,64),t.moveTo(128,168),t.lineTo(74,118),t.moveTo(130,146),t.lineTo(186,102),t.stroke();let i=[`#5e8f35`,`#6ea23c`,`#7db344`,`#4f7e2d`,`#8ac14d`,`#669939`];for(let e=0;e<20;e++){let n=r()*Math.PI*2,a=r()**.72*76,o=128+Math.cos(n)*a,s=122+Math.sin(n)*a*.92,c=Math.atan2(s-135,o-128)+(r()-.5)*.7,l=22+r()*14,u=13+r()*7;t.save(),t.translate(o,s),t.rotate(c),t.fillStyle=i[e%i.length],t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-u,l,0),t.quadraticCurveTo(0,u,-l,0),t.closePath(),t.fill(),t.strokeStyle=`rgba(215, 240, 140, 0.35)`,t.lineWidth=1.6,t.beginPath(),t.moveTo(-l*.75,0),t.lineTo(l*.7,0),t.stroke(),t.restore()}let a=new b(e);return a.colorSpace=f,a.anisotropy=4,a.needsUpdate=!0,a}function ae(e,t,n=.055){let r=new i({map:e,alphaTest:.45,side:2,roughness:.78,metalness:0,envMapIntensity:.65});return r.customProgramCacheKey=()=>`diorama_leaf_v1_${n.toFixed(3)}`,r.onBeforeCompile=e=>{e.uniforms.uLeafTime=t,e.vertexShader=`uniform float uLeafTime;
varying vec3 vLeafWPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec4 lp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        vec3 lw = (modelMatrix * lp).xyz;
        float flutter = sin(uLeafTime * 2.1 + lw.x * 1.9 + lw.z * 1.5 + lw.y * 0.7) * ${n.toFixed(3)};
        transformed.x += flutter * (0.4 + uv.y * 0.6);
        transformed.y += cos(uLeafTime * 1.7 + lw.z * 2.3) * ${(n*.55).toFixed(3)} * uv.y;
        vLeafWPos = lw;`),e.fragmentShader=`varying vec3 vLeafWPos;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float crownSun = smoothstep(5.5, 9.8, vLeafWPos.y);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.84, 0.94, 0.92), diffuseColor.rgb * vec3(1.16, 1.12, 0.86), crownSun);`)},{mat:r,depthMat:new h({depthPacking:E,map:e,alphaTest:.45})}}function oe(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#8d745a`,t.fillRect(0,0,256,256);let n=31337,r=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296);for(let e=0;e<190;e++){let e=r()*256,n=r()*256,i=24+r()*68;t.strokeStyle=r()>.45?`rgba(58, 44, 32, ${.32+r()*.32})`:`rgba(176, 152, 124, ${.24+r()*.25})`,t.lineWidth=1.4+r()*2.6,t.beginPath(),t.moveTo(e,n),t.lineTo(e+(r()-.5)*6,n+i),t.stroke()}let i=new b(e);return i.colorSpace=f,i.wrapS=i.wrapT=u,i.repeat.set(2,4),i}function se(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.strokeStyle=`rgba(205, 218, 222, 0.92)`,t.lineWidth=3.2;for(let e=-128;e<=256;e+=32)t.beginPath(),t.moveTo(e,0),t.lineTo(e+128,128),t.moveTo(e,128),t.lineTo(e+128,0),t.stroke();let n=new b(e);return n.colorSpace=f,n.wrapS=n.wrapT=u,n.repeat.set(6,2),n}function ce(e){return{uTime:{value:0},uWaterY:{value:e},uCausticIntensity:{value:1},uNightMix:{value:0}}}function le(e){let t=new i({color:0xffffff,vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.68});return t.customProgramCacheKey=()=>`quarry_rock_caustics_v2`,t.onBeforeCompile=t=>{t.uniforms.uTime=e.uTime,t.uniforms.uWaterY=e.uWaterY,t.uniforms.uCausticIntensity=e.uCausticIntensity,t.uniforms.uNightMix=e.uNightMix,t.vertexShader=`varying vec3 vRockWPos;
varying vec3 vRockWNorm;
`+t.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        {
          vec4 rw = modelMatrix * vec4(transformed, 1.0);
          vRockWPos = rw.xyz;
          vRockWNorm = normalize(mat3(modelMatrix) * objectNormal);
        }`),t.fragmentShader=`
      uniform float uTime;
      uniform float uWaterY;
      uniform float uCausticIntensity;
      uniform float uNightMix;
      varying vec3 vRockWPos;
      varying vec3 vRockWNorm;

      float rHash(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p.yx + 19.19);
        return fract((p.x + p.y) * p.x);
      }

      vec2 rHash2(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.xx + p3.yz) * p3.zy);
      }

      float rNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = rHash(i);
        float b = rHash(i + vec2(1.0, 0.0));
        float c = rHash(i + vec2(0.0, 1.0));
        float d = rHash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float rFbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * rNoise(p);
          p = p * 2.09 + vec2(13.1, 7.7);
          a *= 0.5;
        }
        return v;
      }

      // Crisp lacy Voronoi boundary caustics
      float voronoiCaustic(vec2 p, float t) {
        vec2 n = floor(p);
        vec2 f = fract(p);
        float d1 = 8.0;
        float d2 = 8.0;
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = rHash2(n + g);
            o = 0.5 + 0.43 * sin(t + 6.2831 * o);
            vec2 r = g + o - f;
            float d = dot(r, r);
            if (d < d1) {
              d2 = d1;
              d1 = d;
            } else if (d < d2) {
              d2 = d;
            }
          }
        }
        float edge = sqrt(d2) - sqrt(d1);
        return pow(clamp(1.0 - edge * 3.1, 0.0, 1.0), 3.6);
      }
      `+t.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
          float rockGrain = 0.5;
          float rockWetBand = 0.0;
          float rockCaustic = 0.0;
          {
            vec3 nrm = normalize(vRockWNorm);
            vec3 aw = abs(nrm);
            aw = pow(aw, vec3(4.0));
            aw /= max(aw.x + aw.y + aw.z, 1e-4);

            // Triplanar chiseled quarry rock grain + horizontal strata + vertical fissures
            float gX = rFbm(vRockWPos.zy * 2.6) * 0.55 + rNoise(vRockWPos.zy * 11.5) * 0.28 + rNoise(vRockWPos.zy * 24.0) * 0.17;
            float gY = rFbm(vRockWPos.xz * 2.6) * 0.55 + rNoise(vRockWPos.xz * 11.5) * 0.28 + rNoise(vRockWPos.xz * 24.0) * 0.17;
            float gZ = rFbm(vRockWPos.xy * 2.6) * 0.55 + rNoise(vRockWPos.xy * 11.5) * 0.28 + rNoise(vRockWPos.xy * 24.0) * 0.17;
            rockGrain = gX * aw.x + gY * aw.y + gZ * aw.z;

            float strata = sin(vRockWPos.y * 12.5 + rockGrain * 4.8) * 0.5 + 0.5;
            float bedLine = smoothstep(0.06, 0.0, abs(fract(vRockWPos.y * 0.85 + rockGrain * 0.14) - 0.5));
            float vertFissure = smoothstep(0.72, 0.90, rNoise(vec2(vRockWPos.x * 2.4 + vRockWPos.z * 2.4, vRockWPos.y * 0.65)));
            float pit = rNoise(vRockWPos.xz * 17.0 + vRockWPos.y * 13.0);

            diffuseColor.rgb *= (0.76 + 0.44 * rockGrain)
              * (0.88 + 0.20 * strata)
              * (1.0 - bedLine * 0.26)
              * (1.0 - vertFissure * 0.24)
              * (0.90 + 0.18 * pit);

            // Strictly mask exterior dry cutaway cliff walls so they stay warm dry limestone down to y=0
            bool isExteriorWall =
              (vRockWPos.x < -4.72 && nrm.x < -0.55) ||
              (vRockWPos.x >  4.72 && nrm.x >  0.55) ||
              (vRockWPos.z < -4.72 && nrm.z < -0.55) ||
              (vRockWPos.z >  4.72 && nrm.z >  0.55);
            bool inPoolRegion = !isExteriorWall && (vRockWPos.x < 2.40) && (vRockWPos.z > -1.86);

            // Sunlit weathered limestone ledges & olive moss flecks
            float upMask = smoothstep(0.42, 0.86, nrm.y) * smoothstep(uWaterY + 0.14, uWaterY + 0.42, vRockWPos.y);
            float mossMask = upMask * smoothstep(0.55, 0.77, rFbm(vRockWPos.xz * 1.65 + vec2(4.2, -3.1)));
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.66, 0.24), mossMask * 0.82);

            // Subtle dry weathering darkening near outer plinth base
            float baseWeather = 1.0 - smoothstep(0.35, 1.6, vRockWPos.y);
            if (!inPoolRegion) {
              diffuseColor.rgb *= (1.0 - baseWeather * 0.18);
            }

            float distToWater = vRockWPos.y - uWaterY;
            if (inPoolRegion) {
              rockWetBand = smoothstep(-0.08, 0.04, distToWater) * (1.0 - smoothstep(0.05, 0.40, distToWater));
              diffuseColor.rgb *= mix(1.0, 0.52, rockWetBand);

              if (distToWater < 0.02) {
                float depth = max(0.0, uWaterY - vRockWPos.y);
                vec3 absorb = exp(-depth * vec3(0.92, 0.20, 0.26));
                vec3 deepEmerald = vec3(0.012, 0.14, 0.135);
                diffuseColor.rgb = mix(deepEmerald, diffuseColor.rgb * absorb, 0.86);

                vec2 cUv = vRockWPos.xz * 2.05 + nrm.xz * 0.22;
                float c1 = voronoiCaustic(cUv + vec2(uTime * 0.14, -uTime * 0.10), uTime * 1.45);
                float c2 = voronoiCaustic(cUv * 1.48 + vec2(-uTime * 0.11, uTime * 0.16 + 5.1), uTime * 1.75);
                float caust = clamp(c1 * 0.85 + c2 * 0.72, 0.0, 1.5);
                float facing = clamp(nrm.y * 0.82 + 0.24, 0.0, 1.0);
                float depthAtten = exp(-depth * 0.20) * smoothstep(-0.02, 0.08, depth);
                rockCaustic = caust * facing * depthAtten * uCausticIntensity;
              }
            }
          }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          {
            float bdx = dFdx(rockGrain);
            float bdy = dFdy(rockGrain);
            normal = normalize(normal + vec3(bdx, bdy, 0.0) * 1.55);
          }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor + (0.5 - rockGrain) * 0.26 - rockWetBand * 0.55, 0.16, 0.98);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          {
            vec3 cGlow = mix(vec3(0.36, 1.05, 0.88), vec3(0.18, 0.92, 0.78), uNightMix);
            totalEmissiveRadiance += cGlow * rockCaustic * (1.45 - 0.30 * uNightMix);
          }`)},t}function X(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453123;return r-Math.floor(r)}function Z(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=X(r,i,a),m=X(r+1,i,a),h=X(r,i+1,a),g=X(r+1,i+1,a),_=X(r,i,a+1),v=X(r+1,i,a+1),y=X(r,i+1,a+1),b=X(r+1,i+1,a+1),x=f(p,m,l),S=f(h,g,l),C=f(_,v,l),w=f(y,b,l);return f(f(x,S,u),f(C,w,u),d)}function ue(e){let{x:t,y:n,z:r,w:i,h:a,d:o,ry:s=0,seed:c=13,roughness:l=.095,tintHex:u=0xcbbba0,aoBottom:d=.54,cutXMin:f,cutXMax:p,cutZMin:m,cutZMax:h,cutYMin:g}=e,_=Math.max(3,Math.min(8,Math.round(i*2.8))),y=Math.max(3,Math.min(8,Math.round(a*2.8))),b=Math.max(3,Math.min(8,Math.round(o*2.8))),S=new v(i,a,o,_,y,b);s!==0&&S.rotateY(s),S.translate(t,n,r);let C=S.toNonIndexed();S.dispose();let w=C.attributes.position,T=new Float32Array(w.count*3),E=new x(u),D=.035,O=n-a*.5;for(let e=0;e<w.count;e++){let t=w.getX(e),n=w.getY(e),r=w.getZ(e),i=f!==void 0&&t<=f+D,o=p!==void 0&&t>=p-D,s=m!==void 0&&r<=m+D,u=h!==void 0&&r>=h-D,_=g!==void 0&&n<=g+D,v=Z(t*1.7+c*3.1,n*2.5,r*1.7-c*1.7)-.5,y=Z(t*4.2-c*2.3,n*4.6,r*4.2+c*2.9)-.5,b=(v*.72+y*.36)*l*2,x=(v*.45-y*.28)*l*1.05,S=(y*.72-v*.36)*l*2;!i&&!o&&(t+=b),_||(n+=x),!s&&!u&&(r+=S),i&&f!==void 0&&(t=f),o&&p!==void 0&&(t=p),s&&m!==void 0&&(r=m),u&&h!==void 0&&(r=h),_&&g!==void 0&&(n=g),w.setXYZ(e,t,n,r);let C=Math.max(0,Math.min(1,(n-O)/Math.max(.1,a))),k=(d+(1-d)*C**.52)*(.9+.18*Z(t*.85,n*4.2,r*.85));T[e*3]=E.r*k,T[e*3+1]=E.g*k,T[e*3+2]=E.b*k}return C.setAttribute(`color`,new j(T,3)),C.computeVertexNormals(),C}function de(e,t,n,r,i,a,o,s=0xa89f88){let c=new w(1,1),l=c.toNonIndexed();c.dispose();let u=l.attributes.position,d=new Float32Array(u.count*3),f=new x(s);for(let s=0;s<u.count;s++){let c=u.getX(s),l=u.getY(s),p=u.getZ(s),m=.78+.42*Z(c*1.9+o*3.7,l*2.1+o,p*1.9-o*2.1),h=l<-.2?l*.65:l,g=e+c*r*m,_=t+h*i*m,v=n+p*a*m;u.setXYZ(s,g,_,v);let y=.62+.38*Math.max(0,Math.min(1,l*.5+.5));d[s*3]=f.r*y,d[s*3+1]=f.g*y,d[s*3+2]=f.b*y}return l.setAttribute(`color`,new j(d,3)),l.computeVertexNormals(),l}var Q=4.8,fe=2.65;function $(e,t){let n=(e+1.45)/3.4,r=(t-1.55)/3.3,i=Math.min(1.3,n*n*.55+r*r*.55),a=Math.sin(e*1.15+.4)*Math.cos(t*1.05-.3)*.16+Math.sin(e*2.4-t*1.9)*.07,o=.62+i*.72+a;if(t<-.5){let e=Math.min(1,(-.5-t)/1.4);o=Math.max(o,.95+e*.9)}if(e>.7&&t>2.3){let n=Math.min(1,(e-.7)*.45+(t-2.3)*.35);o=Math.max(o,.9+n*1.35)}return Math.max(.45,Math.min(2.45,o))}function pe(){let e=-4.8,t=-1.85,n=Q,r=[],i=[],a=(e,t,n,a,o,s,c,l,u,d,f,p)=>{r.push(e,t,n,o,s,c,u,d,f);let m=.64,h=.63,g=.56;i.push(m*a,h*a,g*a,m*l,h*l,g*l,m*p,h*p,g*p)};for(let n=0;n<34;n++){let r=t+6.65*n/34,i=t+6.65*(n+1)/34;for(let t=0;t<34;t++){let n=e+7.25*t/34,o=e+7.25*(t+1)/34,s=$(n,r),c=$(o,r),l=$(n,i),u=$(o,i);a(n,s,r,.92,n,l,i,.92,o,c,r,.92),a(o,c,r,.92,n,l,i,.92,o,u,i,.92)}}let o=.34;for(let n=0;n<34;n++){let r=t+6.65*n/34,i=t+6.65*(n+1)/34,s=$(e,r),c=$(e,i);a(e,o,r,.58,e,o,i,.58,e,s,r,.85),a(e,s,r,.85,e,o,i,.58,e,c,i,.85)}for(let t=0;t<34;t++){let r=e+7.25*t/34,i=e+7.25*(t+1)/34,s=$(r,n),c=$(i,n);a(r,o,n,.58,i,o,n,.58,r,s,n,.85),a(r,s,n,.85,i,o,n,.58,i,c,n,.85)}let s=new P;return s.setAttribute(`position`,new _(r,3)),s.setAttribute(`color`,new _(i,3)),s.computeVertexNormals(),s}function me(){let e=new v(Q*2,.36,Q*2).toNonIndexed();e.translate(0,.18,0);let t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let r=t.getY(e)<.05?.52:.72;n[e*3]=.32*r,n[e*3+1]=.34*r,n[e*3+2]=.33*r}return e.setAttribute(`color`,new j(n,3)),e}function he(){let e=[];e.push(me()),e.push(pe());let t={cutXMin:-4.8,cutXMax:Q,cutZMin:-4.8,cutZMax:Q,cutYMin:.34},n=202612,r=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296),i=(r,i,a,o,s,c=.34,l=0xcbbba0,u=0,d=.085)=>{e.push(ue({x:r,y:c+i*.5,z:a,w:o,h:i,d:s,ry:u,seed:n++%997,roughness:d,tintHex:l,...t}))},a=[0xd2c3a8,0xc7b69a,0xbca98e,0xc4ba9f,0xd7c8ad],o=(e,t,o,s,c,l=.34,u=1.15,d=0)=>{let f=l,p=0;for(;f<t-.15;){let l=t-f,m=l<u*1.35?l:u*(.86+r()*.28),h=p===0?0:(r()-.5)*.06,g=a[(p+n)%a.length];i(e+h*.5,m,o-h*.5,s,c,f,g,d+(r()-.5)*.02,.085),f+=m-.03,p++}};o(-3.6,5.25,-3.55,2.4,2.5,.34,1.18,.02),o(-1.6,6.15,-3.45,2.2,2.7,.34,1.12,-.02),o(1.45,7.1,-3.6,2.1,2.4,.34,1.15,.01),o(3.6,7.45,-3.45,2.4,2.7,.34,1.15,0),o(-3.8,3.65,-2.05,2,1.4,.34,1.05,.03),o(-2,3.98,-2.1,2,1.45,.34,1.05,-.02),o(-.3,3.02,-1.78,1.55,1.25,.34,.95,.02),o(1.15,4.78,-2.15,1.85,1.45,.34,1.08,-.02),i(-3.3,.95,-3.85,2.6,1.8,5.15,0xd4c5aa,0),i(-1.4,.85,-3.9,2,1.75,6.02,0xd1c1a5,0),i(1.85,.9,-3.85,2.2,1.85,6.65,0xd6c7ac,0),i(3.55,.55,-3.5,2.5,2.6,7.05,0xd7c8ad,0),o(-4.15,3.6,-.5,1.3,2.15,.34,1.08,.01),o(-4.25,3.02,1.05,1.1,1.35,.34,.95,0),o(3.45,7.45,-1.35,2.7,2.35,.34,1.18,0),o(3.65,6.55,.35,2.3,1.55,.34,1.15,.02),i(4,1.25,-.35,1.6,2.9,6.2,0xd5c6ab,0),o(3.15,3.65,1.55,3.3,2.35,.34,1.08,0),i(2.45,2.55,1.65,1.9,1.9,.34,0xb8a88d,.03);for(let[e,t,n,r,i,a]of[[3.85,3.35,1.9,1.6,3.38,0xd4c3a2],[3.15,3.85,1.75,1.9,3.04,0xd0bf9e],[2.35,4.05,1.4,1.5,2.72,0xcab999],[1.65,4.12,1.15,1.35,2.36,0xc1b294],[1.02,4.18,1.05,1.24,1.98,0xb8aa8e],[.42,4.22,1,1.16,1.6,0xb0a388],[-.18,4.26,1,1.08,1.22,0xa89b82]])o(e,i,t,n,r,.34,1.05,0);o(4.32,2.7,4.28,.96,1.04,.34,.85,0);for(let[t,r,i,a,o]of[[-3.1,1.85,.52,.32,.44],[-2.4,3.1,.62,.28,.48],[-1.4,.55,.46,.26,.38],[-.75,2.55,.65,.32,.5],[-3.6,3.65,.48,.28,.42],[.45,1.45,.52,.24,.42],[1.15,2.75,.44,.24,.4],[-1.8,3.95,.48,.26,.4],[-2.8,.3,.55,.34,.46],[.1,-.35,.45,.28,.38]]){let s=$(t,r);e.push(de(t,s+a*.28,r,i,a,o,n++%997,0xb8ad94))}for(let t=0;t<18;t++){let t=-4.1+r()*5,i=-1.1+r()*5.2,a=$(t,i),o=.16+r()*.2;e.push(de(t,a+o*.18,i,o*1.25,o*.68,o,n++%997,0xc3b79c))}let s=e.map(e=>{let t=e.index?e.toNonIndexed():e;return t.attributes.uv||t.setAttribute(`uv`,new j(new Float32Array(t.attributes.position.count*2),2)),t}),c=F(s,!1);return s.forEach(e=>e.dispose()),c}function ge(t,r,a){let o=oe(),s=new i({map:o,color:0xa89074,roughness:.92}),c=[[[new g(1.85,4.5,-2.35),new g(1.55,5.8,-2.2),new g(1.05,7.15,-2.05),new g(.45,8.3,-1.75)],.34,.13],[[new g(1.05,7.15,-2.05),new g(-.05,7.75,-1.55),new g(-1.25,8.35,-1.05)],.17,.06],[[new g(.85,7.55,-1.95),new g(.15,8.65,-2.65),new g(-.75,9.3,-3.15)],.15,.05],[[new g(.7,7.9,-1.85),new g(1.5,8.75,-1.45),new g(2.35,9.15,-.95)],.15,.05],[[new g(.45,8.3,-1.75),new g(.35,9.3,-1.35),new g(.15,9.95,-1.05)],.14,.045],[[new g(1.45,6.3,-2.15),new g(2.25,6.95,-2.45),new g(2.95,7.45,-2.55)],.13,.05],[[new g(.45,7.55,-1.75),new g(.18,7.35,-1.05),new g(-.15,7.35,-.55)],.11,.05]],l=[];for(let[e,t,n]of c){let r=new I(e),i=new V(r,16,1,7,!1),a=i.attributes.position,o=new g;for(let e=0;e<a.count;e++){let i=Math.floor(e/8),s=Math.min(1,i/16),c=r.getPointAt(s);o.fromBufferAttribute(a,e).sub(c);let l=t+(n-t)*s;o.multiplyScalar(l).add(c),a.setXYZ(e,o.x,o.y,o.z)}i.computeVertexNormals(),l.push(i.toNonIndexed()),i.dispose()}let u=[[new g(1.85,4.7,-2.35),new g(1.55,4.1,-2),new g(1.25,3.6,-1.8)],[new g(1.85,4.7,-2.35),new g(2.25,4.2,-2.25),new g(2.55,3.8,-2.15)]];for(let[e,t,n]of u){let r=new V(new I([e,t,n]),8,.11,6,!1).toNonIndexed();l.push(r)}let f=F(l,!1);l.forEach(e=>e.dispose());let p=new n(f,s);p.castShadow=!0,p.receiveShadow=!0,t.add(p);let{mat:h,depthMat:_}=ae(a,r,.055),v=new d(.68,.68),b=new d(.68,.68).rotateY(Math.PI*.48).rotateX(.32),S=F([v,b],!1);v.dispose(),b.dispose();let w=[[.2,9.25,-1.75,1.95,1.2],[-1.15,8.65,-1.2,1.55,1],[-.65,9.45,-2.85,1.55,1.05],[1.75,9.15,-1.15,1.45,.95],[2.65,8.05,-2.35,1.25,.85],[.15,10.15,-1.4,1.4,.9],[-.1,8.05,-.55,1.15,.72]],T=48151,E=()=>(T=T*1664525+0x3c6ef35f>>>0,T/4294967296),D=1450,O=new y(S,h,D);O.customDepthMaterial=_,O.castShadow=!0,O.receiveShadow=!0;let k=new g,A=new e,j=new g,M=new C,N=new m,P=new x;for(let e=0;e<D;e++){let[t,n,r,i,a]=w[e%w.length],o=E()*Math.PI*2,s=Math.acos(2*E()-1),c=E()**.42;k.set(t+Math.sin(s)*Math.cos(o)*i*c,n+Math.cos(s)*a*c,r+Math.sin(s)*Math.sin(o)*i*c),M.set((E()-.5)*1.4,E()*Math.PI*2,(E()-.5)*1.4),A.setFromEuler(M);let l=.75+E()*.65;j.set(l,l,l),N.compose(k,A,j),O.setMatrixAt(e,N);let u=.82+E()*.34;P.setRGB(u,u*(.98+E()*.08),u*.92),O.setColorAt(e,P)}O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),t.add(O);let{mat:L,depthMat:R}=ae(a,r,.032),z=[],B=[],H=[];for(let[e,t,n,r,i,a]of[[-2.85,3.65,-1.35,1.25,0,1],[-2.45,3.65,-1.32,1.48,0,1],[-3.75,3.35,-1.32,.85,0,1],[-4.15,3.55,.45,.8,-1,0],[2.72,3.38,4.82,1.55,0,1],[3.12,3.38,4.82,1.95,0,1],[3.52,3.38,4.82,1.25,0,1],[-1.42,6.18,-4.82,2.7,0,-1],[-1.08,6.18,-4.82,3.25,0,-1],[-.78,6.08,-4.82,1.9,0,-1],[1.35,6.95,-4.82,2.45,0,-1],[1.68,7.05,-4.82,1.65,0,-1],[4.82,6.85,-1.75,2.6,1,0],[4.82,6.75,-1.38,1.7,1,0]]){let o=[];for(let s=0;s<=6;s++){let c=s/6,l=Math.sin(c*Math.PI*2+e)*.12;o.push(new g(e+i*.04+a*l,t-c*r,n+a*.04+i*l))}let s=new I(o);H.push(new V(s,10,.015,4,!1).toNonIndexed());let c=Math.round(r*14);for(let e=0;e<c;e++){let t=e/c,n=s.getPointAt(t),r=(1-t*.45)*.22;k.set(n.x+(E()-.5)*r,n.y+(E()-.5)*.08,n.z+(E()-.5)*r),M.set((E()-.5)*1.2,E()*Math.PI*2,(E()-.5)*1.2),A.setFromEuler(M);let i=(.3+E()*.28)*(1.15-t*.3);j.set(i,i,i),N.compose(k,A,j),z.push(N.clone()),B.push(new x().setRGB(.75+E()*.3,.85+E()*.2,.72+E()*.2))}}for(let[e,t,n]of[[-3.7,3.65,-2],[-2.5,3.72,-2.1],[-1.4,3.72,-2.2],[-3.2,5.2,-3.2],[-1.6,6.1,-3.1],[1.9,6.85,-3.2],[3.5,7.38,-2.8],[2.7,3.68,.3],[-4.1,3.55,-.8],[3.9,3.4,3.8]])for(let r=0;r<16;r++){k.set(e+(E()-.5)*.75,t+E()*.42,n+(E()-.5)*.65),M.set((E()-.5)*1.1,E()*Math.PI*2,(E()-.5)*1.1),A.setFromEuler(M);let r=.42+E()*.32;j.set(r,r,r),N.compose(k,A,j),z.push(N.clone()),B.push(new x().setRGB(.84+E()*.25,.94+E()*.16,.78+E()*.16))}if(H.length>0){let e=F(H,!1);H.forEach(e=>e.dispose());let r=new i({color:4544556,roughness:.9});t.add(new n(e,r))}let U=new y(S,L,z.length);return U.customDepthMaterial=R,U.castShadow=!0,U.receiveShadow=!0,z.forEach((e,t)=>{U.setMatrixAt(t,e),U.setColorAt(t,B[t])}),U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0),t.add(U),{leaves:O,ivy:U}}function _e(e){let t=new i({color:0xaab6ba,roughness:.42,metalness:.75}),r=se(),a=new i({map:r,alphaTest:.35,transparent:!1,side:2,roughness:.55,metalness:.5}),o=new L;o.position.set(0,7.45,0),e.add(o);let s=[[4.62,.95],[4.62,-2.2],[4.62,-4.62],[2.65,-4.62]],c=new M(.025,.028,1.05,8),l=[],u=[];for(let e=0;e<s.length;e++){let[t,n]=s[e],r=c.clone().translate(t,.5,n).toNonIndexed();if(u.push(r),e<s.length-1){let[r,i]=s[e+1],a=Math.hypot(r-t,i-n),o=Math.atan2(r-t,i-n),c=new M(.018,.018,a,6).rotateX(Math.PI*.5).rotateY(o).translate((t+r)*.5,.98,(n+i)*.5).toNonIndexed();u.push(c);let f=new d(a,.96).rotateY(o+Math.PI*.5).translate((t+r)*.5,.49,(n+i)*.5).toNonIndexed();l.push(f)}}c.dispose();let f=F(u,!1);u.forEach(e=>e.dispose());let m=new n(f,t);m.castShadow=!0,o.add(m);let h=F(l,!1);l.forEach(e=>e.dispose());let _=new n(h,a);_.castShadow=!0,o.add(_);let y=new L;y.position.set(4.15,7.46,-.85),y.rotation.set(0,.12,-.14),e.add(y);let b=new i({color:3497059,roughness:.4,metalness:.65}),x=new i({color:2237736,roughness:.85}),S=new i({color:0xd6dfe2,roughness:.22,metalness:.9}),C=new i({color:8277034,roughness:.72}),w=new p(.32,.028,8,22),T=new p(.295,.012,6,22),E=new M(.022,.022,.08,8).rotateX(Math.PI*.5),D=new M(.004,.004,.58,4);for(let e of[-.52,.52]){let t=new L;t.position.set(0,.34,e),t.rotation.y=Math.PI*.5;let r=new n(w,x);r.castShadow=!0,t.add(r),t.add(new n(T,S)),t.add(new n(E,S));for(let e=0;e<4;e++){let r=new n(D,S);r.rotation.z=e/4*Math.PI,t.add(r)}y.add(t)}let O=(e,t,r,i,a,o,s,c)=>{let l=new g(e,t,r),u=new g(i,a,o),d=l.distanceTo(u),f=new n(new M(s,s,d,6),c);f.position.addVectors(l,u).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new g(0,1,0),u.clone().sub(l).normalize()),f.castShadow=!0,y.add(f)};O(0,.34,-.52,0,.34,-.02,.015,b),O(0,.34,-.02,0,.78,-.14,.018,b),O(0,.34,-.02,0,.76,.35,.018,b),O(0,.72,-.12,0,.76,.35,.017,b),O(0,.72,-.12,0,.34,-.52,.014,b),O(0,.34,.52,0,.85,.32,.017,b),O(-.18,.87,.3,.18,.87,.3,.014,S);let k=new n(new v(.11,.045,.22),C);k.position.set(0,.82,-.15),y.add(k)}function ve(e,t=!0){let n=document.createElement(`canvas`);n.width=128,n.height=128;let r=n.getContext(`2d`);for(let n=0;n<8;n++)r.fillStyle=e[n%e.length],t?r.fillRect(n*16,0,16,128):r.fillRect(0,n*16,128,16);let i=new b(n);return i.colorSpace=f,i.wrapS=i.wrapT=u,i}function ye(e,t){let r=ve([`#e8dec8`,`#335266`,`#466a80`]),a=ve([`#efe7d5`,`#2c485a`,`#c8734b`]),o=new i({color:0xa67948,roughness:.85}),s=new i({map:r,roughness:.88,side:2}),c=new i({map:a,roughness:.92,side:2}),l=new L;l.position.set(3.25,3.66,1.25),l.rotation.y=-.82,e.add(l);let u=new v(.04,.04,.82);for(let e of[-.26,.26]){let t=new n(u,o);t.position.set(e,.14,.04),t.rotation.x=-.18,t.castShadow=!0,l.add(t)}let d=new n(new v(.5,.025,.72),s);d.position.set(0,.22,-.02),d.rotation.x=.42,d.castShadow=!0,l.add(d);let f=new I([new g(2.38,3.7,2.02),new g(1.86,3.7,2.02),new g(1.52,3.68,2.02),new g(1.42,3.5,2.02),new g(1.4,3.16,2.02),new g(1.42,2.86,2.02)]),p=.62,m=[],h=[],y=[];for(let e=0;e<=18;e++){let t=e/18,n=f.getPointAt(t),r=Math.sin(t*Math.PI*3)*.012;m.push(n.x+r,n.y,n.z-p*.5,n.x-r,n.y,n.z+p*.5),h.push(0,t,1,t)}for(let e=0;e<18;e++){let t=e*2;y.push(t,t+1,t+2,t+1,t+3,t+2)}let b=new P;b.setAttribute(`position`,new _(m,3)),b.setAttribute(`uv`,new _(h,2)),b.setIndex(y),b.computeVertexNormals();let x=new n(b,c);x.castShadow=!0,x.receiveShadow=!0,e.add(x);let C=new i({color:0xe87358,roughness:.72});for(let[t,r,i]of[[2.45,1.52,-.45],[2.56,1.62,-.32]]){let a=new n(new v(.085,.025,.21),C);a.position.set(t,3.67,r),a.rotation.y=i,a.castShadow=!0,e.add(a)}let w=new i({color:0xdfb976,roughness:.88}),T=new n(new M(.23,.24,.02,16),w);T.position.set(2.85,3.67,1.95),T.castShadow=!0,e.add(T);let E=new n(new M(.11,.13,.11,14),w);E.position.set(2.85,3.72,1.95),E.castShadow=!0,e.add(E);let D=new i({color:3093816,roughness:.55,metalness:.7}),O=new i({color:0xffe4ad,emissive:0xffa63d,emissiveIntensity:.1,roughness:.3});t.push(O);let k=new L;k.position.set(3.2,3.66,.58);let A=new n(new M(.085,.095,.04,10),D);A.position.y=.02,k.add(A);let j=new n(new M(.06,.065,.14,10),O);j.position.y=.11,k.add(j);let N=new n(new S(.1,.06,10),D);N.position.y=.2,k.add(N),e.add(k)}function be(e){let t=new L,r=new i({color:e.skin,roughness:.72}),a=new i({color:e.swim,roughness:.78}),o=new i({color:e.hair,roughness:.85}),s=new n(new O(.085,.08,6,10),a);s.castShadow=!0,t.add(s);let l=new L;l.position.y=.08,t.add(l);let u=new n(new O(.095,.18,6,10),r);u.position.y=.15,u.castShadow=!0,l.add(u);let d=new L;d.position.y=.34,l.add(d);let f=new n(new c(.085,12,10),r);f.position.y=.07,f.castShadow=!0,d.add(f);let p=new n(new c(.09,10,8,0,Math.PI*2,0,Math.PI*.62),o);p.position.set(0,.08,-.01),p.rotation.x=-.2,p.castShadow=!0,d.add(p);let m=e=>{let t=new L;t.position.set(e*.135,.25,0);let i=new n(new O(.032,.24,5,8),r);return i.position.y=-.14,i.castShadow=!0,t.add(i),l.add(t),t},h=m(-1),g=m(1),_=e=>{let i=new L;i.position.set(e*.065,-.02,0);let o=new n(new O(.042,.18,5,8),a);o.position.y=-.11,o.castShadow=!0,i.add(o);let s=new L;s.position.y=-.22;let c=new n(new O(.034,.2,5,8),r);return c.position.y=-.11,c.castShadow=!0,s.add(c),i.add(s),t.add(i),{thighPivot:i,shinPivot:s}},v=_(-1),y=_(1);return{root:t,thighL:v.thighPivot,thighR:y.thighPivot,shinL:v.shinPivot,shinR:y.shinPivot,armL:h,armR:g,torso:l,head:d}}K({id:`summer_quarry`,index:`01`,title:`盛夏采石场水潭`,subtitle:`拖曳旋转 · 滚轮缩放 · 点击水面激起涟漪 · H 隐藏界面`,bgColors:{summer_noon:2110783,golden_hour:2369073,summer_night:1055780},build(t){let r=new L;r.name=`diorama_summer_quarry`,t.lighting.setPoolLightPos(-1.1,2.05,1.35),t.lighting.setAccentLightPos(3.2,4.05,.58);let a=ce(fe),o=le(a),s=he(),l=new n(s,o);l.castShadow=!0,l.receiveShadow=!0,r.add(l);let u=re({x0:-4.79,x1:2.38,z0:-1.78,z1:4.79,westZ0:1.72,southX1:2.15,waterY:fe,floorHeightFn:$});r.add(u.group);let f=ie();ge(r,a.uTime,f);let p=new L;p.position.set(-.08,7.35,-.62),r.add(p);let h=new i({color:0xc29e68,roughness:.92}),_=new n(new M(.02,.02,3.65,6),h);_.position.y=-1.825,_.castShadow=!0,p.add(_);let v=new n(new M(.026,.026,.44,6),h);v.rotation.z=Math.PI*.5,v.position.y=-3.65,v.castShadow=!0,p.add(v),_e(r);let b=[];ye(r,b);let w=be({skin:0xd99b72,swim:2771032,hair:3482906});w.root.scale.setScalar(.82),w.root.position.set(-.35,3.04,-1.26),w.root.rotation.y=.12,w.thighL.rotation.x=-1.35,w.thighR.rotation.x=-1.35,w.shinL.rotation.x=1.25,w.shinR.rotation.x=1.15,w.armL.rotation.set(.28,0,-.22),w.armR.rotation.set(.28,0,.22),r.add(w.root);let T=be({skin:0xd4916a,swim:0xd9614c,hair:4927006});T.root.scale.setScalar(.82),T.root.position.set(1.96,4.02,.95),T.root.rotation.y=-1.35,T.armL.rotation.set(.08,0,-.24),T.armR.rotation.set(-.12,0,.18),T.thighR.rotation.x=-.14,T.shinR.rotation.x=.22,r.add(T.root);let E=[0xf27d32,0xf6b94e,0xe85a38,0xf49d44],D=new c(.065,8,6).scale(.65,.65,2.1),O=new S(.052,.12,4).rotateX(Math.PI*.5),k=E.map((e,t)=>{let a=new L,o=new i({color:e,roughness:.4});a.add(new n(D,o));let s=new n(O,o);return s.position.z=-.14,a.add(s),r.add(a),{node:a,tail:s,ph:t*1.65,spd:.42+t*.08,y:1.48+t%3*.25}}),A=new d(.11,.075).rotateX(-Math.PI*.5),j=new i({color:0xe0ba4c,roughness:.75,side:2}),N=new y(A,j,22),P=Array.from({length:22},(e,t)=>({x:-4.1+t*37%19*.3,z:-.9+t*53%17*.32,ph:t*.71,yaw:t*1.3}));r.add(N);let F=new d(.11,.045),I=new R({color:0xf6fafb,side:2}),z=Array.from({length:4},(e,t)=>{let i=new L,a=new n(F,I);a.position.x=-.055;let o=new n(F,I);return o.position.x=.055,i.add(a,o),r.add(i),{node:i,wL:a,wR:o,ph:t*1.55,r:3.1+t%2*1.1,y:7.4+t*.55}}),B=new c(.025,5,4),V=new R({color:new x(1.4,1.25,.75)}),H=new y(B,V,36),U=Array.from({length:36},(e,t)=>new g(-3.8+t*29%17*.45,3+t%7*.55,-1.5+t*41%15*.4));r.add(H);let W=new m,G=new g,K=new e,q=new C,J=new g(1,1,1);return{group:r,waterHitMeshes:[u.hitMesh],defaultCamera:{pos:[-15.2,13.4,15.6],target:[0,4.35,-.15]},setMood:e=>{if(e===`summer_noon`){a.uCausticIntensity.value=1.18,a.uNightMix.value=0,u.setMoodColors({sunCol:0xfff3d4,skyRef:6202032,shallow:1747086,deep:275766,nightMix:0}),V.color.setRGB(1.3,1.15,.65);for(let e of b)e.emissiveIntensity=.12}else if(e===`golden_hour`){a.uCausticIntensity.value=1.05,a.uNightMix.value=.15,u.setMoodColors({sunCol:0xffc67d,skyRef:8813970,shallow:1810054,deep:340276,nightMix:.15}),V.color.setRGB(1.5,1.1,.5);for(let e of b)e.emissiveIntensity=1.85}else{a.uCausticIntensity.value=.95,a.uNightMix.value=1,u.setMoodColors({sunCol:8959206,skyRef:1453370,shallow:1623204,deep:204840,nightMix:1}),V.color.setRGB(1.4,2.5,.7);for(let e of b)e.emissiveIntensity=3.2}},triggerRipple:e=>u.triggerRipple(e),update:(e,n)=>{a.uTime.value=n,u.update(n,t.lighting.sunDir),p.rotation.z=Math.sin(n*1.15)*.045,p.rotation.x=Math.cos(n*.85)*.03,w.shinL.rotation.x=1.25+Math.sin(n*2.6)*.22,w.shinR.rotation.x=1.25-Math.sin(n*2.6)*.22,w.torso.rotation.x=.06+Math.sin(n*1.2)*.035,w.head.rotation.y=Math.sin(n*.7)*.16,T.torso.rotation.x=.08+Math.sin(n*1.4)*.025,T.head.rotation.x=.24+Math.sin(n*.9)*.05,T.head.rotation.y=Math.sin(n*.6)*.18;for(let e of k){let t=n*e.spd+e.ph,r=-1.45+Math.cos(t)*1.85,i=1.75+Math.sin(t*2)*1.25,a=-1.45+Math.cos(t+.05)*1.85,o=1.75+Math.sin((t+.05)*2)*1.25;e.node.position.set(r,e.y+Math.sin(n*1.5+e.ph)*.06,i),e.node.rotation.y=Math.atan2(a-r,o-i),e.tail.rotation.y=Math.sin(n*9.5+e.ph)*.35}for(let e=0;e<22;e++){let t=P[e],r=t.x+Math.sin(n*.28+t.ph)*.28,i=t.z+Math.cos(n*.24+t.ph)*.24,a=2.665+Math.sin(r*2.1+n*1.85+i*.8)*.014;G.set(r,a,i),q.set(0,t.yaw+n*.14,0),K.setFromEuler(q),W.compose(G,K,J),N.setMatrixAt(e,W)}N.instanceMatrix.needsUpdate=!0;for(let e of z){let t=n*.52+e.ph,r=.6+Math.cos(t)*e.r,i=-.8+Math.sin(t)*e.r*.85,a=e.y+Math.sin(n*1.4+e.ph)*.35;e.node.position.set(r,a,i),e.node.rotation.y=-t+Math.PI*.5;let o=Math.sin(n*14+e.ph*2)*.55;e.wL.rotation.z=o,e.wR.rotation.z=-o}for(let e=0;e<36;e++){let t=U[e];G.set(t.x+Math.sin(n*.55+e)*.35,t.y+Math.cos(n*.7+e*1.3)*.25,t.z+Math.cos(n*.45+e*.9)*.35);let r=.55+.45*Math.sin(n*2.2+e*1.7);J.setScalar(r),W.compose(G,K.identity(),J),H.setMatrixAt(e,W)}H.instanceMatrix.needsUpdate=!0},dispose:()=>{s.dispose(),o.dispose(),f.dispose()}}}});