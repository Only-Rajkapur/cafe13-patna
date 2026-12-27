import { motion } from 'framer-motion'
import { Check, Sparkles, ArrowUpRight } from 'lucide-react'
import { EVENT_PACKAGES } from '../data/cafeData'

interface PrivateEventsProps {
  onSelectPackage: (zoneId: string, occasion: string) => void
}

export function PrivateEvents({ onSelectPackage }: PrivateEventsProps) {
  return (
    <section
      id="events"
      className="relative overflow-hidden border-y border-brass-500/20 bg-espresso-950 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-brass-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.32em] text-brass-400 uppercase">
            <Sparkles className="h-3 w-3" />
            Chapter 05 — Private Gatherings
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-cream-50 sm:text-6xl">
            Celebrations <span className="italic text-brass-300">curated with care.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-cream-300/80">
            From candlelit swing tables for two to full birthday soirées with our signature 300g
            celebration cake, warm décor, and dedicated hosts.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {EVENT_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className={`relative flex flex-col justify-between p-8 transition-all ${
                pkg.featured
                  ? 'border border-brass-400/70 bg-gradient-to-b from-espresso-800 to-espresso-900 shadow-[0_24px_70px_rgba(196,154,94,0.16)]'
                  : 'border border-brass-500/20 bg-espresso-900/70 hover:border-brass-400/45'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-8 bg-brass-400 px-3.5 py-1 text-[9px] font-bold tracking-[0.26em] text-espresso-950 uppercase">
                  Most Loved in Patna
                </div>
              )}

              <div>
                <p className="font-mono text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                  {pkg.occasion}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-cream-50">{pkg.name}</h3>
                <div className="mt-5 flex items-baseline justify-between border-y border-cream-100/10 py-4">
                  <span className="font-serif text-3xl font-medium text-brass-200">
                    {pkg.priceLabel}
                  </span>
                  <span className="text-xs tracking-[0.16em] text-cream-400 uppercase">
                    {pkg.guests}
                  </span>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {pkg.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-sm text-cream-200/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectPackage(pkg.zone, pkg.name)}
                className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[11px] font-semibold tracking-[0.22em] uppercase transition-all ${
                  pkg.featured
                    ? 'bg-brass-400 text-espresso-950 hover:bg-brass-300'
                    : 'border border-brass-400/45 text-brass-200 hover:bg-brass-400 hover:text-espresso-950'
                }`}
              >
                Enquire & Reserve
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
