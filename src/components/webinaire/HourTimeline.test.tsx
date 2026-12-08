import { act } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mockIntersectionObserver, mockReducedMotion } from '@/lib/hooks/test-utils'
import { HourTimeline } from './HourTimeline'

/**
 * t-20261115-16: under reduced motion the hour stays in its final state. The motion gate saw one
 * `data-phase` change on `.wbn-hour` when the page is walked step by step: the hydration render reads
 * the server snapshot of the reduced-motion query (false), so the arming effect could run before the
 * real answer (true) arrived, and the bar then played when it scrolled into view.
 */
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

/** The server HTML of the component, parsed into a container in the document (what the export ships). */
function serverContainer(): HTMLElement {
  const doc = new DOMParser().parseFromString(
    `<div id="root">${renderToString(<HourTimeline />)}</div>`,
    'text/html',
  )
  const container = document.importNode(doc.getElementById('root') as HTMLElement, true)
  document.body.appendChild(container)
  return container
}

describe('HourTimeline under reduced motion', () => {
  it('never leaves the final state, even below the fold at hydration and scrolled into view', async () => {
    mockReducedMotion(true)
    const io = mockIntersectionObserver()
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      top: 5000,
      bottom: 5400,
      left: 0,
      right: 800,
      width: 800,
      height: 400,
      x: 0,
      y: 5000,
      toJSON: () => ({}),
    } as DOMRect)

    const container = serverContainer()
    const hour = container.querySelector('.wbn-hour') as HTMLElement
    const phases: string[] = []
    const observer = new MutationObserver(() => phases.push(hour.dataset.phase ?? ''))
    observer.observe(hour, { attributes: true, attributeFilter: ['data-phase'] })

    await act(async () => {
      hydrateRoot(container, <HourTimeline />)
    })
    await act(async () => {
      io.trigger(hour, true)
    })
    await act(async () => {})
    observer.disconnect()

    expect(hour.dataset.phase).toBe('final')
    expect(phases).toEqual([])
    container.remove()
  })
})
