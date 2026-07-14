import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface StatProps {
  prefix?: string
  value: number
  suffix: string
  label: string
  color: string
}

function AnimatedStat({ prefix = '', value, suffix, label, color }: StatProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    let step = 0
    const timer = setInterval(() => {
      step++
      current = Math.min(current + increment, value)
      setCount(Math.floor(current))
      if (step >= steps) clearInterval(timer)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center group"
    >
      <div
        className="text-5xl lg:text-6xl font-black mb-2 transition-all duration-300 group-hover:scale-105"
        style={{
          background: `linear-gradient(135deg, ${color} 0%, white 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: `drop-shadow(0 0 20px ${color}50)`,
        }}
      >
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-400 text-base font-medium">{label}</div>
    </motion.div>
  )
}

const stats = [
  { prefix: '$', value: 50, suffix: 'M+', label: 'Trading Volume', color: '#a855f7' },
  { prefix: '', value: 100, suffix: 'K+', label: 'Active Users', color: '#3b82f6' },
  { prefix: '', value: 99, suffix: '.9%', label: 'Uptime', color: '#22d3ee' },
  { prefix: '', value: 24, suffix: '/7', label: 'Support', color: '#f59e0b' },
]

export default function Stats() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background gradient strip */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(88,28,135,0.06) 50%, transparent 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-px h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-px h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-eyebrow">By The Numbers</span>
          <h2 className="mt-5 text-4xl lg:text-5xl font-black text-white">
            Proven at <span className="gradient-text">scale</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((s, i) => (
            <AnimatedStat key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
