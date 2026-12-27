import { CAFE_INFO } from '../data/cafeData'

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getCafeStatus(): { isOpen: boolean; label: string; detail: string } {
  try {
    const now = new Date()
    const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
    const istDate = new Date(istString)
    const hours = istDate.getHours() + istDate.getMinutes() / 60

    if (hours >= CAFE_INFO.openHour && hours < CAFE_INFO.closeHour) {
      return {
        isOpen: true,
        label: 'Open Now',
        detail: 'Until 10:30 PM IST',
      }
    }
    return {
      isOpen: false,
      label: 'Opens 11 AM',
      detail: 'Daily · 11 AM – 10:30 PM',
    }
  } catch {
    return {
      isOpen: true,
      label: 'Open Daily',
      detail: CAFE_INFO.hoursDisplay,
    }
  }
}
