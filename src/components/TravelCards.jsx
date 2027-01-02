import { Link } from "react-router-dom";
import "./TravelCards.css";

const photos = {
  "place-shimla": "1597074866923-dc0589150358",
  "place-manali": "1609920658906-8223bd289001",
  "place-spiti": "1628782379401-4fff9cdcbbfe",
  "place-dharamshala": "1643541930842-25f95aa30ff1",
  "spiti": "1653844573020-71f77a0ccb8c",
  "shimla-manali": "1641735735000-c9719ac2740b",
  "shimla": "1779610908286-7f4e7cfc6dca",
  "manali": "1773739967497-e09144a822d4",
  "dharamshala-dalhousie": "1625401586082-9a9b17bc4ce5",
  "complete-himachal": "1788237857415-3c60cb073b97",
  "kinnaur": "1607836046730-3317bd58a31b",
  "jibhi-tirthan": "1706013075801-4e777ecfe422",
  "kasol-manali": "1581791534721-e599df4417f7",
  "devi-darshan": "1656670585754-5df18489f838",
  "dalhousie": "1647264815094-4b8ca7391247",
  "custom": "1657894736581-ccc35d62d9e2",
  "kasol": "1500534623283-312aade485b7",
  "chamba": "1519681393784-d120267933ba",
  // Bir Billing landing site, https://unsplash.com/photos/AEIilTL1HIo
  "bir-billing": "1769963607930-2a693d930e17"
};

function Pin() {
  return <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
    <circle cx="12" cy="10" r="2.8"/>
  </svg>;
}

function CardPhoto({ photo, children }) {
  const openHand = photo === "chandigarh";
  const id = photos[photo];
  const url = "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=";
  return (
    <div className="travel-media">
      <img alt={openHand ? "Open Hand Monument against a blue sky" : ""} loading="lazy" decoding="async"
        style={openHand ? { objectPosition: "50% 12%" } : photo === "bir-billing" ? { objectPosition: "50% 95%" } : undefined}
        src={openHand ? "/chandigarh-open-hand.jpg" : id ? url + "900&h=600" : photo}
        srcSet={id ? url + "600&h=400 600w, " + url + "900&h=600 900w" : undefined}
        sizes={id ? "(max-width: 760px) 86vw, (max-width: 1050px) 43vw, 29vw" : undefined}
        onError={({ currentTarget }) => {
          // Keep the card layout and its label if the remote photo fails.
          currentTarget.hidden = true;
        }}
      />
      {children && <span className="travel-chip">{children}</span>}
    </div>
  );
}

export function TourCard({ slug, name, duration, route, showPrice = false }) {
  const custom = slug === "custom";
  return (
    <article className="travel-card">
      <CardPhoto photo={slug}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="16" rx="3"/>
          <path d="M7 3v5m10-5v5M3 11h18"/>
        </svg>
        {duration}
      </CardPhoto>
      <div className="travel-body">
        <h3>{name}</h3>
        <p className="travel-meta"><Pin/>{route}</p>
        {showPrice && <p className="travel-price">Price on request</p>}
        <div className="travel-actions">
          <Link to={custom ? "/plan-your-trip" : "/packages/" + slug}
            aria-label={custom ? "Plan my trip" : "View itinerary for " + name}>
            {custom ? "Plan my trip" : "Itinerary"} <span aria-hidden="true">→</span>
          </Link>
          <Link className="travel-primary" aria-label={"Get a quote for " + name}
            to={"/plan-your-trip?destination=" + encodeURIComponent(name)}>Get a quote</Link>
        </div>
      </div>
    </article>
  );
}

export function DestinationCard({ slug, name, subtitle, description }) {
  const photo = photos["place-" + slug] ? "place-" + slug : slug;
  const card = (
    <Link className="travel-card travel-place" to={"/destinations/" + slug}>
      <CardPhoto photo={photo}/>
      <div className="travel-body">
        <div className="travel-place-heading">
          <div>
            <h3>{name}</h3>
            <p className="travel-meta"><Pin/>{subtitle}</p>
          </div>
          <span className="travel-open" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></svg>
          </span>
        </div>
        {description && <p className="travel-description">{description}</p>}
      </div>
    </Link>
  );

  if (slug !== "chandigarh") return card;
  return (
    <figure id="chandigarh" className="travel-credited">
      {card}
      <figcaption>
        <span>
          <a href="https://commons.wikimedia.org/wiki/File:Open_Hand_Monument,_Chandigarh.jpeg"
            target="_blank" rel="noopener noreferrer" title="Open Hand Monument, Chandigarh · Photo cropped to fit the card">© Anamdas</a>
          {" · "}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/"
            target="_blank" rel="noopener noreferrer" aria-label="Photo licence CC BY-SA 3.0">CC BY-SA 3.0</a>
        </span>
      </figcaption>
    </figure>
  );
}

export function SightCard({ place, number }) {
  return (
    <article className="travel-card">
      <CardPhoto photo={place.image}>{String(number).padStart(2, "0")}</CardPhoto>
      <div className="travel-body">
        <h3>{place.name}</h3>
        <p>{place.description}</p>
      </div>
    </article>
  );
}
