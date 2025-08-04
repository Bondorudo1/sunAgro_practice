import heroBackgroundVideo from "../../../assets/homepage-hero-video.mp4";
import heroImage from "../../../assets/tractor.jpg";
import Container from "../../../components/layout/Container";
import Button from "../../../components/ui/Button";

const Hero: React.FC = () => {
  return (


    <section className="hero">
          <Container>
      <div className="hero__video-wrapper">
        <video
          className="hero__video"
          autoPlay
          loop
          muted
          playsInline
          src={heroBackgroundVideo}
        >
          hello
        </video>
        {/* Overlay text block */}
        <div className="hero__overlay">
          <div className="hero__overlay-left">
            <h1 className="hero__title">We Move Russian Grain to the World</h1>
            <p className="hero__subtitle">
              Exporting agricultural commodities with our own terminals, fleet,
              and infrastructure{" "}
            </p>
            <div className="hero__grid">
              <Button
                variant="primary"
                size="medium"
                showIcon={true}
              >
                Explore Business Area
              </Button>
              <Button
                variant="primary"
                size="medium"
                showIcon={true}
              >
                See Our Journey
              </Button>
            </div>
          </div>
          <div className="hero__overlay-right">
            <div className="hero__image">
               <img src={heroImage} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="hero__stats">
        <div className="hero__stats__wrapper">
          <div className="hero__stats__item">
            <div className="hero__stats__value">4</div>
            <div className="hero__stats__label">Terminals</div>
          </div>
          <div className="hero__stats__item">
            <div className="hero__stats__value">30+</div>
            <div className="hero__stats__label">Trucks</div>
          </div>
          <div className="hero__stats__item">
            <div className="hero__stats__value">300+</div>
            <div className="hero__stats__label">Employees</div>
          </div>
          <div className="hero__stats__item">
            <div className="hero__stats__value">7</div>
            <div className="hero__stats__label">Region</div>
          </div>
          <div className="hero__stats__item">
            <div className="hero__stats__value">90%</div>
            <div className="hero__stats__label">Export</div>
          </div>
        </div>
      </div>
      </Container>
    </section>

  );
};

export default Hero;
