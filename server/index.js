import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock database for products
const products = [
  { id: 1, name: "Velvet Lounge Chair", category: "chairs", price: 2450, description: "Luxurious hand-crafted velvet chair with brass accents" },
  { id: 2, name: "Marble Coffee Table", category: "tables", price: 3200, description: "Premium Italian marble with walnut wood base" },
  { id: 3, name: "Leather Sectional", category: "sofas", price: 5900, description: "Italian leather sectional with gold-plated legs" },
  { id: 4, name: "Brass Floor Lamp", category: "lighting", price: 1650, description: "Statement lighting with crystal accents" },
  { id: 5, name: "Walnut Dining Set", category: "dining", price: 4800, description: "6-piece dining collection with premium craftsmanship" },
  { id: 6, name: "Silk Area Rug", category: "decor", price: 2100, description: "Hand-woven Persian silk rug in deep charcoal" }
];

// Contact messages storage (in production, use a database)
const contactMessages = [];

// Routes

// Get all products
app.get('/api/products', (req, res) => {
  res.json({ success: true, data: products });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  const filtered = products.filter(p => p.category === req.params.category);
  res.json({ success: true, data: filtered });
});

// Submit contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  const contact = {
    id: contactMessages.length + 1,
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  };

  contactMessages.push(contact);
  
  // In production: Send email notification here
  console.log('New contact message:', contact);

  res.json({ success: true, message: 'Message received. We will contact you soon!' });
});

// Get all contact messages (admin endpoint)
app.get('/api/admin/contact-messages', (req, res) => {
  res.json({ success: true, data: contactMessages });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌟 LUX Server running on http://localhost:${PORT}`);
  console.log(`📦 API available at http://localhost:${PORT}/api`);
});