# Tarif Küpü

Anadolu mutfağının yirmi üç klasiğini editorial bir sunumla derleyen statik bir
tarif sitesi.

- **Teknoloji:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4
- **Veri:** Tamamen statik (veritabanı yok, backend yok)
- **Tasarım:** Claude Code'un [`frontend-design`](.claude/skills/frontend-design/SKILL.md) skill'i kullanılarak; editorial cookbook estetiğinde — Recoleta-benzeri display + Source Serif body + numeral mono — sıcak kağıt paleti üzerine

---

## Görsel Tur

### Anasayfa
![Anasayfa](public/screenshots/anasayfa.png)

### Mukaddime — editör'ün önsözü
![Mukaddime](public/screenshots/mukaddime.png)

### Antoloji — 23 tarif, filtre ve pagination
![Antoloji](public/screenshots/antoloji.png)

### Tarif Detay
![Tarif detay](public/screenshots/tarif-detay.png)

---

## Hızlı Başlangıç

```bash
npm install
npm run dev
```

Tarayıcıdan: **http://localhost:3000**

İlk açıldığında [.env.local](.env.local) dosyası `NEXT_PUBLIC_SITE_URL` içerir (sitemap için). Başka env ayarı yoktur.

---

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Dev sunucu (port 3000) |
| `npm run build` | Production build |
| `npm run start` | Production'ı çalıştır |
| `npm run type-check` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

---

## Sayfalar

| Yol | Sayfa |
|---|---|
| `/` | Anasayfa — hero + öne çıkan tarifler |
| `/mukaddime` | Editör'ün önsözü (Sıla Karahan) |
| `/recipes` | Antoloji — 23 tarif, filtre + arama + 3 sayfalık pagination |
| `/recipes/[id]` | Tarif detay — kare görsel, malzemeler, hazırlanışı, besin değerleri |
| `/robots.txt` · `/sitemap.xml` | SEO metadata (otomatik) |

---

## Tarif Verisi

Tüm tarifler tek bir TypeScript dosyasında:
**[src/data/recipes.ts](src/data/recipes.ts)** — 23 tarif, her biri için:
- başlık, açıklama, kategori, zorluk
- prep/cook süresi, porsiyon, puan
- malzemeler ve hazırlama adımları
- besin değerleri (kalori/protein/karb/yağ)

### Yeni tarif eklemek

`STATIC_RECIPES` array'ine yeni bir nesne eklemek yeterli. `id` slug
formatında olmalı (örn. `'icli-kofte'`). `imageUrl` `/recipes/<slug>.png`
işaret eder.

### Görseller

Her tarif için **[public/recipes/](public/recipes/)** altında `<slug>.png`
dosyası bulunur. Eksik dosyalarda otomatik olarak
[placeholder.svg](public/recipes/placeholder.svg) gösterilir.

Dosya isim listesi: [public/recipes/README.md](public/recipes/README.md)

---

## Klasör Yapısı

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # /
│   ├── mukaddime/page.tsx        # /mukaddime
│   ├── recipes/page.tsx          # /recipes  (antoloji)
│   ├── recipes/[id]/page.tsx     # /recipes/:slug (tarif detay)
│   ├── robots.ts, sitemap.ts     # SEO
│   ├── layout.tsx, globals.css   # Root + tasarım sistemi
│   ├── error.tsx, not-found.tsx
│
├── components/
│   ├── atoms/                    # Button, Badge, Skeleton
│   ├── molecules/                # RecipeCard (+ Skeleton)
│   └── organisms/                # Header, Footer
│
├── data/
│   └── recipes.ts                # 23 statik tarif
│
├── services/
│   ├── api/recipe.service.ts     # Statik veri üzerinde filter/sort/search
│   └── query/recipe.queries.ts   # TanStack Query hook'ları
│
├── hooks/
│   ├── useDebounce.ts
│   └── useSearch.ts
│
├── types/                        # Recipe, Ingredient, NutritionInfo
├── utils/                        # formatters, validators
└── lib/                          # providers (QueryClient), utils, constants
```

---

## Tasarım Sistemi

Editorial cookbook estetiği — değerler [src/app/globals.css](src/app/globals.css) içinde CSS custom property olarak tanımlı:

```
--color-paper       Sıcak kağıt arka plan
--color-paper-soft  Hafif daha açık
--color-paper-deep  Hafif daha koyu (image bg)
--color-ink         Siyah-kahve metin
--color-ink-soft    Yumuşak metin
--color-ink-muted   En soluk (kicker)
--color-ember       Vurgu turuncu (linkler, kicker)
--color-rule        İnce çizgi
```

Yardımcı sınıflar:
- `display` · `display-italic` — büyük serif başlıklar
- `kicker` — küçük caps + spaced (üst etiketler)
- `numeral` — tablo rakamı font'u
- `chip-edit` · `btn-ember` · `link-edit` · `input-edit`
- `container-edit` — max 1216px sayfa container'ı
- `rule-thin` · `rule-double` — ayrıcı çizgiler
- `reveal` + `reveal-delay-2/3` — fade-in entry animasyonu

---

## Veri Akışı

Tüm tarif okuma TanStack Query hook'larıyla yapılır
([recipe.queries.ts](src/services/query/recipe.queries.ts)):

```ts
useTrendingRecipesQuery()       // Anasayfa: popüler 12 tarif
useRecipesQuery({ page, search, categories, sortBy })  // Antoloji: filtre+pagination
useRecipeDetailQuery(id)        // Tarif detay (Suspense)
useSearchRecipesQuery(q)        // Arama
```

Bunlar [RecipeService](src/services/api/recipe.service.ts) üzerinden statik
veriyi filtreler, sıralar ve sayfalandırır — HTTP isteği yapılmaz.

---

## Build & Deploy

```bash
npm run build         # Static export'a hazır production build
```

Build çıktısı tamamen statik (6 sayfa prerender'lı), Vercel/Netlify/Cloudflare Pages gibi herhangi bir CDN'e doğrudan deploy edilebilir.

Production'da `NEXT_PUBLIC_SITE_URL` env değişkenini gerçek domain'le ayarlayın (sitemap ve robots için).

---

## Notlar

- Veritabanı, kullanıcı oturumu, favoriler, yorum sistemi **yoktur**. Site salt-okunur bir antolojidir.
- Tasarım Claude Code'un [`frontend-design`](.claude/skills/frontend-design/SKILL.md) skill'i ile yapılmıştır.

---

## Lisans

MIT
