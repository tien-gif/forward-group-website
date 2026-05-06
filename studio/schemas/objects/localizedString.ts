import {defineType, defineField} from 'sanity'

/**
 * Reusable object for short translatable strings (headlines, button labels, etc.).
 * Each field that uses this gets two inputs side-by-side: English + Vietnamese.
 *
 * Empty `vi` falls back to `en` automatically on the live site.
 */
export const localizedString = defineType({
  name: 'localizedString',
  title: 'Translatable string',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'string',
    }),
    defineField({
      name: 'vi',
      title: 'Tiếng Việt',
      type: 'string',
      description: 'Để trống nếu chưa cần — site sẽ tự fallback về English.',
    }),
  ],
  preview: {
    select: {en: 'en', vi: 'vi'},
    prepare({en, vi}) {
      return {
        title: en || '(no English)',
        subtitle: vi || '(VI empty)',
      }
    },
  },
})
