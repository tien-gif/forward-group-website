// Central registry of all schema types.

// Reusable inline objects
import {localizedString} from './objects/localizedString'
import {localizedText} from './objects/localizedText'
import {divisionSocials} from './objects/divisionSocials'

// Singletons (one instance each — site sections + settings)
import {heroSection} from './singletons/heroSection'
import {aboutSection} from './singletons/aboutSection'
import {servicesSection} from './singletons/servicesSection'
import {contactSection} from './singletons/contactSection'
import {worksSection} from './singletons/worksSection'
import {peopleSection} from './singletons/peopleSection'
import {siteSettings} from './singletons/siteSettings'
import {uiStrings} from './singletons/uiStrings'

// Repeatable documents
import {project} from './documents/project'
import {partner} from './documents/partner'
import {pressItem} from './documents/pressItem'
import {person} from './documents/person'
import {worksItem} from './documents/worksItem'

export const schemaTypes = [
  // Objects
  localizedString,
  localizedText,
  divisionSocials,

  // Singletons
  heroSection,
  aboutSection,
  servicesSection,
  contactSection,
  worksSection,
  peopleSection,
  siteSettings,
  uiStrings,

  // Documents
  project,
  partner,
  pressItem,
  person,
  worksItem,
]
