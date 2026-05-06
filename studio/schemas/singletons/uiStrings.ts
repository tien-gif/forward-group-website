import {defineType, defineField} from 'sanity'

/**
 * UI strings — minor text scattered across the site
 * (footer, chat widget, form, ticker, placeholders).
 * Editing this rarely needed; kept in one place for clean nav.
 */
export const uiStrings = defineType({
  name: 'uiStrings',
  title: 'UI Strings (Footer / Chat / Form)',
  type: 'document',
  fields: [
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'tagline1', title: 'Tagline dòng 1', type: 'localizedString'}),
        defineField({name: 'tagline2', title: 'Tagline dòng 2', type: 'localizedString'}),
        defineField({name: 'contactLabel', title: '"Get in touch" label', type: 'localizedString'}),
        defineField({name: 'copyright', title: 'Copyright text', type: 'localizedString'}),
        defineField({name: 'socialsGroupLabel', title: 'Socials col title — Group', type: 'localizedString'}),
        defineField({name: 'socialsLabelLabel', title: 'Socials col title — Label', type: 'localizedString'}),
        defineField({name: 'socialsMediaLabel', title: 'Socials col title — Media', type: 'localizedString'}),
        defineField({name: 'socialsTechLabel', title: 'Socials col title — Tech', type: 'localizedString'}),
      ],
    }),

    defineField({
      name: 'chat',
      title: 'Chat widget',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'title', title: 'Chat panel title', description: 'Vd: "How can we help?"', type: 'localizedString'}),
        defineField({name: 'messengerTitle', title: 'Messenger button title', type: 'localizedString'}),
        defineField({name: 'messengerMeta', title: 'Messenger meta', type: 'localizedString'}),
        defineField({name: 'whatsappTitle', title: 'WhatsApp button title', type: 'localizedString'}),
        defineField({name: 'whatsappMeta', title: 'WhatsApp meta', type: 'localizedString'}),
        defineField({name: 'telegramTitle', title: 'Telegram button title', type: 'localizedString'}),
        defineField({name: 'telegramMeta', title: 'Telegram meta', type: 'localizedString'}),
        defineField({name: 'aiTitle', title: 'AI button title', type: 'localizedString'}),
        defineField({name: 'aiMeta', title: 'AI meta', type: 'localizedString'}),
        defineField({name: 'aiGreeting', title: 'AI assistant greeting', type: 'localizedText'}),
        defineField({name: 'aiPlaceholder', title: 'AI input placeholder', type: 'localizedString'}),
        defineField({name: 'aiDisclaimer', title: 'AI disclaimer text', type: 'localizedText'}),
      ],
    }),

    defineField({
      name: 'form',
      title: 'Contact form',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'name', title: 'Name label', type: 'localizedString'}),
        defineField({name: 'namePlaceholder', title: 'Name placeholder', type: 'localizedString'}),
        defineField({name: 'email', title: 'Email label', type: 'localizedString'}),
        defineField({name: 'emailPlaceholder', title: 'Email placeholder', type: 'localizedString'}),
        defineField({name: 'interest', title: 'Interest label', type: 'localizedString'}),
        defineField({name: 'interestLabelOption', title: 'Option: Forward Label', type: 'localizedString'}),
        defineField({name: 'interestTechOption', title: 'Option: Forward Tech', type: 'localizedString'}),
        defineField({name: 'interestInvestOption', title: 'Option: Investment', type: 'localizedString'}),
        defineField({name: 'interestOtherOption', title: 'Option: Other', type: 'localizedString'}),
        defineField({name: 'message', title: 'Message label', type: 'localizedString'}),
        defineField({name: 'messagePlaceholder', title: 'Message placeholder', type: 'localizedString'}),
        defineField({name: 'submit', title: 'Submit button text', type: 'localizedString'}),
      ],
    }),

    defineField({
      name: 'placeholders',
      title: 'Placeholder texts',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'cover', title: '"Cover placeholder"', type: 'localizedString'}),
        defineField({name: 'photo', title: '"Photo placeholder"', type: 'localizedString'}),
        defineField({name: 'follow', title: '"Follow"', type: 'localizedString'}),
      ],
    }),

    defineField({
      name: 'nav',
      title: 'Navigation labels',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'about', title: 'About', type: 'localizedString'}),
        defineField({name: 'divisions', title: 'Divisions', type: 'localizedString'}),
        defineField({name: 'works', title: 'Works', type: 'localizedString'}),
        defineField({name: 'people', title: 'People', type: 'localizedString'}),
        defineField({name: 'contact', title: 'Contact', type: 'localizedString'}),
        defineField({name: 'cta', title: 'CTA button', type: 'localizedString'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: '📝 UI Strings'})},
})
