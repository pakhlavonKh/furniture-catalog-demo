# LUX - Premium Furniture Website

A luxury furniture e-commerce platform with dark, elegant design and full-stack architecture.

## 🎨 Design Features

- **Color Palette**: Deep charcoal (#0a0e27), dark blue (#1a1f3a) with gold (#d4af37) and brass (#c9a961) accents
- **Typography**: Clean, minimal with generous letter-spacing for luxury feel
- **Components**: 
  - Sticky navigation with smooth hover effects
  - Hero section with gradient background
  - Product showcase grid with hover animations
  - Elegant contact form with focus states
  - Footer with social links
  - Fully responsive mobile design

## 🏗️ Project Structure

```
furniture-catalog-demo/
├── index.html              # Main HTML template
├── package.json            # Frontend dependencies
├── tsconfig.json           # TypeScript config
├── src/
│   ├── main.ts            # Frontend app logic (products, forms)
│   └── style.css          # Dark luxury styling
├── server/
│   └── index.js           # Express API backend
├── public/                 # Static assets
└── README.md
```

## 🚀 Getting Started

### Frontend (Vite + TypeScript)
```bash
npm install
npm run dev
```
Visit `http://localhost:5173`

### Backend (Node.js + Express)
```bash
npm install
npm run server
```
API runs on `http://localhost:3001`

### Build for Production
```bash
npm run build
npm run preview
```

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Filter by category

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/admin/contact-messages` - View all messages (admin)

### Health
- `GET /api/health` - Server status

## 🛋️ Sample Products

- Velvet Lounge Chair - $2,450
- Marble Coffee Table - $3,200
- Leather Sectional - $5,900
- Brass Floor Lamp - $1,650
- Walnut Dining Set - $4,800
- Silk Area Rug - $2,100

## 🎯 Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication & cart system
- Payment processing (Stripe/PayPal)
- Image gallery with lightbox
- Product filtering & search
- Admin dashboard for inventory
- Email notifications
- Analytics tracking
- Product reviews & ratings

## 💎 Technology Stack

**Frontend:**
- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- TypeScript
- Vite

**Backend:**
- Node.js
- Express.js
- CORS
- Dotenv

## 📝 Notes

- All styling uses CSS custom properties for easy theme updates
- Products currently loaded from mock data
- Contact messages stored in memory (use database in production)
- CORS enabled for local development