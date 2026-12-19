import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { CalendarCheck2, ArrowRight } from "lucide-react"
import { LinkedInConsent, type MarketingConsent } from "../linkedin-consent"

export const metadata: Metadata = {
  title: "Termin bestätigt",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default async function BookingConfirmedPage() {
  const cookieStore = await cookies()
  const consentCookie = cookieStore.get("linkedin-marketing-consent")?.value
  const initialConsent: MarketingConsent = consentCookie === "granted" ? "granted" : consentCookie === "denied" ? "denied" : "unset"

  return (
    <main className="playbook-page relative left-1/2 flex min-h-screen w-screen -translate-x-1/2 flex-col bg-[#f4f4f0] px-5 py-8 text-[#202522] sm:px-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link href="/" className="text-sm font-bold tracking-tight">bogdanlekic.com</Link>
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#6b716c]">Potenzialanalyse</span>
      </header>
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-20 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#e7f0e8] text-[#2b7654]"><CalendarCheck2 className="size-7" aria-hidden="true" /></div>
        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[#2b7654]">Termin gebucht</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">Danke – ich freue mich auf unser Gespräch.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-[#616a63]">Du erhältst die Terminbestätigung und alle Details direkt von Calendly per E-Mail.</p>
        <Link href="/playbook" className="mt-8 inline-flex items-center gap-2 font-semibold underline decoration-[#2b7654] decoration-2 underline-offset-4 hover:text-[#2b7654]">Zurück zum Playbook <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </section>
      <footer className="mx-auto w-full max-w-6xl border-t border-[#dfe3dc] bg-transparent pt-5 text-xs text-[#727a73]">
        LinkedIn-Tracking nur mit deiner Einwilligung.
        <LinkedInConsent initialConsent={initialConsent} />
      </footer>
    </main>
  )
}
