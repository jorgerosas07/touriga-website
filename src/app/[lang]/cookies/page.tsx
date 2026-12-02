import LegalPage, { legalMetadata } from '@/components/LegalPage'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return legalMetadata(lang, 'cookies')
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return <LegalPage lang={lang} slug="cookies" />
}
