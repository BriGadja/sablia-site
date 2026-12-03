import { describe, expect, it } from 'vitest'
import { frenchSpacing } from './format'

/** Text written outside this repo (the hub's resources and letters) gets French spacing at render. */
describe('frenchSpacing', () => {
  it('puts a no-break space before : ; ? ! and %', () => {
    expect(frenchSpacing('Claude dans Excel : les fichiers ; 89 % ? Oui !')).toBe(
      'Claude dans Excel : les fichiers ; 89 % ? Oui !',
    )
  })

  it('leaves text that already has it, and punctuation glued to a word, alone', () => {
    expect(frenchSpacing('Prix : 12:30, https://sablia.io/?t=1')).toBe(
      'Prix : 12:30, https://sablia.io/?t=1',
    )
  })
})
