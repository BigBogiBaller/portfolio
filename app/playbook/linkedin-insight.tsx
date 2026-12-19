"use client"

import { useEffect } from "react"

type LinkedInTracker = ((action: string, data: Record<string, string | number>) => void) & { q: unknown[][] }

type LinkedInWindow = Window & {
  _linkedin_partner_id?: string
  _linkedin_data_partner_ids?: string[]
  lintrk?: LinkedInTracker
}

export function LinkedInInsight() {
  useEffect(() => {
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
  }, [])

  return null
}
