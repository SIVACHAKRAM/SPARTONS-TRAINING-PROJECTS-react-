# React 19 Application - ReactRouter

A modern React 19 application built with TypeScript and Vite, featuring a beautiful sidebar navigation system without using React Router.

## Features

- ⚛️ React 19 with TypeScript
- 🎨 Modern, responsive UI design
- 🧭 Custom navigation without React Router
- 📱 8 Functional components/pages:
  - Dashboard - Overview with statistics
  - Users - User management interface
  - Products - Product inventory display
  - Analytics - Performance metrics
  - Reports - Generated reports list
  - Settings - Application configuration
  - Notifications - Notification center
  - Help - FAQ and support information

## Project Structure

```
reactrouter/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Top navigation bar
│   │   ├── Header.css
│   │   ├── Sidebar.tsx         # Side navigation menu
│   │   └── Sidebar.css
│   ├── pages/
│   │   ├── Dashboard.tsx       # Dashboard page
│   │   ├── Users.tsx           # Users management
│   │   ├── Products.tsx        # Product catalog
│   │   ├── Analytics.tsx       # Analytics dashboard
│   │   ├── Reports.tsx         # Reports viewer
│   │   ├── Settings.tsx        # Settings panel
│   │   ├── Notifications.tsx   # Notifications center
│   │   ├── Help.tsx            # Help & FAQ
│   │   └── PageStyles.css      # Shared page styles
│   ├── App.tsx                 # Main application component
│   ├── App.css
│   ├── main.tsx
│   └── index.css
└── package.json

```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Navigation

The application uses a custom state-based navigation system without React Router:
- Click any item in the sidebar to navigate between pages
- The active page is highlighted in the sidebar
- All navigation is handled through React state management

## Technologies Used

- **React 19** - Latest version of React
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with gradients and animations

## License

MIT
