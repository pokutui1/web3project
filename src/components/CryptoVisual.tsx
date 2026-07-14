import { motion } from 'framer-motion'

const ORBIT_NODES = [
  { label: 'ETH', color: '#a855f7', orbit: 110, angle: 0, speed: '18s' },
  { label: 'BTC', color: '#60a5fa', orbit: 160, angle: 72, speed: '26s' },
  { label: 'SOL', color: '#22d3ee', orbit: 130, angle: 144, speed: '22s' },
  { label: 'DeFi', color: '#c084fc', orbit: 175, angle: 216, speed: '30s' },
  { label: 'NFT', color: '#818cf8', orbit: 145, angle: 288, speed: '20s' },
]

const PARTICLES = [
  { x: '10%', y: '20%', size: 3, delay: 0, dur: 4.2 },
  { x: '85%', y: '15%', size: 2, delay: 1.1, dur: 5.1 },
  { x: '70%', y: '75%', size: 4, delay: 0.6, dur: 3.8 },
  { x: '20%', y: '80%', size: 2, delay: 2.1, dur: 4.6 },
  { x: '55%', y: '10%', size: 3, delay: 0.9, dur: 5.5 },
  { x: '90%', y: '55%', size: 2, delay: 1.7, dur: 3.5 },
  { x: '5%', y: '50%', size: 3, delay: 0.3, dur: 6.0 },
  { x: '40%', y: '90%', size: 2, delay: 1.5, dur: 4.0 },
  { x: '75%', y: '40%', size: 2, delay: 0.8, dur: 5.8 },
  { x: '30%', y: '35%', size: 3, delay: 2.4, dur: 4.3 },
  { x: '60%', y: '60%', size: 2, delay: 1.2, dur: 3.9 },
  { x: '15%', y: '65%', size: 4, delay: 0.5, dur: 5.2 },
]

export default function CryptoVisual() {
  return (
    <div className="relative w-full h-[420px] lg:h-[560px] flex items-center justify-center">
      {/* Background glow blob */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] rounded-full bg-purple-500/10 blur-3xl animate-pulse-glow" />
        <div className="absolute w-60 h-60 lg:w-80 lg:h-80 rounded-full bg-blue-500/8 blur-2xl" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-purple-400/50"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            animation: `particle-float ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* Main visualization container */}
      <div className="relative w-72 h-72 lg:w-96 lg:h-96 flex items-center justify-center">

        {/* Outermost rotating ring */}
        <div
          className="absolute rounded-full border border-white/5"
          style={{
            width: '110%', height: '110%',
            animation: 'spin-slow 40s linear infinite',
          }}
        >
          {/* Ring dots */}
          {[0, 90, 180, 270].map((deg) => (
            <div
              key={deg}
              className="absolute w-1.5 h-1.5 rounded-full bg-white/20"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${deg}deg) translateX(calc(50% + 2px)) translateY(-50%)`,
              }}
            />
          ))}
        </div>

        {/* Orbit ring 1 */}
        <div
          className="absolute rounded-full"
          style={{
            width: '80%', height: '80%',
            border: '1px dashed rgba(168,85,247,0.25)',
            animation: 'spin-slow 18s linear infinite',
          }}
        />

        {/* Orbit ring 2 */}
        <div
          className="absolute rounded-full"
          style={{
            width: '62%', height: '62%',
            border: '1px dashed rgba(59,130,246,0.2)',
            animation: 'spin-reverse 24s linear infinite',
          }}
        />

        {/* Orbiting nodes */}
        {ORBIT_NODES.slice(0, 3).map((node, i) => {
          return (
            <div
              key={node.label}
              className="absolute flex items-center justify-center"
              style={{
                width: '100%',
                height: '100%',
                animation: `spin-slow ${node.speed} linear ${i % 2 === 0 ? '' : 'reverse'} infinite`,
              }}
            >
              <div
                className="absolute text-xs font-bold rounded-full flex items-center justify-center"
                style={{
                  width: 32,
                  height: 32,
                  backgroundColor: `${node.color}18`,
                  border: `1px solid ${node.color}60`,
                  boxShadow: `0 0 12px ${node.color}40`,
                  top: `${2 + i * 15}%`,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  color: node.color,
                  animation: `spin-slow ${node.speed} linear ${i % 2 === 0 ? 'reverse' : ''} infinite`,
                }}
              >
                {node.label}
              </div>
            </div>
          )
        })}

        {/* Central coin */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-36 h-36 lg:w-44 lg:h-44 rounded-full flex items-center justify-center"
        >
          {/* Coin outer glow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(59,130,246,0.2) 50%, transparent 70%)',
              filter: 'blur(8px)',
              animation: 'pulse-glow 3s ease-in-out infinite',
            }}
          />
          {/* Coin body */}
          <div
            className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full flex items-center justify-center overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1a0a2e 0%, #0a1628 50%, #0d0824 100%)',
              border: '2px solid rgba(168,85,247,0.5)',
              boxShadow: '0 0 40px rgba(139,92,246,0.4), 0 0 80px rgba(59,130,246,0.2), inset 0 0 30px rgba(139,92,246,0.1)',
            }}
          >
            {/* Inner pattern */}
            <div className="absolute inset-0 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="rgba(168,85,247,0.8)" strokeWidth="1" />
                <polygon points="50,20 80,35 80,65 50,80 20,65 20,35" fill="none" stroke="rgba(59,130,246,0.6)" strokeWidth="0.5" />
                <polygon points="50,30 70,40 70,60 50,70 30,60 30,40" fill="none" stroke="rgba(168,85,247,0.4)" strokeWidth="0.5" />
                <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(168,85,247,0.2)" strokeWidth="0.5" />
                <line x1="10" y1="30" x2="90" y2="70" stroke="rgba(168,85,247,0.2)" strokeWidth="0.5" />
                <line x1="90" y1="30" x2="10" y2="70" stroke="rgba(168,85,247,0.2)" strokeWidth="0.5" />
              </svg>
            </div>
            {/* NXR text */}
            <div className="relative text-center z-10">
              <div
                className="text-2xl lg:text-3xl font-black tracking-widest"
                style={{
                  background: 'linear-gradient(135deg, #c084fc 0%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: 'none',
                  filter: 'drop-shadow(0 0 8px rgba(168,85,247,0.8))',
                }}
              >
                NXR
              </div>
              <div className="text-xs text-gray-400 font-medium mt-0.5">NEXORA</div>
            </div>
          </div>
        </motion.div>

        {/* Floating blockchain nodes */}
        {[
          { x: '-14%', y: '15%', label: 'BLOCK', delay: 0 },
          { x: '105%', y: '25%', label: '0x742d', delay: 0.8 },
          { x: '-18%', y: '70%', label: 'DEFI', delay: 1.5 },
          { x: '108%', y: '65%', label: 'TX', delay: 0.4 },
        ].map((node, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: node.delay }}
            className="absolute text-xs font-mono rounded-lg px-2.5 py-1.5 glass-card"
            style={{
              left: node.x,
              top: node.y,
              color: '#c084fc',
              fontSize: '0.6rem',
              letterSpacing: '0.05em',
            }}
          >
            {node.label}
          </motion.div>
        ))}

        {/* Stats badges */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-card rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap"
        >
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-gray-300 font-medium">Network Active</span>
          <span className="text-xs text-green-400 font-semibold">99.9%</span>
        </motion.div>

      </div>
    </div>
  )
}
