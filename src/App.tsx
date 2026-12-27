import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Check } from 'lucide-react'
import { MENU_ITEMS, type MenuItem } from './data/cafeData'
import { Preloader } from './components/Preloader'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { MarqueeStrip } from './components/MarqueeStrip'
import { StorySection } from './components/StorySection'
import { SignatureShowcase } from './components/SignatureShowcase'
import { MenuSection } from './components/MenuSection'
import { AtmosphereGallery } from './components/AtmosphereGallery'
import { PrivateEvents } from './components/PrivateEvents'
import { ReviewsSection } from './components/ReviewsSection'
import { LocationSection } from './components/LocationSection'
import { Footer } from './components/Footer'
import { ReservationModal } from './components/ReservationModal'
import { CartDrawer } from './components/CartDrawer'
import { MobileBottomBar } from './components/MobileBottomBar'

export function App() {
  const [, setPreloaded] = useState(false)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [reserveOpen, setReserveOpen] = useState(false)
  const [reserveZone, setReserveZone] = useState('swing')
  const [reserveOccasion, setReserveOccasion] = useState('Casual Hangout')
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2200)
  }, [])

  const handleAdd = useCallback(
    (item: MenuItem) => {
      setCart((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }))
      showToast(`Added ${item.name} to bag`)
    },
    [showToast],
  )

  const handleQuickAddById = useCallback(
    (menuId: string) => {
      const found = MENU_ITEMS.find((m) => m.id === menuId)
      if (found) handleAdd(found)
    },
    [handleAdd],
  )

  const handleRemove = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev }
      if ((next[id] || 0) <= 1) delete next[id]
      else next[id] -= 1
      return next
    })
  }, [])

  const handleClearCart = useCallback(() => setCart({}), [])

  const openReserveWith = useCallback((zone = 'swing', occasion = 'Casual Hangout') => {
    setReserveZone(zone)
    setReserveOccasion(occasion)
    setReserveOpen(true)
  }, [])

  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-espresso-900 text-cream-100">
        <div className="grain-overlay" />
        <Preloader onComplete={() => setPreloaded(true)} />

        <Navbar
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenReserve={() => openReserveWith('swing', 'Casual Hangout')}
        />

        <main>
          <Hero onOpenReserve={() => openReserveWith('swing', 'Date Night')} />
          <MarqueeStrip />
          <StorySection />
          <SignatureShowcase onQuickAdd={handleQuickAddById} />
          <MenuSection
            cart={cart}
            onAdd={handleAdd}
            onRemove={handleRemove}
            onOpenCart={() => setCartOpen(true)}
          />
          <AtmosphereGallery />
          <PrivateEvents
            onSelectPackage={(zone, occasion) => openReserveWith(zone, occasion)}
          />
          <ReviewsSection />
          <LocationSection onOpenReserve={() => openReserveWith('swing', 'Casual Hangout')} />
        </main>

        <Footer />

        <MobileBottomBar
          cartCount={cartCount}
          onOpenReserve={() => openReserveWith('swing', 'Casual Hangout')}
          onOpenCart={() => setCartOpen(true)}
        />

        <ReservationModal
          open={reserveOpen}
          initialZone={reserveZone}
          initialOccasion={reserveOccasion}
          onClose={() => setReserveOpen(false)}
        />

        <CartDrawer
          open={cartOpen}
          cart={cart}
          onClose={() => setCartOpen(false)}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onClear={handleClearCart}
        />

        {/* Subtle Luxury Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-20 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2 rounded-full border border-brass-400/50 bg-espresso-950/95 px-5 py-2.5 text-xs text-brass-200 shadow-2xl backdrop-blur-md lg:bottom-8"
            >
              <Check className="h-3.5 w-3.5 text-brass-400" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
