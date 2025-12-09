import * as THREE from "./three.module.js"
export default function ESC02 ({x,y,z}){

//Vela
//BaseMetal
var geometry02 = new THREE.CylinderGeometry(2,2,1.5,20);
var material02 = new THREE.MeshLambertMaterial({
    color:0xB8B8B8, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,1,0)

//CuerpoVela
var geometry03 = new THREE.CylinderGeometry(1,1,4,20);
var material03 = new THREE.MeshLambertMaterial({
    color:0x536B49, side: THREE.DoubleSide
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,3.5,0)

//CeraBase
//1
var geometry04 = new THREE.SphereGeometry(0.5);
var material04 = new THREE.MeshLambertMaterial({
    color:0x536B49, side: THREE.DoubleSide
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(1,1.75,0.25)

//2
var geometry05 = new THREE.SphereGeometry(0.5);
var material05 = new THREE.MeshLambertMaterial({
    color:0x536B49, side: THREE.DoubleSide
})
var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(0.5,1.95,0.8)

//3
var geometry06 = new THREE.SphereGeometry(0.5);
var material06 = new THREE.MeshLambertMaterial({
    color:0x536B49, side: THREE.DoubleSide
})
var mesh06 = new THREE.Mesh(geometry06,material06);
//scene.add(mesh06);
mesh06.position.set(0,1.5,0.8)


//Pabilo
var geometry07 = new THREE.CylinderGeometry(0.1,0.1,1.5,20);
var material07 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh07 = new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(0,6,0)


//Fuego
var geometry08 = new THREE.SphereGeometry(0.5);
var material08 = new THREE.MeshLambertMaterial({
    color:0xFF6C00, 
    transparent:true,
    opacity:0.5,
    side: THREE.DoubleSide
})
var mesh08 = new THREE.Mesh(geometry08,material08);
//scene.add(mesh08);
mesh08.position.set(0,7,0);
mesh08.scale.set(1,2,1)

const ESC02 = new THREE.Group();
ESC02.add (mesh02,mesh03,mesh04,mesh05,mesh06,mesh07,mesh08)
ESC02.position.set(x,y,z);
return ESC02;
}
