import * as THREE from "./three.module.js"
export default function ESC02 ({x,y,z}){
//NARIZ
var geometry1 = new THREE.ConeGeometry(0.75,2.75,9,1);
var material1 = new THREE.MeshLambertMaterial({
    color:0xFF801F, side: THREE.DoubleSide
})
var mesh1 = new THREE.Mesh(geometry1,material1);
//scene.add(mesh1);
mesh1.position.set(-56.5,11.5,60)
mesh1.rotation.set(0,0.25,-1.2)

const ESC02 = new THREE.Group();
ESC02.add (mesh1)
ESC02.position.set(x,y,z);
return ESC02;
}