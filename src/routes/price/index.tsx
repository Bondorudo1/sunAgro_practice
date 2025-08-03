import HeroTemplate from "../../components/templates/HeroTemplate";
import priceBackgroundVideo from "../../assets/assets_page.mp4";

export default function PricePage() {
  return (
    <div className="price-page">
      <HeroTemplate videoSrc={priceBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">Grain Purchase Prices</h1>
          <p className="hero__subtitle">
            Current market prices for grain and oilseed crops, updated daily
          </p>
          <div className="hero__grid">
            <button className="header__contact-btn">
              <span className="header__contact-btn-text">Browse Tenders</span>
              <span className="header__contact-btn-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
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
        </div>

        <div className="hero__scroll-indicator">
          <span className="hero__scroll-text">Scroll for more ↓</span>
        </div>
      </HeroTemplate>
    </div>
  );
}
