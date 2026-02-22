const PRODUCTS = [
  {
    id: 1,
    title: 'ZERO Core Eşofman Altı',
    category: 'esofman',
    price: 1299,
    description: 'Yüksek gramaj kumaş, modern kesim, günlük kullanım için premium konfor.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'ZERO Signature Tişört',
    category: 'tisort',
    price: 649,
    description: 'Yumuşak dokulu %100 pamuk yapı ve net siyah-beyaz detaylar.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'ZERO Compression Üst',
    category: 'compression',
    price: 899,
    description: 'Vücuda uyumlu esnek yapı, antrenman sırasında destekleyici hissiyat.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'ZERO Street Hoodie',
    category: 'esofman',
    price: 1499,
    description: 'Oversize kalıp, şık siyah görünüm ve güçlü duruş.',
    image: 'https://images.unsplash.com/photo-1556821840-3a9fbc2a2d5c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    title: 'ZERO Daily Tişört Oversize',
    category: 'tisort',
    price: 729,
    description: 'Şehir stiline uyumlu oversize form ve yüksek nefes alabilirlik.',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f37f4b84?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    title: 'ZERO Compression Tayt',
    category: 'compression',
    price: 999,
    description: 'Antrenman performansı için sıkı destek ve ter transferi sağlayan kumaş.',
    image: 'https://images.unsplash.com/photo-1506629905607-bb5f6a7f749f?auto=format&fit=crop&w=800&q=80'
  }
];

const state = {
  category: 'all',
  search: '',
  cart: []
};

const productGrid = document.getElementById('product-grid');
const resultInfo = document.getElementById('result-info');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartDrawer = document.getElementById('cart-drawer');

function formatTl(value) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value);
}

function filteredProducts() {
  return PRODUCTS.filter((product) => {
    const byCategory = state.category === 'all' || product.category === state.category;
    const q = state.search.trim().toLowerCase();
    const bySearch = !q || `${product.title} ${product.description}`.toLowerCase().includes(q);
    return byCategory && bySearch;
  });
}

function renderProducts() {
  const list = filteredProducts();
  resultInfo.textContent = `${list.length} ürün`;

  if (!list.length) {
    productGrid.innerHTML = '<p>Aradığınız kritere uygun ürün bulunamadı.</p>';
    return;
  }

  productGrid.innerHTML = list.map((product) => `
    <article class="product">
      <img src="${product.image}" alt="${product.title}" loading="lazy" />
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <div class="product-row">
        <span class="price">${formatTl(product.price)}</span>
        <button class="add-btn" data-id="${product.id}">Sepete Ekle</button>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  cartCount.textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);

  if (!state.cart.length) {
    cartItems.innerHTML = '<p>Sepetiniz boş.</p>';
    cartTotal.textContent = formatTl(0);
    return;
  }

  cartItems.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <strong>${item.title}</strong>
      <p>${item.qty} adet × ${formatTl(item.price)}</p>
    </div>
  `).join('');

  const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  cartTotal.textContent = formatTl(total);
}

function addToCart(productId) {
  const product = PRODUCTS.find((item) => item.id === Number(productId));
  if (!product) return;

  const found = state.cart.find((item) => item.id === product.id);
  if (found) {
    found.qty += 1;
  } else {
    state.cart.push({ id: product.id, title: product.title, price: product.price, qty: 1 });
  }

  renderCart();
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    state.category = chip.dataset.category;
    renderProducts();
  });
});

document.getElementById('search').addEventListener('input', (event) => {
  state.search = event.target.value;
  renderProducts();
});

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.add-btn');
  if (!button) return;
  addToCart(button.dataset.id);
});

document.getElementById('cart-toggle').addEventListener('click', () => {
  cartDrawer.classList.add('is-open');
  cartDrawer.setAttribute('aria-hidden', 'false');
});

document.getElementById('close-cart').addEventListener('click', () => {
  cartDrawer.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
});

document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();
renderCart();
