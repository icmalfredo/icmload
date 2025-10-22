import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
// ======== PORTA RETRATO ========

// Grupo principal llamado "marco"
const marco = new THREE.Group();
//scene.add(marco);

// Medidas del "retrato"
const photoWidth = 10;
const photoHeight = 14;
const frameThickness = 1;

// Plano (la "foto")
const photoGeometry = new THREE.PlaneGeometry(photoWidth, photoHeight);
const photoMaterial = new THREE.MeshStandardMaterial({ color: 0xf5f5dc, side: THREE.DoubleSide });
const photo = new THREE.Mesh(photoGeometry, photoMaterial);
photo.position.set(0, 0, 0.5);
marco.add(photo);

// Marco (4 lados con BoxGeometry)
const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 }); // color madera

// Superior
const topFrame = new THREE.Mesh(
  new THREE.BoxGeometry(photoWidth + frameThickness * 2, frameThickness, 1),
  frameMaterial
);
topFrame.position.set(0, photoHeight / 2 + frameThickness / 2, 0);
marco.add(topFrame);

// Inferior
const bottomFrame = new THREE.Mesh(
  new THREE.BoxGeometry(photoWidth + frameThickness * 2, frameThickness, 1),
  frameMaterial
);
bottomFrame.position.set(0, -photoHeight / 2 - frameThickness / 2, 0);
marco.add(bottomFrame);

// Lateral izquierdo
const leftFrame = new THREE.Mesh(
  new THREE.BoxGeometry(frameThickness, photoHeight, 1),
  frameMaterial
);
leftFrame.position.set(-photoWidth / 2 - frameThickness / 2, 0, 0);
marco.add(leftFrame);

// Lateral derecho
const rightFrame = new THREE.Mesh(
  new THREE.BoxGeometry(frameThickness, photoHeight, 1),
  frameMaterial
);
rightFrame.position.set(photoWidth / 2 + frameThickness / 2, 0, 0);
marco.add(rightFrame);

// Soporte trasero
const standGeometry = new THREE.BoxGeometry(6, 0.5, 2);
const standMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
const stand = new THREE.Mesh(standGeometry, standMaterial);
stand.position.set(0, -photoHeight / 2 - 1.5, -1);
stand.rotation.x = -0.4;
marco.add(stand);


// Ajuste de tamaño
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
var MARCO = new THREE.Group();
MARCO.add(marco);
MARCO.position.set(x , y , z);

return MARCO;
}
