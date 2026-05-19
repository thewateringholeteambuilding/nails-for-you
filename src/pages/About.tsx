import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Shield, Droplets } from 'lucide-react'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Nails For You, Greenville SC</title>
        <meta name="description" content="About Nails For You in Greenville, South Carolina. A clean, welcoming nail salon at Woods Crossing. 4.8 stars from 709 Google reviews. Licensed technicians, sterilized tools." />
      </Helmet>

      <main id="main" tabIndex={-1} className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-5">
          {/* Intro */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
            <div>
              <p className="font-accent text-terra text-lg mb-2">About Us</p>
              <h1 className="font-display text-4xl md:text-5xl text-ink mb-6">
                A neighborhood salon in Greenville.
              </h1>
              <p className="text-ink-muted leading-relaxed mb-4">
                Nails For You is a full-service nail salon at Woods Crossing, off Haywood Road in
                Greenville, South Carolina. We offer everything from quick polish changes to full acrylic
                sets with hand-painted custom art.
              </p>
              <p className="text-ink-muted leading-relaxed mb-4">
                Our technicians specialize in gel, dip powder, acrylics, and freehand nail art.
                We carry over 200 polish colors and use hospital-grade sterilization on every tool
                between clients.
              </p>
              <p className="text-ink-muted leading-relaxed">
                Walk-ins are welcome for most services. For nail art or groups of three or more, call
                ahead so we can set aside enough time.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1619596659291-82e44949a55d?w=800&h=600&fit=crop"
                alt="Salon interior with wooden chairs and clean workspace"
                width={800}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Trust points */}
          <div className="grid sm:grid-cols-3 gap-6 mb-20">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <Star size={24} className="text-terra mx-auto mb-3" />
              <p className="font-display text-3xl text-ink mb-1">4.8</p>
              <p className="text-ink-muted text-sm">Google Rating from 709 reviews</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <Shield size={24} className="text-sage mx-auto mb-3" />
              <p className="font-display text-3xl text-ink mb-1">Licensed</p>
              <p className="text-ink-muted text-sm">SC Board of Cosmetology certified</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <Droplets size={24} className="text-terra mx-auto mb-3" />
              <p className="font-display text-3xl text-ink mb-1">200+</p>
              <p className="text-ink-muted text-sm">Polish colors in stock</p>
            </div>
          </div>

          {/* Hygiene */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm mb-20">
            <div className="max-w-2xl mx-auto text-center">
              <p className="font-accent text-terra text-lg mb-2">Clean Salon Standards</p>
              <h2 className="font-display text-2xl md:text-3xl text-ink mb-6">
                Every tool sterilized. Every surface wiped. Every time.
              </h2>
              <div className="grid sm:grid-cols-2 gap-6 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-1 h-10 bg-terra rounded-full shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Autoclave sterilization</p>
                    <p className="text-ink-muted text-sm">Metal implements sterilized in a medical-grade autoclave after every use.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1 h-10 bg-terra rounded-full shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Single-use files and buffers</p>
                    <p className="text-ink-muted text-sm">Disposable nail files, buffers, and toe separators. Fresh set for every client.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1 h-10 bg-terra rounded-full shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Lined pedicure basins</p>
                    <p className="text-ink-muted text-sm">Disposable liners in every pedicure basin. Cleaned and sanitized between clients.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1 h-10 bg-terra rounded-full shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Licensed technicians</p>
                    <p className="text-ink-muted text-sm">All nail technicians licensed by the South Carolina Board of Cosmetology.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
              Ready to see us?
            </h2>
            <p className="text-ink-muted mb-6">Walk in or call ahead. We are at Woods Crossing, right off Haywood Road.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="tel:+18642888058"
                className="inline-flex items-center gap-2 bg-terra text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors"
              >
                Call (864) 288-8058
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border-2 border-terra text-terra px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-subtle transition-colors"
              >
                See Our Work
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
