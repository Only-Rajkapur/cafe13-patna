import { motion } from 'framer-motion'
import { Coffee, Flame, Armchair, Music } from 'lucide-react'
import { IMAGES } from '../data/cafeData'

const PILLARS = [
  {
    icon: Armchair,
    title: 'Iconic Swing Lounge',
    text: 'Suspended cane-and-brass swing chairs designed for effortless comfort & golden-hour photographs.',
  },
  {
    icon: Coffee,
    title: 'Small-Batch Espresso',
    text: 'Velvety cappuccinos, iced caramel mochas & cult-favorite thick KitKat shakes spun to order.',
  },
  {
    icon: Flame,
    title: 'Italian & Asian Comfort',
    text: 'From blistered Chilli Paneer pizzas and creamy pastas to gourmet brioche burgers & Darjeeling momos.',
  },
  {
    icon: Music,
    title: 'Unhurried Evenings',
    text: 'Warm tungsten glow, curated acoustic playlists, and a lively Boring Road warmth after dusk.',
  },
]

const STATS = [
  { value: '4.2★', label: 'Across Google & Dining Apps' },
  { value: '3,200+', label: 'Stories & Reviews Shared' },
  { value: '13', label: 'A Sanctuary Built Around Detail' },
  { value: '₹800', label: 'Average Table for Two' },
]

export function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-cream-100 py-24 text-espresso-900 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-espresso-900/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-brass-700 uppercase">
              Chapter 01 — The Story
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-[1.05] text-espresso-950 sm:text-6xl">
              The House of <span className="italic text-brass-700">Thirteen.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-espresso-700/85">
            Opposite Karlo Automobiles on Boring Canal Road, Cafe 13 was conceived as Patna’s
            warmest third place — where college afternoons effortlessly dissolve into candlelit
            evenings.
          </p>
        </motion.div>

        {/* Editorial Split Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Staggered Photos */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden shadow-[0_30px_70px_rgba(15,13,11,0.18)]">
              <img
                src={IMAGES.hero}
                alt="Cafe 13 walnut interiors and swing chairs"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="relative -mt-16 ml-auto mr-3 w-[56%] border-4 border-cream-100 shadow-[0_24px_55px_rgba(15,13,11,0.22)] sm:mr-6 sm:w-[48%]">
              <img
                src={IMAGES.dessert}
                alt="Lotus Biscoff baked cheesecake at Cafe 13"
                className="aspect-square w-full object-cover"
              />
              <div className="bg-espresso-950 px-3.5 py-2 text-[10px] tracking-[0.22em] text-brass-200 uppercase">
                Lotus Biscoff Ritual
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy & Pillars */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="editorial-dropcap font-serif text-xl leading-[1.6] text-espresso-900 sm:text-2xl"
            >
              In a city that moves fast along Boring Road, we built a room that invites you to
              linger. From the gentle sway of our hanging chairs to the unmistakable aroma of
              roasted Arabica and blistered sourdough crust, every corner of Cafe 13 is tuned for
              connection.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="mt-5 text-sm leading-relaxed text-espresso-700/90"
            >
              Whether it is a quiet morning cappuccino, a celebratory cake-cutting with your closest
              friends, or a Friday night debate over loaded garlic bread and KitKat shakes — the
              thirteenth hour always feels right at home here.
            </motion.p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PILLARS.map((pillar, i) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    className="border-t border-espresso-900/15 pt-4"
                  >
                    <Icon className="h-4 w-4 text-brass-700" />
                    <h3 className="mt-2.5 font-serif text-xl font-medium text-espresso-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-espresso-700/80">
                      {pillar.text}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Metrics Ledger */}
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-espresso-900/15 pt-10 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="text-center md:text-left"
            >
              <p className="font-serif text-4xl font-medium text-espresso-950 sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[11px] tracking-[0.18em] text-espresso-700/75 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
