// Set these to the HTTPS URLs supplied by your authentication provider.
const destinations = {
  account: "",
};

const status = document.querySelector("#status");

for (const button of document.querySelectorAll("[data-destination]")) {
  button.addEventListener("click", () => {
    const address = destinations[button.dataset.destination];
    let destination;

    try {
      destination = new URL(address);
    } catch {
      status.textContent = "This option is awaiting setup.";
      return;
    }

    if (destination.protocol !== "https:" || destination.username || destination.password) {
      status.textContent = "This option needs a valid HTTPS address.";
      return;
    }

    window.location.assign(destination.href);
  });
}

// Local preview only. Edit these values to change the demo credentials.
const demoCredentials = { account: "Test", password: "Test" };

if (window.location.protocol === "file:") {
  const portalButton = document.querySelector("[data-destination]");
  const form = document.createElement("form");
  form.id = "demo-form";
  form.autocomplete = "off";
  form.innerHTML = `
    <div class="demo-entry">
      <input id="demo-value" aria-label="Account" placeholder="Account" required>
      <button type="submit" aria-label="Continue">→</button>
    </div>
  `;

  const entry = form.querySelector(".demo-entry");
  const input = form.querySelector("#demo-value");
  const button = form.querySelector("button");
  let account;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (account === undefined) {
      status.textContent = "";
      account = input.value;
      input.value = "";
      input.type = "password";
      input.placeholder = "Password";
      input.setAttribute("aria-label", "Password");
      button.setAttribute("aria-label", "Sign in");
      entry.classList.add("demo-password-step");
      input.focus();
      return;
    }

    const matches = account === demoCredentials.account && input.value === demoCredentials.password;
    input.value = "";

    if (matches) {
      form.hidden = true;
      status.textContent = "Signed in.";
    } else {
      account = undefined;
      input.type = "text";
      input.placeholder = "Account";
      input.setAttribute("aria-label", "Account");
      button.setAttribute("aria-label", "Continue");
      entry.classList.remove("demo-password-step");
      status.textContent = "The account or password is incorrect. Try again.";
      input.focus();
    }
  });

  portalButton.replaceWith(form);
}
