import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene, rim: HTMLElement | null) => {
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  let disposed = false;
  let lightingTimeline: gsap.core.Timeline | undefined;
  scene.environmentIntensity = 0;
  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      if (disposed) {
        texture.dispose();
        return;
      }
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: any) {
    if (!screenLight?.material) return;
    if (screenLight.material.opacity > 0.9) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }
  function turnOnLights(onComplete: () => void) {
    const isMobile = window.innerWidth <= 1024;
    lightingTimeline = gsap.timeline({
      defaults: { duration: isMobile ? 0.45 : 2, ease: "power2.inOut" },
      onComplete,
    });
    lightingTimeline
      .to(scene, { environmentIntensity: 0.64 }, 0)
      .to(directionalLight, { intensity: 1 }, 0);
    if (!isMobile && rim) {
      lightingTimeline.to(rim, { y: "55%", opacity: 1 }, 0.2);
    }
  }

  function dispose() {
    disposed = true;
    lightingTimeline?.kill();
    scene.environment?.dispose();
    scene.environment = null;
  }

  return { setPointLight, turnOnLights, dispose };
};

export default setLighting;
