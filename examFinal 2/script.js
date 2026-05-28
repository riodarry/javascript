let taches = [];

function classePriorite(priorite) {
  if (priorite === "urgente") return "p-urgente";
  if (priorite === "haute") return "p-haute";
  if (priorite === "normale") return "p-normale";
  if (priorite === "basse") return "p-basse";
  return "";
}

function rendreListe() {
  const msgVide = document.getElementById("msg-vide");
  const tableau = document.getElementById("tableau");
  const tbody = document.getElementById("tbody");

  tbody.innerHTML = "";

  if (taches.length === 0) {
    msgVide.style.display = "block";
    tableau.style.display = "none";
    return;
  }

  msgVide.style.display = "none";
  tableau.style.display = "table";

  for (let i = 0; i < taches.length; i++) {
    const tache = taches[i];

    let classeLigne = "";
    let coche = "";
    let statut = "Non complétée";
    let desactive = "";

    if (tache.complete === true) {
      classeLigne = "complete";
      coche = "checked";
      statut = "Complétée";
      desactive = "disabled";
    }

    let selectedUrgente = "";
    let selectedHaute = "";
    let selectedNormale = "";
    let selectedBasse = "";

    if (tache.priorite === "urgente") selectedUrgente = "selected";
    if (tache.priorite === "haute") selectedHaute = "selected";
    if (tache.priorite === "normale") selectedNormale = "selected";
    if (tache.priorite === "basse") selectedBasse = "selected";

    tbody.innerHTML += `
      <tr class="${classeLigne}">
        <td>
          <input type="checkbox" ${coche} onchange="basculerComplete(${tache.id})">
        </td>

        <td class="td-nom ${classePriorite(tache.priorite)}">
          ${tache.nom}
        </td>

        <td>
          <select class="sel-priorite-ligne" ${desactive} onchange="changerPriorite(${tache.id}, this.value)">
            <option value="urgente" ${selectedUrgente}>Urgente</option>
            <option value="haute" ${selectedHaute}>Haute</option>
            <option value="normale" ${selectedNormale}>Normale</option>
            <option value="basse" ${selectedBasse}>Basse</option>
          </select>
        </td>

        <td>${statut}</td>

        <td>
          <button onclick="modifierTache(${tache.id})">
            Modifier
          </button>

          <button class="btn-supprimer" onclick="supprimerTache(${tache.id})">
            Supprimer
          </button>
        </td>
      </tr>
    `;
  }
}

function ajouterTache() {
  const nom = document.getElementById("inp-nom").value.trim();
  const priorite = document.getElementById("sel-priorite").value;

  if (nom === "") {
    alert("Le nom de la tâche est obligatoire.");
    return;
  }

  if (priorite === "") {
    alert("La priorité est obligatoire.");
    return;
  }

  const nouvelleTache = {
    id: Date.now(),
    nom: nom,
    priorite: priorite,
    complete: false
  };

  taches.push(nouvelleTache);

  document.getElementById("inp-nom").value = "";
  document.getElementById("sel-priorite").value = "";

  rendreListe();
}

function basculerComplete(id) {
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      if (taches[i].complete === true) {
        taches[i].complete = false;
      } else {
        taches[i].complete = true;
      }
    }
  }

  rendreListe();
}

function changerPriorite(id, nouvellePriorite) {
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      taches[i].priorite = nouvellePriorite;
    }
  }

  rendreListe();
}

function modifierTache(id) {
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      const nouveauNom = prompt("Modifier la tâche :", taches[i].nom);

      if (nouveauNom === null) {
        return;
      }

      if (nouveauNom.trim() === "") {
        alert("Le nom est obligatoire.");
        return;
      }

      taches[i].nom = nouveauNom.trim();
    }
  }

  rendreListe();
}

function supprimerTache(id) {
  let nomTache = "";

  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      nomTache = taches[i].nom;
    }
  }

  const confirmation = confirm("Voulez-vous vraiment supprimer la tâche « " + nomTache + " » ?");

  if (confirmation === false) {
    return;
  }

  taches = taches.filter(function(tache) {
    return tache.id !== id;
  });

  rendreListe();
}

document.getElementById("btn-ajouter").addEventListener("click", ajouterTache);

document.getElementById("inp-nom").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    ajouterTache();
  }
});

document.getElementById("sel-priorite").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    ajouterTache();
  }
});

rendreListe();