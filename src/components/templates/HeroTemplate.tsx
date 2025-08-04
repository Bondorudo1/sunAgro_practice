import React from "react";
import Container from "../layout/Container";

interface HeroProps {
  videoSrc: string;
  children: React.ReactNode;
  showStats?: boolean;
  statsData?: Array<{
    value: string;
    label: string;
  }>;
  className?: string;
}

const HeroTemplate: React.FC<HeroProps> = ({ 
  videoSrc, 
  children, 
  showStats = false, 
  statsData = [],
  className = ""
}) => {
  const defaultStatsData = [
    { value: "4", label: "Terminals" },
    { value: "30+", label: "Trucks" },
    { value: "300+", label: "Employees" },
    { value: "7", label: "Region" },
    { value: "90%", label: "Export" }
  ];

  const finalStatsData = statsData.length > 0 ? statsData : defaultStatsData;

  return (
    <section className={`hero ${className}`}>
      <Container>
        <div className="hero__video-wrapper hero__video-wrapper--template">
          <video
            className="hero__video"
            autoPlay
            loop
            muted
            playsInline
            src={videoSrc}
          />
          
          <div className="hero__overlay">
            {children}
          </div>
        </div>

        {showStats && (
          <div className="hero__stats">
            <div className="hero__stats__wrapper">
              {finalStatsData.map((stat, index) => (
                <div key={index} className="hero__stats__item">
                  <div className="hero__stats__value">{stat.value}</div>
                  <div className="hero__stats__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default HeroTemplate;