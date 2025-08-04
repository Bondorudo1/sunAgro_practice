import HeroTemplate from "../components/templates/HeroTemplate";
import contactBackgroundVideo from "../assets/assets_page.mp4";
import Button from "../components/ui/Button";

export default function ContactPage() {
  return (
    <div className="contact-page">
      <HeroTemplate videoSrc={contactBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">Get in Touch with SunAgro</h1>
          <p className="hero__subtitle">
            Ready to discuss partnerships, business opportunities, or learn more about our services? We're here to help you grow your business.
          </p>
          <div className="hero__grid">
            <Button variant="primary" size="medium" showIcon={true}>
              Contact Our Team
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