// Sample furniture products
const products = [
  {
    id: 1,
    name: "Velvet Lounge Chair",
    description: "Luxurious hand-crafted velvet chair with brass accents",
    price: "$2,450"
  },
  {
    id: 2,
    name: "Marble Coffee Table",
    description: "Premium Italian marble with walnut wood base",
    price: "$3,200"
  },
  {
    id: 3,
    name: "Leather Sectional",
    description: "Italian leather sectional with gold-plated legs",
    price: "$5,900"
  },
  {
    id: 4,
    name: "Brass Floor Lamp",
    description: "Statement lighting with crystal accents",
    price: "$1,650"
  },
  {
    id: 5,
    name: "Walnut Dining Set",
    description: "6-piece dining collection with premium craftsmanship",
    price: "$4,800"
  },
  {
    id: 6,
    name: "Silk Area Rug",
    description: "Hand-woven Persian silk rug in deep charcoal",
    price: "$2,100"
  }
];

// Load products into the grid
function loadProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">[Product Image]</div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <p class="product-price">${product.price}</p>
      </div>
    </div>
  `).join('');
}

// Handle contact form
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = {
      name: formData.get('name') || form.querySelector('input[type="text"]').value,
      email: formData.get('email') || form.querySelector('input[type="email"]').value,
      message: formData.get('message') || form.querySelector('textarea').value
    };

    // Simulate API call (backend endpoint would be /api/contact)
    console.log('Contact form submitted:', data);
    alert('Thank you for reaching out! We will contact you soon.');
    form.reset();
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  setupContactForm();
});
