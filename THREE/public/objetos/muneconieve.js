import * as THREE from "./three.module.js"
export default function ESC03 ({x,y,z}){


//MUNECO
//Cuerpo
//1
var geometry02 = new THREE.SphereGeometry(6);
var material02 = new THREE.MeshLambertMaterial({
    color:0xEDFBFF, side: THREE.DoubleSide
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,5.5,0);
mesh02.castShadow = true;

//2
var geometry03 = new THREE.SphereGeometry(4.5);
var material03 = new THREE.MeshLambertMaterial({
    color:0xEDFBFF, side: THREE.DoubleSide
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,12,0);
mesh03.castShadow = true;

//3
var geometry04 = new THREE.SphereGeometry(4);
var material04 = new THREE.MeshLambertMaterial({
    color:0xEDFBFF, side: THREE.DoubleSide
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(0,20,0);
mesh04.castShadow = true;

//Bufanda
//1
var geometry05 = new THREE.CylinderGeometry(3,5,3,10);
var material05 = new THREE.MeshLambertMaterial({
    color:0xD43304, side: THREE.DoubleSide
})
var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(0,15.5,0);
mesh05.castShadow = true;


//Sombrero
//1
var geometry006 = new THREE.CylinderGeometry(5,5,1,10);
var material006 = new THREE.MeshLambertMaterial({
    color:0x292929, side: THREE.DoubleSide
})
var mesh006 = new THREE.Mesh(geometry006,material006);
//scene.add(mesh006);
mesh006.position.set(0,23,0);
mesh006.castShadow = true;
mesh006.rotation.x -= 0.09;

//2
var geometry07 = new THREE.CylinderGeometry(3.5,3,7,10);
var material07 = new THREE.MeshLambertMaterial({
    color:0x292929, side: THREE.DoubleSide
})
var mesh07 = new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(0,26.5,-0.5);
mesh07.castShadow = true;
mesh07.rotation.x -= 0.09;

//Botones
//1
var geometry08 = new THREE.CircleGeometry(0.5,14);
var material08 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh08 =new THREE.Mesh(geometry08,material08);
//scene.add(mesh08);
mesh08.position.set(0,12,4.75);

//2
var geometry09 = new THREE.CircleGeometry(0.5,14);
var material09 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh09 =new THREE.Mesh(geometry09,material09);
//scene.add(mesh09);
mesh09.position.set(0,6,6);




//Rostro
//Ojos
//1
var geometry10 = new THREE.CircleGeometry(0.5,14);
var material10 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh10 =new THREE.Mesh(geometry10,material10);
//scene.add(mesh10);
mesh10.position.set(-2,21,4);

//2
var geometry11 = new THREE.CircleGeometry(0.5,14);
var material11 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh11 =new THREE.Mesh(geometry11,material11);
//scene.add(mesh11);
mesh11.position.set(2,21.25,4);


//Nariz
//1
var geometry12 = new THREE.CylinderGeometry(0.75,0.5,2,10);
var material12 = new THREE.MeshLambertMaterial({
    color:0xFA802D, side: THREE.DoubleSide
})
var mesh12 = new THREE.Mesh(geometry12,material12);
//scene.add(mesh12);
mesh12.position.set(0,20,4.75);
mesh12.castShadow = true;
mesh12.rotation.x = 1.50;

//2
var geometry13 = new THREE.CylinderGeometry(0,0.75,4,10);
var material13 = new THREE.MeshLambertMaterial({
    color:0xFA802D, side: THREE.DoubleSide
})
var mesh13 = new THREE.Mesh(geometry13,material13);
//scene.add(mesh13);
mesh13.position.set(0,20.2,7.7);
mesh13.castShadow = true;
mesh13.rotation.x = 1.50;


//Boca
//1
var geometry14 = new THREE.CircleGeometry(0.3,14);
var material14 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh14 =new THREE.Mesh(geometry14,material14);
//scene.add(mesh14);
mesh14.position.set(-2.25,19,4);

//2
var geometry15 = new THREE.CircleGeometry(0.3,14);
var material15 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh15 =new THREE.Mesh(geometry15,material15);
//scene.add(mesh15);
mesh15.position.set(-1.5,18.5,4);

//2
var geometry16 = new THREE.CircleGeometry(0.3,14);
var material16 = new THREE.MeshLambertMaterial({
    color:0x1A1A1A, side: THREE.DoubleSide
})
var mesh16 =new THREE.Mesh(geometry16,material16);
//scene.add(mesh16);
mesh16.position.set(-0.5,18.5,4);


const ESC03 = new THREE.Group();
ESC03.add (mesh02,mesh03,mesh04,mesh05,mesh006,mesh07,mesh08,mesh09,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16)
ESC03.position.set(x,y,z);
return ESC03;
}
