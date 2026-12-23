import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kzntlksgupsgarpjkefg.supabase.co';
const supabaseAnonKey = 'sb_publishable_iQS1Wm8BHy7pyJikCupofg_63PLkD6M';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);