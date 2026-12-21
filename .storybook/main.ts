import type { StorybookConfig } from '@storybook/sveltekit';

// Bloom counterparts of the Ark UI components listed in INTERACTIONS.md.
const arkComponents = [
  'accordion',
  'avatar',
  'checkbox',
  'collapsible',
  'combobox',
  'date-field',
  'date-picker',
  'dialog',
  'input',
  'link-preview',
  'dropdown-menu',
  'navigation-menu',
  'pagination',
  'pin-input',
  'popover',
  'progress',
  'radio-group',
  'rating-group',
  'scroll-area',
  'select',
  'slider',
  'stepper',
  'switch',
  'tabs',
  'toggle',
  'toggle-group',
  'tooltip',
];

// Small composition primitives supplement the Ark catalog.
const primitives = ['button', 'card', 'label', 'separator', 'textarea'];

const config: StorybookConfig = {
  "stories": [...primitives, ...arkComponents].map(name => `../src/lib/${name}/**/*.stories.svelte`),
  "addons": [
    "@storybook/addon-svelte-csf",
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/sveltekit"
};
export default config;
