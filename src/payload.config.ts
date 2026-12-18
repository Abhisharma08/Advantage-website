import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig, type Plugin } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { CaseStudies } from './collections/CaseStudies'
import { FormSubmissions } from './collections/FormSubmissions'
import { Forms } from './collections/Forms'
import { Media } from './collections/Media'
import { DeliveryJobs, MigrationRecords, RouteRegistry } from './collections/Operational'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Redirects } from './collections/Redirects'
import { ServiceGroups } from './collections/ServiceGroups'
import { Services } from './collections/Services'
import { Categories, Clients, Team, Testimonials } from './collections/Taxonomy'
import { Users } from './collections/Users'
import { enquiryEndpoint } from './endpoints/enquiry'
import { contentEditor } from './fields/richText'
import { globals } from './globals'
import { processDeliveryQueue } from './lib/leads/delivery'
import { getServerSideURL } from './lib/url'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const isProduction = process.env.NODE_ENV === 'production'
const serverURL = getServerSideURL()

if (isProduction && (!process.env.PAYLOAD_SECRET || process.env.PAYLOAD_SECRET.length < 32)) {
  throw new Error('PAYLOAD_SECRET must be set to a strong value (32+ characters) in production.')
}

const plugins: Plugin[] = [
  seoPlugin({
    generateTitle: ({ doc }) => {
      const title = (doc as { title?: string })?.title
      return title ? `${title} | AD Vantage` : 'AD Vantage Integrated Marketing'
    },
    generateDescription: ({ doc }) => {
      const d = doc as { summary?: string; excerpt?: string }
      return (d?.summary ?? d?.excerpt ?? '').slice(0, 160)
    },
    generateURL: ({ doc }) => `${serverURL}${(doc as { path?: string })?.path ?? ''}`,
  }),
]

// S3-compatible media storage (production / MinIO). Local disk is used when no bucket is configured.
// On AWS Amplify an S3 integration provides BUCKET_NAME / BUCKET_REGION and the app's role supplies
// credentials, so access keys are only passed when set (S3-compatible services such as MinIO or R2).
// The plugin is always registered with alwaysInsertFields, so the database schema (its hidden
// _objectKey field) is the same with and without a bucket, and one set of migrations fits both.
const mediaBucket = process.env.S3_BUCKET || process.env.BUCKET_NAME
const s3AccessKeyId = process.env.S3_ACCESS_KEY_ID
const s3SecretAccessKey = process.env.S3_SECRET_ACCESS_KEY
plugins.push(
  s3Storage({
    enabled: Boolean(mediaBucket),
    alwaysInsertFields: true,
    collections: { media: true },
    bucket: mediaBucket ?? '',
    config: {
      endpoint: process.env.S3_ENDPOINT || undefined,
      region: process.env.S3_REGION || process.env.BUCKET_REGION || 'auto',
      forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
      ...(s3AccessKeyId && s3SecretAccessKey
        ? { credentials: { accessKeyId: s3AccessKeyId, secretAccessKey: s3SecretAccessKey } }
        : {}),
    },
  }),
)

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' — AD Vantage CMS',
      robots: 'noindex, nofollow',
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 812 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
    components: {
      beforeDashboard: ['@/components/admin/EditorialDashboard#EditorialDashboard'],
    },
  },
  collections: [
    Pages,
    Services,
    ServiceGroups,
    Posts,
    CaseStudies,
    Categories,
    Media,
    Clients,
    Testimonials,
    Team,
    Forms,
    FormSubmissions,
    DeliveryJobs,
    Redirects,
    RouteRegistry,
    MigrationRecords,
    Users,
  ],
  globals,
  editor: contentEditor,
  secret: process.env.PAYLOAD_SECRET || '',
  cors: [serverURL],
  csrf: [serverURL],
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      max: Number(process.env.DATABASE_POOL_MAX ?? 10),
    },
    // Schema push is a development convenience only; production uses reviewed migrations.
    push: !isProduction && process.env.PAYLOAD_DB_PUSH !== 'false',
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: process.env.PAYLOAD_RUN_MIGRATIONS_ON_START === 'true' ? migrations : undefined,
  }),
  email:
    process.env.SMTP_HOST && process.env.SMTP_FROM
      ? nodemailerAdapter({
          defaultFromAddress: process.env.SMTP_FROM,
          defaultFromName: process.env.SMTP_FROM_NAME || 'AD Vantage Website',
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT ?? 587),
            secure: process.env.SMTP_SECURE === 'true',
            auth: process.env.SMTP_USER
              ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
              : undefined,
          },
        })
      : undefined,
  endpoints: [enquiryEndpoint],
  jobs: {
    tasks: [
      {
        slug: 'processLeadDelivery',
        label: 'Process lead delivery outbox',
        retries: 0,
        schedule: [{ cron: '* * * * *', queue: 'leads' }],
        handler: async ({ req }) => {
          const output = await processDeliveryQueue(req.payload)
          return { output }
        },
      },
    ],
    autoRun: [{ cron: '* * * * *', queue: 'leads', limit: 5 }],
    shouldAutoRun: () => process.env.JOBS_AUTORUN !== 'false',
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      admin: {
        ...(defaultJobsCollection.admin ?? {}),
        group: 'Administration',
        hidden: ({ user }) => !(user as { roles?: string[] } | null)?.roles?.includes('admin'),
      },
    }),
    access: {
      run: ({ req }) =>
        Boolean((req.user as { roles?: string[] } | null)?.roles?.includes('admin')),
    },
  },
  sharp,
  plugins,
  telemetry: false,
})
