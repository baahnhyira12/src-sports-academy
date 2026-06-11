// HAMBURGER MENU
document.getElementById("menu-toggle").onclick = function() {
  let nav = document.getElementById("nav-links");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
};

// SEARCH FUNCTION
document.getElementById("search").addEventListener("keyup", function() {
  let value = this.value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});

// VISITOR COUNTER
let count = localStorage.getItem("visits") || 0;
count++;
localStorage.setItem("visits", count);

document.getElementById("visit-count").innerText = 
  "Number of visitors: " + count;

  function toggleAnswer(element) {
  let answer = element.nextElementSibling;

  if (answer.style.display === "block") {
    answer.style.display = "none";
  } else {
    answer.style.display = "block";
  }
}
