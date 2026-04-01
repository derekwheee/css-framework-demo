# Tailwind + shadcn/ui Demo

A React app demonstrating shadcn/ui components with Tailwind CSS styling and state-based UI changes.

## Features

- **shadcn/ui Components**: Dialog, Tabs, Accordion, Dropdown Menu, Button
- **Tailwind CSS**: Utility-first styling with CSS variables for theming
- **State Management**: Multiple interactive states affecting UI appearance
- **Animations**: Smooth transitions and state-based animations

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## State-Based Styling

The app demonstrates complex state-based styling using Tailwind:

- **Theme Switching**: Light, Dark, and Purple themes using CSS variables
- **Active State**: Enhanced styling with scale transforms and shadows
- **Notification Count**: Animated badge system
- **Tab Selection**: Visual feedback with shadcn/ui components
- **Accordion Expansion**: Smooth animations via Radix UI primitives

## Components Used

### shadcn/ui Components
1. **Dialog** - Modal for settings with overlay
2. **Tabs** - Content organization with smooth transitions
3. **Accordion** - Collapsible sections
4. **Dropdown Menu** - Notification actions menu
5. **Button** - Interactive buttons with variants

### Tailwind Features
- **CSS Variables**: Theme colors defined as HSL variables
- **Conditional Classes**: Using `cn()` utility for dynamic styling
- **Custom Animations**: pulse-border, shake, bounce-scale
- **Responsive Grid**: Auto-fit grid layout
- **Transitions**: Smooth duration-300 transitions

## Styling Approach

### Theme System
Themes are implemented using CSS variables in `index.css`:
- `:root` - Light theme (default)
- `.dark` - Dark theme
- `.purple` - Purple theme

All components automatically adapt to theme changes via CSS custom properties.

### Utility Classes
- `cn()` function merges Tailwind classes intelligently
- Conditional rendering with template literals
- State-dependent classes applied dynamically

### Animations
Custom keyframe animations defined in Tailwind config:
- **pulse-border**: Animated green border for active info box
- **shake**: Notification button shake effect
- **bounce-scale**: Badge scale animation
- **accordion-down/up**: Built-in Radix animations

## File Structure

```
tailwind/
├── index.html              # HTML entry point
├── package.json            # Dependencies
├── vite.config.js          # Vite + path aliases
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS setup
├── src/
│   ├── main.jsx            # React entry point
│   ├── index.css           # Tailwind directives + themes
│   ├── App.jsx             # Main component
│   ├── lib/
│   │   └── utils.js        # cn() utility
│   └── components/ui/      # shadcn/ui components
│       ├── button.jsx
│       ├── dialog.jsx
│       ├── tabs.jsx
│       ├── accordion.jsx
│       └── dropdown-menu.jsx
└── README.md
```

## Comparison to SCSS Version

### Advantages of Tailwind + shadcn/ui:
- **Less Code**: No separate CSS files to maintain
- **Better DX**: Inline styles with IntelliSense
- **Consistency**: Design system via CSS variables
- **Type Safety**: Component props with better validation
- **Tree Shaking**: Unused styles automatically removed
- **Prebuilt Components**: shadcn/ui provides accessible, styled components

### Key Differences:
- **SCSS Version**: Custom SCSS with map-based theming, manual Radix UI setup
- **Tailwind Version**: Utility classes, CSS variables, pre-styled shadcn/ui components

## Try These Interactions

1. **Theme Switching**: Open Settings → Change theme → See instant color updates
2. **Active State**: Toggle Active button → App scales, shadows enhance
3. **Notifications**: Click Notifications → Add/Clear to see animations
4. **Accordion**: Details tab → Expand sections with smooth animations
5. **Cards**: Advanced tab (Active mode) → Hover cards for lift effect

Enjoy exploring! 🎨
