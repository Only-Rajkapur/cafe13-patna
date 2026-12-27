import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GALLERY_ITEMS } from '../data/cafeData'

export function AtmosphereGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight')
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length))
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        )
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedIndex])

  return (
    <section id="gallery" className="relative bg-espresso-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-brass-500/20 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-brass-400 uppercase">
              Chapter 04 — Visual Lookbook
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-cream-50 sm:text-6xl">
              Evenings in <span className="italic text-brass-300">warm amber.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-cream-300/80">
            Click any photograph to enter the full-screen lookbook from Surya Crystal, Boring Road.
          </p>
        </motion.div>

        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06 }}
              className={`group relative overflow-hidden border border-brass-500/15 text-left ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/25 bg-espresso-950/50 text-cream-100 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute right-5 bottom-5 left-5">
                <p className="font-mono text-[10px] tracking-[0.26em] text-brass-300 uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-serif text-xl text-cream-50 sm:text-2xl">{item.title}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-cream-300/80">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso-950/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <button
              aria-label="Close lightbox"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 text-cream-100 hover:border-brass-300 hover:text-brass-300"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex(
                  (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                )
              }}
              className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 bg-espresso-900/70 text-cream-100 hover:border-brass-300 hover:text-brass-300 sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-full max-w-4xl overflow-hidden border border-brass-500/30 bg-espresso-900"
            >
              <img
                src={GALLERY_ITEMS[selectedIndex].image}
                alt={GALLERY_ITEMS[selectedIndex].title}
                className="max-h-[68vh] w-full object-cover"
              />
              <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.26em] text-brass-400 uppercase">
                    {GALLERY_ITEMS[selectedIndex].category} · 0{selectedIndex + 1} / 0
                    {GALLERY_ITEMS.length}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-cream-50">
                    {GALLERY_ITEMS[selectedIndex].title}
                  </h3>
                  <p className="text-xs text-cream-300/80">
                    {GALLERY_ITEMS[selectedIndex].caption}
                  </p>
                </div>
              </div>
            </motion.div>

            <button
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
              }}
              className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 bg-espresso-900/70 text-cream-100 hover:border-brass-300 hover:text-brass-300 sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
