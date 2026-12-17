/** Ephemeral E2E accounts (created in global setup, removed in teardown). */
export const E2E_PASSWORD = process.env.E2E_PASSWORD ?? 'E2e-only-password-9f3!'
export const E2E_USERS = {
  admin: 'e2e-admin@test.local',
  editor: 'e2e-editor@test.local',
  author: 'e2e-author@test.local',
  sales: 'e2e-sales@test.local',
} as const
