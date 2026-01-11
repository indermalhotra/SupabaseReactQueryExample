import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vesjpfrlespkkrvgrvoq.supabase.co"; // from Settings → API
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlc2pwZnJsZXNwa2tydmdydm9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyMzg3MTIsImV4cCI6MjA4MTgxNDcxMn0.WYoWJsS9U_VMqoiJDcwQ-GXUmv6FN7rAQilrWgJQF8g";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;



