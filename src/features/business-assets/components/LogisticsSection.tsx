import React from 'react';
import logisticsImage from '../../../assets/logistics.jpg';
import Container from '../../../components/layout/Container';

const LogisticsSection: React.FC = () => {
  return (
    <section className="logistics-section">
      <Container>
        <div className="logistics-section__content">
          <h2 className="section-title section-title--dark">Logistics</h2>
          <p className="logistics-section__description">
            The strength of our business lies in our fleet of grain trucks, underpinning more than 10,000 tons of equipment, which transports more than 1000 tons per working day from farms and terminals to ports and processing plants. Our operations are managed by their contract transport, the search for which is carried out on a tender basis. As participants in tenders for transportation, grain and logistics services, we look.
          </p>
          <div className="logistics-section__image">
            <img 
              src={logisticsImage} 
              alt="Aerial view of logistics operations with grain trucks and equipment"
              className="logistics-section__img"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default LogisticsSection;