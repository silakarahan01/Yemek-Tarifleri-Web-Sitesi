/**
 * Footer — Cookbook colophon
 *
 * Editorial bir matbu eser bitiş sayfası gibi: ornament rule, italik
 * imprint, üç sütunlu künye, sosyal medya simgeleri.
 */

import React from 'react'
import Link from 'next/link'

const QUICK_LINKS = [
  { label: 'Anasayfa', href: '/' },
  { label: 'Mukaddime', href: '/mukaddime' },
  { label: 'Antoloji', href: '/recipes' },
]

const CATEGORIES = [
  { label: 'Kahvaltı', href: '/recipes?category=breakfast' },
  { label: 'Çorba', href: '/recipes?category=soup' },
  { label: 'Ana Yemek', href: '/recipes?category=dinner' },
  { label: 'Tatlı', href: '/recipes?category=dessert' },
  { label: 'Salata', href: '/recipes?category=salad' },
]

export const Footer: React.FC = () => {
  const year = new Date().getFullYear()
  return (
    <footer
      className="mt-24 pt-16 pb-10 relative"
      style={{
        backgroundColor: 'var(--color-ink)',
        color: 'var(--color-paper-soft)',
      }}
    >
      <div className="container-edit">
        {/* Üç sütun */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-14">
          {/* Sol: marka */}
          <div className="md:col-span-5">
            <h3
              className="display"
              style={{
                fontSize: '2rem',
                lineHeight: 1,
                color: 'var(--color-paper-soft)',
              }}
            >
              Tarif{' '}
              <em
                className="display-italic"
                style={{ color: 'var(--color-ember)' }}
              >
                Küpü
              </em>
            </h3>
            <p
              className="mt-4 max-w-sm"
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                color: '#C9B894',
                fontSize: '1rem',
                lineHeight: 1.5,
              }}
            >
              Anadolu mutfağının yirmi üç klasik tarifi.
            </p>
          </div>

          {/* Orta: nav */}
          <div className="md:col-span-3">
            <p className="kicker mb-4" style={{ color: '#A89478' }}>
              Bölümler
            </p>
            <ul className="flex flex-col gap-2.5" style={{ fontFamily: 'var(--font-body)' }}>
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-edit" style={{ color: 'var(--color-paper-soft)' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sağ: kategoriler */}
          <div className="md:col-span-4">
            <p className="kicker mb-4" style={{ color: '#A89478' }}>
              Kategoriler
            </p>
            <ul className="grid grid-cols-2 gap-2.5" style={{ fontFamily: 'var(--font-body)' }}>
              {CATEGORIES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-edit" style={{ color: 'var(--color-paper-soft)' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rule-thin mb-8" style={{ borderTopColor: '#3A2E22' }} />

        {/* Alt satır: copyright + sosyal */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="kicker" style={{ color: '#A89478' }}>
            © {year} · Tarif Küpü
          </p>

          <div className="flex items-center gap-5" style={{ color: 'var(--color-paper-soft)' }}>
            <a href="#" aria-label="X (Twitter)" className="hover:opacity-70 transition-opacity">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:opacity-70 transition-opacity">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="hover:opacity-70 transition-opacity">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
