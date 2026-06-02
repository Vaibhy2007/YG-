const menuToggle = document.querySelector("[data-menu-toggle]");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

function applyPortfolioFilter(filter) {
  if (!projectCards.length) return;

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });

  projectCards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
  });
}

if (filterButtons.length) {
  const params = new URLSearchParams(window.location.search);
  const initialFilter = params.get("filter") || "all";
  applyPortfolioFilter(initialFilter);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyPortfolioFilter(button.dataset.filter));
  });
}

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    applyPortfolioFilter(link.dataset.filterLink);
  });
});

const contactForm = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailSubject = encodeURIComponent(subject);

    window.location.href = `mailto:yogeshb21@gmail.com?subject=${mailSubject}&body=${body}`;

    if (formNote) {
      formNote.textContent = "Opening your email app with the message ready to send.";
    }
  });
}
