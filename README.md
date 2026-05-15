# Velora E-Commerce Frontend Prototype

Velora is a premium, highly realistic e-commerce frontend prototype built with React, Vite, and Tailwind CSS. It is designed to feel like a fully functional, production-ready application without requiring a backend or database.

## Features

- **Ultra-Modern Premium UI:** Inspired by industry leaders like Apple, Zara, and Nike, featuring a minimalistic black-and-white luxury aesthetic.
- **Global State Management:** Fully functional (simulated) Cart and Wishlist using React Context and Local Storage.
- **Advanced Animations:** Smooth page transitions, sticky animated navbar, hover zoom effects, and sliding modals powered by Framer Motion.
- **Interactive Modals:** Features a Cart Sidebar, Quick-View Product Modal, User Authentication (Login/Signup) mockups, and a complete multi-step fake Checkout flow with an Order Success popup.
- **Realistic Data:** Demo products include realistic attributes like star ratings, low stock indicators, and sale pricing.
- **Toast Notifications:** Real-time feedback when interacting with the cart and wishlist using `react-hot-toast`.

## Technology Stack

- **React** (Functional Components, Hooks, Context API)
- **Vite** (Next-generation frontend tooling)
- **Tailwind CSS v4** (Utility-first styling, Glassmorphism)
- **Framer Motion** (Production-ready animations)
- **Lucide React** (Beautiful, consistent icons)
- **React Hot Toast** (Smoking hot notifications)

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/mraffankhan/ecommerce.git
   ```
2. Navigate to the project directory:
   ```bash
   cd ecommerce
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:5173`.

## Architecture & Implementation Notes

- **No Backend:** The application is 100% frontend. All interactions are handled via local React state.
- **Data:** Product data is loaded from a static `src/data/products.js` file.
- **Persistence:** Cart and Wishlist states are synced with `localStorage` so items remain after refreshing the page.

## License

This is a prototype project created for demonstration purposes.
