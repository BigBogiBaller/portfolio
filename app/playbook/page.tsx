import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { ArrowDownToLine, ArrowRight, Check, LockKeyhole, Sparkles } from "lucide-react"
import { CalendlyEmbed } from "./calendly-embed"
import { LinkedInConsent } from "./linkedin-consent"

export const metadata: Metadata = {
  title: "Dein KI-Akquise-Playbook",
  description: "Das kostenlose KI-Akquise-Playbook von Bogdan Lekić und deine persönliche Potenzialanalyse.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default async function PlaybookPage() {
  const cookieStore = await cookies()
  const consentCookie = cookieStore.get("linkedin-marketing-consent")?.value
  const initialConsent = consentCookie === "granted" ? "granted" : consentCookie === "denied" ? "denied" : "unset"

  return (
    <main className="playbook-page relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#f4f4f0] text-[#202522]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-sm font-bold tracking-tight">bogdanlekic.com</Link>
        <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-[#6b716c] sm:block">Kostenloses Playbook</span>
      </header>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7dcd5] bg-white/70 px-4 py-2 text-sm font-medium text-[#526057]">
            <Sparkles className="size-4 text-[#2b7654]" aria-hidden="true" />
            Für B2B-Firmen mit 3.000 bis 30.000+ € pro Neukunde
          </p>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Danke, hier ist dein <span className="text-[#2b7654]">Playbook.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-[#616a63] sm:text-xl">
            Entdecke, wie du Firmen mit aktuellem Bedarf und Budget findest – und daraus planbar Gespräche auf LinkedIn machst.
          </p>
          <a
            href="/playbook/ki-akquise-playbook.pdf"
            download="KI-Akquise-Playbook-Bogdan-Lekic.pdf"
            className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#202522] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#2b7654] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b7654]"
          >
            <ArrowDownToLine className="size-5" aria-hidden="true" />
            Playbook als PDF herunterladen
          </a>
          <p className="mt-4 text-sm text-[#727a73]">10 Seiten · kostenlos · sofort verfügbar</p>
        </div>

        <div className="mx-auto w-full max-w-md lg:justify-self-end">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[#1e2923] p-7 text-white shadow-[0_24px_80px_-30px_rgba(22,40,30,0.55)] sm:p-9">
            <div className="flex items-center justify-between border-b border-white/15 pb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
              <span>KI-Akquise</span><span>2027</span>
            </div>
            <div className="py-12 sm:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9ad3ae]">Kostenloses Playbook</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">Finde Kunden, die jetzt kaufen wollen.</h2>
              <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">Wie B2B-Firmen Kaufsignale erkennen und daraus planbar Gespräche machen.</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-5 text-sm text-white/70">
              <span>Bogdan Lekić</span><span>bogdanlekic.com</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2b7654]">Praxisbeispiel</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">5 Termine, 3 Zusagen in der ersten Woche.</h2>
            <p className="mt-5 text-lg leading-8 text-[#616a63]">
              Ein Anbieter für Solaranlagen-Inspektion per Drohne wollte international wachsen – ohne in jedem Land ein Vertriebsteam aufzubauen. Das System fand passende Signale, erstellte Ziellisten und startete persönliche Kampagnen.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-[#e5e8e2] bg-[#f8f9f6] p-7 sm:p-9">
              <p className="text-sm font-medium text-[#68716a]">In der ersten Woche</p>
              <p className="mt-3 text-6xl font-semibold tracking-[-0.06em] sm:text-7xl">5</p>
              <p className="mt-2 text-lg font-semibold">Gespräche mit Entscheidern</p>
            </article>
            <article className="rounded-2xl border border-[#d6e6da] bg-[#eef5ef] p-7 sm:p-9">
              <p className="text-sm font-medium text-[#526057]">Aus den Gesprächen</p>
              <p className="mt-3 text-6xl font-semibold tracking-[-0.06em] text-[#2b7654] sm:text-7xl">3</p>
              <p className="mt-2 text-lg font-semibold">konkrete Zusagen</p>
            </article>
          </div>
          <p className="mt-5 text-sm text-[#727a73]">Ergebnis der ersten Woche nach Kampagnenstart. Individuelle Resultate hängen von Markt, Angebot und Zielgruppe ab.</p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2b7654]">Dein nächster Schritt · kostenlos · 30 Minuten</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">Finde heraus, welches Potenzial in deinem Markt steckt.</h2>
            <p className="mt-5 text-lg leading-8 text-[#616a63]">Ich bereite unser Gespräch mit echten Daten aus deinem Markt vor. Danach weißt du, wie viele passende Firmen gerade Bedarf zeigen – und welcher Weg für dich am meisten Sinn macht.</p>
            <ul className="mt-7 grid gap-3 text-sm leading-6 text-[#47524a]">
              <li className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-[#2b7654]" aria-hidden="true" />Dein Markt und aktuelle Kaufsignale in Zahlen</li>
              <li className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-[#2b7654]" aria-hidden="true" />10 konkrete Firmen mit Bedarf und Budget</li>
              <li className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-[#2b7654]" aria-hidden="true" />Eine ehrliche Empfehlung für deinen nächsten Schritt</li>
            </ul>
            <a href="https://calendly.com/bogilekic123/30min" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#202522] underline decoration-[#2b7654] decoration-2 underline-offset-4 hover:text-[#2b7654]">
              Calendly in neuem Tab öffnen <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <CalendlyEmbed />
        </div>
      </section>

      <footer className="border-t border-[#dfe3dc] bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#727a73]">Bogdan Lekić · KI-Automatisierung & Vertriebssysteme für B2B</p>
          <div className="flex items-center gap-2 text-xs text-[#727a73]"><LockKeyhole className="size-3.5" aria-hidden="true" />LinkedIn-Tracking nur mit deiner Einwilligung</div>
        </div>
        <LinkedInConsent initialConsent={initialConsent} />
      </footer>
    </main>
  )
}
