import { motion } from 'framer-motion'

const highlights = [
  { icon: '🔐', text: 'Military-grade encryption' },
  { icon: '⚡', text: 'Sub-second transactions' },
  { icon: '🌍', text: 'Available in 180+ countries' },
  { icon: '📊', text: '$50M+ in managed assets' },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute -left-64 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(88,28,135,0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 relative"
          >
            {/* Main abstract graphic */}
            <div className="relative w-full max-w-md mx-auto">
              {/* Outer glow */}
              <div
                className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
              />
              {/* Card body */}
              <div className="relative glass-card rounded-3xl p-8 gradient-border">
                {/* Abstract blockchain graphic */}
                <svg viewBox="0 0 400 320" className="w-full h-auto" fill="none">
                  {/* Grid background */}
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(168,85,247,0.1)" strokeWidth="0.5"/>
                    </pattern>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8"/>
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>
                  <rect width="400" height="320" fill="url(#grid)" rx="12"/>

                  {/* Nodes */}
                  {[
                    [80, 80], [200, 60], [320, 90],
                    [60, 180], [200, 200], [340, 160],
                    [100, 270], [200, 260], [300, 275],
                  ].map(([cx, cy], i) => (
                    <g key={i} filter="url(#glow)">
                      <circle cx={cx} cy={cy} r="18" fill="rgba(139,92,246,0.15)" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5" />
                      <circle cx={cx} cy={cy} r="6" fill="url(#lineGrad)" />
                    </g>
                  ))}

                  {/* Connection lines */}
                  {[
                    [80,80, 200,60], [200,60, 320,90],
                    [80,80, 60,180], [200,60, 200,200],
                    [320,90, 340,160], [60,180, 200,200],
                    [200,200, 340,160], [60,180, 100,270],
                    [200,200, 200,260], [340,160, 300,275],
                    [100,270, 200,260], [200,260, 300,275],
                  ].map(([x1,y1,x2,y2], i) => (
                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#lineGrad)" strokeWidth="1" opacity="0.4" />
                  ))}

                  {/* Data flow pulses */}
                  <circle cx="200" cy="60" r="24" fill="none" stroke="rgba(168,85,247,0.3)" strokeWidth="1">
                    <animate attributeName="r" values="18;34;18" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
                  </circle>
                </svg>

                {/* Overlay stats */}
                <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                  <div className="flex-1 glass-card rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-500">Block Height</div>
                    <div className="text-sm font-bold text-purple-400 font-mono">18,492,041</div>
                  </div>
                  <div className="flex-1 glass-card rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-500">Gas (Gwei)</div>
                    <div className="text-sm font-bold text-blue-400 font-mono">14.2</div>
                  </div>
                  <div className="flex-1 glass-card rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-500">TPS</div>
                    <div className="text-sm font-bold text-cyan-400 font-mono">12,500</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="order-1 lg:order-2 space-y-6"
          >
            <span className="section-eyebrow">About The Project</span>

            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">
              Built for the <span className="gradient-text">next era</span> of finance
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              NEXORA is a next-generation Web3 platform that allows users to manage digital
              assets, access decentralized finance tools and participate in the future of
              blockchain technology.
            </p>
            <p className="text-gray-500 leading-relaxed">
              We're building the infrastructure layer that powers DeFi applications with
              enterprise-grade security, institutional liquidity, and a developer-first
              experience that scales to billions of users.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="flex items-center gap-3 p-3 glass-card rounded-xl"
                >
                  <span className="text-xl">{h.icon}</span>
                  <span className="text-sm text-gray-300">{h.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#features"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex btn-primary px-7 py-3.5 rounded-xl text-sm font-semibold text-white mt-2"
            >
              <span>Explore Features</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
