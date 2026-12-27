import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X, CalendarCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getCafeStatus } from '../utils/hours'

interface NavbarProps {
  cartCount: number
  onOpenCart: () => void
  onOpenReserve: () => void
}

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Signatures', href: '#signatures' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Celebrations', href: '#events' },
  { label: 'Visit', href: '#visit' },
]

export function Navbar({ cartCount, onOpenCart, onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const status = getCafeStatus()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'glass-espresso shadow-[0_18px_50px_rgba(0,0,0,0.55)]'
                : 'border border-cream-100/10 bg-espresso-950/35 backdrop-blur-md'
            }`}
          >
            {/* Brand Mark */}
            <a href="#top" className="group flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center border border-brass-400/50 transition-colors group-hover:border-brass-300">
                <span className="font-display text-sm font-medium tracking-wider text-brass-300">
                  13
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm tracking-[0.26em] text-cream-50 uppercase">
                  Cafe 13
                </span>
                <span className="mt-1 hidden text-[9px] tracking-[0.28em] text-brass-300/80 uppercase sm:block">
                  Boring Road · Patna
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <nav className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[11px] font-medium tracking-[0.22em] text-cream-200/85 uppercase transition-colors hover:text-brass-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-cream-100/10 bg-espresso-950/60 px-3 py-1.5 xl:flex">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-brass-400'
                  }`}
                />
                <span className="text-[10px] tracking-[0.18em] text-cream-200/90 uppercase">
                  {status.label}
                </span>
              </div>

              <button
                onClick={onOpenCart}
                aria-label="Open order bag"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-brass-500/30 bg-espresso-900/70 text-cream-100 transition-all hover:border-brass-300 hover:text-brass-300"
              >
                <ShoppingBag className="h-4 w-4" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-brass-400 px-1 text-[10px] font-bold text-espresso-950"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              <button
                onClick={onOpenReserve}
                className="hidden items-center gap-2 rounded-full bg-brass-400 px-5 py-2 text-[11px] font-semibold tracking-[0.2em] text-espresso-950 uppercase transition-all hover:bg-brass-300 hover:shadow-[0_0_24px_rgba(212,176,122,0.4)] sm:inline-flex"
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                Reserve
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/15 text-cream-100 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-espresso-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center border border-brass-400/50">
                    <span className="font-display text-sm text-brass-300">13</span>
                  </div>
                  <span className="font-display text-sm tracking-[0.28em] text-cream-50 uppercase">
                    Cafe 13
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/20 text-cream-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-5 py-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-4 border-b border-cream-100/10 pb-3"
                  >
                    <span className="font-mono text-xs text-brass-400">0{i + 1}</span>
                    <span className="font-serif text-3xl text-cream-50">{link.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenReserve()
                  }}
                  className="w-full rounded-full bg-brass-400 py-3.5 text-xs font-semibold tracking-[0.24em] text-espresso-950 uppercase"
                >
                  Reserve Your Table
                </button>
                <p className="text-center text-xs tracking-wider text-cream-400">
                  Surya Crystal · Boring Canal Road · Patna
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
