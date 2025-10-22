export type BusinessMetric = {
  label: string;
  value: number;
  unit: string;
  description?: string;
  icon?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
};

export type ChartData = {
  name: string;
  [key: string]: string | number;
};

export type Section = {
  id: string;
  title: string;
  subtitle?: string;
};
