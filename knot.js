import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const stage=document.querySelector('.sculpture');

const cv=document.getElementById('scene');
let r,s,cam,G,knot,parts=[],fl,sceneReady=false,sx=0,sy=0,tx=0,ty=0,aspect=1;
const TAU=Math.PI*2,LOOP=9;
try{
  r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setClearColor(0x000000,0);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.5;
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
  s=new THREE.Scene();const pm=new THREE.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
  cam=new THREE.PerspectiveCamera(34,1,.1,100);
  const key=new THREE.DirectionalLight(0xfff0d0,2.2);key.position.set(-5,7,6);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.radius=8;key.shadow.bias=-.0004;
  Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9});s.add(key);
  const gold=new THREE.MeshPhysicalMaterial({color:0xffd36a,metalness:1,roughness:.22,clearcoat:.6,clearcoatRoughness:.15,envMapIntensity:2.4});
  const goldSoft=new THREE.MeshPhysicalMaterial({color:0xe9b54a,metalness:1,roughness:.38,envMapIntensity:2});
  const ink=new THREE.MeshPhysicalMaterial({color:0x15110a,metalness:.2,roughness:.18,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1});
  const cream=new THREE.MeshPhysicalMaterial({color:0xf8efd8,metalness:0,roughness:.4,clearcoat:.3});
  G=new THREE.Group();s.add(G);
  knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.35,.46,320,48,2,3),gold);knot.castShadow=true;G.add(knot);
  const add=m=>{m.castShadow=true;G.add(m);parts.push(m)};
  add(new THREE.Mesh(new THREE.SphereGeometry(.55,64,64),ink));
  add(new THREE.Mesh(new THREE.SphereGeometry(.32,48,48),cream));
  add(new THREE.Mesh(new THREE.SphereGeometry(.22,32,32),gold));
  add(new THREE.Mesh(new RoundedBoxGeometry(.9,.9,.9,6,.18),ink));
  add(new THREE.Mesh(new RoundedBoxGeometry(.55,.55,.55,6,.12),goldSoft));
  add(new THREE.Mesh(new THREE.TorusGeometry(.5,.14,32,96),cream));
  add(new THREE.Mesh(new THREE.IcosahedronGeometry(.4,0),gold));
  fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.22}));fl.rotation.x=-Math.PI/2;fl.position.y=-3.1;fl.receiveShadow=true;s.add(fl);
  sceneReady=true;
}catch(err){}


if(sceneReady){
 stage.classList.add('has-gl');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const start=performance.now();
 function resize(){const {clientWidth:w,clientHeight:h}=stage;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.set(0,.22,11.2);cam.lookAt(0,0,0);draw(start+550)}
 function draw(now){const p=(now-start)/9000*TAU;knot.rotation.set(p*.65,p*.9,.45+p*.15);parts.forEach((m,i)=>{const a=p*.48+i*TAU/parts.length;m.position.set(2.48*Math.cos(a),1.55*Math.sin(a),.7*Math.sin(a+1.2));m.rotation.set(p*.55,p*.9,0)});r.render(s,cam);}
 new ResizeObserver(resize).observe(stage);resize();
 let visible=true;new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(stage);
 if(!reduce){function tick(now){requestAnimationFrame(tick);if(visible&&!document.hidden)draw(now)}requestAnimationFrame(tick)}
 window.__captureKnot=()=>{draw(start+680);return cv.toDataURL('image/webp',.92)};
}
