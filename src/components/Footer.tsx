import { useState } from 'react'
import { ArrowRight, Check, Instagram, Phone, MapPin } from 'lucide-react'
import { CAFE_INFO } from '../data/cafeData'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden border-t border-brass-500/20 bg-espresso-950 pt-20 pb-24 text-cream-200 lg:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center border border-brass-400/50">
                <span className="font-display text-lg text-brass-300">13</span>
              </div>
              <div>
                <p className="font-display text-base tracking-[0.28em] text-cream-50 uppercase">
                  Cafe 13
                </p>
                <p className="text-[10px] tracking-[0.24em] text-brass-400 uppercase">
                  Boring Road · Patna
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-cream-400">
              An intimate house of warm lighting, suspended swing chairs, slow-roasted coffee,
              artisan comfort plates & unforgettable Patna evenings.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/15 text-cream-300 transition-colors hover:border-brass-400 hover:text-brass-300"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                aria-label="Call Cafe 13"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/15 text-cream-300 transition-colors hover:border-brass-400 hover:text-brass-300"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`https://www.instagram.com/${CAFE_INFO.instagram.replace('@', '')}/`}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/15 text-cream-300 transition-colors hover:border-brass-400 hover:text-brass-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.26em] text-brass-400 uppercase">Navigate</p>
            <ul className="mt-5 space-y-3 text-xs text-cream-300/80">
              {[
                { label: 'Our Story', href: '#story' },
                { label: 'Signature Plates', href: '#signatures' },
                { label: 'Full Menu', href: '#menu' },
                { label: 'Lookbook', href: '#gallery' },
                { label: 'Celebrations', href: '#events' },
                { label: 'Visit Us', href: '#visit' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-brass-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.26em] text-brass-400 uppercase">Sanctuary</p>
            <div className="mt-5 space-y-2 text-xs leading-relaxed text-cream-300/80">
              <p>{CAFE_INFO.addressLine1}</p>
              <p>{CAFE_INFO.addressLine2}</p>
              <p>{CAFE_INFO.addressLine3}</p>
              <p className="pt-2 font-mono text-brass-200">{CAFE_INFO.phoneDisplay}</p>
              <p className="text-cream-400">{CAFE_INFO.hoursDisplay} · Daily</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.26em] text-brass-400 uppercase">
              The 13 Journal
            </p>
            <p className="mt-5 text-xs leading-relaxed text-cream-400">
              Receive seasonal menu drops, acoustic evening invites & private birthday perks.
            </p>
            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
                <Check className="h-3.5 w-3.5" />
                Welcome to the House of 13.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex items-center border-b border-brass-500/40 pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent text-xs text-cream-100 placeholder:text-cream-400/60 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="ml-2 text-brass-300 transition-transform hover:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="pointer-events-none select-none overflow-hidden border-y border-brass-500/15 py-6 text-center">
          <p className="font-display text-[clamp(3.2rem,14vw,11.5rem)] leading-[0.88] tracking-[0.18em] text-brass-500/12 uppercase">
            Cafe 13
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11px] text-cream-400/80 sm:flex-row">
          <p>© {new Date().getFullYear()} Cafe 13, Boring Road, Patna. All rights reserved.</p>
          <p>Crafted with obsessive detail for Patna’s favorite hangout.</p>
        </div>
      </div>
    </footer>
  )
}
