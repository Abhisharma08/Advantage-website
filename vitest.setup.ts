import 'dotenv/config'

// Integration tests always run against the separate test database, never the dev DB.
if (!process.env.TEST_DATABASE_URL) throw new Error('TEST_DATABASE_URL must be set (see .env.example)')
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
process.env.DISABLE_REVALIDATE = 'true'
process.env.JOBS_AUTORUN = 'false'
process.env.LEAD_EMAIL_ENABLED = 'false'
delete process.env.LEAD_WEBHOOK_URL
delete process.env.TURNSTILE_SECRET_KEY
