# Running the Demo Apps

## Both Apps Are Ready to Run

### Radix Version (SCSS + CSS Variables + clsx)
```bash
npm run dev
```
**Features:**
- CSS variables for theming
- SCSS with nesting and enhancements
- clsx for conditional classes
- Raw Radix UI components
- 7 KB CSS bundle

---

### Tailwind Version (shadcn/ui + Tailwind CSS)
```bash
npm run dev
```
**Features:**
- CSS variables for theming
- Tailwind utility classes
- cn() for class management
- Pre-styled shadcn/ui components
- 21 KB CSS bundle

---

## Quick Comparison

| Aspect | Radix | Tailwind |
|--------|-------|----------|
| **Port** | Usually 5173 | Usually 5174 |
| **CSS Size** | 7 KB | 21 KB |
| **Styling** | BEM classes + SCSS | Utility classes |
| **Setup** | Manual Radix | Pre-built shadcn |
| **Theming** | CSS variables | CSS variables |

## Both Apps Include

✓ Theme switching (Light/Dark/Purple)
✓ Active state toggle
✓ Notification system with badges
✓ Tabs navigation
✓ Accordion sections
✓ Dialog modal (Settings)
✓ Dropdown menu
✓ Smooth animations
✓ State-based styling

## Recent Fixes

✅ **Dialog Background** (Radix) - Added border, darker overlay, z-index
✅ **CSS Variables** (Radix) - All colors use variables now
✅ **clsx Integration** (Radix) - Cleaner conditional classes

Enjoy comparing both approaches! 🎉
