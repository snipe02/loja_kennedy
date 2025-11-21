// Dados dos produtos
const products = {
    municao: [
        {
            id: 1,
            title: "Slug águia Forma 219.3",           
            basePrice: 55.00,
            images: [
                "chub1.jpeg",
                "chub2.jpeg",
                ""
            ],
            hasWeightInput: true,
            units: ["Unidade 200", "Unidade 250"]
        },
        {
            id: 2,
            title: "Slug águia Forma 216.5",
            basePrice: 55.00,
            images: [
                "chub1.jpeg",
                "chub2.jpeg",
                ""
            ],
            hasWeightInput: true,
            units: ["Unidade 200", "Unidade 250"]
        },
        {
            id: 3,
            title: "Slug águia Forma 217.0",
            basePrice: 55.00,
            images: [
                "chub1.jpeg",
                "chub2.jpeg",
                "k"
            ],
            hasWeightInput: true,
            units: ["Unidade 200", "Unidade 250"]
        },
        {
            id: 4,
            title: "Slug águia Forma 218.5",
            basePrice: 55.00,
            images: [
                "chub1.jpeg",
                "chub2.jpeg",
                
            ],
            hasWeightInput: true,
            units: ["Unidade 200", "Unidade 250"]
        }
    ],
    estativa: [
        {
            id: 5,
            title: "Câmera de Trilha",
            basePrice: 300.00,
            images: [
                "camera.jpeg",
                "camera2.jpeg",
                
            ],
            hasWeightInput: false,
            units: ["Unidade"]
        },
        {
            id: 6,
            title: "Estativa Profissional",
            basePrice: 500.00,
            images: [
                "est1.jpeg",
                "esta2.jpeg",
                "est3.jpeg"
            ],
            hasWeightInput: false,
            units: ["Unidade"]
        }
    ]
};

// Estrutura de preços baseada no peso e unidade
const priceByWeightAndUnit = {
    "Unidade 200": {
        15: { price: 55.00, units: 250 },
        16: { price: 55.00, units: 250 },
        17: { price: 55.00, units: 250 },
        18: { price: 55.00, units: 250 },
        19: { price: 55.00, units: 250 },
        20: { price: 55.00, units: 250 },
        21: { price: 55.00, units: 250 },
        22: { price: 55.00, units: 250 },
        23: { price: 55.00, units: 250 },
        24: { price: 55.00, units: 250 },
        25: { price: 60.00, units: 200 },
        26: { price: 70.00, units: 200 },
        27: { price: 70.00, units: 200 },
        28: { price: 70.00, units: 200 },
        29: { price: 70.00, units: 200 },
        30: { price: 70.00, units: 200 },
        31: { price: 70.00, units: 200 },
        32: { price: 70.00, units: 200 },
        33: { price: 70.00, units: 200 },
        34: { price: 70.00, units: 200 },
        35: { price: 70.00, units: 200 },
        36: { price: 70.00, units: 200 },
        37: { price: 70.00, units: 200 },
        38: { price: 70.00, units: 200 },
        39: { price: 70.00, units: 200 },
        40: { price: 70.00, units: 200 }
    },
    "Unidade 250": {
        15: { price: 55.00, units: 250 },
        16: { price: 55.00, units: 250 },
        17: { price: 55.00, units: 250 },
        18: { price: 55.00, units: 250 },
        19: { price: 55.00, units: 250 },
        20: { price: 55.00, units: 250 },
        21: { price: 55.00, units: 250 },
        22: { price: 55.00, units: 250 },
        23: { price: 55.00, units: 250 },
        24: { price: 55.00, units: 250 },
        25: { price: 60.00, units: 250 },
        26: { price: 70.00, units: 250 },
        27: { price: 70.00, units: 250 },
        28: { price: 70.00, units: 250 },
        29: { price: 70.00, units: 250 },
        30: { price: 70.00, units: 250 },
        31: { price: 70.00, units: 250 },
        32: { price: 70.00, units: 250 },
        33: { price: 70.00, units: 250 },
        34: { price: 70.00, units: 250 },
        35: { price: 70.00, units: 250 },
        36: { price: 70.00, units: 250 },
        37: { price: 70.00, units: 250 },
        38: { price: 70.00, units: 250 },
        39: { price: 70.00, units: 250 },
        40: { price: 70.00, units: 250 }
    }
};

// Estado do carrinho
let cart = [];
let currentStore = 'municao';
let carouselStates = {};

// Elementos DOM
const productsGrid = document.getElementById('productsGrid');
const storeButtons = document.querySelectorAll('.store-btn');
const cartIcon = document.getElementById('cartIcon');
const cartBadge = document.getElementById('cartBadge');
const cartOverlay = document.getElementById('cartOverlay');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const totalAmount = document.getElementById('totalAmount');
const sendWhatsapp = document.getElementById('sendWhatsapp');
const storeNotification = document.getElementById('storeNotification');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.getElementById('closeModal');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    renderProducts(currentStore);
    setupEventListeners();
    updateCartBadge();
    
    // Prevenir zoom em elementos de entrada em dispositivos móveis
    document.addEventListener('touchstart', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') {
            e.target.style.fontSize = '16px';
        }
    });
});

// Criar partículas animadas
function createParticles() {
    const container = document.getElementById('particlesContainer');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Tamanho aleatório
        const size = Math.random() * 20 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Posição inicial aleatória
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Atraso aleatório para animação
        particle.style.animationDelay = `${Math.random() * 15}s`;
        
        container.appendChild(particle);
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Alternar entre lojas
    storeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const store = this.getAttribute('data-store');
            switchStore(store);
        });
    });

    // Abrir/fechar carrinho
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartPanel);
    cartOverlay.addEventListener('click', closeCartPanel);
    
    // Modal de imagem
    closeModal.addEventListener('click', closeImageModal);
    imageModal.addEventListener('click', function(e) {
        if (e.target === imageModal) {
            closeImageModal();
        }
    });
    
    // Prevenir zoom no modal
    imageModal.addEventListener('touchmove', function(e) {
        if (e.target === imageModal || e.target === modalImage) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Alternar entre lojas
function switchStore(store) {
    currentStore = store;
    
    // Atualizar botões ativos
    storeButtons.forEach(button => {
        if (button.getAttribute('data-store') === store) {
            button.classList.remove('bg-transparent');
            button.classList.add('bg-blue-500');
        } else {
            button.classList.remove('bg-blue-500');
            button.classList.add('bg-transparent');
        }
    });
    
    // Renderizar produtos da loja selecionada
    renderProducts(store);
    
    // Mostrar notificação
    showNotification(`Loja ${store === 'municao' ? 'Munição SLUG' : 'Estativa'} carregada`);
}

// Calcular preço baseado no peso e unidade
function calculatePrice(productId, weight, unit) {
    // Para produtos sem input de peso (estativas), retornar preço base
    if (!weight) {
        const product = Object.values(products).flat().find(p => p.id === productId);
        return product ? product.basePrice : 0;
    }
    
    // Para produtos com input de peso (munições)
    let calculatedPrice = 0;
    
    // Calcular preço baseado no peso e unidade usando a nova estrutura
    if (weight && unit) {
        const weightValue = parseInt(weight);
        
        // Verificar se o peso está na faixa válida
        if (weightValue >= 15 && weightValue <= 40) {
            const priceInfo = priceByWeightAndUnit[unit];
            if (priceInfo && priceInfo[weightValue]) {
                calculatedPrice = priceInfo[weightValue].price;
            }
        }
    }
    
    // Arredondar para 2 casas decimais
    calculatedPrice = Math.round(calculatedPrice * 100) / 100;
    return calculatedPrice;
}

// Atualizar informações exibidas no produto
function updateProductInfo(productCard, productId, weight) {
    const weightInput = productCard.querySelector('.weight-input');
    const selectedUnit = productCard.querySelector('.unit-option.selected');
    const priceElement = productCard.querySelector('.product-price');
    const unitsInfoElement = productCard.querySelector('.units-info');
    
    let weightValue = '';
    let unit = '';
    
    if (weightInput) {
        weightValue = weightInput.value.trim();
    } else if (weight) {
        weightValue = weight;
    }
    
    if (selectedUnit) {
        unit = selectedUnit.getAttribute('data-unit');
    }
    
    const calculatedPrice = calculatePrice(productId, weightValue, unit);
    
    // Atualizar preço
    priceElement.textContent = `R$ ${calculatedPrice.toFixed(2)}`;
    
    // Atualizar informações de unidades
    if (unitsInfoElement && weightValue && unit) {
        const weightValueNum = parseInt(weightValue);
        if (weightValueNum >= 15 && weightValueNum <= 40) {
            const priceInfo = priceByWeightAndUnit[unit];
            if (priceInfo && priceInfo[weightValueNum]) {
                unitsInfoElement.textContent = `Produz ${priceInfo[weightValueNum].units} unidades`;
                unitsInfoElement.classList.remove('text-red-500');
                unitsInfoElement.classList.add('text-green-600');
            }
        } else {
            unitsInfoElement.textContent = 'Peso fora da faixa';
            unitsInfoElement.classList.remove('text-green-600');
            unitsInfoElement.classList.add('text-red-500');
        }
    }
}

// Inicializar carrossel para um produto
function initCarousel(productId, images) {
    carouselStates[productId] = {
        currentIndex: 0,
        totalSlides: images.length
    };
}

// Navegar para um slide específico
function goToSlide(productId, slideIndex) {
    const state = carouselStates[productId];
    if (!state) return;
    
    state.currentIndex = slideIndex;
    
    const track = document.querySelector(`.carousel-track[data-product-id="${productId}"]`);
    const dots = document.querySelectorAll(`.carousel-dot[data-product-id="${productId}"]`);
    
    if (track) {
        track.style.transform = `translateX(-${slideIndex * 100}%)`;
    }
    
    dots.forEach((dot, index) => {
        if (index === slideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Próximo slide
function nextSlide(productId) {
    const state = carouselStates[productId];
    if (!state) return;
    
    const nextIndex = (state.currentIndex + 1) % state.totalSlides;
    goToSlide(productId, nextIndex);
}

// Slide anterior
function prevSlide(productId) {
    const state = carouselStates[productId];
    if (!state) return;
    
    const prevIndex = (state.currentIndex - 1 + state.totalSlides) % state.totalSlides;
    goToSlide(productId, prevIndex);
}

// Abrir imagem em modal
function openImageModal(imageSrc) {
    if (!imageSrc) return;
    
    modalImage.src = imageSrc;
    imageModal.classList.add('active');
    
    // Impedir rolagem da página quando o modal estiver aberto
    document.body.style.overflow = 'hidden';
    
    // Prevenir zoom no modal
    document.addEventListener('touchmove', preventZoom, { passive: false });
}

// Prevenir zoom no modal
function preventZoom(e) {
    if (imageModal.classList.contains('active')) {
        e.preventDefault();
    }
}

// Fechar modal de imagem
function closeImageModal() {
    imageModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Remover o listener que previne zoom
    document.removeEventListener('touchmove', preventZoom);
}

// Renderizar produtos
function renderProducts(store) {
    productsGrid.innerHTML = '';
    
    const storeProducts = products[store] || [];
    
    storeProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-white rounded-xl p-4 md:p-6 shadow-lg flex flex-col h-full border border-gray-200';
        productCard.dataset.productId = product.id;
        
        // Inicializar carrossel para este produto
        initCarousel(product.id, product.images);
        
        let productHTML = `
            <div class="product-image mb-4">
                <div class="carousel-container">
                    <div class="carousel-track" data-product-id="${product.id}">
        `;
        
        // Adicionar slides do carrossel
        product.images.forEach((image, index) => {
            if (image) {
                productHTML += `
                    <div class="carousel-slide">
                        <img src="${image}" alt="${product.title} - Imagem ${index + 1}" class="carousel-image" data-image-src="${image}">
                    </div>
                `;
            } else {
                productHTML += `
                    <div class="carousel-slide">
                        <div class="placeholder-image">
                            <i class="fas fa-image"></i>
                            <span>Imagem ${index + 1}</span>
                        </div>
                    </div>
                `;
            }
        });
        
        productHTML += `
                    </div>
                    <button class="carousel-btn carousel-prev" data-product-id="${product.id}">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="carousel-btn carousel-next" data-product-id="${product.id}">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                    <div class="carousel-dots">
        `;
        
        // Adicionar dots de navegação
        product.images.forEach((_, index) => {
            const activeClass = index === 0 ? 'active' : '';
            productHTML += `
                <div class="carousel-dot ${activeClass}" data-product-id="${product.id}" data-index="${index}"></div>
            `;
        });
        
        productHTML += `
                    </div>
                </div>
            </div>
            <h3 class="product-title text-base md:text-xl font-bold text-gray-800 text-center mb-3 leading-tight">${product.title}</h3>
            <div class="product-price text-xl md:text-3xl font-bold text-black text-center mb-4">R$ ${product.basePrice.toFixed(2)}</div>
        `;
        
        // Adicionar controles de peso se necessário
        if (product.hasWeightInput) {
            productHTML += `
                <div class="weight-selector mb-4">
                    <p class="weight-label font-semibold text-black text-center mb-2 text-sm md:text-base">Peso (gramas)</p>
                    <div class="weight-controls flex justify-center items-center gap-2 md:gap-3 mb-2 md:mb-3">
                        <button class="weight-btn decrease-weight w-7 h-7 md:w-10 md:h-10 border-2 border-blue-500 bg-white rounded-full text-blue-500 font-bold cursor-pointer transition-all duration-300 flex items-center justify-center hover:bg-blue-500 hover:text-white text-xs md:text-base">-</button>
                        <div class="weight-input-container flex items-center gap-1 md:gap-2">
                            <input type="number" class="weight-input w-12 md:w-20 p-1 md:p-3 border-2 border-gray-300 rounded-lg text-center font-semibold text-sm md:text-base text-black" value="20" min="15" max="40">
                            <span class="weight-unit font-semibold text-black text-sm md:text-base">g</span>
                        </div>
                        <button class="weight-btn increase-weight w-7 h-7 md:w-10 md:h-10 border-2 border-blue-500 bg-white rounded-full text-blue-500 font-bold cursor-pointer transition-all duration-300 flex items-center justify-center hover:bg-blue-500 hover:text-white text-xs md:text-base">+</button>
                    </div>
                    <div class="weight-range text-center text-black text-xs md:text-sm mb-1 md:mb-2">Faixa: 15g a 40g</div>
                    <div class="units-info text-center text-green-600 font-semibold mb-2 md:mb-3 text-xs md:text-base">Produz 250 unidades</div>
                </div>
            `;
        }
        
        // Adicionar seletor de unidades
        productHTML += `
            <div class="unit-selector mt-2">
                <p class="unit-label font-semibold text-black text-center mb-2 text-sm md:text-base">Unidade</p>
                <div class="unit-options flex gap-1 md:gap-3 justify-center flex-wrap">
        `;
        
        product.units.forEach((unit, index) => {
            const isSelected = index === 0 ? 'selected' : '';
            productHTML += `
                    <div class="unit-option ${isSelected} py-1 md:py-2 px-2 md:px-4 border-2 border-gray-300 rounded-lg cursor-pointer transition-all duration-300 font-semibold text-center text-xs md:text-base ${isSelected ? 'border-green-600 bg-green-600 text-white' : 'bg-white text-black hover:border-blue-500'}" data-unit="${unit}">${unit}</div>
            `;
        });
        
        productHTML += `
                </div>
            </div>
            <button class="add-to-cart mt-4 w-full py-2 md:py-4 bg-gradient-to-r from-green-500 to-green-600 text-white border-none rounded-lg text-sm md:text-lg font-bold cursor-pointer transition-all duration-300 uppercase tracking-wider hover:shadow-md hover:-translate-y-0.5 btn-pulse flex items-center justify-center gap-1 md:gap-2" data-product-id="${product.id}">
                <i class="fas fa-cart-plus text-xs md:text-base"></i>
                <span class="text-xs md:text-base">Adicionar</span>
            </button>
        `;
        
        productCard.innerHTML = productHTML;
        productsGrid.appendChild(productCard);
        
        // Adicionar event listeners para este produto
        setupProductEventListeners(productCard, product.id);
    });
}

// Configurar event listeners para um produto
function setupProductEventListeners(productCard, productId) {
    // Controles de peso
    const decreaseBtn = productCard.querySelector('.decrease-weight');
    const increaseBtn = productCard.querySelector('.increase-weight');
    const weightInput = productCard.querySelector('.weight-input');
    
    if (decreaseBtn && increaseBtn && weightInput) {
        decreaseBtn.addEventListener('click', () => {
            let value = parseInt(weightInput.value) || 20;
            if (value > 15) {
                weightInput.value = value - 1;
                updateProductInfo(productCard, productId);
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            let value = parseInt(weightInput.value) || 20;
            if (value < 40) {
                weightInput.value = value + 1;
                updateProductInfo(productCard, productId);
            }
        });
        
        weightInput.addEventListener('input', () => {
            let value = parseInt(weightInput.value) || 20;
            if (value < 15) weightInput.value = 15;
            if (value > 40) weightInput.value = 40;
            updateProductInfo(productCard, productId);
        });
        
        weightInput.addEventListener('change', () => {
            let value = parseInt(weightInput.value) || 20;
            if (value < 15) weightInput.value = 15;
            if (value > 40) weightInput.value = 40;
            updateProductInfo(productCard, productId);
        });
    }
    
    // Seletor de unidades
    const unitOptions = productCard.querySelectorAll('.unit-option');
    unitOptions.forEach(option => {
        option.addEventListener('click', () => {
            unitOptions.forEach(opt => {
                opt.classList.remove('selected', 'border-green-600', 'bg-green-600', 'text-white');
                opt.classList.add('border-gray-300', 'bg-white', 'text-black');
            });
            option.classList.add('selected', 'border-green-600', 'bg-green-600', 'text-white');
            option.classList.remove('border-gray-300', 'bg-white', 'text-black');
            updateProductInfo(productCard, productId);
        });
    });
    
    // Botão adicionar ao carrinho
    const addToCartBtn = productCard.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', () => {
        addToCart(productId, productCard);
    });
    
    // Controles do carrossel
    const prevBtn = productCard.querySelector('.carousel-prev');
    const nextBtn = productCard.querySelector('.carousel-next');
    const dots = productCard.querySelectorAll('.carousel-dot');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide(productId);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide(productId);
        });
    }
    
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            goToSlide(productId, index);
        });
    });
    
    // Event listeners para abrir imagem em modal
    const carouselImages = productCard.querySelectorAll('.carousel-image');
    carouselImages.forEach(img => {
        img.addEventListener('click', () => {
            const imageSrc = img.getAttribute('data-image-src') || img.src;
            openImageModal(imageSrc);
        });
        
        // Prevenir zoom na imagem
        img.addEventListener('touchstart', function(e) {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });
        
        img.addEventListener('touchmove', function(e) {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });
    });
}

// Adicionar produto ao carrinho
function addToCart(productId, productCard) {
    const product = Object.values(products).flat().find(p => p.id === productId);
    if (!product) return;
    
    let weight = null;
    let unit = null;
    
    if (product.hasWeightInput) {
        const weightInput = productCard.querySelector('.weight-input');
        weight = weightInput ? weightInput.value : null;
        
        const selectedUnit = productCard.querySelector('.unit-option.selected');
        unit = selectedUnit ? selectedUnit.getAttribute('data-unit') : null;
    }
    
    const price = calculatePrice(productId, weight, unit);
    
    // Verificar se o produto já está no carrinho
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && 
        item.weight === weight && 
        item.unit === unit
    );
    
    if (existingItemIndex !== -1) {
        // Incrementar quantidade
        cart[existingItemIndex].quantity += 1;
    } else {
        // Adicionar novo item
        cart.push({
            id: productId,
            title: product.title,
            weight: weight,
            unit: unit,
            price: price,
            quantity: 1
        });
    }
    
    updateCartBadge();
    updateCartDisplay();
    showNotification('Produto adicionado ao carrinho!');
    
    // Animar badge do carrinho
    cartBadge.classList.add('animate-ping');
    setTimeout(() => {
        cartBadge.classList.remove('animate-ping');
    }, 500);
}

// Atualizar badge do carrinho
function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        cartBadge.textContent = totalItems;
        cartBadge.style.display = 'flex';
    } else {
        cartBadge.style.display = 'none';
    }
}

// Abrir carrinho
function openCart() {
    cartOverlay.classList.remove('opacity-0', 'invisible');
    cartOverlay.classList.add('opacity-100', 'visible');
    cartPanel.classList.remove('translate-x-full');
    cartPanel.classList.add('translate-x-0');
    updateCartDisplay();
}

// Fechar carrinho
function closeCartPanel() {
    cartOverlay.classList.remove('opacity-100', 'visible');
    cartOverlay.classList.add('opacity-0', 'invisible');
    cartPanel.classList.remove('translate-x-0');
    cartPanel.classList.add('translate-x-full');
}

// Atualizar exibição do carrinho
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = cartItemsContainer.querySelector('.empty-cart');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'flex';
        cartTotal.classList.add('hidden');
        sendWhatsapp.classList.add('hidden');
    } else {
        emptyCart.style.display = 'none';
        cartTotal.classList.remove('hidden');
        sendWhatsapp.classList.remove('hidden');
        
        // Limpar itens existentes
        const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
        existingItems.forEach(item => item.remove());
        
        // Adicionar itens do carrinho
        let total = 0;
        
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            cartItem.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${item.title}</div>
                </div>
                <div class="item-details">
                    <div class="item-detail">
                        <span class="detail-label">Quantidade:</span>
                        <span class="detail-value">${item.quantity}</span>
                    </div>
                    ${item.weight ? `
                    <div class="item-detail">
                        <span class="detail-label">Peso:</span>
                        <span class="detail-value">${item.weight}g</span>
                    </div>
                    ` : ''}
                    ${item.unit ? `
                    <div class="item-detail">
                        <span class="detail-label">Unidade:</span>
                        <span class="detail-value">${item.unit}</span>
                    </div>
                    ` : ''}
                    <div class="item-detail">
                        <span class="detail-label">Preço unitário:</span>
                        <span class="detail-value">R$ ${item.price.toFixed(2)}</span>
                    </div>
                </div>
                <div class="item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-quantity" data-index="${index}">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button class="quantity-btn increase-quantity" data-index="${index}">+</button>
                    </div>
                    <button class="remove-item" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Atualizar total
        totalAmount.textContent = total.toFixed(2);
        
        // Adicionar event listeners para os controles de quantidade
        const decreaseButtons = cartItemsContainer.querySelectorAll('.decrease-quantity');
        const increaseButtons = cartItemsContainer.querySelectorAll('.increase-quantity');
        const removeButtons = cartItemsContainer.querySelectorAll('.remove-item');
        
        decreaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                    updateCartDisplay();
                    updateCartBadge();
                }
            });
        });
        
        increaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                cart[index].quantity += 1;
                updateCartDisplay();
                updateCartBadge();
            });
        });
        
        removeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                cart.splice(index, 1);
                updateCartDisplay();
                updateCartBadge();
                showNotification('Item removido do carrinho');
            });
        });
    }
}

// Mostrar notificação
function showNotification(message) {
    storeNotification.textContent = message;
    storeNotification.classList.remove('hidden');
    
    setTimeout(() => {
        storeNotification.classList.add('hidden');
    }, 3000);
}

// Configurar botão do WhatsApp
sendWhatsapp.addEventListener('click', function() {
    if (cart.length === 0) return;
    
    let message = "Olá, gostaria de fazer um pedido:\n\n";
    
    cart.forEach(item => {
        let description = item.title;
        if (item.weight) description += ` - ${item.weight}g`;
        if (item.unit) description += ` - ${item.unit}`;
        
        message += `• ${description} - Quantidade: ${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\nTotal: R$ ${total.toFixed(2)}`;
    
    const phoneNumber = "558681902185";
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
});