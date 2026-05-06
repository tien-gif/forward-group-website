import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'hjb8ve3e',
    dataset: 'production',
  },
  // Studio host — when you run `npm run deploy`, Studio deploys to:
  //   https://forward-group.sanity.studio
  // (you can change this once during the first deploy)
  studioHost: 'forward-group',
})
