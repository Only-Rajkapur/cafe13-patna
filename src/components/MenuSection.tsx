import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Minus, Star, ShoppingBag } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/cafeData'
import { formatINR } from '../utils/hours'

interface MenuSectionProps {
  cart: Record<string, number>
  onAdd: (item: MenuItem) => void
  onRemove: (id: string) => void
  onOpenCart: () => void
}

type DietFilter = 'all' | 'veg' | 'nonveg' | 'bestseller'

export function MenuSection({ cart, onAdd, onRemove, onOpenCart }: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategory>('All')
  const [dietFilter, setDietFilter] = useState<DietFilter>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false
      if (dietFilter === 'veg' && !item.isVeg) return false
      if (dietFilter === 'nonveg' && item.isVeg) return false
      if (dietFilter === 'bestseller' && !item.isBestseller) return false
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [category, dietFilter, query])

  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0)
  const cartTotal = MENU_ITEMS.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0)

  return (
    <section
      id="menu"
      className="relative bg-cream-50 py-24 text-espresso-900 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-mono text-[11px] tracking-[0.34em] text-brass-700 uppercase">
            Chapter 03 — The Culinary Ledger
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-espresso-950 sm:text-6xl">
            Curated <span className="italic text-brass-700">Menu & Bar</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-espresso-700/80">
            Crafted for Patna’s tastemakers — Italian classics, comfort burgers, fiery Darjeeling
            momos, Belgian thick shakes & slow-baked patisserie. Build your order below to send
            directly on WhatsApp or pre-order for your table.
          </p>
        </motion.div>

        {/* Controls Bar */}
        <div className="mt-12 space-y-5 border-y border-espresso-900/12 py-6">
          {/* Category Pills */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {MENU_CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
                    active
                      ? 'text-cream-50'
                      : 'text-espresso-700 hover:text-espresso-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeMenuCat"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-espresso-950"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>

          {/* Search + Diet Filter */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Plates' },
                  { id: 'bestseller', label: 'Bestsellers' },
                  { id: 'veg', label: 'Pure Veg' },
                  { id: 'nonveg', label: 'Non-Veg' },
                ] as { id: DietFilter; label: string }[]
              ).map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => setDietFilter(chip.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-all ${
                    dietFilter === chip.id
                      ? 'border-brass-700 bg-brass-600/15 text-espresso-950 font-semibold'
                      : 'border-espresso-900/15 text-espresso-700 hover:border-brass-600'
                  }`}
                >
                  {chip.id === 'veg' && (
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  )}
                  {chip.id === 'nonveg' && (
                    <span className="h-2 w-2 rounded-full bg-red-600" />
                  )}
                  {chip.id === 'bestseller' && (
                    <Star className="h-3 w-3 fill-brass-600 text-brass-600" />
                  )}
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-espresso-700/60" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pizza, KitKat, pasta…"
                className="w-full rounded-full border border-espresso-900/15 bg-cream-100/80 py-2.5 pl-10 pr-4 text-xs text-espresso-950 placeholder:text-espresso-700/50 focus:border-brass-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Fine-Dining Menu Ledger Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const qty = cart[item.id] || 0
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col justify-between border-b border-espresso-900/12 py-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Veg / Non-Veg Square Mark */}
                        <span
                          title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                          className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${
                            item.isVeg ? 'border-emerald-700' : 'border-red-700'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.isVeg ? 'bg-emerald-700' : 'bg-red-700'
                            }`}
                          />
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-espresso-950 sm:text-[1.4rem]">
                          {item.name}
                        </h3>
                        {item.isSignature && (
                          <span className="border border-brass-700/40 bg-brass-500/15 px-2 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-brass-700 uppercase">
                            House 13
                          </span>
                        )}
                        {item.isBestseller && !item.isSignature && (
                          <span className="text-[9px] font-semibold tracking-[0.18em] text-brass-700 uppercase">
                            · Bestseller
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-espresso-700/80 sm:text-[13px]">
                        {item.description}
                      </p>

                      {item.pairing && (
                        <p className="mt-2 text-[11px] text-brass-700 italic">
                          Pairs beautifully with: {item.pairing}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-3">
                      <span className="font-mono text-sm font-semibold text-espresso-950 sm:text-base">
                        {formatINR(item.price)}
                      </span>

                      {qty === 0 ? (
                        <button
                          onClick={() => onAdd(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-espresso-900/25 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-espresso-950 uppercase transition-all hover:border-espresso-950 hover:bg-espresso-950 hover:text-cream-50"
                        >
                          <Plus className="h-3 w-3" />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-full bg-espresso-950 px-2 py-1 text-cream-50">
                          <button
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-brass-500/30"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[14px] text-center font-mono text-xs">{qty}</span>
                          <button
                            onClick={() => onAdd(item)}
                            aria-label={`Add ${item.name}`}
                            className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-brass-500/30"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-serif text-2xl text-espresso-800">No dishes match that filter.</p>
            <button
              onClick={() => {
                setCategory('All')
                setDietFilter('all')
                setQuery('')
              }}
              className="mt-4 rounded-full border border-espresso-900/25 px-5 py-2 text-xs tracking-[0.18em] uppercase hover:bg-espresso-950 hover:text-cream-50"
            >
              Reset Menu Filters
            </button>
          </div>
        )}

        {/* Footnote + Inline Bag CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-xs text-espresso-700/70 sm:flex-row">
          <p className="italic">
            * Indicative dine-in menu pricing. GST (5%) & customization charges apply at billing.
          </p>
          {cartCount > 0 && (
            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-3 rounded-full bg-espresso-950 px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-brass-200 uppercase shadow-lg transition-transform hover:scale-[1.02]"
            >
              <ShoppingBag className="h-4 w-4 text-brass-400" />
              Review Bag ({cartCount}) · {formatINR(cartTotal)}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
