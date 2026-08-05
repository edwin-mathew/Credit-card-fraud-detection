export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Transaction {
  id: string;
  timestamp: number;
  amount: number;
  location: string;
  merchant: string;
  features: number[]; // V1-V28 PCA features simulation
  riskScore: number;
  isFraud: boolean;
  status: 'LEGIT' | 'FRAUD';
}

export interface Dataset {
  name: string;
  records: number;
  size: string;
  uploadDate: string;
  status: 'Processing' | 'Ready' | 'Error';
}

export interface MLModelStats {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  lastTrained: string;
  algorithm: 'Isolation Forest' | 'Autoencoder' | 'LOF';
}

export interface ChartDataPoint {
  name: string;
  value: number;
  uv?: number;
  amt?: number;
}