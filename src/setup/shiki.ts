import { defineShikiSetup } from '@slidev/types'

// GitHub's classic code colours, chosen after comparing 22 palettes on the deck's code panels.
// On #f5f5f7, keywords (4.2:1), parameters (3.2:1) and comments (4.4:1) sit a little under
// 4.5:1; on #1d1d1f, only comments do (3.5:1).
// Backgrounds are overridden by the deck's code panels (--deck-surface).
export default defineShikiSetup(() => ({
  themes: {
    light: 'github-light',
    dark: 'github-dark',
  },
}))
