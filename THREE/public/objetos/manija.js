import * as THREE from "./three.module.js"
export default function ESC01 ({x,y,z}){

//MANIJA
var geometry01 = new THREE.SphereGeometry(0.5);
var material01 = new THREE.MeshLambertMaterial({
    color:0xFA0000, side: THREE.DoubleSide
})
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(2.75,9.5,25.25)
mesh01.scale.set(1,1,0.5)

const ESC01 = new THREE.Group();
ESC01.add (mesh01)
ESC01.position.set(x,y,z);
return ESC01;
}
