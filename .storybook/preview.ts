import type { Preview } from "@storybook/nextjs-vite";

import { fontVariables } from "../src/lib/fonts";

import "../app/globals.css";

// Stories don't render app/layout.tsx, so apply the font variables to the iframe's <html> here.
document.documentElement.classList.add(...fontVariables.split(" "));

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo"
    }
  }
};

export default preview;
