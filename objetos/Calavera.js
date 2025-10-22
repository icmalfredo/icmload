import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
    // Luz ambiental
  var ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  //scene.add(ambientLight);

  // Luz direccional
  var directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(10, 20, 10);
  //scene.add(directionalLight);
// ---------------- CALAVERA ----------------

  // 💀 Grupo Calavera
var calavera = new THREE.Group();

// Cabeza - Esfera aplanada
var cabezaGeometry = new THREE.SphereGeometry(5, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.8);
var cabezaMaterial = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var cabeza = new THREE.Mesh(cabezaGeometry, cabezaMaterial);
cabeza.position.set(0, 5, 0);
cabeza.castShadow = true;
calavera.add(cabeza);

// Mandíbula inferior - Esfera aplanada
var mandibulaGeometry = new THREE.SphereGeometry(4.5, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.5);
var mandibulaMaterial = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var mandibula = new THREE.Mesh(mandibulaGeometry, mandibulaMaterial);
mandibula.position.set(0, 1.5, 0);
mandibula.rotation.x = Math.PI * 0.2;
mandibula.castShadow = true;
calavera.add(mandibula);

// Ojos - Esferas
var ojoGeometry = new THREE.SphereGeometry(0.8, 10, 10);
var ojoMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });
var ojoIzq = new THREE.Mesh(ojoGeometry, ojoMaterial);
var ojoDer = new THREE.Mesh(ojoGeometry, ojoMaterial);
ojoIzq.position.set(-1.5, 6, 5);
ojoDer.position.set(1.5, 6, 5);
calavera.add(ojoIzq);
calavera.add(ojoDer);

// Nariz - Tetraedro
var narizGeometry = new THREE.TetrahedronGeometry(1, 0);
var narizMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });
var nariz = new THREE.Mesh(narizGeometry, narizMaterial);
nariz.position.set(0, 4.5, 4.8);
nariz.rotation.x = Math.PI / 2;
calavera.add(nariz);

// Dientes superiores - Cajas
var dienteMaterial = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
for (var i = 0; i < 6; i++) {
    var dienteGeometry = new THREE.BoxGeometry(0.4, 0.6, 0.3);
    var diente = new THREE.Mesh(dienteGeometry, dienteMaterial);
    diente.position.set(-1.5 + i * 0.6, 3.2, 4.5);
    diente.castShadow = true;
    calavera.add(diente);
}

// Dientes inferiores - Cajas
for (var i = 0; i < 6; i++) {
    var dienteGeometry = new THREE.BoxGeometry(0.4, 0.6, 0.3);
    var diente = new THREE.Mesh(dienteGeometry, dienteMaterial);
    diente.position.set(-1.5 + i * 0.6, 1.8, 4.5);
    diente.castShadow = true;
    calavera.add(diente);
}

// Decoración - Icosaedro en la barbilla
var decoracionBarbillaGeometry = new THREE.IcosahedronGeometry(0.8, 0);
var decoracionBarbillaMaterial = new THREE.MeshLambertMaterial({ color: 0x008718 });
var decoracionBarbilla = new THREE.Mesh(decoracionBarbillaGeometry, decoracionBarbillaMaterial);
decoracionBarbilla.position.set(0, 0.5, 3);
calavera.add(decoracionBarbilla);

// Agregar la calavera completa a la escena
//scene.add(calavera);

var Calavera = new THREE.Group();
Calavera.add(calavera,ambientLight,directionalLight);
Calavera.position.set(x , y , z);

return Calavera;
}
