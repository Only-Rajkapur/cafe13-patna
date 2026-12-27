import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, Users, CheckCircle2, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CAFE_INFO, SEATING_ZONES } from '../data/cafeData'

interface ReservationModalProps {
  open: boolean
  initialZone?: string
  initialOccasion?: string
  onClose: () => void
}

const TIME_SLOTS = [
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
  '7:30 PM',
  '8:45 PM',
]

export function ReservationModal({
  open,
  initialZone = 'swing',
  initialOccasion = 'Casual Hangout',
  onClose,
}: ReservationModalProps) {
  const today = new Date().toISOString().split('T')[0]
  const [zone, setZone] = useState(initialZone)
  const [date, setDate] = useState(today)
  const [time, setTime] = useState('7:30 PM')
  const [guests, setGuests] = useState(2)
  const [occasion, setOccasion] = useState(initialOccasion)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [bookingCode, setBookingCode] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setZone(initialZone)
      setOccasion(initialOccasion)
      setBookingCode(null)
    }
  }, [open, initialZone, initialOccasion])

  const selectedZone = SEATING_ZONES.find((z) => z.id === zone) ?? SEATING_ZONES[0]

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    const code = `C13-${Math.floor(1000 + Math.random() * 9000)}`
    setBookingCode(code)
  }

  const whatsappText = encodeURIComponent(
    `Hello Cafe 13 Patna! ✨\n\nTable Request ID: ${bookingCode}\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nZone: ${selectedZone.name}\nOccasion: ${occasion}${
      note ? `\nSpecial Note: ${note}` : ''
    }\n\nPlease confirm availability at Surya Crystal, Boring Road.`,
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-espresso-950/88 p-4 backdrop-blur-lg"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-brass-500/35 bg-espresso-900 text-cream-100 shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-brass-500/20 bg-espresso-900/95 px-6 py-5 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] tracking-[0.26em] text-brass-400 uppercase">
                  Boring Canal Road · Patna
                </p>
                <h3 className="mt-1 font-serif text-2xl text-cream-50 sm:text-3xl">
                  {bookingCode ? 'Your Table Pass' : 'Reserve Your Table'}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close reservation modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/20 text-cream-200 hover:border-brass-300 hover:text-brass-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!bookingCode ? (
              <form onSubmit={handleConfirm} className="space-y-6 p-6 sm:p-8">
                {/* Seating Zone */}
                <div>
                  <label className="mb-2.5 block text-[10px] font-medium tracking-[0.24em] text-brass-300 uppercase">
                    01 · Choose Your Atmosphere
                  </label>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SEATING_ZONES.map((z) => {
                      const active = zone === z.id
                      return (
                        <button
                          key={z.id}
                          type="button"
                          onClick={() => setZone(z.id)}
                          className={`border p-3.5 text-left transition-all ${
                            active
                              ? 'border-brass-400 bg-brass-500/12'
                              : 'border-cream-100/12 bg-espresso-950/50 hover:border-brass-500/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif text-lg text-cream-50">{z.name}</span>
                            <span className="font-mono text-[10px] text-brass-300">
                              {z.capacity}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-cream-400">{z.note}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Date & Guests */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                      <Calendar className="h-3 w-3" /> Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full border border-cream-100/15 bg-espresso-950 px-3.5 py-2.5 text-sm text-cream-100 focus:border-brass-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                      <Users className="h-3 w-3" /> Guests
                    </label>
                    <div className="flex items-center justify-between border border-cream-100/15 bg-espresso-950 px-3 py-1.5">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="h-8 w-8 text-lg text-brass-300 hover:text-cream-50"
                      >
                        −
                      </button>
                      <span className="font-mono text-sm text-cream-50">
                        {guests} {guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(16, g + 1))}
                        className="h-8 w-8 text-lg text-brass-300 hover:text-cream-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                    <Clock className="h-3 w-3" /> Preferred Seating Time
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`rounded-full border px-4 py-1.5 text-xs transition-all ${
                          time === slot
                            ? 'border-brass-400 bg-brass-400 font-semibold text-espresso-950'
                            : 'border-cream-100/15 text-cream-300 hover:border-brass-400/50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full border border-cream-100/15 bg-espresso-950 px-3.5 py-2.5 text-sm text-cream-100 placeholder:text-cream-500 focus:border-brass-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full border border-cream-100/15 bg-espresso-950 px-3.5 py-2.5 text-sm text-cream-100 placeholder:text-cream-500 focus:border-brass-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full border border-cream-100/15 bg-espresso-950 px-3.5 py-2.5 text-sm text-cream-100 focus:border-brass-400 focus:outline-none"
                    >
                      <option>Casual Hangout</option>
                      <option>Date Night</option>
                      <option>Birthday Celebration</option>
                      <option>The Candlelight Table</option>
                      <option>House 13 Birthday Soirée</option>
                      <option>Bespoke Group Gathering</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10px] tracking-[0.24em] text-brass-300 uppercase">
                      Special Request
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Cake note, swing preference…"
                      className="w-full border border-cream-100/15 bg-espresso-950 px-3.5 py-2.5 text-sm text-cream-100 placeholder:text-cream-500 focus:border-brass-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-brass-400 py-4 text-xs font-bold tracking-[0.26em] text-espresso-950 uppercase transition-all hover:bg-brass-300 hover:shadow-[0_10px_35px_rgba(212,176,122,0.35)]"
                >
                  Generate Reservation Pass
                </button>
              </form>
            ) : (
              /* Gold-Foil Digital Reservation Pass */
              <div className="p-6 sm:p-8">
                <div className="border border-brass-400/60 bg-gradient-to-br from-espresso-800 via-espresso-950 to-espresso-900 p-7 text-center shadow-[inset_0_0_40px_rgba(196,154,94,0.12)]">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-brass-300" />
                  <p className="mt-3 font-mono text-[10px] tracking-[0.3em] text-brass-400 uppercase">
                    Request Ready · {bookingCode}
                  </p>
                  <h4 className="mt-2 font-serif text-3xl text-cream-50">
                    We look forward to hosting you, {name.split(' ')[0]}.
                  </h4>
                  <div className="brass-rule my-6" />
                  <div className="grid grid-cols-2 gap-4 text-left text-xs sm:grid-cols-4">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] text-cream-400 uppercase">Date</p>
                      <p className="mt-1 font-medium text-cream-50">{date}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.2em] text-cream-400 uppercase">Time</p>
                      <p className="mt-1 font-medium text-cream-50">{time}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.2em] text-cream-400 uppercase">
                        Guests
                      </p>
                      <p className="mt-1 font-medium text-cream-50">{guests}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.2em] text-cream-400 uppercase">
                        Zone
                      </p>
                      <p className="mt-1 font-medium text-brass-200">{selectedZone.name}</p>
                    </div>
                  </div>
                  <p className="mt-6 text-[11px] leading-relaxed text-cream-400">
                    * Demo reservation pass generated instantly. Tap below to send this pass on
                    WhatsApp to Cafe 13 ({CAFE_INFO.phoneDisplay}) for final live confirmation.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`https://wa.me/${CAFE_INFO.whatsappRaw}?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brass-400 py-3.5 text-xs font-bold tracking-[0.2em] text-espresso-950 uppercase hover:bg-brass-300"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-cream-100/20 px-6 py-3.5 text-xs tracking-[0.2em] text-cream-200 uppercase hover:border-brass-300"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
