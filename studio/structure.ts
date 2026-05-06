import type {StructureResolver} from 'sanity/structure'

/**
 * Custom desk structure.
 * Singletons appear as direct links; repeatable docs appear as collapsible lists.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Forward Group Content')
    .items([
      // === Section content (homepage + Works/People pages) ===
      S.listItem()
        .title('🏠 Hero (Trang chủ)')
        .id('heroSection')
        .child(S.document().schemaType('heroSection').documentId('heroSection').title('Hero')),

      S.listItem()
        .title('ℹ️ About (Giới thiệu)')
        .id('aboutSection')
        .child(S.document().schemaType('aboutSection').documentId('aboutSection').title('About')),

      S.listItem()
        .title('🏢 Services / Divisions')
        .id('servicesSection')
        .child(S.document().schemaType('servicesSection').documentId('servicesSection').title('Services')),

      S.listItem()
        .title('📧 Contact (Liên hệ)')
        .id('contactSection')
        .child(S.document().schemaType('contactSection').documentId('contactSection').title('Contact')),

      S.listItem()
        .title('📋 Works page')
        .id('worksSection')
        .child(S.document().schemaType('worksSection').documentId('worksSection').title('Works')),

      S.listItem()
        .title('👥 People page')
        .id('peopleSection')
        .child(S.document().schemaType('peopleSection').documentId('peopleSection').title('People')),

      S.divider(),

      // === Repeatable content ===
      S.documentTypeListItem('project').title('📁 Dự án'),
      S.documentTypeListItem('partner').title('🤝 Đối tác'),
      S.documentTypeListItem('pressItem').title('📰 Báo chí'),
      S.documentTypeListItem('person').title('👤 Đội ngũ'),
      S.documentTypeListItem('worksItem').title('📑 Works list items'),

      S.divider(),

      // === Site-wide settings (touched rarely) ===
      S.listItem()
        .title('⚙️ Site Settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site Settings')),

      S.listItem()
        .title('📝 UI Strings')
        .id('uiStrings')
        .child(S.document().schemaType('uiStrings').documentId('uiStrings').title('UI Strings')),
    ])
