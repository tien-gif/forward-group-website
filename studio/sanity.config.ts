import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'
import {structure} from './structure'

// Singleton schema types — only one document of each can ever exist.
// Used to filter out "duplicate" / "delete" actions and "create new" templates.
const SINGLETONS = [
  'heroSection',
  'aboutSection',
  'servicesSection',
  'contactSection',
  'worksSection',
  'peopleSection',
  'siteSettings',
  'uiStrings',
]

export default defineConfig({
  name: 'forward-group',
  title: 'Forward Group',

  // Project ID + dataset given by Sanity on project creation.
  projectId: 'hjb8ve3e',
  dataset: 'production',

  plugins: [
    // Main Studio navigation with custom structure (singletons + lists).
    structureTool({structure}),
    // Vision: GROQ query playground (dev tool, useful for debugging).
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Hide actions that would create/destroy more than one of a singleton.
    actions: (input, context) => {
      if (SINGLETONS.includes(context.schemaType)) {
        return input.filter(
          ({action}) => !['duplicate', 'unpublish', 'delete'].includes(action!),
        )
      }
      return input
    },
    // Hide singletons from the global "Create new" menu.
    newDocumentOptions: (prev, {creationContext}) => {
      if (creationContext.type === 'global') {
        return prev.filter((item) => !SINGLETONS.includes(item.templateId))
      }
      return prev
    },
  },
})
