document.getElementById("btnSearch").addEventListener("click", () => {
  const text = document.getElementById("inputText").value;
  const word = document.getElementById("searchWord").value.trim();

  if (!text || !word) {
    alert("Por favor, ingresa el texto y la palabra a buscar.");
    return;
  }

  const regex = new RegExp(`(${word})`, "gi");
  const matches = text.match(regex);
  const count = matches ? matches.length : 0;

  const highlighted = text.replace(regex, '<mark>$1</mark>');

  document.getElementById("count").textContent =
    `La palabra "${word}" aparece ${count} ${count === 1 ? 'vez' : 'veces'}.`;

  document.getElementById("highlightedText").innerHTML = highlighted;
});