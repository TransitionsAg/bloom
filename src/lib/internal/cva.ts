import { defineConfig } from "cva"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * Bloom's `cva`. Identical API to the `cva` package, but the final class list
 * runs through tailwind-merge, so a `class` passed to a component reliably
 * wins over the component's own utility for the same property
 * (`<Avatar.Root class="size-8">` really is 32px).
 */
const twMerge = extendTailwindMerge<"typo">({
  extend: {
    theme: {
      radius: ["leaf", "leaf-sm", "leaf-lg"],
      ease: ["out-soft", "in-soft", "spring"],
      shadow: ["xs", "sm", "md", "lg"],
    },
    classGroups: {
      typo: [
        {
          typo: ["display", "h1", "h2", "h3", "h4", "title", "p", "md", "button", "label", "sm", "xs", "tiny", "caption"],
        },
      ],
    },
  },
})

export const { cva, cx, compose } = defineConfig({
  hooks: {
    onComplete: (className) => twMerge(className),
  },
})

export type { VariantProps } from "cva"
