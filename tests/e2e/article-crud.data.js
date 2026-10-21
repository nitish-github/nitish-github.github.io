export const editorTypes = [
  { type: 'custom', label: 'Custom' },
  { type: 'tiptap', label: 'Tiptap' },
  { type: 'lexical', label: 'Lexical' },
  { type: 'markdown', label: 'Markdown' },
]

export const contentBlockScenarios = [
  {
    name: 'repeated Custom editor blocks',
    blocks: [
      { type: 'custom', label: 'Custom', content: 'First repeated Custom block' },
      { type: 'custom', label: 'Custom', content: 'Second repeated Custom block' },
    ],
  },
  {
    name: 'mixed editor blocks',
    blocks: [
      { type: 'tiptap', label: 'Tiptap', content: 'First mixed Tiptap block' },
      { type: 'custom', label: 'Custom', content: 'Second mixed Custom block' },
      { type: 'lexical', label: 'Lexical', content: 'Third mixed Lexical block' },
      { type: 'markdown', label: 'Markdown', content: '### Fourth mixed Markdown block' },
    ],
  },
]
