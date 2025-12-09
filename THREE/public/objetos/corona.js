import * as THREE from "./three.module.js"
export default function ESC04 ({x,y,z}){


//Base
//Torus
var geometry02 = new THREE.TorusGeometry(4,2,5,12);
var material02 = new THREE.MeshLambertMaterial({
    color:0x2C5E2C, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,17,0)
mesh02.castShadow = true;

//TORUS KNOT
var geometry03 = new THREE.TorusKnotGeometry(.5,.8,40,40,22,6);
var material03 = new THREE.MeshLambertMaterial({
    color:0xBF1D1D, side: THREE.DoubleSide
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,21,2)

//ESFERAS
//1
var geometry04 = new THREE.SphereGeometry(0.75);
var material04 = new THREE.MeshLambertMaterial({
    color:0xFFB421, side: THREE.DoubleSide
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(-3.5,19,2)

//2
var geometry05 = new THREE.SphereGeometry(0.75);
var material05 = new THREE.MeshLambertMaterial({
    color:0xD13030, side: THREE.DoubleSide
})
var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(-3.5,15,2)

//3 - Centro
var geometry06 = new THREE.SphereGeometry(0.75);
var material06 = new THREE.MeshLambertMaterial({
    color:0xFFB421, side: THREE.DoubleSide
})
var mesh06 = new THREE.Mesh(geometry06,material06);
//scene.add(mesh06);
mesh06.position.set(0,13,2)

//4
var geometry07 = new THREE.SphereGeometry(0.75);
var material07 = new THREE.MeshLambertMaterial({
    color:0xD13030, side: THREE.DoubleSide
})
var mesh07 = new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(3.5,15,2)

//5
var geometry08 = new THREE.SphereGeometry(0.75);
var material08 = new THREE.MeshLambertMaterial({
    color:0xFFB421, side: THREE.DoubleSide
})
var mesh08 = new THREE.Mesh(geometry08,material08);
//scene.add(mesh08);
mesh08.position.set(3.5,19,2)


const ESC04 = new THREE.Group();
ESC04.add (mesh02,mesh03,mesh04,mesh05,mesh06,mesh07,mesh08)
ESC04.position.set(x,y,z);
return ESC04;
}

