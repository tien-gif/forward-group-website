import {defineType, defineField} from 'sanity'

/**
 * Reusable object: a division's social URLs (Facebook, Instagram, etc.).
 * Used 4× in siteSettings (group, label, media, tech).
 */
export const divisionSocials = defineType({
  name: 'divisionSocials',
  title: 'Division social URLs',
  type: 'object',
  fields: [
    defineField({name: 'facebook', title: 'Facebook URL', type: 'url'}),
    defineField({name: 'instagram', title: 'Instagram URL', type: 'url'}),
    defineField({name: 'linkedin', title: 'LinkedIn URL', type: 'url'}),
    defineField({name: 'youtube', title: 'YouTube URL', type: 'url'}),
    defineField({name: 'tiktok', title: 'TikTok URL', type: 'url'}),
  ],
})
