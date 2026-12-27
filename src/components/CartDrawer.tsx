import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, MessageCircle, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { CAFE_INFO, MENU_ITEMS, type MenuItem } from '../data/cafeData'
import { formatINR } from '../utils/hours'

interface CartDrawerProps {
  open: boolean
  cart: Record<string, number>
  onClose: () => void
  onAdd: (item: MenuItem) => void
  onRemove: (id: string) => void
  onClear: () => void
}

export function CartDrawer({ open, cart, onClose, onAdd, onRemove, onClear }: CartDrawerProps) {
  const [orderType, setOrderType] = useState<'Dine-In Pre-Order' | 'Takeaway Pickup'>(
    'Dine-In Pre-Order',
  )
  const [customerName, setCustomerName] = useState('')

  const items = MENU_ITEMS.filter((item) => (cart[item.id] || 0) > 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)
  const gst = Math.round(subtotal * 0.05)
  const total = subtotal + gst

  const whatsappMessage = encodeURIComponent(
    `Hello Cafe 13 Patna! ☕\n\nOrder Type: ${orderType}${
      customerName ? `\nName: ${customerName}` : ''
    }\n\nItems:\n${items
      .map((item) => `• ${item.name} × ${cart[item.id]} — ${formatINR(item.price * cart[item.id])}`)
      .join('\n')}\n\nSubtotal: ${formatINR(subtotal)}\nGST (5%): ${formatINR(
      gst,
    )}\nEstimated Total: ${formatINR(total)}\n\nPlease confirm prep time at Boring Road!`,
  )

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-espresso-950/75 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[85] flex w-full max-w-md flex-col border-l border-brass-500/25 bg-espresso-900 text-cream-100 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brass-500/20 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-brass-400" />
                <div>
                  <h3 className="font-serif text-2xl leading-none text-cream-50">Your Bag</h3>
                  <p className="mt-1 text-[10px] tracking-[0.22em] text-cream-400 uppercase">
                    Cafe 13 · Boring Road
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={onClear}
                    aria-label="Clear bag"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/15 text-cream-400 hover:border-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close bag"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/20 text-cream-200 hover:border-brass-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-brass-500/30 text-brass-400">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-5 font-serif text-2xl text-cream-50">Your bag is waiting.</p>
                  <p className="mt-2 max-w-[240px] text-xs text-cream-400">
                    Add your favorite pizzas, KitKat shakes, pastas or Biscoff cheesecake from the
                    menu.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 rounded-full border border-brass-400/50 px-6 py-2.5 text-[11px] tracking-[0.2em] text-brass-200 uppercase hover:bg-brass-400 hover:text-espresso-950"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Order Mode */}
                  <div className="grid grid-cols-2 gap-2 border border-cream-100/12 bg-espresso-950 p-1">
                    {(['Dine-In Pre-Order', 'Takeaway Pickup'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderType(mode)}
                        className={`py-2 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                          orderType === mode
                            ? 'bg-brass-400 text-espresso-950'
                            : 'text-cream-300 hover:text-cream-50'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  {/* Item List */}
                  <div className="divide-y divide-cream-100/10">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-4 py-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${
                                item.isVeg ? 'bg-emerald-500' : 'bg-red-500'
                              }`}
                            />
                            <h4 className="font-serif text-lg leading-snug text-cream-50">
                              {item.name}
                            </h4>
                          </div>
                          <p className="mt-1 font-mono text-xs text-cream-400">
                            {formatINR(item.price)} each
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <span className="font-mono text-sm font-medium text-brass-200">
                            {formatINR(item.price * cart[item.id])}
                          </span>
                          <div className="inline-flex items-center gap-2 border border-cream-100/15 bg-espresso-950 px-2 py-0.5">
                            <button
                              onClick={() => onRemove(item.id)}
                              className="p-0.5 text-cream-300 hover:text-brass-300"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[14px] text-center font-mono text-xs">
                              {cart[item.id]}
                            </span>
                            <button
                              onClick={() => onAdd(item)}
                              className="p-0.5 text-cream-300 hover:text-brass-300"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] tracking-[0.22em] text-brass-300 uppercase">
                      Your Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="For your order ticket"
                      className="w-full border border-cream-100/15 bg-espresso-950 px-3.5 py-2.5 text-xs text-cream-100 placeholder:text-cream-500 focus:border-brass-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-brass-500/20 bg-espresso-950 px-6 py-5">
                <div className="space-y-1.5 text-xs text-cream-300">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5% est.)</span>
                    <span className="font-mono">{formatINR(gst)}</span>
                  </div>
                  <div className="flex justify-between border-t border-cream-100/10 pt-2.5 text-sm font-semibold text-cream-50">
                    <span>Estimated Total</span>
                    <span className="font-mono text-brass-200">{formatINR(total)}</span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${CAFE_INFO.whatsappRaw}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass-400 py-3.5 text-[11px] font-bold tracking-[0.22em] text-espresso-950 uppercase transition-colors hover:bg-brass-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Order via WhatsApp
                </a>
                <p className="mt-2.5 text-center text-[10px] text-cream-500">
                  * Final billing confirmed directly at Cafe 13 counter.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
