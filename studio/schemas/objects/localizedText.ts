import {defineType, defineField} from 'sanity'

/**
 * Like localizedString but for longer multi-line text (paragraphs, body copy).
 * Renders as a textarea with 4 rows by default.
 */
export const localizedText = defineType({
  name: 'localizedText',
  title: 'Translatable paragraph',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'vi',
      title: 'Tiếng Việt',
      type: 'text',
      rows: 4,
      description: 'Để trống nếu chưa cần — site sẽ tự fallback về English.',
    }),
  ],
  preview: {
    select: {en: 'en'},
    prepare({en}) {
      return {
        title: en ? en.slice(0, 60) + (en.length > 60 ? '…' : '') : '(empty)',
      }
    },
  },
})
