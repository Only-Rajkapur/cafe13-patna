import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Star, MapPin, Clock, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { CAFE_INFO, IMAGES } from '../data/cafeData'

interface HeroProps {
  onOpenReserve: () => void
}

export function Hero({ onOpenReserve }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.72], ['0%', '12%'])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-espresso-950 pt-28 pb-8 sm:pt-32"
    >
      {/* Background Architectural Photograph with Parallax */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={IMAGES.hero}
          alt="Cafe 13 Boring Road Patna warm walnut interior with hanging swing chairs"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/75 via-espresso-950/45 to-espresso-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/80 via-espresso-950/30 to-espresso-950/55" />
      </motion.div>

      {/* Main Editorial Centerpiece */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col px-5 py-12 sm:px-8 lg:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mb-6 inline-flex w-fit items-center gap-3 rounded-full border border-brass-400/35 bg-espresso-950/55 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3 w-3 text-brass-300" />
          <span className="text-[10px] font-medium tracking-[0.3em] text-brass-200 uppercase sm:text-[11px]">
            Surya Crystal · Boring Canal Road · Patna
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-serif text-5xl font-light leading-[0.98] tracking-[-0.015em] text-cream-50 sm:text-7xl lg:text-[6.2rem]"
        >
          Where Patna slows down to{' '}
          <span className="brass-text font-normal italic">savour.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5 }}
          className="mt-6 max-w-xl text-sm font-light leading-relaxed text-cream-200/85 sm:text-base"
        >
          Warm amber light, suspended swing chairs, slow-poured espresso, thick Belgian shakes &
          blistered sourdough pizzas — an intimate sanctuary built for unhurried evenings in the
          heart of Boring Road.
        </motion.p>

        {/* Dual Luxury CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={onOpenReserve}
            className="group inline-flex items-center gap-3 rounded-full bg-brass-400 px-8 py-4 text-[11px] font-semibold tracking-[0.24em] text-espresso-950 uppercase transition-all hover:bg-brass-300 hover:shadow-[0_12px_40px_rgba(212,176,122,0.4)]"
          >
            Reserve a Swing Table
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>
          <a
            href="#menu"
            className="inline-flex items-center gap-3 rounded-full border border-cream-200/30 bg-espresso-950/45 px-8 py-4 text-[11px] font-medium tracking-[0.24em] text-cream-50 uppercase backdrop-blur-md transition-all hover:border-brass-300 hover:text-brass-200"
          >
            Explore the Menu
          </a>
        </motion.div>

        {/* Floating Heritage Seal (Desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="pointer-events-none absolute right-10 bottom-10 hidden lg:block"
        >
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-brass-400/35 bg-espresso-950/45 backdrop-blur-sm">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-slow-spin">
              <defs>
                <path
                  id="heroSeal"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#E5CA9B"
                fontSize="8.2"
                letterSpacing="3.4"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                <textPath href="#heroSeal">
                  • ARTISANAL COFFEE • KITCHEN • PATNA •
                </textPath>
              </text>
            </svg>
            <span className="font-display text-2xl tracking-wider text-brass-300">13</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Meta Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.8 }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <div className="grid grid-cols-2 gap-4 border-t border-brass-400/20 pt-5 text-xs sm:grid-cols-4">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-400" />
            <div>
              <p className="text-[10px] tracking-[0.22em] text-brass-300/80 uppercase">Location</p>
              <p className="mt-0.5 text-cream-100/90">Surya Crystal, Anandpuri</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-400" />
            <div>
              <p className="text-[10px] tracking-[0.22em] text-brass-300/80 uppercase">Hours</p>
              <p className="mt-0.5 text-cream-100/90">{CAFE_INFO.hoursDisplay}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-brass-400 text-brass-400" />
            <div>
              <p className="text-[10px] tracking-[0.22em] text-brass-300/80 uppercase">
                Guest Rating
              </p>
              <p className="mt-0.5 text-cream-100/90">
                {CAFE_INFO.rating} / 5 ({CAFE_INFO.reviewCount})
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 font-mono text-xs text-brass-400">₹</span>
            <div>
              <p className="text-[10px] tracking-[0.22em] text-brass-300/80 uppercase">
                Avg. For Two
              </p>
              <p className="mt-0.5 text-cream-100/90">₹600 – ₹1,000 approx.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
