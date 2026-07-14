import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'What is NEXORA?',
    a: 'NEXORA is a next-generation Web3 platform that provides users with secure digital asset management, decentralized finance tools, and blockchain-powered financial services. It combines enterprise-grade security with an intuitive interface built for both beginners and DeFi professionals.',
  },
  {
    q: 'How does blockchain security work on NEXORA?',
    a: 'NEXORA uses multi-layer security including formal verification of smart contracts, hardware-level encryption, multi-signature wallets, and real-time on-chain monitoring. All contracts are audited by leading firms including CertiK and Trail of Bits, and protected by a $5M bug bounty program.',
  },
  {
    q: 'How can I buy $NXR tokens?',
    a: '$NXR tokens are available on major decentralized exchanges including Uniswap and SushiSwap, as well as centralized exchanges. You can also purchase directly through the NEXORA platform using ETH, USDC, or USDT. Simply connect your wallet, navigate to the Buy tab, and follow the on-screen instructions.',
  },
  {
    q: 'Which wallets are supported?',
    a: 'NEXORA supports all major Web3 wallets including MetaMask, Coinbase Wallet, WalletConnect (300+ wallets), Phantom, Ledger, and Trezor hardware wallets. We also support multi-sig wallets for institutions and DAO treasuries via Gnosis Safe integration.',
  },
  {
    q: 'What are the fees on NEXORA?',
    a: 'NEXORA charges a flat 0.1% trading fee — among the lowest in the industry. There are no deposit or withdrawal fees. Gas costs are paid to the Ethereum network and vary by congestion, but our Layer-2 integration reduces them by up to 95% compared to mainnet transactions.',
  },
  {
    q: 'Is NEXORA available in my country?',
    a: 'NEXORA is available in 180+ countries worldwide. The platform operates in a fully non-custodial manner, meaning you always retain control of your assets. A small number of jurisdictions have regulatory restrictions on certain DeFi features — check our Terms of Service for a full list.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(37,99,235,0.05) 0%, transparent 60%)' }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="section-eyebrow">FAQ</span>
          <h2 className="mt-5 text-4xl lg:text-5xl font-black text-white">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Got a question? We've got answers. Can't find what you're looking for?{' '}
            <a href="#" className="text-purple-400 hover:text-purple-300 underline underline-offset-2">Contact support</a>.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <div
                  className="glass-card rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
                  style={{
                    borderColor: isOpen ? 'rgba(168,85,247,0.3)' : undefined,
                    background: isOpen ? 'rgba(139,92,246,0.06)' : undefined,
                  }}
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                >
                  {/* Question row */}
                  <div className="flex items-center justify-between gap-4 p-6">
                    <h3 className="text-base font-semibold text-white leading-snug">{faq.q}</h3>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.05)',
                        border: isOpen ? '1px solid rgba(168,85,247,0.4)' : '1px solid rgba(255,255,255,0.08)',
                        color: isOpen ? '#c084fc' : '#9ca3af',
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/[0.06] pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
