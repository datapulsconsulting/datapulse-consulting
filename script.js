const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
      navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    navLinks.classList.remove("is-open");
  });
});

document.querySelectorAll("#year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = document.querySelector("#form-status");
    const data = new FormData(form);
    const body = encodeURIComponent(
      `Bonjour DATA PULSE CONSULTING,\n\nNom : ${data.get("name")}\nOrganisation : ${data.get("organization") || "Non précisée"}\nTéléphone : ${data.get("phone") || "Non précisé"}\nE-mail : ${data.get("email")}\n\nMessage :\n${data.get("message")}`
    );
    status.textContent = "WhatsApp va s’ouvrir avec votre message prérempli. Vérifiez-le puis appuyez sur Envoyer.";
    window.location.href = `https://wa.me/23563371465?text=${body}`;
  });
}

const catalogSearch = document.querySelector("#catalog-search");
if (catalogSearch) {
  const chips = document.querySelectorAll(".filter-chip");
  const poles = document.querySelectorAll(".catalog-pole");
  const count = document.querySelector("#catalog-count");
  const empty = document.querySelector("#catalog-empty");
  const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  let activeFilter = "all";

  const applyFilters = () => {
    const terms = normalize(catalogSearch.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    poles.forEach((pole) => {
      const poleMatches = activeFilter === "all" || pole.dataset.pole === activeFilter;
      let poleVisible = 0;
      pole.querySelectorAll(".course-card").forEach((card) => {
        const haystack = normalize(card.dataset.search);
        const show = poleMatches && terms.every((term) => haystack.includes(term));
        card.hidden = !show;
        if (show) poleVisible += 1;
      });
      pole.querySelectorAll(".pole-sub").forEach((sub) => {
        const list = sub.nextElementSibling;
        sub.hidden = !list || !list.querySelector(".course-card:not([hidden])");
      });
      pole.hidden = poleVisible === 0;
      visible += poleVisible;
    });
    count.textContent = `${visible} formation${visible > 1 ? "s" : ""} affichée${visible > 1 ? "s" : ""}`;
    empty.hidden = visible !== 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter;
      chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
      applyFilters();
    });
  });
  catalogSearch.addEventListener("input", applyFilters);
  applyFilters();
}
