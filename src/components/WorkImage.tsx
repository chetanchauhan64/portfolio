import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";

interface WorkImageProps {
  id: string;
  image?: string;
  video?: string;
  expectedCoverPath: string;
  alt: string;
  liveUrl: string;
  title: string;
  projectNumber: string;
  isPlaying: boolean;
  onPlayRequest: (id: string) => void;
  onPauseRequest: (id: string) => void;
}

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

const WorkImage = ({
  id,
  image,
  video,
  expectedCoverPath,
  alt,
  liveUrl,
  title,
  projectNumber,
  isPlaying,
  onPlayRequest,
  onPauseRequest,
}: WorkImageProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [hasImageError, setHasImageError] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [hasRequestedVideo, setHasRequestedVideo] = useState(false);
  const [isFrameReady, setIsFrameReady] = useState(false);

  const [isTouchUI, setIsTouchUI] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(hover: none), (pointer: coarse)").matches
      : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const touchMedia = window.matchMedia("(hover: none), (pointer: coarse)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncTouch = () => setIsTouchUI(touchMedia.matches);
    const syncMotion = () => setPrefersReducedMotion(motionMedia.matches);

    touchMedia.addEventListener("change", syncTouch);
    motionMedia.addEventListener("change", syncMotion);

    return () => {
      touchMedia.removeEventListener("change", syncTouch);
      motionMedia.removeEventListener("change", syncMotion);
    };
  }, []);

  const canPlayVideo = Boolean(video) && !hasVideoError && !prefersReducedMotion;
  const isVideoVisible = isPlaying && canPlayVideo && isFrameReady;
  const showImage = Boolean(image) && !hasImageError;
  const hostname = getHostname(liveUrl);

  // Sync play/pause & reset on state change
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isPlaying && canPlayVideo) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          const isAbort =
            err instanceof DOMException && err.name === "AbortError";
          if (!isAbort) {
            onPauseRequest(id);
          }
        });
      }
    } else {
      videoEl.pause();
      try {
        videoEl.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata loads
      }
      setIsFrameReady(false);
    }
  }, [id, isPlaying, canPlayVideo, onPauseRequest]);

  // Pause active video when card leaves viewport or tab becomes hidden
  useEffect(() => {
    if (!isPlaying) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        onPauseRequest(id);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    let observer: IntersectionObserver | null = null;
    const node = containerRef.current;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              onPauseRequest(id);
              break;
            }
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(node);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer?.disconnect();
    };
  }, [id, isPlaying, onPauseRequest]);

  const startPlayback = () => {
    if (!canPlayVideo) return;
    if (!hasRequestedVideo) {
      setHasRequestedVideo(true);
    }
    onPlayRequest(id);
  };

  const handleMouseEnter = () => {
    if (isTouchUI) return;
    startPlayback();
  };

  const handleMouseLeave = () => {
    if (isTouchUI) return;
    if (isPlaying) {
      onPauseRequest(id);
    }
  };

  const handleTapToggle = () => {
    if (!canPlayVideo) return;
    if (isPlaying) {
      onPauseRequest(id);
    } else {
      startPlayback();
    }
  };

  return (
    <div className="work-image">
      <div
        ref={containerRef}
        className={`work-image-in${isVideoVisible ? " is-video-active" : ""}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="work-media-frame">
          {showImage ? (
            <img
              className="work-cover-img"
              src={image}
              alt={alt}
              width={1280}
              height={648}
              loading="eager"
              decoding="async"
              onError={() => setHasImageError(true)}
            />
          ) : (
            <div className="work-media-pending" aria-hidden="true">
              <div className="work-media-topbar">
                <span className="work-media-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="work-media-host">{hostname}</span>
              </div>
              <div className="work-media-body">
                <span className="work-media-index">{projectNumber}</span>
                <span className="work-media-status">
                  Live preview available — cover asset missing
                </span>
                <code className="work-media-path">{expectedCoverPath}</code>
              </div>
            </div>
          )}

          {hasRequestedVideo && canPlayVideo && (
            <video
              ref={videoRef}
              className="work-preview-video"
              src={video}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              aria-hidden="true"
              onPlaying={() => setIsFrameReady(true)}
              onError={() => {
                setHasVideoError(true);
                onPauseRequest(id);
              }}
            />
          )}
        </div>

        {isTouchUI && canPlayVideo ? (
          <button
            type="button"
            className="work-media-hitarea"
            aria-label={
              isPlaying
                ? `Pause ${title} preview video`
                : `Play ${title} preview video`
            }
            aria-pressed={isPlaying}
            onClick={handleTapToggle}
            data-cursor="disable"
          />
        ) : (
          <a
            className="work-media-hitarea"
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="disable"
            aria-label={`Open ${title} live website in a new tab`}
          />
        )}

        {isTouchUI && canPlayVideo && (
          <span className="work-touch-indicator" aria-hidden="true">
            {isPlaying ? (
              <>
                <LuPause size={11} />
                <span>Playing</span>
              </>
            ) : (
              <>
                <LuPlay size={11} />
                <span>Tap to preview</span>
              </>
            )}
          </span>
        )}

        <a
          className="work-link"
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="disable"
          aria-label={`Visit ${title} (${hostname}) in a new tab`}
        >
          <MdArrowOutward aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export default WorkImage;
