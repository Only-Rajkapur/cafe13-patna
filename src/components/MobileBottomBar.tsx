import { UtensilsCrossed, CalendarCheck, Phone, ShoppingBag } from 'lucide-react'
import { CAFE_INFO } from '../data/cafeData'

interface MobileBottomBarProps {
  cartCount: number
  onOpenReserve: () => void
  onOpenCart: () => void
}

export function MobileBottomBar({ cartCount, onOpenReserve, onOpenCart }: MobileBottomBarProps) {
  return (
    <div className="fixed right-3 bottom-3 left-3 z-40 lg:hidden">
      <div className="glass-espresso grid grid-cols-4 items-center rounded-full px-2 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
        <a
          href="#menu"
          className="flex flex-col items-center gap-1 py-1 text-cream-200 hover:text-brass-300"
        >
          <UtensilsCrossed className="h-4 w-4" />
          <span className="text-[9px] tracking-[0.16em] uppercase">Menu</span>
        </a>
        <button
          onClick={onOpenReserve}
          className="flex flex-col items-center gap-1 py-1 text-brass-300"
        >
          <CalendarCheck className="h-4 w-4" />
          <span className="text-[9px] font-semibold tracking-[0.16em] uppercase">Reserve</span>
        </button>
        <a
          href={`tel:${CAFE_INFO.phoneRaw}`}
          className="flex flex-col items-center gap-1 py-1 text-cream-200 hover:text-brass-300"
        >
          <Phone className="h-4 w-4" />
          <span className="text-[9px] tracking-[0.16em] uppercase">Call</span>
        </a>
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center gap-1 py-1 text-cream-200 hover:text-brass-300"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="text-[9px] tracking-[0.16em] uppercase">Bag</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-4 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brass-400 px-1 text-[9px] font-bold text-espresso-950">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
