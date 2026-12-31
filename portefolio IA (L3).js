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

//envoie formulaire de contact
const form = document.getElementById("contact-form");
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "808cd54e-e028-47eb-849b-6b3e31f1d961";
let isSubmitting = false;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isSubmitting) return;

  const formData = new FormData(form);
  formData.append("access_key", ACCESS_KEY);
  formData.append("subject", `Nouveau message de ${formData.get("name") || formData.get("email") || "visiteur"}`);

  isSubmitting = true;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      body: formData,
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok && data.success) {
      alert("Envoyé !");
      form.reset();
    } else {
      alert(`Erreur lors de l'envoi du formulaire : ${data.message || "erreur inconnue"}`);
    }
  } finally {
    isSubmitting = false;
  }
});