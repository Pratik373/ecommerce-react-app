import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ueuboqiishjyqturonje.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVldWJvcWlpc2hqeXF0dXJvbmplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0MjI4NjksImV4cCI6MjA3Nzk5ODg2OX0.ITJBaTqGZxvOck39CEaGQY24lhkCIl946YOR58BN5J0'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('Testing Supabase connection...')
  
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
    
    if (error) {
      console.error('❌ Error:', error.message)
      console.error('Details:', error)
      return
    }
    
    console.log('✅ Connection successful!')
    console.log('Products found:', data?.length || 0)
    console.log('Data:', data)
  } catch (err) {
    console.error('❌ Exception:', err)
  }
}

testConnection()
