import { motion } from 'framer-motion';

const stages = [
  {
    title: '初阶优化师',
    focus: '掌握投放基础、熟悉工具平台，建立数据敏感度。',
    milestone: '完成核心业务线投放操作认证',
  },
  {
    title: '成长型优化师',
    focus: '深耕垂直行业策略，搭建A/B测试体系，沉淀可复用方法论。',
    milestone: '独立运营3个以上高价值业务项目',
  },
  {
    title: '高级优化师',
    focus: '构建跨团队协同能力，驱动业务创新落地，实现规模化增长。',
    milestone: '打造行业标杆案例并对团队赋能',
  },
  {
    title: '策略负责人',
    focus: '统筹多业务线策略，构建数据+创意的增长飞轮，驱动业务决策。',
    milestone: '形成完整业务策略体系并持续迭代',
  },
];

export const OptimizerCareerSection = () => (
  <section id="optimizer-career" className="section-container">
    <div className="flex w-full max-w-6xl flex-col gap-12">
      <header className="flex flex-col gap-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Growth Path
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          优化师职业发展路径
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-lg text-gray-400"
        >
          以成长型组织为基石，打造贯穿策略、创意、技术的全链路能力模型，支持优化师多维度进阶。
        </motion.p>
      </header>

      <div className="relative grid gap-8 md:grid-cols-2">
        <div className="pointer-events-none absolute inset-x-12 hidden h-full border-l border-dashed border-white/10 md:block" />
        {stages.map((stage, index) => (
          <motion.div
            key={stage.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 md:p-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xl font-semibold text-white shadow-lg shadow-primary/30">
                {index + 1}
              </span>
              <h3 className="text-2xl font-semibold text-white">{stage.title}</h3>
            </div>
            <p className="mb-4 text-sm text-gray-400">{stage.focus}</p>
            <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary">
              关键里程碑：{stage.milestone}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
