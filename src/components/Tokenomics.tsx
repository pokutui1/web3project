import { motion } from 'framer-motion'

const segments = [
  { label: 'Community', pct: 45, color: '#a855f7' },
  { label: 'Liquidity', pct: 25, color: '#3b82f6' },
  { label: 'Development', pct: 20, color: '#22d3ee' },
  { label: 'Marketing', pct: 10, color: '#f59e0b' },
]

function buildConicGradient(segs: typeof segments) {
  let acc = 0
  const parts = segs.map((s) => {
    const from = acc
    acc += s.pct
    return `${s.color} ${from}% ${acc}%`
  })
  return `conic-gradient(${parts.join(', ')})`
}

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(88,28,135,0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">Token Distribution</span>
          <h2 className="mt-5 text-4xl lg:text-5xl font-black text-white">
            <span className="gradient-text">Tokenomics</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto">
            Designed for long-term sustainability, fairness and community-driven growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Donut chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              {/* Outer glow */}
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-30"
                style={{ background: buildConicGradient(segments) }}
              />
              {/* Donut */}
              <div
                className="relative w-full h-full rounded-full"
                style={{ background: buildConicGradient(segments) }}
              >
                {/* Center hole */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{ inset: '20%', background: '#050505', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8)' }}
                >
                  <div className="text-center">
                    <div
                      className="text-2xl lg:text-3xl font-black"
                      style={{
                        background: 'linear-gradient(135deg, #c084fc 0%, #60a5fa 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      1B
                    </div>
                    <div className="text-gray-400 text-xs font-medium">Total Supply</div>
                    <div className="text-gray-500 text-xs mt-0.5">$NXR</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="space-y-4"
          >
            {segments.map((seg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="glass-card rounded-xl p-5 flex items-center gap-4 group hover:border-white/15 transition-colors cursor-default"
              >
                {/* Color dot */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${seg.color}18`,
                    border: `1.5px solid ${seg.color}40`,
                    boxShadow: `0 0 16px ${seg.color}20`,
                  }}
                >
                  <div className="w-5 h-5 rounded-full" style={{ background: seg.color }} />
                </div>

                {/* Label */}
                <div className="flex-1 min-w-0">
                  <div className="text-white font-semibold text-base">{seg.label}</div>
                  <div className="text-gray-500 text-xs mt-0.5">
                    {(10_000_000_000 * seg.pct / 100).toLocaleString()} tokens
                  </div>
                </div>

                {/* Percentage */}
                <div className="flex flex-col items-end">
                  <div className="text-2xl font-black" style={{ color: seg.color }}>{seg.pct}%</div>
                  {/* Mini bar */}
                  <div className="w-20 h-1.5 rounded-full bg-white/5 mt-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${seg.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: seg.color }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
