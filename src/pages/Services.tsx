import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const SERVICES = [
  {
    id: 'manicures',
    title: 'Manicures',
    items: [
      { name: 'Classic Manicure', price: '$20', time: '30 min', desc: 'Shape, buff, cuticle care, hand massage, and two coats of polish.' },
      { name: 'Deluxe Manicure', price: '$30', time: '45 min', desc: 'Classic manicure plus hot towel wrap, sugar scrub, and paraffin dip.' },
      { name: 'Polish Change (Hands)', price: '$12', time: '15 min', desc: 'Remove old polish, shape, and apply two fresh coats.' },
    ],
    img: 'https://images.unsplash.com/photo-1511803574983-43bf1f387ece?w=600&h=400&fit=crop',
    alt: 'Woman doing manicure at nail station',
  },
  {
    id: 'gel-nails',
    title: 'Gel Nails',
    items: [
      { name: 'Gel Manicure', price: '$35', time: '45 min', desc: 'UV-cured gel polish. Chip-free color for two to three weeks.' },
      { name: 'Gel Removal + New Set', price: '$45', time: '60 min', desc: 'Safe soak-off removal followed by a fresh gel application.' },
      { name: 'Gel French Tips', price: '$40', time: '50 min', desc: 'Classic French look with gel durability. Clean white line, natural pink base.' },
    ],
    img: 'https://images.unsplash.com/photo-1652990337162-fa84a588d843?w=600&h=400&fit=crop',
    alt: 'Hands with elegant white manicure and ring',
  },
  {
    id: 'acrylics',
    title: 'Acrylics',
    items: [
      { name: 'Full Set Acrylic', price: '$45', time: '60 min', desc: 'Acrylic overlay on natural nails. Choose your shape: coffin, almond, stiletto, or square.' },
      { name: 'Acrylic Fill', price: '$30', time: '45 min', desc: 'Maintenance fill for existing acrylic sets. Includes shape and polish.' },
      { name: 'Acrylic Removal', price: '$15', time: '30 min', desc: 'Safe soak-off removal with nail conditioning treatment.' },
    ],
    img: 'https://images.unsplash.com/photo-1643648854897-7b5845b4c04c?w=600&h=400&fit=crop',
    alt: 'Hand with a pink acrylic manicure',
  },
  {
    id: 'nail-art',
    title: 'Nail Art',
    items: [
      { name: 'Simple Art (per nail)', price: '$5', time: 'varies', desc: 'Dots, stripes, foils, or accent nail. Quick add-on to any service.' },
      { name: 'Complex Art (per nail)', price: '$10', time: 'varies', desc: 'Hand-painted designs, ombre blends, chrome finishes, 3D elements.' },
      { name: 'Full Set Custom Art', price: '$60+', time: '90 min', desc: 'All ten nails with a cohesive custom design. Bring your reference photos.' },
    ],
    img: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?w=600&h=400&fit=crop',
    alt: 'Hands with ornate navy, gold, and white nail art',
  },
  {
    id: 'pedicures',
    title: 'Pedicures',
    items: [
      { name: 'Classic Pedicure', price: '$30', time: '40 min', desc: 'Soak, shape, cuticle care, callus smoothing, foot massage, and polish.' },
      { name: 'Spa Pedicure', price: '$45', time: '50 min', desc: 'Classic pedicure plus hot towel wrap, sugar scrub, and extended calf massage.' },
      { name: 'Gel Pedicure', price: '$50', time: '55 min', desc: 'Spa pedicure with UV-cured gel polish for chip-free toes.' },
    ],
    img: 'https://images.unsplash.com/photo-1549407978-6c7fac40b8c4?w=600&h=400&fit=crop',
    alt: 'Spa salon pedicure station with brown stools',
  },
  {
    id: 'dip-powder',
    title: 'Dip Powder',
    items: [
      { name: 'Dip Powder Manicure', price: '$40', time: '50 min', desc: 'Lightweight, durable finish. No UV lamp needed. Lasts three to four weeks.' },
      { name: 'Dip Powder Removal', price: '$10', time: '20 min', desc: 'Safe soak-off removal. Includes nail conditioning.' },
    ],
    img: 'https://images.unsplash.com/photo-1606168054091-74617220d1db?w=600&h=400&fit=crop',
    alt: 'Woman with green manicure showing nails',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services & Pricing | Nails For You, Greenville SC</title>
        <meta name="description" content="Full service menu and pricing at Nails For You in Greenville, SC. Manicures from $20, gel nails, acrylics, dip powder, nail art, and spa pedicures." />
      </Helmet>

      <main id="main" tabIndex={-1} className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <p className="font-accent text-terra text-lg mb-2">Our Menu</p>
            <h1 className="font-display text-4xl md:text-5xl text-ink mb-4">
              Services & Pricing
            </h1>
            <p className="text-ink-muted max-w-lg mx-auto">
              Prices current as of 2026. Call for group rates or custom art quotes.
            </p>
          </div>

          <div className="space-y-16">
            {SERVICES.map((category, catIdx) => (
              <section key={category.id} id={category.id}>
                <div className={`grid md:grid-cols-2 gap-8 items-start ${catIdx % 2 === 1 ? 'md:direction-rtl' : ''}`}>
                  <div className={catIdx % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="aspect-[3/2] rounded-xl overflow-hidden shadow-md mb-6 md:mb-0">
                      <img
                        src={category.img}
                        alt={category.alt}
                        width={600}
                        height={400}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={catIdx % 2 === 1 ? 'md:order-1' : ''}>
                    <h2 className="font-display text-2xl md:text-3xl text-ink mb-6">{category.title}</h2>
                    <div className="space-y-4">
                      {category.items.map((item) => (
                        <div key={item.name} className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-semibold text-ink text-sm">{item.name}</h3>
                            <div className="text-right shrink-0 ml-4">
                              <span className="font-display text-terra text-lg">{item.price}</span>
                              <span className="block text-ink-muted text-xs">{item.time}</span>
                            </div>
                          </div>
                          <p className="text-ink-muted text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16 pt-10 border-t border-ink/8">
            <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
              Ready to book?
            </h2>
            <p className="text-ink-muted mb-6">Walk in or call ahead. We are at Woods Crossing, off Haywood Road.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="tel:+18642888058"
                className="inline-flex items-center gap-2 bg-terra text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors"
              >
                Call (864) 288-8058
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border-2 border-terra text-terra px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-subtle transition-colors"
              >
                Send a Message
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
