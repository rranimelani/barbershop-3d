// Bagian anggota 1: ruangan, objek 3D, dan tekstur
import * as THREE from 'three';

const bahan = (warna) => new THREE.MeshStandardMaterial({ color: warna, roughness: 0.7 });

function mesh(geo, mat, x, y, z, induk) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  induk.add(m);
  return m;
}
const kotak = (p, t, l, mat, x, y, z, induk) => mesh(new THREE.BoxGeometry(p, t, l), mat, x, y, z, induk);
const tabung = (ra, rb, t, mat, x, y, z, induk) => mesh(new THREE.CylinderGeometry(ra, rb, t, 16), mat, x, y, z, induk);

// tekstur lantai kayu digambar lewat canvas
function teksturKayu() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#8a5a33' : '#9b683d';
    g.fillRect(0, i * 32, 256, 32);
    g.fillStyle = '#5c3a20';
    g.fillRect(0, i * 32, 256, 2);
    g.fillRect((i * 97) % 256, i * 32, 2, 32);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

export function buatRuangan(scene) {
  const lantai = mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: teksturKayu() }), 0, 0, 0, scene);
  lantai.rotation.x = -Math.PI / 2;
  const dinding = bahan('#d9d4c7');
  kotak(12, 5, 0.2, dinding, 0, 2.5, -6.1, scene);
  kotak(0.2, 5, 12, dinding, -6.1, 2.5, 0, scene);
  kotak(0.2, 5, 12, dinding, 6.1, 2.5, 0, scene);
}

export function buatBenda(scene) {
  const kayu = bahan('#6b4226'), gelap = bahan('#222222');
  const merah = bahan('#9b2226');
  const logam = new THREE.MeshPhongMaterial({ color: '#c9ced3', shininess: 120 });
  const daftar = [];
  const grup = (nama, x, y, z) => {
    const g = new THREE.Group();
    g.name = nama;
    g.position.set(x, y, z);
    scene.add(g);
    daftar.push(g);
    return g;
  };

  // 1 & 2. kursi cukur
  for (const [nama, x] of [['Kursi cukur 1', -2.6], ['Kursi cukur 2', 0]]) {
    const k = grup(nama, x, 0, -3);
    k.rotation.y = Math.PI;
    tabung(0.55, 0.6, 0.1, logam, 0, 0.05, 0, k);
    tabung(0.12, 0.12, 0.6, logam, 0, 0.4, 0, k);
    kotak(0.9, 0.2, 0.9, merah, 0, 0.8, 0, k);
    kotak(0.9, 1.1, 0.18, merah, 0, 1.45, -0.4, k);
    kotak(0.5, 0.25, 0.15, gelap, 0, 2.12, -0.4, k);
    for (const sisi of [-0.52, 0.52]) kotak(0.14, 0.12, 0.8, gelap, sisi, 1.15, 0, k);
    kotak(0.7, 0.08, 0.35, logam, 0, 0.35, 0.65, k);
  }

  // 3. meja cermin dan alat cukur
  const meja = grup('Meja cermin', -1.3, 0, -5.55);
  kotak(4.6, 0.12, 0.8, kayu, 0, 1.15, 0, meja);
  for (const x of [-2.2, 2.2]) kotak(0.12, 1.15, 0.7, kayu, x, 0.57, 0, meja);
  const cermin = new THREE.MeshPhongMaterial({ color: '#b8d8e8', specular: '#ffffff', shininess: 200 });
  for (const x of [-1.3, 1.3]) {
    kotak(1.5, 1.9, 0.08, gelap, x, 2.35, -0.32, meja);
    kotak(1.34, 1.74, 0.04, cermin, x, 2.35, -0.27, meja);
  }
  for (let i = 0; i < 3; i++) tabung(0.09, 0.09, 0.35, bahan(['#1d6fa5', '#e9c46a', '#2a9d8f'][i]), -0.3 + i * 0.3, 1.39, 0, meja);

  // 4. sofa tunggu
  const sofa = grup('Sofa tunggu', -5.2, 0, 0.8);
  sofa.rotation.y = Math.PI / 2;
  const kain = bahan('#264653');
  kotak(3, 0.45, 1, kain, 0, 0.4, 0, sofa);
  kotak(3, 0.9, 0.25, kain, 0, 1, -0.4, sofa);
  for (const x of [-1.6, 1.6]) kotak(0.22, 0.8, 1, kain, x, 0.55, 0, sofa);

  // 5. tiang barber
  const tiang = grup('Tiang barber', 5.3, 0, -4.8);
  tabung(0.3, 0.35, 0.2, logam, 0, 0.1, 0, tiang);
  tabung(0.08, 0.08, 1, logam, 0, 0.7, 0, tiang);
  for (let i = 0; i < 9; i++) tabung(0.22, 0.22, 0.15, bahan(['#c1121f', '#ffffff', '#1d4e89'][i % 3]), 0, 1.25 + i * 0.15, 0, tiang);
  mesh(new THREE.SphereGeometry(0.22, 16, 12), logam, 0, 2.65, 0, tiang);

  // 6. lampu gantung (titik cahayanya ikut bergerak bersama lampu)
  const lampu = grup('Lampu gantung', 0, 3.8, -0.5);
  tabung(0.02, 0.02, 1.2, gelap, 0, 0.7, 0, lampu);
  mesh(new THREE.ConeGeometry(0.55, 0.45, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#222222', side: THREE.DoubleSide }), 0, 0.1, 0, lampu);
  const bohlam = mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshStandardMaterial({ color: '#fff2c4', emissive: '#ffcc66' }), 0, -0.1, 0, lampu);
  bohlam.castShadow = false;
  const titik = new THREE.PointLight('#ffc877', 4, 12, 1.5);
  titik.position.y = -0.3;
  lampu.add(titik);

  // 7. bingkai foto anggota kelompok (assets/foto.jpg)
  const foto = grup('Foto kelompok', 3, 3, -5.9);
  kotak(3.08, 1.82, 0.1, gelap, 0, 0, 0, foto);
  const matFoto = new THREE.MeshStandardMaterial({ color: '#888888' });
  mesh(new THREE.PlaneGeometry(2.88, 1.62), matFoto, 0, 0, 0.06, foto);
  new THREE.TextureLoader().load('assets/foto.jpg', (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    matFoto.map = t;
    matFoto.color.set('#ffffff');
    matFoto.needsUpdate = true;
  });

  return { daftar, titik, bohlam };
}
