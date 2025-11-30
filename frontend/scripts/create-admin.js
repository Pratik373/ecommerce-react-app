import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

const supabaseUrl = process.env.VITE_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
    console.error('Missing env vars. Make sure .env exists and contains VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
})

// Get email from command line or use default
const email = process.argv[2] || 'admin@example.com'

// Generate a secure random password
function generatePassword(length = 16) {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
    let password = ''
    const randomBytes = crypto.randomBytes(length)

    for (let i = 0; i < length; i++) {
        password += charset[randomBytes[i] % charset.length]
    }

    return password
}

const password = generatePassword()

async function createAdmin() {
    console.log('\n🔐 Creating admin user...\n')

    // Check if user exists first
    const { data: existingUsers } = await supabase.auth.admin.listUsers()
    const existingUser = existingUsers?.users?.find(u => u.email === email)

    if (existingUser) {
        console.log('⚠️  User already exists. Promoting to admin...')
        const { error: updateError } = await supabase.auth.admin.updateUserById(
            existingUser.id,
            { app_metadata: { ...existingUser.app_metadata, is_admin: true } }
        )
        if (updateError) {
            console.error('❌ Error updating user:', updateError.message)
        } else {
            console.log('✅ User promoted to admin successfully.')
            console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
            console.log('📧 Email:    ', email)
            console.log('🔑 Password: (use your existing password)')
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
        }
        return
    }

    const { data, error } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        app_metadata: { is_admin: true },
        user_metadata: { name: 'Admin User' }
    })

    if (error) {
        console.error('❌ Error creating user:', error.message)
        return
    }

    console.log('✅ Admin user created successfully!\n')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('📧 Email:    ', email)
    console.log('🔑 Password: ', password)
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('\n⚠️  IMPORTANT: Save these credentials securely!')
    console.log('   The password cannot be retrieved later.\n')
}

createAdmin()
