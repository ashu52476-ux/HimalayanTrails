import { useEffect, useRef, useState } from "react";

export default function HeroVideo({ className, src, respectReducedMotion = false }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() =>
    respectReducedMotion && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (!respectReducedMotion) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = event => setReduceMotion(event.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, [respectReducedMotion]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Set the properties before every autoplay attempt for mobile browsers.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    let visible = true;
    let active = true;
    const sync = () => {
      if (!active) return;
      if (visible && !document.hidden && !reduceMotion) {
        if (video.paused) video.play().catch(() => {
          // A browser or device power policy may refuse autoplay.
        });
      } else {
        video.pause();
      }
    };
    const observer = typeof IntersectionObserver === "function"
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        })
      : null;
    observer?.observe(video);
    video.addEventListener("canplay", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      active = false;
      observer?.disconnect();
      video.removeEventListener("canplay", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src, reduceMotion]);

  return (
    <video preload="auto" ref={ref} className={className} autoPlay={!reduceMotion} muted loop playsInline
      aria-hidden="true" data-started={started}
      onPlaying={() => setStarted(true)} onError={() => setStarted(false)}
      onEmptied={() => setStarted(false)}>
      <source src={src} type="video/mp4" />
    </video>
  );
}
