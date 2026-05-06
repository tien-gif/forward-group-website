import {defineType, defineField} from 'sanity'

export const worksSection = defineType({
  name: 'worksSection',
  title: 'Works page (Trang Works)',
  type: 'document',
  fields: [
    defineField({name: 'tag', title: 'Eyebrow tag (top of Works hero)', type: 'localizedString'}),
    defineField({name: 'headline1', title: 'Headline dòng 1', description: 'Vd: "Things"', type: 'localizedString'}),
    defineField({name: 'headline2', title: 'Headline dòng 2 (italic xanh)', description: 'Vd: "in motion."', type: 'localizedString'}),
    defineField({name: 'intro', title: 'Intro paragraph', description: 'Sweet spot 150-220 ký tự', type: 'localizedText'}),
    defineField({name: 'browseLabel', title: 'Browse dropdown label', description: 'Vd: "Browse"', type: 'localizedString'}),
    defineField({name: 'categoryShows', title: 'Category: Shows label', type: 'localizedString'}),
    defineField({name: 'categoryMusics', title: 'Category: Musics label', type: 'localizedString'}),
    defineField({name: 'categoryUpcoming', title: 'Category: Upcoming label', type: 'localizedString'}),

    defineField({
      name: 'partners',
      title: 'Section: Partners',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'tag', title: 'Eyebrow', type: 'localizedString'}),
        defineField({name: 'headline', title: 'Headline', type: 'localizedString'}),
        defineField({name: 'body', title: 'Body', type: 'localizedText'}),
      ],
    }),

    defineField({
      name: 'projects',
      title: 'Section: Projects',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'tag', title: 'Eyebrow', type: 'localizedString'}),
        defineField({name: 'headline', title: 'Headline', type: 'localizedString'}),
        defineField({name: 'body', title: 'Body', type: 'localizedText'}),
        defineField({name: 'pressLabel', title: '"In the news" label', type: 'localizedString'}),
      ],
    }),

    defineField({
      name: 'soundtracks',
      title: 'Section: Soundtracks',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'tag', title: 'Eyebrow', type: 'localizedString'}),
        defineField({name: 'headline', title: 'Headline', type: 'localizedString'}),
        defineField({name: 'body', title: 'Body', type: 'localizedText'}),
        defineField({
          name: 'stats',
          title: 'Stats (4 ô)',
          type: 'array',
          of: [{type: 'object', fields: [
            defineField({name: 'number', title: 'Số', type: 'string'}),
            defineField({name: 'label', title: 'Nhãn', type: 'localizedString'}),
          ]}],
          validation: (R) => R.max(4),
        }),
      ],
    }),

    defineField({
      name: 'upcoming',
      title: 'Section: Upcoming',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'tag', title: 'Eyebrow', type: 'localizedString'}),
        defineField({name: 'headline', title: 'Headline', type: 'localizedString'}),
        defineField({name: 'body', title: 'Body', type: 'localizedText'}),
        defineField({
          name: 'stats',
          title: 'Stats (4 ô)',
          type: 'array',
          of: [{type: 'object', fields: [
            defineField({name: 'number', title: 'Số', type: 'string'}),
            defineField({name: 'label', title: 'Nhãn', type: 'localizedString'}),
          ]}],
          validation: (R) => R.max(4),
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: '📋 Works Page'})},
})
