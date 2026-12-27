import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Copy,
  Check,
  MessageCircle,
  Instagram,
} from 'lucide-react'
import { useState } from 'react'
import { CAFE_INFO } from '../data/cafeData'
import { getCafeStatus } from '../utils/hours'

interface LocationSectionProps {
  onOpenReserve: () => void
}

export function LocationSection({ onOpenReserve }: LocationSectionProps) {
  const [copied, setCopied] = useState(false)
  const status = getCafeStatus()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.fullAddress)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="visit" className="relative bg-espresso-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 border-b border-brass-500/20 pb-8"
        >
          <p className="font-mono text-[11px] tracking-[0.3em] text-brass-400 uppercase">
            Chapter 06 — Find Us
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-cream-50 sm:text-6xl">
            Visit <span className="italic text-brass-300">Boring Road’s</span> Sanctuary.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brass-500/35 text-brass-300">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.26em] text-brass-400 uppercase">Address</p>
                  <p className="mt-1.5 text-base font-medium text-cream-50">
                    {CAFE_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-cream-300/80">{CAFE_INFO.addressLine2}</p>
                  <p className="text-sm text-cream-300/80">{CAFE_INFO.addressLine3}</p>
                  <button
                    onClick={handleCopy}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-brass-300 uppercase transition-colors hover:text-brass-200"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Address Copied' : 'Copy Address'}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brass-500/35 text-brass-300">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.26em] text-brass-400 uppercase">
                    Opening Hours
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-brass-400'
                      }`}
                    />
                    <span className="text-sm font-medium text-cream-50">{status.label}</span>
                  </div>
                  <p className="mt-1 text-sm text-cream-300/80">{CAFE_INFO.daysDisplay}</p>
                  <p className="text-sm text-cream-300/80">{CAFE_INFO.hoursDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brass-500/35 text-brass-300">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.26em] text-brass-400 uppercase">
                    Direct Line
                  </p>
                  <a
                    href={`tel:${CAFE_INFO.phoneRaw}`}
                    className="mt-1.5 block font-mono text-lg text-cream-50 transition-colors hover:text-brass-300"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-cream-400">
                    For swing table requests, cakes & group bookings
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onOpenReserve}
                className="rounded-full bg-brass-400 px-6 py-3 text-[11px] font-semibold tracking-[0.22em] text-espresso-950 uppercase transition-all hover:bg-brass-300"
              >
                Book a Table
              </button>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Hello Cafe 13 Patna! I would like to enquire about a table reservation at Boring Road.',
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream-100/25 px-5 py-3 text-[11px] font-medium tracking-[0.2em] text-cream-100 uppercase transition-all hover:border-brass-300 hover:text-brass-200"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream-100/25 px-5 py-3 text-[11px] font-medium tracking-[0.2em] text-cream-100 uppercase transition-all hover:border-brass-300 hover:text-brass-200"
              >
                <Navigation className="h-3.5 w-3.5" />
                Directions
              </a>
            </div>
          </div>

          {/* Architectural Dark Styled Location Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden border border-brass-500/25 bg-espresso-950 lg:col-span-7"
          >
            {/* Subtle Architectural Grid Canvas simulating bespoke dark map */}
            <div
              className="relative flex min-h-[380px] flex-col justify-between p-8 sm:min-h-[430px] sm:p-10"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(196,154,94,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(196,154,94,0.08) 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
            >
              {/* Stylized Canal Road Diagonal */}
              <svg
                viewBox="0 0 800 500"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
                preserveAspectRatio="none"
              >
                <path
                  d="M -40 420 Q 220 340, 410 250 T 860 60"
                  fill="none"
                  stroke="#C49A5E"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 120 -20 Q 260 220, 410 250 T 680 540"
                  fill="none"
                  stroke="rgba(245,239,230,0.22)"
                  strokeWidth="1.5"
                />
                <path
                  d="M -20 180 L 820 260"
                  fill="none"
                  stroke="rgba(245,239,230,0.14)"
                  strokeWidth="1"
                />
              </svg>

              {/* Top Landmark Chips */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="border border-brass-500/35 bg-espresso-950/90 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.22em] text-brass-300 uppercase">
                  25.6164° N · 85.1213° E
                </span>
                <span className="border border-cream-100/15 bg-espresso-950/90 px-3.5 py-1.5 text-[10px] tracking-[0.2em] text-cream-300 uppercase">
                  Landmark: Opp. Karlo Automobiles
                </span>
              </div>

              {/* Center Glowing Pin */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8 text-center">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brass-400/20" />
                  <span className="absolute inset-3 rounded-full border border-brass-400/40" />
                  <div className="relative flex h-14 w-14 items-center justify-center border border-brass-300 bg-espresso-950 shadow-[0_0_40px_rgba(196,154,94,0.45)]">
                    <span className="font-display text-xl text-brass-200">13</span>
                  </div>
                </div>
                <p className="mt-5 font-serif text-3xl text-cream-50">Cafe 13 · Surya Crystal</p>
                <p className="mt-1 text-xs tracking-[0.22em] text-brass-300 uppercase">
                  Boring Canal Road · Anandpuri · Patna
                </p>
              </div>

              {/* Bottom Directions Bar */}
              <div className="relative z-10 flex flex-col items-start justify-between gap-4 border-t border-brass-500/20 pt-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-xs text-cream-300/80">
                  <Instagram className="h-3.5 w-3.5 text-brass-400" />
                  <span>Follow {CAFE_INFO.instagram} for weekend acoustics & new drops</span>
                </div>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass-400 px-5 py-2.5 text-[10px] font-bold tracking-[0.22em] text-espresso-950 uppercase transition-colors hover:bg-brass-300"
                >
                  Open in Google Maps
                  <Navigation className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
