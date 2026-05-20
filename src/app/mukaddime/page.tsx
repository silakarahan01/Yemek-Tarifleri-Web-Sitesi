import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mukaddime — Tarif Küpü',
  description:
    'Bu derlemenin başlangıcı: niçin, nasıl ve kim için. Tarif Küpü editöründen kısa bir not.',
}

export default function MukaddimePage() {
  return (
    <article
      className="relative pb-24"
      style={{ backgroundColor: 'var(--color-paper)' }}
    >
      {/* Üst geri linki */}
      <div className="container-edit py-6">
        <Link
          href="/"
          className="kicker link-edit"
          style={{ color: 'var(--color-ink-muted)' }}
        >
          ← Anasayfa
        </Link>
      </div>

      {/* Başlık bloku */}
      <header className="container-edit pt-8 md:pt-16 pb-12 reveal">
        <p
          className="kicker mb-6"
          style={{ color: 'var(--color-ember)' }}
        >
          Önsöz
        </p>
        <h1
          className="display"
          style={{
            fontSize: 'clamp(3rem, 9vw, 7rem)',
            lineHeight: 1,
            fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
          }}
        >
          Mukaddime
        </h1>
        <p
          className="mt-6 max-w-xl"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.2rem',
            lineHeight: 1.55,
            fontStyle: 'italic',
            color: 'var(--color-ink-soft)',
          }}
        >
          Bu derlemenin niçin yazıldığı, kim için yazıldığı ve neyi anlatmaya
          çalıştığı üzerine kısa bir not.
        </p>
      </header>

      <div className="container-edit">
        <hr className="rule-double" />
      </div>

      {/* Gövde — editor's letter */}
      <section className="container-edit pt-16 reveal reveal-delay-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Sol: drop-cap paragraf */}
          <div className="lg:col-span-7 lg:col-start-2">
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.2rem',
                lineHeight: 1.7,
                color: 'var(--color-ink)',
              }}
            >
              <p>
                <span
                  className="display"
                  style={{
                    fontSize: '5.5rem',
                    color: 'var(--color-ember)',
                    fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
                    float: 'left',
                    lineHeight: 0.85,
                    marginRight: '0.75rem',
                    marginTop: '0.4rem',
                  }}
                >
                  T
                </span>
                arif Küpü, Anadolu mutfağının yirmi üç klasiğini tek bir
                derlemede toplayan küçük bir antolojidir. Bu sayfaların amacı,
                bir restoran iddiası taşımadan; nineler-anneler kuşağının
                tezgâhından bugünün ev mutfağına geçen tarifleri ölçü kaşığıyla
                kayda almaktır.
              </p>

              <p className="mt-6">
                Her tarif tek tek pişirildi, denendi ve gerekirse yeniden
                yazıldı. Malzeme miktarları evde bulabileceğinden, adımlar tek
                seferde okunabilecek kısalıkta. Sebzenin mevsimi, etin kıvamı,
                yağın derecesi — küçük detaylar metinde değil pişirme
                pratiğinde anlatıldığı için, ilk denemenizde tarifi tıpkı bir
                konuşma gibi takip etmenizi tavsiye ederiz.
              </p>

              <p className="mt-6">
                Yirmi üç tarif iddialı bir sayı değil. Bilakis, daha az ama
                daha iyi pişen bir mutfağı savunan kasıtlı bir tercih. Menemen
                ile baklava aynı sayfada durabilir; çünkü ikisi de evimizdir.
              </p>

              {/* Pull quote */}
              <blockquote
                className="display-italic my-12 pl-6"
                style={{
                  fontSize: '1.8rem',
                  lineHeight: 1.25,
                  color: 'var(--color-ink)',
                  borderLeft: '3px solid var(--color-ember)',
                }}
              >
                &ldquo;Daha az tarif, daha çok mutfak.&rdquo;
              </blockquote>

              <p className="mt-6">
                Bu derleme satılık değil, paylaşılmak için var. Tarifleri
                yazdırın, mutfağınıza asın, dostlarınıza gönderin. Yapacağımız
                tek rica, üzerine bir kez daha düşünüp kendi mutfağınızın
                tadını eklemeniz.
              </p>
            </div>

            {/* İmza */}
            <div
              className="mt-16 pt-8"
              style={{ borderTop: '1px solid var(--color-rule)' }}
            >
              <p
                className="display-italic"
                style={{
                  fontSize: '1.4rem',
                  lineHeight: 1.2,
                  color: 'var(--color-ink)',
                }}
              >
                Afiyet olsun.
              </p>
              <p
                className="kicker mt-4"
                style={{ color: 'var(--color-ink-muted)' }}
              >
                — Sıla Karahan
              </p>
            </div>
          </div>

          {/* Sağ: küçük marjinalia */}
          <aside className="lg:col-span-3 lg:col-start-10">
            <div
              className="lg:sticky lg:top-8 lg:pl-6"
              style={{ borderLeft: '1px solid var(--color-rule)' }}
            >
              <p className="kicker mb-4" style={{ color: 'var(--color-ember)' }}>
                Bu sayıda
              </p>
              <ul
                className="flex flex-col gap-3"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  color: 'var(--color-ink-soft)',
                  lineHeight: 1.5,
                }}
              >
                {[
                  ['23', 'tarif'],
                  ['7', 'kategori'],
                  ['100%', 'ev mutfağı'],
                  ['0', 'reklam'],
                ].map(([n, label]) => (
                  <li key={label} className="flex items-baseline gap-3">
                    <span
                      className="numeral flex-shrink-0"
                      style={{
                        fontSize: '1.3rem',
                        color: 'var(--color-ember)',
                        minWidth: '2.5rem',
                      }}
                    >
                      {n}
                    </span>
                    <span style={{ fontStyle: 'italic' }}>{label}</span>
                  </li>
                ))}
              </ul>

              <hr className="rule-thin my-8" />

              <Link href="/recipes" className="btn-ember w-full justify-center">
                Antolojiye Geç →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </article>
  )
}
