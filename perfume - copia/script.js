
    // WhatsApp del negocio (código de país y solo números).
    const WHATSAPP_NUMBER = "51934141592";

    // Productos, presentaciones y precios vigentes.
    const products = [
    {
        id: 1,
        name: "Individuel Tonic",
        brand: "Montblanc",
        categories: ["Masculino"],
        description: "Una fragancia fresca y aromática con notas de piña, menta y lavanda, combinadas con especias y un fondo amaderado de sándalo, almizcle y vainilla.",
        image: "img/montblanc.jpeg",
        prices: {
            "5 ml": 20,
            "10 ml": 35
        }
    },
    {
        id: 2,
        name: "Bade'e Al Oud Honor & Glory",
        brand: "Lattafa",
        categories: ["Unisex"],
        description: "Una combinación dulce y cremosa de piña y crème brûlée, acompañada de especias cálidas y un fondo suave de vainilla y sándalo.",
        image: "img/badeelataffa.jpeg",
        prices: {
            "5 ml": 16,
            "10 ml": 28
        }
    },
    {
        id: 3,
        name: "Khamrah",
        brand: "Lattafa",
        categories: ["Unisex"],
        description: "Una fragancia cálida y envolvente con canela, nuez moscada y bergamota. Su corazón dulce de dátiles y praliné se mezcla con vainilla, ámbar y haba tonka.",
        image: "img/khamrahLataffa.jpeg",
        prices: {
            "5 ml": 18,
            "10 ml": 30
        }
    },
    {
        id: 4,
        name: "Khamrah Dukhan",
        brand: "Lattafa",
        categories: ["Masculino", "Unisex"],
        description: "Una fragancia intensa y ahumada que combina especias y mandarina con notas de incienso, tabaco y ámbar, sobre un fondo cálido de praliné y haba tonka.",
        image: "img/khamrah-dukhan.jpeg",
        prices: {
            "5 ml": 18,
            "10 ml": 30
        }
        
    },
    {
    id: 5,
    name: "Z9",
    brand: "Zakat",
    categories: ["Unisex"],
    description: "Una fragancia frutal y floral que combina grosella negra, lichi y mandarina con un corazón de peonía y jazmín. Su fondo de vainilla, praliné y almizcle aporta un toque dulce, cálido y elegante.",
    image: "img/z9.jpeg",
    prices: {
        "5 ml": 12,
        "10 ml": 20
    }
},
{
    id: 6,
    name: "Z20",
    brand: "Zakat",
    categories: ["Femenino"],
    description: "Una fragancia frutal y dulce que combina la frescura de la fresa y el limón con un fondo de cereza, creando un aroma juvenil, alegre y atractivo.",
    image: "img/z-20.jpeg",
    prices: {
        "5 ml": 12,
        "10 ml": 20
    }
},
{
    id: 7,
    name: "Z7",
    brand: "Zakat",
    categories: ["Masculino", "Unisex"],
    description: "Una fragancia floral gourmand que combina gardenia y caramelo con jazmín y clavel. Su fondo de sándalo, pachulí, ámbar y almizcle aporta calidez y dulzura.",
    image: "img/z-7.jpeg",
    prices: {
        "5 ml": 12,
        "10 ml": 20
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
        price: "S/ 49",
        image: "img/combos/combo1.jpeg"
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
        price: "S/ 49",
        image: "img/combos/combo2.jpeg"
      },
      {
        id: 3,
        name: "Combo 3 · Día y noche",
        description: "Combina la frescura amaderada de Individuel Tonic con el perfil cálido y dulce de Khamrah.",
        perfumes: [
          { name: "Montblanc Individuel Tonic", size: "10 ml" },
          { name: "Khamrah", size: "10 ml" }
        ],
        price: "S/ 58",
        image: "img/combos/combo3.jpeg"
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
        price: "S/ 82",
        image: "img/combos/combo4.jpeg"
      }
    ];

    const grid = document.getElementById("productGrid");
    const comboGrid = document.getElementById("comboGrid");
    const searchInput = document.getElementById("searchInput");
    const emptyState = document.getElementById("emptyState");
    const toast = document.getElementById("toast");
    let activeCategory = "Todos";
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

    function productCard(product) {
      const priceList = Object.entries(product.prices).map(([size, price]) => `<div class="size-option">${size}<strong>S/ ${price}</strong></div>`).join("");
      return `<article class="product-card" data-category="${product.categories.join(" ")}">
        <div class="product-photo"><img src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy"><span class="sample-tag">Premium</span></div>
        <div class="product-content">
          <div class="product-brand">${product.brand}</div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="sizes">${priceList}</div>
          <div class="product-order">
            <select id="size-${product.id}" aria-label="Seleccionar presentación para ${product.name}">
              ${Object.keys(product.prices).map(size => `<option value="${size}">${size}</option>`).join("")}
            </select>
            <button type="button" data-order="${product.id}">Consultar&nbsp; ↗</button>
          </div>
        </div>
      </article>`;
    }

    function renderProducts() {
      const query = searchInput.value.trim().toLowerCase();
      const filtered = products.filter(p => {
        const matchesCategory = activeCategory === "Todos" || p.categories.includes(activeCategory);
        const matchesSearch = `${p.name} ${p.brand} ${p.categories.join(" ")}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      });
      grid.innerHTML = filtered.map(productCard).join("");
      revealOnScroll(grid.querySelectorAll(".product-card"));
      emptyState.style.display = filtered.length ? "none" : "block";
      grid.querySelectorAll("[data-order]").forEach(button => {
        button.addEventListener("click", () => {
          const product = products.find(p => p.id === Number(button.dataset.order));
          const size = document.getElementById(`size-${product.id}`).value;
          const price = product.prices[size];
          sendWhatsApp(`Hola, quiero el decant de ${product.brand} ${product.name} en presentación de ${size} por S/ ${price}. ¿Está disponible?`);
        });
      });
    }

    function renderCombos() {
      comboGrid.innerHTML = combos.map(combo => `
        <article class="combo-card">
          <div class="combo-photo">
            <img src="${combo.image}" alt="${combo.name}" loading="lazy">
            <div class="combo-photo-placeholder" aria-hidden="true">Tu imagen aquí<span>Foto del combo</span></div>
          </div>
          <div class="combo-content">
            <div class="combo-label">Edición especial</div>
            <h3 class="combo-title">${combo.name}</h3>
            <p class="combo-desc">${combo.description}</p>
            <div class="combo-includes"><strong>Perfumes incluidos</strong><ul>${combo.perfumes.map(perfume => `<li>${perfume.name} · ${perfume.size}</li>`).join("")}</ul><div class="combo-price">${combo.price}</div></div>
            <button class="combo-order" type="button" data-combo-order="${combo.id}">Consultar combo&nbsp; ↗</button>
          </div>
        </article>`).join("");
      revealOnScroll(comboGrid.querySelectorAll(".combo-card"));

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

    searchInput.addEventListener("input", renderProducts);
    document.querySelectorAll(".filter").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        activeCategory = button.dataset.category;
        renderProducts();
      });
    });
    document.getElementById("contactButton").addEventListener("click", () => sendWhatsApp("Hola, YDA DECANTS. Quisiera información sobre su catálogo de perfumes."));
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
    revealOnScroll(document.querySelectorAll(".hero-copy, .trust-item, .section-head, .decants-copy, .decants-image, .decants-benefits div, .contact-band, .footer-inner"));
    document.getElementById("year").textContent = new Date().getFullYear();
    renderProducts();
    renderCombos();
  
