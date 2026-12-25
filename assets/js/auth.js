// Design only: nothing here signs anyone in. The Google and Facebook buttons
// and a valid form do nothing until a sign-in service is connected.

const form = document.querySelector("form");

const peek = document.querySelector(".secret button");
if (peek) {
  peek.addEventListener("click", () => {
    const input = peek.previousElementSibling;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    peek.setAttribute("aria-pressed", String(show));
  });
}

// Error texts live on each input, in data-empty and data-invalid.
function check(input) {
  const { valid, valueMissing } = input.validity;
  const text = valid ? "" : valueMissing ? input.dataset.empty : input.dataset.invalid;
  input.setAttribute("aria-invalid", String(!valid));
  document.getElementById(input.id + "-error").textContent = text;
  return valid;
}

const inputs = [...form.querySelectorAll(".field input")];

for (const input of inputs) {
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") check(input);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const wrong = inputs.filter((input) => !check(input));
  if (wrong.length) wrong[0].focus();
});
