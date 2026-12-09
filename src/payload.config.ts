
import path from 'path'
import { buildConfig } from 'payload'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { ParishPages } from './collections/ParishPages'
import { Events } from './collections/Events'
import { Liturgies } from './collections/Liturgies'
import { CatholicCalendar } from './collections/CatholicCalendar'
import { DonationTransactions } from './collections/DonationTransactions'
import { ParishMessages } from './collections/ParishMessages'
import { ParishNotifications } from './collections/ParishNotifications'
import { NotificationSubscribers } from './collections/NotificationSubscribers'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET!,
  
storage: [
  vercelBlobStorage({
    enabled: true,
    collections: {
      media: true,
    },
    token: process.env.CHURCH_PUBLIC_BLOB_READ_WRITE_TOKEN,
    clientUploads: true,
  }),
],
  
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
  }),

  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },

  collections: [
    Admins,
    Media,
    Folders,
    Tags,
    ParishPages,
    Events,
    Liturgies,
    CatholicCalendar,
    DonationTransactions,
    ParishMessages,
    ParishNotifications,
    NotificationSubscribers,
  ],

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },

  plugins: [mcpPlugin({})],
})
