// Typing Effect for Header
const text = "Eat • Play • Drink";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.querySelector(".typing").textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 150);
  }
}
window.onload = typeWriter;

// Scroll Reveal Animation
const sections = document.querySelectorAll(".hidden");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      sec.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
