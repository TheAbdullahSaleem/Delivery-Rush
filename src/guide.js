// One pointer above the vehicle that always aims straight at the destination.
import * as THREE from 'three';
import { damp, wrapAngle } from './util.js';

/** `layer` limits the arrow to cameras that enable that layer (split screen). */
export function createGuide(scene, layer = 0) {
  // A notched navigation arrow, drawn pointing +Y and laid flat to point +Z
  const outline = new THREE.Shape(
    [[0, 1.15], [0.95, -0.75], [0, -0.3], [-0.95, -0.75]].map(([x, y]) => new THREE.Vector2(x, y)),
  );
  const body = new THREE.ExtrudeGeometry(outline, {
    depth: 0.22, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 2,
  }).translate(0, 0, -0.11).rotateX(Math.PI / 2);
  const face = new THREE.MeshLambertMaterial();
  const arrow = new THREE.Mesh(body, face);
  // A dark rim keeps it visible against bright sky and pale pavement
  const rim = new THREE.Mesh(body, new THREE.MeshBasicMaterial({ color: 0x14202e, side: THREE.BackSide }));
  rim.scale.set(1.14, 1.5, 1.14);
  arrow.add(rim);
  const yaw = new THREE.Group();
  yaw.add(arrow);
  const tilt = new THREE.Group();
  tilt.add(yaw);
  tilt.visible = false;
  scene.add(tilt);
  if (layer) tilt.traverse((o) => o.layers.set(layer));

  let heading = 0;

  return {
    hide() {
      tilt.visible = false;
    },

    /** World direction the arrow is currently pointing (radians). */
    get heading() {
      return heading;
    },

    update(dt, { player, target, tint, cameraHeading, topDown, time }) {
      if (!target || target.distance < 7) {
        tilt.visible = false;
        return;
      }
      const wanted = Math.atan2(target.spot.x - player.x, target.spot.z - player.z);
      // Jump straight there when it first appears, then turn smoothly
      heading = tilt.visible ? wrapAngle(heading + wrapAngle(wanted - heading) * damp(14, dt)) : wanted;
      tilt.visible = true;
      const height = Math.max(4.2, player.vehicle.length * 0.55 + 2.4);
      tilt.position.set(player.x, height + Math.sin(time * 3) * 0.08, player.z);
      // Tip the face toward the camera so the shape reads from behind
      tilt.rotation.set(topDown ? 0 : -0.5, cameraHeading, 0, 'YXZ');
      yaw.rotation.y = heading - cameraHeading;
      arrow.scale.setScalar(topDown ? 1.6 : 0.62);
      face.color.setHex(tint);
      face.emissive.setHex(tint).multiplyScalar(0.25);
    },
  };
}
