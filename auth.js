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

const response = await fetch(
  SUPABASE_URL + "/auth/v1/health",
  {
    headers: {
      apikey: SUPABASE_KEY
    }
  }
);

const status = document.createElement("div");

status.textContent = response.ok
  ? "Supabase connection successful"
  : "Supabase connection failed";

status.style.cssText =
  "position:fixed;bottom:80px;left:50%;transform:translateX(-50%);padding:12px 20px;background:var(--burgundy);color:white;font-family:'Cormorant Garamond',serif;z-index:99999;border-radius:8px;";

document.body.appendChild(status);

setTimeout(() => status.remove(), 10000);
  } catch (error) {
    console.error("Authentication error:", error.message);
  }
}

testSupabaseConnection();
