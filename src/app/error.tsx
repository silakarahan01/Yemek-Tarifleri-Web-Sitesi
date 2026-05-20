'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Error:', error)
  }, [error])

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-24"
      style={{ backgroundColor: 'var(--color-paper)' }}
    >
      <div className="text-center max-w-xl">
        <p className="kicker mb-6" style={{ color: 'var(--color-ember)' }}>
          Mutfakta bir aksaklık · Hata
        </p>
        <h1
          className="display"
          style={{
            fontSize: 'clamp(3rem, 10vw, 7rem)',
            lineHeight: 0.9,
            fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
          }}
        >
          Tencere <em className="display-italic" style={{ color: 'var(--color-ember)' }}>devrildi</em>
        </h1>
        <p
          className="mt-8"
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontSize: '1.1rem',
            color: 'var(--color-ink-soft)',
          }}
        >
          Bir şey ters gitti. Tekrar deneyin veya antolojiye geri dönün.
        </p>

        {error.message && (
          <div
            className="mt-8 p-4 text-left"
            style={{
              borderLeft: '3px solid var(--color-ember)',
              backgroundColor: 'var(--color-paper-deep)',
            }}
          >
            <p
              className="kicker mb-2"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              Hata kaydı
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: 'var(--color-ink)',
                wordBreak: 'break-word',
              }}
            >
              {error.message}
            </p>
          </div>
        )}

        <div className="mt-12 flex items-center justify-center gap-4 flex-wrap">
          <button onClick={reset} className="btn-ember">
            Tekrar Dene
          </button>
          <Link href="/recipes" className="btn-ghost-edit">Antoloji</Link>
        </div>

        {error.digest && (
          <p
            className="kicker mt-12"
            style={{ color: 'var(--color-ink-muted)' }}
          >
            Iz No: {error.digest}
          </p>
        )}
      </div>
    </div>
  )
}
