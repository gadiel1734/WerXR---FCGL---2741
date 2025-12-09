import * as THREE from "./three.module.js"
export default function ESC04 ({x,y,z}){
/////////////// DUENDE //////////////////

//CUERPO
var geometry01 = new THREE.CylinderGeometry(0.5,1.5,2,20);
var material01 = new THREE.MeshLambertMaterial({
    color:0xA7C248, side: THREE.DoubleSide
})
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(0,1.5,-42.5)

//PIERNA R
var geometry02 = new THREE.CylinderGeometry(0.35,0.25,0.75,20);
var material02 = new THREE.MeshLambertMaterial({
    color:0xFA0000, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(-0.5,0.15,-42.5)

//PIERNA L
var geometry03 = new THREE.CylinderGeometry(0.35,0.25,0.75,20);
var material03 = new THREE.MeshLambertMaterial({
    color:0xFA0000, side: THREE.DoubleSide
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0.5,0.15,-42.5)


//BUFANDA
var geometry04 = new THREE.CylinderGeometry(0.65,0.75,0.5,20);
var material04 = new THREE.MeshLambertMaterial({
    color:0xFA0000, side: THREE.DoubleSide
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(0,2.5,-42.5)

//CABEZA
var geometry05 = new THREE.SphereGeometry(1.25);
var material05 = new THREE.MeshLambertMaterial({
    color:0xFFD6B8, side: THREE.DoubleSide
})
var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(0,3.8,-42.5)

//OJO R
var geometry06 = new THREE.SphereGeometry(0.25);
var material06 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh06 = new THREE.Mesh(geometry06,material06);
//scene.add(mesh06);
mesh06.position.set(-0.75,3.75,-43.5)

//OJO L
var geometry07 = new THREE.SphereGeometry(0.25);
var material07 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh07 = new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(0.75,3.75,-43.5)

//NARIZ
var geometry08 = new THREE.SphereGeometry(0.15);
var material08 = new THREE.MeshLambertMaterial({
    color:0xF09EBB, side: THREE.DoubleSide
})
var mesh08 = new THREE.Mesh(geometry08,material08);
//scene.add(mesh08);
mesh08.position.set(0,3.5,-43.6)
mesh08.scale.set(1.75,1.4,1.5)

//OREJA R
var geometry09 = new THREE.SphereGeometry(0.35);
var material09 = new THREE.MeshLambertMaterial({
    color:0xF09EBB, side: THREE.DoubleSide
})
var mesh09 = new THREE.Mesh(geometry09,material09);
//scene.add(mesh09);
mesh09.position.set(-1.5,3.75,-42.5)
mesh09.scale.set(1,2,1)
mesh09.rotation.z = 0.785;

//OREJA L
var geometry10 = new THREE.SphereGeometry(0.35);
var material10 = new THREE.MeshLambertMaterial({
    color:0xF09EBB, side: THREE.DoubleSide
})
var mesh10 = new THREE.Mesh(geometry10,material10);
//scene.add(mesh10);
mesh10.position.set(1.5,3.75,-42.5)
mesh10.scale.set(1,2,1)
mesh10.rotation.z = 2.355;


//BASE GORRO
var geometry11 = new THREE.CylinderGeometry(1.4,1.55,0.5,20);
var material11 = new THREE.MeshLambertMaterial({
    color:0xFA0000, side: THREE.DoubleSide
})
var mesh11 = new THREE.Mesh(geometry11,material11);
//scene.add(mesh11);
mesh11.position.set(0,4.65,-42.5)

//GORRO
var geometry12 = new THREE.CylinderGeometry(0.1,1,1.75,20);
var material12 = new THREE.MeshLambertMaterial({
    color:0xA7C248, side: THREE.DoubleSide
})
var mesh12 = new THREE.Mesh(geometry12,material12);
//scene.add(mesh12);
mesh12.position.set(0,5.75,-42.5)

//POMPON
var geometry13 = new THREE.SphereGeometry(0.5);
var material13 = new THREE.MeshLambertMaterial({
    color:0xFAC83E, side: THREE.DoubleSide
})
var mesh13 = new THREE.Mesh(geometry13,material13);
//scene.add(mesh13);
mesh13.position.set(0,7,-42.5)

/////////////////////////////////////////
const ESC04 = new THREE.Group();
ESC04.add (mesh01,mesh02,mesh03,mesh04,mesh05,mesh06,mesh07,
mesh08,mesh09,mesh10,mesh11,mesh12,mesh13)
ESC04.position.set(x,y,z);
return ESC04;
}