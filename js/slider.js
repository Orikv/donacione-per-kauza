const slides = document.querySelectorAll(".slide");
const butoniPara = document.getElementById("para");
const butoniPas = document.getElementById("pas");

let indeksi = 0;

function shfaqSlide(i) {
    for (let j = 0; j < slides.length; j++) {
        slides[j].classList.remove("aktiv");
    }
    slides[i].classList.add("aktiv");
}

butoniPas.addEventListener("click", function () {
    indeksi++;
    if (indeksi >= slides.length) {
        indeksi = 0;
    }
    shfaqSlide(indeksi);
});

butoniPara.addEventListener("click", function () {
    indeksi--;
    if (indeksi < 0) {
        indeksi = slides.length - 1;
    }
    shfaqSlide(indeksi);
});