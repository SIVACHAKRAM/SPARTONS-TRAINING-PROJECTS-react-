# Shopping Cart React Application

A modern shopping cart application built with React, TypeScript, and Vite.

## Features

- **Header with Cart Icon**: Displays a cart icon with a badge showing the total number of items in the cart
- **Products Page**: Grid layout showing all available products with:
  - Product images
  - Product details (name, description, price)
  - Quantity controls (+ and - buttons)
  - Add to Cart button
- **Cart Page**: Shows all items added to the cart with:
  - Product details
  - Quantity controls
  - Remove button
  - Order summary with total calculation
  - Checkout button

## Tech Stack

- React 18
- TypeScript
- React Router DOM
- Vite
- CSS3

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Header component with cart icon and badge
│   └── Header.css
├── pages/
│   ├── Products.tsx        # Products listing page
│   ├── Products.css
│   ├── Cart.tsx           # Shopping cart page
│   └── Cart.css
├── data/
│   ├── products.ts        # Hardcoded product data
│   └── cartData.ts        # Hardcoded cart items
├── App.tsx                # Main app with routing
└── main.tsx              # App entry point
```

## Note

This is a UI-only implementation with hardcoded data. The buttons (Add to Cart, +, -, Remove) are non-functional as per requirements. This serves as a visual prototype for the shopping cart interface.
