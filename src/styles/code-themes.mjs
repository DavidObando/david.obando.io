import { ExpressiveCodeTheme } from 'astro-expressive-code';

export const gsharpDarkTheme = new ExpressiveCodeTheme({
  name: 'gsharp-dark',
  type: 'dark',
  fg: '#e2e8f0',
  bg: '#111827',
  colors: {
    'editor.background': '#111827',
    'editor.foreground': '#e2e8f0',
    'editor.lineHighlightBackground': '#38bdf814',
    'editor.selectionBackground': '#38bdf83d',
    'editorLineNumber.foreground': '#475569',
    'titleBar.activeBackground': '#0f172a',
    'titleBar.activeForeground': '#cbd5e1',
    'titleBar.border': '#1e293b',
    'tab.activeBackground': '#111827',
    'tab.activeForeground': '#f1f5f9',
    'tab.activeBorderTop': '#38bdf8',
    'tab.inactiveBackground': '#0f172a',
    'tab.inactiveForeground': '#94a3b8',
    'terminal.background': '#0f172a',
    'terminal.foreground': '#e2e8f0',
    'scrollbarSlider.background': '#94a3b833',
    'scrollbarSlider.hoverBackground': '#94a3b859',
  },
  settings: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: '#94a3b8', fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'keyword.control',
        'keyword.declaration',
        'keyword.modifier',
        'keyword.other',
        'storage',
        'storage.type',
        'storage.modifier',
      ],
      settings: { foreground: '#38bdf8' },
    },
    {
      scope: ['keyword.operator', 'punctuation', 'meta.brace'],
      settings: { foreground: '#94a3b8' },
    },
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'meta.embedded.assembly',
        'punctuation.definition.string',
      ],
      settings: { foreground: '#34d399' },
    },
    {
      scope: ['constant.character.escape', 'constant.other.placeholder'],
      settings: { foreground: '#7dd3fc' },
    },
    {
      scope: [
        'constant.numeric',
        'constant.language',
        'constant.language.boolean',
        'constant.other.symbol',
        'support.constant',
      ],
      settings: { foreground: '#fbbf24' },
    },
    {
      scope: ['constant.language.null', 'constant.language.null.gsharp'],
      settings: { foreground: '#fbbf24', fontStyle: 'italic' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call entity.name.function',
        'entity.name.tag',
      ],
      settings: { foreground: '#60a5fa' },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'entity.name.struct',
        'entity.name.interface',
        'entity.other.inherited-class',
        'support.type',
        'support.class',
        'storage.type.annotation',
        'entity.other.attribute-name',
      ],
      settings: { foreground: '#2dd4bf' },
    },
    {
      scope: ['support.type.primitive', 'support.type.primitive.gsharp'],
      settings: { foreground: '#2dd4bf', fontStyle: 'bold' },
    },
    {
      scope: ['variable', 'variable.other', 'variable.parameter', 'entity.name.variable'],
      settings: { foreground: '#e2e8f0' },
    },
    {
      scope: ['variable.language', 'variable.language.this'],
      settings: { foreground: '#38bdf8', fontStyle: 'italic' },
    },
    {
      scope: ['markup.heading', 'entity.name.section'],
      settings: { foreground: '#38bdf8', fontStyle: 'bold' },
    },
    {
      scope: ['markup.inserted', 'punctuation.definition.inserted'],
      settings: { foreground: '#34d399' },
    },
    {
      scope: ['markup.deleted', 'punctuation.definition.deleted'],
      settings: { foreground: '#fb7185' },
    },
    {
      scope: ['invalid', 'invalid.illegal'],
      settings: { foreground: '#fda4af' },
    },
  ],
});

export const gsharpLightTheme = new ExpressiveCodeTheme({
  name: 'gsharp-light',
  type: 'light',
  fg: '#0f172a',
  bg: '#f8fafc',
  colors: {
    'editor.background': '#f8fafc',
    'editor.foreground': '#0f172a',
    'editor.lineHighlightBackground': '#0284c714',
    'editor.selectionBackground': '#0284c729',
    'editorLineNumber.foreground': '#94a3b8',
    'titleBar.activeBackground': '#f1f5f9',
    'titleBar.activeForeground': '#334155',
    'titleBar.border': '#e2e8f0',
    'tab.activeBackground': '#f8fafc',
    'tab.activeForeground': '#0f172a',
    'tab.activeBorderTop': '#0284c7',
    'tab.inactiveBackground': '#f1f5f9',
    'tab.inactiveForeground': '#64748b',
    'terminal.background': '#f1f5f9',
    'terminal.foreground': '#0f172a',
    'scrollbarSlider.background': '#0f172a29',
    'scrollbarSlider.hoverBackground': '#0f172a47',
  },
  settings: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: '#64748b', fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'keyword.control',
        'keyword.declaration',
        'keyword.modifier',
        'keyword.other',
        'storage',
        'storage.type',
        'storage.modifier',
      ],
      settings: { foreground: '#c2410c' },
    },
    {
      scope: ['keyword.operator', 'punctuation', 'meta.brace'],
      settings: { foreground: '#475569' },
    },
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'meta.embedded.assembly',
        'punctuation.definition.string',
      ],
      settings: { foreground: '#0f766e' },
    },
    {
      scope: ['constant.character.escape', 'constant.other.placeholder'],
      settings: { foreground: '#0369a1' },
    },
    {
      scope: [
        'constant.numeric',
        'constant.language',
        'constant.language.boolean',
        'constant.other.symbol',
        'support.constant',
      ],
      settings: { foreground: '#1d4ed8' },
    },
    {
      scope: ['constant.language.null', 'constant.language.null.gsharp'],
      settings: { foreground: '#1d4ed8', fontStyle: 'italic' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call entity.name.function',
        'entity.name.tag',
      ],
      settings: { foreground: '#9a3412' },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'entity.name.struct',
        'entity.name.interface',
        'entity.other.inherited-class',
        'support.type',
        'support.class',
        'storage.type.annotation',
        'entity.other.attribute-name',
      ],
      settings: { foreground: '#0369a1' },
    },
    {
      scope: ['support.type.primitive', 'support.type.primitive.gsharp'],
      settings: { foreground: '#0369a1', fontStyle: 'bold' },
    },
    {
      scope: ['variable', 'variable.other', 'variable.parameter', 'entity.name.variable'],
      settings: { foreground: '#0f172a' },
    },
    {
      scope: ['variable.language', 'variable.language.this'],
      settings: { foreground: '#c2410c', fontStyle: 'italic' },
    },
    {
      scope: ['markup.heading', 'entity.name.section'],
      settings: { foreground: '#0369a1', fontStyle: 'bold' },
    },
    {
      scope: ['markup.inserted', 'punctuation.definition.inserted'],
      settings: { foreground: '#0f766e' },
    },
    {
      scope: ['markup.deleted', 'punctuation.definition.deleted'],
      settings: { foreground: '#be123c' },
    },
    {
      scope: ['invalid', 'invalid.illegal'],
      settings: { foreground: '#be123c' },
    },
  ],
});
