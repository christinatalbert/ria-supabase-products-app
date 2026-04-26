import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bzwchxzryalqdxdpwwgg.supabase.co'
const supabaseKey = 'sb_publishable_uQM8Qnrt0i5OW96srgLDWg_Bx3gS8fg'

export const supabase = createClient(supabaseUrl, supabaseKey)