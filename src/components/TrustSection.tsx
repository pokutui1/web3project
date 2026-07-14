import { motion } from 'framer-motion'

const partners = [
  { name: 'ChainVault', icon: '⬡' },
  { name: 'PolygonLabs', icon: '◆' },
  { name: 'BlockFusion', icon: '⬟' },
  { name: 'MetaFinance', icon: '◈' },
  { name: 'NovaBridge', icon: '⬢' },
  { name: 'ZeroLayer', icon: '◉' },
  { name: 'QuantumDAO', icon: '⬣' },
  { name: 'PrismDEX', icon: '◇' },
]

// Duplicate for seamless loop
const all = [...partners, ...partners]

export default function TrustSection() {
  return (
    <section className="py-16 border-y border-white/[0.05] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm font-medium text-gray-500 uppercase tracking-widest"
        >
          Trusted by innovators worldwide
        </motion.p>
      </div>

      {/* Marquee track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 lg:w-48 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 lg:w-48 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-8 animate-marquee" style={{ width: 'max-content' }}>
          {all.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-3 glass-card rounded-xl whitespace-nowrap group hover:border-purple-500/30 transition-all duration-300 cursor-default"
            >
              <span className="text-xl" style={{ color: '#a855f7' }}>{p.icon}</span>
              <span className="text-gray-400 group-hover:text-gray-200 font-medium text-sm transition-colors">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
