import * as THREE from "three";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  container: HTMLDivElement,
  character: THREE.Object3D
) {
  const canvas3d = container.getBoundingClientRect();
  const width = Math.max(canvas3d.width, 1);
  const height = Math.max(canvas3d.height, 1);
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  setCharTimeline(character, camera);
  setAllTimeline();
}
