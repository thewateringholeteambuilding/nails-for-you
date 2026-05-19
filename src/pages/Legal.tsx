import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy & Terms | Nails For You</title>
        <meta name="description" content="Privacy policy and terms of service for the Nails For You website." />
      </Helmet>

      <main id="main" tabIndex={-1} className="pt-12 pb-20">
        <div className="max-w-3xl mx-auto px-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-terra text-sm font-medium mb-8 hover:gap-3 transition-all"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>

          <h1 className="font-display text-3xl md:text-4xl text-ink mb-10">
            Privacy & Terms
          </h1>

          <section className="mb-12">
            <h2 className="font-display text-2xl text-ink mb-4">Privacy Policy</h2>
            <div className="prose prose-sm text-ink-muted space-y-3">
              <p>
                Nails For You respects your privacy. This policy explains how we handle
                information collected through this website.
              </p>
              <p>
                <strong>Information we collect:</strong> When you submit a contact form, we collect
                your name, email address, phone number (if provided), and message content. We do not
                sell, rent, or share this information with third parties.
              </p>
              <p>
                <strong>Analytics:</strong> This site uses Google Analytics 4 with anonymized IP
                addresses and Consent Mode v2. Analytics cookies are only activated if you click
                "Accept all" on the cookie banner. If you choose "Necessary only," no analytics
                data is collected.
              </p>
              <p>
                <strong>Cookies:</strong> We use one necessary cookie (twh-consent) to remember
                your cookie preference. No tracking cookies are set without your explicit consent.
              </p>
              <p>
                <strong>Contact:</strong> For questions about your data, call us at (864) 288-8058
                or visit us at 1175 Woods Crossing Rd #3, Greenville, SC 29607.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink mb-4">Terms of Service</h2>
            <div className="prose prose-sm text-ink-muted space-y-3">
              <p>
                This website is operated by Nails For You. By using this site, you agree to
                these terms.
              </p>
              <p>
                <strong>Content:</strong> All content on this website, including text, images, and
                design, is the property of Nails For You or used with permission. Photos are
                used under license from Unsplash where noted.
              </p>
              <p>
                <strong>Accuracy:</strong> We make reasonable efforts to keep information current.
                Prices, service availability, and hours may change without notice. Call to confirm
                current pricing.
              </p>
              <p>
                <strong>Liability:</strong> This website is provided as-is. Nails For You is
                not liable for any damages arising from the use of this site.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
