import { motion } from 'framer-motion';

const reflections = [
  {
    title: '战略视角',
    content: '在快速变化的广告生态中，保持对行业趋势的敏感与前瞻布局，是竞争力的关键。坚持以数据验证策略，以用户价值检验成果。',
  },
  {
    title: '管理能力',
    content: '团队扩张带来管理挑战，要更关注组织协同与人才成长，构建自驱力与透明沟通机制，保障执行效率。',
  },
  {
    title: '个人成长',
    content: '持续迭代复盘与学习，主动分享经验，培养跨领域认知和影响力，成为推动变化的核心力量。',
  },
];

export const PersonalReflectionSection = () => (
  <section id="personal-reflection" className="section-container">
    <div className="flex w-full max-w-5xl flex-col gap-12">
      <header className="flex flex-col gap-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.6em] text-gray-500"
        >
          Personal Reflection
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white md:text-5xl lg:text-6xl"
        >
          个人成长与反思
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-lg text-gray-400"
        >
          复盘季度所得，明确成长方向，以更强的自驱力与领导力迎接新的挑战。
        </motion.p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {reflections.map((reflection, index) => (
          <motion.div
            key={reflection.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6"
          >
            <h3 className="text-lg font-semibold text-white">{reflection.title}</h3>
            <p className="text-sm text-gray-400">{reflection.content}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="glassmorphism rounded-3xl p-8 text-center"
      >
        <h4 className="mb-4 text-xl font-semibold text-white">持续精进计划</h4>
        <p className="mx-auto max-w-3xl text-sm text-gray-400">
          • 每周进行数据回顾，强化数据敏感度<br />
          • 参与跨团队共创，拓宽视野与认知<br />
          • 打磨标杆项目案例，赋能团队成长
        </p>
      </motion.div>
    </div>
  </section>
);
