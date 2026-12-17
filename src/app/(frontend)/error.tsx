'use client'

import React from 'react'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="bg-white py-24">
      <div className="container-site max-w-3xl">
        <h1 className="text-step-4">This page didn’t load</h1>
        <p className="mt-6 text-step-1 text-stone">A temporary problem stopped this page from loading. Try again, or contact us by phone.</p>
        <button type="button" onClick={reset} className="btn btn-primary mt-8">
          Try again
        </button>
      </div>
    </section>
  )
}
