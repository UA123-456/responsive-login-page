const passwordInput = document.querySelector("#password");
const toggleButton = document.querySelector("#togglePassword");
const form = document.querySelector("#loginForm");
const message = document.querySelector("#formMessage");

toggleButton.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleButton.textContent = isHidden ? "Hide" : "Show";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  message.textContent = "Demo only: your form is working. Connect a backend for real sign-in.";
});
