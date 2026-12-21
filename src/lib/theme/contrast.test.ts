import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const theme = readFileSync(new URL('./theme.css', import.meta.url), 'utf8')

// Follow the default palette aliases so a brand change checks the actual pairings.
const colors = new Map(
  Array.from(theme.split('@layer base')[0].matchAll(/--color-([\w-]+):\s*([^;]+);/g),
    ([, name, value]) => [name, value] as const)
)

function luminance(name: string): number {
  const color = colors.get(name) ?? ''
  const alias = color.match(/^var\(--color-([\w-]+)\)$/)
  if (alias) return luminance(alias[1])
  if (!/^#[a-f\d]{6}$/i.test(color)) throw new Error(`Expected an RGB color for ${name}`)
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(color.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

describe('Bloom default contrast', () => {
  it.each([
    ['foreground', 'background', 7],
    ['caption', 'surface', 7],
    ['disabled-foreground', 'disabled', 4.5],
    ['surface', 'primary-900', 7],
    ['surface', 'primary-800', 7],
    ['primary-foreground', 'primary', 4.5],
    ['primary-ink', 'primary-soft', 4.5],
    ['destructive', 'field', 4.5],
    ['control', 'field', 3],
    ['focus', 'surface', 3],
  ] as const)('%s on %s meets %s:1', (ink, ground, minimum) => {
    const a = luminance(ink)
    const b = luminance(ground)
    expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toBeGreaterThanOrEqual(minimum)
  })
})
