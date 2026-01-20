const titulos = [
    "Desarrollo Web", "Inteligencia Artificial", "Base de Datos",
    "Redes Cisco", "Seguridad Informática", "Diseño UX/UI",
    "Cloud Computing", "Internet de las Cosas", "Big Data", "DevOps"
];

const descripciones = [
    "Aprende las últimas tecnologías del mercado.",
    "El futuro de la tecnología está aquí.",
    "Gestiona grandes volúmenes de información.",
    "Conecta el mundo a través de redes seguras.",
    "Protege la integridad de la información.",
    "Mejora la experiencia del usuario final.",
    "Servicios escalables en la nube.",
    "Conectando dispositivos cotidianos a internet.",
    "Análisis de datos para toma de decisiones.",
    "Integración continua y entrega continua."
];

const imagenes = [
    "/static/img/1.jpg", "/static/img/2.jpg", "/static/img/3.jpg",
    "/static/img/4.jpg", "/static/img/5.jpg", "/static/img/6.jpg",
    "/static/img/7.jpg", "/static/img/8.jpg", "/static/img/9.jpg",
    "/static/img/10.jpg"
];

// Variables globales
let contadorCards = 0;           
const MAX_CARDS = 100;           
const CARDS_POR_CARGA = 6;       
let cargando = false;            


function getRandomElement(arr) {
    const indiceAleatorio = Math.floor(Math.random() * arr.length);
    return arr[indiceAleatorio];
}


function crearCard() {
    if (contadorCards >= MAX_CARDS) {
        return null;
    }

    const titulo = getRandomElement(titulos);
    const descripcion = getRandomElement(descripciones);
    const imagen = getRandomElement(imagenes);

    contadorCards++;

    const cardHTML = `
        <div class="col-md-4 col-lg-3 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="${imagen}" class="card-img-top" alt="${titulo}"
                     style="height: 200px; object-fit: cover; width: 100%;">
                <div class="card-body">
                    <h5 class="card-title">${titulo}</h5>
                    <p class="card-text">${descripcion}</p>
                    <a href="#" class="btn btn-primary btn-sm">Ver más</a>
                </div>
            </div>
        </div>
    `;

    return cardHTML;
}


function generarCards(cantidad) {
    const container = document.getElementById('cards-container');

    let cardsHTML = '';

    // Crear tantas cards como se solicite (o hasta el límite)
    for (let i = 0; i < cantidad && contadorCards < MAX_CARDS; i++) {
        const card = crearCard();
        if (card) {
            cardsHTML += card;
        }
    }

    container.innerHTML += cardsHTML;

    actualizarContador();
}


function actualizarContador() {
    const contadorElement = document.getElementById('contador-cards');
    if (contadorElement) {
        contadorElement.textContent = `${contadorCards} / ${MAX_CARDS}`;
    }
}


function estaCercaDelFinal() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight;

    const clientHeight = document.documentElement.clientHeight;

    const distanciaAlFinal = scrollHeight - (scrollTop + clientHeight);

    return distanciaAlFinal < 300;
}


function cargarMasCards() {
    if (cargando || contadorCards >= MAX_CARDS) {
        return;
    }

    if (estaCercaDelFinal()) {
        cargando = true;  

        const loading = document.getElementById('loading');
        loading.style.display = 'block';

        setTimeout(() => {
            // Generar más cards
            generarCards(CARDS_POR_CARGA);

            loading.style.display = 'none';

            // Verificar si llegamos al límite
            if (contadorCards >= MAX_CARDS) {
                document.getElementById('limite-alcanzado').style.display = 'block';
            }

            cargando = false;  
        }, 100);  
    }
}


document.addEventListener('DOMContentLoaded', function() {
    generarCards(12);

    window.addEventListener('scroll', cargarMasCards);
});
