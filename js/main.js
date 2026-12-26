// Pengaturan utama: renderer, kamera, OrbitControls
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buatRuangan, buatBenda } from './objek.js';
import { pasangTransformasi } from './transformasi.js';
import { pasangCahaya } from './cahaya.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const kontrol = new OrbitControls(camera, renderer.domElement);
const pandang = (x, y, z, ty) => {
  camera.position.set(x, y, z);
  kontrol.target.set(0, ty, 0);
  kontrol.update();
};
pandang(7, 7, 11, 1.2);
document.getElementById('depan').onclick = () => pandang(0, 2.5, 13, 2.5);
document.getElementById('atas').onclick = () => pandang(0, 17, 0.01, 0);

buatRuangan(scene);
const { daftar, titik } = buatBenda(scene);
pasangTransformasi(scene, camera, renderer.domElement, daftar);
pasangCahaya(scene, titik);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
renderer.setAnimationLoop(() => renderer.render(scene, camera));
