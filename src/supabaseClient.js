import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hbyzfqnrkvjhudwxpzur.supabase.co";
const supabaseKey = "sb_publishable_FNKU_KOC8e2YdQNnoXpiXQ_ZAXMzHZm";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);