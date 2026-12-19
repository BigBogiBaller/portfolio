"use client"

import { useEffect, useState } from "react"

export type MarketingConsent = "granted" | "denied" | "unset"

type LinkedInTracker = ((action: string, data: Record<string, string | number>) => void) & { q: unknown[][] }

type LinkedInWindow = Window & {
  _linkedin_partner_id?: string
  _linkedin_data_partner_ids?: string[]
  lintrk?: LinkedInTracker
}

function loadLinkedInInsight() {
  const linkedinWindow = window as LinkedInWindow
  linkedinWindow._linkedin_partner_id = "8147194"
  linkedinWindow._linkedin_data_partner_ids = linkedinWindow._linkedin_data_partner_ids ?? []

  if (!linkedinWindow._linkedin_data_partner_ids.includes("8147194")) {
    linkedinWindow._linkedin_data_partner_ids.push("8147194")
  }

  if (!linkedinWindow.lintrk) {
    const tracker = ((action: string, data: Record<string, string | number>) => {
      tracker.q.push([action, data])
    }) as LinkedInTracker
    tracker.q = []
    linkedinWindow.lintrk = tracker
  }

  if (!document.querySelector('script[data-linkedin-insight="8147194"]')) {
    const script = document.createElement("script")
    script.async = true
    script.type = "text/javascript"
    script.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js"
    script.dataset.linkedinInsight = "8147194"
    document.head.appendChild(script)
  }
}

function removeLinkedInInsight() {
  document.querySelector('script[data-linkedin-insight="8147194"]')?.remove()
  const linkedinWindow = window as LinkedInWindow
  delete linkedinWindow.lintrk
}

function saveConsent(value: Exclude<MarketingConsent, "unset">) {
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `linkedin-marketing-consent=${value}; Path=/; Max-Age=15552000; SameSite=Lax${secure}`
}

export function LinkedInConsent({ initialConsent }: { initialConsent: MarketingConsent }) {
  const [consent, setConsent] = useState(initialConsent)

  useEffect(() => {
    if (consent === "granted") loadLinkedInInsight()
  }, [consent])

  function chooseConsent(value: Exclude<MarketingConsent, "unset">) {
    saveConsent(value)
    if (value === "denied") removeLinkedInInsight()
    setConsent(value)
  }

  if (consent !== "unset") {
    return (
      <div className="mx-auto mt-7 flex max-w-6xl flex-col gap-3 border-t border-[#e7e9e4] pt-5 text-sm text-[#68716a] sm:flex-row sm:items-center sm:justify-between">
        <p>LinkedIn-Marketing-Cookies: {consent === "granted" ? "zugelassen" : "abgelehnt"}.</p>
        <button type="button" onClick={() => chooseConsent(consent === "granted" ? "denied" : "granted")} className="w-fit underline underline-offset-4 hover:text-[#202522]">{consent === "granted" ? "Einwilligung widerrufen" : "Marketing-Cookies erlauben"}</button>
      </div>
    )
  }

  return (
    <div className="mx-auto mt-7 max-w-6xl border-t border-[#e7e9e4] pt-5">
      <p className="max-w-3xl text-sm leading-6 text-[#68716a]">
        Wenn du zustimmst, wird der LinkedIn Insight Tag geladen. LinkedIn kann dadurch deinen Besuch dieser Seite für Reichweitenmessung und Werbung erfassen. Deine Auswahl wird für sechs Monate gespeichert. Mehr zur Datenverarbeitung steht in der <a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noreferrer" className="underline underline-offset-2">LinkedIn-Datenschutzerklärung</a>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => chooseConsent("granted")} className="rounded-full bg-[#202522] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2b7654]">Marketing-Cookies erlauben</button>
        <button type="button" onClick={() => chooseConsent("denied")} className="rounded-full border border-[#cdd3cb] px-5 py-2.5 text-sm font-semibold text-[#3f4942] transition-colors hover:bg-[#f0f2ed]">Ablehnen</button>
      </div>
    </div>
  )
}
