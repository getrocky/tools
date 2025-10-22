import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { teamData } from '../utils/data';

export const TeamCollaborationSection = () => (
  <section id="team-collaboration" className="section-container">
    <div className="flex w-full max-w-7xl flex-col gap-12">
      <header className="flex flex-col gap-4">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Team Collaboration
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          团队协作与成果
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-3xl text-lg text-gray-400"
        >
          产研、素材、创意、优化师团队共同发力，通过高效协同驱动增长与创新落地。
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
          <h3 className="text-xl font-semibold text-white">团队成果与效率提升</h3>
          <span className="text-xs uppercase tracking-[0.4em] text-gray-500">Team Performance</span>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={teamData}>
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
              <Bar dataKey="成果数量" fill="url(#teamGradient1)" radius={[12, 12, 0, 0]} />
              <Bar dataKey="效率提升" fill="url(#teamGradient2)" radius={[12, 12, 0, 0]} />
              <defs>
                <linearGradient id="teamGradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0071e3" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#5e5ce6" stopOpacity={0.6} />
                </linearGradient>
                <linearGradient id="teamGradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.85} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.6} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {[
          { team: '产研团队', achievements: ['工具平台迭代', '数据看板优化', 'API响应提升'], icon: '🔧' },
          { team: '素材团队', achievements: ['多场景素材库', '智能剪辑流程', '内容质量提升'], icon: '🎨' },
          { team: '创意团队', achievements: ['创意策略创新', '爆款内容打造', '跨平台适配'], icon: '💡' },
          { team: '优化师团队', achievements: ['精准人群定向', 'ROI持续优化', '快速响应调整'], icon: '📊' },
        ].map((item, index) => (
          <motion.div
            key={item.team}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{item.icon}</span>
              <h4 className="text-lg font-semibold text-white">{item.team}</h4>
            </div>
            <ul className="space-y-2 text-sm text-gray-400">
              {item.achievements.map((achievement) => (
                <li key={achievement} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                  {achievement}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
