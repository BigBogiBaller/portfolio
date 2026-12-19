"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CalendarDays, ExternalLink } from "lucide-react"

export function CalendlyEmbed() {
  const [isLoaded, setIsLoaded] = useState(false)
  const router = useRouter()

  useEffect(() => {
    function handleCalendlyMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return
      if (event.data?.event === "calendly.event_scheduled") router.push("/playbook/termin-gebucht")
    }

    window.addEventListener("message", handleCalendlyMessage)
    return () => window.removeEventListener("message", handleCalendlyMessage)
  }, [router])

  return (
    <div className="overflow-hidden rounded-3xl border border-[#dfe3dc] bg-white shadow-[0_18px_60px_-35px_rgba(22,40,30,0.35)]">
      <div className="flex items-start justify-between gap-4 border-b border-[#e7e9e4] px-5 py-5 sm:px-7">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2b7654]">Kostenlos · 30 Minuten</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">Potenzialanalyse buchen</h3>
        </div>
        <CalendarDays className="mt-1 size-5 shrink-0 text-[#2b7654]" aria-hidden="true" />
      </div>
      {isLoaded ? (
        <iframe
          title="Calendly-Termin für deine kostenlose Potenzialanalyse buchen"
          src="https://calendly.com/bogilekic123/30min?hide_gdpr_banner=1"
          className="h-[760px] w-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[540px]">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#eef5ef] text-[#2b7654]"><CalendarDays className="size-6" aria-hidden="true" /></div>
          <h4 className="mt-5 text-xl font-semibold">Wähle direkt einen passenden Termin</h4>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#68716a]">Der Kalender wird erst geladen, wenn du ihn öffnest. Dabei wird eine Verbindung zu Calendly hergestellt.</p>
          <button type="button" onClick={() => setIsLoaded(true)} className="mt-6 rounded-full bg-[#202522] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#2b7654] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b7654]">Kalender anzeigen</button>
          <a href="https://calendly.com/bogilekic123/30min" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#68716a] underline underline-offset-4 hover:text-[#202522]">Calendly separat öffnen <ExternalLink className="size-3.5" aria-hidden="true" /></a>
        </div>
      )}
    </div>
  )
}
