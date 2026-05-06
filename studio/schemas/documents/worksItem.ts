import {defineType, defineField} from 'sanity'

/**
 * Items in the Browse dropdown on Works page (shows / musics / upcoming projects).
 * One short row per item.
 */
export const worksItem = defineType({
  name: 'worksItem',
  title: 'Works list item',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Loại',
      type: 'string',
      options: {
        list: [
          {title: '🎬 Shows', value: 'shows'},
          {title: '🎵 Musics', value: 'musics'},
          {title: '🚀 Upcoming projects', value: 'upcoming'},
        ],
        layout: 'radio',
      },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'title',
      title: 'Tiêu đề',
      type: 'localizedString',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'meta',
      title: 'Meta (year / type / etc.)',
      description: 'Vd: "2024", "EP · 2024", "Q3 2025"',
      type: 'localizedString',
    }),
    defineField({
      name: 'order',
      title: 'Thứ tự hiển thị',
      type: 'number',
      initialValue: 99,
    }),
  ],
  orderings: [
    {title: 'Category, then order', name: 'catThenOrder', by: [{field: 'category', direction: 'asc'}, {field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title.en', meta: 'meta.en', cat: 'category'},
    prepare: ({title, meta, cat}) => {
      const catEmoji = cat === 'shows' ? '🎬' : cat === 'musics' ? '🎵' : cat === 'upcoming' ? '🚀' : '?'
      return {title: title || '?', subtitle: `${catEmoji} ${meta || ''}`}
    },
  },
})
