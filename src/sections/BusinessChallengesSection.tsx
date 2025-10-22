import { motion } from 'framer-motion';

const challenges = [
  {
    title: '流量获取成本上涨',
    description: '行业竞争加剧导致起量成本提升，需要更精细化的人群策略与素材快速迭代能力。',
    focus: ['高阶人群分层', 'AI素材自动化', '高价值用户运营'],
  },
  {
    title: '跨团队协同复杂度',
    description: '业务扩张带来多团队协同挑战，需求响应与产出节奏需进一步对齐。',
    focus: ['敏捷研发流程', '统一策略看板', '数据驱动决策机制'],
  },
  {
    title: '创新业务场景落地',
    description: '短剧、碰一碰等创新场景需要快速验证模型，确保ROI与规模扩张的平衡。',
    focus: ['投放实验体系', '内容形式创新', '体验闭环优化'],
  },
];

export const BusinessChallengesSection = () => (
  <section id="business-challenges" className="section-container">
    <div className="flex w-full max-w-6xl flex-col gap-12">
      <header className="flex flex-col gap-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Business Challenges
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          业务难点与攻坚方向
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-lg text-gray-400"
        >
          面对行业复杂度增长，我们通过体系化拆解问题、聚焦关键卡点，构建结合策略与执行的解题路径。
        </motion.p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {challenges.map((challenge, index) => (
          <motion.div
            key={challenge.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-8 text-left"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-lg font-semibold text-white shadow-lg shadow-primary/30">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold text-white">{challenge.title}</h3>
              </div>
              <p className="text-sm text-gray-400">{challenge.description}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.4em] text-gray-500">Focus</span>
              <ul className="space-y-2 text-sm text-gray-300">
                {challenge.focus.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
              className="mt-auto rounded-2xl border border-dashed border-white/10 bg-white/5 p-4 text-xs text-gray-400"
            >
              阶段性动作：建立跨团队共创机制，构建业务闭环，确保策略落地可监控、可复盘。
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
