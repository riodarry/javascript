// Lorsqu'on recupere la taille de police d'un paragraphe, p.style.fontSize
// le format retourné est une string 'YYpx', ex: '16px'
// pour fournir la valeur au input number,
// on doit conserver les caractères numeriques seulement, donc tous sauf les 2 derniers
// fontSizeString.slice(0, -2) trasnforme '16px' en '16'

// Lorsqu'on recupere la couleur d'un paragraphe, p.style.color
// le format retourné est rgb(x, y, x)
// pour fournir la valeur au input color,
// on doit convertir au format #RRGGBB
function rgb2hex(color) {
  // https://stackoverflow.com/a/30381663
  if (color.indexOf("#") != -1) {
    return color;
  }

  color = color
    .replace("rgba", "")
    .replace("rgb", "")
    .replace("(", "")
    .replace(")", "");
  color = color.split(","); // get Array["R","G","B"]

  // 0) add leading #
  // 1) add leading zero, so we get 0XY or 0X
  // 2) append leading zero with parsed out int value of R/G/B
  //    converted to HEX string representation
  // 3) slice out 2 last chars (get last 2 chars) =>
  //    => we get XY from 0XY and 0X stays the same
  return (
    "#" +
    ("0" + parseInt(color[0], 10).toString(16)).slice(-2) +
    ("0" + parseInt(color[1], 10).toString(16)).slice(-2) +
    ("0" + parseInt(color[2], 10).toString(16)).slice(-2)
  );
}

document.addEventListener("DOMContentLoaded", function () {
  const imageSelection = document.getElementById("images");
  const body = document.body;
  const letterbox = document.getElementById("letterbox");
  const imageContainer = document.getElementById("preview-image-container");
  const image = document.getElementById("preview-image");
  const top = document.getElementById("top");
  const middle = document.getElementById("middle");
  const bottom = document.getElementById("bottom");
  const paragraphes = document.querySelectorAll("p");
  const texte = document.getElementById("label-text");
  texte.value = paragraphes[0].textContent;
  let paragrapheModifie = paragraphes[0];
  const tableau = [top, middle, bottom];
  const choixPolice = document.getElementById("police");
  const police = document.getElementById("taille");
  const color = document.getElementById("couleur");
  tableau.forEach(function (indice) {
    indice.addEventListener("change", function () {
      switch (indice.value) {
        case "top":
          paragrapheModifie = paragraphes[0];
          break;
        case "middle":
          paragrapheModifie = paragraphes[1];
          break;
        case "bottom":
          paragrapheModifie = paragraphes[2];
          break;
      }
      texte.value = paragrapheModifie.innerText;
      color.value = rgb2hex(paragrapheModifie.style.color);
      police.value = paragrapheModifie.style.fontSize.slice(0, -2);
      choixPolice.value = paragrapheModifie.style.fontFamily;
    });
  });
  texte.addEventListener("input", function () {
    // a chaque fois que je change mon texte mon input me permet de le modifie directement et de le voir

    paragrapheModifie.textContent = texte.value;
  });
  choixPolice.addEventListener("change", function () {
    paragrapheModifie.style.fontFamily = choixPolice.value;
  });

  police.addEventListener("change", function () {
    //console.log(paragrapheModifie.style.fontSize);
    paragrapheModifie.style.fontSize = police.value + "px";
  });

  imageSelection.addEventListener("change", function () {
    image.src = imageSelection.value;
  });
  letterbox.addEventListener("change", function () {
    imageContainer.style.backgroundColor = letterbox.checked
      ? "white"
      : "black";
  });

  color.addEventListener("input", function () {
    paragrapheModifie.style.color = color.value;
  });
});
