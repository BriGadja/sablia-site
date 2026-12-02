'use client'

import { useState } from 'react'
import { KIT } from '@/content/webinaire'

/** Writes `text` to the clipboard; falls back to a hidden textarea where the API is missing. */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Permission refused or insecure context: try the fallback below.
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  return ok
}

/**
 * The copy button of one prompt on `/webinaire/kit`. The prompt itself sits in the static HTML
 * beside it (SSR content rule), so a visitor without JavaScript can still select it by hand.
 */
export function CopyPrompt({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="wbn-copy"
      aria-label={`${KIT.prompts.copy}\u00a0: ${label}`}
      onClick={async () => {
        if (await writeClipboard(text)) {
          setCopied(true)
          window.setTimeout(() => setCopied(false), 2000)
        }
      }}
    >
      <span aria-live="polite">{copied ? KIT.prompts.copied : KIT.prompts.copy}</span>
    </button>
  )
}
