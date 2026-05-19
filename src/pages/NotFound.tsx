import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Nails For You</title>
        <meta name="description" content="This page could not be found." />
      </Helmet>

      <main id="main" tabIndex={-1} className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center">
          <p className="font-accent text-terra text-6xl mb-4">404</p>
          <h1 className="font-display text-3xl text-ink mb-3">
            Page not found
          </h1>
          <p className="text-ink-muted mb-8 max-w-sm mx-auto">
            This page does not exist. You might have followed an old link or typed the address incorrectly.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-terra text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>
      </main>
    </>
  )
}
