const toggle = document.querySelector(".menu-toggle");
if (toggle) {
  toggle.addEventListener("click", () =>
    document.querySelector(".navlinks").classList.toggle("open"),
  );
}
document
  .querySelectorAll("[data-year]")
  .forEach((el) => (el.textContent = new Date().getFullYear()));
document.querySelectorAll("form[data-demo-form]").forEach((form) =>
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = form.querySelector(".form-message");
    if (msg)
      msg.textContent =
        "Thanks! This demo form is ready to connect to your email or backend.";
    form.reset();
  }),
);
