import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-6xl mx-auto px-5 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-display text-2xl text-cream mb-3">Nails For You</p>
            <p className="text-sm leading-relaxed text-cream/60">
              Greenville's neighborhood nail salon. Color, care, and creativity since day one.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="font-semibold text-cream text-sm tracking-wide uppercase mb-4">Navigate</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-terra transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="hover:text-terra transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-terra transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-terra transition-colors">Contact</Link></li>
              <li><Link to="/legal" className="hover:text-terra transition-colors">Privacy & Terms</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-semibold text-cream text-sm tracking-wide uppercase mb-4">Services</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services#manicures" className="hover:text-terra transition-colors">Manicures</Link></li>
              <li><Link to="/services#pedicures" className="hover:text-terra transition-colors">Pedicures</Link></li>
              <li><Link to="/services#gel-nails" className="hover:text-terra transition-colors">Gel Nails</Link></li>
              <li><Link to="/services#nail-art" className="hover:text-terra transition-colors">Nail Art</Link></li>
              <li><Link to="/services#acrylics" className="hover:text-terra transition-colors">Acrylics</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold text-cream text-sm tracking-wide uppercase mb-4">Visit Us</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-terra mt-0.5 shrink-0" />
                <span>1175 Woods Crossing Rd #3<br />Greenville, SC 29607</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-terra shrink-0" />
                <a href="tel:+18642888058" className="hover:text-terra transition-colors">(864) 288-8058</a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="text-terra mt-0.5 shrink-0" />
                <span>Mon-Sat: 9:30am - 7:30pm<br />Sun: 11:00am - 5:00pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/40">
          <p>&copy; 2026 Nails For You. All rights reserved.</p>
          <p>
            <a
              href="https://maps.google.com/?cid=9740729152168847000"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terra transition-colors"
            >
              4.8 stars from 709 Google Reviews
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
