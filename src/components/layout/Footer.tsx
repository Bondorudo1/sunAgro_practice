import Container from "./Container";
import LogoSVG from "../../assets/Logo_main.svg?react";
import Button from "../ui/Button";

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        {/* Header Section */}
        <div className="footer__header">
          <div className="footer__logo-small">
            <LogoSVG className="header__logo-icon" />
          </div>
          <Button
            variant="secondary"
            size="medium"
            showIcon={true}
          >
            Contact us
          </Button>
        </div>

        {/* Contact Info Section */}
        <div className="footer__contact">
          <div className="footer__contact-item">
            <span className="footer__contact-icon">📞</span>
            <span className="footer__contact-text">
              Phone: +7 (473) 280-10-07
            </span>
          </div>
          <div className="footer__contact-item">
            <span className="footer__contact-icon">✉️</span>
            <span className="footer__contact-text">Email: info@sunagro.ru</span>
          </div>
          <div className="footer__contact-item">
            <span className="footer__contact-icon">📍</span>
            <span className="footer__contact-text">
              Address: 720, Karl Marx str., Voronezh
            </span>
          </div>
        </div>

        {/* Large Logo Section */}
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-text">Sun</span>
            <span className="footer__logo-text footer__logo-text--accent">
              A
            </span>
            <span className="footer__logo-text">gro</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
