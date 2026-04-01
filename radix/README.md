# Radix UI Demo

A React app demonstrating Radix UI components with **CSS Modules**, **CSS Variables**, and a **component-based architecture**.

## Features

- **10 Reusable Components**: Button, StatusToggle, NotificationButton, NotificationMenu, SettingsDialog, InfoBox, FeatureCard, FeatureAccordion, Header, MainContent
- **CSS Modules**: Scoped styling preventing naming conflicts
- **CSS Variables**: Modern theming with custom properties
- **SCSS**: Enhanced syntax with nesting and mixins
- **clsx**: Conditional class name management
- **State Management**: Multiple interactive states affecting UI appearance
- **Animations**: Smooth transitions and state-based animations

## Architecture

```
src/
├── components/           # 10 reusable components
│   ├── Button/          # .jsx + .module.scss
│   ├── StatusToggle/
│   ├── NotificationButton/
│   ├── NotificationMenu/
│   ├── SettingsDialog/
│   ├── InfoBox/
│   ├── FeatureCard/
│   ├── FeatureAccordion/
│   ├── Header/
│   └── MainContent/
├── App.jsx              # 53 lines - state + composition
├── App.module.scss      # App container styles
└── index.scss           # Global theme variables
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Component Structure

**Before Refactoring:**
- App.jsx: 212 lines (all inline)
- App.scss: 451 lines (global BEM styles)

**After Refactoring:**
- App.jsx: 53 lines (state + composition)
- 10 components: Each with .jsx + .module.scss
- Better maintainability and reusability

See [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for detailed component documentation.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## CSS Modules

This project uses **CSS Modules** for component styling:

**Pattern:**
```jsx
import styles from './Component.module.scss'

<div className={clsx(styles.base, isActive && styles.active)}>
```

**Benefits:**
- Auto-scoped class names (no conflicts)
- Safe refactoring
- Better tree-shaking
- Co-located styles with components

**Global CSS Variables:**
All components can access theme variables:
```scss
.button {
  background: var(--color-primary);
  color: var(--color-fg);
}
```

## State-Based Styling

The app demonstrates complex state-based styling with CSS variables:

- **Theme Switching**: Light, Dark, and Purple themes using CSS custom properties
- **Active State**: Toggles enhanced styling with animations and transforms
- **Notification Count**: Badge system with animations
- **Tab Selection**: Visual feedback for selected tabs
- **Accordion Expansion**: Smooth animations for content reveal

### CSS Variables Per Theme
Each theme defines its own color palette:
- `--color-bg`: Background color
- `--color-fg`: Foreground (text) color
- `--color-primary`: Primary accent color
- `--color-primary-hover`: Primary hover state
- `--color-secondary`: Secondary background color
- `--color-secondary-hover`: Secondary hover state
- `--color-border`: Border color
- `--color-accent`: Accent color for active states
- `--color-accent-light`: Light accent variant

## Components

### Atomic Components
- **Button**: Reusable with primary/secondary variants
- **StatusToggle**: Active/inactive toggle with animations
- **NotificationButton**: Badge counter with shake animation
- **InfoBox**: Status display with pulse animation
- **FeatureCard**: Card with hover effects when active

### Composite Components
- **NotificationMenu**: Dropdown wrapper for notifications
- **SettingsDialog**: Modal for theme selection
- **FeatureAccordion**: Collapsible feature list
- **Header**: Composes StatusToggle, Notifications, Settings
- **MainContent**: Tabs with InfoBox, Accordion, Cards

See [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for API and usage details.

## Styling Highlights

- **CSS Modules** for scoped component styles
- **CSS variables** for consistent theming
- **SCSS** for enhanced syntax and nesting
- **clsx** for clean conditional class names
- **Animations**: pulse, bounce, shake, fadeIn, slideDown/slideUp
- **State-dependent** transforms and shadows
- **Smooth transitions** throughout

## Documentation

- **[COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md)** - Detailed component API and patterns
- **[CSS_VARIABLES.md](./CSS_VARIABLES.md)** - Theme system documentation
- **[CLSX_INTEGRATION.md](./CLSX_INTEGRATION.md)** - Conditional class patterns
