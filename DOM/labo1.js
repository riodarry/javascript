function recuperer() {
  let valeur = [];
  let nombre = prompt("Donner vos différentes valeurs:");

  while (nombre !== null && nombre !== "" && !isNaN(nombre)) {
    valeur.push(Number(nombre));
    nombre = prompt("Donner vos différentes valeurs:");
  }

  return valeur;
}

function calculMoyenne(valeur) {
  if (valeur.length === 0) {
    return undefined;
  }

  let somme = 0;
  for (let i = 0; i < valeur.length; i++) {
    somme += valeur[i];
  }

  return somme / valeur.length;
}

function afficherResultat(valeur, moyenne) {
  let resultat = document.getElementById("resultat");
  resultat.innerHTML = "";

  if (moyenne === undefined) {
    let message = document.createElement("p");
    message.textContent = "Aucun nombre !";
    message.className = "erreur";
    resultat.appendChild(message);
    return;
  }

  let table = document.createElement("table");
  let thead = document.createElement("thead");
  let trHead = document.createElement("tr");
  let th = document.createElement("th");
  th.textContent = "Valeur";
  trHead.appendChild(th);
  thead.appendChild(trHead);
  table.appendChild(thead);

  let tbody = document.createElement("tbody");
  for (let i = 0; i < valeur.length; i++) {
    let tr = document.createElement("tr");
    let td = document.createElement("td");
    td.textContent = valeur[i];

    if (valeur[i] >= moyenne) {
      td.className = "supMoyenne";
    } else {
      td.className = "infMoyenne";
    }

    tr.appendChild(td);
    tbody.appendChild(tr);
  }

  table.appendChild(tbody);
  resultat.appendChild(table);

  let paragrapheMoyenne = document.createElement("p");
  paragrapheMoyenne.textContent = "Moyenne: " + moyenne.toFixed(2);
  resultat.appendChild(paragrapheMoyenne);
}

function labo() {
  let tableau = recuperer();
  let moyenne = calculMoyenne(tableau);
  afficherResultat(tableau, moyenne);
}
