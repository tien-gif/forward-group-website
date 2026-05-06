import {defineType, defineField} from 'sanity'

export const person = defineType({
  name: 'person',
  title: 'Đội ngũ (founders + team heads)',
  type: 'document',
  fields: [
    defineField({
      name: 'role_type',
      title: 'Loại',
      type: 'string',
      options: {
        list: [
          {title: 'Founder (card lớn)', value: 'founder'},
          {title: 'Team head (card nhỏ)', value: 'teamHead'},
        ],
        layout: 'radio',
      },
      initialValue: 'teamHead',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'name',
      title: 'Tên',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'role',
      title: 'Chức danh (role)',
      description: 'Vd: "Co-founder & CEO", "Head of Label". Sweet spot 12-25 ký tự.',
      type: 'localizedString',
    }),
    defineField({
      name: 'bio',
      title: 'Tiểu sử',
      description: 'Founder: 200-300 ký tự (cap 400). Team head: 50-100 ký tự (cap 150).',
      type: 'localizedText',
    }),
    defineField({
      name: 'photo',
      title: 'Ảnh',
      description: 'Founder: 4:5 portrait (1600×2000 ideal). Team: 1:1 square (1200×1200 ideal). WebP/JPG ≤300KB.',
      type: 'image',
      options: {hotspot: true},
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
    select: {name: 'name', role: 'role.en', type: 'role_type', media: 'photo'},
    prepare: ({name, role, type, media}) => ({
      title: name || '(Chưa có tên)',
      subtitle: [type === 'founder' ? '⭐ Founder' : '👤 Team', role].filter(Boolean).join(' · '),
      media,
    }),
  },
})
