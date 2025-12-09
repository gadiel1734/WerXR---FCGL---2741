import * as THREE from "./three.module.js"
export default function ESC06 ({x,y,z}){
    //BASE ESTRELLA
var geometry01 = new THREE.ConeGeometry(2,3,7,7);
var material01 = new THREE.MeshLambertMaterial({
    color:0xFAC83E, side: THREE.DoubleSide
})
var mesh01 = new THREE.Mesh(geometry01 ,material01);
//scene.add(mesh01);
mesh01.position.set(50,41.75,50);

//ESTRELLA
var geometry02 = new THREE.TorusKnotGeometry(1,1,40,40,12,1);
var material02 = new THREE.MeshLambertMaterial({
    color:0xFAC83E, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(50,44,50)

const ESC06 = new THREE.Group();
ESC06.add (mesh01,mesh02)
ESC06.position.set(x,y,z);
return ESC06;

}