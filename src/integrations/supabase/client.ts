import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

export const SUPABASE_URL = "https://cgnupbbyvvtnmmstwugd.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNnbnVwYmJ5dnZ0bm1tc3R3dWdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyNzg5OTAsImV4cCI6MjA5NDg1NDk5MH0.PGdDrRcIfXOYmjGtvWgo8DiqQf6PkrVqcLI8YAZn9NI";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});