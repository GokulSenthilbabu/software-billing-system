import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const isPlaceholder = !supabaseUrl || 
                      !supabaseAnonKey || 
                      supabaseUrl.includes('your-project.supabase.co') || 
                      supabaseAnonKey.includes('your-anon-key-here');

if (isPlaceholder) {
  console.warn('⚠️ Supabase credentials not set or using placeholders. Please update your .env file.');
}

// Fallback to valid URL structure and key to prevent createClient from crashing the app at load time.
const finalUrl = supabaseUrl && !supabaseUrl.includes('your-project.supabase.co') 
  ? supabaseUrl 
  : 'https://placeholder-project.supabase.co';

const finalKey = supabaseAnonKey && !supabaseAnonKey.includes('your-anon-key-here') 
  ? supabaseAnonKey 
  : 'placeholder-key';

export const supabase = createClient(finalUrl, finalKey);

