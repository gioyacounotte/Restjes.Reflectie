// Emoji verandert op basis van de sliderwaarde
const slider = document.getElementById("slider");
const emoji = document.getElementById("emoji");
const feedback = document.getElementById("feedback");

slider.addEventListener("input", () => {
  const value = slider.value;
  if (value < 30) {
    emoji.textContent = "😊"; // weinig over
  } else if (value < 70) {
    emoji.textContent = "😐"; // gemiddeld
  } else {
    emoji.textContent = "😢"; // veel over
  }
});

// Knoppen voor keuzes
document.getElementById("meenemen").addEventListener("click", () => {
  feedback.textContent = "Top! Je redt eten en geniet er later nog een keer van. 🌱";
});

document.getElementById("achterlaten").addEventListener("click", () => {
  feedback.textContent = "Geen probleem! Hopelijk kan het personeel er nog iets mee doen. ♻️";
});

document.getElementById("twijfel").addEventListener("click", () => {
  feedback.textContent = "Misschien even overleggen met het personeel, samen vinden jullie vast een oplossing. 💬";
});
