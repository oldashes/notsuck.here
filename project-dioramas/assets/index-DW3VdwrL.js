import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,U as y,V as b,W as x,_ as S,a as C,b as w,c as T,d as E,f as D,g as O,h as k,i as A,j,k as M,l as N,m as P,n as F,o as I,p as ee,q as L,r as R,s as z,t as te,u as B,v as V,w as ne,x as re,y as H,z as ie}from"./three-V8nR-L3k.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ae={summer_noon:{bg:2110783,exposure:1.12,sunElev:52,sunAz:-38,sunCol:0xfff3dc,sunIntensity:3.35,hemiSky:0x9ec8e8,hemiGround:2244936,hemiIntensity:1.05,envIntensity:.78,poolCol:2679996,poolIntensity:2.35,accentCol:0xffb34d,accentIntensity:0,zenith:[.34,.56,.74],horizon:[.68,.78,.8],ground:[.1,.22,.24],sunGlow:[1,.95,.82]},golden_hour:{bg:2369073,exposure:1.15,sunElev:25,sunAz:-52,sunCol:0xffc67d,sunIntensity:3.55,hemiSky:9349842,hemiGround:2960434,hemiIntensity:1,envIntensity:.74,poolCol:2415540,poolIntensity:2.45,accentCol:0xffae48,accentIntensity:2.4,zenith:[.24,.36,.58],horizon:[.92,.66,.44],ground:[.12,.16,.19],sunGlow:[1,.76,.42]},summer_night:{bg:1055780,exposure:1.08,sunElev:44,sunAz:30,sunCol:9483488,sunIntensity:1.18,hemiSky:3889272,hemiGround:1056808,hemiIntensity:.78,envIntensity:.55,poolCol:2552008,poolIntensity:3.4,accentCol:0xffaa44,accentIntensity:5.8,zenith:[.06,.11,.2],horizon:[.15,.24,.34],ground:[.04,.1,.14],sunGlow:[.45,.62,.92]}},oe=`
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
`;function se(e,t){let n=`summer_noon`,i=new L(-.5,.75,-.45).normalize(),a=new k(0xfff3dc,3.35);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.near=1,a.shadow.camera.far=42,a.shadow.camera.left=-9.2,a.shadow.camera.right=9.2,a.shadow.camera.top=9.2,a.shadow.camera.bottom=-9.2,a.shadow.bias=-35e-5,a.shadow.normalBias=.018,a.shadow.radius=2,a.target.position.set(0,2.8,0),e.add(a),e.add(a.target);let o=new w(0x9ec8e8,2244936,1.05);e.add(o);let c=new h(2679996,2.35,9,1.6);c.position.set(-1.1,2.2,1.2),e.add(c);let l=new h(0xffb34d,0,7.5,1.65);l.position.set(3.2,4.1,1.7),e.add(l);let u=null,d=null;try{u=new A(t)}catch{u=null}let f={uZenith:{value:new D},uHorizon:{value:new D},uGround:{value:new D}},p=new b,g=new s({uniforms:f,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:oe,side:1,depthWrite:!1}),_=new y(60,24,14);p.add(new r(_,g));let x=new m({color:new D(7,6.5,5.2)}),S=new y(4,10,8),C=new r(S,x);p.add(C);let T=t=>{if(u)try{f.uZenith.value.setRGB(...t.zenith),f.uHorizon.value.setRGB(...t.horizon),f.uGround.value.setRGB(...t.ground),C.position.copy(i).multiplyScalar(48),x.color.setRGB(t.sunGlow[0]*7.5,t.sunGlow[1]*7,t.sunGlow[2]*6);let n=u.fromScene(p,.03);d?.dispose(),d=n.texture,e.environment=d}catch{}},E=(r,s)=>{n=r;let u=ae[r],d=v.degToRad(u.sunElev),f=v.degToRad(u.sunAz);a.position.set(Math.cos(d)*Math.sin(f)*19,2.8+Math.sin(d)*19,Math.cos(d)*Math.cos(f)*19),i.copy(a.position).sub(a.target.position).normalize(),a.color.setHex(u.sunCol),a.intensity=u.sunIntensity,o.color.setHex(u.hemiSky),o.groundColor.setHex(u.hemiGround),o.intensity=u.hemiIntensity,c.color.setHex(u.poolCol),c.intensity=u.poolIntensity,l.color.setHex(u.accentCol),l.intensity=u.accentIntensity,e.environmentIntensity=u.envIntensity,e.background=new D(s??u.bg),t.toneMappingExposure=u.exposure,T(u)};return E(`summer_noon`),{sunLight:a,hemiLight:o,poolBounceLight:c,accentLight:l,sunDir:i,getMood:()=>n,applyMood:E,setPoolLightPos:(e,t,n)=>c.position.set(e,t,n),setAccentLightPos:(e,t,n)=>l.position.set(e,t,n),dispose:()=>{d?.dispose(),_.dispose(),g.dispose(),S.dispose(),x.dispose(),u?.dispose()}}}function ce(){let e=null,t=null,n=null,r=null,i=null,a=null,o=!0,s=`summer_noon`,c=null,l=()=>{if(e)return;let l=window.AudioContext||window.webkitAudioContext;if(!l)return;e=new l,n=e.createGain(),n.gain.value=0,n.connect(e.destination);let u=e.sampleRate*3,d=e.createBuffer(1,u,e.sampleRate);t=d;let f=d.getChannelData(0),p=0,m=0,h=0;for(let e=0;e<u;e++){let t=Math.random()*2-1;p=.997*p+t*.029,m=.985*m+t*.032,h=.95*h+t*.048,f[e]=(p+m+h)*.35}let g=e.createBufferSource();g.buffer=d,g.loop=!0;let _=e.createBiquadFilter();_.type=`bandpass`,_.frequency.value=520,_.Q.value=.85,a=e.createGain(),a.gain.value=.24,g.connect(_).connect(a).connect(n),g.start();let v=e.createOscillator();v.type=`sawtooth`,v.frequency.value=4150;let y=e.createBiquadFilter();y.type=`bandpass`,y.frequency.value=4400,y.Q.value=4.5;let b=e.createOscillator();b.frequency.value=11.5;let x=e.createGain();x.gain.value=.015,r=e.createGain(),r.gain.value=.035,b.connect(x).connect(r.gain),v.connect(y).connect(r).connect(n),v.start(),b.start(),i=e.createGain(),i.gain.value=0,i.connect(n),c=window.setInterval(()=>{if(!e||o)return;let t=e.currentTime;if(s===`summer_night`)for(let r=0;r<2;r++){let i=e.createOscillator(),a=e.createGain();i.type=`sine`,i.frequency.value=3850+Math.random()*140,a.gain.setValueAtTime(1e-4,t+r*.09),a.gain.exponentialRampToValueAtTime(.028,t+r*.09+.015),a.gain.exponentialRampToValueAtTime(1e-4,t+r*.09+.065),i.connect(a).connect(n),i.start(t+r*.09),i.stop(t+r*.09+.075)}else if(Math.random()<.48){let r=e.createOscillator(),i=e.createGain(),a=760+Math.random()*280;r.type=`sine`,r.frequency.setValueAtTime(a,t),r.frequency.exponentialRampToValueAtTime(a*1.48,t+.085),i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.032,t+.01),i.gain.exponentialRampToValueAtTime(1e-4,t+.14),r.connect(i).connect(n),r.start(t),r.stop(t+.15)}},1750)},u=()=>{if(!e||!n||!r||!i)return;let t=e.currentTime;n.gain.setTargetAtTime(o?0:.72,t,.12),r.gain.setTargetAtTime(s===`summer_night`?1e-4:s===`golden_hour`?.022:.036,t,.25),i.gain.setTargetAtTime(s===`summer_night`?.05:1e-4,t,.25)};return{isMuted:()=>o,setMuted:t=>{o=t,o||l(),e&&e.state===`suspended`&&e.resume(),u()},setMood:e=>{s=e,u()},playWaterPlop:()=>{if(o||(l(),!e||!n))return;let t=e.currentTime,r=e.createOscillator(),i=e.createGain(),a=540+Math.random()*140;r.type=`sine`,r.frequency.setValueAtTime(a,t),r.frequency.exponentialRampToValueAtTime(a*1.75,t+.095),i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.085,t+.012),i.gain.exponentialRampToValueAtTime(1e-4,t+.22),r.connect(i).connect(n),r.start(t),r.stop(t+.24)},playWaterSplash:()=>{if(o||(l(),!e||!n||!t))return;let r=e.currentTime,i=e.createBufferSource();i.buffer=t,i.loop=!1;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.setValueAtTime(1350,r),a.frequency.exponentialRampToValueAtTime(420,r+.55),a.Q.value=.7;let s=e.createGain();s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(.28,r+.025),s.gain.exponentialRampToValueAtTime(1e-4,r+.65),i.connect(a).connect(s).connect(n),i.start(r,Math.random()*1.2,.7);let c=e.createOscillator(),u=e.createGain();c.type=`sine`,c.frequency.setValueAtTime(165,r),c.frequency.exponentialRampToValueAtTime(62,r+.22),u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(.16,r+.015),u.gain.exponentialRampToValueAtTime(1e-4,r+.28),c.connect(u).connect(n),c.start(r),c.stop(r+.3)},dispose:()=>{c!==null&&clearInterval(c),e&&e.close()}}}function le(e){let n=document.getElementById(`canvas`),r=new C({canvas:n,antialias:!0,powerPreference:`high-performance`});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setSize(window.innerWidth,window.innerHeight),r.outputColorSpace=t,r.toneMapping=4,r.toneMappingExposure=1.12,r.shadowMap.enabled=!0,r.shadowMap.type=1;let i=new b,a=se(i,r),o=ce(),s=e.build({scene:i,renderer:r,lighting:{getMood:a.getMood,setPoolLightPos:a.setPoolLightPos,setAccentLightPos:a.setAccentLightPos,sunDir:a.sunDir},audio:{playWaterSplash:o.playWaterSplash}});i.add(s.group);let c=new f(34,window.innerWidth/window.innerHeight,.2,120);c.position.set(...s.defaultCamera.pos);let l=new R(c,n);l.target.set(...s.defaultCamera.target),l.enableDamping=!0,l.dampingFactor=.06,l.enablePan=!1,l.minDistance=8.5,l.maxDistance=30,l.minPolarAngle=.22,l.maxPolarAngle=Math.PI*.49,l.autoRotate=!1,l.autoRotateSpeed=.55,l.update();let p=document.getElementById(`plaque-title`),m=document.getElementById(`plaque-sub`);p&&(p.textContent=`${e.index} · ${e.title}`),m&&(m.textContent=e.subtitle);let h=t=>{a.applyMood(t,e.bgColors[t]),s.setMood(t),o.setMood(t),document.querySelectorAll(`.mood-btn`).forEach(e=>{e.classList.toggle(`active`,e.getAttribute(`data-mood`)===t)})};h(`summer_noon`),document.querySelectorAll(`.mood-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-mood`);t&&h(t)})});let g=document.getElementById(`btn-sound`),_=()=>{if(!g)return;let e=!o.isMuted();g.textContent=e?`🔊`:`🔇`,g.classList.toggle(`active`,e)};_(),g?.addEventListener(`click`,()=>{o.setMuted(!o.isMuted()),_()});let v=document.getElementById(`btn-orbit`),y=()=>{v?.classList.toggle(`active`,l.autoRotate)};v?.addEventListener(`click`,()=>{l.autoRotate=!l.autoRotate,y()});let x=()=>{c.position.set(...s.defaultCamera.pos),l.target.set(...s.defaultCamera.target),l.update()};document.getElementById(`btn-reset`)?.addEventListener(`click`,x),window.addEventListener(`keydown`,e=>{e.repeat||(e.code===`KeyH`?document.getElementById(`hud`)?.classList.toggle(`hud-hidden`):e.code===`KeyM`?(o.setMuted(!o.isMuted()),_()):e.code===`KeyO`?(l.autoRotate=!l.autoRotate,y()):e.code===`KeyR`&&x())});let S=new d,w=new u,T=0,E=0;n.addEventListener(`pointerdown`,e=>{T=e.clientX,E=e.clientY}),n.addEventListener(`pointerup`,e=>{if(Math.hypot(e.clientX-T,e.clientY-E)>6||!s.waterHitMeshes||s.waterHitMeshes.length===0||!s.triggerRipple)return;w.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1),S.setFromCamera(w,c);let t=S.intersectObjects(s.waterHitMeshes,!1);t.length>0&&(s.triggerRipple(t[0].point),o.playWaterPlop())}),window.addEventListener(`resize`,()=>{c.aspect=window.innerWidth/Math.max(1,window.innerHeight),c.updateProjectionMatrix(),r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setSize(window.innerWidth,window.innerHeight)});let D=16.67,O=performance.now(),k=0,A=!1;window.__dioramaSetView=(e,t)=>{c.position.set(...e),l.target.set(...t),l.update()},window.__dioramaSetMood=h,window.__dioramaSetSimTime=(e,t=!0)=>{k=e,A=t,s.update(.016,k),r.render(i,c)},window.__dioramaAdvanceSim=e=>{A=!0,k+=e,s.update(e,k),r.render(i,c)},window.__dioramaDebug=()=>({sceneId:e.id,mood:a.getMood(),ready:!s.isReady||s.isReady(),simTime:Number(k.toFixed(2)),fps:Number((1e3/Math.max(1,D)).toFixed(1)),avgMs:Number(D.toFixed(2)),calls:r.info.render.calls,triangles:r.info.render.triangles,geometries:r.info.memory.geometries,textures:r.info.memory.textures,programs:r.info.programs?.length??0,dpr:Number(r.getPixelRatio().toFixed(2)),telemetry:s.getTelemetry?s.getTelemetry():void 0});function j(e){requestAnimationFrame(j);let t=Math.max(.5,e-O),n=Math.min(.05,Math.max(.001,t/1e3));O=e,A||(k+=n),D=D*.9+Math.min(200,t)*.1,l.update(),A||s.update(n,k),r.render(i,c)}requestAnimationFrame(j)}var ue=`
uniform float uTime;
uniform vec4 uRipples[8];

float surfaceWave(vec2 xz, float t) {
  float w = 0.0;
  w += sin(xz.x * 2.1 + t * 1.85 + xz.y * 0.8) * 0.014;
  w += cos(xz.y * 2.6 - t * 1.45 + xz.x * 0.6) * 0.011;
  w += sin((xz.x - xz.y) * 4.1 + t * 2.4) * 0.006;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    if (rp.w > 0.001) {
      float age = max(0.0, t - rp.z);
      if (age < 3.6) {
        float d = length(xz - rp.xy);
        float front = age * 2.3;
        float env = exp(-abs(d - front) * 2.8) * exp(-age * 0.85) * rp.w;
        w += sin((d - front) * 16.0) * env * 0.036;
      }
    }
  }
  return w;
}
`,de=`
attribute float aDepth;
varying vec3 vWorldPos;
varying float vDepth;
${ue}

void main() {
  vDepth = aDepth;
  vec3 pos = position;
  float damp = smoothstep(0.0, 0.25, aDepth);
  pos.y += surfaceWave(pos.xz, uTime) * damp;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,U=`
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uSkyRef;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform float uNightMix;
varying vec3 vWorldPos;
varying float vDepth;
${ue}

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
`,W=`
attribute float aVFrac;
uniform float uWaterY;
varying vec3 vWorldPos;
varying vec3 vNormW;
varying float vVFrac;
${ue}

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
`,G=`
uniform float uWaterY;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform float uNightMix;
varying vec3 vWorldPos;
varying vec3 vNormW;
varying float vVFrac;
${ue}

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
`;function fe(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=[],f=[];for(let f=0;f<=i;f++){let p=f/i,m=e+(n-e)*p,h=t+(r-t)*p,g=Math.min(o,c(m,h));for(let e=0;e<=a;e++){let t=e/a,n=g+(o-g)*t;l.push(m,n,h),u.push(s[0],s[1],s[2]),d.push(t)}}for(let s=0;s<i;s++){let l=c(e+(n-e)*(s/i),t+(r-t)*(s/i)),u=c(e+(n-e)*((s+1)/i),t+(r-t)*((s+1)/i));if(!(Math.min(l,u)>=o-.02))for(let e=0;e<=a-1;e++){let t=s*(a+1)+e,n=(s+1)*(a+1)+e,r=s*(a+1)+e+1,i=(s+1)*(a+1)+e+1;f.push(t,n,r,n,i,r)}}let p=new N;return p.setAttribute(`position`,new V(l,3)),p.setAttribute(`normal`,new V(u,3)),p.setAttribute(`aVFrac`,new V(d,1)),p.setIndex(f),p}function pe(e){let{x0:t,x1:n,z0:i,z1:a,westZ0:o=i,southX1:c=n,waterY:u,floorHeightFn:d}=e,f=new H;f.name=`cutawayWater`;let p=Array.from({length:8},()=>new l(0,0,-99,0)),m=0,h={uTime:{value:0},uWaterY:{value:u},uSunDir:{value:new L(-.5,.75,-.45).normalize()},uSunCol:{value:new D(0xfff1d0)},uSkyRef:{value:new D(6662328)},uShallow:{value:new D(2668698)},uDeep:{value:new D(609868)},uNightMix:{value:0},uRipples:{value:p}},g=[],_=[],v=[],y=(e,r)=>{let o=t+(n-t)*(e/44),s=i+(a-i)*(r/44);return{gx:o,gz:s,d:u-d(o,s)}};for(let e=0;e<44;e++)for(let t=0;t<44;t++){let n=y(t,e),r=y(t+1,e),i=y(t,e+1),a=y(t+1,e+1);if(!(Math.max(n.d,r.d,i.d,a.d)<-.05))for(let e of[n,i,r,r,i,a])g.push(e.gx,u,e.gz),_.push(0,1,0),v.push(e.d)}let b=new N;b.setAttribute(`position`,new V(g,3)),b.setAttribute(`normal`,new V(_,3)),b.setAttribute(`aDepth`,new V(v,1));let x=new s({uniforms:h,vertexShader:de,fragmentShader:U,transparent:!0,depthWrite:!1}),S=new r(b,x);S.renderOrder=3,f.add(S);let C=new s({uniforms:h,vertexShader:W,fragmentShader:G,transparent:!0,depthWrite:!1,side:2}),w=fe(t,a,c,a,44,10,u,[0,0,1],d),T=new r(w,C);T.renderOrder=4,f.add(T);let E=fe(t,o,t,a,44,10,u,[-1,0,0],d),O=new r(E,C);O.renderOrder=4,f.add(O);let k=0;return{group:f,hitMesh:S,uniforms:h,triggerRipple:(e,t=1)=>{p[m].set(e.x,e.z,k,t),m=(m+1)%p.length},update:(e,t)=>{k=e,h.uTime.value=e,h.uSunDir.value.copy(t)},setMoodColors:({sunCol:e,skyRef:t,shallow:n,deep:r,nightMix:i})=>{h.uSunCol.value.setHex(e),h.uSkyRef.value.setHex(t),h.uShallow.value.setHex(n),h.uDeep.value.setHex(r),h.uNightMix.value=i}}}function me(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let n=e.getContext(`2d`);n.clearRect(0,0,256,256);let r=9187,i=()=>(r=r*1664525+0x3c6ef35f>>>0,r/4294967296);n.strokeStyle=`#4c3823`,n.lineWidth=4,n.lineCap=`round`,n.beginPath(),n.moveTo(128,224),n.quadraticCurveTo(124,150,132,64),n.moveTo(128,168),n.lineTo(74,118),n.moveTo(130,146),n.lineTo(186,102),n.stroke();let a=[`#5e8f35`,`#6ea23c`,`#7db344`,`#4f7e2d`,`#8ac14d`,`#669939`];for(let e=0;e<20;e++){let t=i()*Math.PI*2,r=i()**.72*76,o=128+Math.cos(t)*r,s=122+Math.sin(t)*r*.92,c=Math.atan2(s-135,o-128)+(i()-.5)*.7,l=22+i()*14,u=13+i()*7;n.save(),n.translate(o,s),n.rotate(c),n.fillStyle=a[e%a.length],n.beginPath(),n.moveTo(-l,0),n.quadraticCurveTo(0,-u,l,0),n.quadraticCurveTo(0,u,-l,0),n.closePath(),n.fill(),n.strokeStyle=`rgba(215, 240, 140, 0.35)`,n.lineWidth=1.6,n.beginPath(),n.moveTo(-l*.75,0),n.lineTo(l*.7,0),n.stroke(),n.restore()}let o=new B(e);return o.colorSpace=t,o.anisotropy=4,o.needsUpdate=!0,o}function he(t,n,r=.055){let i=new e({map:t,alphaTest:.45,side:2,roughness:.78,metalness:0,envMapIntensity:.65});return i.customProgramCacheKey=()=>`diorama_leaf_v1_${r.toFixed(3)}`,i.onBeforeCompile=e=>{e.uniforms.uLeafTime=n,e.vertexShader=`uniform float uLeafTime;
varying vec3 vLeafWPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec4 lp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        vec3 lw = (modelMatrix * lp).xyz;
        float flutter = sin(uLeafTime * 2.1 + lw.x * 1.9 + lw.z * 1.5 + lw.y * 0.7) * ${r.toFixed(3)};
        transformed.x += flutter * (0.4 + uv.y * 0.6);
        transformed.y += cos(uLeafTime * 1.7 + lw.z * 2.3) * ${(r*.55).toFixed(3)} * uv.y;
        vLeafWPos = lw;`),e.fragmentShader=`varying vec3 vLeafWPos;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float crownSun = smoothstep(5.5, 9.8, vLeafWPos.y);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.84, 0.94, 0.92), diffuseColor.rgb * vec3(1.16, 1.12, 0.86), crownSun);`)},{mat:i,depthMat:new M({depthPacking:c,map:t,alphaTest:.45})}}function ge(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let n=e.getContext(`2d`);n.fillStyle=`#8d745a`,n.fillRect(0,0,256,256);let r=31337,i=()=>(r=r*1664525+0x3c6ef35f>>>0,r/4294967296);for(let e=0;e<190;e++){let e=i()*256,t=i()*256,r=24+i()*68;n.strokeStyle=i()>.45?`rgba(58, 44, 32, ${.32+i()*.32})`:`rgba(176, 152, 124, ${.24+i()*.25})`,n.lineWidth=1.4+i()*2.6,n.beginPath(),n.moveTo(e,t),n.lineTo(e+(i()-.5)*6,t+r),n.stroke()}let a=new B(e);return a.colorSpace=t,a.wrapS=a.wrapT=g,a.repeat.set(2,4),a}function _e(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let n=e.getContext(`2d`);n.clearRect(0,0,128,128),n.strokeStyle=`rgba(205, 218, 222, 0.92)`,n.lineWidth=3.2;for(let e=-128;e<=256;e+=32)n.beginPath(),n.moveTo(e,0),n.lineTo(e+128,128),n.moveTo(e,128),n.lineTo(e+128,0),n.stroke();let r=new B(e);return r.colorSpace=t,r.wrapS=r.wrapT=g,r.repeat.set(6,2),r}function ve(e){return{uTime:{value:0},uWaterY:{value:e},uCausticIntensity:{value:1},uNightMix:{value:0}}}function ye(t){let n=new e({color:0xffffff,vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.68});return n.customProgramCacheKey=()=>`quarry_rock_caustics_v2`,n.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.uniforms.uWaterY=t.uWaterY,e.uniforms.uCausticIntensity=t.uCausticIntensity,e.uniforms.uNightMix=t.uNightMix,e.vertexShader=`varying vec3 vRockWPos;
varying vec3 vRockWNorm;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        {
          vec4 rw = modelMatrix * vec4(transformed, 1.0);
          vRockWPos = rw.xyz;
          vRockWNorm = normalize(mat3(modelMatrix) * objectNormal);
        }`),e.fragmentShader=`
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
      `+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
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
          }`)},n}function K(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453123;return r-Math.floor(r)}function be(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=K(r,i,a),m=K(r+1,i,a),h=K(r,i+1,a),g=K(r+1,i+1,a),_=K(r,i,a+1),v=K(r+1,i,a+1),y=K(r,i+1,a+1),b=K(r+1,i+1,a+1),x=f(p,m,l),S=f(h,g,l),C=f(_,v,l),w=f(y,b,l);return f(f(x,S,u),f(C,w,u),d)}function xe(e){let{x:t,y:n,z:r,w:i,h:a,d:o,ry:s=0,seed:c=13,roughness:l=.095,tintHex:u=0xcbbba0,aoBottom:d=.54,cutXMin:f,cutXMax:p,cutZMin:m,cutZMax:h,cutYMin:g}=e,_=Math.max(3,Math.min(8,Math.round(i*2.8))),v=Math.max(3,Math.min(8,Math.round(a*2.8))),y=Math.max(3,Math.min(8,Math.round(o*2.8))),b=new z(i,a,o,_,v,y);s!==0&&b.rotateY(s),b.translate(t,n,r);let x=b.toNonIndexed();b.dispose();let S=x.attributes.position,C=new Float32Array(S.count*3),w=new D(u),E=.035,O=n-a*.5;for(let e=0;e<S.count;e++){let t=S.getX(e),n=S.getY(e),r=S.getZ(e),i=f!==void 0&&t<=f+E,o=p!==void 0&&t>=p-E,s=m!==void 0&&r<=m+E,u=h!==void 0&&r>=h-E,_=g!==void 0&&n<=g+E,v=be(t*1.7+c*3.1,n*2.5,r*1.7-c*1.7)-.5,y=be(t*4.2-c*2.3,n*4.6,r*4.2+c*2.9)-.5,b=(v*.72+y*.36)*l*2,x=(v*.45-y*.28)*l*1.05,T=(y*.72-v*.36)*l*2;!i&&!o&&(t+=b),_||(n+=x),!s&&!u&&(r+=T),i&&f!==void 0&&(t=f),o&&p!==void 0&&(t=p),s&&m!==void 0&&(r=m),u&&h!==void 0&&(r=h),_&&g!==void 0&&(n=g),S.setXYZ(e,t,n,r);let D=Math.max(0,Math.min(1,(n-O)/Math.max(.1,a))),k=(d+(1-d)*D**.52)*(.9+.18*be(t*.85,n*4.2,r*.85));C[e*3]=w.r*k,C[e*3+1]=w.g*k,C[e*3+2]=w.b*k}return x.setAttribute(`color`,new T(C,3)),x.computeVertexNormals(),x}function Se(e,t,n,r,i,a,o,s=0xa89f88){let c=new O(1,1),l=c.toNonIndexed();c.dispose();let u=l.attributes.position,d=new Float32Array(u.count*3),f=new D(s);for(let s=0;s<u.count;s++){let c=u.getX(s),l=u.getY(s),p=u.getZ(s),m=.78+.42*be(c*1.9+o*3.7,l*2.1+o,p*1.9-o*2.1),h=l<-.2?l*.65:l,g=e+c*r*m,_=t+h*i*m,v=n+p*a*m;u.setXYZ(s,g,_,v);let y=.62+.38*Math.max(0,Math.min(1,l*.5+.5));d[s*3]=f.r*y,d[s*3+1]=f.g*y,d[s*3+2]=f.b*y}return l.setAttribute(`color`,new T(d,3)),l.computeVertexNormals(),l}var Ce=new te,we=new L,Te=new L,Ee=new L,De=new L;function Oe(e){let t=new H;t.name=`mixamo_root_${e.split(`/`).pop()??`swimmer`}`;let r=new H;t.add(r);let i=!1,a=null,o=null,s=new Map,c=null,l=null,u=null,d=null,f=null,p=null,m=[],h=null,g=null,_=Ce.loadAsync(e).then(e=>{let t=e.scene;o=t,r.add(t),t.traverse(e=>{if(e.isMesh){let t=e;t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n){if(!e||!e.isMeshStandardMaterial)continue;let n=e;(n.transparent||/hair|eyelash|lash/i.test(t.name+` `+n.name))&&(n.alphaTest=Math.max(n.alphaTest,.35),n.transparent=!1,n.depthWrite=!0,n.side=2),n.metalness=Math.min(n.metalness,.14),n.roughness=Math.max(.42,n.roughness),n.needsUpdate=!0,m.push({mat:n,baseRough:n.roughness})}}let t=e.name.toLowerCase();!l&&t.includes(`lefthand`)&&!t.includes(`thumb`)&&!t.includes(`index`)&&!t.includes(`middle`)&&!t.includes(`ring`)&&!t.includes(`pinky`)?l=e:!u&&t.includes(`righthand`)&&!t.includes(`thumb`)&&!t.includes(`index`)&&!t.includes(`middle`)&&!t.includes(`ring`)&&!t.includes(`pinky`)?u=e:!d&&t.includes(`leftfoot`)&&!t.includes(`toe`)?d=e:!f&&t.includes(`rightfoot`)&&!t.includes(`toe`)?f=e:!p&&t.endsWith(`hips`)&&(p=e)}),a=new I(t);for(let t of e.animations){let e=t.name,n=a.clipAction(t);s.set(e,n)}i=!0,g?(y(g.clip,g.localSec,g.opts),g=null):h?(v(h.clip,h.opts),h=null):s.has(`idle`)&&v(`idle`,{fadeSec:0})}).catch(t=>{console.error(`Failed to load Mixamo swimmer GLB ${e}:`,t)}),v=(e,t={})=>{if(!i||!a){h={clip:e,opts:t},g=null;return}let r=s.get(e);if(!r)return;let o=t.fadeSec??.28,l=t.timeScale??1,u=t.loopOnce??!1;if(c===e){r.timeScale=l;return}let d=c?s.get(c):void 0;if(r.reset(),r.enabled=!0,r.setEffectiveTimeScale(l),r.setEffectiveWeight(1),u?(r.setLoop(n,1),r.clampWhenFinished=!0):(r.setLoop(ne,1/0),r.clampWhenFinished=!1),r.play(),typeof t.startTime==`number`){let e=Math.max(.01,r.getClip().duration);r.time=(t.startTime%e+e)%e}d&&d!==r&&o>.01&&d.crossFadeTo(r,o,!1),c=e},y=(e,t,r={})=>{if(!i||!a){g={clip:e,localSec:t,opts:r},h=null;return}let o=s.get(e);if(!o)return;for(let[t,n]of s)t!==e&&(n.stop(),n.setEffectiveWeight(0));let l=Math.max(.01,o.getClip().duration),u=r.loopOnce??!1,d=u?Math.max(0,Math.min(l-.001,t)):(t%l+l)%l;o.reset(),o.enabled=!0,o.setLoop(u?n:ne,u?1:1/0),o.clampWhenFinished=u,o.setEffectiveWeight(1),o.setEffectiveTimeScale(1),o.play(),o.time=d,a.update(0),c=e},b=e=>{i&&a&&a.update(e)},x=(e,n=1)=>{if(!i||!l||!u)return;let a=Math.max(0,Math.min(1,n));if(a<=.001)return;t.updateMatrixWorld(!0),l.getWorldPosition(we),u.getWorldPosition(Te),Ee.addVectors(we,Te).multiplyScalar(.5);let o=De.subVectors(e,Ee).multiplyScalar(a),s=t.quaternion.clone().invert();o.applyQuaternion(s),r.position.add(o),t.updateMatrixWorld(!0)},S=()=>{t.updateMatrixWorld(!0);let e=[Number(t.position.x.toFixed(3)),Number(t.position.y.toFixed(3)),Number(t.position.z.toFixed(3))],n=e;p&&(p.getWorldPosition(De),n=[Number(De.x.toFixed(3)),Number(De.y.toFixed(3)),Number(De.z.toFixed(3))]);let r=e[1];d&&f&&(d.getWorldPosition(we),f.getWorldPosition(Te),r=Number(Math.min(we.y,Te.y).toFixed(3)));let i=e[1];return l&&u&&(l.getWorldPosition(we),u.getWorldPosition(Te),i=Number(((we.y+Te.y)*.5).toFixed(3))),{clip:c,root:e,yaw:Number(t.rotation.y.toFixed(3)),hips:n,minFootY:r,handsY:i}},C=-1;return{root:t,modelOffset:r,isReady:()=>i,readyPromise:_,play:v,seek:y,update:b,snapHandsToWorld:x,getTelemetry:S,setWetness:e=>{if(!i)return;let t=Math.max(0,Math.min(1,e));if(!(Math.abs(t-C)<.02)){C=t;for(let e of m)e.mat.roughness=Math.max(.22,e.baseRough*(1-t*.56))}},dispose:()=>{a?.stopAllAction(),o?.traverse(e=>{if(e.isMesh){let t=e;t.geometry.dispose();let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n){if(!e)continue;let t=e;t.map?.dispose(),t.normalMap?.dispose(),t.roughnessMap?.dispose(),t.dispose()}}})}}}function ke(t){let n=new H;n.name=`splashEffects`;let o=new re(.017,0),s=new e({color:0xe6faf8,emissive:9826276,emissiveIntensity:.22,roughness:.12,transparent:!0,opacity:.78}),c=new _(o,s,64);c.frustumCulled=!1,c.renderOrder=5,n.add(c);let l=Array.from({length:64},()=>({active:!1,pos:new L(0,-100,0),vel:new L,age:0,maxAge:.7,size:1})),u=new ie(.14,.23,24).rotateX(-Math.PI*.5),d=[];for(let e=0;e<10;e++){let e=new m({color:0xeafffb,transparent:!0,opacity:0,depthWrite:!1,side:2}),t=new r(u,e);t.visible=!1,t.renderOrder=5,n.add(t),d.push({mesh:t,mat:e,state:{active:!1,x:0,z:0,age:0,maxAge:1.5,startScale:.5,endScale:3.4}})}let f=0,p=0,h=9137,g=()=>(h=h*1664525+0x3c6ef35f>>>0,h/4294967296),v=new i,y=new a,b=new L;for(let e=0;e<64;e++)b.set(0,0,0),v.compose(l[e].pos,y,b),c.setMatrixAt(e,v);c.instanceMatrix.needsUpdate=!0;let x=(e,t,n=1)=>{let r=d[p];p=(p+1)%10,r.state.active=!0,r.state.x=e,r.state.z=t,r.state.age=0,r.state.maxAge=1.15+n*.38,r.state.startScale=.45*n,r.state.endScale=2.6*n,r.mesh.visible=!0};return{group:n,spawnSplash:(e,n,r=1)=>{let i=Math.round(18+14*r);for(let a=0;a<i;a++){let o=l[f];f=(f+1)%64;let s=a/i*Math.PI*2+(g()-.5)*.45,c=.06+g()*.2,u=(.42+g()*.85)*(.65+.42*r);o.active=!0,o.age=0,o.maxAge=.45+g()*.36,o.size=(.55+g()*.5)*(.78+.22*r),o.pos.set(e+Math.cos(s)*c,t+.04,n+Math.sin(s)*c),o.vel.set(Math.cos(s)*u,(1.4+g()*1.65)*(.6+.42*r),Math.sin(s)*u)}x(e,n,1.15*r)},spawnWakeFoam:x,clear:()=>{for(let e=0;e<64;e++)l[e].active=!1,b.set(0,0,0),v.compose(l[e].pos,y,b),c.setMatrixAt(e,v);c.instanceMatrix.needsUpdate=!0;for(let e of d)e.state.active=!1,e.mesh.visible=!1},update:e=>{let n=Math.min(.05,Math.max(.001,e)),r=!1;for(let e=0;e<64;e++){let i=l[e];if(i.active){if(r=!0,i.age+=n,i.vel.y-=9.2*n,i.pos.addScaledVector(i.vel,n),i.age>=i.maxAge||i.pos.y<t-.05)i.active=!1,b.set(0,0,0);else{let e=1-i.age/i.maxAge,t=1+Math.min(.8,Math.abs(i.vel.y)*.16);b.set(i.size*e,i.size*e*t,i.size*e)}v.compose(i.pos,y,b),c.setMatrixAt(e,v)}}r&&(c.instanceMatrix.needsUpdate=!0);for(let e of d){let r=e.state;if(!r.active)continue;r.age+=n;let i=r.age/r.maxAge;if(i>=1){r.active=!1,e.mesh.visible=!1;continue}let a=1-(1-i)**2.2,o=r.startScale+(r.endScale-r.startScale)*a;e.mesh.position.set(r.x,t+.016,r.z),e.mesh.scale.setScalar(o),e.mat.opacity=(1-i)*(1-i)*.58}},dispose:()=>{o.dispose(),s.dispose(),u.dispose(),d.forEach(e=>e.mat.dispose())}}}var Ae=4.8,q=2.65;function J(e,t){let n=(e+1.45)/3.4,r=(t-1.55)/3.3,i=Math.min(1.3,n*n*.55+r*r*.55),a=Math.sin(e*1.15+.4)*Math.cos(t*1.05-.3)*.16+Math.sin(e*2.4-t*1.9)*.07,o=.62+i*.72+a;if(t<-.5){let e=Math.min(1,(-.5-t)/1.4);o=Math.max(o,.95+e*.9)}if(e>.7&&t>2.3){let n=Math.min(1,(e-.7)*.45+(t-2.3)*.35);o=Math.max(o,.9+n*1.35)}return Math.max(.45,Math.min(2.45,o))}function je(){let e=-4.8,t=-1.85,n=Ae,r=[],i=[],a=(e,t,n,a,o,s,c,l,u,d,f,p)=>{r.push(e,t,n,o,s,c,u,d,f);let m=.64,h=.63,g=.56;i.push(m*a,h*a,g*a,m*l,h*l,g*l,m*p,h*p,g*p)};for(let n=0;n<34;n++){let r=t+6.65*n/34,i=t+6.65*(n+1)/34;for(let t=0;t<34;t++){let n=e+7.25*t/34,o=e+7.25*(t+1)/34,s=J(n,r),c=J(o,r),l=J(n,i),u=J(o,i);a(n,s,r,.92,n,l,i,.92,o,c,r,.92),a(o,c,r,.92,n,l,i,.92,o,u,i,.92)}}let o=.34;for(let n=0;n<34;n++){let r=t+6.65*n/34,i=t+6.65*(n+1)/34,s=J(e,r),c=J(e,i);a(e,o,r,.58,e,o,i,.58,e,s,r,.85),a(e,s,r,.85,e,o,i,.58,e,c,i,.85)}for(let t=0;t<34;t++){let r=e+7.25*t/34,i=e+7.25*(t+1)/34,s=J(r,n),c=J(i,n);a(r,o,n,.58,i,o,n,.58,r,s,n,.85),a(r,s,n,.85,i,o,n,.58,i,c,n,.85)}let s=new N;return s.setAttribute(`position`,new V(r,3)),s.setAttribute(`color`,new V(i,3)),s.computeVertexNormals(),s}function Me(){let e=new z(Ae*2,.36,Ae*2).toNonIndexed();e.translate(0,.18,0);let t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let r=t.getY(e)<.05?.52:.72;n[e*3]=.32*r,n[e*3+1]=.34*r,n[e*3+2]=.33*r}return e.setAttribute(`color`,new T(n,3)),e}function Ne(){let e=[];e.push(Me()),e.push(je());let t={cutXMin:-4.8,cutXMax:Ae,cutZMin:-4.8,cutZMax:Ae,cutYMin:.34},n=202612,r=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296),i=(r,i,a,o,s,c=.34,l=0xcbbba0,u=0,d=.085)=>{e.push(xe({x:r,y:c+i*.5,z:a,w:o,h:i,d:s,ry:u,seed:n++%997,roughness:d,tintHex:l,...t}))},a=[0xd2c3a8,0xc7b69a,0xbca98e,0xc4ba9f,0xd7c8ad],o=(e,t,o,s,c,l=.34,u=1.15,d=0)=>{let f=l,p=0;for(;f<t-.15;){let l=t-f,m=l<u*1.35?l:u*(.86+r()*.28),h=p===0?0:(r()-.5)*.06,g=a[(p+n)%a.length];i(e+h*.5,m,o-h*.5,s,c,f,g,d+(r()-.5)*.02,.085),f+=m-.03,p++}};o(-3.6,5.25,-3.55,2.4,2.5,.34,1.18,.02),o(-1.6,6.15,-3.45,2.2,2.7,.34,1.12,-.02),o(1.45,7.1,-3.6,2.1,2.4,.34,1.15,.01),o(3.6,7.45,-3.45,2.4,2.7,.34,1.15,0),o(-3.8,3.65,-2.05,2,1.4,.34,1.05,.03),o(-2,3.98,-2.1,2,1.45,.34,1.05,-.02),o(-.32,2.58,-1.68,1.75,1.35,.34,.95,0),i(-.32,.47,-1.68,1.75,1.35,2.55,0xd1c2a7,0,.028),o(1.15,4.78,-2.15,1.85,1.45,.34,1.08,-.02),i(-3.3,.95,-3.85,2.6,1.8,5.15,0xd4c5aa,0),i(-1.4,.85,-3.9,2,1.75,6.02,0xd1c1a5,0),i(1.85,.9,-3.85,2.2,1.85,6.65,0xd6c7ac,0),i(3.55,.55,-3.5,2.5,2.6,7.05,0xd7c8ad,0),o(-4.15,3.6,-.5,1.3,2.15,.34,1.08,.01),o(-4.25,3.02,1.05,1.1,1.35,.34,.95,0),o(3.45,7.45,-1.35,2.7,2.35,.34,1.18,0),o(3.65,6.55,-.35,2.3,1.35,.34,1.15,.02),i(4,1.25,-.85,1.6,2.2,6.2,0xd5c6ab,0),o(3.15,3.65,1.55,3.3,2.35,.34,1.08,0),i(2.45,2.55,1.65,1.9,1.9,.34,0xb8a88d,.03);for(let[e,t,n,r,i,a]of[[3.95,3.135,1.7,.83,3.38,0xd4c3a2],[3.425,3.95,1.55,.8,3.04,0xd0bf9e],[2.3,4.075,.7,1.15,2.72,0xcab999],[1.6,4.075,.7,1.15,2.36,0xc1b294],[.9,4.075,.7,1.15,1.98,0xb8aa8e],[.2,4.1,.7,1.1,1.6,0xb0a388],[-.5,4.125,.7,1.05,1.22,0xa89b82]])o(e,i,t,n,r,.34,1.05,0);o(4.5,2.7,4.175,.6,1.25,.34,.85,0);for(let[t,r,i,a,o]of[[-3.1,1.85,.52,.32,.44],[-2.4,3.1,.62,.28,.48],[-1.4,.55,.46,.26,.38],[-.75,2.55,.65,.32,.5],[-3.6,3.65,.48,.28,.42],[.45,1.45,.52,.24,.42],[1.15,2.75,.44,.24,.4],[-1.8,3.95,.48,.26,.4],[-2.8,.3,.55,.34,.46],[.1,-.35,.45,.28,.38]]){let s=J(t,r);e.push(Se(t,s+a*.28,r,i,a,o,n++%997,0xb8ad94))}for(let t=0;t<18;t++){let t=-4.1+r()*5,i=-1.1+r()*5.2,a=J(t,i),o=.16+r()*.2;e.push(Se(t,a+o*.18,i,o*1.25,o*.68,o,n++%997,0xc3b79c))}let s=e.map(e=>{let t=e.index?e.toNonIndexed():e;return t.attributes.uv||t.setAttribute(`uv`,new T(new Float32Array(t.attributes.position.count*2),2)),t}),c=F(s,!1);return s.forEach(e=>e.dispose()),c}function Pe(t,n,s){let c=ge(),l=new e({map:c,color:0xa89074,roughness:.92}),u=[[[new L(1.85,4.5,-2.35),new L(1.55,5.8,-2.2),new L(1.05,7.15,-2.05),new L(.45,8.3,-1.75)],.34,.13],[[new L(1.05,7.15,-2.05),new L(-.05,7.75,-1.55),new L(-1.25,8.35,-1.05)],.17,.06],[[new L(.85,7.55,-1.95),new L(.15,8.65,-2.65),new L(-.75,9.3,-3.15)],.15,.05],[[new L(.7,7.9,-1.85),new L(1.5,8.75,-1.45),new L(2.35,9.15,-.95)],.15,.05],[[new L(.45,8.3,-1.75),new L(.35,9.3,-1.35),new L(.15,9.95,-1.05)],.14,.045],[[new L(1.45,6.3,-2.15),new L(2.25,6.95,-2.45),new L(2.95,7.45,-2.55)],.13,.05],[[new L(.45,7.55,-1.75),new L(.1,7.42,-.75),new L(-.18,7.45,.36),new L(-.28,7.52,.62)],.13,.045]],d=[];for(let[e,t,n]of u){let r=new E(e),i=new o(r,16,1,7,!1),a=i.attributes.position,s=new L;for(let e=0;e<a.count;e++){let i=Math.floor(e/8),o=Math.min(1,i/16),c=r.getPointAt(o);s.fromBufferAttribute(a,e).sub(c);let l=t+(n-t)*o;s.multiplyScalar(l).add(c),a.setXYZ(e,s.x,s.y,s.z)}i.computeVertexNormals(),d.push(i.toNonIndexed()),i.dispose()}let f=[[new L(1.85,4.7,-2.35),new L(1.55,4.1,-2),new L(1.25,3.6,-1.8)],[new L(1.85,4.7,-2.35),new L(2.25,4.2,-2.25),new L(2.55,3.8,-2.15)]];for(let[e,t,n]of f){let r=new o(new E([e,t,n]),8,.11,6,!1).toNonIndexed();d.push(r)}let m=F(d,!1);d.forEach(e=>e.dispose());let h=new r(m,l);h.castShadow=!0,h.receiveShadow=!0,t.add(h);let{mat:g,depthMat:v}=he(s,n,.055),y=new p(.68,.68),b=new p(.68,.68).rotateY(Math.PI*.48).rotateX(.32),x=F([y,b],!1);y.dispose(),b.dispose();let C=[[.2,9.25,-1.75,1.95,1.2],[-1.15,8.65,-1.2,1.55,1],[-.65,9.45,-2.85,1.55,1.05],[1.75,9.15,-1.15,1.45,.95],[2.65,8.05,-2.35,1.25,.85],[.15,10.15,-1.4,1.4,.9],[-.18,8.1,.1,1.25,.78]],w=48151,T=()=>(w=w*1664525+0x3c6ef35f>>>0,w/4294967296),O=1450,k=new _(x,g,O);k.customDepthMaterial=v,k.castShadow=!0,k.receiveShadow=!0;let A=new L,j=new a,M=new L,N=new S,P=new i,I=new D;for(let e=0;e<O;e++){let[t,n,r,i,a]=C[e%C.length],o=T()*Math.PI*2,s=Math.acos(2*T()-1),c=T()**.42;A.set(t+Math.sin(s)*Math.cos(o)*i*c,n+Math.cos(s)*a*c,r+Math.sin(s)*Math.sin(o)*i*c),N.set((T()-.5)*1.4,T()*Math.PI*2,(T()-.5)*1.4),j.setFromEuler(N);let l=.75+T()*.65;M.set(l,l,l),P.compose(A,j,M),k.setMatrixAt(e,P);let u=.82+T()*.34;I.setRGB(u,u*(.98+T()*.08),u*.92),k.setColorAt(e,I)}k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),t.add(k);let{mat:ee,depthMat:R}=he(s,n,.032),z=[],te=[],B=[];for(let[e,t,n,r,i,a]of[[-2.85,3.65,-1.35,1.25,0,1],[-2.45,3.65,-1.32,1.48,0,1],[-3.75,3.35,-1.32,.85,0,1],[-4.15,3.55,.45,.8,-1,0],[2.72,3.38,4.82,1.55,0,1],[3.12,3.38,4.82,1.95,0,1],[3.52,3.38,4.82,1.25,0,1],[-1.42,6.18,-4.82,2.7,0,-1],[-1.08,6.18,-4.82,3.25,0,-1],[-.78,6.08,-4.82,1.9,0,-1],[1.35,6.95,-4.82,2.45,0,-1],[1.68,7.05,-4.82,1.65,0,-1],[4.82,6.85,-1.75,2.6,1,0],[4.82,6.75,-1.38,1.7,1,0]]){let s=[];for(let o=0;o<=6;o++){let c=o/6,l=Math.sin(c*Math.PI*2+e)*.12;s.push(new L(e+i*.04+a*l,t-c*r,n+a*.04+i*l))}let c=new E(s);B.push(new o(c,10,.015,4,!1).toNonIndexed());let l=Math.round(r*14);for(let e=0;e<l;e++){let t=e/l,n=c.getPointAt(t),r=(1-t*.45)*.22;A.set(n.x+(T()-.5)*r,n.y+(T()-.5)*.08,n.z+(T()-.5)*r),N.set((T()-.5)*1.2,T()*Math.PI*2,(T()-.5)*1.2),j.setFromEuler(N);let i=(.3+T()*.28)*(1.15-t*.3);M.set(i,i,i),P.compose(A,j,M),z.push(P.clone()),te.push(new D().setRGB(.75+T()*.3,.85+T()*.2,.72+T()*.2))}}for(let[e,t,n]of[[-3.7,3.65,-2],[-2.5,3.72,-2.1],[-1.4,3.72,-2.2],[-3.2,5.2,-3.2],[-1.6,6.1,-3.1],[1.9,6.85,-3.2],[3.5,7.38,-2.8],[2.7,3.68,.3],[-4.1,3.55,-.8],[3.9,3.4,3.8]])for(let r=0;r<16;r++){A.set(e+(T()-.5)*.75,t+T()*.42,n+(T()-.5)*.65),N.set((T()-.5)*1.1,T()*Math.PI*2,(T()-.5)*1.1),j.setFromEuler(N);let r=.42+T()*.32;M.set(r,r,r),P.compose(A,j,M),z.push(P.clone()),te.push(new D().setRGB(.84+T()*.25,.94+T()*.16,.78+T()*.16))}if(B.length>0){let n=F(B,!1);B.forEach(e=>e.dispose());let i=new e({color:4544556,roughness:.9});t.add(new r(n,i))}let V=new _(x,ee,z.length);return V.customDepthMaterial=R,V.castShadow=!0,V.receiveShadow=!0,z.forEach((e,t)=>{V.setMatrixAt(t,e),V.setColorAt(t,te[t])}),V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),t.add(V),{leaves:k,ivy:V}}function Fe(t){let n=new e({color:0xaab6ba,roughness:.42,metalness:.75}),i=_e(),a=new e({map:i,alphaTest:.35,transparent:!1,side:2,roughness:.55,metalness:.5}),o=new H;o.position.set(0,7.45,0),t.add(o);let s=[[4.62,.95],[4.62,-2.2],[4.62,-4.62],[2.65,-4.62]],c=new P(.025,.028,1.05,8),l=[],u=[];for(let e=0;e<s.length;e++){let[t,n]=s[e],r=c.clone().translate(t,.5,n).toNonIndexed();if(u.push(r),e<s.length-1){let[r,i]=s[e+1],a=Math.hypot(r-t,i-n),o=Math.atan2(r-t,i-n),c=new P(.018,.018,a,6).rotateX(Math.PI*.5).rotateY(o).translate((t+r)*.5,.98,(n+i)*.5).toNonIndexed();u.push(c);let d=new p(a,.96).rotateY(o+Math.PI*.5).translate((t+r)*.5,.49,(n+i)*.5).toNonIndexed();l.push(d)}}c.dispose();let d=F(u,!1);u.forEach(e=>e.dispose());let f=new r(d,n);f.castShadow=!0,o.add(f);let m=F(l,!1);l.forEach(e=>e.dispose());let h=new r(m,a);h.castShadow=!0,o.add(h);let g=new H;g.position.set(4.15,7.46,-.85),g.rotation.set(0,.12,-.14),t.add(g);let _=new e({color:3497059,roughness:.4,metalness:.65}),v=new e({color:2237736,roughness:.85}),y=new e({color:0xd6dfe2,roughness:.22,metalness:.9}),b=new e({color:8277034,roughness:.72}),S=new x(.32,.028,8,22),C=new x(.295,.012,6,22),w=new P(.022,.022,.08,8).rotateX(Math.PI*.5),T=new P(.004,.004,.58,4);for(let e of[-.52,.52]){let t=new H;t.position.set(0,.34,e),t.rotation.y=Math.PI*.5;let n=new r(S,v);n.castShadow=!0,t.add(n),t.add(new r(C,y)),t.add(new r(w,y));for(let e=0;e<4;e++){let n=new r(T,y);n.rotation.z=e/4*Math.PI,t.add(n)}g.add(t)}let E=(e,t,n,i,a,o,s,c)=>{let l=new L(e,t,n),u=new L(i,a,o),d=l.distanceTo(u),f=new r(new P(s,s,d,6),c);f.position.addVectors(l,u).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new L(0,1,0),u.clone().sub(l).normalize()),f.castShadow=!0,g.add(f)};E(0,.34,-.52,0,.34,-.02,.015,_),E(0,.34,-.02,0,.78,-.14,.018,_),E(0,.34,-.02,0,.76,.35,.018,_),E(0,.72,-.12,0,.76,.35,.017,_),E(0,.72,-.12,0,.34,-.52,.014,_),E(0,.34,.52,0,.85,.32,.017,_),E(-.18,.87,.3,.18,.87,.3,.014,y);let D=new r(new z(.11,.045,.22),b);D.position.set(0,.82,-.15),g.add(D)}function Ie(e,n=!0){let r=document.createElement(`canvas`);r.width=128,r.height=128;let i=r.getContext(`2d`);for(let t=0;t<8;t++)i.fillStyle=e[t%e.length],n?i.fillRect(t*16,0,16,128):i.fillRect(0,t*16,128,16);let a=new B(r);return a.colorSpace=t,a.wrapS=a.wrapT=g,a}function Le(t,n){let i=Ie([`#e8dec8`,`#335266`,`#466a80`]),a=Ie([`#efe7d5`,`#2c485a`,`#c8734b`]),o=new e({color:0xa67948,roughness:.85}),s=new e({map:i,roughness:.88,side:2}),c=new e({map:a,roughness:.92,side:2}),l=new H;l.position.set(3.95,3.66,1.25),l.rotation.y=-1.05,t.add(l);let u=new z(.04,.04,.82);for(let e of[-.26,.26]){let t=new r(u,o);t.position.set(e,.14,.04),t.rotation.x=-.18,t.castShadow=!0,l.add(t)}let d=new r(new z(.5,.025,.72),s);d.position.set(0,.22,-.02),d.rotation.x=.42,d.castShadow=!0,l.add(d);let f=new E([new L(2.42,3.7,2.28),new L(1.88,3.7,2.28),new L(1.52,3.68,2.28),new L(1.42,3.5,2.28),new L(1.4,3.16,2.28),new L(1.42,2.86,2.28)]),p=.56,m=[],h=[],g=[];for(let e=0;e<=18;e++){let t=e/18,n=f.getPointAt(t),r=Math.sin(t*Math.PI*3)*.012;m.push(n.x+r,n.y,n.z-p*.5,n.x-r,n.y,n.z+p*.5),h.push(0,t,1,t)}for(let e=0;e<18;e++){let t=e*2;g.push(t,t+1,t+2,t+1,t+3,t+2)}let _=new N;_.setAttribute(`position`,new V(m,3)),_.setAttribute(`uv`,new V(h,2)),_.setIndex(g),_.computeVertexNormals();let v=new r(_,c);v.castShadow=!0,v.receiveShadow=!0,t.add(v);let y=new e({color:0xe87358,roughness:.72});for(let[e,n,i]of[[3.15,2.32,-.45],[3.27,2.38,-.32]]){let a=new r(new z(.085,.025,.21),y);a.position.set(e,3.67,n),a.rotation.y=i,a.castShadow=!0,t.add(a)}let b=new e({color:0xdfb976,roughness:.88}),x=new r(new P(.23,.24,.02,16),b);x.position.set(3.65,3.67,2.08),x.castShadow=!0,t.add(x);let S=new r(new P(.11,.13,.11,14),b);S.position.set(3.65,3.72,2.08),S.castShadow=!0,t.add(S);let C=new e({color:3093816,roughness:.55,metalness:.7}),w=new e({color:0xffe4ad,emissive:0xffa63d,emissiveIntensity:.1,roughness:.3});n.push(w);let T=new H;T.position.set(4.15,3.66,.65);let D=new r(new P(.085,.095,.04,10),C);D.position.y=.02,T.add(D);let O=new r(new P(.06,.065,.14,10),w);O.position.y=.11,T.add(O);let k=new r(new ee(.1,.06,10),C);k.position.y=.2,T.add(k),t.add(T)}function Y(e){return e<0?0:e>1?1:e}function X(e){let t=Y(e);return t*t*(3-2*t)}function Z(e,t,n){return e+(t-e)*n}function Q(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n}var Re=[[-1.2,.56,-2.36,-1,3.02],[1.5,4.8,.37,2.73,3.65],[2.5,4.8,-1.03,.33,6.55],[3.1,4.8,2.72,3.55,3.38],[2.65,4.2,3.55,4.35,3.04],[1.95,2.65,3.5,4.65,2.72],[1.25,1.95,3.5,4.65,2.36],[.55,1.25,3.5,4.65,1.98],[-.15,.55,3.55,4.65,1.6],[-.85,-.15,3.6,4.65,1.22]];function ze(e,t,n=.16){let r=.34;for(let[i,a,o,s,c]of Re)e+n>i&&e-n<a&&t+n>o&&t-n<s&&c>r&&(r=c);return r}var $=new L,Be=new L;function Ve(e,t,n){let r=e.length-1;if(r<=0){n.set(e[0][0],e[0][1],e[0][2]);return}let i=Y(t)*r,a=Math.min(r-1,Math.floor(i)),o=i-a,s=e[Math.max(0,a-1)],c=e[a],l=e[a+1],u=e[Math.min(r,a+2)],d=o*o,f=d*o;for(let e=0;e<3;e++){let t=s[e],r=c[e],i=l[e],a=u[e],p=.5*(2*r+(-t+i)*o+(2*t-5*r+4*i-a)*d+(-t+3*r-3*i+a)*f);e===0?n.x=p:e===1?n.y=p:n.z=p}}function He(e,t,n,r=!1){Ve(e,t,n),r&&(n.y=Math.max(n.y,ze(n.x,n.z,.16)));let i=.015;Ve(e,Math.max(0,t-i),$),Ve(e,Math.min(1,t+i),Be);let a=Be.x-$.x,o=Be.z-$.z;return{yaw:Math.hypot(a,o)>1e-4?Math.atan2(a,o):0}}function Ue(e,t,n,r=!1){let i=e.length-1;if(i<=0){n.set(e[0][0],e[0][1],e[0][2]);return}let a=Y(t)*i,o=Math.min(i-1,Math.floor(a)),s=a-o,c=e[o],l=e[o+1],u=l[0]-c[0],d=l[1]-c[1],f=l[2]-c[2],p=d>.12?X(Y((s-.02)/.26)):s;n.set(c[0]+u*s,c[1]+d*p,c[2]+f*s),r&&(n.y=Math.max(n.y,ze(n.x,n.z,.16)))}function We(e,t,n,r=!1){Ue(e,t,n,r);let i=.035;Ue(e,Math.max(0,t-i),$,!1),Ue(e,Math.min(1,t+i),Be,!1);let a=Be.x-$.x,o=Be.y-$.y,s=Be.z-$.z;return{yaw:Math.hypot(a,s)>1e-4?Math.atan2(a,s):0,slope:Y(o/(Math.hypot(a,s)||1))}}le({id:`summer_quarry`,index:`01`,title:`盛夏采石场水潭`,subtitle:`拖曳旋转 · 滚轮缩放 · 点击水面激起涟漪 · H 隐藏界面`,bgColors:{summer_noon:2110783,golden_hour:2369073,summer_night:1055780},build(t){let n=new H;n.name=`diorama_summer_quarry`,t.lighting.setPoolLightPos(-1.1,2.05,1.35),t.lighting.setAccentLightPos(4.15,4.05,.65);let o=ve(q),s=ye(o),c=Ne(),l=new r(c,s);l.castShadow=!0,l.receiveShadow=!0,n.add(l);let u=pe({x0:-4.79,x1:2.38,z0:-1.78,z1:4.79,westZ0:1.72,southX1:2.15,waterY:q,floorHeightFn:J});n.add(u.group);let d=ke(q);n.add(d.group);let f=me();Pe(n,o.uTime,f);let h=new L(-.18,7.45,.36),g=3.3,v=new H;v.position.copy(h),n.add(v);let b=(e,t)=>(t.set(h.x,h.y-g*Math.cos(e),h.z-g*Math.sin(e)),t),x=new e({color:0xc29e68,roughness:.92}),C=new r(new P(.018,.018,g,6),x);C.position.y=-1.65,C.castShadow=!0,v.add(C);let w=new H;w.position.y=-3.3,v.add(w);let T=new r(new P(.025,.025,.44,8),x);T.rotation.z=Math.PI*.5,T.castShadow=!0,w.add(T);let E=new j;E.position.set(.13,.01,0),w.add(E);let O=new j;O.position.set(-.13,.01,0),w.add(O),Fe(n);let k=[];Le(n,k);let A=Oe(`./models/swimmer_male.glb`);n.add(A.root);let M=Oe(`./models/swimmer_female.glb`);n.add(M.root);let N=new L,F=new L,I=new L,R=new L,z=new L,te=[[-1.45,2.61,2.4],[-2.22,2.61,1.5],[-2.05,2.61,.32],[-1.15,2.61,-.28],[-.32,2.61,-.56]],B=[[-1.65,2.61,.88],[-1.92,2.61,2.45],[-.35,2.61,3.15],[.9,2.61,3.22]],V=[[.9,2.15,3.22],[.9,1.98,3.92],[1.6,2.36,4.02],[2.3,2.72,4],[3.35,3.04,3.92],[3.85,3.38,3.16],[3.55,3.65,2.48]],ne=[[3.55,3.65,2.48],[2.95,3.65,1.62],[2.38,3.65,1.15],[1.94,3.65,1.02]],re=[[-1.42,2.61,.88],[-2.05,2.61,.22],[-1.95,2.61,.12],[-1.65,2.61,.88]],ie=He(te,1,I).yaw,ae=He(B,0,I).yaw,oe=He(B,1,I).yaw,se=He(ne,0,I).yaw,ce=He(re,0,I).yaw,le=-1,ue=-10,de=-10,U=.25,W=1,G=(e,t,n,r,i)=>{r?e.seek(t,n,{loopOnce:i?.loopOnce}):e.play(t,i)},fe=[0xf27d32,0xf6b94e,0xe85a38,0xf49d44],he=new y(.065,8,6).scale(.65,.65,2.1),ge=new ee(.052,.12,4).rotateX(Math.PI*.5),_e=fe.map((t,i)=>{let a=new H,o=new e({color:t,roughness:.4});a.add(new r(he,o));let s=new r(ge,o);return s.position.z=-.14,a.add(s),n.add(a),{node:a,tail:s,ph:i*1.65,spd:.42+i*.08,y:1.42+i%3*.22}}),K=new p(.11,.075).rotateX(-Math.PI*.5),be=new e({color:0xe0ba4c,roughness:.75,side:2}),xe=new _(K,be,22),Se=Array.from({length:22},(e,t)=>({x:-4.1+t*37%19*.3,z:-.9+t*53%17*.32,ph:t*.71,yaw:t*1.3}));n.add(xe);let Ce=new p(.11,.045),we=new m({color:0xf6fafb,side:2}),Te=Array.from({length:4},(e,t)=>{let i=new H,a=new r(Ce,we);a.position.x=-.055;let o=new r(Ce,we);return o.position.x=.055,i.add(a,o),n.add(i),{node:i,wL:a,wR:o,ph:t*1.55,r:3.1+t%2*1.1,y:7.4+t*.55}}),Ee=new y(.025,5,4),De=new m({color:new D(1.4,1.25,.75)}),Ae=new _(Ee,De,36),je=Array.from({length:36},(e,t)=>new L(-3.8+t*29%17*.45,3+t%7*.55,-1.5+t*41%15*.4));n.add(Ae);let Me=new i,Ie=new L,Re=new a,ze=new S,$=new L(1,1,1),Be=e=>{if(e===`summer_noon`){o.uCausticIntensity.value=1.18,o.uNightMix.value=0,u.setMoodColors({sunCol:0xfff3d4,skyRef:6202032,shallow:1747086,deep:275766,nightMix:0}),De.color.setRGB(1.3,1.15,.65);for(let e of k)e.emissiveIntensity=.12}else if(e===`golden_hour`){o.uCausticIntensity.value=1.05,o.uNightMix.value=.15,u.setMoodColors({sunCol:0xffc67d,skyRef:8813970,shallow:1810054,deep:340276,nightMix:.15}),De.color.setRGB(1.5,1.1,.5);for(let e of k)e.emissiveIntensity=1.85}else{o.uCausticIntensity.value=.95,o.uNightMix.value=1,u.setMoodColors({sunCol:8959206,skyRef:1453370,shallow:1623204,deep:204840,nightMix:1}),De.color.setRGB(1.4,2.5,.7);for(let e of k)e.emissiveIntensity=3.2}},Ve=e=>{if(e<.8)return{angle:Math.sin(e*1.1)*.02,vel:0,held:!1};if(e<1.6){let t=X((e-.8)/.8);return{angle:Z(Math.sin(.8*1.1)*.02,.43,t),vel:0,held:!1}}if(e<2)return{angle:.43,vel:0,held:!0};if(e<3.55){let t=1.55,n=(e-2)/t*Math.PI;return{angle:Z(.43,-.46,.5-.5*Math.cos(n)),vel:-.445*Math.sin(n)*(Math.PI/t),held:!0}}if(e<5.05){let t=1.5,n=(e-3.55)/t*Math.PI;return{angle:Z(-.46,.24,.5-.5*Math.cos(n)),vel:.35*Math.sin(n)*(Math.PI/t),held:!0}}if(e<6.6){let t=1.55,n=(e-5.05)/t*Math.PI;return{angle:Z(.24,-.54,.5-.5*Math.cos(n)),vel:-.39*Math.sin(n)*(Math.PI/t),held:!0}}let t=e-6.6,n=-.54,r=1.75,i=Math.exp(-t*.36);return{angle:i*n*Math.cos(r*t),vel:-i*n*r*Math.sin(r*t),held:!1}},Ue=(e,t,n)=>{let r=Ve(e);if(v.rotation.x=r.angle,v.rotation.z=r.held?Math.sin(e*1.8)*.012:Math.sin(e*1.1)*.018,v.updateMatrixWorld(!0),w.getWorldPosition(N),e<1.6){let r=X(Y(e/1.15));A.root.position.set(Z(-.32,-.18,r),3.02,Z(-1.52,-1.12,r)),A.root.rotation.set(0,Q(.14,0,r),0),A.modelOffset.position.set(0,0,0),A.modelOffset.rotation.set(0,0,0),e<1.15?G(A,`walk`,e*1.05,n,{fadeSec:.26,timeScale:1.05}):G(A,`swing`,e-1.15,n,{fadeSec:.3}),n||A.update(t),U=Math.max(.18,U-t*.05)}else if(e<2){let r=X((e-1.6)/.4);A.root.position.set(Z(-.18,N.x,r),Z(3.02,N.y-1.15,r),Z(-1.12,N.z,r)),A.root.rotation.set(0,0,0),A.modelOffset.position.set(0,0,0),A.modelOffset.rotation.set(0,0,0),G(A,`swing`,e-1.15,n,{fadeSec:.25}),n||A.update(t),A.snapHandsToWorld(N,r),z.copy(A.modelOffset.position)}else if(e<6.6)A.root.position.set(N.x,N.y-1.15,N.z),A.root.rotation.set(-r.vel*.14,0,0),A.modelOffset.position.set(0,0,0),A.modelOffset.rotation.set(0,0,0),G(A,`swing`,e-1.15,n,{fadeSec:.25}),n||A.update(t),A.snapHandsToWorld(N,1),z.copy(A.modelOffset.position);else if(e<7.75){let r=Y((e-6.6)/1.15),i=X(r);b(-.54,F);let a=F.x,o=F.y-1.15,s=F.z,c=Math.sin(r*Math.PI)*.42;A.root.position.set(Z(a,-.48,r),Z(o,2.55,r)+c,Z(s,2.78,r)),A.root.rotation.set(0,Q(0,-.35,i),0),A.modelOffset.position.set(Z(z.x,0,i),Z(z.y,-.38,i),Z(z.z,0,i)),A.modelOffset.rotation.set(Z(0,.48,i),0,0),G(A,`swim`,.35+r*.85,n,{fadeSec:.28,startTime:.35}),n||A.update(t),A.root.position.y<=2.75&&(U=1)}else if(e<9.8){let r=Y((e-7.75)/2.05),i=X(r),a=Z(-.48,-1.45,i),o=Z(2.78,2.4,i),s=Z(2.55,2.61,r)-Math.sin(r*Math.PI)*.55;A.root.position.set(a,s,o),A.root.rotation.set(0,Q(-.35,-1.95,i),0),A.modelOffset.position.set(0,Z(-.38,-.44,r),0),A.modelOffset.rotation.set(Z(.48,0,i),0,0),G(A,`swim`,(e-6.6)*1.05,n,{fadeSec:.32,timeScale:1.05}),n||A.update(t),U=1}else if(e<18.8){let r=Y((e-9.8)/9),i=He(te,r,I),a=r<.08?Q(-1.95,i.yaw,X(r/.08)):i.yaw;A.root.position.copy(I),A.root.rotation.set(0,a,0),A.modelOffset.position.set(0,-.44,0),A.modelOffset.rotation.set(0,0,0),G(A,`swim`,(e-6.6)*1.05,n,{fadeSec:.32,timeScale:1.05}),n||A.update(t),U=1,!n&&e-ue>.78&&(ue=e,R.set(I.x,q,I.z),u.triggerRipple(R,.42))}else if(e<22.8){let r=Y((e-18.8)/4);if(A.modelOffset.rotation.set(0,0,0),r<.225){let t=X(r/.225);A.root.position.set(-.32,2.61,Z(-.56,-.82,t)),A.root.rotation.set(0,Q(ie,Math.PI,t),0),A.modelOffset.position.set(0,Z(-.44,-.48,t),0),G(A,`tread`,e-18.8,n,{fadeSec:.25})}else if(r<.625){let i=Y((r-.225)/.4),a=X(i),o=X(Y((i-.38)/.62)),s=Z(2.61,3.02,a),c=n?1:Y((e-19.7+t)/.25),l=Z(.622,Z(-.47,.48,i),c),u=Z(2.75,3.5,a);A.root.position.set(-.32,s,Z(-.82,-1.16,o)),A.root.rotation.set(0,Math.PI,0),A.modelOffset.position.set(0,u-s-l,0),G(A,`climb`,i*1.12,n,{fadeSec:.25,timeScale:.7,loopOnce:!0})}else if(r<.8625){let t=X((r-.625)/.2375);A.root.position.set(-.32,3.02,Z(-1.16,-1.1,t)),A.root.rotation.set(0,Q(Math.PI,.12,t),0),A.modelOffset.position.set(0,0,0),G(A,`idle`,e-21.3,n,{fadeSec:.35})}else A.root.position.set(-.32,3.02,-1.1),A.root.rotation.set(0,.12,0),A.modelOffset.position.set(0,0,0),G(A,`sit`,e-22.25,n,{fadeSec:.35});n||A.update(t),U=Math.max(.55,U-t*.08)}else if(e<28.4)A.root.position.set(-.32,3.02,-1.1),A.root.rotation.set(0,.12,0),A.modelOffset.position.set(0,0,0),A.modelOffset.rotation.set(0,0,0),G(A,`sit`,e-22.25,n,{fadeSec:.35}),n||A.update(t),U=Math.max(.38,U-t*.04),!n&&e-ue>.78&&(ue=e,R.set(-.32,q,-.94),u.triggerRipple(R,.32));else{if(A.modelOffset.position.set(0,0,0),A.modelOffset.rotation.set(0,0,0),e<33.1)A.root.position.set(-.32,3.02,-1.1),A.root.rotation.set(0,.12,0),G(A,`idle`,e-28.4,n,{fadeSec:.42});else if(e<33.95){let t=X((e-33.1)/.85);A.root.position.set(-.32,3.02,-1.1),A.root.rotation.set(0,Q(.12,Math.PI,t),0),G(A,`idle`,e-28.4,n,{fadeSec:.3})}else if(e<35){let t=X((e-33.95)/1.05);A.root.position.set(-.32,3.02,Z(-1.1,-1.52,t)),A.root.rotation.set(0,Math.PI,0),G(A,`walk`,e-33.95,n,{fadeSec:.25,timeScale:1})}else{let t=X(e-35);A.root.position.set(-.32,3.02,-1.52),A.root.rotation.set(0,Q(Math.PI,.14,t),0),G(A,`idle`,e-35,n,{fadeSec:.28})}n||A.update(t),U=Math.max(.22,U-t*.04)}A.setWetness(U)},Ge=(e,t,n)=>{if(e<7.4){W=1;let r=Y(e/7.4),i=He(B,r,I);M.root.position.copy(I),M.root.rotation.set(0,i.yaw,0),M.modelOffset.position.set(0,-.44,0),M.modelOffset.rotation.set(0,0,0),G(M,`swim`,e,n,{fadeSec:.35}),n||M.update(t),!n&&e-de>.92&&(de=e,R.set(I.x,q,I.z),u.triggerRipple(R,.45))}else if(e<14.2){let r=Y((e-7.4)/6.8),i=We(V,r,I,!0),a=i.yaw;r<.14?a=Q(oe,i.yaw,X(r/.14)):r>.86&&(a=Q(i.yaw,se,X((r-.86)/.14))),M.root.position.copy(I),M.root.rotation.set(0,a,0),M.modelOffset.position.set(0,0,0),M.modelOffset.rotation.set(0,0,0),G(M,`stairs`,e-7.4,n,{fadeSec:.35,timeScale:1.05}),n||M.update(t),W=Math.max(.45,W-t*.06)}else if(e<18.2){let r=Y((e-14.2)/4),i=He(ne,X(r),I,!0),a=r>.78?Q(i.yaw,-Math.PI*.5,X((r-.78)/.22)):i.yaw;M.root.position.copy(I),M.root.rotation.set(0,a,0),M.modelOffset.position.set(0,0,0),M.modelOffset.rotation.set(0,0,0),r>.84?G(M,`idle`,e-17.5,n,{fadeSec:.35}):G(M,`walk`,e-14.2,n,{fadeSec:.28,timeScale:.92}),n||M.update(t),W=Math.max(.28,W-t*.04)}else if(e<22.6)M.root.position.set(1.94,3.65,1.02),M.root.rotation.set(0,-Math.PI*.5,0),M.modelOffset.position.set(0,0,0),M.modelOffset.rotation.set(0,0,0),G(M,`idle`,e-18.2,n,{fadeSec:.35}),n||M.update(t),W=Math.max(.22,W-t*.02);else if(e<24.3){let r=Y((e-22.6)/1.7),i=1.94,a=3.65;if(r<.28){let e=X(r/.28);i=Z(1.94,1.72,e),M.root.position.set(i,a,1.02),M.root.rotation.set(0,-Math.PI*.5,0),M.modelOffset.position.set(0,Z(0,-.14,e),0),M.modelOffset.rotation.set(Z(0,-.28,e),0,0),G(M,`swim`,.35,n,{fadeSec:.28,startTime:.35})}else{let e=(r-.28)/.72;i=Z(1.72,-.22,e),a=Z(3.65,2.55,e)+Math.sin(e*Math.PI)*.8;let t=Z(-.28,.52,e);M.root.position.set(i,a,1.02),M.root.rotation.set(0,-Math.PI*.5,0),M.modelOffset.position.set(0,Z(-.14,-.38,e),0),M.modelOffset.rotation.set(t,0,0),G(M,`swim`,.35+e*.55,n,{fadeSec:.22,startTime:.35})}n||M.update(t),a<=2.73&&(W=1)}else if(e<26.9){W=1;let r=Y((e-24.3)/2.6),i=X(r),a=Z(-.22,-1.42,i),o=Z(1.02,.88,i),s=Z(2.55,2.61,r)-Math.sin(r*Math.PI)*.68;M.root.position.set(a,s,o),M.root.rotation.set(0,Q(-Math.PI*.5,ce,i),0),M.modelOffset.position.set(0,Z(-.38,-.44,r),0),M.modelOffset.rotation.set(Z(.52,0,i),0,0),G(M,`swim`,(e-24.3)*1.1,n,{fadeSec:.3,timeScale:1.1}),n||M.update(t)}else{W=1,M.modelOffset.rotation.set(0,0,0);let r=Y((e-26.9)/9.1),i=He(re,r,I),a=r>.72?Q(i.yaw,ae,X((r-.72)/.28)):i.yaw;M.root.position.copy(I),M.root.rotation.set(0,a,0),r<.28?(M.modelOffset.position.set(0,-.58,0),G(M,`tread`,e-26.9,n,{fadeSec:.35})):(M.modelOffset.position.set(0,-.44,0),G(M,`swim`,e-29.4,n,{fadeSec:.4})),n||M.update(t),!n&&e-de>.95&&(de=e,R.set(I.x,q,I.z),u.triggerRipple(R,.38))}M.setWetness(W)};return{group:n,waterHitMeshes:[u.hitMesh],isReady:()=>A.isReady()&&M.isReady(),defaultCamera:{pos:[-15.2,13.4,15.6],target:[0,4.35,-.15]},setMood:Be,getTelemetry:()=>({A:A.getTelemetry(),B:M.getTelemetry(),bar:[Number(N.x.toFixed(3)),Number(N.y.toFixed(3)),Number(N.z.toFixed(3))]}),triggerRipple:(e,t=1)=>{u.triggerRipple(e,t),d.spawnWakeFoam(e.x,e.z,t)},update:(e,n)=>{o.uTime.value=n,u.update(n,t.lighting.sunDir);let r=(n%36+36)%36,i=r-le,a=i<-18?i+36:i,s=le<0||a<0||a>=.4;if(!s)d.update(e),le<7.65&&r>=7.65&&(d.spawnSplash(-.46,2.72,1.35),R.set(-.46,q,2.72),u.triggerRipple(R,1.35),t.audio?.playWaterSplash()),le<24.15&&r>=24.15&&(d.spawnSplash(-.02,1.02,1.45),R.set(-.02,q,1.02),u.triggerRipple(R,1.45),t.audio?.playWaterSplash());else{d.clear();let e=(e,t,n,r)=>{d.spawnSplash(t,n,r),R.set(t,q,n),u.triggerRipple(R,r);let i=Math.min(30,Math.max(1,Math.round(e/.02)));for(let e=0;e<i;e++)d.update(.02)};r>=7.65&&r<8.25?e(r-7.65,-.46,2.72,1.35):r>=24.15&&r<24.8&&e(r-24.15,-.02,1.02,1.45)}le=r,Ue(r,e,s),Ge(r,e,s);for(let e of _e){let t=n*e.spd+e.ph,r=-1.45+Math.cos(t)*1.85,i=1.75+Math.sin(t*2)*1.25,a=-1.45+Math.cos(t+.05)*1.85,o=1.75+Math.sin((t+.05)*2)*1.25;e.node.position.set(r,e.y+Math.sin(n*1.5+e.ph)*.06,i),e.node.rotation.y=Math.atan2(a-r,o-i),e.tail.rotation.y=Math.sin(n*9.5+e.ph)*.35}for(let e=0;e<22;e++){let t=Se[e],r=t.x+Math.sin(n*.28+t.ph)*.28,i=t.z+Math.cos(n*.24+t.ph)*.24,a=2.665+Math.sin(r*2.1+n*1.85+i*.8)*.014;Ie.set(r,a,i),ze.set(0,t.yaw+n*.14,0),Re.setFromEuler(ze),Me.compose(Ie,Re,$),xe.setMatrixAt(e,Me)}xe.instanceMatrix.needsUpdate=!0;for(let e of Te){let t=n*.52+e.ph,r=.6+Math.cos(t)*e.r,i=-.8+Math.sin(t)*e.r*.85,a=e.y+Math.sin(n*1.4+e.ph)*.35;e.node.position.set(r,a,i),e.node.rotation.y=-t+Math.PI*.5;let o=Math.sin(n*14+e.ph*2)*.55;e.wL.rotation.z=o,e.wR.rotation.z=-o}for(let e=0;e<36;e++){let t=je[e];Ie.set(t.x+Math.sin(n*.55+e)*.35,t.y+Math.cos(n*.7+e*1.3)*.25,t.z+Math.cos(n*.45+e*.9)*.35);let r=.55+.45*Math.sin(n*2.2+e*1.7);$.setScalar(r),Me.compose(Ie,Re.identity(),$),Ae.setMatrixAt(e,Me)}Ae.instanceMatrix.needsUpdate=!0},dispose:()=>{c.dispose(),s.dispose(),f.dispose(),A.dispose(),M.dispose(),d.dispose()}}}});