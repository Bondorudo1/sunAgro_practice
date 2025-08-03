import React from 'react';
import { RegionData } from '../../types/geography';

interface RegionInfoPanelProps {
  region: RegionData;
  isVisible: boolean;
  onClose: () => void;
}

const RegionInfoPanel: React.FC<RegionInfoPanelProps> = ({ region, isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="region-info-panel">
      <div className="region-info-panel__header">
        <h3 className="region-info-panel__title">{region.name}</h3>
        <button 
          className="region-info-panel__close"
          onClick={onClose}
          aria-label="Close panel"
        >
          ×
        </button>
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