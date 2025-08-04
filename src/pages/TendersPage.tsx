import HeroTemplate from "../components/templates/HeroTemplate";
import tendersBackgroundVideo from "../assets/activity.mp4";
import Button from "../components/ui/Button";

export default function TendersPage() {
  return (
    <div className="tenders-page">
      <HeroTemplate videoSrc={tendersBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">Current Tenders & Opportunities</h1>
          <p className="hero__subtitle">
            Explore our current tender opportunities for transportation, logistics, and grain services. Join our network of trusted partners and suppliers.
          </p>
          <div className="hero__grid">
            <Button variant="primary" size="medium" showIcon={true}>
              View Active Tenders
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