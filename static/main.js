document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // 1. Мобильное меню
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // 2. Анимация появления при скролле
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          if (entry.target.classList.contains("stat-card")) {
            const counter = entry.target.querySelector(".counter");
            if (counter && !counter.classList.contains("counted")) {
              animateCounter(counter);
              counter.classList.add("counted");
            }
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  function animateCounter(el) {
    const target = +el.getAttribute("data-target");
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

  // 3. Модальные окна (осталось только для добавления товара)
  const modalTriggers = document.querySelectorAll("[data-modal]");
  const closeBtns = document.querySelectorAll(".close-modal");
  const overlays = document.querySelectorAll(".modal-overlay");

  modalTriggers.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute("data-modal");
      document.getElementById(modalId).classList.add("active");
    });
  });

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".modal-overlay").classList.remove("active");
    });
  });

  overlays.forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
      }
    });
  });

  // 4. Уведомления (Toast)
  const showToast = (message) => {
    const toast = document.getElementById("toast-message");
    toast.innerText = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
  };

  // 5. База данных для галерей
  const baData = [
    {
      cat: "brows",
      before:
        "https://images.unsplash.com/photo-1597225335960-8a9970732de1?w=400",
      after:
        "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=400",
    },
    {
      cat: "lips",
      before:
        "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400",
      after:
        "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400",
    },
    {
      cat: "brows",
      before:
        "https://images.unsplash.com/photo-1512496015851-a1c8ce95de11?w=400",
      after:
        "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=400",
    },
    {
      cat: "lashes",
      before:
        "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400",
      after:
        "https://images.unsplash.com/photo-1512496015851-a1c8ce95de11?w=400",
    },
    {
      cat: "lips",
      before:
        "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400",
      after:
        "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400",
    },
    {
      cat: "brows",
      before:
        "https://images.unsplash.com/photo-1597225335960-8a9970732de1?w=400",
      after:
        "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=400",
    },
  ];

  const portfolioData = [
    {
      cat: "brows",
      img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500",
    },
    {
      cat: "lips",
      img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=500",
    },
    {
      cat: "lami",
      img: "https://images.unsplash.com/photo-1512496015851-a1c8ce95de11?w=500",
    },
    {
      cat: "brows",
      img: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=500",
    },
    {
      cat: "lips",
      img: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=500",
    },
    {
      cat: "lami",
      img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500",
    },
  ];

  // 6. Рендер До/После
  const baContainer = document.getElementById("ba-gallery");
  const renderBA = (filter) => {
    baContainer.innerHTML = "";
    baData
      .filter((item) => filter === "all" || item.cat === filter)
      .forEach((item) => {
        const div = document.createElement("div");
        div.className = "ba-item";
        div.innerHTML = `
                <img src="${item.before}" class="img-before" alt="Before">
                <img src="${item.after}" class="img-after" alt="After">
                <div class="ba-labels"><span>ДО</span><span>ПОСЛЕ (наведи)</span></div>
            `;
        div.addEventListener("click", () => openLightbox(item.after));
        baContainer.appendChild(div);
      });
  };
  renderBA("all");

  // 7. Рендер Портфолио
  const portContainer = document.getElementById("portfolio-gallery");
  const renderPortfolio = (filter) => {
    portContainer.innerHTML = "";
    portfolioData
      .filter((item) => filter === "all" || item.cat === filter)
      .forEach((item) => {
        const div = document.createElement("div");
        div.className = "portfolio-item";
        div.innerHTML = `<img src="${item.img}" alt="Work">`;
        div.addEventListener("click", () => openLightbox(item.img));
        portContainer.appendChild(div);
      });
  };
  renderPortfolio("all");

  // Фильтры
  document.querySelectorAll(".ba-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      document
        .querySelectorAll(".ba-filters .filter-btn")
        .forEach((b) => b.classList.remove("active"));
      e.target.classList.add("active");
      renderBA(e.target.getAttribute("data-filter"));
    });
  });

  document.querySelectorAll(".port-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      document
        .querySelectorAll(".port-filters .filter-btn")
        .forEach((b) => b.classList.remove("active"));
      e.target.classList.add("active");
      renderPortfolio(e.target.getAttribute("data-filter"));
    });
  });

  // 8. Lightbox
  const lightboxOverlay = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-image");

  function openLightbox(src) {
    lightboxImg.src = src;
    lightboxOverlay.classList.add("active");
  }

  document.querySelector(".lightbox-close").addEventListener("click", () => {
    lightboxOverlay.classList.remove("active");
  });

  // 9. Магазин
  // 9. Магазин (Связь с базой данных Python)
  const phoneWhatsApp = "9969990207075";
  const shopContainer = document.getElementById("shop-container");
  const addProductForm = document.getElementById("add-product-form");

  // Адрес нашего сервера на Python// Было: const API_URL = 'http://127.0.0.1:5000/api/products';
  // Стало:
  const API_URL = "/api/products";

  let products = [];

  // Функция загрузки товаров из базы данных
  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);
      products = await response.json();
      renderShop();
    } catch (error) {
      console.error("Ошибка загрузки товаров:", error);
      showToast("Не удалось загрузить товары");
    }
  };

  const renderShop = () => {
    shopContainer.innerHTML = "";
    if (products.length === 0) {
      shopContainer.innerHTML = "<p>Товаров пока нет.</p>";
      return;
    }

    products.forEach((p) => {
      const div = document.createElement("div");
      div.className = "product-card";
      div.innerHTML = `
                <button class="btn-delete-prod" data-id="${p.id}">×</button>
                <img src="${p.img}" alt="${p.name}">
                <span class="cat">${p.cat}</span>
                <h4>${p.name}</h4>
                <p style="font-size: 13px; color: #777;">${p.desc}</p>
                <span class="price">${p.price}</span>
                <a href="https://wa.me/${phoneWhatsApp}?text=Здравствуйте,%20хочу%20заказать%20товар:%20${encodeURIComponent(p.name)}" target="_blank" class="btn btn-sm btn-outline w-100">Заказать</a>
            `;
      shopContainer.appendChild(div);
    });

    document.querySelectorAll(".btn-delete-prod").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.getAttribute("data-id");
        try {
          await fetch(`${API_URL}/${id}`, { method: "DELETE" });
          showToast("Товар удален");
          fetchProducts(); // Обновляем список
        } catch (error) {
          showToast("Ошибка при удалении");
        }
      });
    });
  };

  // Загружаем товары при открытии страницы
  fetchProducts();

  if (addProductForm) {
    addProductForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const newProd = {
        name: document.getElementById("prod-name").value,
        price: document.getElementById("prod-price").value,
        cat: document.getElementById("prod-cat").value,
        img: document.getElementById("prod-img").value,
        desc: document.getElementById("prod-desc").value,
      };

      try {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProd),
        });

        document.getElementById("add-product-modal").classList.remove("active");
        addProductForm.reset();
        showToast("Товар успешно добавлен!");
        fetchProducts(); // Обновляем список с сервера
      } catch (error) {
        showToast("Ошибка при сохранении товара");
      }
    });
  }
  // 10. Слайдер отзывов
  const reviewsData = [
    {
      name: "Айзада",
      text: "Делала губы, цвет просто идеальный! Спасибо Алие за профессионализм.",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    },
    {
      name: "Мээрим",
      text: "Прошла базовое обучение. Очень много практики, все понятно объясняют.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    },
    {
      name: "Динара",
      text: "Мои брови теперь выглядят шикарно и естественно. Рекомендую 100%!",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
    },
    {
      name: "Жазгуль",
      text: "Лучшая студия в Бишкеке! Сервис на высшем уровне.",
      img: "https://images.unsplash.com/photo-1531123897727-8f129e1b88ce?w=100",
    },
  ];

  const sliderContainer = document.getElementById("reviews-slider");
  reviewsData.forEach((r) => {
    const div = document.createElement("div");
    div.className = "review-card";
    div.innerHTML = `
            <img src="${r.img}" class="review-img" alt="${r.name}">
            <div class="stars">★★★★★</div>
            <p class="review-text">"${r.text}"</p>
            <p class="review-author">${r.name}</p>
        `;
    sliderContainer.appendChild(div);
  });

  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let scrollPos = 0;

  nextBtn.addEventListener("click", () => {
    const cardWidth = document.querySelector(".review-card").offsetWidth + 20;
    const maxScroll = sliderContainer.scrollWidth - sliderContainer.clientWidth;
    if (scrollPos < maxScroll) {
      scrollPos += cardWidth;
      sliderContainer.style.transform = `translateX(-${scrollPos}px)`;
    }
  });

  prevBtn.addEventListener("click", () => {
    const cardWidth = document.querySelector(".review-card").offsetWidth + 20;
    if (scrollPos > 0) {
      scrollPos -= cardWidth;
      if (scrollPos < 0) scrollPos = 0;
      sliderContainer.style.transform = `translateX(-${scrollPos}px)`;
    }
  });
});
