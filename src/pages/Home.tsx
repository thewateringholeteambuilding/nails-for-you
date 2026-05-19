import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Star, Clock, ArrowRight, Leaf } from 'lucide-react'

const SERVICES_PREVIEW = [
  {
    title: 'Classic Manicure',
    desc: 'Shape, buff, cuticle care, and two coats of your choice. Clean, precise, and done in 30 minutes.',
    img: 'https://images.unsplash.com/photo-1511803574983-43bf1f387ece?w=600&h=400&fit=crop',
    alt: 'Woman doing manicure at nail station',
  },
  {
    title: 'Gel Nails',
    desc: 'UV-cured gel that stays glossy and chip-free for two to three weeks. Over 80 gel colors in stock.',
    img: 'https://images.unsplash.com/photo-1652990337162-fa84a588d843?w=600&h=400&fit=crop',
    alt: 'Hands with elegant white manicure and ring',
  },
  {
    title: 'Custom Nail Art',
    desc: 'Hand-painted designs, foils, chrome finishes, and seasonal themes. Bring a reference photo or let us surprise you.',
    img: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?w=600&h=400&fit=crop',
    alt: 'Hands with ornate navy, gold, and white nail art',
  },
  {
    title: 'Spa Pedicure',
    desc: 'Hot towel wrap, sugar scrub, extended calf massage, and polish. 50 minutes of full relaxation.',
    img: 'https://images.unsplash.com/photo-1549407978-6c7fac40b8c4?w=600&h=400&fit=crop',
    alt: 'Spa salon pedicure station with brown stools',
  },
]

const REVIEWS = [
  {
    text: 'I have been coming here for three years. They remember my name and my color. Gel sets last me a full three weeks.',
    name: 'Ashley R.',
    detail: 'Gel manicure, repeat client',
    stars: 5,
  },
  {
    text: 'Brought a Pinterest reference for a complicated marble design. They nailed it on the first try. Pun intended.',
    name: 'Taylor M.',
    detail: 'Custom nail art, January 2026',
    stars: 5,
  },
  {
    text: 'Cleanest salon I have been to in Greenville. Tools are sterilized in front of you. That matters.',
    name: 'Diane L.',
    detail: 'Classic manicure + pedicure',
    stars: 5,
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Nails For You | Nail Salon in Greenville, SC</title>
        <meta name="description" content="Nails For You in Greenville, SC. Manicures, pedicures, gel nails, acrylics, dip powder, and custom nail art. 4.8 stars from 709 Google reviews." />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Hero */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
            <div className="py-10">
              <p className="font-accent text-terra text-lg mb-3">Greenville, South Carolina</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink mb-6 leading-tight">
                Every detail, handled.
              </h1>
              <p className="text-ink-muted text-lg leading-relaxed mb-8 max-w-lg">
                Manicures, pedicures, gel sets, acrylics, dip powder, and hand-painted nail art.
                Walk-ins welcome at Woods Crossing.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <a
                  href="tel:+18642888058"
                  className="inline-flex items-center gap-2 bg-terra text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors"
                >
                  Book an Appointment
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border-2 border-terra text-terra px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-subtle transition-colors"
                >
                  View Services
                  <ArrowRight size={14} />
                </Link>
              </div>
              {/* Trust strip */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-ink-muted">
                <span className="flex items-center gap-1">
                  <Star size={14} className="text-terra fill-terra" />
                  4.8 from 709 reviews
                </span>
                <span className="w-px h-4 bg-ink/15" />
                <span className="flex items-center gap-1">
                  <Clock size={14} className="text-terra" />
                  Walk-ins welcome
                </span>
                <span className="w-px h-4 bg-ink/15" />
                <span className="flex items-center gap-1">
                  <Leaf size={14} className="text-sage" />
                  Clean, licensed salon
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&h=1000&fit=crop"
                  alt="Woman getting her nails done at a nail salon"
                  width={800}
                  height={1000}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                  style={{ animation: 'ken-burns 12s ease-out both' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services preview */}
        <section className="py-20 bg-white" id="services-preview">
          <div className="max-w-6xl mx-auto px-5">
            <div className="text-center mb-14">
              <p className="font-accent text-terra text-lg mb-2">What We Do</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink">
                From quick polish to full sets.
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {SERVICES_PREVIEW.map((service) => (
                <div
                  key={service.title}
                  className="group bg-cream rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={service.img}
                      alt={service.alt}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-ink mb-2">{service.title}</h3>
                    <p className="text-ink-muted text-sm leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-terra font-semibold text-sm hover:gap-3 transition-all"
              >
                See full service menu
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="py-20" id="reviews">
          <div className="max-w-6xl mx-auto px-5">
            <div className="text-center mb-14">
              <p className="font-accent text-terra text-lg mb-2">What Our Clients Say</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink">
                709 reviews. 4.8 stars.
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <Star key={i} size={14} className="text-terra fill-terra" />
                    ))}
                  </div>
                  <p className="text-ink text-sm leading-relaxed mb-4">"{review.text}"</p>
                  <div className="border-t border-ink/8 pt-3">
                    <p className="text-ink font-semibold text-sm">{review.name}</p>
                    <p className="text-ink-muted text-xs">{review.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery preview */}
        <section className="py-20 bg-white" id="gallery-preview">
          <div className="max-w-6xl mx-auto px-5">
            <div className="text-center mb-14">
              <p className="font-accent text-terra text-lg mb-2">Recent Work</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink">
                Your nails, our canvas.
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { src: 'https://images.unsplash.com/photo-1773808493698-5683196246c1?w=500&h=500&fit=crop', alt: 'Decorated fingernails with black designs' },
                { src: 'https://images.unsplash.com/photo-1772322586711-22f84f5f3432?w=500&h=500&fit=crop', alt: 'Black and red nails featuring anime characters' },
                { src: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=500&h=500&fit=crop', alt: 'Hands on pink surface showing manicure' },
                { src: 'https://images.unsplash.com/photo-1636019411401-82485711b6ba?w=500&h=500&fit=crop', alt: 'Five different colored nail polishes' },
                { src: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?w=500&h=500&fit=crop', alt: 'Ornate navy, gold, and white nails' },
                { src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500&h=500&fit=crop', alt: 'Person applying glittered nail polish on pink nails' },
              ].map((photo, idx) => (
                <div key={idx} className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={500}
                    height={500}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-terra font-semibold text-sm hover:gap-3 transition-all"
              >
                View full gallery
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Map + CTA */}
        <section className="py-20" id="visit">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="font-accent text-terra text-lg mb-2">Come See Us</p>
                <h2 className="font-display text-3xl md:text-4xl text-ink mb-6">
                  Woods Crossing, Greenville
                </h2>
                <p className="text-ink-muted leading-relaxed mb-6">
                  Walk-ins are always welcome. For nail art or large groups, call ahead
                  to save your spot.
                </p>
                <div className="space-y-3 text-sm text-ink mb-8">
                  <p><span className="font-semibold">Monday - Saturday:</span> 9:30am - 7:30pm</p>
                  <p><span className="font-semibold">Sunday:</span> 11:00am - 5:00pm</p>
                </div>
                <a
                  href="tel:+18642888058"
                  className="inline-flex items-center gap-2 bg-terra text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors"
                >
                  Call to Book
                </a>
              </div>
              <div className="aspect-video rounded-xl overflow-hidden shadow-md">
                <iframe
                  src="https://maps.google.com/maps?q=1175+Woods+Crossing+Rd+%233+Greenville+SC+29607&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Nails For You location on Google Maps"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
