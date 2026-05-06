import {defineType, defineField} from 'sanity'

export const contactSection = defineType({
  name: 'contactSection',
  title: 'Contact (Liên hệ)',
  type: 'document',
  fields: [
    defineField({name: 'tag', title: 'Eyebrow tag', description: 'Vd: "03 — Contact"', type: 'localizedString'}),
    defineField({name: 'headline1', title: 'Headline dòng 1', description: '1 từ. Vd: "Move"', type: 'localizedString'}),
    defineField({name: 'headline2', title: 'Headline dòng 2 (italic xanh)', description: '1 từ. Vd: "forward."', type: 'localizedString'}),
    defineField({name: 'body', title: 'Body', description: 'Sweet spot 150-220 ký tự, tối đa 280', type: 'localizedText'}),
    defineField({
      name: 'labels',
      title: 'Labels (Email/WhatsApp/Office)',
      type: 'object',
      options: {collapsible: true},
      fields: [
        defineField({name: 'email', title: 'Label cho Email', type: 'localizedString'}),
        defineField({name: 'whatsapp', title: 'Label cho WhatsApp', type: 'localizedString'}),
        defineField({name: 'office', title: 'Label cho Office', type: 'localizedString'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: '📧 Contact Section'})},
})
