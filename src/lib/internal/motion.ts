import { cubicOut, quintOut } from "svelte/easing"
import type { TransitionConfig } from "svelte/transition"

/**
 * Bloom motion helpers.
 *
 * `pop` — floating layers (menus, popovers, tooltips, lists, pickers) grow
 * out of the side they are anchored to and settle. Reads bits-ui's
 * `data-side` so the offset always points back toward the trigger.
 *
 * `rise` — modal content lifts a few pixels into place.
 */
export type PopParams = { duration?: number; distance?: number; start?: number }

const offsets: Record<string, [number, number]> = {
  top: [0, 1],
  bottom: [0, -1],
  left: [1, 0],
  right: [-1, 0],
}

function reduced() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
}

export function pop(node: Element, { duration = 180, distance = 6, start = 0.96 }: PopParams = {}): TransitionConfig {
  if (reduced()) return { duration: 0 }
  const side = node.getAttribute("data-side") ?? "bottom"
  const [dx, dy] = offsets[side] ?? [0, -1]
  return {
    duration,
    easing: quintOut,
    css: (t, u) =>
      `opacity: ${t}; transform: translate(${dx * distance * u}px, ${dy * distance * u}px) scale(${start + (1 - start) * t});`,
  }
}

export type RiseParams = { duration?: number; y?: number; start?: number }

export function rise(_node: Element, { duration = 240, y = 12, start = 0.97 }: RiseParams = {}): TransitionConfig {
  if (reduced()) return { duration: 0 }
  return {
    duration,
    easing: quintOut,
    css: (t, u) => `opacity: ${t}; transform: translateY(${y * u}px) scale(${start + (1 - start) * t});`,
  }
}

export function softFade(_node: Element, { duration = 200 }: { duration?: number } = {}): TransitionConfig {
  if (reduced()) return { duration: 0 }
  return { duration, easing: cubicOut, css: (t) => `opacity: ${t};` }
}
