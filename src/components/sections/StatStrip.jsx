import { Box, PackageCheck, Sparkles, Heart } from 'lucide-react'

const stats = [
  { label: 'Instant Pick Up in Ibadan', icon: Box },
  { label: 'Nationwide Delivery', icon: PackageCheck },
  { label: 'Pieces from ₦3,000', icon: Sparkles },
  { label: 'One Year of Style, Trust and Love', icon: Heart },
]

export default function StatStrip() {
  return (
    <section className="border-y border-gold-soft/60 bg-ivory px-4 py-6">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(({ label, icon: Icon }) => (
          <div key={label} className="flex min-h-20 items-center justify-center gap-2 rounded-2xl px-2 text-center">
            <Icon className="h-5 w-5 shrink-0 text-gold-deep" />
            <p className="text-xs font-medium leading-5 text-umber">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
