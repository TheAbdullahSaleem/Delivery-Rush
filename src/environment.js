// Sky, sun, fog, clouds and the day / sunset / night presets.
import * as THREE from 'three';
import { GeoBuilder } from './geo.js';
import { mulberry32, range, TAU } from './util.js';

export const PRESETS = {
  day: {
    top: 0x3d9ff0, horizon: 0xc4ecff, sun: 0xfff2d8, sunIntensity: 2.3, sunDir: [0.45, 0.82, 0.35],
    hemiSky: 0xcfe8ff, hemiGround: 0x8d7f6e, hemi: 1.45, window: 0x4c7fae, lamp: 0xf4f1e6,
    pools: 0, fog: [150, 460], cloud: 0xffffff, stars: 0,
  },
  sunset: {
    top: 0x4b4a9e, horizon: 0xffb07a, sun: 0xffa45c, sunIntensity: 2.35, sunDir: [0.78, 0.4, 0.25],
    hemiSky: 0xffc9c0, hemiGround: 0x6a527a, hemi: 1.35, window: 0xffc36b, lamp: 0xffe2a1,
    pools: 0.3, fog: [140, 440], cloud: 0xffcfc4, stars: 0,
  },
  night: {
    top: 0x0b1030, horizon: 0x35417a, sun: 0x9bb4ff, sunIntensity: 0.85, sunDir: [-0.4, 0.75, 0.4],
    hemiSky: 0x7787d8, hemiGround: 0x2b2a48, hemi: 1.05, window: 0xffd978, lamp: 0xfff0b8,
    pools: 0.85, fog: [110, 390], cloud: 0x3d477c, stars: 1,
  },
};

export function createEnvironment(scene, city) {
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.shadow.mapSize.set(2048, 2048);
  const cam = sun.shadow.camera;
  cam.left = cam.bottom = -70;
  cam.right = cam.top = 70;
  cam.near = 10;
  cam.far = 260;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.4);
  scene.add(hemi);
  scene.fog = new THREE.Fog(0xffffff, 150, 460);

  const skyUniforms = { top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() } };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(800, 24, 12),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      vertexShader: `varying vec3 vPos; void main() {
        vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 top; uniform vec3 horizon; varying vec3 vPos;
        void main() {
          float h = clamp(normalize(vPos).y * 2.2, 0.0, 1.0);
          gl_FragColor = vec4(mix(horizon, top, pow(h, 0.7)), 1.0);
          #include <colorspace_fragment>
        }`,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    }),
  );
  sky.renderOrder = -2;
  scene.add(sky);

  const rng = mulberry32(77);
  const starPos = [];
  for (let i = 0; i < 500; i++) {
    const a = rng() * TAU;
    const y = range(rng, 0.12, 1);
    const r = Math.sqrt(1 - y * y);
    starPos.push(Math.cos(a) * r * 700, y * 700, Math.sin(a) * r * 700);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false }));
  scene.add(stars);

  const cloudBuilder = new GeoBuilder();
  for (let i = 0; i < 30; i++) {
    const a = rng() * TAU;
    const r = range(rng, 90, 520);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const y = range(rng, 85, 140);
    for (let k = 0; k < 5; k++) {
      cloudBuilder.ball(x + range(rng, -14, 14), y + range(rng, -2, 3), z + range(rng, -6, 6), range(rng, 6, 13), 0xffffff, 0.55, 1);
    }
  }
  const cloudMat = new THREE.MeshLambertMaterial({ flatShading: true, emissive: 0x333338, fog: false });
  const clouds = cloudBuilder.mesh(cloudMat);
  scene.add(clouds);

  const sunDir = new THREE.Vector3();
  let current = 'day';

  const apply = (name) => {
    const p = PRESETS[name];
    current = name;
    skyUniforms.top.value.set(p.top);
    skyUniforms.horizon.value.set(p.horizon);
    scene.fog.color.set(p.horizon);
    scene.fog.near = p.fog[0];
    scene.fog.far = p.fog[1];
    sun.color.set(p.sun);
    sun.intensity = p.sunIntensity;
    sunDir.fromArray(p.sunDir).normalize();
    hemi.color.set(p.hemiSky);
    hemi.groundColor.set(p.hemiGround);
    hemi.intensity = p.hemi;
    city.materials.lit.color.set(p.window);
    city.materials.lamp.color.set(p.lamp);
    city.pools.material.opacity = p.pools;
    city.pools.visible = p.pools > 0;
    city.signMaterial.color.set(name === 'day' ? 0xe8e8e8 : 0xffffff);
    cloudMat.color.set(p.cloud);
    cloudMat.emissive.set(p.cloud).multiplyScalar(0.55);
    stars.visible = p.stars > 0;
  };
  apply('day');

  return {
    sun,
    apply,
    get preset() {
      return current;
    },
    setShadows(size) {
      sun.castShadow = size > 0;
      if (size && sun.shadow.mapSize.x !== size) {
        sun.shadow.mapSize.set(size, size);
        sun.shadow.map?.dispose();
        sun.shadow.map = null;
      }
    },
    update(time, focus, camera) {
      // Snap the shadow frustum to whole texels so edges do not shimmer
      const texel = 140 / sun.shadow.mapSize.x;
      const fx = Math.round(focus.x / texel) * texel;
      const fz = Math.round(focus.z / texel) * texel;
      sun.target.position.set(fx, 0, fz);
      sun.position.set(fx + sunDir.x * 120, sunDir.y * 120, fz + sunDir.z * 120);
      sky.position.copy(camera.position);
      stars.position.copy(camera.position);
      clouds.rotation.y = time * 0.004;
    },
  };
}
