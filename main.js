document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Мобильное меню
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. Анимация появления при скролле
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                if (entry.target.classList.contains('stat-card')) {
                    const counter = entry.target.querySelector('.counter');
                    if (counter && !counter.classList.contains('counted')) {
                        animateCounter(counter);
                        counter.classList.add('counted');
                    }
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    function animateCounter(el) {
        const target = +el.getAttribute('data-target');
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                el.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                el.innerText = target;
            }
        };
        updateCounter();
    }

    // 3. Данные для галерей (До/После и Портфолио)
    const baData = [
        { cat: 'brows', before: './assets/lamibrow2.jpg', after: './assets/dolamibrow.jpg' },
<<<<<<< HEAD
        { cat: 'lips', before: './assets/plamilash.jpg', after: './assets/dolamilash(2).jpg' },
        { cat: 'brows', before: './assets/plamilash2.jpg', after: './assets/dolamilash.jpg' },
        { cat: 'lashes', before: './assets/ppm.jpg', after: './assets/dopmbrow.jpg' },
        { cat: 'lips', before: './assets/ppm2.jpg', after: './assets/dopmbrow2.jpg' },
        { cat: 'brows', before: './assets/ppmlip.jpg', after: './assets/dopmlip.jpg' }
=======
        { cat: 'lips',  before: './assets/ppmlip.jpg', after: './assets/dopmlip.jpg'  },
        { cat: 'brows', before: './assets/ppm.jpg', after: './assets/dopmbrow.jpg' },
       
                { cat: 'lashes', before: './assets/plamilash2.jpg', after: './assets/dolamilash.jpg' },

        { cat: 'brows', before: './assets/ppm2.jpg', after: './assets/dopmbrow2.jpg' },
        { cat: 'lashes',before: './assets/plamilash.jpg', after: './assets/dolamilash(2).jpg'}
>>>>>>> cd3757d4a999a14567a37e003a0728e26b8c63c6
    ];

    const portfolioData = [
        { cat: 'brows', img: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500' },
        { cat: 'lips', img: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=500' },
        { cat: 'lami', img: 'https://images.unsplash.com/photo-1512496015851-a1c8ce95de11?w=500' },
        { cat: 'brows', img: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=500' },
        { cat: 'lips', img: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=500' },
        { cat: 'lami', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500' }
    ];

    // 4. Рендер До/После
    const baContainer = document.getElementById('ba-gallery');
    const renderBA = (filter) => {
        baContainer.innerHTML = '';
        baData.filter(item => filter === 'all' || item.cat === filter).forEach(item => {
            const div = document.createElement('div');
            div.className = 'ba-item';
            div.innerHTML = `
                <img src="${item.before}" class="img-before" alt="Before">
                <img src="${item.after}" class="img-after" alt="After">
                <div class="ba-labels"><span>ДО</span><span>ПОСЛЕ (наведи)</span></div>
            `;
            div.addEventListener('click', () => openLightbox(item.after));
            baContainer.appendChild(div);
        });
    };
    renderBA('all');

    // 5. Рендер Портфолио
    const portContainer = document.getElementById('portfolio-gallery');
    const renderPortfolio = (filter) => {
        portContainer.innerHTML = '';
        portfolioData.filter(item => filter === 'all' || item.cat === filter).forEach(item => {
            const div = document.createElement('div');
            div.className = 'portfolio-item';
            div.innerHTML = `<img src="${item.img}" alt="Work">`;
            div.addEventListener('click', () => openLightbox(item.img));
            portContainer.appendChild(div);
        });
    };
    renderPortfolio('all');

    // Фильтры
    document.querySelectorAll('.ba-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.ba-filters .filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderBA(e.target.getAttribute('data-filter'));
        });
    });

    document.querySelectorAll('.port-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.port-filters .filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderPortfolio(e.target.getAttribute('data-filter'));
        });
    });

    // 6. Lightbox (Увеличение картинок)
    const lightboxOverlay = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-image');
    
    function openLightbox(src) {
        lightboxImg.src = src;
        lightboxOverlay.classList.add('active');
    }

    // Закрытие модального окна кликом по крестику или фону
    document.querySelector('.lightbox-close').addEventListener('click', () => {
        lightboxOverlay.classList.remove('active');
    });
    lightboxOverlay.addEventListener('click', (e) => {
        if(e.target === lightboxOverlay) lightboxOverlay.classList.remove('active');
    });

    // 7. МАГАЗИН (ДОБАВЛЕНИЕ ТОВАРОВ ЧЕРЕЗ КОД)
    const phoneWhatsApp = '9969990207075';
    const shopContainer = document.getElementById('shop-container');

    // ===== ЧТОБЫ ДОБАВИТЬ ТОВАР, ПРОСТО ДОБАВЬТЕ НОВУЮ СТРОЧКУ СЮДА =====
    const products = [
        { 
            name: 'Пигмент "Нюд"', 
            price: '1500 сом', 
            cat: 'Пигменты', 
            img: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=300', 
            desc: 'Премиум пигмент для губ' 
        },
        { 
            name: 'Набор для лами', 
            price: '2500 сом', 
            cat: 'Материалы', 
            img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300', 
            desc: 'Составы 1, 2, 3' 
        },
        { 
            name: 'Уходовый крем', 
            price: '800 сом', 
            cat: 'Уход', 
            img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300', 
            desc: 'Заживляющий крем после ПМ' 
        }
        // Чтобы добавить еще один товар, скопируйте блок выше и вставьте сюда через запятую
    ];

    const renderShop = () => {
        shopContainer.innerHTML = '';
        products.forEach(p => {
            const div = document.createElement('div');
            div.className = 'product-card';
            div.innerHTML = `
                <img src="${p.img}" alt="${p.name}">
                <span class="cat">${p.cat}</span>
                <h4>${p.name}</h4>
                <p style="font-size: 13px; color: #777;">${p.desc}</p>
                <span class="price">${p.price}</span>
                <a href="https://wa.me/${phoneWhatsApp}?text=Здравствуйте,%20хочу%20заказать%20товар:%20${encodeURIComponent(p.name)}" target="_blank" class="btn btn-sm btn-outline w-100">Заказать</a>
            `;
            shopContainer.appendChild(div);
        });
    };

    renderShop();

    // 8. Слайдер отзывов
    const reviewsData = [
        { name: 'Айзада', text: 'Делала губы, цвет просто идеальный! Спасибо Алие за профессионализм.', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100' },
        { name: 'Мээрим', text: 'Прошла базовое обучение. Очень много практики, все понятно объясняют.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
        { name: 'Динара', text: 'Мои брови теперь выглядят шикарно и естественно. Рекомендую 100%!', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' },
        { name: 'Жазгуль', text: 'Лучшая студия в Бишкеке! Сервис на высшем уровне.', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1b88ce?w=100' }
    ];

    const sliderContainer = document.getElementById('reviews-slider');
    reviewsData.forEach(r => {
        const div = document.createElement('div');
        div.className = 'review-card';
        div.innerHTML = `
            <img src="${r.img}" class="review-img" alt="${r.name}">
            <div class="stars">★★★★★</div>
            <p class="review-text">"${r.text}"</p>
            <p class="review-author">${r.name}</p>
        `;
        sliderContainer.appendChild(div);
    });

    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let scrollPos = 0;

    nextBtn.addEventListener('click', () => {
        const cardWidth = document.querySelector('.review-card').offsetWidth + 20; 
        const maxScroll = sliderContainer.scrollWidth - sliderContainer.clientWidth;
        if (scrollPos < maxScroll) {
            scrollPos += cardWidth;
            sliderContainer.style.transform = `translateX(-${scrollPos}px)`;
        }
    });

    prevBtn.addEventListener('click', () => {
        const cardWidth = document.querySelector('.review-card').offsetWidth + 20;
        if (scrollPos > 0) {
            scrollPos -= cardWidth;
            if(scrollPos < 0) scrollPos = 0;
            sliderContainer.style.transform = `translateX(-${scrollPos}px)`;
        }
    });
});