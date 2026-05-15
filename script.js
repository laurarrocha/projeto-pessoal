/* TEMA */

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")) {
    themeButton.innerHTML = "☀️";
  } else {
    themeButton.innerHTML = "🌙";
  }

});


/* CARROSSEL */

const track = document.getElementById("carouselTrack");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const cards = document.querySelectorAll(".photo-card");

let currentIndex = 0;


/* QUANTAS FOTOS APARECEM */

function getVisibleCards() {

  if(window.innerWidth <= 768) {
    return 1;
  }

  if(window.innerWidth <= 1200) {
    return 2;
  }

  return 3;
}


/* TAMANHO DO CARD */

function getCardWidth() {
  return cards[0].offsetWidth + 25;
}


/* ATUALIZA */

function updateCarousel() {

  const visibleCards = getVisibleCards();

  const maxIndex = cards.length - visibleCards;

  if(currentIndex > maxIndex) {
    currentIndex = 0;
  }

  track.style.transform =
    `translateX(-${currentIndex * getCardWidth()}px)`;

}


/* PRÓXIMO */

function nextSlide() {

  const visibleCards = getVisibleCards();

  const maxIndex = cards.length - visibleCards;

  if(currentIndex >= maxIndex) {

    currentIndex = 0;

  } else {

    currentIndex++;

  }

  updateCarousel();

}


/* ANTERIOR */

function prevSlide() {

  const visibleCards = getVisibleCards();

  const maxIndex = cards.length - visibleCards;

  if(currentIndex <= 0) {

    currentIndex = maxIndex;

  } else {

    currentIndex--;

  }

  updateCarousel();

}


/* BOTÕES */

nextBtn.addEventListener("click", nextSlide);

prevBtn.addEventListener("click", prevSlide);


/* AUTOMÁTICO */

setInterval(() => {

  nextSlide();

}, 3000);


/* RESPONSIVO */

window.addEventListener("resize", () => {

  updateCarousel();

});


/* INICIAR */

updateCarousel();


/* CONTATO */

const contactButton = document.getElementById("contactButton");

contactButton.addEventListener("click", () => {

  alert("Obrigada pela mensagem 💖");

});