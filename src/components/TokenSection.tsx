import { useState } from 'react'
import { motion } from 'framer-motion'

const CONTRACT = '0x742d35Cc6634C0532925a3b8D4C8d1a93b8392'

const tokenStats = [
  { label: 'Total Supply', value: '1,000,000,000', sub: 'NXR Tokens' },
  { label: 'Blockchain', value: 'Ethereum', sub: 'ERC-20 Standard' },
  { label: 'Initial Price', value: '$0.025', sub: 'USD per NXR' },
  { label: 'Market Cap', value: '$25M', sub: 'At Launch' },
]

export default function TokenSection() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section id="token" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 30% 50%, rgba(88,28,135,0.09) 0%, transparent 60%)' }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 80% at 80% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="section-eyebrow">Native Token</span>
          <h2 className="mt-5 text-4xl lg:text-5xl font-black text-white">
            The <span className="gradient-text">$NXR</span> Token
          </h2>
          <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto">
            Power the NEXORA ecosystem, earn rewards and participate in governance with $NXR.
          </p>
        </motion.div>

        {/* Main token card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card gradient-border rounded-3xl p-8 lg:p-10 relative overflow-hidden">
            {/* Glow decoration */}
            <div
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none opacity-30"
              style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)' }}
            />

            {/* Token header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
              {/* Token logo */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #1a0a2e 0%, #0a1628 100%)',
                    border: '2px solid rgba(168,85,247,0.4)',
                    boxShadow: '0 0 40px rgba(139,92,246,0.3)',
                  }}
                >
                  <span
                    className="text-3xl font-black"
                    style={{
                      background: 'linear-gradient(135deg, #c084fc 0%, #60a5fa 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    N
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center bg-[#050505] border border-white/10">
                  <div className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg, #627eea, #4b5563)' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold text-white">NEXORA Token</h3>
                  <span
                    className="px-3 py-1 rounded-full text-sm font-bold"
                    style={{
                      background: 'rgba(168,85,247,0.15)',
                      border: '1px solid rgba(168,85,247,0.3)',
                      color: '#c084fc',
                    }}
                  >
                    $NXR
                  </span>
                </div>
                <p className="text-gray-400 mt-1 text-sm">ERC-20 Token on Ethereum Mainnet</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs font-medium">Live on Mainnet</span>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {tokenStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-card rounded-xl p-4"
                >
                  <div className="text-gray-500 text-xs mb-1">{stat.label}</div>
                  <div className="text-white font-bold text-lg leading-tight">{stat.value}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{stat.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Contract address */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex-1 glass-card rounded-xl px-4 py-3 flex items-center gap-3 min-w-0">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
                <span className="text-gray-400 text-sm font-mono truncate">
                  {CONTRACT}
                </span>
              </div>
              <motion.button
                onClick={handleCopy}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
                style={{
                  background: copied
                    ? 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(34,197,94,0.1))'
                    : 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(59,130,246,0.2))',
                  border: copied
                    ? '1px solid rgba(34,197,94,0.4)'
                    : '1px solid rgba(168,85,247,0.3)',
                  color: copied ? '#4ade80' : '#c084fc',
                }}
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                    </svg>
                    Copy Address
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
