document.addEventListener("DOMContentLoaded", function () {
  const formulaire = document.querySelector("#task-form");
  const champTexte = document.querySelector("#task-name");
  const liste = document.querySelector("#task-list");
  const template = document.querySelector("#task-template");
  const filtre = document.querySelector("#status-filter");
  const compteur = document.querySelector("#task-count");
  const messageVide = document.querySelector("#empty-state");

  let prochainId = 1;
  let taches = [];

  function ajouterTache(nom) {
    let nouvelleTache = {
      id: prochainId++,
      nom: nom,
      etat: "non-complete",
      priorite: "moyenne",
      supprimee: false
    };

    taches.push(nouvelleTache);
    afficherTaches();
  }

  function trouverTache(id) {
    for (let i = 0; i < taches.length; i++) {
      if (taches[i].id == id) {
        return taches[i];
      }
    }

    return null;
  }

  function afficherTaches() {
    liste.innerHTML = "";

    let tachesAafficher = [];

    for (let i = 0; i < taches.length; i++) {
      let tache = taches[i];

      if (tache.supprimee && filtre.value !== "tous") {
        continue;
      }

      if (filtre.value !== "tous" && tache.etat !== filtre.value) {
        continue;
      }

      tachesAafficher.push(tache);
    }

    tachesAafficher.sort(function (a, b) {
      if (a.supprimee && !b.supprimee) return 1;
      if (!a.supprimee && b.supprimee) return -1;
      if (a.etat === "termine" && b.etat !== "termine") return -1;
      if (a.etat !== "termine" && b.etat === "termine") return 1;
      return 0;
    });

    for (let i = 0; i < tachesAafficher.length; i++) {
      creerLigne(tachesAafficher[i]);
    }

    compteur.textContent = tachesAafficher.length;
    messageVide.hidden = tachesAafficher.length > 0;
  }

  function creerLigne(tache) {
    let ligne = template.content.firstElementChild.cloneNode(true);

    let checkbox = ligne.querySelector(".task-check");
    let inputNom = ligne.querySelector(".task-title-input");
    let selectEtat = ligne.querySelector(".task-status");
    let selectPriorite = ligne.querySelector(".task-priority");
    let boutonSupprimer = ligne.querySelector(".delete-task");

    let estTerminee = tache.etat === "termine";
    let estBloquee = estTerminee || tache.supprimee;

    ligne.dataset.id = tache.id;
    ligne.dataset.priority = tache.priorite;

    if (estTerminee) {
      ligne.classList.add("is-done");
    }

    if (tache.supprimee) {
      ligne.classList.add("is-deleted");
    }

    checkbox.checked = estTerminee;
    checkbox.disabled = tache.supprimee;

    inputNom.value = tache.nom;
    inputNom.disabled = estBloquee;

    selectEtat.value = tache.etat;
    selectEtat.disabled = estBloquee;

    selectPriorite.value = tache.priorite;
    selectPriorite.disabled = estBloquee;

    boutonSupprimer.disabled = tache.supprimee;

    if (tache.supprimee) {
      boutonSupprimer.textContent = "Supprimee";
    } else {
      boutonSupprimer.textContent = "Supprimer";
    }

    liste.appendChild(ligne);
  }

  formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    let texte = champTexte.value.trim();

    if (texte === "") {
      return;
    }

    ajouterTache(texte);
    champTexte.value = "";
    champTexte.focus();
  });

  filtre.addEventListener("change", function () {
    afficherTaches();
  });

  liste.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-task")) {
      let ligne = event.target.closest(".task-row");
      let tache = trouverTache(ligne.dataset.id);

      if (tache !== null) {
        tache.supprimee = true;
        afficherTaches();
      }
    }
  });

  liste.addEventListener("change", function (event) {
    let ligne = event.target.closest(".task-row");

    if (ligne === null) {
      return;
    }

    let tache = trouverTache(ligne.dataset.id);

    if (tache === null) {
      return;
    }

    if (event.target.classList.contains("task-check")) {
      if (event.target.checked) {
        tache.etat = "termine";
      } else {
        tache.etat = "non-complete";
      }
    }

    if (event.target.classList.contains("task-status")) {
      tache.etat = event.target.value;
    }

    if (event.target.classList.contains("task-priority")) {
      tache.priorite = event.target.value;
    }

    afficherTaches();
  });

  liste.addEventListener("input", function (event) {
    if (!event.target.classList.contains("task-title-input")) {
      return;
    }

    let ligne = event.target.closest(".task-row");
    let tache = trouverTache(ligne.dataset.id);

    if (tache !== null) {
      tache.nom = event.target.value;
    }
  });

  afficherTaches();
});
