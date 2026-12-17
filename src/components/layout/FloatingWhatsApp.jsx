import { MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp({ hidden }) {
  if (hidden) return null
  return (
    <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-lg">
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
