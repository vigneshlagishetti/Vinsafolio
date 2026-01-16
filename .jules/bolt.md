## 2024-05-23 - Image Optimization with `fill`
**Learning:** When using `next/image` with the `fill` prop, it defaults to `sizes="100vw"`. This causes the browser to download the largest possible image (full viewport width) even if the image is displayed in a small grid column.
**Action:** Always provide an accurate `sizes` prop that reflects the CSS layout (e.g., `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`) to allow the browser to select the appropriate image variant, significantly reducing bandwidth and improving LCP.
