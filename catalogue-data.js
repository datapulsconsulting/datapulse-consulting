(() => {
  const courses = [
    ["DATA01", "Excel pour l'analyse des données", 5, 30000, 45000],
    ["DATA02", "Excel avancé et tableaux de bord", 7, 40000, 55000],
    ["DATA03", "Power Query et automatisation des données", 5, 30000, 45000],
    ["DATA04", "Power Pivot et modélisation des données", 5, 35000, 50000],
    ["DATA05", "Power BI – Initiation", 5, 30000, 45000],
    ["DATA06", "Power BI – Professionnel", 7, 45000, 65000],
    ["DATA07", "Power BI – DAX et modélisation avancée", 7, 45000, 60000],
    ["DATA08", "SPSS – Analyse statistique", 6, 35000, 50000],
    ["DATA09", "Python pour l'analyse des données", 8, 45000, 65000],
    ["DATA10", "Python, Pandas et visualisation", 8, 50000, 70000],
    ["DATA11", "SQL et administration des bases de données", 7, 45000, 65000],
    ["DATA12", "Nettoyage, transformation et gestion des données", 5, 30000, 45000],
    ["DATA13", "Data Visualization et storytelling", 5, 30000, 45000],
    ["DATA14", "Excel VBA et automatisation professionnelle", 8, 50000, 70000],
    ["DATA15", "API, intégration et synchronisation des données", 7, 45000, 65000],
    ["DATA16", "Architecture et gestion des bases de données", 8, 50000, 70000],
    ["DATA17", "Analyse avec R, SPSS et STATA", 10, 100000, 150000],
    ["DATA18", "DHIS2 et gestion des données de santé", 7, 50000, 70000],
    ["DATA19", "NVivo et analyse des données qualitatives", 5, 25000, 35000],
    ["DATA20", "Modélisation des données et biostatistique", 10, 60000, 75000],
    ["MEAL01", "Fondamentaux du MEAL", 5, 25000, 40000],
    ["MEAL02", "Conception d'un système MEAL", 8, 45000, 65000],
    ["MEAL03", "Cadre logique et théorie du changement", 5, 25000, 40000],
    ["MEAL04", "Élaboration des indicateurs SMART", 4, 20000, 30000],
    ["MEAL05", "Planification du suivi-évaluation", 5, 30000, 45000],
    ["MEAL06", "Baseline, Midline et Endline", 7, 40000, 55000],
    ["MEAL07", "Data Quality Assessment (DQA)", 5, 30000, 45000],
    ["MEAL08", "Redevabilité et mécanismes de feedback (AAP/CFM)", 5, 30000, 45000],
    ["MEAL09", "Analyse des données de suivi de projets", 7, 35000, 50000],
    ["MEAL10", "Reporting et visualisation des résultats MEAL", 5, 30000, 45000],
    ["MEAL11", "Gestion des données multisectorielles", 7, 40000, 55000],
    ["MEAL12", "MEAL pour les projets en consortium", 5, 35000, 50000],
    ["MEAL13", "Évaluation des besoins humanitaires", 5, 30000, 45000],
    ["MEAL14", "Gestion des bases de données bénéficiaires", 5, 30000, 45000],
    ["MEAL15", "Analyse des indicateurs humanitaires et de développement", 7, 40000, 55000],
    ["SIG01", "Introduction aux systèmes d'information géographique", 4, 20000, 30000],
    ["SIG02", "QGIS – Initiation", 5, 30000, 45000],
    ["SIG03", "QGIS – Professionnel", 8, 45000, 65000],
    ["SIG04", "ArcGIS – Initiation et cartographie", 7, 40000, 60000],
    ["SIG05", "Cartographie thématique et statistique", 5, 30000, 45000],
    ["SIG06", "Analyse spatiale et géotraitement", 7, 40000, 60000],
    ["SIG07", "Télédétection et analyse des images satellitaires", 8, 50000, 70000],
    ["SIG08", "Analyse des données raster et vectorielles", 5, 35000, 50000],
    ["SIG09", "GPS et collecte des données géographiques", 5, 30000, 45000],
    ["SIG10", "Géolocalisation et cartographie des infrastructures", 5, 35000, 50000],
    ["SIG11", "WebGIS et cartographie interactive", 8, 50000, 70000],
    ["SIG12", "SIG appliqué aux projets humanitaires", 7, 40000, 60000],
    ["SIG13", "SIG appliqué à la santé publique", 7, 40000, 60000],
    ["SIG14", "Cartographie des risques et vulnérabilités", 5, 35000, 50000],
    ["DEV01", "Introduction à la programmation web", 5, 25000, 40000],
    ["DEV02", "HTML5 et CSS3", 6, 35000, 50000],
    ["DEV03", "JavaScript – Initiation", 8, 45000, 65000],
    ["DEV04", "JavaScript avancé", 8, 50000, 70000],
    ["DEV05", "Bootstrap et conception responsive", 5, 30000, 45000],
    ["DEV06", "PHP et développement web", 8, 45000, 65000],
    ["DEV07", "Python et développement web avec Django", 10, 50000, 70000],
    ["DEV08", "React et développement Front-end", 10, 50000, 70000],
    ["DEV09", "Node.js et développement Back-end", 10, 50000, 70000],
    ["DEV10", "WordPress et création de sites professionnels", 7, 35000, 50000],
    ["DEV11", "Développement et intégration des API REST", 8, 45000, 65000],
    ["DEV12", "Hébergement, déploiement et maintenance web", 5, 35000, 50000],
    ["MOB01", "Fondamentaux du développement mobile", 4, 20000, 30000],
    ["MOB02", "Flutter – Développement mobile", 10, 50000, 70000],
    ["MOB03", "React Native – Applications mobiles", 10, 50000, 70000],
    ["MOB04", "Développement Android", 10, 45000, 65000],
    ["MOB05", "Conception UI/UX pour applications mobiles", 5, 30000, 45000],
    ["MOB06", "Applications mobiles connectées aux bases de données", 10, 50000, 70000],
    ["MOB07", "Applications mobiles avec mode hors connexion", 8, 45000, 65000],
    ["MOB08", "Intégration API et synchronisation mobile", 8, 45000, 65000],
    ["MOB09", "Tests, sécurité et publication des applications", 5, 35000, 50000],
    ["SOL01", "Conception d'une application de gestion", 10, 50000, 70000],
    ["SOL02", "Développement de systèmes d'information", 10, 50000, 70000],
    ["SOL03", "Création d'un système de gestion de bases de données", 10, 50000, 70000],
    ["SOL04", "Développement de solutions de collecte de données", 8, 45000, 65000],
    ["SOL05", "Automatisation des processus organisationnels", 8, 45000, 65000],
    ["SOL06", "Architecture logicielle et conception de projets informatiques", 10, 55000, 75000],
    ["IA01", "Introduction à l'intelligence artificielle", 3, 15000, 25000],
    ["IA02", "ChatGPT pour les professionnels", 4, 20000, 30000],
    ["IA03", "Prompt Engineering et conception de prompts", 4, 25000, 35000],
    ["IA04", "IA pour Excel et Power BI", 5, 25000, 35000],
    ["IA05", "IA pour la rédaction des rapports professionnels", 4, 20000, 30000],
    ["IA06", "IA pour la recherche et les études", 5, 25000, 35000],
    ["IA07", "IA pour la gestion des projets et le reporting", 5, 25000, 35000],
    ["IA08", "IA pour la création de contenus professionnels", 4, 20000, 30000],
    ["IA09", "IA et automatisation des tâches administratives", 6, 30000, 45000],
    ["IA10", "IA pour les ONG et organisations humanitaires", 5, 25000, 35000],
    ["IA11", "Machine Learning – Fondamentaux", 8, 40000, 55000],
    ["IA12", "Python pour l'intelligence artificielle", 10, 50000, 70000],
    ["IA13", "Analyse prédictive et modélisation", 8, 45000, 65000],
    ["IA14", "IA appliquée à l'analyse des données", 8, 45000, 65000],
    ["IA15", "IA et automatisation des bases de données", 7, 40000, 55000],
    ["IA16", "Création de chatbots intelligents", 8, 40000, 60000],
    ["IA17", "Intégration des API d'intelligence artificielle", 8, 50000, 70000],
    ["IA18", "Développement d'applications intégrant l'IA", 10, 55000, 75000],
    ["IA19", "IA et traitement automatique des documents", 6, 35000, 50000],
    ["IA20", "Éthique, gouvernance et protection des données à l'ère de l'IA", 4, 25000, 35000]
  ].map(([code, title, days, online, inPerson]) => ({
    code,
    title,
    days,
    online,
    inPerson,
    category: code.startsWith("DATA") ? "data"
      : code.startsWith("MEAL") ? "meal"
      : code.startsWith("SIG") ? "sig"
      : code.startsWith("IA") ? "ai"
      : "development"
  }));
  courses.push({
    code: "IA21",
    title: "IA et traitement automatique des documents",
    duration: "6 h 30",
    category: "ai",
    free: true,
    courseUrl: "Cours_Data_Pulse_Consulting_AUTONOME.html"
  });

  window.trainingCatalog = courses;
  const formatPrice = (amount) => `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
  const search = document.querySelector("#training-search");
  const list = document.querySelector("#training-list");
  const count = document.querySelector("#training-count");
  const filters = document.querySelectorAll("[data-training-filter]");
  const trainingInput = document.querySelector("#training");
  const trainingOptions = document.querySelector("#training-options");
  const trainingCode = document.querySelector("#training-code");
  let activeFilter = "all";

  if (trainingOptions) {
    courses.forEach((course) => {
      const option = document.createElement("option");
      option.value = `${course.code} — ${course.title}`;
      trainingOptions.append(option);
    });
  }

  if (trainingInput) {
    const selectedCode = new URLSearchParams(window.location.search).get("formation");
    const selectedCourse = courses.find((course) => course.code === selectedCode);
    if (selectedCourse) {
      trainingInput.value = `${selectedCourse.code} — ${selectedCourse.title}`;
      trainingCode.value = selectedCourse.code;
    }
    trainingInput.addEventListener("input", () => {
      const matchingCourse = courses.find(
        (course) => `${course.code} — ${course.title}` === trainingInput.value
      );
      trainingCode.value = matchingCourse ? matchingCourse.code : "";
    });
    const registrationForm = document.querySelector('form[name="inscription-formation"]');
    if (registrationForm) {
      registrationForm.addEventListener("submit", () => {
        const selectedCourse = courses.find((course) => course.code === trainingCode.value);
        if (selectedCourse && selectedCourse.courseUrl) {
          registrationForm.action = `merci-inscription.html?formation=${encodeURIComponent(selectedCourse.code)}`;
        }
      });
    }
  }

  if (!list || !count || !search) return;

  function renderCourses() {
    const query = search.value.trim().toLocaleLowerCase("fr");
    const visibleCourses = courses.filter((course) => {
      const matchesCategory = activeFilter === "all" || course.category === activeFilter;
      const matchesQuery = `${course.code} ${course.title}`.toLocaleLowerCase("fr").includes(query);
      return matchesCategory && matchesQuery;
    });

    list.replaceChildren();
    visibleCourses.forEach((course) => {
      const item = document.createElement("li");
      item.className = "course-card";

      const meta = document.createElement("div");
      meta.className = "course-meta";
      const code = document.createElement("span");
      code.textContent = course.code;
      const duration = document.createElement("span");
      duration.textContent = course.duration || `${course.days} jours`;
      meta.append(code, duration);

      const title = document.createElement("h3");
      title.textContent = course.title;

      const prices = document.createElement("dl");
      prices.className = "course-prices";
      const pricing = course.free
        ? [["Accès", "Gratuit · en ligne"]]
        : [["En ligne", formatPrice(course.online)], ["Présentiel", formatPrice(course.inPerson)]];
      pricing.forEach(([label, price]) => {
        const group = document.createElement("div");
        const term = document.createElement("dt");
        const value = document.createElement("dd");
        term.textContent = label;
        value.textContent = price;
        group.append(term, value);
        prices.append(group);
      });

      const link = document.createElement("a");
      link.className = "course-register";
      link.href = `inscription.html?formation=${encodeURIComponent(course.code)}`;
      link.textContent = course.free ? "S'inscrire et accéder au cours" : "Demander une inscription";

      const actions = document.createElement("div");
      actions.className = "course-actions";
      const details = document.createElement("button");
      details.type = "button";
      details.className = "course-details";
      details.dataset.courseDetails = course.code;
      details.textContent = "Voir le programme";
      actions.append(details, link);

      item.append(meta, title, prices, actions);
      list.append(item);
    });
    count.textContent = `${visibleCourses.length} formation${visibleCourses.length === 1 ? "" : "s"} affichée${visibleCourses.length === 1 ? "" : "s"}`;
  }

  function getCourseProgram(course) {
    if (course.code === "IA21") {
      return {
        objective: "Découvrir comment concevoir une chaîne documentaire fiable, de la numérisation à l’extraction et à l’automatisation.",
        modules: [
          { title: "Fondamentaux : l’IA au service des documents" },
          { title: "Numérisation et OCR : obtenir un texte fiable" },
          { title: "Classer et extraire l’information" },
          { title: "IA générative et LLM appliqués aux documents" },
          { title: "Automatiser un flux documentaire de bout en bout" },
          { title: "Qualité, éthique et protection des données" },
          { title: "Cas pratique : cadrer, chiffrer et piloter un projet" }
        ]
      };
    }

    const focus = course.title;
    const programs = {
      DATA: {
        objective: `Préparer, analyser et restituer des données utiles à la décision à l’aide des méthodes liées à « ${focus} ».`,
        modules: [
          ["Cadrage de l’analyse et des besoins", "Définir les questions à traiter, les sources de données et les résultats attendus."],
          ["Préparation et qualité des données", "Importer, nettoyer, structurer et contrôler un jeu de données."],
          [`Pratique guidée : ${focus}`, "Découvrir les fonctions, méthodes ou outils essentiels du sujet à travers des exercices."],
          ["Analyse et restitution", "Interpréter les résultats et les présenter sous une forme adaptée aux utilisateurs."],
          ["Étude de cas et mini-projet", "Appliquer les acquis à un cas pratique et présenter une solution vérifiable."]
        ]
      },
      MEAL: {
        objective: `Concevoir ou appliquer des pratiques de suivi, d’évaluation, de redevabilité et d’apprentissage liées à « ${focus} ».`,
        modules: [
          ["Contexte du projet et principes MEAL", "Relier le sujet aux objectifs, aux résultats attendus et au cycle du projet."],
          ["Cadre de résultats et indicateurs", "Choisir ou adapter les indicateurs, outils et responsabilités nécessaires."],
          [`Mise en œuvre : ${focus}`, "Organiser les activités, les outils de collecte et la gestion des informations."],
          ["Qualité, analyse et utilisation des données", "Contrôler les données et interpréter les résultats pour orienter les décisions."],
          ["Restitution, apprentissage et plan d’action", "Présenter les constats, formuler des recommandations et définir les prochaines étapes."]
        ]
      },
      SIG: {
        objective: `Utiliser les données géographiques et les méthodes SIG propres à « ${focus} » pour produire une analyse ou une carte.`,
        modules: [
          ["Cadrage d’un besoin géographique", "Définir la question spatiale et identifier les données nécessaires."],
          ["Acquisition et préparation des données", "Organiser les données, vérifier leurs attributs et préparer les couches géographiques."],
          [`Outils et méthodes : ${focus}`, "Réaliser les opérations et manipulations essentielles liées au thème de la formation."],
          ["Analyse spatiale et interprétation", "Effectuer des traitements adaptés et interpréter les résultats cartographiques."],
          ["Production cartographique et étude de cas", "Créer, vérifier et présenter un produit SIG sur une situation pratique."]
        ]
      },
      DEV: {
        objective: `Concevoir et tester une solution numérique autour de « ${focus} », en appliquant des pratiques de développement structurées.`,
        modules: [
          ["Cadrage et bases techniques", "Définir le besoin, les fonctionnalités attendues et les notions techniques nécessaires."],
          ["Environnement et outils de développement", "Préparer l’environnement de travail et organiser le projet."],
          [`Réalisation guidée : ${focus}`, "Construire progressivement les composants ou fonctionnalités liés au sujet."],
          ["Tests, qualité et correction", "Vérifier le fonctionnement, traiter les erreurs et appliquer des pratiques de qualité."],
          ["Projet de synthèse et déploiement", "Réaliser un mini-projet, le documenter et préparer sa mise en service."]
        ]
      },
      MOB: {
        objective: `Concevoir et tester une application mobile centrée sur « ${focus} », de l’expérience utilisateur à la publication.`,
        modules: [
          ["Besoins mobiles et expérience utilisateur", "Définir les usages, les écrans et le parcours de l’utilisateur."],
          ["Architecture et environnement mobile", "Préparer les outils et structurer l’application."],
          [`Développement guidé : ${focus}`, "Créer les écrans et fonctionnalités correspondant au thème de la formation."],
          ["Données, API et tests", "Connecter les données, vérifier les échanges et tester les comportements de l’application."],
          ["Publication, sécurité et maintenance", "Préparer la livraison, appliquer les contrôles essentiels et planifier les mises à jour."]
        ]
      },
      SOL: {
        objective: `Cadrer et construire une solution informatique adaptée au sujet « ${focus} » et aux besoins d’une organisation.`,
        modules: [
          ["Analyse des besoins et périmètre", "Recueillir les attentes et définir le périmètre de la solution."],
          ["Modélisation des processus et des données", "Décrire les flux, les rôles et les données nécessaires."],
          [`Conception et réalisation : ${focus}`, "Construire les éléments centraux de la solution à partir d’un cas guidé."],
          ["Validation, sécurité et documentation", "Tester les fonctions, vérifier les accès et documenter les choix."],
          ["Déploiement et accompagnement", "Préparer la mise en service, le transfert de compétences et la maintenance."]
        ]
      },
      IA: {
        objective: `Appliquer des méthodes d’intelligence artificielle au thème « ${focus} », en évaluant les résultats et leurs limites.`,
        modules: [
          ["Fondamentaux de l’IA et cas d’usage", "Comprendre les notions clés, les usages possibles et les limites des outils."],
          [`Outils et méthodes : ${focus}`, "Choisir les approches et outils pertinents pour le sujet de la formation."],
          ["Atelier d’application", "Mettre en œuvre les méthodes sur un cas pratique ou des données représentatives."],
          ["Vérification, éthique et protection des données", "Évaluer les résultats, repérer les erreurs et appliquer des précautions de confidentialité."],
          ["Mini-projet et plan d’action", "Présenter une réalisation et identifier les conditions d’une utilisation responsable."]
        ]
      }
    };
    const prefix = course.code.match(/^[A-Z]+/)?.[0] || "DATA";
    const selectedProgram = programs[prefix] || programs.DATA;
    return {
      objective: selectedProgram.objective,
      modules: selectedProgram.modules.map(([title, description]) => ({ title, description }))
    };
  }

  const programDialog = document.querySelector("#course-program-dialog");
  const dialogStatus = document.querySelector("#course-dialog-status");
  const dialogCode = document.querySelector("#course-dialog-code");
  const dialogTitle = document.querySelector("#course-dialog-title");
  const dialogMeta = document.querySelector("#course-dialog-meta");
  const dialogObjective = document.querySelector("#course-dialog-objective");
  const dialogModules = document.querySelector("#course-dialog-modules");
  const dialogRegister = document.querySelector("#course-dialog-register");

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-course-details]");
    if (!button) return;
    const course = courses.find((item) => item.code === button.dataset.courseDetails);
    if (!course) return;

    const program = getCourseProgram(course);
    dialogStatus.textContent = "Programme de formation";
    dialogCode.textContent = course.code;
    dialogTitle.textContent = course.title;
    const duration = course.duration || `${course.days} jours`;
    dialogMeta.textContent = course.free
      ? `${duration} · Gratuit · en ligne`
      : `${duration} · En ligne ${formatPrice(course.online)} · Présentiel ${formatPrice(course.inPerson)}`;
    dialogObjective.textContent = program.objective;
    dialogModules.replaceChildren();
    program.modules.forEach((module, index) => {
      const item = document.createElement("li");
      const number = document.createElement("span");
      number.className = "course-module-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const content = document.createElement("div");
      const heading = document.createElement("h4");
      heading.textContent = module.title;
      content.append(heading);
      if (module.description) {
        const description = document.createElement("p");
        description.textContent = module.description;
        content.append(description);
      }
      item.append(number, content);
      dialogModules.append(item);
    });
    dialogRegister.href = `inscription.html?formation=${encodeURIComponent(course.code)}`;
    dialogRegister.textContent = course.free ? "S'inscrire et accéder au cours" : "Demander une inscription";
    programDialog.scrollTop = 0;
    programDialog.showModal();
  });

  programDialog.querySelector("[data-close-course-dialog]").addEventListener("click", () => {
    programDialog.close();
  });
  programDialog.addEventListener("click", (event) => {
    if (event.target === programDialog) programDialog.close();
  });

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      activeFilter = filter.dataset.trainingFilter;
      filters.forEach((button) => button.setAttribute("aria-pressed", String(button === filter)));
      renderCourses();
    });
  });
  search.addEventListener("input", renderCourses);
  renderCourses();
})();
