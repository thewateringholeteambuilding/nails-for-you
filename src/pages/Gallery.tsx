import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1773808493698-5683196246c1?w=600&h=600&fit=crop', alt: 'Decorated fingernails with black designs', label: 'Custom Art' },
  { src: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?w=600&h=600&fit=crop', alt: 'Ornate navy, gold, and white nails', label: 'Gel Set' },
  { src: 'https://images.unsplash.com/photo-1772322586711-22f84f5f3432?w=600&h=600&fit=crop', alt: 'Black and red nails featuring anime characters', label: 'Character Art' },
  { src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600&h=600&fit=crop', alt: 'Person applying glittered nail polish on pink nails', label: 'Glitter Set' },
  { src: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&h=600&fit=crop', alt: 'Hands on pink surface showing manicure', label: 'Classic Manicure' },
  { src: 'https://images.unsplash.com/photo-1652990337162-fa84a588d843?w=600&h=600&fit=crop', alt: 'Hands with white manicure and ring', label: 'French Tips' },
  { src: 'https://images.unsplash.com/photo-1636019411401-82485711b6ba?w=600&h=600&fit=crop', alt: 'Five different colored nail polishes', label: 'Polish Selection' },
  { src: 'https://images.unsplash.com/photo-1643648854897-7b5845b4c04c?w=600&h=600&fit=crop', alt: 'Hand with pink acrylic manicure', label: 'Acrylic Set' },
  { src: 'https://images.unsplash.com/photo-1602585578130-c9076e09330d?w=600&h=600&fit=crop', alt: 'Pink and black nail polish bottles', label: 'Color Wall' },
  { src: 'https://images.unsplash.com/photo-1599948128020-9a44505b0d1b?w=600&h=600&fit=crop', alt: 'Six nail polish bottles on purple surface', label: 'Seasonal Colors' },
  { src: 'https://images.unsplash.com/photo-1511803574983-43bf1f387ece?w=600&h=600&fit=crop', alt: 'Woman doing manicure at nail station', label: 'At the Station' },
  { src: 'https://images.unsplash.com/photo-1606168054091-74617220d1db?w=600&h=600&fit=crop', alt: 'Woman with green manicure', label: 'Dip Powder' },
]

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | Nails For You, Greenville SC</title>
        <meta name="description" content="Browse recent nail work from Nails For You in Greenville, SC. Gel sets, acrylics, custom nail art, and seasonal designs." />
      </Helmet>

      <main id="main" tabIndex={-1} className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-14">
            <p className="font-accent text-terra text-lg mb-2">Our Work</p>
            <h1 className="font-display text-4xl md:text-5xl text-ink mb-4">
              Gallery
            </h1>
            <p className="text-ink-muted max-w-lg mx-auto">
              Recent sets and designs from our Greenville salon. Every set is unique to the client.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {GALLERY.map((photo, idx) => (
              <div
                key={idx}
                className="group relative aspect-square rounded-lg overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={600}
                  height={600}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors flex items-end p-3">
                  <span className="text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    {photo.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <p className="text-ink-muted mb-4">Want something you see here? Bring a reference photo to your appointment.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-terra text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors"
            >
              Get in Touch
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
