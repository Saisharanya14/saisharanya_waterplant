// hero-3d.js - Initializes a simple Three.js scene for the hero canvas
(() => {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 3);
  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(5, 5, 5);
  scene.add(dirLight);
  const geometry = new THREE.SphereGeometry(0.8, 64, 64);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x00a8ff,
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.85,
    thickness: 0.5,
    envMapIntensity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0,
    reflectivity: 1,
    ior: 1.33,
    opacity: 1,
    transparent: true,
  });
  const sphere = new THREE.Mesh(geometry, material);
  scene.add(sphere);
  const animate = () => {
    requestAnimationFrame(animate);
    sphere.rotation.y += 0.005;
    sphere.rotation.x += 0.0025;
    renderer.render(scene, camera);
  };
  animate();
  const onResize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', onResize);
})();
