import {defineType, defineField} from 'sanity'

/**
 * Site-wide settings: brand info, contact details, chat handles, division socials.
 * One singleton; touched rarely.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'brand',
      title: 'Brand',
      type: 'object',
      fields: [
        defineField({name: 'name', title: 'Brand name', type: 'string', description: 'Vd: "Forward Group"'}),
        defineField({name: 'legalName', title: 'Legal entity name', type: 'string', description: 'Vd: "Forward Originals JSC"'}),
      ],
    }),

    defineField({
      name: 'peopleEnabled',
      title: 'Hiện trang People?',
      description: 'Bật khi nội dung People sẵn sàng public. Khi tắt, link "People" trên nav ẩn.',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'contact',
      title: 'Contact details',
      type: 'object',
      fields: [
        defineField({name: 'email', title: 'Email', type: 'string'}),
        defineField({name: 'whatsappNumber', title: 'WhatsApp number (digits, country code, no +)', type: 'string', description: 'Vd: "84901234567" (drop số 0 đầu, prepend 84)'}),
        defineField({name: 'whatsappDisplay', title: 'WhatsApp hiển thị', type: 'string', description: 'Vd: "+84 901 234 567"'}),
        defineField({name: 'addressFull', title: 'Địa chỉ đầy đủ (multi-line)', type: 'text', rows: 3}),
        defineField({name: 'addressShort', title: 'Địa chỉ ngắn (footer)', type: 'string'}),
      ],
    }),

    defineField({
      name: 'chat',
      title: 'Chat widget handles',
      type: 'object',
      fields: [
        defineField({name: 'messengerHandle', title: 'Messenger handle (becomes m.me/{handle})', type: 'string'}),
        defineField({name: 'whatsappNumber', title: 'WhatsApp number (becomes wa.me/{number})', type: 'string'}),
        defineField({name: 'telegramHandle', title: 'Telegram handle (becomes t.me/{handle})', type: 'string'}),
      ],
    }),

    defineField({
      name: 'socialsGroup',
      title: 'Socials — Forward Group',
      type: 'divisionSocials',
      options: {collapsible: true, collapsed: true},
    }),
    defineField({
      name: 'socialsLabel',
      title: 'Socials — Forward Label',
      type: 'divisionSocials',
      options: {collapsible: true, collapsed: true},
    }),
    defineField({
      name: 'socialsMedia',
      title: 'Socials — Forward Media',
      type: 'divisionSocials',
      options: {collapsible: true, collapsed: true},
    }),
    defineField({
      name: 'socialsTech',
      title: 'Socials — Forward Tech',
      type: 'divisionSocials',
      options: {collapsible: true, collapsed: true},
    }),
  ],
  preview: {prepare: () => ({title: '⚙️ Site Settings'})},
})
