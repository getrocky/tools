import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { BusinessMetric } from '../types/data';
import { formatCurrency, formatNumber, formatPercentage } from '../utils/format';

type MetricCardProps = {
  metric: BusinessMetric;
  index: number;
};

export const MetricCard = ({ metric, index }: MetricCardProps) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-25% 0px' });

  useEffect(() => {
    if (!isInView || hasAnimated) {
      return;
    }

    let startTimestamp = 0;
    let animationFrameId: number;
    const duration = 1800;

    const step = (timestamp: number) => {
      if (!startTimestamp) {
        startTimestamp = timestamp;
      }
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(progress * metric.value);
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setHasAnimated(true);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [hasAnimated, isInView, metric.value]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl glassmorphism p-6 transition-all duration-300 hover:scale-[1.02] hover:bg-white/10 md:p-8"
    >
      <div className="relative z-10">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-sm font-medium text-gray-400 md:text-base">{metric.label}</h3>
          {metric.trend && (
            <span
              className={`text-xs font-semibold ${metric.trend.direction === 'up' ? 'text-green-400' : 'text-red-400'}`}
            >
              {formatPercentage(metric.trend.value)}
            </span>
          )}
        </div>
        <div className="mb-2 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-gradient md:text-4xl lg:text-5xl">
            {metric.unit === '¥' ? formatCurrency(count) : formatNumber(count)}
          </span>
        </div>
        {metric.description && (
          <p className="text-xs text-gray-500 md:text-sm">{metric.description}</p>
        )}
      </div>
      <div className="absolute inset-0 -z-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  );
};
