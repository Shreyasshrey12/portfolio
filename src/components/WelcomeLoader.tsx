import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export function WelcomeLoader() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(!prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false)
      return
    }

    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 1450)

    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Welcome loading screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#05070e] px-4"
        >
          {/* Ambient background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="bg-grid-pattern absolute inset-0 opacity-30" />
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[120px]" />
          </div>

          <div className="relative flex flex-col items-center text-center">
            {/* Monogram */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-blue-600/25 via-cyan-500/20 to-violet-600/25 font-display text-xl font-bold tracking-wider text-white shadow-[0_0_40px_rgba(34,211,238,0.2)]"
            >
              SDR
            </motion.div>

            {/* Welcome Text */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400"
            >
              Welcome
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Shreyas D R
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="mt-1.5 text-xs text-slate-400 sm:text-sm"
            >
              Data Analyst • Python • AI/ML • Computer Vision
            </motion.p>

            {/* Progress Bar */}
            <div className="mt-7 h-1 w-48 overflow-hidden rounded-full bg-slate-800/90 sm:w-56">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
              />
            </div>

            {/* Skip */}
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 text-xs font-medium text-slate-500 transition-colors hover:text-slate-300"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
