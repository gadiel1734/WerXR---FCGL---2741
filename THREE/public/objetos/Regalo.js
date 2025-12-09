import * as THREE from "../js/three.module.js"
import { RoundedBoxGeometry } from '../js/RoundedBoxGeometry.js';

export default function ESC1 ({x,y,z}){

//BOX
//1
var geometry2 = new RoundedBoxGeometry(15,15,15,5,0.5);
var material2 = new THREE.MeshLambertMaterial({
    color:0x183487, side: THREE.DoubleSide
});
var mesh2 = new THREE.Mesh(geometry2,material2);
//scene.add(mesh2);
mesh2.position.set(0,7.5,0);

//2
var geometry03 = new RoundedBoxGeometry(4,16,16,5,0.5);
var material03 = new THREE.MeshLambertMaterial({
    color:0xFFD129, side: THREE.DoubleSide
})
var mesh003 = new THREE.Mesh(geometry03,material03);
mesh003.position.set(0,7.5,0);
//scene.add(mesh003);

//4
var geometry04 = new RoundedBoxGeometry(16,16,4,5,0.5);
var material04 = new THREE.MeshLambertMaterial({
    color:0xFFD129, side: THREE.DoubleSide
})
var mesh04 = new THREE.Mesh(geometry04,material04);
mesh04.position.set(0,7.5,0);
//scene.add(mesh04);

//5
var geometry05 = new THREE.SphereGeometry(2);
var material05 = new THREE.MeshLambertMaterial({
    color:0xFFD129, side: THREE.DoubleSide
})

var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(0,15.5,0)

//6
var geometry06 = new THREE.RingGeometry(2.5,4,15);
var material06 = new THREE.MeshLambertMaterial({
    color:0xFFD129, side: THREE.DoubleSide
})

var mesh06 =new THREE.Mesh(geometry06,material06);
//scene.add(mesh06);
mesh06.position.set(-4,19,0);
mesh06.scale.set(0.7,1,1);
mesh06.rotation.z = 1.0;

//7
var geometry07 = new THREE.RingGeometry(2.5,4,15);
var material07 = new THREE.MeshLambertMaterial({
    color:0xFFD129, side: THREE.DoubleSide
})

var mesh07 =new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(4,19,0);
mesh07.scale.set(0.7,1,1);
mesh07.rotation.z -= 1.0;

const ESC1 = new THREE.Group();
ESC1.add (mesh2,mesh003,mesh04,mesh05,mesh06,mesh07)
ESC1.position.set(x,y,z);
return ESC1;
}
