import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingContext";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../utils/loadingProgress";
import { cleanupCharTimeline } from "../../components/utils/GsapScroll";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();
  const [characterStatus, setCharacterStatus] = useState<
    "loading" | "ready" | "unavailable"
  >("loading");

  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    let isDisposed = false;
    let isContextLost = false;
    let hasLitCharacter = false;
    let hasRenderedPortrait = false;
    let rafId: number | null = null;
    let isTabHidden = document.hidden;
    let isCanvasInView = true;
    let loadedCharacter: THREE.Object3D | null = null;
    let hoverCleanup: (() => void) | undefined;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let debounce: ReturnType<typeof setTimeout> | undefined;

    const rect = containerEl.getBoundingClientRect();
    const width = Math.max(rect.width, 1);
    const height = Math.max(rect.height, 1);
    const scene = new THREE.Scene();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setCharacterStatus("unavailable");
      setLoading(100);
      return;
    }

    const maxDpr = window.innerWidth <= 768 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, width / height, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    const clock = new THREE.Clock();

    const light = setLighting(
      scene,
      containerEl.querySelector(".character-rim")
    );
    const progress = setProgress((value) => {
      if (!isDisposed) setLoading(value);
    });
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const onResize = () => {
      if (loadedCharacter && !isDisposed) {
        handleResize(renderer, camera, containerEl, loadedCharacter);
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      hasRenderedPortrait = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      setCharacterStatus("unavailable");
    };
    const onContextRestored = () => {
      isContextLost = false;
      checkInView();
      scheduleNextFrame();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      onContextRestored
    );

    loadCharacter()
      .then((gltf) => {
        if (!gltf || isDisposed) return;

        const animations = setAnimations(gltf);
        if (hoverDivRef.current) {
          hoverCleanup = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        loadedCharacter = gltf.scene;
        scene.add(loadedCharacter);
        onResize();
        headBone = loadedCharacter.getObjectByName("spine006") || null;
        screenLight = loadedCharacter.getObjectByName("screenlight") || null;

        progress.loaded().then(() => {
          if (isDisposed) return;
          introTimer = setTimeout(() => {
            if (isDisposed) return;
            light.turnOnLights(() => {
              hasLitCharacter = true;
            });
            animations.startIntro();
          }, 350);
        });

        window.addEventListener("resize", onResize);
      })
      .catch(() => {
        if (!isDisposed) {
          progress.clear();
          setCharacterStatus("unavailable");
        }
      });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        mouse = { x, y };
      });
    };

    const onTouchMove = (e: TouchEvent) => {
      handleTouchMove(e, (x, y) => {
        mouse = { x, y };
      });
    };

    const onTouchStart = (event: TouchEvent) => {
      const element = event.target as HTMLElement | null;
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        element?.addEventListener("touchmove", onTouchMove, { passive: true });
      }, 200);
    };

    const onTouchEnd = (event: TouchEvent) => {
      const element = event.target as HTMLElement | null;
      element?.removeEventListener("touchmove", onTouchMove);
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart, { passive: true });
      landingDiv.addEventListener("touchend", onTouchEnd, { passive: true });
    }

    const checkInView = () => {
      const box = containerEl.getBoundingClientRect();
      isCanvasInView =
        box.bottom > -40 && box.top < window.innerHeight + 40;
    };

    const scheduleNextFrame = () => {
      if (
        isDisposed ||
        isContextLost ||
        isTabHidden ||
        !isCanvasInView ||
        rafId !== null
      ) {
        return;
      }
      clock.getDelta();
      rafId = requestAnimationFrame(animate);
    };

    const animate = () => {
      rafId = null;
      if (isDisposed || isContextLost || isTabHidden) return;

      checkInView();
      if (!isCanvasInView) return;

      if (headBone && !prefersReducedMotion) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
      if (hasLitCharacter && scene.environment && !hasRenderedPortrait) {
        hasRenderedPortrait = true;
        setCharacterStatus("ready");
      }

      if (!isDisposed && !isTabHidden && isCanvasInView) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onScroll = () => {
      const wasInView = isCanvasInView;
      checkInView();
      if (!wasInView && isCanvasInView) {
        scheduleNextFrame();
      }
    };

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!isTabHidden) {
        checkInView();
        scheduleNextFrame();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    checkInView();
    scheduleNextFrame();

    return () => {
      isDisposed = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      clearTimeout(debounce);
      clearTimeout(introTimer);
      progress.clear();
      hoverCleanup?.();
      cleanupCharTimeline();
      light.dispose();

      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("mousemove", onMouseMove);
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        onContextRestored
      );

      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) {
          mesh.geometry.dispose();
        }
        if (mesh.material) {
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          mats.forEach((mat) => mat.dispose());
        }
      });
      scene.clear();
      renderer.dispose();
      if (containerEl.contains(renderer.domElement)) {
        containerEl.removeChild(renderer.domElement);
      }
    };
  }, [setLoading]);

  return (
    <div
      className={`character-container${characterStatus === "ready" ? " is-ready" : ""}`}
      aria-hidden="true"
    >
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
        {characterStatus === "unavailable" && (
          <div className="character-webgl-fallback" aria-hidden="true" />
        )}
      </div>
    </div>
  );
};

export default Scene;
