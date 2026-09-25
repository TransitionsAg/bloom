<script lang="ts" module>
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js"
  import { cva } from "../internal/cva.js"
  import type { HTMLButtonAttributes } from "svelte/elements"

  import { getStepperContext } from "./stepper-context.js"

  export const variants = cva({
    base: `${buttonBase} ${buttonSize.md} ${buttonIntent.primary}`,
  })

  export type Props = HTMLButtonAttributes
</script>

<script lang="ts">
  const context = getStepperContext("Stepper.Trigger.Next")

  let {
    disabled = false,
    type = "button",
    onclick,
    class: className,
    children,
    ...restProps
  }: Props = $props()

  const isDisabled = $derived(
    Boolean(disabled || context.disabled() || context.step() >= context.count() - 1),
  )

  const handleClick = (event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }): void => {
    onclick?.(event)

    if (event.defaultPrevented || isDisabled) return
    context.setStep(context.step() + 1)
  }
</script>

<button
  {...restProps}
  {type}
  disabled={isDisabled}
  data-disabled={isDisabled ? "" : undefined}
  data-orientation={context.orientation()}
  onclick={handleClick}
  class={variants({ class: className })}
>
  {@render children?.()}
</button>
