const state = { category: 'all', search: '', cart: [] };

const productGrid = document.getElementById('product-grid');
const resultInfo = document.getElementById('result-info');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartDrawer = document.getElementById('cart-drawer');
const shopierLink = document.getElementById('shopier-link');

let products = [];

function formatTl(value) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: (window.zeroWearConfig && window.zeroWearConfig.currency) || 'TRY',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

async function loadProducts() {
  const query = new URLSearchParams();
  if (state.search) query.set('search', state.search);
  if (state.category) query.set('category', state.category);

  const url = `${window.zeroWearConfig.apiBase}/products?${query.toString()}`;
  const response = await fetch(url);
  products = await response.json();
  renderProducts();
}

async function loadShopierLink() {
  try {
    const response = await fetch(`${window.zeroWearConfig.apiBase}/shopier-link`, { method: 'POST' });
    const data = await response.json();
    shopierLink.href = data.checkoutUrl || window.zeroWearConfig.shopierCheckoutUrl;
  } catch (error) {
    shopierLink.href = window.zeroWearConfig.shopierCheckoutUrl;
  }
}

function renderProducts() {
  resultInfo.textContent = `${products.length} ürün`;
  if (!products.length) {
    productGrid.innerHTML = '<p>Aradığınız kritere uygun ürün bulunamadı.</p>';
    return;
  }

  productGrid.innerHTML = products.map((product) => `
    <article class="product">
      <img src="${product.image || 'https://via.placeholder.com/600x600?text=ZERO'}" alt="${product.title}" loading="lazy" />
      <h3>${product.title}</h3>
      <p>${product.description || ''}</p>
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

  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = formatTl(total);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return;

  const inCart = state.cart.find((item) => item.id === product.id);
  if (inCart) {
    inCart.qty += 1;
  } else {
    state.cart.push({ id: product.id, title: product.title, price: Number(product.price || 0), qty: 1 });
  }

  renderCart();
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', async () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    state.category = chip.dataset.category;
    await loadProducts();
  });
});

document.getElementById('search').addEventListener('input', async (event) => {
  state.search = event.target.value.trim();
  await loadProducts();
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

loadProducts();
loadShopierLink();
renderCart();
