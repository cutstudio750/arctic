/**
 * ARCTIC — configurateur de devis (formulaire multi-étapes)
 * Logique de navigation, validation des champs et estimation indicative.
 * Les fourchettes de prix sont centralisées dans js/config.js.
 */
(function () {
  "use strict";

  const form = document.getElementById("quote-form");
  if (!form) return;

  const steps = Array.from(form.querySelectorAll(".form-step"));
  const stepOrder = steps.map((s) => s.dataset.step); // ["1",...,"7","confirm"]
  let currentIndex = 0;

  const progressFill = document.getElementById("progress-fill");
  const progressText = document.getElementById("progress-text");
  const progressStepName = document.getElementById("progress-step-name");
  const btnBack = document.getElementById("btn-back");
  const btnNext = document.getElementById("btn-next");
  const btnSubmit = document.getElementById("btn-submit");
  const formNav = document.getElementById("form-nav");

  const stepNames = {
    1: "Vous êtes",
    2: "Votre projet",
    3: "Nombre de pièces",
    4: "Votre besoin",
    5: "Votre logement",
    6: "Coordonnées",
    7: "Message",
  };

  const state = {
    profil: "",
    projet: "",
    pieces: "",
    besoin: "",
  };

  /* ---------------------------------------------------------
     Boutons de choix (étapes 1, 2, 3, 4)
     --------------------------------------------------------- */
  form.querySelectorAll(".choice-grid").forEach((group) => {
    const key = group.dataset.group;
    group.querySelectorAll(".choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".choice").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        state[key] = btn.dataset.value;
        clearError(group.closest(".form-step"));
      });
    });
  });

  /* ---------------------------------------------------------
     Validation par étape
     --------------------------------------------------------- */
  function showError(stepEl, id) {
    const err = stepEl.querySelector("#" + id) || stepEl.querySelector(".field-error");
    if (err) err.style.display = "block";
  }
  function clearError(stepEl) {
    stepEl.querySelectorAll(".field-error").forEach((e) => (e.style.display = "none"));
    stepEl.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
  }

  function validateChoiceStep(stepEl, key, errorId) {
    if (!state[key]) {
      showError(stepEl, errorId);
      return false;
    }
    return true;
  }

  function validateField(input) {
    const field = input.closest(".field");
    let valid = true;

    if (input.hasAttribute("required") && !input.value.trim()) valid = false;

    if (input.type === "email" && input.value.trim()) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(input.value.trim())) valid = false;
    }
    if (input.type === "tel" && input.value.trim()) {
      const digits = input.value.replace(/\D/g, "");
      if (digits.length < 8) valid = false;
    }
    if (input.id === "cp" && input.value.trim()) {
      if (!/^\d{4,5}$/.test(input.value.trim())) valid = false;
    }
    if (input.id === "surface" && input.value.trim()) {
      if (Number(input.value) <= 0) valid = false;
    }

    if (field) field.classList.toggle("has-error", !valid);
    return valid;
  }

  function validateStep5(stepEl) {
    let valid = true;
    ["ville"].forEach((id) => {
      const input = stepEl.querySelector("#" + id);
      if (!validateField(input)) valid = false;
    });
    const cp = stepEl.querySelector("#cp");
    if (cp.value.trim() && !validateField(cp)) valid = false;
    const surface = stepEl.querySelector("#surface");
    if (surface.value.trim() && !validateField(surface)) valid = false;
    return valid;
  }

  function validateStep6(stepEl) {
    let valid = true;
    stepEl.querySelectorAll("input[required]").forEach((input) => {
      if (!validateField(input)) valid = false;
    });
    return valid;
  }

  function validateStep7(stepEl) {
    const consent = stepEl.querySelector("#consent");
    const errorConsent = document.getElementById("error-consent");
    if (!consent.checked) {
      errorConsent.style.display = "block";
      return false;
    }
    errorConsent.style.display = "none";
    return true;
  }

  function validateCurrentStep() {
    const stepEl = steps[currentIndex];
    const stepKey = stepOrder[currentIndex];
    switch (stepKey) {
      case "1":
        return validateChoiceStep(stepEl, "profil", "error-profil");
      case "2":
        return validateChoiceStep(stepEl, "projet", "error-projet");
      case "3":
        return validateChoiceStep(stepEl, "pieces", "error-pieces");
      case "4":
        return validateChoiceStep(stepEl, "besoin", "error-besoin");
      case "5":
        return validateStep5(stepEl);
      case "6":
        return validateStep6(stepEl);
      case "7":
        return validateStep7(stepEl);
      default:
        return true;
    }
  }

  /* ---------------------------------------------------------
     Estimation indicative
     --------------------------------------------------------- */
  function computeEstimate() {
    const box = document.getElementById("estimate-box");
    const typeEl = document.getElementById("estimate-type");
    const priceEl = document.getElementById("estimate-price");

    if (typeof ARCTIC_CONFIG === "undefined" || !state.pieces) {
      box.hidden = true;
      return;
    }
    const pricing = ARCTIC_CONFIG.pricing;
    const base = pricing.base[state.pieces];

    if (base === undefined) {
      box.hidden = true;
      return;
    }

    let price = base;
    let typeLabel;

    if (state.besoin === "Je ne sais pas encore") {
      typeLabel = pricing.unknownNeedLabel + " — " + state.pieces + " pièce(s)";
    } else {
      if (state.besoin === "Climatisation réversible") {
        price = Math.round(base * (1 + pricing.reversibleSurcharge));
      }
      const solutionLabel =
        state.pieces === "1"
          ? "Climatisation murale"
          : state.besoin === "Climatisation réversible"
          ? "Multi-split réversible"
          : "Multi-split " + state.pieces + " unités";
      typeLabel = solutionLabel;
    }

    typeEl.textContent = typeLabel;
    priceEl.textContent =
      state.besoin === "Je ne sais pas encore"
        ? "Estimation après étude"
        : "Estimation indicative : à partir de " + price.toLocaleString("fr-FR") + " " + pricing.currency;
    box.hidden = false;
  }

  /* ---------------------------------------------------------
     Navigation entre étapes
     --------------------------------------------------------- */
  function renderStep() {
    steps.forEach((s, i) => s.classList.toggle("is-active", i === currentIndex));
    const stepKey = stepOrder[currentIndex];
    const totalDataSteps = 7;

    if (stepKey === "confirm") {
      formNav.style.display = "none";
      document.querySelector(".form-progress").style.display = "none";
    } else {
      formNav.style.display = "flex";
      document.querySelector(".form-progress").style.display = "block";
      const stepNum = parseInt(stepKey, 10);
      progressFill.style.width = (stepNum / totalDataSteps) * 100 + "%";
      progressText.textContent = "Étape " + stepNum + " sur " + totalDataSteps;
      progressStepName.textContent = stepNames[stepNum] || "";
      btnBack.disabled = currentIndex === 0;
      btnNext.hidden = stepKey === "7";
      btnSubmit.hidden = stepKey !== "7";

      if (stepKey === "7") computeEstimate();
    }

    steps[currentIndex].scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  btnNext.addEventListener("click", () => {
    if (!validateCurrentStep()) return;
    if (currentIndex < steps.length - 1) {
      currentIndex++;
      renderStep();
    }
  });

  btnBack.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderStep();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    // Le formulaire est prêt à être envoyé.
    // Pour connecter un envoi réel : remplacer ce bloc par un appel
    // vers votre service d'envoi (Formspree, API, e-mail, etc.).
    const payload = {
      ...state,
      surface: form.surface.value,
      ville: form.ville.value,
      cp: form.cp.value,
      etage: form.etage.value,
      type_logement: form.type_logement.value,
      balcon: form.balcon.checked,
      prenom: form.prenom.value,
      nom: form.nom.value,
      telephone: form.telephone.value,
      email: form.email.value,
      message: form.message.value,
    };
    console.log("ARCTIC — nouvelle demande de devis :", payload);

    currentIndex = steps.length - 1; // étape de confirmation
    renderStep();
    if (window.arcticToast) window.arcticToast("Votre demande a bien été envoyée.");
  });

  renderStep();
})();
