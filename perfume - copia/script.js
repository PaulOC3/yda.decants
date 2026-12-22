
    // WhatsApp del negocio (código de país y solo números).
    const WHATSAPP_NUMBER = "51934141592";

    // Productos, presentaciones y precios vigentes.
    const products = [
    {
        id: 1,
        name: "Individuel Tonic",
        brand: "Montblanc",
        categories: ["Masculino"],
        profile: ["Fresco", "Aromático", "Amaderado"],
        description: "Una fragancia fresca y aromática con notas de piña, menta y lavanda, combinadas con especias y un fondo amaderado de sándalo, almizcle y vainilla.",
        image: "img/montblanc.jpeg",
        prices: {
            "5 ml": 18,
            "10 ml": 28
        }
    },
    {
        id: 2,
        name: "Bade'e Al Oud Honor & Glory",
        brand: "Lattafa",
        categories: ["Masculino", "Unisex"],
        profile: ["Dulce", "Cremoso", "Especiado"],
        description: "Una combinación dulce y cremosa de piña y crème brûlée, acompañada de especias cálidas y un fondo suave de vainilla y sándalo.",
        image: "img/badeelataffa.jpeg",
        prices: {
            "5 ml": 18,
            "10 ml": 28
        }
    },
    {
        id: 3,
        name: "Khamrah",
        brand: "Lattafa",
        categories: ["Masculino", "Unisex"],
        profile: ["Dulce", "Especiado", "Cálido"],
        description: "Una fragancia cálida y envolvente con canela, nuez moscada y bergamota. Su corazón dulce de dátiles y praliné se mezcla con vainilla, ámbar y haba tonka.",
        image: "img/khamrahLataffa.jpeg",
        prices: {
            "5 ml": 18,
            "10 ml": 28
        }
    },
    {
        id: 4,
        name: "Khamrah Dukhan",
        brand: "Lattafa",
        categories: ["Masculino", "Unisex"],
        profile: ["Ahumado", "Especiado", "Intenso"],
        description: "Una fragancia intensa y ahumada que combina especias y mandarina con notas de incienso, tabaco y ámbar, sobre un fondo cálido de praliné y haba tonka.",
        image: "img/khamrah-dukhan.jpeg",
        prices: {
            "5 ml": 18,
            "10 ml": 28
        }
        
    },
    {
    id: 5,
    name: "Z9",
    brand: "Zakat",
    categories: ["Femenino", "Unisex"],
    profile: ["Frutal", "Floral", "Dulce"],
    description: "Una fragancia frutal y floral que combina grosella negra, lichi y mandarina con un corazón de peonía y jazmín. Su fondo de vainilla, praliné y almizcle aporta un toque dulce, cálido y elegante.",
    image: "img/z9.jpeg",
    prices: {
        "5 ml": 18,
        "10 ml": 28
    }
},
{
    id: 6,
    name: "Z6",
    brand: "Zakat",
    categories: ["Masculino", "Unisex"],
    profile: ["Cítrico", "Aromático", "Amaderado"],
    description: "Una fragancia aromática y amaderada que abre con bergamota y cilantro. Su corazón combina manzana, jazmín, flor de azahar y vainilla, sobre un fondo cálido de ámbar, haba tonka y maderas.",
    image: "img/z-20.jpeg",
    prices: {
        "5 ml": 18,
        "10 ml": 28
    }
},
{
    id: 7,
    name: "Z7",
    brand: "Zakat",
    categories: ["Masculino", "Unisex"],
    profile: ["Floral", "Dulce", "Cálido"],
    description: "Una fragancia floral gourmand que combina gardenia y caramelo con jazmín y clavel. Su fondo de sándalo, pachulí, ámbar y almizcle aporta calidez y dulzura.",
    image: "img/z-7.jpeg",
    prices: {
        "5 ml": 18,
        "10 ml": 28
    }
}
];

    // Combos publicados en las imágenes del negocio.
    const combos = [
      {
        id: 1,
        name: "Combo 1 · Triple experiencia",
        description: "Tres estilos para alternar: frescura aromática, dulzor especiado y un toque cremoso y frutal.",
        perfumes: [
          { name: "Montblanc Individuel Tonic", size: "5 ml" },
          { name: "Khamrah", size: "5 ml" },
          { name: "Bade'e Al Oud Honor & Glory", size: "5 ml" }
        ],
        price: "S/ 45",
        image: "img/combos/combo1.webp"
      },
      {
        id: 2,
        name: "Combo 2 · Poder árabe",
        description: "Un recorrido por aromas árabes: Khamrah dulce y especiado, Dukhan ahumado y Honor & Glory cremoso.",
        perfumes: [
          { name: "Khamrah", size: "5 ml" },
          { name: "Khamrah Dukhan", size: "5 ml" },
          { name: "Bade'e Al Oud Honor & Glory", size: "5 ml" }
        ],
        price: "S/ 45",
        image: "img/combos/combo2.webp"
      },
      {
        id: 3,
        name: "Combo 3 · Día y noche",
        description: "Combina la frescura amaderada de Individuel Tonic con el perfil cálido y dulce de Khamrah.",
        perfumes: [
          { name: "Montblanc Individuel Tonic", size: "10 ml" },
          { name: "Khamrah", size: "10 ml" }
        ],
        price: "S/ 50",
        image: "img/combos/combo3.webp"
      },
      {
        id: 4,
        name: "Combo 4 · Colección exclusiva",
        description: "Tres personalidades para tu colección: especiada y dulce, fresca y amaderada, y profunda con un matiz ahumado.",
        perfumes: [
          { name: "Khamrah", size: "10 ml" },
          { name: "Montblanc Individuel Tonic", size: "10 ml" },
          { name: "Khamrah Dukhan", size: "10 ml" }
        ],
        price: "S/ 75",
        image: "img/combos/combo4.webp"
      }
    ];

    const grid = document.getElementById("productGrid");
    const comboGrid = document.getElementById("comboGrid");
    const searchInput = document.getElementById("searchInput");
    const emptyState = document.getElementById("emptyState");
    const toast = document.getElementById("toast");
    const photoLightbox = document.getElementById("photoLightbox");
    const lightboxImage = photoLightbox.querySelector("img");
    let lightboxReturnFocus = null;
    let lightboxScrollPosition = { x: 0, y: 0 };
    let activeCategory = "Todos";
    let activeProfiles = [];
    let toastTimer;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealObserver = !prefersReducedMotion && "IntersectionObserver" in window
      ? new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" })
      : null;

    function revealOnScroll(elements) {
      elements.forEach(element => {
        element.classList.add("reveal-on-scroll");
        if (revealObserver) revealObserver.observe(element);
        else element.classList.add("is-visible");
      });
    }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 3800);
    }

    function bindPhotoLightboxes(container) {
      container.querySelectorAll(".product-photo").forEach(photo => {
        const openPhoto = () => {
          const image = photo.querySelector("img");
          if (!image || image.hidden) return;
          lightboxScrollPosition = { x: window.scrollX, y: window.scrollY };
          lightboxReturnFocus = photo;
          photo.focus({ preventScroll: true });
          lightboxImage.src = image.currentSrc || image.src;
          lightboxImage.alt = image.alt;
          photoLightbox.showModal();
          photoLightbox.querySelector(".lightbox-close").focus({ preventScroll: true });
        };
        photo.addEventListener("click", openPhoto);
        photo.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPhoto();
          }
        });
      });
    }

    function productCard(product) {
      const sizes = Object.entries(product.prices);
      const initialSize = sizes[0][0];
      const initialPrice = sizes[0][1];
      const sizeOptions = sizes.map(([size, price], index) => `<button class="size-choice${index === 0 ? " is-selected" : ""}" type="button" data-size="${size}" aria-pressed="${index === 0}"><span>${size}</span><strong>S/ ${price}</strong></button>`).join("");
      return `<article class="product-card" data-category="${product.categories.join(" ")}">
        <div class="product-photo" role="button" tabindex="0" aria-label="Ampliar foto de ${product.brand} ${product.name}"><img src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy"><span class="sample-tag">Premium</span><span class="photo-zoom-hint" aria-hidden="true">Ampliar ↗</span></div>
        <div class="product-content">
          <div class="product-brand">${product.brand}</div>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-accords" aria-label="Perfil aromático">${product.profile.map(note => `<span>${note}</span>`).join("")}</div>
          <p class="product-desc">${product.description}</p>
          <div class="size-picker" role="group" aria-label="Elegir tamaño para ${product.brand} ${product.name}">${sizeOptions}</div>
          <div class="product-order"><button type="button" data-order="${product.id}" data-size="${initialSize}">Pedir ${initialSize} · S/ ${initialPrice} <span aria-hidden="true">↗</span></button></div>
          <p class="delivery-note">Envío nacional por Shalom · pagas al recoger en agencia</p>
        </div>
      </article>`;
    }

    function renderProducts() {
      const query = searchInput.value.trim().toLowerCase();
      const filtered = products.filter(p => {
        const matchesCategory = activeCategory === "Todos" || p.categories.includes(activeCategory);
        const matchesSearch = `${p.name} ${p.brand} ${p.categories.join(" ")} ${p.profile.join(" ")}`.toLowerCase().includes(query);
        const matchesProfile = !activeProfiles.length || activeProfiles.some(profile => p.profile.includes(profile));
        return matchesCategory && matchesSearch && matchesProfile;
      });
      grid.innerHTML = filtered.map(productCard).join("");
      revealOnScroll(grid.querySelectorAll(".product-card"));
      emptyState.style.display = filtered.length ? "none" : "block";
      bindPhotoLightboxes(grid);
      grid.querySelectorAll(".size-choice").forEach(sizeButton => {
        sizeButton.addEventListener("click", () => {
          const card = sizeButton.closest(".product-card");
          const product = products.find(item => item.id === Number(card.querySelector("[data-order]").dataset.order));
          card.querySelectorAll(".size-choice").forEach(option => {
            const selected = option === sizeButton;
            option.classList.toggle("is-selected", selected);
            option.setAttribute("aria-pressed", String(selected));
          });
          const size = sizeButton.dataset.size;
          const orderButton = card.querySelector("[data-order]");
          orderButton.dataset.size = size;
          orderButton.innerHTML = `Pedir ${size} · S/ ${product.prices[size]} <span aria-hidden="true">↗</span>`;
        });
      });
      grid.querySelectorAll("[data-order]").forEach(button => {
        button.addEventListener("click", () => {
          const product = products.find(p => p.id === Number(button.dataset.order));
          const size = button.dataset.size;
          const price = product.prices[size];
          sendWhatsApp(`Hola, quiero el decant de ${product.brand} ${product.name} en presentación de ${size} por S/ ${price}. ¿Está disponible?`);
        });
      });
    }

    function renderCombos() {
      comboGrid.innerHTML = combos.map(combo => {
        const [comboNumber, comboTitle] = combo.name.split("·").map(part => part.trim());
        const sizeLabel = `${combo.perfumes.length} perfumes de ${combo.perfumes[0].size}`;
        return `
        <article class="combo-card">
          <div class="combo-photo${combo.perfumes.length >= 3 ? " combo-photo--triple" : ""}">
            <img src="${combo.image}" alt="${combo.name}" loading="lazy">
            <div class="combo-photo-placeholder" aria-hidden="true">Tu imagen aquí<span>Foto del combo</span></div>
          </div>
          ${combo.id === 3 ? '<span class="combo-popular">★ Más popular</span>' : ""}
          <div class="combo-content">
            <div class="combo-label">${comboNumber}</div>
            <h3 class="combo-title">${comboTitle}</h3>
            <p class="combo-desc">${sizeLabel}</p>
            <ul class="combo-perfume-list" aria-label="Perfumes incluidos">${combo.perfumes.map(perfume => `<li>${perfume.name}</li>`).join("")}</ul>
            <div class="combo-price">${combo.price}</div>
            <button class="combo-order" type="button" data-combo-order="${combo.id}">Consultar combo&nbsp; →</button>
          </div>
        </article>`;
      }).join("");
      revealOnScroll(comboGrid.querySelectorAll(".combo-card"));
      bindPhotoLightboxes(comboGrid);

      comboGrid.querySelectorAll(".combo-photo img").forEach(image => {
        image.addEventListener("load", () => {
          image.nextElementSibling.hidden = true;
        });
        image.addEventListener("error", () => {
          image.hidden = true;
        });
      });

      comboGrid.querySelectorAll("[data-combo-order]").forEach(button => {
        button.addEventListener("click", () => {
          const combo = combos.find(item => item.id === Number(button.dataset.comboOrder));
          const included = combo.perfumes.map(perfume => `${perfume.name} de ${perfume.size}`).join(", ");
          sendWhatsApp(`Hola, quiero el combo especial ${combo.name}: ${included}. Precio del combo: ${combo.price}.`);
        });
      });
    }

    function sendWhatsApp(message) {
      if (!WHATSAPP_NUMBER) {
        showToast("Configura el número de WhatsApp del negocio en script.js para activar las consultas.");
        return;
      }
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }

    searchInput.addEventListener("input", () => {
      activeProfiles = [];
      renderProducts();
    });
    document.querySelectorAll(".filter").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        activeCategory = button.dataset.category;
        activeProfiles = [];
        if (activeCategory === "Todos") searchInput.value = "";
        renderProducts();
      });
    });
    document.querySelectorAll("[data-occasion-profiles]").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
        document.querySelector('.filter[data-category="Todos"]').classList.add("active");
        activeCategory = "Todos";
        activeProfiles = button.dataset.occasionProfiles.split(",").map(profile => profile.trim());
        searchInput.value = "";
        renderProducts();
        grid.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      });
    });
    photoLightbox.querySelector(".lightbox-close").addEventListener("click", () => photoLightbox.close());
    photoLightbox.addEventListener("click", event => {
      if (event.target === photoLightbox) photoLightbox.close();
    });
    photoLightbox.addEventListener("close", () => {
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";
      const returnFocus = lightboxReturnFocus;
      const scrollPosition = lightboxScrollPosition;
      lightboxReturnFocus = null;
      requestAnimationFrame(() => {
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
        window.scrollTo(scrollPosition.x, scrollPosition.y);
        root.style.scrollBehavior = previousScrollBehavior;
      });
    });
    document.getElementById("contacto").addEventListener("click", () => sendWhatsApp("Hola, YDA DECANTS. Quisiera información sobre su catálogo de perfumes."));
    document.getElementById("headerWhatsApp").addEventListener("click", event => {
      event.preventDefault();
      sendWhatsApp("Hola, YDA DECANTS. Quisiera hacer un pedido y recibir información sobre los perfumes disponibles.");
    });
    document.getElementById("menuToggle").addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      const open = nav.classList.toggle("open");
      document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
      document.getElementById("mainNav").classList.remove("open");
      document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
    }));
    revealOnScroll(document.querySelectorAll(".hero-copy, .trust-item, .section-head, .scent-discovery, .decants-copy, .decants-image, .decants-benefits div, .footer-inner"));
    document.getElementById("year").textContent = new Date().getFullYear();
    renderProducts();
    renderCombos();
  

