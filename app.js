const products = [
  { id: 'mug', name: 'Cốc gốm sớm mai', category: 'Gốm thủ công', price: 189000, art: 'art-mug', symbol: 'g' },
  { id: 'tote', name: 'Túi vải ngày xanh', category: 'Vải cotton tự nhiên', price: 249000, art: 'art-bag', symbol: '✳' },
  { id: 'lamp', name: 'Đèn bàn ánh dịu', category: 'Gỗ & ánh sáng', price: 690000, art: 'art-lamp', symbol: '✦' },
];

const productList = document.querySelector('#product-list');
const cartCounts = document.querySelectorAll('.cart-count');
const cartLink = document.querySelector('.cart-link');
const cartSummary = document.querySelector('#cart-summary');
const toast = document.querySelector('#toast');
const cart = new Map();
let toastTimer;

const formatPrice = (amount) => new Intl.NumberFormat('vi-VN').format(amount) + '₫';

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
    ? `${quantity} món trong giỏ · Tạm tính ${formatPrice(total)}. Giỏ hàng của bạn đã được cập nhật.`
    : 'Giỏ hàng đang trống. Thêm một món bạn yêu thích nhé.';
}

function showToast(productName) {
  toast.textContent = `Đã thêm ${productName} vào giỏ`;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

productList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-product-id]');
  if (!button) return;
  const product = products.find(({ id }) => id === button.dataset.productId);
  if (!product) return;
  const quantity = (cart.get(product.id) || 0) + 1;
  cart.set(product.id, quantity);
  button.textContent = `Đã thêm · ${quantity}`;
  window.clearTimeout(button.feedbackTimer);
  button.feedbackTimer = window.setTimeout(() => {
    if (button.isConnected) button.textContent = 'Thêm vào giỏ';
  }, 1200);
  updateCart();
  showToast(product.name);
});

renderProducts();
updateCart();
