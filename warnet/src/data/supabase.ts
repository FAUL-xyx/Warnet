import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const ready = Boolean(url && key);
// Publishable key memang publik. Keamanan data diatur oleh RLS di database.
export const db = createClient(url || "http://localhost", key || "belum-diisi");
