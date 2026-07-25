require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

async function debugSettings() {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

    // Get the user we are using
    const { data: adminUser } = await supabase.auth.admin.getUserById(
        (await supabase.auth.admin.listUsers()).data.users.find(u => u.email === 'joaosilva012015@gmail.com').id
    );

    console.log("Admin User UID:", adminUser.user.id);

    // Check if in administrators
    const { data: isAdmin, error: adminErr } = await supabase
        .from('administrators')
        .select('*')
        .eq('id', adminUser.user.id);

    console.log("Is in administrators?", isAdmin, adminErr);

    // Check settings
    const { data: settings, error: setErr } = await supabase.from('settings').select('*');
    console.log("Settings rows:", settings, setErr);
}

debugSettings();
