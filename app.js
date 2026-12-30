(() => {
  "use strict";

  const PIX_DISCOUNT_RATE = 0.05;
  const WHATSAPP_NUMBER = "5561999990000";
  const STORAGE_KEY = "techstore_br_cart_v1";

  const CATEGORY_LABELS = {
    fones: "Fones de Ouvido",
    acessorios: "Acessórios",
    informatica: "Informática"
  };

  const PRODUCTS = [
    {
      id: "ts-anc-01",
      sku: "TSBR-FN-01",
      name: "Fone Over-Ear ANC Studio Pro",
      category: "fones",
      badge: "Mais vendido",
      price: 499.90,
      shortSpec: "Cancelamento ativo de ruído -42 dB, Bluetooth 5.3 multiponto e até 45h de bateria.",
      description:
        "Projetado para chamadas nítidas, trabalho focado e música com graves equilibrados. Conchas acolchoadas macias e dobradiças em alumínio escovado para uso prolongado.",
      image: "./assets/headphone-anc.jpg",
      specs: [
        "Cancelamento ativo de ruído híbrido (ANC) + modo ambiente",
        "Autonomia de até 45 horas (carga rápida USB-C: 10 min = 5h)",
        "Conexão Bluetooth 5.3 multiponto + entrada auxiliar P2",
        "Microfones integrados com redução de ruído para reuniões",
        "12 meses de garantia TechStore BR + Nota Fiscal"
      ]
    },
    {
      id: "ts-tws-02",
      sku: "TSBR-FN-02",
      name: "Fone TWS AirPulse Compact",
      category: "fones",
      badge: "Pronta entrega",
      price: 249.90,
      shortSpec: "Intra-auricular sem fio com estojo USB-C, proteção IPX5 e 30h totais de reprodução.",
      description:
        "Leve, discreto e pronto para o dia inteiro entre escritório, academia e deslocamentos. Emparelhamento instantâneo com Android, iOS e notebooks.",
      image: "./assets/earbuds-tws.jpg",
      specs: [
        "Até 7h nos fones + 23h extras no estojo compacto USB-C",
        "Resistência a suor e respingos (certificação IPX5)",
        "Modo baixa latência para vídeos e reuniões online",
        "Controles táteis precisos e 3 pares de ponteiras de silicone",
        "12 meses de garantia TechStore BR + Nota Fiscal"
      ]
    },
    {
      id: "ts-kbd-03",
      sku: "TSBR-IN-03",
      name: "Teclado Mecânico Compacto 75%",
      category: "informatica",
      badge: "Destaque",
      price: 429.90,
      shortSpec: "Tri-mode (Bluetooth, 2.4 GHz e USB-C), keycaps PBT e switches táteis silenciosos.",
      description:
        "Estrutura sólida em perfil compacto 75% que libera espaço na mesa sem abrir mão das setas e teclas de função. Compatível com Windows, macOS e Linux.",
      image: "./assets/keyboard-mech.jpg",
      specs: [
        "Conexão tri-mode: Bluetooth 5.1 (até 3 dispositivos), 2.4 GHz e cabo USB-C",
        "Keycaps em PBT double-shot de alta durabilidade",
        "Switches mecânicos táteis hot-swap lubrificados de fábrica",
        "Bateria interna de 4000 mAh recarregável via USB-C",
        "12 meses de garantia TechStore BR + Nota Fiscal"
      ]
    },
    {
      id: "ts-mse-04",
      sku: "TSBR-IN-04",
      name: "Mouse Ergonômico Wireless Pro",
      category: "informatica",
      badge: "Conforto",
      price: 219.90,
      shortSpec: "Scroll em alumínio usinado, sensor óptico 4000 DPI e alternância entre até 3 PCs.",
      description:
        "Ergonomia esculpida para longas jornadas de produtividade. Cliques suaves, rolagem metálica de alta precisão e bateria com semanas de autonomia.",
      image: "./assets/mouse-pro.jpg",
      specs: [
        "Roda de rolagem em alumínio usinado com modo livre e passo a passo",
        "Sensor óptico ajustável até 4000 DPI (funciona em diversas superfícies)",
        "Conexão Bluetooth + receptor USB 2.4 GHz para até 3 dispositivos",
        "Recarga rápida via USB-C (até 60 dias de uso por carga)",
        "12 meses de garantia TechStore BR + Nota Fiscal"
      ]
    },
    {
      id: "ts-hub-05",
      sku: "TSBR-AC-05",
      name: "Hub USB-C 8-em-1 Alumínio 4K",
      category: "acessorios",
      badge: "Essencial",
      price: 199.90,
      shortSpec: "HDMI 4K 60Hz, Power Delivery 100W, 2x USB 3.0 e leitor SD/microSD simultâneo.",
      description:
        "Expanda todas as conexões do seu notebook em segundos com carcaça em alumínio anodizado que auxilia na dissipação térmica e cabo trançado reforçado.",
      image: "./assets/usbc-hub.jpg",
      specs: [
        "Saída HDMI 4K a 60Hz para monitores externos e projetores",
        "Porta USB-C Power Delivery pass-through até 100W",
        "2 portas USB-A 3.0 (5 Gbps) + 1 porta USB-C de dados",
        "Leitores de cartão SD e microSD integrados",
        "Compatível com MacBook, Windows USB-C, iPad e tablets"
      ]
    },
    {
      id: "ts-ssd-06",
      sku: "TSBR-IN-06",
      name: "SSD Externo Portátil NVMe 1TB",
      category: "informatica",
      badge: "Alta velocidade",
      price: 549.90,
      shortSpec: "Transferência até 1050 MB/s via USB 3.2 Gen 2 em corpo de alumínio dissipador.",
      description:
        "Ideal para backups rápidos, edição de vídeo, bibliotecas de fotos e transporte seguro de arquivos pesados com resistência a impactos do dia a dia.",
      image: "./assets/ssd-nvme.jpg",
      specs: [
        "Capacidade de 1TB com velocidades de leitura até 1050 MB/s",
        "Interface USB-C 3.2 Gen 2 (10 Gbps) com cabo trançado incluso",
        "Chassi usinado em alumínio com aletas dissipadoras de calor",
        "Plug & Play em Windows, macOS, Linux, Android e consoles",
        "12 meses de garantia TechStore BR + Nota Fiscal"
      ]
    },
    {
      id: "ts-cam-07",
      sku: "TSBR-IN-07",
      name: "Webcam 4K Ultra HD Alumínio",
      category: "informatica",
      badge: "Home Office",
      price: 389.90,
      shortSpec: "Resolução 4K 30fps / 1080p 60fps, lente de vidro e microfone duplo embutido.",
      description:
        "Eleve o padrão das suas videochamadas e apresentações com nitidez superior, ajuste automático de luz e suporte articulado compatível com qualquer monitor.",
      image: "./assets/webcam-4k.jpg",
      specs: [
        "Sensor Ultra HD 4K (30fps) e Full HD 1080p (60fps) com autofoco",
        "Correção automática de baixa luminosidade (HDR)",
        "Microfone estéreo integrado com filtragem de ruído ambiente",
        "Clipe articulado com base emborrachada e rosca para tripé",
        "Plug & Play USB sem necessidade de drivers"
      ]
    },
    {
      id: "ts-gan-08",
      sku: "TSBR-AC-08",
      name: "Carregador GaN 65W + Cabo USB-C",
      category: "acessorios",
      badge: "Kit completo",
      price: 179.90,
      shortSpec: "Tecnologia GaN compacta com 2x USB-C + 1x USB-A e cabo trançado 100W incluso.",
      description:
        "Carregue notebook, smartphone e fone de ouvido simultaneamente usando uma única fonte compacta e segura, acompanhada de cabo USB-C trançado de 1,5m.",
      image: "./assets/charger-gan.jpg",
      specs: [
        "Potência total de 65W com tecnologia GaN (menor aquecimento)",
        "3 saídas inteligentes: 2x USB-C PD + 1x USB-A Quick Charge",
        "Acompanha cabo USB-C para USB-C trançado de 1,5m (suporta 100W)",
        "Proteção contra sobretensão, curto-circuito e superaquecimento",
        "Bivolt automático (100–240V) ideal para viagens"
      ]
    }
  ];

  // Application State
  const state = {
    category: "all",
    search: "",
    sort: "featured",
    paymentMethod: "pix", // "pix" | "card"
    cep: "",
    shipping: null, // { label, eta, cost, isDF, freeThreshold }
    cart: loadCart()
  };

  // DOM References
  const dom = {
    productGrid: document.getElementById("product-grid"),
    catalogEmpty: document.getElementById("catalog-empty"),
    catalogResultCount: document.getElementById("catalog-result-count"),
    categoryTabs: document.querySelectorAll(".category-tab"),
    sortSelect: document.getElementById("sort-select"),
    searchInput: document.getElementById("header-search-input"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),

    cartToggleBtn: document.getElementById("cart-toggle-btn"),
    cartCountBadge: document.getElementById("cart-count-badge"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    cartCloseBtn: document.getElementById("cart-close-btn"),
    cartSubtitle: document.getElementById("cart-drawer-subtitle"),
    cartItemsContainer: document.getElementById("cart-items-container"),
    cartFooter: document.getElementById("cart-footer"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartDiscountRow: document.getElementById("cart-discount-row"),
    cartDiscount: document.getElementById("cart-discount"),
    cartShipping: document.getElementById("cart-shipping"),
    cartTotal: document.getElementById("cart-total"),
    cartInstallmentNote: document.getElementById("cart-installment-note"),
    payOptionPix: document.getElementById("pay-option-pix"),
    payOptionCard: document.getElementById("pay-option-card"),
    checkoutPrimaryBtn: document.getElementById("checkout-primary-btn"),
    checkoutWhatsappBtn: document.getElementById("checkout-whatsapp-btn"),
    checkoutBox: document.getElementById("checkout-box"),
    checkoutBoxContent: document.getElementById("checkout-box-content"),

    heroCepForm: document.getElementById("hero-cep-form"),
    heroCepInput: document.getElementById("hero-cep-input"),
    heroCepResult: document.getElementById("hero-cep-result"),
    cartCepForm: document.getElementById("cart-cep-form"),
    cartCepInput: document.getElementById("cart-cep-input"),
    cartCepStatus: document.getElementById("cart-cep-status"),

    productModal: document.getElementById("product-modal"),
    productModalContent: document.getElementById("modal-product-content"),
    productModalClose: document.getElementById("modal-close-btn"),

    whatsappModal: document.getElementById("whatsapp-modal"),
    whatsappModalClose: document.getElementById("whatsapp-modal-close"),
    waTextarea: document.getElementById("wa-message-textarea"),
    waCopyBtn: document.getElementById("wa-copy-btn"),
    waOpenLink: document.getElementById("wa-open-link"),

    heroWhatsappCta: document.getElementById("hero-whatsapp-cta"),
    supportWhatsappBtn: document.getElementById("support-whatsapp-btn"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNav: document.getElementById("mobile-nav"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  // Formatters
  function formatBRL(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function getPixPrice(price) {
    const discount = Math.round(price * PIX_DISCOUNT_RATE * 100) / 100;
    return Math.round((price - discount) * 100) / 100;
  }

  function formatCep(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    if (digits.length > 5) {
      return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    }
    return digits;
  }

  function calculateShippingByCep(cepStr, subtotal) {
    const digits = cepStr.replace(/\D/g, "");
    if (digits.length !== 8) {
      return { error: "Informe um CEP válido com 8 dígitos (ex: 70040-010)." };
    }

    const prefix2 = parseInt(digits.slice(0, 2), 10);
    const prefix1 = parseInt(digits.slice(0, 1), 10);

    // Brasília / Distrito Federal (70xxx - 73xxx)
    if (prefix2 >= 70 && prefix2 <= 73) {
      const freeThreshold = 250;
      const isFree = subtotal >= freeThreshold;
      return {
        cep: formatCep(digits),
        isDF: true,
        label: "Entrega Expressa Brasília (DF)",
        eta: "Hoje ou próximo dia útil",
        freeThreshold,
        cost: isFree ? 0 : 14.90
      };
    }

    // Sudeste / Centro-Oeste
    if (prefix1 <= 3 || prefix1 === 7) {
      const freeThreshold = 350;
      const isFree = subtotal >= freeThreshold;
      return {
        cep: formatCep(digits),
        isDF: false,
        label: "Envio Nacional (SEDEX / Transportadora)",
        eta: "2 a 4 dias úteis",
        freeThreshold,
        cost: isFree ? 0 : 24.90
      };
    }

    // Sul / Nordeste
    if (prefix1 === 4 || prefix1 === 5 || prefix1 === 8 || prefix1 === 9) {
      const freeThreshold = 350;
      const isFree = subtotal >= freeThreshold;
      return {
        cep: formatCep(digits),
        isDF: false,
        label: "Envio Nacional com Rastreio",
        eta: "4 a 6 dias úteis",
        freeThreshold,
        cost: isFree ? 0 : 29.90
      };
    }

    // Norte
    const freeThreshold = 400;
    const isFree = subtotal >= freeThreshold;
    return {
      cep: formatCep(digits),
      isDF: false,
      label: "Envio Nacional com Rastreio",
      eta: "5 a 8 dias úteis",
      freeThreshold,
      cost: isFree ? 0 : 34.90
    };
  }

  // Persistence
  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter(
        (item) =>
          item &&
          typeof item.id === "string" &&
          typeof item.qty === "number" &&
          item.qty > 0 &&
          PRODUCTS.some((p) => p.id === item.id)
      );
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  // Toast helper
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  // Catalog Filtering & Rendering
  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    let items = PRODUCTS.filter((product) => {
      const matchesCat = state.category === "all" || product.category === state.category;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${product.name} ${product.shortSpec} ${CATEGORY_LABELS[product.category]} ${product.sku}`.toLowerCase();
      return haystack.includes(query);
    });

    if (state.sort === "price-asc") {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      items = [...items].sort((a, b) => b.price - a.price);
    }

    return items;
  }

  function renderCatalog() {
    const products = getFilteredProducts();
    dom.catalogResultCount.textContent = `${products.length} ${products.length === 1 ? "produto" : "produtos"}`;

    if (products.length === 0) {
      dom.productGrid.innerHTML = "";
      dom.catalogEmpty.hidden = false;
      return;
    }

    dom.catalogEmpty.hidden = true;
    dom.productGrid.innerHTML = products
      .map((product) => {
        const pixPrice = getPixPrice(product.price);
        const installment = product.price / 10;

        return `
          <article class="product-card" data-product-id="${product.id}">
            <button type="button" class="product-card__media" data-action="quick-view" data-id="${product.id}" aria-label="Ver detalhes de ${product.name}">
              <img src="${product.image}" alt="${product.name}" width="900" height="900" loading="lazy">
              <span class="product-card__tag">${product.badge}</span>
            </button>
            <div class="product-card__body">
              <span class="product-card__category">${CATEGORY_LABELS[product.category]}</span>
              <h3 class="product-card__title">
                <button type="button" data-action="quick-view" data-id="${product.id}">${product.name}</button>
              </h3>
              <p class="product-card__spec">${product.shortSpec}</p>
              <div class="product-card__pricing">
                <div class="price-pix">
                  <span class="price-pix__value">${formatBRL(pixPrice)}</span>
                  <span class="price-pix__badge">no Pix</span>
                </div>
                <p class="price-card-note">ou ${formatBRL(product.price)} em até 10x de ${formatBRL(installment)} s/ juros</p>
              </div>
              <div class="product-card__actions">
                <button type="button" class="btn btn--primary btn--sm" data-action="add-cart" data-id="${product.id}">
                  + Adicionar
                </button>
                <button type="button" class="btn btn--ghost btn--sm" data-action="quick-view" data-id="${product.id}">
                  Detalhes
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function setCategory(category) {
    state.category = category;
    dom.categoryTabs.forEach((tab) => {
      const isActive = tab.dataset.category === category;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    renderCatalog();
  }

  // Product Quick-View Modal
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const pixPrice = getPixPrice(product.price);
    const installment = product.price / 10;

    dom.productModalContent.innerHTML = `
      <div class="modal-product__media">
        <img src="${product.image}" alt="${product.name}" width="900" height="900">
      </div>
      <div>
        <p class="modal-product__sku">${CATEGORY_LABELS[product.category]} &bull; SKU ${product.sku}</p>
        <h3 class="modal-product__title" id="modal-product-title">${product.name}</h3>
        <p class="modal-product__desc">${product.description}</p>

        <div class="modal-product__pricing">
          <div class="price-pix">
            <span class="price-pix__value">${formatBRL(pixPrice)}</span>
            <span class="price-pix__badge">5% OFF no Pix</span>
          </div>
          <p class="price-card-note">
            No cartão: ${formatBRL(product.price)} em até 10x de ${formatBRL(installment)} sem juros
          </p>
        </div>

        <ul class="modal-product__specs">
          ${product.specs.map((spec) => `<li>${spec}</li>`).join("")}
        </ul>

        <div class="modal-product__actions">
          <button type="button" class="btn btn--primary btn--full" id="modal-add-btn" data-id="${product.id}">
            Adicionar à sacola
          </button>
          <button type="button" class="btn btn--whatsapp btn--full" id="modal-wa-btn" data-id="${product.id}">
            Tirar dúvida deste item no WhatsApp
          </button>
        </div>
      </div>
    `;

    dom.productModal.hidden = false;
    document.body.style.overflow = "hidden";

    document.getElementById("modal-add-btn").addEventListener("click", () => {
      addToCart(product.id);
      closeProductModal();
      openCart();
    });

    document.getElementById("modal-wa-btn").addEventListener("click", () => {
      closeProductModal();
      openWhatsAppModal(
        `Olá, TechStore BR! Gostaria de tirar uma dúvida sobre o produto:\n\n• ${product.name} (${product.sku})\n• Preço no Pix: ${formatBRL(pixPrice)}\n\nVocês têm pronta entrega?`
      );
    });
  }

  function closeProductModal() {
    dom.productModal.hidden = true;
    if (!dom.cartDrawer.classList.contains("is-open") && dom.whatsappModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  // WhatsApp Modal
  function updateWhatsAppHref() {
    const encoded = encodeURIComponent(dom.waTextarea.value.trim());
    dom.waOpenLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }

  function openWhatsAppModal(defaultMessage) {
    dom.waTextarea.value = defaultMessage;
    updateWhatsAppHref();
    dom.whatsappModal.hidden = false;
    document.body.style.overflow = "hidden";
    dom.waTextarea.focus();
  }

  function closeWhatsAppModal() {
    dom.whatsappModal.hidden = true;
    if (!dom.cartDrawer.classList.contains("is-open") && dom.productModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  // Cart Operations
  function getCartSubtotal() {
    return state.cart.reduce((sum, entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      return sum + (product ? product.price * entry.qty : 0);
    }, 0);
  }

  function getTotalItemCount() {
    return state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  }

  function addToCart(productId) {
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, qty: 1 });
    }
    saveCart();
    dom.checkoutBox.hidden = true;
    renderCart();
    const product = PRODUCTS.find((p) => p.id === productId);
    showToast(`${product ? product.name : "Produto"} adicionado à sacola`);
  }

  function updateCartQty(productId, delta) {
    const entry = state.cart.find((item) => item.id === productId);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      state.cart = state.cart.filter((item) => item.id !== productId);
    }
    saveCart();
    dom.checkoutBox.hidden = true;
    renderCart();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveCart();
    dom.checkoutBox.hidden = true;
    renderCart();
  }

  function renderCart() {
    const totalCount = getTotalItemCount();
    dom.cartCountBadge.textContent = String(totalCount);
    dom.cartSubtitle.textContent = `${totalCount} ${totalCount === 1 ? "item selecionado" : "itens selecionados"}`;

    if (state.cart.length === 0) {
      dom.cartFooter.hidden = true;
      dom.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <h3>Sua sacola está vazia</h3>
          <p>Adicione fones de ouvido, acessórios ou equipamentos de informática para simular Pix, cartão e frete.</p>
          <button type="button" class="btn btn--secondary btn--sm" id="cart-browse-btn">Ver catálogo</button>
        </div>
      `;
      const browseBtn = document.getElementById("cart-browse-btn");
      if (browseBtn) {
        browseBtn.addEventListener("click", () => {
          closeCart();
          document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
        });
      }
      return;
    }

    dom.cartFooter.hidden = false;
    dom.cartItemsContainer.innerHTML = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return "";
        const lineTotal = product.price * entry.qty;
        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${product.name}" class="cart-item__img" width="64" height="64">
            <div>
              <div class="cart-item__top">
                <p class="cart-item__name">${product.name}</p>
                <button type="button" class="cart-item__remove" data-cart-action="remove" data-id="${product.id}" aria-label="Remover ${product.name}">
                  Remover
                </button>
              </div>
              <div class="cart-item__bottom">
                <div class="qty-control">
                  <button type="button" data-cart-action="dec" data-id="${product.id}" aria-label="Diminuir quantidade">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-action="inc" data-id="${product.id}" aria-label="Aumentar quantidade">+</button>
                </div>
                <span class="cart-item__price">${formatBRL(lineTotal)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Recalculate shipping if CEP already entered
    const subtotal = getCartSubtotal();
    if (state.cep) {
      const calc = calculateShippingByCep(state.cep, subtotal);
      state.shipping = calc.error ? null : calc;
    }

    const isPix = state.paymentMethod === "pix";
    const discount = isPix ? Math.round(subtotal * PIX_DISCOUNT_RATE * 100) / 100 : 0;
    const shippingCost = state.shipping ? state.shipping.cost : 0;
    const grandTotal = subtotal - discount + shippingCost;

    dom.cartSubtotal.textContent = formatBRL(subtotal);
    dom.cartDiscountRow.hidden = !isPix;
    dom.cartDiscount.textContent = `- ${formatBRL(discount)}`;

    if (state.shipping) {
      dom.cartShipping.textContent = shippingCost === 0 ? "Grátis" : formatBRL(shippingCost);
      dom.cartCepStatus.textContent = `${state.shipping.label} (${state.shipping.cep}) — ${state.shipping.eta}`;
    } else {
      dom.cartShipping.textContent = "A calcular";
      dom.cartCepStatus.textContent = "";
    }

    dom.cartTotal.textContent = formatBRL(grandTotal);

    if (isPix) {
      dom.cartInstallmentNote.textContent = "Aprovação instantânea via Pix (5% OFF aplicado)";
      dom.checkoutPrimaryBtn.textContent = "Gerar código Pix (Simulação)";
    } else {
      const installment = grandTotal / 10;
      dom.cartInstallmentNote.textContent = `Em até 10x de ${formatBRL(installment)} sem juros no cartão`;
      dom.checkoutPrimaryBtn.textContent = "Simular pagamento no Cartão";
    }
  }

  function openCart() {
    dom.cartBackdrop.hidden = false;
    dom.cartDrawer.classList.add("is-open");
    dom.cartDrawer.setAttribute("aria-hidden", "false");
    dom.cartToggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    dom.cartDrawer.classList.remove("is-open");
    dom.cartDrawer.setAttribute("aria-hidden", "true");
    dom.cartToggleBtn.setAttribute("aria-expanded", "false");
    dom.cartBackdrop.hidden = true;
    if (dom.productModal.hidden && dom.whatsappModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function buildOrderWhatsAppText() {
    const subtotal = getCartSubtotal();
    const isPix = state.paymentMethod === "pix";
    const discount = isPix ? Math.round(subtotal * PIX_DISCOUNT_RATE * 100) / 100 : 0;
    const shippingCost = state.shipping ? state.shipping.cost : 0;
    const grandTotal = subtotal - discount + shippingCost;

    const lines = state.cart.map((entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      return `• ${entry.qty}x ${p.name} (${formatBRL(p.price * entry.qty)})`;
    });

    const payLabel = isPix
      ? `Pix com 5% OFF (${formatBRL(grandTotal)})`
      : `Cartão de Crédito — até 10x de ${formatBRL(grandTotal / 10)} s/ juros`;

    const shipLabel = state.shipping
      ? `${state.shipping.label} — CEP ${state.shipping.cep} (${shippingCost === 0 ? "Grátis" : formatBRL(shippingCost)})`
      : "A combinar com a equipe";

    return [
      "Olá, TechStore BR! Gostaria de finalizar meu pedido:",
      "",
      ...lines,
      "",
      `Pagamento: ${payLabel}`,
      `Entrega: ${shipLabel}`,
      `Total estimado: ${formatBRL(grandTotal)}`,
      "",
      "Pode confirmar a disponibilidade e os próximos passos?"
    ].join("\n");
  }

  function renderSimulatedCheckout() {
    const subtotal = getCartSubtotal();
    const isPix = state.paymentMethod === "pix";
    const discount = isPix ? Math.round(subtotal * PIX_DISCOUNT_RATE * 100) / 100 : 0;
    const shippingCost = state.shipping ? state.shipping.cost : 0;
    const total = subtotal - discount + shippingCost;
    const orderRef = `TSBR-${String(Math.floor(100000 + Math.random() * 900000))}`;

    if (isPix) {
      const mockPixCode = `00020126580014BR.GOV.BCB.PIX0136techstorebr-brasilia-df-demo5204000053039865406${total.toFixed(2)}5802BR5912TECHSTORE BR6008BRASILIA62140510${orderRef}6304A1B2`;
      dom.checkoutBoxContent.innerHTML = `
        <strong>Pix Copia e Cola — Pedido ${orderRef}</strong>
        <p style="margin:4px 0 0;color:#4A5260;">Valor com 5% OFF: <strong>${formatBRL(total)}</strong> (demonstração)</p>
        <code class="checkout-box__code" id="pix-code-text">${mockPixCode}</code>
        <button type="button" class="btn btn--secondary btn--sm btn--full" id="copy-pix-btn">Copiar código Pix</button>
      `;
      dom.checkoutBox.hidden = false;
      document.getElementById("copy-pix-btn").addEventListener("click", () => {
        copyText(mockPixCode, "Código Pix copiado (simulação)");
      });
    } else {
      dom.checkoutBoxContent.innerHTML = `
        <strong>Simulação no Cartão — Pedido ${orderRef}</strong>
        <p style="margin:6px 0 0;color:#4A5260;">
          Total: <strong>${formatBRL(total)}</strong> em até <strong>10x de ${formatBRL(total / 10)}</strong> sem juros (Visa, Mastercard, Elo).
        </p>
        <p style="margin:6px 0 0;color:#4A5260;">
          Clique em <em>Finalizar pedido no WhatsApp</em> abaixo para receber o link seguro de pagamento da TechStore BR.
        </p>
      `;
      dom.checkoutBox.hidden = false;
    }
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      showToast("Selecione e copie o texto manualmente.");
    }
  }

  // Event Bindings
  function bindEvents() {
    // Category tabs
    dom.categoryTabs.forEach((tab) => {
      tab.addEventListener("click", () => setCategory(tab.dataset.category));
    });

    // Header / Footer category shortcut links
    document.querySelectorAll("[data-nav-category]").forEach((link) => {
      link.addEventListener("click", () => {
        setCategory(link.dataset.navCategory);
        dom.mobileNav.hidden = true;
        dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Search & Sort
    dom.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    dom.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    dom.resetFiltersBtn.addEventListener("click", () => {
      state.search = "";
      state.sort = "featured";
      dom.searchInput.value = "";
      dom.sortSelect.value = "featured";
      setCategory("all");
    });

    // Product grid delegation
    dom.productGrid.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const { action, id } = target.dataset;
      if (action === "quick-view") {
        openProductModal(id);
      } else if (action === "add-cart") {
        addToCart(id);
      }
    });

    // Cart Drawer controls
    dom.cartToggleBtn.addEventListener("click", openCart);
    dom.cartCloseBtn.addEventListener("click", closeCart);
    dom.cartBackdrop.addEventListener("click", closeCart);

    dom.cartItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cart-action]");
      if (!btn) return;
      const { cartAction, id } = btn.dataset;
      if (cartAction === "inc") updateCartQty(id, 1);
      if (cartAction === "dec") updateCartQty(id, -1);
      if (cartAction === "remove") removeFromCart(id);
    });

    // Payment method toggle
    [dom.payOptionPix, dom.payOptionCard].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.paymentMethod = btn.dataset.payment;
        dom.payOptionPix.classList.toggle("is-selected", state.paymentMethod === "pix");
        dom.payOptionPix.setAttribute("aria-pressed", String(state.paymentMethod === "pix"));
        dom.payOptionCard.classList.toggle("is-selected", state.paymentMethod === "card");
        dom.payOptionCard.setAttribute("aria-pressed", String(state.paymentMethod === "card"));
        dom.checkoutBox.hidden = true;
        renderCart();
      });
    });

    dom.checkoutPrimaryBtn.addEventListener("click", renderSimulatedCheckout);
    dom.checkoutWhatsappBtn.addEventListener("click", () => {
      closeCart();
      openWhatsAppModal(buildOrderWhatsAppText());
    });

    // CEP input formatting & calculation (Hero)
    dom.heroCepInput.addEventListener("input", (e) => {
      e.target.value = formatCep(e.target.value);
    });

    dom.heroCepForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const res = calculateShippingByCep(dom.heroCepInput.value, Math.max(getCartSubtotal(), 0));
      if (res.error) {
        dom.heroCepResult.innerHTML = `<span class="cep-result__error">${res.error}</span>`;
        return;
      }
      state.cep = res.cep;
      state.shipping = res;
      dom.cartCepInput.value = res.cep;
      renderCart();

      const costText = res.cost === 0 ? "Frete Grátis" : `${formatBRL(res.cost)} (grátis acima de ${formatBRL(res.freeThreshold)})`;
      dom.heroCepResult.innerHTML = `
        <span class="cep-result__badge">${res.isDF ? "Brasília / DF Express" : "Envio Nacional"}</span><br>
        <strong>${res.label}</strong> &bull; ${res.eta} &bull; ${costText}
      `;
    });

    // CEP input formatting & calculation (Cart)
    dom.cartCepInput.addEventListener("input", (e) => {
      e.target.value = formatCep(e.target.value);
    });

    dom.cartCepForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const res = calculateShippingByCep(dom.cartCepInput.value, getCartSubtotal());
      if (res.error) {
        dom.cartCepStatus.textContent = res.error;
        dom.cartCepStatus.style.color = "#B42318";
        return;
      }
      dom.cartCepStatus.style.color = "";
      state.cep = res.cep;
      state.shipping = res;
      dom.heroCepInput.value = res.cep;
      renderCart();
      showToast(`Frete atualizado para CEP ${res.cep}`);
    });

    // Modals close & WhatsApp actions
    dom.productModalClose.addEventListener("click", closeProductModal);
    dom.productModal.addEventListener("click", (e) => {
      if (e.target === dom.productModal) closeProductModal();
    });

    dom.whatsappModalClose.addEventListener("click", closeWhatsAppModal);
    dom.whatsappModal.addEventListener("click", (e) => {
      if (e.target === dom.whatsappModal) closeWhatsAppModal();
    });

    dom.waTextarea.addEventListener("input", updateWhatsAppHref);
    dom.waCopyBtn.addEventListener("click", () => {
      copyText(dom.waTextarea.value, "Mensagem copiada para a área de transferência");
    });

    const openGeneralWhatsApp = () => {
      openWhatsAppModal(
        "Olá, TechStore BR! Vi o catálogo online e gostaria de atendimento sobre fones de ouvido, acessórios ou equipamentos de informática."
      );
    };

    dom.heroWhatsappCta.addEventListener("click", openGeneralWhatsApp);
    dom.supportWhatsappBtn.addEventListener("click", openGeneralWhatsApp);

    // Mobile menu
    dom.mobileMenuBtn.addEventListener("click", () => {
      const willOpen = dom.mobileNav.hidden;
      dom.mobileNav.hidden = !willOpen;
      dom.mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    // ESC key handler
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!dom.productModal.hidden) closeProductModal();
      else if (!dom.whatsappModal.hidden) closeWhatsAppModal();
      else if (dom.cartDrawer.classList.contains("is-open")) closeCart();
    });
  }

  // Initialize
  function init() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    renderCatalog();
    renderCart();
    bindEvents();
  }

  init();
})();
