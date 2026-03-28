const rawApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? '';

// Supabase project connection — must match the workspace Supabase project.
// Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env
// to the same values used by the 2ndmynd-workspace-2.0 backend.
const rawSupabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const rawSupabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';

export const env = {
  apiBaseUrl: rawApiBaseUrl.replace(/\/$/, ''),
  hasApiBaseUrl: rawApiBaseUrl.length > 0,
  supabaseUrl: rawSupabaseUrl,
  supabaseAnonKey: rawSupabaseAnonKey,
  hasSupabaseConfig: rawSupabaseUrl.length > 0 && rawSupabaseAnonKey.length > 0,
} as const;
