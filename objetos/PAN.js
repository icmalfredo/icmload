import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
// ======== PAN: Cuerpo, huesitos, bolita y base ========

// Grupo principal
const pan = new THREE.Group();
//scene.add(pan);

// 🍞 Cuerpo del pan (más plano)
const cuerpoGeo = new THREE.SphereGeometry(6, 32, 32);
const cuerpoMat = new THREE.MeshStandardMaterial({ color: 0xc58b5a });
const cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
cuerpo.scale.set(1, 0.6, 1); // lo aplana en el eje Y
cuerpo.position.y = 3;
pan.add(cuerpo);

// 🦴 Huesitos (posición manual)
const huesoGeo = new THREE.SphereGeometry(1.3, 20, 20);
const huesoMat = new THREE.MeshStandardMaterial({ color: 0xe0a96d });

const hueso1 = new THREE.Mesh(huesoGeo, huesoMat);
hueso1.position.set(0, 5.3, 4.5);
pan.add(hueso1);

const hueso2 = new THREE.Mesh(huesoGeo, huesoMat);
hueso2.position.set(0, 5.3, -4.5);
pan.add(hueso2);

const hueso3 = new THREE.Mesh(huesoGeo, huesoMat);
hueso3.position.set(-4.5, 5.3, 0);
pan.add(hueso3);

const hueso4 = new THREE.Mesh(huesoGeo, huesoMat);
hueso4.position.set(4.5, 5.3, 0);
pan.add(hueso4);

// Bolita superior
const bolitaGeo = new THREE.SphereGeometry(1.6, 20, 20);
const bolita = new THREE.Mesh(bolitaGeo, huesoMat);
bolita.position.set(0, 6.5, 0);
pan.add(bolita);

// 🧺 Base (plato)
const baseGeo = new THREE.CylinderGeometry(10, 10, 0.4, 60);
const baseMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
const base = new THREE.Mesh(baseGeo, baseMat);
base.position.y = 0.2;
pan.add(base);

var PAN = new THREE.Group();
PAN.add(pan);
PAN.position.set(x , y , z);

return PAN;
}
