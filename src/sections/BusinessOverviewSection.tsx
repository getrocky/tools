import { motion } from 'framer-motion';
import { MetricCard } from '../components/MetricCard';
import { businessMetrics, historicalData } from '../utils/data';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts';

export const BusinessOverviewSection = () => (
  <section id="overview" className="section-container">
    <div className="flex w-full max-w-7xl flex-col gap-12">
      <header className="flex flex-col gap-4">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Business Overview
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          核心业务表现
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-3xl text-lg text-gray-400"
        >
          聚焦大盘数据与业务细分板块的表现，全面呈现TAB3-B/C、农场、租机、碰一碰、短剧等核心业务模块的季度运营成果。
        </motion.p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {businessMetrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr,1fr]">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-3xl p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">季度收入&利润走势</h3>
            <span className="text-xs uppercase tracking-[0.4em] text-gray-500">Trend</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.4)" tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{
                    backgroundColor: 'rgba(15,15,15,0.85)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                  }}
                />
                <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
                <Bar dataKey="收入" fill="url(#incomeGradient)" radius={[12, 12, 0, 0]} />
                <Bar dataKey="利润" fill="url(#profitGradient)" radius={[12, 12, 0, 0]} />
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0071e3" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#5e5ce6" stopOpacity={0.6} />
                  </linearGradient>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glassmorphism flex flex-col justify-between gap-4 rounded-3xl p-8"
        >
          <div>
            <h3 className="text-xl font-semibold text-white">TAB3-B / TAB3-C 数据看板</h3>
            <p className="mt-3 text-sm text-gray-400">
              预留图表空间，用于展示TAB3-B与TAB3-C业务在流量、转化、ROI等维度的动态趋势。
            </p>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <div className="h-48 w-full rounded-2xl border border-dashed border-white/10 bg-gradient-to-br from-white/5 to-white/0" />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
