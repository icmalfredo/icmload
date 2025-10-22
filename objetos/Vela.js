import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
// 🕯️ Grupo Vela
var vela = new THREE.Group();

// Base de la vela - Cilindro
var baseVelaGeometry = new THREE.CylinderGeometry(2, 2, 8, 32);
var baseVelaMaterial = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
var baseVela = new THREE.Mesh(baseVelaGeometry, baseVelaMaterial);
baseVela.position.set(0, 4, 0);
vela.add(baseVela);

// Pabilo - Cilindro delgado
var pabiloGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1, 8);
var pabiloMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 });
var pabilo = new THREE.Mesh(pabiloGeometry, pabiloMaterial);
pabilo.position.set(0, 8.5, 0);
vela.add(pabilo);

// Llama exterior - Cono
var llamaExteriorGeometry = new THREE.ConeGeometry(0.8, 2, 16);
var llamaExteriorMaterial = new THREE.MeshBasicMaterial({ color: 0xFF6600 });
var llamaExterior = new THREE.Mesh(llamaExteriorGeometry, llamaExteriorMaterial);
llamaExterior.position.set(0, 9.5, 0);
vela.add(llamaExterior);

// Llama interior - Cono más pequeño
var llamaInteriorGeometry = new THREE.ConeGeometry(0.5, 1.5, 16);
var llamaInteriorMaterial = new THREE.MeshBasicMaterial({ color: 0xFFFF00 });
var llamaInterior = new THREE.Mesh(llamaInteriorGeometry, llamaInteriorMaterial);
llamaInterior.position.set(0, 9.2, 0);
vela.add(llamaInterior);

// Gota de cera - Esfera
var gotaGeometry = new THREE.SphereGeometry(0.5, 16, 16);
var gotaMaterial = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
var gota = new THREE.Mesh(gotaGeometry, gotaMaterial);
gota.position.set(1.5, 6, 0);
vela.add(gota);

// Plato de la vela - Anillo
var platoGeometry = new THREE.RingGeometry(3, 4, 32);
var platoMaterial = new THREE.MeshBasicMaterial({ color: 0xCCCCCC, side: THREE.DoubleSide });
var plato = new THREE.Mesh(platoGeometry, platoMaterial);
plato.position.set(0, 0, 0);
plato.rotation.x = Math.PI / 2;
vela.add(plato);

// Base del plato - Cilindro plano
var basePlatoGeometry = new THREE.CylinderGeometry(4, 4, 0.5, 32);
var basePlatoMaterial = new THREE.MeshBasicMaterial({ color: 0x999999 });
var basePlato = new THREE.Mesh(basePlatoGeometry, basePlatoMaterial);
basePlato.position.set(0, -0.25, 0);
vela.add(basePlato);

// Posicionar y agregar la vela completa a la escena
vela.position.set(-5, 0, 0); // Puedes ajustar esta posición
//scene.add(vela);

var Vela = new THREE.Group();
Vela.add(vela);
Vela.position.set(x , y , z);

return Vela;
}
