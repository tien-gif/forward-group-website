import {defineType, defineField} from 'sanity'

/**
 * Project (dự án) — repeatable document type.
 * Each project is one card on the Works page.
 */
export const project = defineType({
  name: 'project',
  title: 'Dự án',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tên dự án',
      description: 'Sweet spot 15-30 ký tự, tối đa 45',
      type: 'localizedString',
      validation: (Rule) => Rule.required().error('Tên dự án là bắt buộc'),
    }),
    defineField({
      name: 'tag',
      title: 'Loại',
      description: 'Vd: "Production", "EP", "Single", "Album". Sweet spot 6-12 ký tự.',
      type: 'localizedString',
    }),
    defineField({
      name: 'summary',
      title: 'Tóm tắt',
      description: 'Mô tả ngắn dự án. Sweet spot 100-150 ký tự, tối đa 200.',
      type: 'localizedText',
    }),
    defineField({
      name: 'cover',
      title: 'Ảnh cover (16:9)',
      description: 'Min 800×450, ideal 1600×900. WebP/JPG, ≤200KB sau khi nén.',
      type: 'image',
      options: {
        hotspot: true,
        accept: 'image/webp, image/jpeg, image/png',
      },
    }),
    defineField({
      name: 'coverGradient',
      title: 'Gradient style (nếu chưa có ảnh)',
      description: 'Chọn 1 trong 4 style gradient placeholder, dùng khi chưa upload ảnh thật.',
      type: 'number',
      options: {
        list: [
          {title: 'Style 1 — Blue gradient', value: 1},
          {title: 'Style 2 — Indigo gradient', value: 2},
          {title: 'Style 3 — Radial blue', value: 3},
          {title: 'Style 4 — Diagonal', value: 4},
        ],
        layout: 'radio',
      },
      initialValue: 1,
    }),
    defineField({
      name: 'stats',
      title: 'Thống kê (3 ô số)',
      description: 'Vd: Streams 2.1M / Tracks 8 / Year 2024',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Giá trị',
              description: 'Số hoặc text ngắn. Vd: "2.1M", "8", "2024"',
              type: 'string',
            }),
            defineField({
              name: 'label',
              title: 'Nhãn',
              description: 'Sweet spot 6-12 ký tự. Vd: "Streams", "Tracks", "Year"',
              type: 'localizedString',
            }),
          ],
          preview: {
            select: {value: 'value', label: 'label.en'},
            prepare: ({value, label}) => ({title: `${value || '?'} — ${label || '?'}`}),
          },
        },
      ],
      validation: (Rule) => Rule.max(3).warning('Chỉ hiển thị tối đa 3 ô thống kê'),
    }),
    defineField({
      name: 'socials',
      title: 'Social links',
      description: 'URL các platform của dự án này. Để trống ô nào thì icon đó ẩn.',
      type: 'object',
      fields: [
        defineField({name: 'facebook', title: 'Facebook URL', type: 'url'}),
        defineField({name: 'instagram', title: 'Instagram URL', type: 'url'}),
        defineField({name: 'tiktok', title: 'TikTok URL', type: 'url'}),
        defineField({name: 'youtube', title: 'YouTube URL', type: 'url'}),
      ],
      options: {collapsible: true, collapsed: false},
    }),
    defineField({
      name: 'order',
      title: 'Thứ tự hiển thị',
      description: 'Số càng nhỏ càng hiển thị trước. Vd: 1, 2, 3...',
      type: 'number',
      initialValue: 99,
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title.en',
      tag: 'tag.en',
      media: 'cover',
      order: 'order',
    },
    prepare({title, tag, media, order}) {
      return {
        title: title || '(Chưa có tên)',
        subtitle: [order != null ? `#${order}` : null, tag].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
