const projectURL = "https://uoisfzcjitogzsokenln.supabase.co";
const publishableKey = "sb_publishable_zxPrxV-yE2Y-gMuubLj1WQ_NtojIhc8";
const form = document.querySelector("#signin-form");
const email = document.querySelector("#account");
const password = document.querySelector("#password");
const changeAccount = document.querySelector("#change-account");
const submit = form.querySelector("[type=submit]");
const status = document.querySelector("#status");

function showPasswordStep(showPassword) {
  email.hidden = showPassword;
  email.disabled = showPassword;
  password.hidden = !showPassword;
  password.disabled = !showPassword;
  password.required = showPassword;
  changeAccount.hidden = !showPassword;
  submit.setAttribute("aria-label", showPassword ? "Sign in" : "Continue");
  form.querySelector(".signin-entry").classList.toggle("password-step", showPassword);
  (showPassword ? password : email).focus();
}

changeAccount.addEventListener("click", () => {
  password.value = "";
  status.textContent = "";
  showPasswordStep(false);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (submit.disabled) return;
  if (password.hidden) {
    showPasswordStep(true);
    return;
  }

  submit.disabled = true;
  changeAccount.disabled = true;
  status.textContent = "Signing in…";

  try {
    const response = await fetch(`${projectURL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.value.trim(), password: password.value }),
    });

    if (response.ok && (await response.json()).access_token) {
      form.reset();
      form.hidden = true;
      status.textContent = "Signed in.";
      if (new URLSearchParams(location.search).get("return_to_app") === "1") {
        location.assign("workspace-portal://return");
      }
      return;
    }

    status.textContent = response.status === 429
      ? "Too many attempts. Try again later."
      : "Sign-in failed. Check your Workspace email and password.";
  } catch {
    status.textContent = "Could not reach the sign-in service. Try again.";
  } finally {
    password.value = "";
    submit.disabled = false;
    changeAccount.disabled = false;
    if (!form.hidden) password.focus();
  }
});

if (["https:", "file:"].includes(location.protocol) || location.hostname === "localhost") {
  form.hidden = false;
} else {
  status.textContent = "Open the published HTTPS page to sign in.";
}
