require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

async function testInsert() {
    const supabaseAdmin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
    const { data: { users } } = await supabaseAdmin.auth.admin.listUsers();
    const adminUser = users.find(u => u.email === 'joaosilva012015@gmail.com');

    // Create client as the admin user
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

    // Login to get session
    const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: 'joaosilva012015@gmail.com',
        password: 'Joao@2911'
    });

    if (signInErr) {
        console.error("Sign in error", signInErr);
        return;
    }

    const { error: insertError, data: insertData } = await supabase
        .from('settings')
        .insert({
            company_name: 'Test',
            whatsapp: '123'
        }).select('*');

    console.log("Insert result:", { insertData, insertError });
}

testInsert();
