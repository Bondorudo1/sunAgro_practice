import Image_2 from "../../../assets/truck-fleet-hero.png";
import Image_3 from "../../../assets/bakery-chain-hero.png";
import Image_4 from "../../../assets/ikorets-terminal-hero.png";
import Image_5 from "../../../assets/waiter-service-hero.png";
import Container from "../../../components/layout/Container";
import Button from "../../../components/ui/Button";

const AssetsShowcaseSection = () => {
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
      title: "Ikorets Grain\nTerminal",
      image: Image_5,
      imageAlt: "Grain terminal operations",
    },
  ];

  return (
    <section className="assets-showcase">
      <Container>
        <header className="assets-showcase__header">
          <Button variant="outline" size="small">
            Our Assets
          </Button>
          <h2 className="assets-showcase__title">
            Everything you see here is real: built, owned, and operated by
            SunAgro.
          </h2>
          <Button variant="link" size="medium">
            Explore All Our Assets
          </Button>
        </header>

        <div className="assets-showcase__grid">
          {assets.map((asset) => (
            <article
              key={asset.id}
              className={`assets-showcase__card assets-showcase__card--${asset.id}`}
            >
              <div className="assets-showcase__card-image">
                <img
                  src={asset.image}
                  alt={asset.imageAlt}
                  className="assets-showcase__image"
                  loading="lazy"
                />
                <div className="assets-showcase__card-overlay">
                  <h3 className="assets-showcase__card-title">{asset.title}</h3>
                  <div className="assets-showcase__card-divider"></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AssetsShowcaseSection;
