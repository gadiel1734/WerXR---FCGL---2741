import * as THREE from "./three.module.js"
export default function ESC07 ({x,y,z}){
    

//GORRO PUNTA
var geometry05 = new THREE.SphereGeometry(0.75);
var material05 = new THREE.MeshLambertMaterial({
    color:0xF7F7F7, side: THREE.DoubleSide
})

var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(-20,67.75,-11.75)

const ESC07 = new THREE.Group();
ESC07.add (mesh05)
ESC07.position.set(x,y,z);
return ESC07;
}