import HeroTemplate from "../components/templates/HeroTemplate";
import priceBackgroundVideo from "../assets/about.mp4";
import Button from "../components/ui/Button";

export default function PricePage() {
  return (
    <div className="price-page">
      <HeroTemplate videoSrc={priceBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">Transparent Pricing for Quality Services</h1>
          <p className="hero__subtitle">
            Get competitive rates for our grain trading, logistics, and terminal services. Contact us for customized pricing based on your specific needs.
          </p>
          <div className="hero__grid">
            <Button variant="primary" size="medium" showIcon={true}>
              Request Quote
            </Button>
          </div>
        </div>

        <div className="hero__scroll-indicator">
          <span className="hero__scroll-text">Scroll for more ↓</span>
        </div>
      </HeroTemplate>
    </div>
  );
}