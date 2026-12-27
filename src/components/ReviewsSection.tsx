import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { CAFE_INFO, REVIEWS } from '../data/cafeData'

export function ReviewsSection() {
  const row = [...REVIEWS, ...REVIEWS]

  return (
    <section className="relative overflow-hidden bg-cream-100 py-24 text-espresso-900 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-brass-700 uppercase">
              Patna Voices
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-espresso-950 sm:text-6xl">
              Loved by <span className="italic text-brass-700">thousands.</span>
            </h2>
          </div>

          <div className="flex items-center gap-5 border-l-2 border-brass-600 pl-5">
            <div>
              <p className="font-serif text-5xl font-medium leading-none text-espresso-950">
                {CAFE_INFO.rating}
              </p>
              <div className="mt-1.5 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < 4
                        ? 'fill-brass-600 text-brass-600'
                        : 'fill-brass-400/50 text-brass-600'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="text-xs leading-relaxed text-espresso-700/80">
              <p className="font-semibold text-espresso-950 uppercase tracking-[0.14em]">
                {CAFE_INFO.reviewCount} Reviews
              </p>
              <p>Google · Swiggy Dineout · Justdial</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Infinite Smooth Marquee Row */}
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee items-stretch gap-6 px-4 hover:[animation-play-state:paused]">
          {row.map((review, idx) => (
            <article
              key={`${review.name}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between border border-espresso-900/12 bg-cream-50 p-7 shadow-[0_14px_40px_rgba(15,13,11,0.06)] sm:w-[370px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-brass-600 text-brass-600" />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-brass-600/40" />
                </div>
                <p className="mt-5 font-serif text-lg leading-relaxed text-espresso-900 italic">
                  “{review.quote}”
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-espresso-900/10 pt-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-espresso-950 uppercase">
                    {review.name}
                  </p>
                  <p className="text-[11px] text-espresso-700/70">{review.tag}</p>
                </div>
                <span className="text-[10px] tracking-[0.16em] text-brass-700 uppercase">
                  {review.platform}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
