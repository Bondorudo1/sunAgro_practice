
import Waiter from "../../../assets/Waiter.png";
import Image_2 from "../../../assets/truck-fleet-hero.png";
import Image_3 from "../../../assets/bakery-chain-hero.png";
import Image_4 from "../../../assets/ikorets-terminal-hero.png";
import Image_5 from "../../../assets/waiter-service-hero.png";

const BusinessAreasSection = () => {
  const businessAreas = [
    {
      id: "trading-export",
      title: "Trading & Export",
      description:
        "We export agricultural commodities globally with expertise in rice, sugar, beans and other premium food products. Our in-house logistics and terminals give us full control from farm to fork.",
      image: Waiter,
      imageAlt: "Port container terminal with cranes",
    },
    {
      id: "storage-transshipment",
      title: "Storage & Transshipment",
      description:
        "We operate four grain terminals strategically located in Russia, Ukraine and Turkey to minimize trade costs, security and operational efficiency for our domestic and export requirements.",
      image: Image_2,
      imageAlt: "Workers in warehouse with packages",
    },
    {
      id: "logistics",
      title: "Logistics",
      description:
        "Our own fleet of trucks covers 15 million kilometers each year. We handle all facets of road to rail shipments and supply chain management.",
      image: Image_3,
      imageAlt: "Container ship at port with cranes",
    },
    {
      id: "grain-procurement",
      title: "Grain Procurement",
      description:
        "We source grains and cereals directly from farmers across Russia, Belarus, Ukraine to meet local, regional and export demand with industry-leading quality standards.",
      image: Image_4,
      imageAlt: "Tractor working in agricultural field",
    },
    {
      id: "rum-baba-bakeries",
      title: "Rum Baba Bakeries",
      description:
        "Our chain of premium bakeries offers traditional Eastern European baked goods and fresh bread across the region with 35 outlets in different major cities throughout Europe.",
      image: Image_5,
      imageAlt: "Baker working with fresh bread in bakery",
    },
  ];

  return (
    <section className="areas-section">
      <div className="areas-section__container">
        <header className="areas-section__header">
          <h2 className="areas-section__title">Business Areas</h2>
          <button className="areas-section__about-btn">About the Group</button>
        </header>

        <div className="areas-section__grid">
          {businessAreas.map((area, index) => {
            const isLeft = index % 2 === 0;
            const maskId = `shapeMask-${area.id}`;
            const maskPath = isLeft
              ? // Left shape
                "M0.5 43C0.5 19.25 19.75 0 43.5 0H580.5C604.25 0 623.5 19.25 623.5 43V350.5C623.5 374.25 604.25 393.5 580.5 393.5H548.3C524.5 393.5 505.3 412.75 505.3 436.5V471.5C505.3 492.2 488.5 509 467.75 509H43.5C19.75 509 0.5 489.75 0.5 466V43Z"
              : // Right shape
                "M623.5 43C623.5 19.2518 604.248 0 580.5 0H43.5C19.7518 0 0.5 19.2518 0.5 43V309.5V350.5C0.5 374.248 19.7518 393.5 43.5 393.5H75.7177C99.466 393.5 118.718 412.752 118.718 436.5V471.468C118.718 492.196 135.521 509 156.25 509H312H580.5C604.248 509 623.5 489.748 623.5 466V43Z";

            return (
              <article
                key={area.id}
                className={`areas-section__card areas-section__card--${
                  area.id
                } ${
                  isLeft
                    ? "areas-section__card--left"
                    : "areas-section__card--right"
                }`}
              >
                <div className="areas-section__card-image">
                  <svg
                    width="624"
                    height="509"
                    viewBox="0 0 624 509"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <mask
                        id={maskId}
                        maskUnits="userSpaceOnUse"
                        style={{ maskType: "alpha" }}
                      >
                        <path d={maskPath} fill="white" />
                      </mask>
                    </defs>
                    <image
                      href={area.image}
                      width="624"
                      height="509"
                      mask={`url(#${maskId})`}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </svg>
                </div>

                <div className="areas-section__card-content">
                  <h3 className="areas-section__card-title">{area.title}</h3>
                  <p className="areas-section__card-description">
                    {area.description}
                  </p>
                  <button className="header__contact-btn">
                    <span className="header__contact-btn-text">Learn More</span>
                    <span className="header__contact-btn-icon">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 28 28"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.9997 25.6673C20.443 25.6673 25.6663 20.444 25.6663 14.0007C25.6663 7.55733 20.443 2.33398 13.9997 2.33398C7.55635 2.33398 2.33301 7.55733 2.33301 14.0007C2.33301 20.444 7.55635 25.6673 13.9997 25.6673Z"
                          fill="#ED6B21"
                          stroke="#ED6B21"
                        />
                        <path
                          d="M10.5 17.5L17.5 10.5M17.5 10.5H12.25M17.5 10.5V15.75"
                          stroke="white"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BusinessAreasSection;