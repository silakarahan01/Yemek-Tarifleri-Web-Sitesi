/**
 * Header — Editorial masthead
 *
 * Bir dergi/cookbook künyesi gibi: büyük serif wordmark + ince mono nav strip.
 * Mobile'da burger menü aşağıya açılır (paper deep).
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

const NAV = [
  { href: '/', label: 'Anasayfa' },
  { href: '/mukaddime', label: 'Mukaddime' },
  { href: '/recipes', label: 'Antoloji' },
]

const CATEGORIES = [
  { label: 'Kahvaltı', value: 'breakfast' },
  { label: 'Çorba', value: 'soup' },
  { label: 'Ana Yemek', value: 'dinner' },
  { label: 'Tatlı', value: 'dessert' },
]

export function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/recipes?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
      setMenuOpen(false)
    }
  }

  return (
    <header className="relative z-20" style={{ backgroundColor: 'var(--color-paper)' }}>
      {/* Wordmark satırı — büyük serif */}
      <div className="container-edit py-5 md:py-7">
        <div className="flex items-center justify-between gap-6">
          <Link
            href="/"
            className="flex-1 flex flex-col items-center text-center"
            aria-label="Tarif Küpü anasayfa"
          >
            <span
              className="display block"
              style={{
                fontSize: 'clamp(2rem, 5.5vw, 3.8rem)',
                lineHeight: 1,
                fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
              }}
            >
              Tarif <em className="display-italic" style={{ color: 'var(--color-ember)' }}>Küpü</em>
            </span>
          </Link>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden absolute right-5 top-5 p-2"
            aria-label="Menü"
            style={{ color: 'var(--color-ink)' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="7" x2="21" y2="7" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="17" x2="21" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Alt navigasyon strip — desktop */}
      <div
        className="hidden md:block"
        style={{
          borderTop: '1px solid var(--color-rule)',
          borderBottom: '1px solid var(--color-rule)',
          backgroundColor: 'var(--color-paper-deep)',
        }}
      >
        <div className="container-edit flex items-center justify-between py-3">
          <nav className="flex items-center gap-7">
            {NAV.map(({ href, label }) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className="kicker link-edit"
                  style={{
                    color: active ? 'var(--color-ember)' : 'var(--color-ink)',
                    fontWeight: active ? 700 : 500,
                  }}
                >
                  {label}
                </Link>
              )
            })}
            <span style={{ color: 'var(--color-rule)' }}>·</span>
            {CATEGORIES.map((c) => (
              <Link
                key={c.value}
                href={`/recipes?category=${c.value}`}
                className="kicker link-edit"
                style={{ color: 'var(--color-ink-soft)' }}
              >
                {c.label}
              </Link>
            ))}
          </nav>

          {/* Arama */}
          <form onSubmit={onSearch} className="flex items-center gap-3" style={{ minWidth: 240 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--color-ink-soft)' }}>
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Bir tarif ara…"
              className="kicker bg-transparent border-0 outline-none placeholder:italic"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                color: 'var(--color-ink)',
                letterSpacing: 'normal',
                textTransform: 'none',
                fontWeight: 400,
                width: '100%',
              }}
            />
          </form>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            borderTop: '1px solid var(--color-rule)',
            backgroundColor: 'var(--color-paper-deep)',
          }}
        >
          <div className="container-edit py-6 flex flex-col gap-4">
            <form onSubmit={onSearch} className="flex items-center gap-3 pb-2" style={{ borderBottom: '1px solid var(--color-rule)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--color-ink-soft)' }}>
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Bir tarif ara…"
                className="bg-transparent border-0 outline-none flex-1 italic"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--color-ink)' }}
              />
            </form>
            <nav className="flex flex-col gap-3">
              {[...NAV, ...CATEGORIES.map((c) => ({ href: `/recipes?category=${c.value}`, label: c.label }))].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="kicker"
                  style={{ color: 'var(--color-ink)', padding: '0.4rem 0' }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
