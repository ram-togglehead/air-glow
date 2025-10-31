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
// const ambientLight = new THREE.AmbientLight(0xffffff, 0.3); // Environment Brightness = 1
// scene.add(ambientLight);

// const dirLight = new THREE.DirectionalLight(0xffffff, 3); // Intensity = 3
// dirLight.position.set(10, 10, 10);
// dirLight.castShadow = true;
// dirLight.shadow.bias = -0.005; // Shadow Bias = 0.005
// scene.add(dirLight);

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

  // gsap.set(plane.scale, { x: 1, y: 1, z: 1 });
  // gsap.set(plane.position, { x: -200, y: 0, z: 0 });
  gsap.set(plane.rotation, { x: 0.2, y: 0, z: 0 });

  // gsap.to(plane.position, {
  //   x: 0,
  //   y: 0,
  //   duration: 2,
  //   ease: "power2.out",
  // });

  // gsap.fromTo(
  //   plane.position,
  //   { x: -200, y: 0, z: 0 },
  //   {
  //     x: 0,
  //     y: 0,
  //     duration: 2,
  //     ease: "power2.out",
  //   }
  // );

  // gsap.fromTo(
  //   plane.position,
  //   { x: 0, y: 0 },
  //   {
  //     scrollTrigger: {
  //       trigger: "#one",
  //       start: "bottom 95%",
  //       end: "bottom 80%",
  //       scrub: 2.5,
  //       // markers: true,
  //     },
  //     x: 200,
  //     ease: "none",
  //   }
  // );

  // gsap.fromTo(
  //   plane.rotation,
  //   { x: 0, y: 3, z: -0.1 },
  //   {
  //     scrollTrigger: {
  //       trigger: "#two",
  //       start: "top center",
  //       end: "bottom bottom",
  //       scrub: 2.5,
  //     },
  //     y: 6,
  //     ease: "none",
  //   }
  // );

  // gsap.fromTo(
  //   plane.position,
  //   { x: 200 },
  //   {
  //     scrollTrigger: {
  //       trigger: "#two",
  //       start: "top center",
  //       end: "bottom bottom",
  //       scrub: 2.5,
  //       // markers: true,
  //     },
  //     x: 0,
  //     ease: "none",
  //   }
  // );

  // gsap.to(plane.position, {
  //   scrollTrigger: {
  //     trigger: "#one",
  //     start: "bottom 80%",
  //     end: "bottom top",
  //     scrub: true,
  //     markers: true, // 🔴 remove later
  //   },
  //   x: 0,
  //   // y: -1,
  //   // z: -2,
  //   ease: "none",
  // });

  // gsap.to(plane.scale, {
  //   scrollTrigger: {
  //     trigger: "#two",
  //     start: "top center",
  //     end: "top top",
  //     scrub: true,
  //   },
  //   x: 0.5,
  //   y: 0.5,
  //   z: 0.5,
  //   ease: "none",
  // });

  // gsap.to(plane.rotation, {
  //   scrollTrigger: {
  //     trigger: "#two",
  //     start: "top center",
  //     end: "top top",
  //     scrub: 2.5,
  //   },
  //   x: 0.5,
  //   y: 0.5,
  //   z: 0.5,
  //   ease: "none",
  // });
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
