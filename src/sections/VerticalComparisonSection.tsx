import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { historicalData } from '../utils/data';

export const VerticalComparisonSection = () => (
  <section id="vertical-comparison" className="section-container">
    <div className="flex w-full max-w-7xl flex-col gap-12">
      <header className="flex flex-col gap-4">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Vertical Comparison
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          纵向对比分析
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-3xl text-lg text-gray-400"
        >
          基于历史数据，深度解析B端与C端业务的发展轨迹，洞察长期趋势和周期性波动。
        </motion.p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-3xl p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">历史数据趋势</h3>
            <span className="text-xs uppercase tracking-[0.4em] text-gray-500">Historical</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0071e3" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#0071e3" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5e5ce6" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#5e5ce6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.4)" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15,15,15,0.85)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                  }}
                />
                <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
                <Area type="monotone" dataKey="收入" stroke="#0071e3" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                <Area type="monotone" dataKey="利润" stroke="#5e5ce6" fillOpacity={1} fill="url(#colorProfit)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glassmorphism flex flex-col rounded-3xl p-8"
        >
          <h3 className="mb-6 text-xl font-semibold text-white">B端 / C端对比分析</h3>
          <div className="grid flex-1 grid-rows-2 gap-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-primary/10 to-transparent p-6">
              <span className="text-sm font-medium uppercase tracking-[0.3em] text-gray-400">B端业务</span>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-gradient">¥2.4M</span>
                <span className="mb-1 text-sm text-green-400">+28.5%</span>
              </div>
              <p className="text-xs text-gray-500">大客户转化提升，长期合约占比增加</p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-accent/10 to-transparent p-6">
              <span className="text-sm font-medium uppercase tracking-[0.3em] text-gray-400">C端业务</span>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-gradient">¥3.8M</span>
                <span className="mb-1 text-sm text-green-400">+32.1%</span>
              </div>
              <p className="text-xs text-gray-500">用户增长稳健，活跃度和付费率持续优化</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="glassmorphism rounded-3xl p-8"
      >
        <h3 className="mb-4 text-xl font-semibold text-white">关键洞察</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: '增长稳定性', desc: 'B端客户留存率达92%，C端MAU保持双位数增长' },
            { title: '收入结构优化', desc: '高价值客户占比提升至38%，ARPU值增长24%' },
            { title: '季度性趋势', desc: 'Q4通常为业务高峰期，转化率比Q3高出18%' },
          ].map((insight) => (
            <div key={insight.title} className="rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6">
              <h4 className="mb-2 text-sm font-semibold text-primary">{insight.title}</h4>
              <p className="text-xs text-gray-400">{insight.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);
