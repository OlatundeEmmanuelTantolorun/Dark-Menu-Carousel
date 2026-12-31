# Dark Menu Carousel 🍽️

A sleek interactive food menu experience built with **React**, **Framer Motion**, and **CSS**.

The concept focuses on a simple but expressive interaction: swipe through menu items while the featured dish stays centered and the detail card smoothly updates underneath it.

## ✨ Features

- Smooth swipe and drag navigation
- Centered featured food item
- Previous and next items peek into view
- Animated item transitions with Framer Motion
- Detail card updates with the active item
- Touch and mouse interaction
- Previous/next navigation controls
- Dark charcoal visual system with almond accents
- **Grandstander** for brand/display typography
- **Inter** for UI and supporting text
- Transparent food cutout assets for a floating product presentation
- Responsive layout for mobile and desktop

## 🛠️ Built With

- React
- Framer Motion
- CSS
- Vite

## 🚀 Getting Started

Clone the repository, install the dependencies, and start the Vite development server:

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

## 📁 Project Structure

```text
src/
├── data/
│   └── menuItems.js
├── App.jsx
├── main.jsx
└── styles.css

public/
└── menu/
    ├── assorted-pepper-soup.webp
    ├── beef-shawarma.webp
    ├── blueberry-smoothie.webp
    ├── double-cheese-burger.webp
    ├── jollof-chicken.webp
    └── oreo-chocolate-shake.webp
```

## 🎨 Design Direction

The interface uses a dark, minimal visual language so the food photography becomes the primary visual element. The layout intentionally keeps the current item elevated and centered while neighboring items remain partially visible, creating a clear cue that the menu is swipeable.

The detail card acts as the information anchor for the active item, changing as the carousel moves rather than behaving like a separate page.

## 🍔 Menu Items

The current prototype includes:

- Jollof & Chicken
- Assorted Pepper Soup
- Beef Shawarma
- Double Cheese Burger
- Oreo Chocolate Shake
- Blueberry Cream

## 📌 Status

**Prototype / interaction study**

The core carousel structure and interaction are in place. Future iterations can focus on refining the motion choreography, swipe physics, image scale, spacing, card transitions, and final visual polish.
