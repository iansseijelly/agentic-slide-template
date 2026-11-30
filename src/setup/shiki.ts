import { defineShikiSetup } from '@slidev/types'

// Xcode's "Default (Light)" and "Default (Dark)" source editor colours.
// Backgrounds are overridden by the deck's code panels (--deck-surface).
function xcode(type: 'light' | 'dark', c: Record<string, string>) {
  return {
    name: `xcode-${type}`,
    type,
    colors: { 'editor.background': c.bg, 'editor.foreground': c.plain },
    tokenColors: [
      { settings: { foreground: c.plain } },
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.comment } },
      { scope: ['keyword', 'storage.type', 'storage.modifier', 'constant.language', 'variable.language'], settings: { foreground: c.keyword, fontStyle: 'bold' } },
      { scope: ['keyword.operator', 'punctuation'], settings: { foreground: c.plain, fontStyle: '' } },
      { scope: ['string', 'punctuation.definition.string'], settings: { foreground: c.string } },
      { scope: ['constant.numeric', 'constant.character'], settings: { foreground: c.number } },
      { scope: ['entity.name.type', 'entity.name.class', 'entity.other.inherited-class', 'support.type', 'support.class'], settings: { foreground: c.type } },
      { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: c.func } },
    ],
  }
}

export default defineShikiSetup(() => ({
  themes: {
    light: xcode('light', { bg: '#ffffff', plain: '#000000', comment: '#5d6c79', keyword: '#9b2393', string: '#c41a16', number: '#1c00cf', type: '#3900a0', func: '#6c36a9' }),
    dark: xcode('dark', { bg: '#1f1f24', plain: '#ffffffd9', comment: '#6c7986', keyword: '#fc5fa3', string: '#fc6a5d', number: '#d0bf69', type: '#d0a8ff', func: '#a167e6' }),
  },
}))
