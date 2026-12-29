/* ملعب — عمق بصري خفيف بأصول CC0 (Poly Haven PBR/HDRI + Kenney عبر ../shared3d، Three.js MIT): مشهد هيرو + ميل بطاقات.
   كسول وخفيف: DPR منخفض، يقف خارج الشاشة، لا يغيّر الكتالوج/الحفظ/روابط APK. */
(function(){
"use strict";
var api={ready:false,frames:0,error:"",meshes:0,assets:false};
window.__playhub3d=api;
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
function tilt(){
  if(reduced)return;
  var style=document.createElement("style");
  style.textContent=".grid>*{transition:transform .18s ease,box-shadow .18s ease;transform-style:preserve-3d;will-change:transform}"+
   ".hero{position:relative;overflow:hidden}.hero>*{position:relative;z-index:1}"+
   "#playhub3dCanvas{position:absolute!important;inset:0;width:100%;height:100%;z-index:0!important;pointer-events:none;opacity:.42}";
  document.head.appendChild(style);
  var last=0;
  document.addEventListener("pointermove",function(e){
    var now=performance.now();if(now-last<40)return;last=now;
    var card=e.target.closest&&e.target.closest(".grid>*");if(!card)return;
    var r=card.getBoundingClientRect();
    var dx=((e.clientX-r.left)/r.width-.5)*7,dy=((e.clientY-r.top)/r.height-.5)*-7;
    card.style.transform="perspective(720px) rotateX("+dy.toFixed(2)+"deg) rotateY("+dx.toFixed(2)+"deg) translateY(-2px)";
    card.style.boxShadow="0 16px 34px rgba(0,0,0,.35)";
  },{passive:true});
  document.addEventListener("pointerout",function(e){
    var card=e.target.closest&&e.target.closest(".grid>*");
    if(card&&!card.contains(e.relatedTarget)){card.style.transform="";card.style.boxShadow="";}
  },{passive:true});
}
function scene(){
  if(!window.THREE){api.error="no-three";return;}
  var hero=document.querySelector(".hero");if(!hero||document.getElementById("playhub3dCanvas"))return;
  var renderer;try{renderer=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:"low-power"});}
  catch(e){api.error=String(e);return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));
  renderer.domElement.id="playhub3dCanvas";renderer.domElement.setAttribute("aria-hidden","true");
  hero.insertBefore(renderer.domElement,hero.firstChild);
  var sc=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(50,1,.1,60);camera.position.set(0,1.6,11);camera.lookAt(0,0,0);
  sc.add(new THREE.HemisphereLight(0xdfeaff,0x141b3d,1.05));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
  if(window.Shared3D){api.assets=true;Shared3D.env(sc,renderer,'dusk',.55,false);}
  var sun=new THREE.DirectionalLight(0xffe3a3,2.0);sun.position.set(5,7,6);sc.add(sun);
  var group=new THREE.Group();sc.add(group);
  var colors=[0x7c5cff,0x2ec4a6,0xf6b73c,0xff6b81,0x4db6ff,0x9be15d];
  var geos=[new THREE.BoxGeometry(.62,.62,.62),new THREE.OctahedronGeometry(.48),
            new THREE.TorusGeometry(.36,.13,10,24),new THREE.IcosahedronGeometry(.44,0),
            new THREE.ConeGeometry(.42,.8,6)];
  var items=[];
  for(var i=0;i<34;i++){
    var m=new THREE.Mesh(geos[i%geos.length],
      window.Shared3D?Shared3D.mat(['metal','wood','brick','roof','grass','cobble'][i%6],colors[i%colors.length],1,1,{env:.85,metalness:i%6===0?.75:.05})
      :new THREE.MeshStandardMaterial({color:colors[i%colors.length],roughness:.35,metalness:.2,
        transparent:true,opacity:.75,emissive:colors[i%colors.length],emissiveIntensity:.14}));
    if(window.Shared3D){m.material.transparent=true;m.material.opacity=.88;}
    m.position.set((Math.random()-.5)*16,(Math.random()-.5)*5.8,-3-Math.random()*4.5);m.scale.setScalar(.8);
    m.rotation.set(Math.random()*3,Math.random()*3,0);
    m.userData={y:m.position.y,sp:.35+Math.random()*.8,ph:Math.random()*6.28};
    group.add(m);items.push(m);
  }
  api.meshes=items.length;
  var floor=new THREE.Mesh(new THREE.PlaneGeometry(20,9,24,10),
    window.Shared3D?Shared3D.mat('cobble',0x5a6ab8,9,4,{env:.6}):new THREE.MeshStandardMaterial({color:0x1a2450,roughness:.9,wireframe:true,transparent:true,opacity:.35}));
  if(window.Shared3D){floor.material.transparent=true;floor.material.opacity=.55;
    [['pine',-7.2,-2.9,-4.5,1.3],['palm',7.2,-2.9,-4.5,1.25],['house-b',-5.4,-2.9,-5.5,1.0]].forEach(function(d,i){
      Shared3D.model(d[0],function(g){g.position.set(d[1],d[2],d[3]);g.scale.set(d[4],d[4],d[4]);g.rotation.y=i*1.4;group.add(g);});});}
  floor.rotation.x=-Math.PI/2.5;floor.position.y=-2.9;group.add(floor);
  function resize(){var w=hero.clientWidth||360,h=hero.clientHeight||260;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  resize();addEventListener("resize",resize);
  var visible=true;
  new IntersectionObserver(function(en){visible=en[0].isIntersecting;if(visible)resize();}).observe(hero);
  var t0=performance.now();
  (function loop(now){
    requestAnimationFrame(loop);
    if(!visible||document.hidden)return;
    var t=(now-t0)/1000;api.frames++;
    if(!reduced){items.forEach(function(m){m.rotation.x+=.004*m.userData.sp;m.rotation.y+=.006*m.userData.sp;
        m.position.y=m.userData.y+Math.sin(t*m.userData.sp+m.userData.ph)*.22;});
      group.rotation.y=Math.sin(t*.16)*.10;camera.position.x=Math.sin(t*.11)*.7;camera.lookAt(0,0,0);}
    renderer.render(sc,camera);api.ready=true;
  })(t0);
}
function init(){tilt();
  if("requestIdleCallback" in window)requestIdleCallback(scene,{timeout:1600});else setTimeout(scene,350);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
