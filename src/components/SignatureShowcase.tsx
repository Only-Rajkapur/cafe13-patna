import { motion } from 'framer-motion'
import { Plus, Sparkles } from 'lucide-react'
import { SIGNATURE_SPOTLIGHTS } from '../data/cafeData'
import { formatINR } from '../utils/hours'

interface SignatureShowcaseProps {
  onQuickAdd: (menuId: string) => void
}

export function SignatureShowcase({ onQuickAdd }: SignatureShowcaseProps) {
  return (
    <section id="signatures" className="relative bg-espresso-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-radial-gold" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 border-b border-brass-500/20 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-brass-400 uppercase">
              <Sparkles className="h-3 w-3" />
              Chapter 02 — Icons of the House
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-cream-50 sm:text-6xl">
              Four signature <span className="italic text-brass-300">obsessions.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-cream-300/80">
            The dishes Patna orders first, photographs before the first bite, and comes back for
            every weekend.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SIGNATURE_SPOTLIGHTS.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (idx % 2) * 0.1 }}
              className="group relative flex flex-col overflow-hidden border border-brass-500/20 bg-espresso-900/80 transition-colors hover:border-brass-400/50"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/20 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2 border border-brass-400/40 bg-espresso-950/75 px-3 py-1 backdrop-blur-md">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-brass-300">
                    {item.index}
                  </span>
                  <span className="h-2.5 w-px bg-brass-500/40" />
                  <span className="text-[10px] tracking-[0.2em] text-cream-200 uppercase">
                    {item.category}
                  </span>
                </div>
                <div className="absolute right-4 bottom-4 font-mono text-lg font-medium text-brass-200">
                  {formatINR(item.price)}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-cream-50 sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.14em] text-brass-300/90 uppercase">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm font-light leading-relaxed text-cream-300/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-cream-100/10 pt-5">
                  <a
                    href="#menu"
                    className="text-[11px] tracking-[0.22em] text-cream-300/80 uppercase transition-colors hover:text-brass-300"
                  >
                    See full menu
                  </a>
                  <button
                    onClick={() => onQuickAdd(item.menuId)}
                    className="inline-flex items-center gap-2 rounded-full border border-brass-400/50 bg-brass-500/10 px-4 py-2 text-[11px] font-medium tracking-[0.2em] text-brass-200 uppercase transition-all hover:bg-brass-400 hover:text-espresso-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
