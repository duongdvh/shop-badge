const products = [
  { id: 'mug', name: 'Cốc gốm sớm mai', category: 'Gốm thủ công', price: 189000, art: 'art-mug', symbol: 'g' },
  { id: 'tote', name: 'Túi vải ngày xanh', category: 'Vải cotton tự nhiên', price: 249000, art: 'art-bag', symbol: '✳' },
  { id: 'lamp', name: 'Đèn bàn ánh dịu', category: 'Gỗ & ánh sáng', price: 690000, art: 'art-lamp', symbol: '✦' },
];

const STORAGE_KEY = 'shop-badge-cart-v1';
const productList = document.querySelector('#product-list');
const cartCounts = document.querySelectorAll('.cart-count');
const cartLink = document.querySelector('.cart-link');
const cartSummary = document.querySelector('#cart-summary');
const cartItems = document.querySelector('#cart-items');
const toast = document.querySelector('#toast');
let cart = readCart();
let toastTimer;

const formatPrice = (amount) => new Intl.NumberFormat('vi-VN').format(amount) + '₫';

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return new Map(products
      .filter(({ id }) => Number.isInteger(saved[id]) && saved[id] > 0)
      .map(({ id }) => [id, Math.min(saved[id], 99)]));
  } catch {
    return new Map();
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(cart)));
  } catch {
    showToast('Không thể lưu giỏ hàng trên thiết bị này');
  }
}

function renderProducts() {
  productList.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="product-art ${product.art}" aria-hidden="true"><span class="shape">${product.symbol}</span></div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.category}</p></div>
        <p class="product-price">${formatPrice(product.price)}</p>
      </div>
      <button class="add-button" type="button" data-product-id="${product.id}">Thêm vào giỏ</button>
    </article>
  `).join('');
}

function updateCart() {
  const quantity = [...cart.values()].reduce((total, count) => total + count, 0);
  const total = products.reduce((sum, product) => sum + product.price * (cart.get(product.id) || 0), 0);

  cartCounts.forEach((element) => { element.textContent = quantity; });
  cartLink.setAttribute('aria-label', `Giỏ hàng, số lượng ${quantity}`);
  cartSummary.textContent = quantity
    ? `${quantity} món trong giỏ · Tạm tính ${formatPrice(total)}.`
    : 'Giỏ hàng đang trống. Thêm một món bạn yêu thích nhé.';

  cartItems.innerHTML = products
    .filter(({ id }) => cart.has(id))
    .map((product) => {
      const count = cart.get(product.id);
      return `
        <div class="cart-item">
          <span class="cart-item-name">${product.name}<small>${formatPrice(product.price)} / món</small></span>
          <div class="quantity-control" aria-label="Số lượng ${product.name}">
            <button type="button" data-action="decrease" data-product-id="${product.id}" aria-label="Giảm ${product.name}">−</button>
            <span aria-live="polite">${count}</span>
            <button type="button" data-action="increase" data-product-id="${product.id}" aria-label="Tăng ${product.name}">+</button>
          </div>
          <button class="remove-item" type="button" data-action="remove" data-product-id="${product.id}">Xóa</button>
        </div>`;
    }).join('');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

productList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-product-id]');
  if (!button) return;
  const product = products.find(({ id }) => id === button.dataset.productId);
  if (!product) return;
  cart.set(product.id, Math.min((cart.get(product.id) || 0) + 1, 99));
  saveCart();
  updateCart();
  showToast(`Đã thêm ${product.name} vào giỏ`);
});

cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action][data-product-id]');
  if (!button) return;
  const { action, productId } = button.dataset;
  const count = cart.get(productId);
  if (!count) return;

  if (action === 'remove' || (action === 'decrease' && count === 1)) cart.delete(productId);
  else if (action === 'decrease') cart.set(productId, count - 1);
  else if (action === 'increase') cart.set(productId, Math.min(count + 1, 99));

  saveCart();
  updateCart();
});

renderProducts();
updateCart();
