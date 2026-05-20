import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-24"
      style={{ backgroundColor: 'var(--color-paper)' }}
    >
      <div className="text-center max-w-xl">
        <p className="kicker mb-6" style={{ color: 'var(--color-ember)' }}>
          Boş Sayfa · Hata 404
        </p>
        <h1
          className="display"
          style={{
            fontSize: 'clamp(5rem, 16vw, 12rem)',
            lineHeight: 0.85,
            fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
          }}
        >
          Tarif <em className="display-italic" style={{ color: 'var(--color-ember)' }}>bulunamadı</em>
        </h1>
        <p
          className="mt-8"
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontSize: '1.15rem',
            color: 'var(--color-ink-soft)',
          }}
        >
          Aradığınız sayfa antolojide kayıtlı değil. Mukaddimeden başlayın veya
          fihriste bakın.
        </p>

        <div className="mt-12 flex items-center justify-center gap-4">
          <Link href="/recipes" className="btn-ember">Antoloji</Link>
          <Link href="/" className="btn-ghost-edit">Mukaddime</Link>
        </div>
      </div>
    </div>
  )
}
