
import { createClient } from '@supabase/supabase-js';

// These would normally be in environment variables
// Since we don't have them, we define placeholders.
// In a real environment, you must provide valid SUPABASE_URL and SUPABASE_ANON_KEY.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseKey);
