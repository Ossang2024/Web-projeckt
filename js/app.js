const btns = document.getElementById('btn-menu');
const nav = document.getElementById('menu');

// 
btns.addEventListener("click", () => {
    nav.classList.toggle("visible");
    document.body.classList.toggle('scroll-behevior'); // ajouté : bloque le scroll
})



 

// Fermeture du menu quand on clique sur un lien (redirection vers la section)
const liens = document.querySelectorAll("#menu a");

liens.forEach(lien => {
    lien.addEventListener('click', () => {
        menu.classList.remove('visible');
        document.body.classList.remove('scroll-behevior');
    });
});


















const carousel = document.querySelector('.carousel');
const buttons = document.querySelectorAll('.controls [data-index]');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
         const index = parseInt(btn.getAttribute('data-index'), 10) - 1;
        carousel.style.transform = `translateX(-${index * 100}%)`;
    });
});


























const btn = document.getElementById("toggleBtn");
const container = document.getElementById("imageContainer");

btn.addEventListener("click", () => {
    container.classList.toggle("show");

    if (container.classList.contains("show")) {
        btn.textContent = "voir moins";
    } else {
        btn.textContent = "voir plus";
    }
});
