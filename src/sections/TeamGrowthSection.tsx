import { motion } from 'framer-motion';

export const TeamGrowthSection = () => (
  <section id="team-growth" className="section-container">
    <div className="flex w-full max-w-6xl flex-col gap-12">
      <header className="flex flex-col gap-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Team Evolution
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          团队成长与反思
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-lg text-gray-400"
        >
          分裂式成长推动团队能力扩张，同时正视不足，持续迭代组织效能。
        </motion.p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-b from-green-500/10 to-transparent p-8"
        >
          <div className="mb-2 flex items-center gap-3">
            <span className="text-4xl">🚀</span>
            <h3 className="text-2xl font-semibold text-white">分裂式成长</h3>
          </div>
          <ul className="space-y-4">
            {[
              '团队规模扩展：核心成员从8人增长至15人，增加40%以上人效。',
              '专项小组细分：成立短剧投放组、碰一碰专组，实现业务深耕。',
              '知识复用机制：搭建策略文档库和案例库，降低新人上手成本。',
              '跨团队协作：与产研、素材建立周/双周对齐机制，信息流转效率提升30%。',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-300">
                <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-primary to-accent" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-b from-orange-500/10 to-transparent p-8"
        >
          <div className="mb-2 flex items-center gap-3">
            <span className="text-4xl">🔍</span>
            <h3 className="text-2xl font-semibold text-white">不足与改进</h3>
          </div>
          <ul className="space-y-4">
            {[
              '数据响应滞后：部分业务数据看板未能实时更新，影响决策效率。',
              '策略沉淀薄弱：复盘与经验萃取流程仍不够系统，未形成可持续积累。',
              '工具链分散：多平台工具并存，需要统一化工作台以降低操作复杂度。',
              '激励机制优化：需要更明确的成长激励与奖惩机制，提升团队凝聚力。',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-300">
                <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-orange-400 to-red-400" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="glassmorphism rounded-3xl p-8 text-center"
      >
        <h4 className="mb-4 text-xl font-semibold text-white">下一步行动计划</h4>
        <p className="mx-auto max-w-3xl text-gray-400">
          升级数据看板体系，建立标准化复盘机制，统一工作台工具，完善成长激励体系。
          以机制驱动效能，以文化沉淀增长势能。
        </p>
      </motion.div>
    </div>
  </section>
);
