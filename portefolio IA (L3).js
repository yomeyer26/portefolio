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
  const form = document.getElementById("contact-form"); //recup le formulaire de contact

  form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form)); //recup les données du formulaire

      const res = await fetch("https://frosty-meadow-1323.fichedepass.workers.dev", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data), //envoyées au worker sous format JSON
      });

      alert(res.ok ? "Bien envoyé !" : "Erreur lors de l'envoi.");
  });