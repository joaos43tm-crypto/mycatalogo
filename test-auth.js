const { createClient } = require('@supabase/supabase-js')

require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testAuth() {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: 'joaosilva012015@gmail.com',
        password: 'Joao@2911',
    })
    console.log('Result:', JSON.stringify({ data, error }, null, 2))
}

testAuth()
