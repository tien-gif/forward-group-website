import {defineType, defineField} from 'sanity'

export const pressItem = defineType({
  name: 'pressItem',
  title: 'Báo chí',
  type: 'document',
  fields: [
    defineField({
      name: 'outlet',
      title: 'Tên báo / outlet',
      description: 'Sweet spot 6-15 ký tự, tối đa 20',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'title',
      title: 'Tiêu đề bài báo',
      description: 'Sweet spot 40-80 ký tự, tối đa 120',
      type: 'localizedString',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'date',
      title: 'Ngày đăng (display string)',
      description: 'Vd: "Sep 2024", "Jul 2024"',
      type: 'string',
    }),
    defineField({
      name: 'url',
      title: 'URL bài báo',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Thứ tự hiển thị',
      type: 'number',
      initialValue: 99,
    }),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {outlet: 'outlet', title: 'title.en', date: 'date'},
    prepare: ({outlet, title, date}) => ({
      title: outlet || '?',
      subtitle: [date, title?.slice(0, 50)].filter(Boolean).join(' · '),
    }),
  },
})
