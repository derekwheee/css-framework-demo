# React UI Component Demos

This repository contains two implementations of the same demo app, showcasing different approaches to styling React applications with Radix UI primitives.

## 🎯 Purpose

Compare and contrast two popular styling approaches for React:
- **SCSS + CSS Modules** (modern SCSS with scoped styles)
- **Tailwind CSS + shadcn/ui** (utility-first with pre-built components)

Both apps demonstrate:
- ✅ Theme switching (Light/Dark/Purple)
- ✅ State-based styling and animations
- ✅ Complex UI components (Dialog, Tabs, Accordion, Dropdown)
- ✅ Modern React patterns (hooks, composition, props)
- ✅ Identical functionality and features

## 📁 Projects

### 1. Radix (SCSS + CSS Modules)

**Tech Stack**:
- React 18
- Radix UI primitives
- SCSS with CSS Modules
- CSS Variables for theming
- clsx for conditional classes
- Component-based architecture (10 reusable components)

**Features**:
- Fine-grained components (Button, StatusToggle, NotificationButton, etc.)
- CSS Modules for scoped styling (no naming conflicts)
- CSS variables for theme colors
- SCSS enhancements (nesting, mixins)
- 53-line App.jsx (refactored from 212 lines)

**Bundle Size**:
- CSS: 7.67 KB
- JS: 239.58 KB
- Total: ~247 KB

**Structure**:
```
radix/
├── src/
│   ├── components/          # 10 reusable components
│   │   ├── Button/
│   │   ├── StatusToggle/
│   │   ├── NotificationButton/
│   │   ├── NotificationMenu/
│   │   ├── SettingsDialog/
│   │   ├── InfoBox/
│   │   ├── FeatureCard/
│   │   ├── FeatureAccordion/
│   │   ├── Header/
│   │   └── MainContent/
│   ├── App.jsx              # State + composition
│   ├── App.module.scss      # Container styles
│   └── index.scss           # Theme variables
├── README.md
├── COMPONENT_GUIDE.md       # Component documentation
└── REFACTORING_SUMMARY.md   # Architecture details
```

---

### 2. Tailwind (Tailwind CSS + shadcn/ui)

**Tech Stack**:
- React 18
- Tailwind CSS 3.4
- shadcn/ui components
- Radix UI primitives (under the hood)
- Lucide React icons
- CSS Variables for theming

**Features**:
- Utility-first styling approach
- Pre-built shadcn/ui components
- CSS variables for theme colors (HSL format)
- Inline styles with utility classes
- cn() utility for class merging

**Bundle Size**:
- CSS: 21.23 KB
- JS: 273.28 KB
- Total: ~294 KB

**Structure**:
```
tailwind/
├── src/
│   ├── components/ui/       # shadcn/ui components
│   │   ├── accordion.jsx
│   │   ├── button.jsx
│   │   ├── dialog.jsx
│   │   ├── dropdown-menu.jsx
│   │   └── tabs.jsx
│   ├── lib/
│   │   └── utils.js         # cn() utility
│   ├── App.jsx
│   └── index.css            # Tailwind + themes
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Terminal/Command line

### Installation & Running

#### Radix Version (SCSS + CSS Modules)
```bash
npm install
npm run dev
```

#### Tailwind Version (shadcn/ui)
```bash
npm install
npm run dev
```

Both apps will start on different ports (typically 5173 and 5174).

### Available Scripts

Both projects support:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run format` - Format code with Prettier (4-space indent)

---

## 🎨 Features Comparison

| Feature | Radix (SCSS) | Tailwind |
|---------|--------------|----------|
| **Styling Approach** | CSS Modules + SCSS | Utility classes |
| **Theming** | CSS variables | CSS variables |
| **Components** | Custom built (10) | shadcn/ui pre-built |
| **Class Management** | clsx | cn() (clsx + twMerge) |
| **CSS Bundle** | 7.67 KB | 21.23 KB |
| **JS Bundle** | 239.58 KB | 273.28 KB |
| **Total Size** | ~247 KB | ~294 KB |
| **Build Time** | ~490ms | ~900ms |
| **Setup Time** | Manual components | Pre-built components |
| **Customization** | Full SCSS control | Tailwind config |
| **Learning Curve** | SCSS + CSS Modules | Tailwind utilities |
| **DX** | Separate files | Inline styles |

---

## 🧪 Testing Both Apps

### Visual Features to Test

1. **Theme Switching**
   - Click "Open Settings" button
   - Select Light, Dark, or Purple theme
   - Verify all colors update instantly
   - Check that dialog, dropdowns, and all UI elements use correct theme

2. **Active State Toggle**
   - Click the "○ Inactive" / "● Active" button
   - App container should scale up slightly
   - Info box should show pulsing green border
   - Cards should become interactive with hover effects

3. **Notification System**
   - Click "Notifications" button
   - Try "Add Notification" - badge number should increase
   - Try "Clear All" - badge should disappear
   - Badge should animate when count changes

4. **Tabs Navigation**
   - Click between Overview, Details, and Advanced tabs
   - Content should fade in smoothly
   - Active tab should have visual indicator

5. **Accordion (Details Tab)**
   - Click Feature 1, 2, 3 headers
   - Sections should expand/collapse smoothly
   - Chevron icon should rotate

6. **Interactive Cards (Advanced Tab)**
   - Enable Active state
   - Hover over Performance, Security, Analytics cards
   - Cards should lift and scale on hover

### Functional Testing

Both apps should behave identically:

```bash
# Test checklist (both apps):
✅ All themes work (Light/Dark/Purple)
✅ Theme persists in dialog/dropdowns (portals)
✅ Active state affects multiple components
✅ Notification count updates correctly
✅ All tabs navigate smoothly
✅ Accordion expands/collapses
✅ Dialog opens/closes
✅ All animations play
✅ No console errors
✅ Responsive layout works
```

---

## 📊 Key Differences

### Code Style

**Radix (SCSS Modules):**
```jsx
import styles from './Button.module.scss'

<button className={clsx(styles.btn, styles.primary)}>
    Click Me
</button>
```

```scss
// Button.module.scss
.btn {
    padding: 0.5rem 1.5rem;
    background: var(--color-primary);
}
.primary { color: white; }
```

**Tailwind:**
```jsx
<Button variant="default" className="px-6 py-2">
    Click Me
</Button>
```

```jsx
// Defined with CVA
const buttonVariants = cva(
    "inline-flex items-center justify-center...",
    { variants: { variant: { default: "bg-primary..." } } }
)
```

### Theme System

**Both use CSS Variables!**

**Radix:**
```scss
// index.scss
:root, .theme-light {
    --color-bg: #ffffff;
    --color-primary: #667eea;
}
```

**Tailwind:**
```css
/* index.css */
:root {
    --background: 0 0% 100%;
    --primary: 242 47% 63%;
}
```

### When to Choose Each

**Choose Radix (SCSS + CSS Modules) if:**
- ✅ Team knows SCSS well
- ✅ Want component-level scoping without build config
- ✅ Prefer semantic class names (`.button`, `.card`)
- ✅ Building custom design system from scratch
- ✅ Want smaller CSS bundle
- ✅ Prefer traditional CSS workflow

**Choose Tailwind (shadcn/ui) if:**
- ✅ Want rapid prototyping
- ✅ Prefer utility-first approach
- ✅ Like co-located styles (JSX + classes together)
- ✅ Want pre-built accessible components
- ✅ Team already knows Tailwind
- ✅ Building on existing design system

---

## 📚 Documentation

### Radix Project Docs
- [COMPONENT_GUIDE.md](./radix/COMPONENT_GUIDE.md) - Complete component API reference
- [REFACTORING_SUMMARY.md](./radix/REFACTORING_SUMMARY.md) - Architecture evolution
- [CSS_VARIABLES.md](./radix/CSS_VARIABLES.md) - Theme system documentation
- [CLSX_INTEGRATION.md](./radix/CLSX_INTEGRATION.md) - Conditional class patterns

### Tailwind Project Docs
- [README.md](./tailwind/README.md) - Project overview
- [DEMO_GUIDE.md](./tailwind/DEMO_GUIDE.md) - Interactive features guide

### Comparison
- [COMPARISON.md](./COMPARISON.md) - Detailed side-by-side comparison

---

## 🔧 Code Formatting

Both projects use **Prettier** with consistent configuration:
- **Tab width**: 4 spaces
- **Single quotes**: Yes
- **Semicolons**: No
- **Trailing commas**: ES5
- **Print width**: 100 characters

Format code:
```bash
npm run format
```

---

## 📈 Performance

Both apps are performant with similar metrics:

| Metric | Radix | Tailwind |
|--------|-------|----------|
| **First Load JS** | 239.58 KB | 273.28 KB |
| **CSS** | 7.67 KB | 21.23 KB |
| **Build Time** | ~490ms | ~900ms |
| **Runtime** | Identical (same React/Radix UI) |

Differences are minimal in practice. Choose based on developer experience preference, not performance.

---

## 🎓 Learning Outcomes

By comparing both implementations, you'll understand:

1. **CSS Modules vs Tailwind** - Scoped styles vs utility-first
2. **SCSS vs CSS** - Enhanced syntax vs vanilla with utilities
3. **Custom components vs shadcn/ui** - Build vs use pre-built
4. **BEM naming vs utility classes** - Semantic vs functional
5. **CSS Variables** - How both approaches use them for theming
6. **Component architecture** - Same patterns work with both styling approaches

---

## 🤝 Contributing

These are demo projects for learning. Feel free to:
- Clone and experiment
- Compare approaches
- Build your own variations
- Use as reference for your projects

---

## 📝 License

Demo projects for educational purposes.

---

## 🎉 Conclusion

**There's no "winner"** - both approaches are valid and production-ready!

- **Radix version**: Great for teams comfortable with SCSS, wanting full control
- **Tailwind version**: Great for rapid development with pre-built components

Choose based on:
- Team experience and preferences
- Project requirements
- Design system needs
- Development speed vs customization needs

Try both and see which feels better for your workflow! 🚀
