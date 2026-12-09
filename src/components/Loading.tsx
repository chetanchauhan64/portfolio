import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { useLoading } from "../context/LoadingContext";
import "./styles/Loading.css";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent < 100) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const step1Delay = prefersReducedMotion ? 0 : 120;
    const step2Delay = prefersReducedMotion ? 0 : 240;

    let innerTimer: ReturnType<typeof setTimeout> | undefined;
    const outerTimer = setTimeout(() => {
      setLoaded(true);
      innerTimer = setTimeout(() => {
        setIsLoaded(true);
      }, step2Delay);
    }, step1Delay);

    return () => {
      clearTimeout(outerTimer);
      clearTimeout(innerTimer);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    import("./utils/initialFX").then((module) => {
      if (cancelled) return;
      setClicked(true);
      exitTimer = setTimeout(
        () => {
          if (cancelled) return;
          module.initialFX?.();
          setIsLoading(false);
        },
        prefersReducedMotion ? 0 : 420
      );
    });

    return () => {
      cancelled = true;
      clearTimeout(exitTimer);
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <div aria-busy="true" aria-label="Loading portfolio">
      <div className="loading-header">
        <a href="#landingDiv" className="loader-title" data-cursor="disable">
          CC
        </a>
        <div className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {Array.from({ length: 27 }).map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee" aria-hidden="true">
          <Marquee play={!clicked}>
            <span>Chetan Chauhan</span>
            <span>Software Development Engineer</span>
            <span>Java Backend &amp; Full Stack</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
