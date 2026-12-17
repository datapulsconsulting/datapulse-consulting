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

const valuesList = document.querySelector("#values-list");
if (valuesList) {
  const valueExplanations = {
    excellence: "Pour DATA PULSE CONSULTING, l’excellence consiste à conduire chaque mission avec rigueur, à vérifier la qualité des données et des analyses, et à fournir des livrables clairs, utiles et adaptés aux besoins des partenaires.",
    innovation: "L’innovation, c’est mobiliser les méthodes, les outils numériques et les idées nouvelles qui répondent concrètement aux réalités des organisations et des territoires, sans adopter la technologie pour elle-même.",
    integrite: "L’intégrité guide notre manière de travailler : présenter des analyses objectives, expliquer nos méthodes et leurs limites, et agir avec honnêteté dans les relations avec nos partenaires.",
    impact: "Nous cherchons à transformer les données et les études en décisions et en actions utiles, puis à contribuer à des résultats concrets pour les organisations et les communautés qu’elles accompagnent.",
    collaboration: "Nous construisons les solutions avec nos partenaires et leurs équipes, en écoutant leurs besoins, en valorisant les compétences locales et en partageant les savoir-faire.",
    confidentialite: "Les informations confiées au cabinet sont traitées avec discrétion et utilisées dans le cadre des besoins convenus. La confidentialité protège la confiance de nos partenaires et des personnes concernées."
  };
  const valueButtons = Array.from(valuesList.querySelectorAll("button[data-value]"));
  const explanationTitle = document.querySelector("#value-explanation-title");
  const explanationText = document.querySelector("#value-explanation-text");

  valuesList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-value]");
    if (!button || !valuesList.contains(button)) return;
    const explanation = valueExplanations[button.dataset.value];
    if (!explanation) {
      console.error(`Explication manquante pour la valeur « ${button.dataset.value} ».`);
      return;
    }

    valueButtons.forEach((valueButton) => {
      valueButton.setAttribute("aria-pressed", String(valueButton === button));
    });
    explanationTitle.textContent = button.textContent.trim();
    explanationText.textContent = explanation;
  });
}

const presidentMessageToggle = document.querySelector("#president-message-toggle");
const presidentMessagePanel = document.querySelector("#president-message-panel");
if (presidentMessageToggle && presidentMessagePanel) {
  presidentMessageToggle.addEventListener("click", () => {
    const isExpanded = presidentMessageToggle.getAttribute("aria-expanded") === "true";
    presidentMessageToggle.setAttribute("aria-expanded", String(!isExpanded));
    presidentMessagePanel.hidden = isExpanded;
    presidentMessageToggle.textContent = isExpanded ? "Lire le mot du Président" : "Masquer le mot du Président";
    if (!isExpanded) presidentMessagePanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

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
