import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GUI from "three/examples/jsm/libs/lil-gui.module.min.js";
import { OrbitControls, RGBELoader } from "three/examples/jsm/Addons.js";
const gui = new GUI();

gsap.registerPlugin(ScrollTrigger);

// Scene
const scene = new THREE.Scene();
scene.background = null;

// Camera
const camera = new THREE.PerspectiveCamera(
  40,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 2, 80);

// const camFolder = gui.addFolder("Camera");
// camFolder.add(camera.position, "x", -200, 200, 0.01).name("Pos X");
// camFolder.add(camera.position, "y", -200, 200, 0.01).name("Pos Y");
// camFolder.add(camera.position, "z", -200, 200, 0.01).name("Pos Z");
// camFolder.add(camera.rotation, "x", -Math.PI, Math.PI, 0.01).name("Rot X");
// camFolder.add(camera.rotation, "y", -Math.PI, Math.PI, 0.01).name("Rot Y");
// camFolder.add(camera.rotation, "z", -Math.PI, Math.PI, 0.01).name("Rot Z");
// camFolder
//   .add(camera, "fov", 10, 120, 1)
//   .name("FOV")
//   .onChange(() => {
//     camera.updateProjectionMatrix();
//   });
// camFolder.open();

// Renderer
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.physicallyCorrectLights = true;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Controls
const controls = new OrbitControls(camera, renderer.domElement);

// Environment (HDRI for reflections)
new RGBELoader().load("/806-hdri-skies-com.hdr", (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = texture;
  // scene.background = texture; // optional
});

// Lights
// scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1));
// const dirLight = new THREE.DirectionalLight(0xffffff, 1);
// dirLight.position.set(5, 10, 7);
// scene.add(dirLight);

// Ambient Light -----------------
// const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
// scene.add(ambientLight);

// const ambientLightFolder = gui.addFolder("Ambient Light");

// const lightColorAmbient = { color: ambientLight.color.getHex() };
// ambientLightFolder
//   .addColor(lightColorAmbient, "color")
//   .name("Color")
//   .onChange((value) => directionalLight.color.set(value));

// ambientLightFolder
//   .add(ambientLight, "intensity", 1, 100, 0.1)
//   .name("Intensity");

// // Directional Light ------------------
// const directionalLight = new THREE.DirectionalLight(0xffffff, 12);
// // directionalLight.position.set(-8.6, 1, 0);
// directionalLight.position.set(-8.6, 1, 0);
// directionalLight.target.position
//   .copy(directionalLight.position)
//   .add(new THREE.Vector3(0, -1, 0));

// scene.add(directionalLight);

// const helper = new THREE.DirectionalLightHelper(directionalLight, 5);
// scene.add(helper);

// directionalLight.target.position.set(0, 0, 0);
// scene.add(directionalLight.target);

// const directionalLightFolder = gui.addFolder("Directional Light");

// const lightColor = { color: directionalLight.color.getHex() };
// directionalLightFolder
//   .addColor(lightColor, "color")
//   .name("Color")
//   .onChange((value) => directionalLight.color.set(value));

// directionalLightFolder
//   .add(directionalLight, "intensity", 1, 100, 0.1)
//   .name("Intensity");
// directionalLightFolder
//   .add(directionalLight.position, "x", -50, 50, 0.1)
//   .name("X");
// directionalLightFolder
//   .add(directionalLight.position, "y", -50, 50, 0.1)
//   .name("Y");
// directionalLightFolder
//   .add(directionalLight.position, "z", -50, 50, 0.1)
//   .name("Z");

// gui.hide();

// Load Plane Model
let plane;
const loader = new GLTFLoader();
loader.load("/Airglow_3dmodel_dev.glb", (gltf) => {
  plane = gltf.scene;

  // plane.scale.set(1, 1, 1);
  // plane.position.set(-200, 0, 0);
  // plane.rotation.set(0, 3, -0.1);
  scene.add(plane);

  gsap.set(plane.scale, { x: 1.5, y: 1.5, z: 1.5 });
  gsap.set(plane.position, { x: -5, y: -10, z: 0 });
  gsap.set(plane.rotation, { x: -0.1, y: 3.2, z: 0 });

  // Add GUI for model once loaded
  const modelFolder = gui.addFolder("Model Controls");
  modelFolder.add(plane.position, "x", -100, 100, 0.01).name("Pos X");
  modelFolder.add(plane.position, "y", -100, 100, 0.01).name("Pos Y");
  modelFolder.add(plane.position, "z", -100, 100, 0.01).name("Pos Z");

  modelFolder.add(plane.rotation, "x", -Math.PI, Math.PI, 0.01).name("Rot X");
  modelFolder.add(plane.rotation, "y", -Math.PI, Math.PI, 0.01).name("Rot Y");
  modelFolder.add(plane.rotation, "z", -Math.PI, Math.PI, 0.01).name("Rot Z");

  modelFolder.add(plane.scale, "x", 0, 5, 0.01).name("Scale X");
  modelFolder.add(plane.scale, "y", 0, 5, 0.01).name("Scale Y");
  modelFolder.add(plane.scale, "z", 0, 5, 0.01).name("Scale Z");

  const mat = plane.children[0].material;
  const matFolder = gui.addFolder("Material");
  matFolder.add(mat, "metalness", 0, 100, 0.01);
  matFolder.add(mat, "roughness", 0, 100, 0.01);
  matFolder
    .addColor({ color: mat.color.getHex() }, "color")
    .name("Base Color")
    .onChange((val) => mat.color.set(val));

  gsap.fromTo(
    plane.position,
    { x: -5, y: -10, z: 0 },
    {
      scrollTrigger: {
        trigger: "#two",
        start: "top bottom",
        end: "top top",
        scrub: 2.5,
      },
      x: 44,
      y: -19,
      z: 0,
      ease: "none",
    }
  );

  // gsap.fromTo(
  //   plane.rotation,
  //   { x: 0.61, y: 2.77, z: 0.22 },
  //   {
  //     scrollTrigger: {
  //       trigger: "#two",
  //       start: "top bottom",
  //       end: "top top",
  //       scrub: 2.5,
  //     },
  //     x: Math.PI * -5,
  //     y: Math.PI * -10,
  //     z: 0,
  //     ease: "none",
  //   }
  // );

  gsap.fromTo(
    plane.scale,
    { x: 1.5, y: 1.5, z: 1.5 },
    {
      scrollTrigger: {
        trigger: "#two",
        start: "top bottom",
        end: "top top",
        scrub: 2.5,
      },
      x: 0.5,
      y: 0.5,
      z: 0.5,
      ease: "none",
    }
  );
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
