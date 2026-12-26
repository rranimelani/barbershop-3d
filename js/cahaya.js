// Bagian anggota 3: pencahayaan, siang/malam, shading
import * as THREE from 'three';

export function pasangCahaya(scene, titik) {
  const ambient = new THREE.AmbientLight('#ffffff', 1);
  const matahari = new THREE.DirectionalLight('#ffffff', 2);
  matahari.position.set(4, 8, 6);
  matahari.castShadow = true;
  Object.assign(matahari.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 });
  scene.add(ambient, matahari);

  const intensitas = document.getElementById('intensitas');
  const warna = document.getElementById('warna');
  const tombol = document.getElementById('mode');
  let malam = false;

  function terapkan() {
    const k = Number(intensitas.value);
    ambient.intensity = (malam ? 0.25 : 1) * k;
    matahari.intensity = (malam ? 0.2 : 2) * k;
    titik.intensity = (malam ? 14 : 4) * k;
    ambient.color.set(warna.value);
    matahari.color.set(warna.value);
    if (malam) matahari.color.multiply(new THREE.Color('#7f9cff'));
    titik.color.set('#ffc877').multiply(new THREE.Color(warna.value));
    scene.background = new THREE.Color(malam ? '#0b1026' : '#a9d8f5');
    tombol.textContent = malam ? 'Mode siang' : 'Mode malam';
  }
  intensitas.oninput = warna.oninput = terapkan;
  tombol.onclick = () => { malam = !malam; terapkan(); };
  terapkan();

  // shading dan wireframe
  const ubah = (fn) => scene.traverse((o) => {
    if (o.isMesh) { fn(o.material); o.material.needsUpdate = true; }
  });
  let flat = false, wire = false;
  document.getElementById('flat').onclick = () => { flat = !flat; ubah((m) => (m.flatShading = flat)); };
  document.getElementById('wire').onclick = () => { wire = !wire; ubah((m) => (m.wireframe = wire)); };
}
