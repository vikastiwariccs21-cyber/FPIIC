Frontend HTML/CSS Class Mapping

This document maps HTML classes/IDs used across the web app and describes their purpose.

Global layout
- `container`: Centers page content; max-width 1200px and horizontal padding.
- `nav`, `navbar`: Top navigation container. Both supported for legacy pages.
- `nav-container`, `navbar-container`: Inner wrapper for nav contents (logo + menu).
- `nav-logo`, `navbar-brand`: Logo area (image + text).
- `logo-img`, `footer-logo`: Logo image elements.
- `logo-text`: Text label next to logo.
- `nav-toggle`: Mobile hamburger toggle (desktop ignored).
- `nav-menu`: UL holding navigation links.
- `nav-link`: Individual nav link (Home, About, Products, etc.).
- `nav-btn`: Special nav link styled as button (Login/SignUp).

Hero / Landing
- `hero`: Full-width hero section.
- `hero-video`: Background video element inside hero.
- `hero-overlay`: Semi-opaque overlay for contrast on video.
- `hero-content`: Foreground content container (title, text, CTA).
- `hero-title`, `hero-text`, `hero-btn`: Hero title, descriptive text and CTA button.
- `#typewriter`: Inline element used by the script for typing animation.

Sections
- `section`, `section-header`: Generic section wrapper and header.
- `section-title`, `section-subtitle`: Title and subtitle text.

About / Features
- `about`, `about-content`, `about-description`: About section wrappers.
- `features`: Grid wrapper for feature cards.
- `feature-card`: Card representing a feature.
- `feature-icon`, `feature-title`, `feature-subtitle`, `feature-text`: Feature content pieces.

Products
- `products`, `products-grid`: Products section and grid layout.
- `product-card`, `product-large`, `product-small`: Product item containers.
- `product-img`: Image inside product card (object-fit: cover for consistent aspect).
- `product-content`, `product-title`, `product-text`: Product description and metadata.

Contact
- `contact`, `contact-content`, `contact-title`, `contact-text`, `contact-btn`: Contact section elements.

Footer
- `footer`, `footer-grid`, `footer-col`, `footer-title`, `footer-logo`, `footer-text`, `footer-link`, `footer-gallery`, `footer-contact`, `footer-input`, `footer-submit`, `footer-bottom`, `footer-menu`: Footer structure and items.

Modals and UI Helpers
- `modal`, `modal.active`: Modal overlay and active state.
- `modal-content`, `modal-close`, `modal-title`, `modal-text`, `modal-btn`: Modal inner structure.
- `spinner`, `spinner.active`: Global loading spinner.
- Utility classes: `text-center`, `mt-12`.

Auth / Forms
- `auth-container`: Centers auth forms vertically/horizontally on desktop.
- `auth-form-wrapper`: Width wrapper for forms.
- `auth-form`: Form card containing inputs and buttons.
- `form-group`: Wrapper for label+input.
- `label`, `input`, `button`, `.btn`, `.btn-primary`, `.btn-secondary`: Standard form control classes.
- `auth-subtitle`, `auth-footer`: Small helper texts and footer for forms.

Dashboard
- `dashboard-container`, `dashboard-content`: Dashboard page layout wrappers.
- `welcome-section`: Top welcome card.
- `card`: Generic card used across the dashboard.
- `profile-info`: Grid for user profile items.
- `info-item`, `info-grid`: Small info blocks.
- `stats-section`, `stat-card`, `stat-value`, `stat-label`: Statistics cards.
- `actions-grid`: Grid layout for action buttons.

Page-specific IDs
- `loginForm`, `signupForm`: IDs for auth forms handled by `auth.js`.
- `loginEmail`, `loginPassword`, `signupEmail`, `signupPassword`, `confirmPassword`: Form inputs.
- `errorModal`, `successModal`, `errorMessage`, `successMessage`: Modal elements used by auth and dashboard scripts.
- `spinner`: Global spinner element.
- `userGreeting`, `userEmail`, `userId`, `userStatus`, `memberSince`: Dashboard user info placeholders.
- `logoutBtn`, `refreshBtn`, `changePasswordBtn`, `sessionTime`: Dashboard controls.

Notes & Recommendations
- Class names are intentionally generic to be reusable across pages (e.g., `card`, `btn`).
- Keep layout-focused classes (`container`, `grid`, `card`) in `main.css` and move page-specific visual enhancements to a separate `main-extras.css` if you want to reintroduce the original theme safely.
- For any new UI element, reuse existing utility classes where possible (`mt-12`, `text-center`) to maintain visual consistency.

If you'd like, I can also produce a JSON or CSV version of this mapping for automated tooling or a style-guide page showing each class + visual example. Let me know which format you prefer.
