document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Funcionalidad dinámica de la Paginación
    const paginationLinks = document.querySelectorAll('.pagination a');
    const productImages = document.querySelectorAll('.card img');
    const productTitles = document.querySelectorAll('.card-body h3');

    // Mapeo de páginas a imágenes y títulos (ahora precios)
    const pageData = {
        '1': {
            src: 'assets/img/ghost.webp',
            alt: 'Ghost of Yotei',
            title: '$55.000'
        },
        '2': {
            src: 'assets/img/spiderman.jpg',
            alt: 'Spiderman',
            title: '$59.000'
        },
        '3': {
            src: 'assets/img/split.webp',
            alt: 'Split Fiction',
            title: '$45.000'
        }
    };

    // Función para actualizar el contenido de las tarjetas
    function updateProducts(pageNumber) {
        const data = pageData[pageNumber];
        if (data) {
            productImages.forEach(img => {
                img.src = data.src;
                img.alt = data.alt;
            });
            productTitles.forEach(title => {
                title.textContent = data.title;
            });
        }
    }

    paginationLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            if (link.textContent === '«' || link.textContent === '»') {
                return;
            }

            paginationLinks.forEach(p => {
                if (p.textContent !== '«' && p.textContent !== '»') {
                    p.classList.remove('active');
                }
            });

            link.classList.add('active');

            // Actualizamos los productos según el número clickeado
            updateProducts(link.textContent);
        });
    });

    // Al cargar la página, inicializar con la primera página (opcional pero recomendado)
    updateProducts('1');

    // 3. Funcionalidad de "Inicio"
    const linkInicio = document.getElementById('link-inicio');
    if (linkInicio) {
        linkInicio.addEventListener('click', (e) => {
            e.preventDefault();
            // Buscar y hacer clic programáticamente en el enlace de la paginación "1"
            const firstPageLink = Array.from(paginationLinks).find(link => link.textContent === '1');
            if (firstPageLink) {
                firstPageLink.click();
            }
            // (Opcional) Hacer scroll al inicio de la página si el usuario estaba más abajo
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
