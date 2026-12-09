import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import Contact from "./Contact";
import Cursor from "./Cursor";
import EducationSection from "./EducationSection";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import Experience from "./Experience";
import WhyHireMe from "./WhyHireMe";
import TechnicalSkills from "./TechnicalSkills";
import setSplitText from "./utils/splitText";
import { setSectionTransitions } from "./utils/GsapScroll";
import { scrollToInitialSection } from "./utils/scrollSmoother";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    setSplitText();
    let cleanupTransitions = setSectionTransitions();

    const initialHash = window.location.hash;
    const initialScroll = initialHash
      ? requestAnimationFrame(() => {
          if (window.location.hash === initialHash) {
            scrollToInitialSection(initialHash);
          }
        })
      : undefined;

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let syncTimer: ReturnType<typeof setTimeout> | undefined;

    const rebuildTransitions = () => {
      cleanupTransitions();
      cleanupTransitions = setSectionTransitions();
    };

    const onWorkLayoutSync = () => {
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        rebuildTransitions();
      }, 30);
    };

    const resizeHandler = () => {
      const desktop = window.innerWidth > 1024;
      setIsDesktopView((prev) => (prev === desktop ? prev : desktop));
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setSplitText();
        rebuildTransitions();
      }, 220);
    };

    window.addEventListener("portfolio:work-layout-sync", onWorkLayoutSync);
    window.addEventListener("resize", resizeHandler, { passive: true });
    return () => {
      if (initialScroll !== undefined) cancelAnimationFrame(initialScroll);
      clearTimeout(resizeTimer);
      clearTimeout(syncTimer);
      window.removeEventListener(
        "portfolio:work-layout-sync",
        onWorkLayoutSync
      );
      window.removeEventListener("resize", resizeHandler);
      cleanupTransitions();
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar isDesktopView={isDesktopView} />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Work />
            <TechnicalSkills />
            <Experience />
            <EducationSection />
            <WhyHireMe />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
