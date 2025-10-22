import { motion } from 'framer-motion';

export const EndSection = () => (
  <section id="end" className="section-container relative">
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/3 left-1/3 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/3 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
    </div>
    <div className="relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="mb-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl xl:text-8xl">
          <span className="text-gradient">砥砺前行</span>
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <p className="mx-auto mb-12 max-w-3xl text-xl text-gray-300 md:text-2xl">
          用数据驱动洞察，以创新引领增长。<br />
          下个季度，我们继续书写不凡。
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        viewport={{ once: true }}
        className="mb-12 text-sm uppercase tracking-[0.6em] text-gray-500"
      >
        2024 Q4 · Team Infoflow
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        viewport={{ once: true }}
      >
        <button
          type="button"
          className="group relative inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:border-primary hover:bg-primary/10"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          回到开始
          <svg
            className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </motion.div>
    </div>
  </section>
);
