let cartCount = 0;
const cartBtn = document.getElementById('cartBtn');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    cartBtn.textContent = `Cart (${cartCount})`;
    
    const productName = button.getAttribute('data-name');
    alert(`${productName} berhasil ditambahkan ke keranjang!`);
  });
});