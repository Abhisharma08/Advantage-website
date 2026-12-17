import Link from 'next/link'
import React from 'react'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <section className="bg-white py-24">
      <div className="container-site max-w-3xl">
        <span aria-hidden="true" className="mb-6 block h-1.5 w-16 bg-route" />
        <h1 className="text-step-4">This page isn’t on the map</h1>
        <p className="mt-6 text-step-1 text-stone">The address may have changed or never existed. Try one of these instead:</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <Link href="/" className="btn btn-primary">
              Go to the home page
            </Link>
          </li>
          <li>
            <Link href="/services" className="btn btn-secondary">
              Browse services
            </Link>
          </li>
          <li>
            <Link href="/contact" className="btn btn-secondary">
              Contact us
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}
