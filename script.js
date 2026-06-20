/* =================================================================
   DecodeLabs · Project 1 — Vanilla JavaScript (no frameworks)
   Handles: mobile nav, card filtering, a small state counter,
   form validation and the back-to-top button.
   ================================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Mobile navigation toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close the menu after tapping a link (mobile UX)
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 2. Card filtering (simple state) ---------- */
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll("#cardGrid .card");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      // update active button
      filters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const value = btn.dataset.filter;
      cards.forEach((card) => {
        const match = value === "all" || card.dataset.category === value;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ---------- 3. Counter — basic state management ---------- */
  let count = 0;
  const counterEl = document.getElementById("counter");
  const addBtn = document.getElementById("addComponent");

  addBtn.addEventListener("click", () => {
    count += 1;
    counterEl.textContent = count;
    counterEl.animate(
      [{ transform: "scale(1.3)" }, { transform: "scale(1)" }],
      { duration: 200, easing: "ease-out" }
    );
  });

  /* ---------- 4. Contact form validation ---------- */
  const submitBtn = document.getElementById("submitBtn");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const formMsg = document.getElementById("formMsg");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  submitBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !email) {
      setMsg("Please fill in both fields.", "err");
    } else if (!emailPattern.test(email)) {
      setMsg("Please enter a valid email address.", "err");
    } else {
      setMsg(`Thanks, ${name}! Project 2 is unlocked. 🎉`, "ok");
      nameInput.value = "";
      emailInput.value = "";
    }
  });

  function setMsg(text, type) {
    formMsg.textContent = text;
    formMsg.className = "form-msg " + type;
  }

  /* ---------- 5. Back-to-top button ---------- */
  const toTop = document.getElementById("toTop");

  window.addEventListener("scroll", () => {
    toTop.classList.toggle("is-visible", window.scrollY > 400);
  });

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
