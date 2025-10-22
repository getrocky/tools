import { motion } from 'framer-motion';

export const CoverSection = () => (
  <section id="cover" className="section-container relative">
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
    </div>
    <div className="relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <h1 className="mb-6 text-6xl font-bold leading-tight md:text-7xl lg:text-8xl xl:text-9xl">
          <span className="text-gradient">信息流广告</span>
        </h1>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <h2 className="mb-12 text-3xl font-light text-gray-300 md:text-4xl lg:text-5xl">
          季度运营复盘
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p className="mx-auto max-w-2xl text-lg text-gray-400 md:text-xl">
          2024 Q4 · 数据驱动增长，创新引领未来
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="mt-12"
      >
        <button
          type="button"
          className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
          onClick={() => {
            document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          开始探索
          <svg
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </motion.div>
    </div>
  </section>
);
