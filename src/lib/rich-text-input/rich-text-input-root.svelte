<script lang="ts" module>
  import { Editor } from "@tiptap/core"
  import { BubbleMenu } from "@tiptap/extension-bubble-menu"
  import { Placeholder } from "@tiptap/extensions"
  import StarterKit from "@tiptap/starter-kit"
  import { cva } from "../internal/cva.js"
  import { untrack } from "svelte"
  import type { HTMLAttributes } from "svelte/elements"

  import BubbleMenuToolbar from "./bubble-menu.svelte"

  export const variants = cva({
    // Heading sizes/weights mirror Bloom's typo-h* scale; set as utilities so
    // they win over Tailwind's preflight reset inside the contenteditable.
    base: "flex min-h-24 w-full min-w-0 flex-col rounded-lg border-2 border-border bg-field px-4 py-3 typo-md text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft hover:border-border-accent hover:bg-field-accent focus-within:border-focus focus-within:bg-surface focus-within:outline-none focus-within:ring-4 focus-within:ring-primary/20 hover:focus-within:border-focus hover:focus-within:bg-surface aria-invalid:border-destructive aria-invalid:focus-within:border-destructive aria-invalid:focus-within:ring-destructive/15 data-readonly:cursor-default data-readonly:bg-surface data-readonly:hover:border-border data-readonly:hover:bg-surface [&_.tiptap>*+*]:mt-2 [&_.tiptap_h1]:typo-h1 [&_.tiptap_h2]:typo-h2 [&_.tiptap_h3]:typo-h3 [&_.tiptap_h4]:typo-h4",
  })

  export type Props = {
    /** The editor content as an HTML string. Bindable. */
    value?: string
    /** Placeholder shown while the editor is empty. */
    placeholder?: string
    /** Whether the content can be edited. */
    editable?: boolean
  } & Omit<HTMLAttributes<HTMLDivElement>, "contenteditable">
</script>

<script lang="ts">
  let {
    value = $bindable(""),
    placeholder = "Write something…",
    editable = true,
    class: className,
    ...restProps
  }: Props = $props()

  let element = $state<HTMLDivElement>()
  let menuElement = $state<HTMLDivElement>()
  let editor = $state<Editor>()

  $effect(() => {
    if (!element || !menuElement) return

    // Read the initial config untracked so editing (which updates `value`)
    // never recreates the editor — the sync effects below handle updates.
    const instance = untrack(
      () =>
        new Editor({
          element,
          editable,
          content: value,
          extensions: [
            StarterKit.configure({
              bold: { HTMLAttributes: { class: "font-extrabold" } },
              bulletList: { HTMLAttributes: { class: "list-disc pl-5" } },
              orderedList: { HTMLAttributes: { class: "list-decimal pl-5" } },
              blockquote: {
                HTMLAttributes: {
                  class:
                    "border-l-2 border-border pl-3 text-muted-foreground [[data-bloom-rich-text-input]:hover_&]:border-border-accent",
                },
              },
              code: { HTMLAttributes: { class: "rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]" } },
              codeBlock: { HTMLAttributes: { class: "rounded bg-muted p-3 font-mono text-sm" } },
              link: { HTMLAttributes: { class: "text-primary-ink underline decoration-primary/50 underline-offset-2" } },
            }),
            Placeholder.configure({ placeholder }),
            BubbleMenu.configure({ element: menuElement }),
          ],
          editorProps: {
            attributes: { class: "tiptap min-h-full flex-1 outline-none" },
          },
          onUpdate: ({ editor }) => {
            value = editor.getHTML()
          },
        }),
    )

    editor = instance
    return () => {
      instance.destroy()
      editor = undefined
    }
  })

  // Keep the editor in sync when `value` is changed from the outside.
  $effect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value, { emitUpdate: false })
    }
  })

  $effect(() => {
    editor?.setEditable(editable)
  })
</script>

<div
  bind:this={element}
  data-bloom-rich-text-input
  data-readonly={editable ? undefined : ""}
  {...restProps}
  class={variants({ class: className })}
></div>

<BubbleMenuToolbar bind:element={menuElement} {editor} />

<style>
  /* Placeholder text shown by the Tiptap Placeholder extension.
     Scoped to this component so the rule doesn't leak to other .tiptap editors. */
  :global([data-bloom-rich-text-input] .tiptap p.is-editor-empty:first-child::before) {
    content: attr(data-placeholder);
    float: left;
    height: 0;
    pointer-events: none;
    color: var(--color-muted-foreground);
  }
</style>
