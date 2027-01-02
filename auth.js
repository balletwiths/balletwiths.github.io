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

signInButton.before(accountMessage);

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

    showPage("home");

  } catch (error) {
    accountMessage.textContent =
      "Unable to connect. Please try again.";
  } finally {
    signInButton.disabled = false;
  }
});

// ACCOUNT NAVIGATION

const accountSignIn = document.getElementById("accountSignIn");
const accountRegister = document.getElementById("accountRegister");
const accountVerification = document.getElementById("accountVerification");

function showAccountView(view) {
  accountSignIn.hidden = view !== "signin";
  accountRegister.hidden = view !== "register";
  accountVerification.hidden = view !== "verify";

  const activeForm = {
    signin: signInForm,
    register: document.getElementById("registerForm"),
    verify: document.getElementById("verificationForm")
  }[view];

  const submitButton = activeForm?.querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.before(accountMessage);
  }

  accountMessage.textContent = "";
}

document.getElementById("createAccountButton")
  .addEventListener("click", () => {
    showAccountView("register");
  });

document.getElementById("registerBackButton")
  .addEventListener("click", () => {
    showAccountView("signin");
  });

document.getElementById("verificationBackButton")
  .addEventListener("click", () => {
    showAccountView("signin");
  });

// REGISTRATION PASSWORD VISIBILITY

function connectPasswordToggle(inputId, buttonId) {
  const input = document.getElementById(inputId);
  const button = document.getElementById(buttonId);
  const originalIcon = button.innerHTML;

  button.addEventListener("click", () => {
    const reveal = input.type === "password";

    input.type = reveal ? "text" : "password";

    button.setAttribute(
      "aria-label",
      reveal ? "Hide password" : "Show password"
    );

    button.setAttribute(
      "data-i18n-aria",
      reveal ? "hidePassword" : "showPassword"
    );

    button.innerHTML = reveal
      ? originalIcon.replace(
          "</svg>",
          '<path d="M3 3L21 21"/></svg>'
        )
      : originalIcon;
  });
}

connectPasswordToggle(
  "registerPassword",
  "toggleRegisterPassword"
);

connectPasswordToggle(
  "confirmRegisterPassword",
  "toggleConfirmPassword"
);

// REGISTRATION AND EMAIL VERIFICATION

const registerForm =
  document.getElementById("registerForm");

const verificationForm =
  document.getElementById("verificationForm");

const verificationCode =
  document.getElementById("verificationCode");

const registerSubmitButton =
  registerForm.querySelector('button[type="submit"]');

const verifySubmitButton =
  verificationForm.querySelector('button[type="submit"]');

const resendVerificationButton =
  document.getElementById("resendVerificationButton");

let pendingVerificationEmail = "";
let registrationBusy = false;
let verificationBusy = false;

function updateRegistrationButton() {
  const passwordInput =
    document.getElementById("registerPassword");

  const confirmInput =
    document.getElementById("confirmRegisterPassword");

  const password = passwordInput.value;
  const confirmation = confirmInput.value;

  const longEnough = password.length >= 8;
  const passwordsMatch =
    password === confirmation && confirmation.length > 0;

  confirmInput.setCustomValidity(
    confirmation && !passwordsMatch
      ? "Passwords do not match."
      : ""
  );
  const matchStatus =
    document.getElementById("passwordMatchStatus");

  const matchText =
    document.getElementById("passwordMatchText");

  const heartCrack =
    document.getElementById("passwordHeartCrack");

  if (confirmation.length === 0) {
    matchStatus.style.display = "none";
    matchText.textContent = "";
  } else {
    matchStatus.style.display = "flex";

        matchStatus.style.color =
      !passwordsMatch
        ? "#b44d59"
        : longEnough
          ? "#548064"
          : "var(--burgundy)";

    heartCrack.style.display =
      passwordsMatch ? "none" : "inline";

    matchText.textContent =
      !passwordsMatch
        ? "Passwords do not match."
        : longEnough
          ? "Passwords match."
          : "Passwords match, but are too short.";
  }
  registerSubmitButton.disabled =
    registrationBusy ||
    !registerForm.checkValidity() ||
    !longEnough ||
    !passwordsMatch;
}

registerForm.addEventListener("input", updateRegistrationButton);

updateRegistrationButton();

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (registrationBusy) return;

  const email =
    document.getElementById("registerEmail").value.trim();

  const password =
    document.getElementById("registerPassword").value;

  const confirmPassword =
    document.getElementById("confirmRegisterPassword").value;

  if (password !== confirmPassword) {
    accountMessage.textContent =
      "Your passwords do not match.";
    return;
  }

  registrationBusy = true;
  updateRegistrationButton();

  accountMessage.textContent =
    "Creating your studio account...";

  try {
    const { data, error } =
      await supabaseClient.auth.signUp({
        email,
        password
      });

    if (error) {
      accountMessage.textContent = error.message;
      return;
    }

    registerForm.reset();

    if (data.session) {
      showAccountView("signin");
      accountMessage.textContent =
        "Your studio account has been created.";
      return;
    }

    pendingVerificationEmail = email;

    document.getElementById("verificationEmail")
      .textContent = email;

    verificationForm.reset();
    verifySubmitButton.disabled = true;

    showAccountView("verify");

    accountMessage.textContent =
      "Please check your email for your verification code.";

  } catch (error) {
    accountMessage.textContent =
      "Unable to connect. Please try again.";
  } finally {
    registrationBusy = false;
    updateRegistrationButton();
  }
});

// VERIFY SIX-DIGIT CODE

verificationCode.addEventListener("input", () => {
  verificationCode.value =
    verificationCode.value.replace(/\D/g, "").slice(0, 6);

  verifySubmitButton.disabled =
    verificationBusy || verificationCode.value.length !== 6;
});

verificationForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (verificationBusy || !pendingVerificationEmail) return;

  verificationBusy = true;
  verifySubmitButton.disabled = true;

  accountMessage.textContent =
    "Verifying your email address...";

  try {
    const { error } =
      await supabaseClient.auth.verifyOtp({
        email: pendingVerificationEmail,
        token: verificationCode.value,
        type: "email"
      });

    if (error) {
      accountMessage.textContent =
        "Invalid or expired code. Please try again.";
      return;
    }

    pendingVerificationEmail = "";
    verificationForm.reset();

    showAccountView("signin");

    accountMessage.textContent =
      "Your email has been verified. Welcome to our studio!";

  } catch (error) {
    accountMessage.textContent =
      "Unable to connect. Please try again.";
  } finally {
    verificationBusy = false;
    verifySubmitButton.disabled =
      verificationCode.value.length !== 6;
  }
});

// RESEND VERIFICATION CODE

resendVerificationButton.addEventListener("click", async () => {
  if (!pendingVerificationEmail) return;

  resendVerificationButton.disabled = true;

  accountMessage.textContent =
    "Sending a new verification code...";

  try {
    const { error } =
      await supabaseClient.auth.resend({
        type: "signup",
        email: pendingVerificationEmail
      });

    accountMessage.textContent = error
      ? "Unable to resend the code. Please wait and try again."
      : "A new verification code has been sent.";

  } catch (error) {
    accountMessage.textContent =
      "Unable to connect. Please try again.";
  } finally {
    resendVerificationButton.disabled = false;
  }
});
