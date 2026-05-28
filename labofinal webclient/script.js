const formulaireVideo = document.getElementById("formulaire-video");
const listeVideos = document.getElementById("liste-videos");
const lecteurVideo = document.getElementById("lecteur-video");
const boutonAnnuler = document.getElementById("bouton-annuler");
const affichageDureeTotale = document.getElementById("duree-totale");
const boutonSoumission = formulaireVideo.querySelector('button[type="submit"]');
const titreVideoActuelle = document.getElementById("titre-video-actuelle");
const conteneurAlertes = document.getElementById("conteneur-alertes");

let collectionVideos = [];
let indexVideoEnModification = null;
let indexVideoEnLecture = null;

const estUrlYoutubeValide = (url) => {
  return /^https:\/\/www\.youtube\.com\/watch\?v=.+/.test(url);
};

function convertirDureeEnSecondes(heures, minutes, secondes) {
  return parseInt(heures) * 3600 + parseInt(minutes) * 60 + parseInt(secondes);
}

function formaterDuree(secondesTotales) {
  const heures = String(Math.floor(secondesTotales / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondesTotales % 3600) / 60)).padStart(
    2,
    "0"
  );
  const secondes = String(secondesTotales % 60).padStart(2, "0");
  return `${heures}:${minutes}:${secondes}`;
}

function calculerDureeTotale() {
  return collectionVideos.reduce(
    (total, video) => total + video.dureeEnSecondes,
    0
  );
}

function extraireIdentifiantYoutube(url) {
  const correspondance = url.match(/v=([^&]+)/);
  return correspondance ? correspondance[1] : null;
}

function afficherEcranAttente() {
  lecteurVideo.removeAttribute("src");
  lecteurVideo.setAttribute(
    "srcdoc",
    "<div class='d-flex align-items-center justify-content-center h-100 text-center p-3'><p class='m-0'>Aucune vidéo sélectionnée. Cliquez sur Lire pour démarrer une vidéo.</p></div>"
  );
  titreVideoActuelle.textContent = "";
  indexVideoEnLecture = null;
}

formulaireVideo.addEventListener("submit", (evenement) => {
  evenement.preventDefault();

  const nom = document.getElementById("nom-video").value.trim();
  const url = document.getElementById("url-video").value.trim();
  const heuresSaisies = document.getElementById("heures").value;
  const minutesSaisies = document.getElementById("minutes").value;
  const secondesSaisies = document.getElementById("secondes").value;
  const estFavori = document.getElementById("video-favori").checked;

  if (nom === "") {
    afficherAlerte("Le nom de la vidéo est requis.", "danger");
    return;
  }

  if (!estUrlYoutubeValide(url)) {
    afficherAlerte(
      "L’URL doit respecter le format : https://www.youtube.com/watch?v=...",
      "danger"
    );
    return;
  }

  const dureeEstValide =
    heuresSaisies !== "" &&
    minutesSaisies !== "" &&
    secondesSaisies !== "" &&
    Number.isInteger(Number(heuresSaisies)) &&
    Number.isInteger(Number(minutesSaisies)) &&
    Number.isInteger(Number(secondesSaisies)) &&
    Number(heuresSaisies) >= 0 &&
    Number(heuresSaisies) <= 99 &&
    Number(minutesSaisies) >= 0 &&
    Number(minutesSaisies) <= 59 &&
    Number(secondesSaisies) >= 0 &&
    Number(secondesSaisies) <= 59;

  if (!dureeEstValide) {
    afficherAlerte(
      "La durée doit respecter le format hh:mm:ss avec des valeurs valides.",
      "danger"
    );
    return;
  }

  const heures = heuresSaisies.padStart(2, "0");
  const minutes = minutesSaisies.padStart(2, "0");
  const secondes = secondesSaisies.padStart(2, "0");
  const duree = `${heures}:${minutes}:${secondes}`;
  const dureeEnSecondes = convertirDureeEnSecondes(heures, minutes, secondes);
  const videoSauvegardee = { nom, url, duree, estFavori, dureeEnSecondes };

  if (indexVideoEnModification !== null) {
    collectionVideos[indexVideoEnModification] = videoSauvegardee;
    if (indexVideoEnLecture === indexVideoEnModification) {
      titreVideoActuelle.textContent = videoSauvegardee.nom;
    }
    indexVideoEnModification = null;
    boutonSoumission.textContent = "Ajouter";
    afficherAlerte(`Vidéo "${nom}" modifiée avec succès.`, "success");
  } else {
    collectionVideos.push(videoSauvegardee);
    afficherAlerte(`Vidéo "${nom}" ajoutée avec succès.`, "success");
  }

  formulaireVideo.reset();
  afficherListe();
});

boutonAnnuler.addEventListener("click", () => {
  formulaireVideo.reset();
  indexVideoEnModification = null;
  boutonSoumission.textContent = "Ajouter";
});

function afficherListe() {
  listeVideos.innerHTML = "";
  if (collectionVideos.length === 0) {
    listeVideos.innerHTML =
      '<li class="list-group-item text-center">Aucune vidéo pour le moment.</li>';
    affichageDureeTotale.textContent = "Durée totale : 0s";
    afficherEcranAttente();
    return;
  }

  const videosTriees = collectionVideos
    .map((video, indexOriginal) => ({ video, indexOriginal }))
    .sort((a, b) => Number(b.video.estFavori) - Number(a.video.estFavori));

  videosTriees.forEach(({ video, indexOriginal }) => {
    const elementListe = document.createElement("li");
    const classeLecture =
      indexOriginal === indexVideoEnLecture ? " list-group-item-success" : "";
    elementListe.className =
      "list-group-item d-flex justify-content-between align-items-center" +
      classeLecture;
    elementListe.innerHTML = `
      <div>
        <strong>${video.nom}</strong> - ${video.duree}
        ${
          video.estFavori
            ? '<span class="badge text-bg-warning ms-2">Favori</span>'
            : ""
        }
        ${
          indexOriginal === indexVideoEnLecture
            ? '<span class="badge text-bg-success ms-2">En lecture</span>'
            : ""
        }
      </div>
      <div>
        <button class="btn btn-sm btn-success me-1" onclick="jouerVideo(${indexOriginal})">Lire</button>
        <button class="btn btn-sm btn-warning me-1" onclick="modifierVideo(${indexOriginal})">Modifier</button>
        <button class="btn btn-sm btn-danger" onclick="supprimerVideo(${indexOriginal})">Supprimer</button>
      </div>
    `;
    listeVideos.appendChild(elementListe);
  });

  affichageDureeTotale.textContent =
    "Durée totale : " + formaterDuree(calculerDureeTotale());
}

function jouerVideo(index) {
  const video = collectionVideos[index];
  const identifiantYoutube = extraireIdentifiantYoutube(video.url);

  if (!identifiantYoutube) {
    afficherAlerte("Impossible d’extraire l'identifiant de la vidéo.", "danger");
    return;
  }

  const urlIntegration = `https://www.youtube-nocookie.com/embed/${identifiantYoutube}?autoplay=1`;

  lecteurVideo.removeAttribute("srcdoc");
  lecteurVideo.setAttribute("src", urlIntegration);
  lecteurVideo.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  );
  lecteurVideo.setAttribute("allowfullscreen", "true");

  indexVideoEnLecture = index;
  titreVideoActuelle.textContent = video.nom;
  afficherListe();
}

function modifierVideo(index) {
  const video = collectionVideos[index];
  const [heures, minutes, secondes] = video.duree.split(":");
  document.getElementById("nom-video").value = video.nom;
  document.getElementById("url-video").value = video.url;
  document.getElementById("heures").value = heures;
  document.getElementById("minutes").value = minutes;
  document.getElementById("secondes").value = secondes;
  document.getElementById("video-favori").checked = video.estFavori;
  boutonSoumission.textContent = "Sauvegarder";
  indexVideoEnModification = index;
}

function supprimerVideo(index) {
  if (confirm(`Supprimer la vidéo "${collectionVideos[index].nom}" ?`)) {
    collectionVideos.splice(index, 1);

    if (indexVideoEnLecture === index) {
      afficherEcranAttente();
    } else if (indexVideoEnLecture !== null && index < indexVideoEnLecture) {
      indexVideoEnLecture--;
    }

    if (indexVideoEnModification === index) {
      formulaireVideo.reset();
      boutonSoumission.textContent = "Ajouter";
      indexVideoEnModification = null;
    } else if (
      indexVideoEnModification !== null &&
      index < indexVideoEnModification
    ) {
      indexVideoEnModification--;
    }

    afficherAlerte("Vidéo supprimée avec succès.", "success");
    afficherListe();
  }
}

function afficherAlerte(message, typeAlerte) {
  const alerte = document.createElement("div");
  alerte.className = `alert alert-${typeAlerte} alert-dismissible fade show shadow-sm`;
  alerte.role = "alert";
  alerte.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  conteneurAlertes.appendChild(alerte);
  setTimeout(() => {
    alerte.classList.remove("show");
    alerte.classList.add("hide");
    setTimeout(() => alerte.remove(), 300);
  }, 3000);
}

afficherListe();
