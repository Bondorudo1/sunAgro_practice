import React from "react";
import Container from "../layout/Container";
import Button from "../ui/Button";

interface WaveGridItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
}

interface WaveGridProps {
  items: WaveGridItem[];
  badgeText?: string;
  title: string;
  exploreButtonText?: string;
  onExploreClick?: () => void;
  onItemClick?: (item: WaveGridItem) => void;
  className?: string;
}

const WaveGrid: React.FC<WaveGridProps> = ({
  items,
  badgeText = "Our Collection",
  title,
  exploreButtonText = "Explore All",
  onExploreClick,
  onItemClick,
  className = "",
}) => {
  return (
    <section className={`wave-grid ${className}`}>
      <Container>
        <header className="wave-grid__header">
          <Button variant="outline" size="small">{badgeText}</Button>
          <h2 className="wave-grid__title">{title}</h2>
          {exploreButtonText && (
            <Button variant="link" size="medium" onClick={onExploreClick}>
              {exploreButtonText}
            </Button>
          )}
        </header>

        <div className="wave-grid__container">
          {items.map((item, index) => (
            <article
              key={item.id}
              className={`wave-grid__card wave-grid__card--${index % 4} wave-grid__card--${item.id}`}
              onClick={() => onItemClick?.(item)}
            >
              <div className="wave-grid__card-image">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="wave-grid__image"
                  loading="lazy"
                />
                <div className="wave-grid__card-overlay">
                  <h3 className="wave-grid__card-title">{item.title}</h3>
                  <div className="wave-grid__card-divider"></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WaveGrid;