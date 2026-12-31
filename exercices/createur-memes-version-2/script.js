function rgb2hex(color) {
  if (color.indexOf("#") !== -1) {
    return color;
  }

  color = color
    .replace("rgba", "")
    .replace("rgb", "")
    .replace("(", "")
    .replace(")", "")
    .split(",");

  return (
    "#" +
    ("0" + parseInt(color[0], 10).toString(16)).slice(-2) +
    ("0" + parseInt(color[1], 10).toString(16)).slice(-2) +
    ("0" + parseInt(color[2], 10).toString(16)).slice(-2)
  );
}

document.addEventListener("DOMContentLoaded", function () {
  const image = document.getElementById("preview-image");
  const imageSelection = document.querySelector(".images");
  const checkbox = document.querySelector('input[type="checkbox"]');
  const imageContainer = document.getElementById("preview-image-container");

  const radios = document.querySelectorAll('input[name="label-choice"]');
  const textarea = document.getElementById("label-text");
  const fontSelect = document.querySelector(".form-row select:not(.images)");
  const fontSizeInput = document.querySelector('input[type="number"]');
  const colorInput = document.querySelector('input[type="color"]');

  let currentP = document.getElementById("meme-text-top");
  radios[0].checked = true;

  textarea.value = currentP.textContent;
  fontSelect.value = currentP.style.fontFamily;
  fontSizeInput.value = currentP.style.fontSize.slice(0, -2);
  colorInput.value = rgb2hex(currentP.style.color);

  imageSelection.addEventListener("change", function () {
    image.src = imageSelection.value;
  });

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
    imageContainer.style.backgroundColor = "white";
    } else {
     imageContainer.style.backgroundColor = "black";
    }

  });

    for (let radio of radios) {
    radio.addEventListener("change", function () {
      currentP = document.getElementById("meme-text-" + radio.value);

      textarea.value = currentP.textContent;
      fontSelect.value = currentP.style.fontFamily;
      fontSizeInput.value = currentP.style.fontSize.slice(0, -2);
      colorInput.value = rgb2hex(currentP.style.color);
    });
  }

  textarea.addEventListener("input", function () {
    currentP.textContent = textarea.value;
  });

  fontSelect.addEventListener("change", function () {
    currentP.style.fontFamily = fontSelect.value;
  });

  fontSizeInput.addEventListener("input", function () {
    currentP.style.fontSize = fontSizeInput.value + "px";
  });

  colorInput.addEventListener("input", function () {
    currentP.style.color = colorInput.value;
  });

});

