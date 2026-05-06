import {defineType, defineField} from 'sanity'

export const peopleSection = defineType({
  name: 'peopleSection',
  title: 'People page (Trang People)',
  type: 'document',
  fields: [
    defineField({name: 'tag', title: 'Eyebrow tag', type: 'localizedString'}),
    defineField({name: 'headline1', title: 'Headline dòng 1', description: 'Vd: "The"', type: 'localizedString'}),
    defineField({name: 'headline2', title: 'Headline dòng 2 (italic xanh)', description: 'Vd: "team behind it."', type: 'localizedString'}),
    defineField({name: 'intro', title: 'Intro paragraph', type: 'localizedText'}),
    defineField({name: 'foundersTag', title: 'Founders section eyebrow', description: 'Vd: "/ 01 — Founders"', type: 'localizedString'}),
    defineField({name: 'teamTag', title: 'Team heads section eyebrow', description: 'Vd: "/ 02 — Team heads"', type: 'localizedString'}),
  ],
  preview: {prepare: () => ({title: '👥 People Page'})},
})
