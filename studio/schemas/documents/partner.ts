import {defineType, defineField} from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Đối tác',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Tên đối tác',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo (optional)',
      description: 'SVG hoặc PNG transparent. Display height ~40-60px.',
      type: 'image',
    }),
    defineField({
      name: 'order',
      title: 'Thứ tự hiển thị',
      type: 'number',
      initialValue: 99,
    }),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', media: 'logo', subtitle: 'order'}, prepare: ({title, media, subtitle}) => ({title, subtitle: subtitle != null ? `#${subtitle}` : '', media})},
})
