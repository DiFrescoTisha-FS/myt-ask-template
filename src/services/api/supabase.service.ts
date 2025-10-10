import { createClient } from '@supabase/supabase-js';

/**
 * Supabase Service Configuration
 * 
 * LEARNING NOTE: Supabase provides a complete backend-as-a-service with
 * authentication, real-time subscriptions, and PostgreSQL database.
 * This service file sets up the client for use throughout the application.
 */

// BEST PRACTICE: Validate environment variables at startup
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Create a single supabase client for interacting with your database
export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Supabase Service Helper Functions
 * PATTERN: Wrapping common operations in helper functions
 */
export const supabaseService = {
  /**
   * Generic query builder for any table
   * TODO(TRAINING): Add proper TypeScript types for your tables
   */
  async query<T>(table: string, options?: { limit?: number; orderBy?: string }) {
    let query = supabaseClient.from(table).select('*');
    
    if (options?.limit) {
      query = query.limit(options.limit);
    }
    
    if (options?.orderBy) {
      query = query.order(options.orderBy, { ascending: false });
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error(`[Supabase] Query failed for ${table}:`, error);
      throw error;
    }
    
    return data as T[];
  },
  
  /**
   * Authentication helper
   * LEARNING NOTE: Supabase handles JWT tokens automatically
   */
  auth: {
    async signIn(email: string, password: string) {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;
      return data;
    },
    
    async signOut() {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
    },
    
    async getUser() {
      const { data: { user } } = await supabaseClient.auth.getUser();
      return user;
    },
  },
};