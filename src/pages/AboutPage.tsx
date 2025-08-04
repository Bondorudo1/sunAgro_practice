import HeroTemplate from "../components/templates/HeroTemplate";
import aboutBackgroundVideo from "../assets/about.mp4";
import WaveGridTemplate from "../components/templates/WaveGridTemplate";
import Image_2 from "../assets/truck-fleet-hero.png";
import Image_3 from "../assets/bakery-chain-hero.png";
import Image_4 from "../assets/ikorets-terminal-hero.png";
import Image_5 from "../assets/waiter-service-hero.png";
import Button from "../components/ui/Button";

export default function AboutPage() {
  const assets = [
    {
      id: "sunagro-truck-fleet",
      title: "SunAgro Truck\nFleet",
      image: Image_2,
      imageAlt: "SunAgro Truck Fleet",
    },
    {
      id: "rum-baba-bakery",
      title: "Rum Baba Bakery\nChain",
      image: Image_3,
      imageAlt: "Baker working in modern bakery",
    },
    {
      id: "ikorets-grain-terminal",
      title: "Ikorets Grain\nTerminal",
      image: Image_4,
      imageAlt: "Worker at grain terminal facility",
    },
    {
      id: "oskol-grain-terminal",
      title: "Oskol Grain\nTerminal",
      image: Image_5,
      imageAlt: "Grain terminal operations",
    },
    {
      id: "waiter-service",
      title: "Waiter Service\nNetwork",
      image: Image_5,
      imageAlt: "Professional waiter service operations",
    },
  ];

  return (
    <div className="about-page">
      <HeroTemplate videoSrc={aboutBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">From One Man to Seven Companies</h1>
          <p className="hero__subtitle">
            Since 2011, Sun Agro has grown into a powerful force in Russia's
            agro-industrial sector — spanning trade, logistics, infrastructure,
            and production.
          </p>
          <div className="hero__grid">
            <Button variant="primary" size="medium" showIcon={true}>
              Explore Our History
            </Button>
          </div>
        </div>

        <div className="hero__scroll-indicator">
          <span className="hero__scroll-text">Scroll for more ↓</span>
        </div>
      </HeroTemplate>
      <WaveGridTemplate
        items={assets}
        badgeText="Our Assets"
        title="Your custom title here"
        exploreButtonText="Explore All"
      />
    </div>
  );
}