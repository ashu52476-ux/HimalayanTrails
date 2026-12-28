import { useEffect, useRef, useState } from "react";

export default function HeroVideo({ className, src, showControls = false }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(() =>
    showControls && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = true;
    let active = true;
    const sync = () => {
      if (!active) return;
      if (visible && !document.hidden && !userPaused) {
        video.play().catch(() => {});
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
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      active = false;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src, userPaused]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (userPaused || video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <>
      <video preload="auto" ref={ref} className={className} autoPlay={!userPaused} muted loop playsInline
        aria-hidden="true" data-started={started}
        onPlaying={() => { setStarted(true); setPlaying(true); }} onPause={() => setPlaying(false)}
        onError={() => { setStarted(false); setPlaying(false); }}
        onEmptied={() => setStarted(false)}>
        <source src={src} type="video/mp4" />
      </video>
      {showControls && <button type="button" className="hero-video-control"
        aria-label={playing ? "Pause background video" : "Play background video"}
        onClick={toggle}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {!playing ? <path d="M8 4l14 8-14 8z"/> : <path d="M7 4h4v16H7zm7 0h4v16h-4z"/>}
        </svg>
      </button>}
    </>
  );
}
