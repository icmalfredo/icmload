import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
// ======== TAZA: Cuerpo, interior, asa y base ========

// Grupo principal
const taza = new THREE.Group();
//scene.add(taza);

// ☕ Cuerpo de la taza
const cuerpoGeo = new THREE.CylinderGeometry(5, 5, 8, 50, 1, false);
const cuerpoMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
const cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
cuerpo.position.y = 4;
taza.add(cuerpo);

// ☕ Interior (simula el hueco de la taza)
const interiorGeo = new THREE.CylinderGeometry(4.3, 4.3, 7.6, 50, 1, false);
const interiorMat = new THREE.MeshStandardMaterial({ color: 0xdedede });
const interior = new THREE.Mesh(interiorGeo, interiorMat);
interior.position.y = 4.1;
taza.add(interior);

// 🍩 Asa (toro)
const asaGeo = new THREE.TorusGeometry(2.5, 0.5, 16, 100);
const asaMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
const asa = new THREE.Mesh(asaGeo, asaMat);
asa.position.set(5, 4, 0);
asa.rotation.z = Math.PI / 2;
taza.add(asa);

var TAZA = new THREE.Group();
TAZA.add(taza);
TAZA.position.set(x , y , z);

return TAZA;
}
