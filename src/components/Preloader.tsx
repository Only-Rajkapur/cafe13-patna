import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false)
      window.setTimeout(onComplete, 550)
    }, 1150)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-espresso-950"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative flex h-20 w-20 items-center justify-center border border-brass-500/40">
              <div className="absolute inset-1.5 border border-brass-500/20" />
              <span className="font-display text-3xl tracking-[0.14em] text-brass-300">13</span>
            </div>
            <p className="mt-5 font-display text-xs tracking-[0.42em] text-cream-200 uppercase">
              Cafe Thirteen
            </p>
            <p className="mt-1.5 text-[10px] tracking-[0.32em] text-cream-400 uppercase">
              Boring Road · Patna
            </p>
            <div className="mt-7 h-px w-44 overflow-hidden bg-espresso-700">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-brass-700 via-brass-300 to-brass-600"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
