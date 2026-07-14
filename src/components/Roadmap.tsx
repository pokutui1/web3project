import { motion } from 'framer-motion'

const phases = [
  {
    num: 'Phase 1',
    title: 'Project Launch',
    desc: 'Platform architecture, smart contract development, initial community building and whitepaper release.',
    items: ['Smart Contracts', 'Website Launch', 'Whitepaper', 'Community Building'],
    status: 'completed',
    color: '#a855f7',
    quarter: 'Q1 2024',
  },
  {
    num: 'Phase 2',
    title: 'Token Release',
    desc: 'Public token sale, liquidity bootstrapping, initial DEX offering and staking launch.',
    items: ['Public Sale', 'DEX Listing', 'Staking Platform', 'Governance Launch'],
    status: 'completed',
    color: '#3b82f6',
    quarter: 'Q2 2024',
  },
  {
    num: 'Phase 3',
    title: 'Exchange Listings',
    desc: 'Major CEX partnerships, cross-chain bridge integration, mobile app release and DeFi tools expansion.',
    items: ['CEX Listings', 'Cross-chain Bridge', 'Mobile App', 'DeFi Suite'],
    status: 'active',
    color: '#22d3ee',
    quarter: 'Q3-Q4 2024',
  },
  {
    num: 'Phase 4',
    title: 'Global Expansion',
    desc: 'Institutional partnerships, L2 protocol, DAO full takeover and 1M+ user milestone.',
    items: ['Institutional Tier', 'L2 Protocol', 'Full DAO', '1M Users'],
    status: 'upcoming',
    color: '#f59e0b',
    quarter: '2025+',
  },
]

const STATUS = {
  completed: { label: 'Completed', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)', text: '#4ade80', dot: '#22c55e' },
  active: { label: 'In Progress', bg: 'rgba(168,85,247,0.1)', border: 'rgba(168,85,247,0.3)', text: '#c084fc', dot: '#a855f7' },
  upcoming: { label: 'Upcoming', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.08)', text: '#6b7280', dot: '#374151' },
}

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(88,28,135,0.07) 0%, transparent 60%)' }}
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
          <span className="section-eyebrow">Roadmap</span>
          <h2 className="mt-5 text-4xl lg:text-5xl font-black text-white">
            Building the <span className="gradient-text">future</span>, step by step
          </h2>
          <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto">
            Our strategic roadmap outlines the key milestones on our journey to transforming decentralized finance.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(168,85,247,0.2) 20%, rgba(34,211,238,0.3) 55%, rgba(255,255,255,0.05) 90%, transparent 95%)' }}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, i) => {
              const s = STATUS[phase.status as keyof typeof STATUS]
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Phase dot on timeline */}
                  <div className="hidden lg:flex absolute top-[2.25rem] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center">
                    <div
                      className="w-5 h-5 rounded-full border-2"
                      style={{
                        backgroundColor: s.dot,
                        borderColor: phase.status === 'active' ? phase.color : s.dot,
                        boxShadow: phase.status === 'active' ? `0 0 16px ${phase.color}60` : 'none',
                      }}
                    >
                      {phase.status === 'completed' && (
                        <svg className="w-3 h-3 text-white m-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className="mt-0 lg:mt-12 glass-card rounded-2xl p-6 h-full transition-all duration-400 hover:border-white/15 hover:translate-y-[-4px] cursor-default"
                    style={{ opacity: phase.status === 'upcoming' ? 0.7 : 1 }}
                  >
                    {/* Quarter badge */}
                    <div className="text-xs font-mono text-gray-500 mb-3">{phase.quarter}</div>

                    {/* Phase label + status */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider" style={{ color: phase.color }}>
                        {phase.num}
                      </span>
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text }}
                      >
                        {s.label}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">{phase.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-4">{phase.desc}</p>

                    {/* Checklist */}
                    <ul className="space-y-2">
                      {phase.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-xs">
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{
                              background: phase.status !== 'upcoming' ? `${phase.color}20` : 'rgba(255,255,255,0.04)',
                              border: `1px solid ${phase.status !== 'upcoming' ? phase.color + '40' : 'rgba(255,255,255,0.08)'}`,
                            }}
                          >
                            {phase.status === 'completed' && (
                              <svg className="w-2.5 h-2.5" style={{ color: phase.color }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                            {phase.status === 'active' && (
                              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: phase.color }} />
                            )}
                          </div>
                          <span className={phase.status === 'upcoming' ? 'text-gray-600' : 'text-gray-400'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
