import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
// ======== FRUTA1: Mandarinas en pirámide + cañas ========

// Grupo principal
const fruta1 = new THREE.Group();
//scene.add(fruta1);

// Material para mandarinas
const mandarinaMat = new THREE.MeshStandardMaterial({ color: 0xCC6600 });
const radio = 1;

// Base de 4 mandarinas
const m1 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m1.position.set(-3.3, radio, 0);
fruta1.add(m1);

const m2 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m2.position.set(-1.1, radio, 0);
fruta1.add(m2);

const m3 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m3.position.set(1.1, radio, 0);
fruta1.add(m3);

const m4 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m4.position.set(3.3, radio, 0);
fruta1.add(m4);

// Segunda fila de 3
const m5 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m5.position.set(-2.2, radio * 2.1, 0);
fruta1.add(m5);

const m6 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m6.position.set(0, radio * 2.1, 0);
fruta1.add(m6);

const m7 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m7.position.set(2.2, radio * 2.1, 0);
fruta1.add(m7);

// Tercera fila de 2
const m8 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m8.position.set(-1.1, radio * 3.2, 0);
fruta1.add(m8);

const m9 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m9.position.set(1.1, radio * 3.2, 0);
fruta1.add(m9);

// Tope
const m10 = new THREE.Mesh(new THREE.SphereGeometry(radio, 32, 32), mandarinaMat);
m10.position.set(0, radio * 4.3, 0);
fruta1.add(m10);

// 🌾 Cañas horizontales en forma de tache
const canaMat = new THREE.MeshStandardMaterial({ color: 0xC2B280 });
const largoCana = 8;
const grosorCana = 0.3;

// Caña 1 horizontal
const c1 = new THREE.Mesh(new THREE.CylinderGeometry(grosorCana, grosorCana, largoCana, 16), canaMat);
c1.rotation.z = Math.PI / 2;
c1.position.set(10, 0.5, -2);
fruta1.add(c1);

// Caña 2 cruzada
const c2 = new THREE.Mesh(new THREE.CylinderGeometry(grosorCana, grosorCana, largoCana, 16), canaMat);
c2.rotation.z = Math.PI / 2;
c2.rotation.y = Math.PI / 4;
c2.position.set(10, 0.5, -2);
fruta1.add(c2);

var FRUTA = new THREE.Group();
FRUTA.add(fruta1);
FRUTA.position.set(x , y , z);

return FRUTA;
}
