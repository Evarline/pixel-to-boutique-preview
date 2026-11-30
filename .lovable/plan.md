# LIONS LANE Design Foundation

## Goal
Create an initial, responsive storefront preview that establishes the visual system without building the full website or adding backend features.

## Build
- Define a warm ivory, espresso, cognac, and restrained neutral token palette, with Cormorant Garamond headings and Manrope interface/body typography.
- Establish reusable spacing, editorial layout, and accessible motion foundations in the global design system.
- Replace the home placeholder with a focused visual preview: minimal brand navigation, a cinematic leather-goods feature, and a compact collection/category introduction inspired by the uploaded reference.
- Use generated photography rather than embedding the reference screenshot; preserve the reference's editorial mood without reproducing the complete page.
- Add unique home-page metadata and verify the preview at desktop and mobile widths, including reduced-motion support.

## Not in scope
Full storefront sections, product/order flows, backend, authentication, payment processing, or integrations.

## Technical approach
Keep the initial experience in the existing TanStack Start home route, with reusable presentation pieces and semantic CSS tokens in `src/styles.css`. Use the project asset flow for generated imagery.
