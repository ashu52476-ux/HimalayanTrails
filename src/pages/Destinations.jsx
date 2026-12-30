import PageHero from "../components/PageHero";
import { DestinationCard } from "../components/TravelCards";
import { inDestinationOrder } from "../components/destinationOrder";
import { Link } from "react-router-dom";
import { Navbar, Footer } from "../components/SiteChrome";
function Destinations() {
  const destinations = [
{ name:"Chandigarh", subtitle:"The City Beautiful", description:"Discover gardens, lakeside walks, modern architecture and the gateway to Himachal Pradesh.", slug:"chandigarh" },
{ name:"Jibhi & Tirthan Valley", subtitle:"Forest retreats", description:"Discover peaceful villages and nature trails.", slug:"jibhi-tirthan" },
{ name:"Bir Billing", subtitle:"Adventure & culture", description:"Explore mountain villages and seasonal paragliding.", slug:"bir-billing" },
    {
      name: "Shimla",
      subtitle: "The Queen of Hills",
      description:
        "Discover colonial charm, mountain views, peaceful walks and the timeless beauty of Shimla.",
    },
    {
      name: "Manali",
      subtitle: "Mountains & Adventure",
      description:
        "From rivers and forests to snow-covered peaks, experience the adventure and beauty of Manali.",
    },
    {
      name: "Spiti Valley",
      slug: "spiti",
      subtitle: "The Middle Land",
      description:
        "Journey through dramatic landscapes, ancient monasteries and the unique culture of Spiti.",
    },
    {
      name: "Dharamshala",
      subtitle: "Peace in the Himalayas",
      description:
        "Explore Tibetan culture, mountain villages, monasteries and the stunning Dhauladhar range.",
    },
    {
      name: "Dalhousie",
      subtitle: "Colonial Charm & Nature",
      description:
        "Enjoy peaceful valleys, pine forests, old-world architecture and beautiful mountain trails.",
    },
    {
      name: "Kinnaur",
      subtitle: "Land of Apples & Mountains",
      description:
        "Experience high Himalayan landscapes, apple orchards, rivers and traditional mountain villages.",
    },
    {
      name: "Kasol",
      subtitle: "Valleys, Rivers & Cafés",
      description:
        "A relaxed Himalayan escape surrounded by forests, rivers, villages and beautiful trails.",
    },
    {
      name: "Chamba",
      subtitle: "Culture & Mountain Heritage",
      description:
        "Discover ancient temples, traditional culture, peaceful valleys and the charm of old Himachal.",
    },
  ];

  return (
    <div className="destinations-page">
  <Navbar />
      <PageHero photo="destinations" label="EXPLORE HIMACHAL & CHANDIGARH"
        title={<>Places Worth<br/>Remembering.</>}>
        From peaceful hill stations to remote Himalayan valleys,
        discover unforgettable places across Himachal Pradesh and Chandigarh.
      </PageHero>

      <section className="destinations-list travel-surface">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR DESTINATIONS</span>
            <h2>Discover Himachal & Chandigarh</h2>
          </div>

          <p>
            Choose your destination and let us help you plan the journey.
          </p>
        </div>

        <div className="travel-grid">
          {inDestinationOrder(destinations, destination => destination.slug || destination.name.toLowerCase()).map(destination => {
            const slug = destination.slug || destination.name.toLowerCase();
            return <DestinationCard key={slug} {...destination} slug={slug}/>;
          })}
        </div>
      </section>

      <section className="destination-cta">
        <span>CAN'T DECIDE?</span>
        <h2>Tell us where you want to go.</h2>
        <p>
          Share your dates, budget and preferences. We'll help you
          create a personalized trip around you.
        </p>
        <Link to="/plan-your-trip">Plan My Trip →</Link>
      </section>
      <Footer />
    </div>
  );
}

export default Destinations;
