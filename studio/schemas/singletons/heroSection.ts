import {defineType, defineField} from 'sanity'

/**
 * Hero section on the homepage — the big "Sound. Capital. Forward." block.
 * Singleton: only one instance ever exists.
 */
export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero (Trang chủ)',
  type: 'document',
  fields: [
    defineField({
      name: 'tag',
      title: 'Eyebrow tag',
      description: 'Sweet spot 25-35 ký tự, tối đa 50. Vd: "Forward — culture in motion"',
      type: 'localizedString',
    }),
    defineField({
      name: 'line1',
      title: 'Headline dòng 1',
      description: '1 từ. Sweet spot 4-10 ký tự, tối đa 12. Vd: "Sound."',
      type: 'localizedString',
    }),
    defineField({
      name: 'line2',
      title: 'Headline dòng 2 (italic serif)',
      description: '1 từ. Hiển thị bằng font italic serif. Vd: "Capital."',
      type: 'localizedString',
    }),
    defineField({
      name: 'line3',
      title: 'Headline dòng 3 (màu xanh)',
      description: '1 từ. Hiển thị bằng màu blue brand. Vd: "Forward."',
      type: 'localizedString',
    }),
    defineField({
      name: 'body',
      title: 'Body text',
      description: 'Đoạn giới thiệu dưới headline. Sweet spot 200-280 ký tự, tối đa 350.',
      type: 'localizedText',
    }),
    defineField({
      name: 'ctaPrimary',
      title: 'CTA chính (nút xanh)',
      description: 'Sweet spot 18-25 ký tự, tối đa 30. Vd: "Explore the divisions"',
      type: 'localizedString',
    }),
    defineField({
      name: 'ctaGhost',
      title: 'CTA phụ (nút viền)',
      description: 'Sweet spot 15-22 ký tự, tối đa 28. Vd: "Start a conversation"',
      type: 'localizedString',
    }),
  ],
  preview: {
    prepare() {
      return {title: '🏠 Hero Section'}
    },
  },
})
