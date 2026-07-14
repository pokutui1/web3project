import { motion } from 'framer-motion'
import CryptoVisual from './CryptoVisual'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-grid pt-20">

      {/* Background glows */}
      <div className="hero-glow-1 -top-32 -right-32 lg:top-0 lg:right-0" />
      <div className="hero-glow-2 bottom-10 -left-20" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 70% 40%, rgba(88,28,135,0.12) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1"
          >
            {/* Eyebrow badge */}
            <motion.div variants={item}>
              <span className="section-eyebrow">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                Web3 Next Generation Platform
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
            >
              <span className="text-white">The Future of</span>
              <br />
              <span className="animate-shimmer">Decentralized</span>
              <br />
              <span className="text-white">Finance</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={item}
              className="mt-6 text-lg text-gray-400 max-w-xl leading-relaxed"
            >
              Secure, fast and transparent digital asset management powered by
              blockchain technology. Join the financial revolution.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#features"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white text-center"
              >
                <span>Launch App</span>
              </motion.a>
              <motion.a
                href="#about"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-secondary px-8 py-4 rounded-xl text-base font-semibold text-white text-center"
              >
                Read Whitepaper
              </motion.a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={item}
              className="mt-10 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {['#a855f7', '#3b82f6', '#22d3ee', '#818cf8', '#f59e0b'].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#050505]"
                    style={{ backgroundColor: color + '80', background: `radial-gradient(circle, ${color} 0%, ${color}60 100%)` }}
                  />
                ))}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">100K+ Users</div>
                <div className="text-gray-500 text-xs">already joined the network</div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-white/10" />
              <div className="hidden sm:block">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">4.9 / 5 rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="order-1 lg:order-2"
          >
            <CryptoVisual />
          </motion.div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  )
}
