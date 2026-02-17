
import { ConsulateData, HistoricalData, VisaType, Region } from './types';

export const MOCK_CONSULATES: ConsulateData[] = [
  // 中国内地
  { city: '北京', country: '中国', region: Region.CHINA, earliestDate: '2024-08-15', waitTimeDays: 145, lastUpdated: '3 分钟前', status: 'high', trend: 'up' },
  { city: '上海', country: '中国', region: Region.CHINA, earliestDate: '2024-09-20', waitTimeDays: 182, lastUpdated: '8 分钟前', status: 'high', trend: 'up' },
  { city: '广州', country: '中国', region: Region.CHINA, earliestDate: '2024-06-12', waitTimeDays: 42, lastUpdated: '1 分钟前', status: 'medium', trend: 'down' },
  { city: '沈阳', country: '中国', region: Region.CHINA, earliestDate: '2024-06-01', waitTimeDays: 30, lastUpdated: '2 小时前', status: 'low', trend: 'stable' },
  { city: '武汉', country: '中国', region: Region.CHINA, earliestDate: '暂无名额', waitTimeDays: 999, lastUpdated: '5 小时前', status: 'high', trend: 'stable' },
  
  // 亚洲周边 (TCN)
  { city: '香港', country: '中国', region: Region.ASIA_NEIGHBORS, earliestDate: '2024-04-28', waitTimeDays: 7, lastUpdated: '10 分钟前', status: 'low', trend: 'down', isTCNFriendly: true },
  { city: '曼谷', country: '泰国', region: Region.ASIA_NEIGHBORS, earliestDate: '2024-07-10', waitTimeDays: 105, lastUpdated: '15 分钟前', status: 'high', trend: 'up', isTCNFriendly: true },
  { city: '新加坡', country: '新加坡', region: Region.ASIA_NEIGHBORS, earliestDate: '2024-05-05', waitTimeDays: 8, lastUpdated: '30 分钟前', status: 'low', trend: 'stable', isTCNFriendly: true },
  { city: '首尔', country: '韩国', region: Region.ASIA_NEIGHBORS, earliestDate: '2024-06-20', waitTimeDays: 52, lastUpdated: '1 小时前', status: 'medium', trend: 'up', isTCNFriendly: false },
  { city: '东京', country: '日本', region: Region.ASIA_NEIGHBORS, earliestDate: '2024-05-15', waitTimeDays: 20, lastUpdated: '45 分钟前', status: 'low', trend: 'down', isTCNFriendly: true },
  { city: '河内', country: '越南', region: Region.ASIA_NEIGHBORS, earliestDate: '2024-05-20', waitTimeDays: 25, lastUpdated: '2 小时前', status: 'low', trend: 'down', isTCNFriendly: true },
  
  // 北美
  { city: '温哥华', country: '加拿大', region: Region.AMERICAS, earliestDate: '2025-01-10', waitTimeDays: 310, lastUpdated: '3 小时前', status: 'high', trend: 'stable', isTCNFriendly: true },
  { city: '多伦多', country: '加拿大', region: Region.AMERICAS, earliestDate: '2025-02-15', waitTimeDays: 345, lastUpdated: '4 小时前', status: 'high', trend: 'up', isTCNFriendly: true },
  { city: '墨西哥城', country: '墨西哥', region: Region.AMERICAS, earliestDate: '2024-05-12', waitTimeDays: 15, lastUpdated: '1 小时前', status: 'low', trend: 'down', isTCNFriendly: true },
  { city: '蒂华纳', country: '墨西哥', region: Region.AMERICAS, earliestDate: '2024-04-30', waitTimeDays: 5, lastUpdated: '2 小时前', status: 'low', trend: 'down', isTCNFriendly: true },

  // 欧洲
  { city: '伦敦', country: '英国', region: Region.EUROPE, earliestDate: '2024-07-05', waitTimeDays: 85, lastUpdated: '6 小时前', status: 'medium', trend: 'stable' },
  { city: '法兰克福', country: '德国', region: Region.EUROPE, earliestDate: '2024-06-15', waitTimeDays: 55, lastUpdated: '12 小时前', status: 'medium', trend: 'down' },
];

export const MOCK_HISTORY: HistoricalData[] = [
  { date: '2024-01', 北京: 160, 上海: 190, 广州: 80, 沈阳: 90 },
  { date: '2024-02', 北京: 155, 上海: 185, 广州: 75, 沈阳: 85 },
  { date: '2024-03', 北京: 145, 上海: 182, 广州: 42, 沈阳: 30 },
];
