import { useState } from "react";
import HeroVideo from "./HeroVideo";
import "./PageHero.css";
import { pagePhotos } from "./pagePhotos";

const pangi = {
  desktop: "/pangi-sunset.webp",
  mobile: "/pangi-sunset-mobile.webp",
  horizon: 30,
};

function HeroPhoto({ image }) {
  const [failed, setFailed] = useState(false);
  const source = failed ? pangi : image;
  return (
    <picture>
      <source media="(max-width: 760px)" srcSet={source.mobile}/>
      <img src={source.desktop} alt="" fetchPriority="high" decoding="async"
        style={{ "--horizon": source.horizon + "%" }}
        onError={source === pangi ? undefined : () => setFailed(true)}/>
    </picture>
  );
}

export default function PageHero({ photo, label, title, children, action }) {
  const media = pagePhotos[photo] ?? pangi;
  return (
    <section className="page-hero" data-photo={photo}>
      <HeroPhoto key={photo} image={media}/>
      {media.video && <HeroVideo key={media.video} className="page-hero-video" src={media.video} respectReducedMotion={media.respectReducedMotion}/>}
      <div className="page-hero-copy">
        <span>{label}</span>
        <h1>{title}</h1>
        <p>{children}</p>
        {action}
      </div>
    </section>
  );
}
