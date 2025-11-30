import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'

const email = process.argv[2]

if (!email) {
  console.error('Usage: npm run make-admin -- <email>')
  process.exit(1)
}

const supabaseUrl = process.env.VITE_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in the environment')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function makeAdmin() {
  const { data, error } = await supabase.auth.admin.listUsers({ email })

  if (error) {
    console.error('Error fetching user:', error.message)
    process.exit(1)
  }

  const user = data?.users?.[0]

  if (!user) {
    console.error('No user found with email', email)
    process.exit(1)
  }

  const appMetadata = { ...(user.app_metadata || {}), is_admin: true }

  const { data: updated, error: updateError } = await supabase.auth.admin.updateUserById(
    user.id,
    { app_metadata: appMetadata },
  )

  if (updateError) {
    console.error('Error updating user:', updateError.message)
    process.exit(1)
  }

  console.log(`User ${updated.user.email} is now an admin.`)
}

await makeAdmin()
