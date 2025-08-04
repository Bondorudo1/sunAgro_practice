import React from 'react';
import { RegionData } from '../geography';

interface RegionInfoPanelProps {
  region: RegionData;
  isVisible: boolean;
}

const RegionInfoPanel: React.FC<RegionInfoPanelProps> = ({ region, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="region-info-panel">
      <div className="region-info-panel__header">
        <h3 className="region-info-panel__title">{region.name}</h3>
      </div>
      
      <div className="region-info-panel__content">
        {region.companies.map((company, index) => (
          <div key={index} className="region-info-panel__company">
            <div className="region-info-panel__company-header">
              <div className={`region-info-panel__icon region-info-panel__icon--${company.icon}`}>
                {company.icon === 'grain' ? '🌾' : '🏭'}
              </div>
              <div className="region-info-panel__company-info">
                <h4 className="region-info-panel__company-name">{company.name}</h4>
                <p className="region-info-panel__company-address">{company.address}</p>
                {company.details && (
                  <p className="region-info-panel__company-details">{company.details}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegionInfoPanel;