import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gpzjfgwspjtvsnsutdbl.supabase.co'
const supabaseKey = 'sb_publishable_pF6SLLNUluLBboxlybX6YA_KnFwoewc'

export const supabase = createClient(supabaseUrl, supabaseKey)