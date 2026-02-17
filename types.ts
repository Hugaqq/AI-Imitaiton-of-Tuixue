
export enum VisaType {
  F1 = 'F-1/J-1 (学生)',
  H1B = 'H-1B/L-1 (工作)',
  B1B2 = 'B1/B2 (旅游/商务)',
  OTHERS = '其他非移民类'
}

export enum Region {
  CHINA = '中国内地',
  ASIA_NEIGHBORS = '亚洲周边 (TCN)',
  AMERICAS = '北美/墨西哥',
  EUROPE = '欧洲/其他'
}

export interface ConsulateData {
  city: string;
  country: string;
  region: Region;
  earliestDate: string;
  waitTimeDays: number;
  lastUpdated: string;
  status: 'low' | 'medium' | 'high';
  trend: 'up' | 'down' | 'stable';
  isTCNFriendly?: boolean; // 是否对第三国国民友好
}

export interface HistoricalData {
  date: string;
  北京: number;
  上海: number;
  广州: number;
  沈阳: number;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
