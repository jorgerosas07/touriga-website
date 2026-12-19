import { REGIONS } from '@/lib/markets'
import { intlLocale } from '@/lib/i18n'
import { IMPORTERS, type Importer } from '@/lib/importers'

// "Where to find us": the markets by region, each with its importer or agent in plain sight (nothing hidden behind a hover).
export default function WhereToFind({ dictionary, lang }: { dictionary: any; lang: string }) {
  const w = dictionary.where
  const L = w.importers
  const names = new Intl.DisplayNames([intlLocale(lang)], { type: 'region' })

  // a market is a country, or a Canadian province
  const markets = (r: (typeof REGIONS)[number]) =>
    r.codes
      .flatMap((c) => {
        const country = names.of(c) ?? c
        if (r.provinces && c === 'CA') {
          return r.provinces[lang as 'en' | 'pt' | 'fr'].map((prov, k) => ({ id: `CA-${k}`, title: prov, sub: country, list: IMPORTERS[k === 0 ? 'CA-ON' : 'CA-QC'] ?? [] }))
        }
        return [{ id: c, title: country, sub: '', list: IMPORTERS[c] ?? [] }]
      })
      .sort((a, b) => a.title.localeCompare(b.title, lang))

  const contact = (i: Importer) => (
    <li key={`${i.name}-${i.email}`} className="leading-snug">
      <p className="font-medium">
        {i.name} <span className="muted font-normal">· {i.role === 'agent' ? L.agent : L.importer}{i.example ? ` · ${L.example}` : ''}</span>
      </p>
      {i.address && <p className="muted mt-1 text-[15px]">{i.address.map((l, k) => <span key={k}>{k > 0 && <br />}{l}</span>)}</p>}
      <p className="mt-2 text-[15px]"><a className="link !font-normal break-all" href={`mailto:${i.email}`}>{i.email}</a></p>
      {i.phone && <p className="text-[15px]"><a className="link !font-normal" href={`tel:${i.phone.replace(/[^+\d]/g, '')}`}>{i.phone}</a></p>}
      {i.contact && <p className="text-[15px]"><span className="muted">{L.contact}: </span>{i.contact}{i.mobile && <> · <a className="link !font-normal" href={`tel:${i.mobile.replace(/[^+\d]/g, '')}`}>{i.mobile}</a></>}</p>}
      {i.website && <p className="text-[15px]"><a className="link !font-normal break-all" href={i.website} target="_blank" rel="noopener noreferrer">{L.website}: {i.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></p>}
    </li>
  )

  return (
    <section id="where" className="min-h-[calc(100svh-var(--nav-h))] py-12 md:py-16">
      <div className="wrap">
        <h1 className="h2">{w.title}</h1>

        <div className="mt-10 md:mt-14">
          {REGIONS.map((r) => (
            <div key={r.key} className="grid gap-x-10 gap-y-6 border-t border-[var(--line)] py-10 md:grid-cols-12">
              <h2 className="text-2xl md:col-span-3 md:text-3xl">{w.regions[r.key]}</h2>
              <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:col-span-9">
                {markets(r).map((m) => (
                  <div key={m.id}>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl leading-tight">{m.title}{m.sub && <span className="muted text-lg"> · {m.sub}</span>}</h3>
                    <ul className="mt-4 grid gap-6">{m.list.map(contact)}</ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
