const ITEMS = [
  'Signature Swing Chairs',
  'Chilli Paneer Sourdough',
  'Belgian KitKat Shake',
  'Lotus Biscoff Cheesecake',
  'Truffle Alfredo Pasta',
  'Crispy Brioche Burger',
  'Iced Caramel Mocha',
  'Boring Canal Road · Patna',
]

export function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS]
  return (
    <div className="relative overflow-hidden border-y border-brass-500/25 bg-espresso-950 py-4">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-serif text-lg tracking-[0.06em] text-brass-200/90 italic sm:text-xl">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-brass-500/70" />
          </div>
        ))}
      </div>
    </div>
  )
}
