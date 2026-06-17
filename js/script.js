window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  loading.classList.add("loaded");

  showFadeElements();
});

const fadeElements = document.querySelectorAll(".fade-in");

function showFadeElements() {
  fadeElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100 && elementBottom > 100) {
      element.classList.add("is-show");
    } else {
      element.classList.remove("is-show");
    }
  });
}

window.addEventListener("scroll", showFadeElements);