// Gestion de l'effet de survol sur les boites de projets
const cartes = document.querySelectorAll(".boite_projet");

cartes.forEach((carte) => {
    let frameId = null;

    carte.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return; // Ignore les événements tactiles pour le mobile notamment

        const rect = carte.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (frameId) cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(() => {
            carte.style.setProperty("--mouse-x", `${x}px`);
            carte.style.setProperty("--mouse-y", `${y}px`);
        });
    });

    carte.addEventListener("pointerleave", () => {
        if (frameId) cancelAnimationFrame(frameId);
        frameId = null;
    });
});


// Gestion de la vue actuelle pour les boites
const boites = Array.from(document.querySelectorAll('.boite'));

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const boiteActive = entry.target;
            const index = boites.indexOf(boiteActive);
            document.querySelector('.down_arrow').setAttribute('href', `#${boites[index + 1]?.id || boiteActive.id}`);
          }
        });
      },
      {
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0,
  }
    
);

boites.forEach((boite) => observer.observe(boite));

//envoie formulaire de contact par worker
const form = document.getElementById("contact-form");
let isSubmitting = false;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isSubmitting) return;

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const turnstileToken = String(formData.get("cf-turnstile-response") || "").trim();

  if (!turnstileToken) {
    alert("Valide le CAPTCHA avant d'envoyer.");
    return;
  }

  isSubmitting = true;
  try {
    const res = await fetch("https://frosty-meadow-1323.fichedepass.workers.dev", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, turnstileToken }),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      alert("Envoyé !");
      form.reset();
      window.turnstile?.reset();
    } else {
      alert(data.error || data.message || `Erreur ${res.status}`);
      window.turnstile?.reset();
    }
  } finally {
    isSubmitting = false;
  }
});