export interface RegionData {
  id: string;
  name: string;
  nameEn: string;
  companies: CompanyInfo[];
  position: {
    x: number;
    y: number;
  };
  tabPosition?: {
    left: string;
    top: string;
  };
}

export interface CompanyInfo {
  type: 'company' | 'terminal';
  icon: 'grain' | 'factory';
  name: string;
  address: string;
  details?: string;
}

export interface TradingPoint {
  name: string;
  location: string;
  details: string;
}