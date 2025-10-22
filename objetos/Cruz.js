// cruces.js 
import * as THREE from "../js/three.module.js";

export default function crearCruces() {
  const grupoCruces = new THREE.Group();

  // Función para crear una cruz individual
  function crearCruz() {
    const cruzGrupo = new THREE.Group();

    // Parte vertical
    const vertical = new THREE.Mesh(
      new THREE.BoxGeometry(4, 20, 4),
      new THREE.MeshNormalMaterial()
    );

    // Parte horizontal
    const horizontal = new THREE.Mesh(
      new THREE.BoxGeometry(14, 4, 4),
      new THREE.MeshNormalMaterial()
    );
    horizontal.position.y = 4;

    cruzGrupo.add(vertical);
    cruzGrupo.add(horizontal);

    return cruzGrupo;
  }

  // Crear 4 cruces originales
  const cruz1 = crearCruz();
  const cruz2 = crearCruz();
  const cruz3 = crearCruz();
  const cruz4 = crearCruz();

  // Posicionarlas un poco más abajo
  cruz1.position.set(-100, -2, -20);
  cruz2.position.set(-70, -2, -20);
  cruz3.position.set(70, -2, -20);
  cruz4.position.set(100, -2, -20);

  // Crear 2 cruces adicionales al frente
  const cruzFrente1 = crearCruz();
  const cruzFrente2 = crearCruz();

  cruzFrente1.position.set(-50, -2, 10); // frente izquierda
  cruzFrente2.position.set(50, -2, 10);  // frente derecha

  // Agregarlas al grupo
  grupoCruces.add(cruz1, cruz2, cruz3, cruz4, cruzFrente1, cruzFrente2);

  return grupoCruces;
}








