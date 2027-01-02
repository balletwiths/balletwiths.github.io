const SUPABASE_URL = "https://khohjmzouppjeyrepsrb.supabase.co";

const SUPABASE_KEY = "sb_publishable_tN2J2kU2dici_xPZOJ3rpA_0_TXrVs8";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// PASSWORD VISIBILITY

const signInPassword = document.getElementById("signInPassword");
const toggleSignInPassword = document.getElementById("toggleSignInPassword");

toggleSignInPassword.addEventListener("click", () => {
  const isHidden = signInPassword.type === "password";

  signInPassword.type = isHidden ? "text" : "password";

  toggleSignInPassword.setAttribute(
    "aria-label",
    isHidden ? "Hide password" : "Show password"
  );

  toggleSignInPassword.setAttribute(
    "data-i18n-aria",
    isHidden ? "hidePassword" : "showPassword"
  );

  toggleSignInPassword.innerHTML = `
    <svg viewBox="0 0 24 24"
         width="20"
         height="20"
         fill="none"
         stroke="currentColor"
         stroke-width="1.5"
         aria-hidden="true">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/>
      <circle cx="12" cy="12" r="3"/>
      ${isHidden ? '<path d="M3 3L21 21"/>' : ''}
    </svg>
  `;
}) 

// ACCOUNT SIGN IN

const signInForm = document.getElementById("signInForm");
const accountMessage = document.getElementById("accountMessage");
const signInButton = signInForm.querySelector('button[type="submit"]');

signInButton.disabled = false;

signInForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("signInEmail").value.trim();
  const password = signInPassword.value;

  signInButton.disabled = true;
  accountMessage.textContent = "Signing in...";

  try {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      accountMessage.textContent =
        "Unable to sign in. Please check your details and try again.";
      return;
    }

    signInForm.reset();

    if (signInPassword.type === "text") {
      toggleSignInPassword.click();
    }

    accountMessage.textContent =
      "Welcome back! You are now signed in.";

  } catch (error) {
    accountMessage.textContent =
      "Unable to connect. Please try again.";
  } finally {
    signInButton.disabled = false;
  }
});
