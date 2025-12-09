import * as THREE from "./three.module.js"
export default function ESC03 ({x,y,z}){
//////// NIÑO 2 (MIRANDO A SANTA) ////////


//CUERPO
var geometry01 = new THREE.CylinderGeometry(1.5,2,3.5,20);
var material01 = new THREE.MeshLambertMaterial({
    color:0xB03392, side: THREE.DoubleSide
})
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(-70,3,0)

//BUFANDA
var geometry02 = new THREE.CylinderGeometry(1,1.5,0.75,20);
var material02 = new THREE.MeshLambertMaterial({
    color:0x8A1A2F, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(-70,5,0)

//CARA
var geometry03 = new THREE.SphereGeometry(2);
var material03 = new THREE.MeshLambertMaterial({
    color:0xFFD6B8, side: THREE.DoubleSide
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(-70,7,0)



//BASE GORRO
var geometry04 = new THREE.CylinderGeometry(2.5,2.5,0.75,20);
var material04 = new THREE.MeshLambertMaterial({
    color:0x8A1A2F, side: THREE.DoubleSide
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(-70.5,7.5,0.275)
mesh04.rotation.set(0.5,0,0.75)

//GORRO
var geometry05 = new THREE.SphereGeometry(2.2);
var material05 = new THREE.MeshLambertMaterial({
    color:0x8A1A2F, side: THREE.DoubleSide
})
var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(-71.25,8,0.5)
mesh05.scale.set(1,0.75,1)
mesh05.rotation.set(0.5,0,0.75)

//POMPON
var geometry06 = new THREE.SphereGeometry(0.5);
var material06 = new THREE.MeshLambertMaterial({
    color:0x8A1A2F, side: THREE.DoubleSide
})
var mesh06 = new THREE.Mesh(geometry06,material06);
//scene.add(mesh06);
mesh06.position.set(-72.7,9.2,1.5)

//BRAZO R
var geometry07 = new THREE.CylinderGeometry(0.5,0.75,2,20);
var material07 = new THREE.MeshLambertMaterial({
    color:0xB03392, side: THREE.DoubleSide
})
var mesh07 = new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(-71,3.5,-1.5)
mesh07.rotation.set(0.8,0,-0.2)

//MANO R
var geometry08 = new THREE.SphereGeometry(0.6);
var material08 = new THREE.MeshLambertMaterial({
    color:0x8A1A2F, side: THREE.DoubleSide
})
var mesh08 = new THREE.Mesh(geometry08,material08);
//scene.add(mesh08);
mesh08.position.set(-71.2,2.75,-2.25)

//BRAZO L
var geometry09 = new THREE.CylinderGeometry(0.5,0.75,2,20);
var material09 = new THREE.MeshLambertMaterial({
    color:0xB03392, side: THREE.DoubleSide
})
var mesh09 = new THREE.Mesh(geometry09,material09);
//scene.add(mesh09);
mesh09.position.set(-68.5,5,0.5)
mesh09.rotation.set(-0.1,0,2.25)

//MANO L
var geometry10 = new THREE.SphereGeometry(0.6);
var material10 = new THREE.MeshLambertMaterial({
    color:0x8A1A2F, side: THREE.DoubleSide
})
var mesh10 = new THREE.Mesh(geometry10,material10);
//scene.add(mesh10);
mesh10.position.set(-67.5,5.75,0.4)

//PIERNA R
var geometry11 = new THREE.CylinderGeometry(0.75,0.75,1,20);
var material11 = new THREE.MeshLambertMaterial({
    color:0x878276, side: THREE.DoubleSide
})
var mesh11 = new THREE.Mesh(geometry11,material11);
//scene.add(mesh11);
mesh11.position.set(-70.5,1,-0.75)

//BOTA R 
var geometry12 = new THREE.CylinderGeometry(0.85,0.85,1,20);
var material12 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh12 = new THREE.Mesh(geometry12,material12);
//scene.add(mesh12);
mesh12.position.set(-70.5,0,-0.75)


//PIERNA L
var geometry13 = new THREE.CylinderGeometry(0.75,0.75,1,20);
var material13 = new THREE.MeshLambertMaterial({
    color:0x878276, side: THREE.DoubleSide
})
var mesh13 = new THREE.Mesh(geometry13,material13);
//scene.add(mesh13);
mesh13.position.set(-69.5,1,0.75)

//BOTA L
var geometry14 = new THREE.CylinderGeometry(0.85,0.85,1,20);
var material14 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh14 = new THREE.Mesh(geometry14,material14);
//scene.add(mesh14);
mesh14.position.set(-69.5,0,0.75)

//OJO R
var geometry15 = new THREE.SphereGeometry(0.35);
var material15 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh15 = new THREE.Mesh(geometry15,material15);
//scene.add(mesh15);
mesh15.position.set(-68.25,7.95,0.5)

//OJO L
var geometry16 = new THREE.SphereGeometry(0.35);
var material16 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh16 = new THREE.Mesh(geometry16,material16);
//scene.add(mesh16);
mesh16.position.set(-69.1,8.1,-1.5)

//BOCA
var geometry17 = new THREE.CircleGeometry(0.25,14);
var material17 = new THREE.MeshBasicMaterial({
    color:0x000000, side: THREE.DoubleSide
})
var mesh17 =new THREE.Mesh(geometry17,material17);
//scene.add(mesh17);
mesh17.position.set(-68,7,-0.75);
mesh17.scale.set(1.25,1,1);
mesh17.rotation.set(0,1.77,2);

const ESC03 = new THREE.Group();
ESC03.add (mesh01,mesh02,mesh03,mesh04,mesh05,mesh06,mesh07,
mesh08,mesh09,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17)
ESC03.position.set(x,y,z);
return ESC03;

}