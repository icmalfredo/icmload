import * as THREE from "../js/three.module.js";

export default function E01   ({x , y , z}){
// 🌼 Función para crear una flor (solo geometría, sin for)
// 🌼 Función para crear una flor individual
function crearFlor(x, y, z, colorCentro, colorPetalo) {
  const grupoFlor = new THREE.Group();

  // Centro de la flor
  const centroGeo = new THREE.SphereGeometry(0.8, 20, 20);
  const centroMat = new THREE.MeshLambertMaterial({ color: colorCentro });
  const centro = new THREE.Mesh(centroGeo, centroMat);
  grupoFlor.add(centro);

  // Geometría y material compartido para pétalos
  const petaloGeo = new THREE.SphereGeometry(1.3, 10, 10);
  const petaloMat = new THREE.MeshBasicMaterial({ color: colorPetalo });

  // Posiciones relativas de los pétalos
  const posiciones = [
    [0.8, 0.2, 0.2],
    [-0.8, 0.2, 0.1],
    [0.2, 0.5, -0.8],
    [-0.3, -0.5, 0.8],
    [0.6, -0.4, -0.6]
  ];

  // Crear y posicionar pétalos
  posiciones.forEach(pos => {
    const petalo = new THREE.Mesh(petaloGeo, petaloMat);
    petalo.position.set(...pos);
    grupoFlor.add(petalo);
  });

  // Posicionar la flor completa
  grupoFlor.position.set(x, y, z);
  return grupoFlor;
}

// 🌸 Crear el ramo de flores
const ramo = new THREE.Group();
ramo.add(crearFlor(0, 0, 0, 0xFFB300, 0xFFA000));
ramo.add(crearFlor(2, 0.3, 0.5, 0xFFD54F, 0xFF9800));
ramo.add(crearFlor(-2, -0.2, 0.5, 0xFFB300, 0xFF8C00));
ramo.add(crearFlor(1, -0.5, -1, 0xFFCA28, 0xFFA726));
ramo.add(crearFlor(-1.5, 0.6, -0.8, 0xFFD54F, 0xFFB300));
ramo.add(crearFlor(0.5, 0.7, 1.2, 0xFFB300, 0xFF9100));

// Ajustes de posición y rotación del ramo
ramo.position.y = 0;
ramo.rotation.y = Math.PI / 6;

// 🌺 Agrupar todo el ramo en un grupo llamado flor1
const flor1 = new THREE.Group();
flor1.add(ramo);

// Agregar a la escena
//scene.add(flor1);
const FLOR = new THREE.Group();
FLOR.add(flor1);
FLOR.position.set(x , y , z);

return FLOR;
}