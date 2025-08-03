import HeroTemplate from "../../components/templates/HeroTemplate";
import contactBackgroundVideo from "../../assets/assets_page.mp4";

export default function ContactPage() {
  return (
    <div className="contact-page">
      <HeroTemplate videoSrc={contactBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">Contact Us</h1>
          <p className="hero__subtitle">
            We're here to help. Reach out with any inquiries.
          </p>
          <div className="hero__grid">
            {/* Contact form or additional info can go here */}
          </div>
        </div>
        
        <div className="hero__scroll-indicator">
          <span className="hero__scroll-text">Scroll for more ↓</span>
        </div>
      </HeroTemplate>
    </div>
  );
}