import { MouseEvent, useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuChevronDown, LuMail } from "react-icons/lu";
import { contactConfig } from "../data/contact";
import { DEFAULT_WHAT_I_DO_ID, whatIDoServices } from "../data/whatIDo";
import { getSmootherInstance } from "./utils/scrollSmoother";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  const [activeId, setActiveId] = useState<string>(DEFAULT_WHAT_I_DO_ID);
  const boxRightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const syncStableDesktopHeight = () => {
      const boxRight = boxRightRef.current;
      if (!boxRight) return;

      if (window.innerWidth <= 1024) {
        boxRight.style.minHeight = "";
        return;
      }

      const triggers =
        boxRight.querySelectorAll<HTMLElement>(".what-card-trigger");
      const contentBlocks =
        boxRight.querySelectorAll<HTMLElement>(".what-content-in");

      let triggersHeight = 4;
      triggers.forEach((el) => {
        triggersHeight += Math.ceil(el.getBoundingClientRect().height) + 1;
      });

      let maxPanelHeight = 0;
      contentBlocks.forEach((el) => {
        const panelHeight = Math.ceil(el.getBoundingClientRect().height);
        if (panelHeight > maxPanelHeight) {
          maxPanelHeight = panelHeight;
        }
      });

      if (maxPanelHeight > 0) {
        boxRight.style.minHeight = `${Math.ceil(triggersHeight + maxPanelHeight)}px`;
      }
    };

    syncStableDesktopHeight();
    const rafId = requestAnimationFrame(syncStableDesktopHeight);

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncStableDesktopHeight, 80);
    };

    window.addEventListener("resize", onResize, { passive: true });
    if (typeof document.fonts !== "undefined") {
      document.fonts.ready.then(syncStableDesktopHeight);
      document.fonts.addEventListener("loadingdone", syncStableDesktopHeight);
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      if (typeof document.fonts !== "undefined") {
        document.fonts.removeEventListener(
          "loadingdone",
          syncStableDesktopHeight
        );
      }
    };
  }, []);

  const handleToggle = (id: string) => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  const handleNavigateToContact = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoother = getSmootherInstance();
    if (window.innerWidth > 1024 && smoother) {
      e.preventDefault();
      smoother.scrollTo(href, !prefersReducedMotion, "top top");
      return;
    }

    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      className="whatIDO"
      id="what-i-do"
      aria-labelledby="whatido-heading"
    >
      <div className="what-box what-title-col">
        <h2 id="whatido-heading" className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      <div className="what-character-spacer" aria-hidden="true" />

      <div className="what-box what-box-right" ref={boxRightRef}>
        <div className="what-box-in" role="presentation">
          {whatIDoServices.map((service) => {
            const Icon = service.icon;
            const isExpanded = activeId === service.id;
            const triggerId = `what-trigger-${service.id}`;
            const panelId = `what-panel-${service.id}`;
            const items = service.technologies ?? service.services ?? [];

            return (
              <div
                key={service.id}
                className={`what-content${
                  isExpanded ? " what-content-active" : ""
                }`}
              >
                <div className="what-corner" aria-hidden="true" />

                <button
                  type="button"
                  id={triggerId}
                  className="what-card-trigger"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => handleToggle(service.id)}
                  data-cursor="disable"
                >
                  <div className="what-trigger-left">
                    <span className="what-service-icon-box" aria-hidden="true">
                      <Icon className="what-service-icon" />
                    </span>
                    <div className="what-heading-group">
                      <div className="what-heading-top">
                        <h3>{service.title}</h3>
                        {service.availability && (
                          <span className="what-availability-badge">
                            <span
                              className="what-availability-dot"
                              aria-hidden="true"
                            />
                            {service.availability}
                          </span>
                        )}
                      </div>
                      <p className="what-subtitle">{service.subtitle}</p>
                    </div>
                  </div>
                  <span className="what-arrow" aria-hidden="true">
                    <LuChevronDown className="what-chevron-icon" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isExpanded}
                  className="what-panel"
                >
                  <div className="what-panel-inner">
                    <div className="what-content-in">
                      <p className="what-desc">{service.shortDescription}</p>
                      <p className="what-desc-detail">
                        {service.expandedDescription}
                      </p>

                      <h5>{service.tagsLabel}</h5>
                      <div className="what-content-flex">
                        {items.map((item) => (
                          <span className="what-tags" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>

                      {service.cta && (
                        <div className="what-cta-row">
                          <a
                            href={service.cta.targetHref}
                            onClick={(e) =>
                              handleNavigateToContact(
                                e,
                                service.cta!.targetHref
                              )
                            }
                            className="what-cta-primary"
                            data-cursor="disable"
                            tabIndex={isExpanded ? 0 : -1}
                          >
                            <span>{service.cta.primaryLabel}</span>
                            <LuArrowUpRight aria-hidden="true" />
                          </a>
                          <a
                            href={`mailto:${contactConfig.email}?subject=${encodeURIComponent(
                              "Project Inquiry — Freelance Collaboration"
                            )}`}
                            className="what-cta-secondary"
                            data-cursor="disable"
                            aria-label={`${service.cta.secondaryLabel} via email (${contactConfig.email})`}
                            tabIndex={isExpanded ? 0 : -1}
                          >
                            <LuMail aria-hidden="true" />
                            <span>{service.cta.secondaryLabel}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
