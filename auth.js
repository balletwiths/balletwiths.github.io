const SUPABASE_URL = "https://khohjmzouppjeyrepsrb.supabase.co";

const SUPABASE_KEY = "sb_publishable_tN2J2kU2dici_xPZOJ3rpA_0_TXrVs8";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function testSupabaseConnection() {
  try {
    const { error } = await supabaseClient.auth.getSession();

    if (error) throw error;

    console.log("Ballet with S. authentication initialized.");
  } catch (error) {
    console.error("Authentication error:", error.message);
  }
}

testSupabaseConnection();
