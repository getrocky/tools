import type { BusinessMetric, ChartData } from '../types/data';

export const businessMetrics: BusinessMetric[] = [
  {
    label: '农场利润',
    value: 524186.48,
    unit: '¥',
    description: '农场业务整体利润',
    trend: {
      value: 15.3,
      direction: 'up',
    },
  },
  {
    label: '租机直投消耗',
    value: 567979.32,
    unit: '¥',
    description: '租机直投广告消耗',
    trend: {
      value: 8.7,
      direction: 'up',
    },
  },
  {
    label: '租机综合利润',
    value: 534588,
    unit: '¥',
    description: '租机业务综合利润',
    trend: {
      value: 12.5,
      direction: 'up',
    },
  },
  {
    label: '碰一碰整体消耗',
    value: 574823.62,
    unit: '¥',
    description: '碰一碰广告整体消耗',
    trend: {
      value: 6.2,
      direction: 'up',
    },
  },
  {
    label: '碰一碰收入',
    value: 1003148.63,
    unit: '¥',
    description: '碰一碰业务总收入',
    trend: {
      value: 18.9,
      direction: 'up',
    },
  },
  {
    label: '碰一碰利润',
    value: 428325.01,
    unit: '¥',
    description: '碰一碰业务净利润',
    trend: {
      value: 24.3,
      direction: 'up',
    },
  },
];

export const historicalData: ChartData[] = [
  { name: 'Q1', 收入: 650000, 利润: 280000, 消耗: 370000 },
  { name: 'Q2', 收入: 820000, 利润: 360000, 消耗: 460000 },
  { name: 'Q3', 收入: 950000, 利润: 420000, 消耗: 530000 },
  { name: 'Q4', 收入: 1100000, 利润: 490000, 消耗: 610000 },
];

export const comparisonData: ChartData[] = [
  { name: '我们', 市场份额: 45, 用户满意度: 85, 转化率: 12 },
  { name: '竞品A', 市场份额: 30, 用户满意度: 78, 转化率: 10 },
  { name: '竞品B', 市场份额: 15, 用户满意度: 72, 转化率: 8 },
  { name: '竞品C', 市场份额: 10, 用户满意度: 68, 转化率: 6 },
];

export const teamData = [
  { name: '产研团队', 成果数量: 28, 效率提升: 35 },
  { name: '素材团队', 成果数量: 156, 效率提升: 42 },
  { name: '创意团队', 成果数量: 89, 效率提升: 38 },
  { name: '优化师团队', 成果数量: 64, 效率提升: 45 },
];
