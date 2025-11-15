// Esperar a que todo el HTML esté cargado
document.addEventListener("DOMContentLoaded", () => {
  
  // Función asíncrona para inicializar todo
  const initialize = async () => {
    
    // 1. Obtener las clases desde el objeto 'window' global
    //    (ya no usamos 'import')
    const { MindARThree } = window.MINDAR;
    const THREE = window.THREE; // Usar la variable THREE global

    // 2. Inicializar el motor
    const mindarThree = new MindARThree({
      container: document.querySelector("#container"),
      imageTargetSrc: "./portafolio.mind",
    });

    // 3. Obtener los objetos básicos
    const { renderer, scene, camera } = mindarThree;

    // 4. Crear el ancla
    const anchor = mindarThree.addAnchor(0);

    // 5. Añadir luces
    const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
    scene.add(light);
    
    // --- CONTENIDO TIPO 1: Modelo 3D (.glb) ---
    
    // El 'THREE.GLTFLoader' ahora funcionará porque
    // cargamos el script 'GLTFLoader.js' en el HTML.
    const loader = new THREE.GLTFLoader();
    
    loader.load("./modelo.glb", (gltf) => {
      const model = gltf.scene;
      model.scale.set(0.1, 0.1, 0.1);
      model.position.set(0, 0, 0); // (0,0,0) es el centro
      anchor.group.add(model);
    });

    // --- CONTENIDO TIPO 2: Imagen/Plano ---
    
    const planeGeometry = new THREE.PlaneGeometry(1, 0.5);
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load("./foto.png");
    const planeMaterial = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    
    // Posicionar la imagen (ej: 0.8 unidades ARRIBA del centro)
    plane.position.set(0, 0.8, 0);

    anchor.group.add(plane);

    // 6. Iniciar el motor
    await mindarThree.start();

    // 7. Bucle de renderizado
    renderer.setAnimationLoop(() => {
      renderer.render(scene, camera);
    });
  };

  // Llamar a la función
  initialize();
});