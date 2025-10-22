import { motion } from 'framer-motion';
import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { comparisonData } from '../utils/data';

export const HorizontalComparisonSection = () => (
  <section id="horizontal-comparison" className="section-container">
    <div className="flex w-full max-w-7xl flex-col gap-12">
      <header className="flex flex-col gap-4">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Horizontal Comparison
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          同行竞品对比
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-3xl text-lg text-gray-400"
        >
          横向对比市场竞品，明确自身竞争优势和改进空间，推动持续性能优化。
        </motion.p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glassmorphism rounded-3xl p-8"
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">市场竞争力雷达分析</h3>
          <span className="text-xs uppercase tracking-[0.4em] text-gray-500">Market Position</span>
        </div>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={[
              { subject: '市场份额', 我们: 45, 竞品A: 30, 竞品B: 15 },
              { subject: '用户满意度', 我们: 85, 竞品A: 78, 竞品B: 72 },
              { subject: '转化率', 我们: 12, 竞品A: 10, 竞品B: 8 },
              { subject: '品牌认知', 我们: 78, 竞品A: 72, 竞品B: 65 },
              { subject: '创新能力', 我们: 82, 竞品A: 68, 竞品B: 58 },
              { subject: '客户留存', 我们: 88, 竞品A: 75, 竞品B: 70 },
            ]}>
              <PolarGrid stroke="rgba(255,255,255,0.15)" />
              <PolarAngleAxis dataKey="subject" stroke="rgba(255,255,255,0.6)" tick={{ fill: 'rgba(255,255,255,0.7)' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="rgba(255,255,255,0.3)" />
              <Radar name="我们" dataKey="我们" stroke="#0071e3" fill="#0071e3" fillOpacity={0.5} strokeWidth={2} />
              <Radar name="竞品A" dataKey="竞品A" stroke="#5e5ce6" fill="#5e5ce6" fillOpacity={0.3} strokeWidth={2} />
              <Radar name="竞品B" dataKey="竞品B" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.25} strokeWidth={2} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15,15,15,0.85)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                }}
              />
              <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-3">
        {comparisonData.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glassmorphism rounded-3xl p-8"
          >
            <h4 className="mb-6 text-2xl font-semibold text-white">{item.name}</h4>
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-400">市场份额</span>
                  <span className="text-lg font-semibold text-primary">{item.市场份额}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.市场份额}%` }}
                    transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-400">用户满意度</span>
                  <span className="text-lg font-semibold text-primary">{item.用户满意度}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.用户满意度}%` }}
                    transition={{ duration: 1, delay: 0.6 + idx * 0.1 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-accent to-primary"
                  />
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-400">转化率</span>
                  <span className="text-lg font-semibold text-primary">{item.转化率}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(item.转化率 as number) * 8}%` }}
                    transition={{ duration: 1, delay: 0.7 + idx * 0.1 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-primary via-accent to-primary"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
