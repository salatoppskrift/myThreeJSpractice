import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
// const canvas = ;
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("canvas.threejs")
});
// document.body.appendChild(renderer.domElement);
camera.position.z = 30;
renderer.setSize(window.innerWidth, window.innerHeight);

const geometry = new THREE.BoxGeometry(...Array.from({length: 3}, () => 10));
const material = new THREE.MeshBasicMaterial({ color: "goldenrod" });
const cube = new THREE.Mesh(geometry, material);

cube.name = "William";

scene.add(cube);
renderer.render(scene, camera);

// alternativ til render.render(<...>):
// renderer.setAnimationLoop(() => {
//   cube.rotation.y += 0.005;
//   renderer.render( scene, camera );
// });


// 1:04:50