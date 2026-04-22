const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
  const feedback = form.querySelector("[data-feedback]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailField = form.querySelector('input[type="email"]');
    if (!emailField || !feedback) {
      return;
    }

    const email = emailField.value.trim();
    if (!email) {
      feedback.textContent = "أدخل بريدك الإلكتروني لنكمل الاشتراك.";
      return;
    }

    feedback.textContent = "تم تسجيل اهتمامك. سنرسل لك أحدث التحديثات قريبًا.";
    form.reset();
  });
});

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});