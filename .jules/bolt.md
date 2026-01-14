## 2024-05-22 - [Lazy Loading WorldMap]
**Learning:** `dotted-map` and `framer-motion` are heavy dependencies used in `WorldMap`. Since `ContactSection` is at the bottom of the page, lazy loading `WorldMapDemo` significantly reduces initial bundle size without impacting user experience.
**Action:** Always check for heavy client components in sections that are below the fold and lazy load them.
