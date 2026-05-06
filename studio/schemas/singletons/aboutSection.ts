import {defineType, defineField} from 'sanity'

export const aboutSection = defineType({
  name: 'aboutSection',
  title: 'About (Giới thiệu)',
  type: 'document',
  fields: [
    defineField({name: 'tag', title: 'Eyebrow tag', description: 'Vd: "01 — About"', type: 'localizedString'}),
    defineField({name: 'headline1', title: 'Headline dòng 1', description: 'Sweet spot 8-15 ký tự, tối đa 20', type: 'localizedString'}),
    defineField({name: 'headline2', title: 'Headline dòng 2 (italic + xanh)', description: 'Sweet spot 8-15 ký tự', type: 'localizedString'}),
    defineField({name: 'body1', title: 'Body — đoạn 1', description: 'Sweet spot 130-180 ký tự, tối đa 250', type: 'localizedText'}),
    defineField({name: 'body2', title: 'Body — đoạn 2', description: 'Sweet spot 180-260 ký tự, tối đa 320', type: 'localizedText'}),
    defineField({name: 'body3', title: 'Body — đoạn 3', description: 'Sweet spot 180-260 ký tự, tối đa 320', type: 'localizedText'}),
    defineField({
      name: 'stats',
      title: 'Thống kê (4 ô số)',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'number', title: 'Con số (chuỗi tự do)', description: 'Vd: "+50", "12M", "99.8%", "24/7"', type: 'string'}),
          defineField({name: 'label', title: 'Nhãn', description: 'Sweet spot 12-20 ký tự', type: 'localizedString'}),
        ],
        preview: {select: {n: 'number', l: 'label.en'}, prepare: ({n, l}) => ({title: `${n || '?'} — ${l || '?'}`})},
      }],
      validation: (R) => R.max(4),
    }),
  ],
  preview: {prepare: () => ({title: 'ℹ️ About Section'})},
})
