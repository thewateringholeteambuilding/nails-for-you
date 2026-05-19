import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)
  const location = useLocation()
  const isContact = location.pathname === '/contact'

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 500)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible || isContact) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-terra p-3 shadow-lg">
      <a
        href="tel:+18642888058"
        className="flex items-center justify-center gap-2 text-white font-semibold text-sm py-2"
      >
        <Phone size={16} />
        Call (864) 288-8058
      </a>
    </div>
  )
}
