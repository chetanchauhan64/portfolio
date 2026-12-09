import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";
import { featuredProjects } from "../data/projects";
import WorkImage from "./WorkImage";
import "./styles/Work.css";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const flexRef = useRef<HTMLDivElement | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const handlePauseRequest = useCallback((projectId: string) => {
    setActiveVideoId((prev) => (prev === projectId ? null : prev));
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const containerEl = containerRef.current;
    const flexEl = flexRef.current;
    if (!sectionEl || !containerEl || !flexEl) return;

    let workTween: gsap.core.Tween | null = null;
    let isDisposed = false;
    let isSyncing = false;
    let isStRefreshing = false;
    let layoutTimer: ReturnType<typeof setTimeout> | undefined;
    let upstreamTimer: ReturnType<typeof setTimeout> | undefined;

    const onRefreshInit = () => {
      isStRefreshing = true;
    };
    const onRefreshEnd = () => {
      isStRefreshing = false;
    };
    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
    ScrollTrigger.addEventListener("refresh", onRefreshEnd);

    const getUpstreamHeight = () => {
      const upstreamSelectors = ["#landingDiv", "#about", "#what-i-do"];
      return upstreamSelectors.reduce((total, selector) => {
        const el = document.querySelector<HTMLElement>(selector);
        return total + (el ? el.offsetHeight : 0);
      }, 0);
    };

    let lastContainerW = Math.round(containerEl.clientWidth);
    let lastContainerH = Math.round(containerEl.offsetHeight);
    let lastFlexScrollW = Math.round(flexEl.scrollWidth);
    let lastUpstreamH = getUpstreamHeight();
    let lastWindowW = window.innerWidth;
    let lastWindowH = window.innerHeight;

    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroyWorkPin = () => {
      workTween?.scrollTrigger?.kill(true);
      workTween?.kill();
      workTween = null;
      ScrollTrigger.getById("work")?.kill(true);
      gsap.set(sectionEl, {
        clearProps:
          "height,maxHeight,width,maxWidth,top,left,margin,padding,position,transform",
      });
      gsap.set(flexEl, { clearProps: "x,transform" });
    };

    const notifyLayoutSync = () => {
      window.dispatchEvent(new CustomEvent("portfolio:work-layout-sync"));
    };

    const applyWorkLayout = (notifyAfterSync: boolean) => {
      if (isDisposed || isSyncing) return;
      isSyncing = true;

      try {
        const canTryHorizontal =
          window.innerWidth >= 1025 &&
          window.innerHeight >= 680 &&
          !motionMedia.matches;

        destroyWorkPin();

        let shouldPin = false;
        let scrollDistance = 0;

        if (canTryHorizontal) {
          sectionEl.classList.remove("work-section--stack");
          const cs = getComputedStyle(sectionEl);
          const padTop = parseFloat(cs.paddingTop) || 0;
          const padBottom = parseFloat(cs.paddingBottom) || 0;
          const neededHeight = padTop + containerEl.offsetHeight + padBottom;
          scrollDistance = Math.max(
            0,
            flexEl.scrollWidth - containerEl.clientWidth
          );

          if (neededHeight <= window.innerHeight + 4 && scrollDistance > 8) {
            shouldPin = true;
          } else {
            sectionEl.classList.add("work-section--stack");
          }
        } else {
          sectionEl.classList.add("work-section--stack");
        }

        if (shouldPin) {
          const getScrollDistance = () =>
            Math.max(0, flexEl.scrollWidth - containerEl.clientWidth);

          workTween = gsap.to(flexEl, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              id: "work",
              trigger: sectionEl,
              start: "top top",
              end: () => `+=${getScrollDistance()}`,
              scrub: true,
              pin: true,
              pinSpacing: true,
              invalidateOnRefresh: true,
              refreshPriority: 2,
            },
          });
        }

        lastContainerW = Math.round(containerEl.clientWidth);
        lastContainerH = Math.round(containerEl.offsetHeight);
        lastFlexScrollW = Math.round(flexEl.scrollWidth);
        lastUpstreamH = getUpstreamHeight();
        lastWindowW = window.innerWidth;
        lastWindowH = window.innerHeight;

        if (notifyAfterSync) {
          notifyLayoutSync();
        }
      } finally {
        isSyncing = false;
      }
    };

    applyWorkLayout(false);
    const mountRafId = requestAnimationFrame(() => {
      if (isDisposed || isStRefreshing) return;
      const changed =
        Math.abs(containerEl.offsetHeight - lastContainerH) > 1 ||
        Math.abs(flexEl.scrollWidth - lastFlexScrollW) > 1 ||
        sectionEl.classList.contains("work-section--stack");
      if (changed) {
        applyWorkLayout(false);
      }
    });

    const scheduleFullSync = (delay = 120) => {
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => {
        if (isDisposed) return;
        if (isStRefreshing) {
          scheduleFullSync(80);
          return;
        }
        applyWorkLayout(true);
      }, delay);
    };

    const scheduleUpstreamRefresh = () => {
      if (!ScrollTrigger.getById("work")) return;
      clearTimeout(upstreamTimer);
      upstreamTimer = setTimeout(() => {
        if (!isDisposed && !isStRefreshing && ScrollTrigger.getById("work")) {
          lastUpstreamH = getUpstreamHeight();
          notifyLayoutSync();
        }
      }, 360);
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (isDisposed || isSyncing) return;

        const curW = Math.round(containerEl.clientWidth);
        const curH = Math.round(containerEl.offsetHeight);
        const curFlexW = Math.round(flexEl.scrollWidth);
        const curUpstreamH = getUpstreamHeight();

        const workDimensionsChanged =
          Math.abs(curW - lastContainerW) > 1 ||
          Math.abs(curH - lastContainerH) > 1 ||
          Math.abs(curFlexW - lastFlexScrollW) > 1;
        const upstreamChanged = Math.abs(curUpstreamH - lastUpstreamH) > 2;

        if (isStRefreshing) {
          if (workDimensionsChanged) {
            scheduleFullSync(120);
          } else if (upstreamChanged) {
            scheduleUpstreamRefresh();
          }
          return;
        }

        if (workDimensionsChanged) {
          scheduleFullSync(120);
        } else if (upstreamChanged) {
          scheduleUpstreamRefresh();
        }
      });

      resizeObserver.observe(containerEl);
      resizeObserver.observe(flexEl);
      ["#landingDiv", "#about", "#what-i-do"].forEach((selector) => {
        const el = document.querySelector<HTMLElement>(selector);
        if (el) resizeObserver?.observe(el);
      });
    }

    const onWindowResize = () => {
      if (isDisposed) return;
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => {
        if (!isDisposed) {
          // MainContainer rebuilds transitions & refreshes ScrollTrigger at 220ms
          applyWorkLayout(false);
        }
      }, 120);
    };

    const onMotionChange = () => {
      scheduleFullSync(40);
    };

    const onFontsLoaded = () => {
      if (!isDisposed) scheduleFullSync(40);
    };

    const onWindowLoad = () => {
      if (!isDisposed) scheduleFullSync(40);
    };

    const onVisibilityChange = () => {
      if (document.hidden || isDisposed) return;
      if (
        window.innerWidth !== lastWindowW ||
        window.innerHeight !== lastWindowH
      ) {
        scheduleFullSync(80);
      }
    };

    if (typeof document.fonts !== "undefined") {
      document.fonts.ready.then(onFontsLoaded);
      document.fonts.addEventListener("loadingdone", onFontsLoaded);
    }

    window.addEventListener("resize", onWindowResize, { passive: true });
    window.addEventListener("load", onWindowLoad);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionMedia.addEventListener("change", onMotionChange);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(mountRafId);
      clearTimeout(layoutTimer);
      clearTimeout(upstreamTimer);
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      ScrollTrigger.removeEventListener("refresh", onRefreshEnd);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("load", onWindowLoad);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionMedia.removeEventListener("change", onMotionChange);
      if (typeof document.fonts !== "undefined") {
        document.fonts.removeEventListener("loadingdone", onFontsLoaded);
      }
      destroyWorkPin();
      sectionEl.classList.remove("work-section--stack");
    };
  }, []);

  return (
    <section
      className="work-section"
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
    >
      <div className="work-container section-container" ref={containerRef}>
        <div className="work-heading-row">
          <h2 id="work-heading">
            My <span>Work</span>
          </h2>
          <p className="work-subtitle">
            Selected full-stack, Web3, and frontend projects ({featuredProjects.length})
          </p>
        </div>

        <div className="work-flex" ref={flexRef}>
          {featuredProjects.map((project) => (
            <article className="work-box" key={project.id}>
              <header className="work-title">
                <span className="work-number" aria-label={`Project ${project.number}`}>
                  {project.number}
                </span>
                <div className="work-title-meta">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
              </header>

              <WorkImage
                id={project.id}
                image={project.coverImage}
                video={project.previewVideo}
                expectedCoverPath={project.expectedCoverPath}
                alt={project.coverAlt}
                liveUrl={project.liveUrl}
                title={project.title}
                projectNumber={project.number}
                isPlaying={activeVideoId === project.id}
                onPlayRequest={setActiveVideoId}
                onPauseRequest={handlePauseRequest}
              />

              <div className="work-info">
                <p className="work-desc">{project.description}</p>

                {project.contextNote && (
                  <div
                    className={`work-context-note ${
                      project.contextNote.tone === "accent"
                        ? "work-context-note--accent"
                        : ""
                    }`}
                  >
                    <span className="work-label">{project.contextNote.label}</span>
                    <p>{project.contextNote.text}</p>
                  </div>
                )}

                <ul className="work-highlights">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="work-tech-wrap" aria-label="Technology stack">
                  {project.tech.map((tech) => (
                    <span className="work-badge" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="work-actions">
                <a
                  className="work-action-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="disable"
                  aria-label={`${project.liveLabel} for ${project.title} (opens in new tab)`}
                >
                  <span>{project.liveLabel}</span>
                  <MdArrowOutward aria-hidden="true" />
                </a>

                {project.showGithub && project.githubUrl && (
                  <a
                    className="work-action-secondary"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="disable"
                    aria-label={`View GitHub repository for ${project.title} (opens in new tab)`}
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub</span>
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
