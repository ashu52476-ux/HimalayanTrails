import { useEffect, useRef } from "react";

export default function HeroVideo({ className, src }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = true;
    let active = true;
    const sync = () => {
      if (!active) return;
      if (visible && !document.hidden) {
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
  }, [src]);

  const poster = src === "/videos/hero.mp4" ? "/spiti-jpg.webp" : undefined;
  return (
    <video poster={poster} preload="auto" ref={ref} className={className} autoPlay muted loop playsInline aria-hidden="true">
      <source src={src} type="video/mp4" />
    </video>
  );
}
