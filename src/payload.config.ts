import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import type { Plugin } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { JobOpenings } from './collections/JobsOpenings'
import { Clients } from './collections/clients'
import { Blogs } from './collections/Blogs'

// Use S3 for media in production (Amplify Lambda has no persistent disk).
// Local dev with no S3 creds falls back to Payload's default local-disk storage.
const s3Bucket = process.env.S3_BUCKET
const s3Region = process.env.S3_REGION || 'ap-south-1'

const s3Plugin: Plugin | null = s3Bucket
  ? s3Storage({
      collections: {
        media: {
          // The bucket is public-read, so point `url` straight at S3 instead of
          // proxying every image through /api/media/file on the Amplify Lambda.
          // Must match the S3 remotePattern in next.config.mjs.
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) =>
            `https://${s3Bucket}.s3.${s3Region}.amazonaws.com/${path.posix.join(prefix || '', encodeURIComponent(filename))}`,
        },
      },
      bucket: s3Bucket,
      config: {
        region: s3Region,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    })
  : null

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Public URL of the deployed site. Needed by Payload to construct admin
// redirect URLs correctly when running behind a CDN/proxy (e.g. CloudFront in
// front of AWS Amplify), where the request `host` header may not be the
// canonical public domain.
const serverURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://www.codeethics.in' : 'http://localhost:3000')

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    avatar: 'default',
    importMap: {
      baseDir: path.resolve(dirname),
    },
    theme: 'dark',
    meta: {
      title: 'Code Ethics',
      description: 'Code Ethics is a platform for sharing and discussing ethical coding practices.',
      icons: [
        {
          url: './images/icons/favicon.ico',
        },
      ],
    },
    components: {
      graphics: {
        Icon: './components/Icon',
        Logo: './components/Logo',
      },
    },
  },
  collections: [Users, Media, JobOpenings, Clients, Blogs],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [payloadCloudPlugin(), ...(s3Plugin ? [s3Plugin] : [])],
})
