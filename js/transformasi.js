// Bagian anggota 2: memilih benda, translasi, rotasi, skala
import * as THREE from 'three';

export function pasangTransformasi(scene, camera, kanvas, daftar) {
  const pilih = document.getElementById('pilih');
  daftar.forEach((b, i) => pilih.add(new Option(b.name, i)));
  const awal = daftar.map((b) => ({ p: b.position.clone(), r: b.rotation.clone(), s: b.scale.clone() }));

  const sorot = new THREE.BoxHelper(daftar[0], '#ffaa00');
  scene.add(sorot);
  const aktif = () => daftar[pilih.value];
  const segarkan = () => sorot.setFromObject(aktif());
  pilih.onchange = segarkan;

  const aksi = {
    'x-': (o) => (o.position.x -= 0.25), 'x+': (o) => (o.position.x += 0.25),
    'z-': (o) => (o.position.z -= 0.25), 'z+': (o) => (o.position.z += 0.25),
    'y-': (o) => (o.position.y -= 0.25), 'y+': (o) => (o.position.y += 0.25),
    'r-': (o) => (o.rotation.y -= Math.PI / 12), 'r+': (o) => (o.rotation.y += Math.PI / 12),
    's-': (o) => o.scale.multiplyScalar(0.9), 's+': (o) => o.scale.multiplyScalar(1.1),
  };
  document.querySelectorAll('[data-t]').forEach((btn) => {
    btn.onclick = () => { aksi[btn.dataset.t](aktif()); segarkan(); };
  });
  document.getElementById('reset').onclick = () => {
    const a = awal[pilih.value], o = aktif();
    o.position.copy(a.p); o.rotation.copy(a.r); o.scale.copy(a.s);
    segarkan();
  };

  // klik benda di layar (raycasting); geser mouse tidak dianggap klik
  const sinar = new THREE.Raycaster(), mouse = new THREE.Vector2();
  let mulai;
  kanvas.addEventListener('pointerdown', (e) => (mulai = [e.clientX, e.clientY]));
  kanvas.addEventListener('pointerup', (e) => {
    if (!mulai || Math.hypot(e.clientX - mulai[0], e.clientY - mulai[1]) > 5) return;
    mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    sinar.setFromCamera(mouse, camera);
    const kena = sinar.intersectObjects(daftar, true)[0];
    if (!kena) return;
    let o = kena.object;
    while (!daftar.includes(o)) o = o.parent;
    pilih.value = daftar.indexOf(o);
    segarkan();
  });
}
