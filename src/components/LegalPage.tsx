import { LEGAL, type LegalSlug } from '@/data/legal'
import { alternates, isLocale, DEFAULT_LOCALE } from '@/lib/i18n'

const doc = (lang: string, slug: LegalSlug) => LEGAL[isLocale(lang) ? lang : DEFAULT_LOCALE][slug]

export function legalMetadata(lang: string, slug: LegalSlug) {
  const d = doc(lang, slug)
  return { title: `${d.title} | Quinta da Touriga-Chã`, description: d.description, alternates: alternates(lang, `/${slug}`) }
}

// Plain reading page for the legal texts
export default function LegalPage({ lang, slug }: { lang: string; slug: LegalSlug }) {
  const d = doc(lang, slug)
  return (
    <div className="pt-[var(--nav-h)]">
      <section className="py-12 md:py-16">
        <div className="wrap">
          <article className="max-w-3xl">
            <h1 className="h2">{d.title}</h1>
            <p className="mt-4 text-sm opacity-70">{d.updated}</p>
            {d.sections.map((s) => (
              <section key={s.h} className="mt-10">
                <h2 className="font-[family-name:var(--font-display)] text-2xl">{s.h}</h2>
                {s.p?.map((t) => <p key={t} className="mt-4 leading-relaxed">{t}</p>)}
                {s.ul && <ul className="mt-4 grid list-disc gap-2 pl-5 leading-relaxed">{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  )
}
