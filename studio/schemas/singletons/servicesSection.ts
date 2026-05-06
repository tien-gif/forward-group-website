import {defineType, defineField} from 'sanity'

export const servicesSection = defineType({
  name: 'servicesSection',
  title: 'Services / Divisions',
  type: 'document',
  fields: [
    defineField({name: 'tag', title: 'Eyebrow tag', description: 'Vd: "02 — Divisions"', type: 'localizedString'}),
    defineField({name: 'headline1', title: 'Headline dòng 1', description: 'Vd: "What we"', type: 'localizedString'}),
    defineField({name: 'headline2', title: 'Headline dòng 2 (italic + xanh)', description: 'Vd: "do."', type: 'localizedString'}),
    defineField({
      name: 'labelDivision',
      title: 'Forward Label division',
      type: 'object',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', description: 'Vd: "/ Forward Label"', type: 'localizedString'}),
        defineField({name: 'title', title: 'Title', description: 'Sweet spot 35-50 ký tự, tối đa 65', type: 'localizedString'}),
        defineField({name: 'body', title: 'Body', description: 'Sweet spot 130-180 ký tự, tối đa 220', type: 'localizedText'}),
        defineField({
          name: 'bullets',
          title: 'Bullet points',
          type: 'array',
          of: [{type: 'localizedString'}],
          description: 'Mỗi bullet sweet spot 30-45 ký tự',
          validation: (R) => R.max(6),
        }),
      ],
    }),
    defineField({
      name: 'techDivision',
      title: 'Forward Tech division',
      type: 'object',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', description: 'Vd: "/ Forward Tech"', type: 'localizedString'}),
        defineField({name: 'title', title: 'Title', type: 'localizedString'}),
        defineField({name: 'body', title: 'Body', type: 'localizedText'}),
        defineField({
          name: 'bullets',
          title: 'Bullet points',
          type: 'array',
          of: [{type: 'localizedString'}],
          validation: (R) => R.max(6),
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: '🏢 Services Section'})},
})
