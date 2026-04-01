import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our contacts table
export interface Contact {
  id: string;
  name: string;
  email: string;
  type: 'general' | 'investor' | 'beta' | 'partner' | 'press';
  message: string;
  subscribed: boolean;
  created_at: string;
}

// Insert a new contact
export async function insertContact(contactData: Omit<Contact, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('grittysystems_contacts')
    .insert([contactData])
    .select()
    .single();

  if (error) {
    console.error('Error inserting contact:', error);
    throw error;
  }

  return data;
}

// Get all contacts (for admin)
export async function getContacts() {
  const { data, error } = await supabase
    .from('grittysystems_contacts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching contacts:', error);
    throw error;
  }

  return data;
}

// Types for waitlist table
export interface WaitlistEntry {
  id: string;
  email: string;
  source: string;
  created_at: string;
}

// Insert a new waitlist signup
export async function insertWaitlist(email: string, source: string = 'website') {
  const { data, error } = await supabase
    .from('grittysystems_waitlist')
    .insert([{ email, source }])
    .select()
    .single();

  if (error) {
    // Handle duplicate email gracefully
    if (error.code === '23505') {
      return { alreadyExists: true };
    }
    console.error('Error inserting waitlist entry:', error);
    throw error;
  }

  return data;
}

// Get all waitlist entries (for admin)
export async function getWaitlist() {
  const { data, error } = await supabase
    .from('grittysystems_waitlist')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching waitlist:', error);
    throw error;
  }

  return data;
}