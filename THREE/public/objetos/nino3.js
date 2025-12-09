import * as THREE from "./three.module.js"
export default function ESC05 ({x,y,z}){
    
/////////// NIÑO 3 (ANGELITO) ///////////
//BASE GORRO
var geometry01 = new THREE.CylinderGeometry(2.5,2.5,0.75,20);
var material01 = new THREE.MeshLambertMaterial({
    color:0x225A78, side: THREE.DoubleSide
})
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(59,0.5,0)
mesh01.rotation.z += 1.67;

//GORRO
var geometry02 = new THREE.SphereGeometry(2.2);
var material02 = new THREE.MeshLambertMaterial({
    color:0x225A78, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(58.5,0,0)
mesh02.scale.set(1,0.75,1)
mesh02.rotation.z += 1.57;

const ESC05 = new THREE.Group();
ESC05.add (mesh01,mesh02)
ESC05.position.set(x,y,z);
return ESC05;
}