export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2,
  }).format(value);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat('zh-CN', {
    maximumFractionDigits: 0,
  }).format(value);

export const formatPercentage = (value: number, fractionDigits = 1) =>
  `${value > 0 ? '+' : ''}${value.toFixed(fractionDigits)}%`;
