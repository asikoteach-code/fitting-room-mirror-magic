# Fitting Room Mirror Magic

# PROJECT: FITTORA — AI-Powered Virtual Fitting Room SaaS Platform

Build a premium, modern, fully responsive SaaS web application called **FITTORA**.

## 1. Product Vision

FITTORA is an AI-powered virtual fitting room platform designed for physical clothing stores.

The platform allows clothing store owners to upload their clothing inventory and display it on large touchscreen information kiosks installed inside their physical stores.

Customers can stand in front of a kiosk camera, browse the store's actual clothing catalog, select an outfit, and use AI Virtual Try-On technology to visualize themselves wearing the selected clothes without physically changing outfits.

This is NOT a traditional e-commerce website.

It is a B2B SaaS platform with three separate experiences:

1. Customer Virtual Fitting Kiosk.
2. Store Owner Dashboard.
3. Platform Super Admin Dashboard.

The primary objective is to create an exceptional user experience with a premium fashion-tech aesthetic.

## 2. Design Direction

Create a visually stunning, premium fashion-tech interface.

Design inspiration:
- Apple.com
- Stripe Dashboard
- Linear
- Zara
- Farfetch
- Modern luxury fashion technology brands.

Visual identity:
- Primary background: #F8F8F6
- Primary text: #151515
- Secondary text: #777777
- Accent: #B9A078 (soft champagne gold)
- Cards: Pure white
- Borders: #EAEAEA
- Typography: Inter or Geist.
- Rounded corners: 14–20px.
- Elegant shadows.
- Generous whitespace.
- Smooth micro-interactions.
- Premium editorial fashion photography.

Avoid:
- Generic AI-generated SaaS layouts.
- Excessive gradients.
- Overly colorful elements.
- Cluttered interfaces.
- Unnecessary animations.

The design must look like a real venture-backed fashion technology startup.

## 3. Application Architecture

Create three separate application areas:

A. Public Marketing Website
B. Store Owner Dashboard
C. Customer Kiosk Interface
D. Super Admin Dashboard

Use role-based routing and authentication.

Suggested routes:

/ — Landing page
/login — Login
/register — Registration
/dashboard — Store owner dashboard
/dashboard/products — Product management
/dashboard/categories — Categories
/dashboard/kiosk — Kiosk management
/dashboard/analytics — Analytics
/dashboard/settings — Store settings
/kiosk/:storeSlug — Customer kiosk
/super-admin — Platform administration

## 4. Landing Page

Create a beautiful, conversion-focused landing page.

Hero section:

Headline:
"Try Before You Buy. Without Changing."

Subtitle:
"Transform your clothing store into a smart shopping experience with AI-powered virtual fitting technology."

Primary CTA:
"Book a Demo"

Secondary CTA:
"Explore Platform"

Hero visual:
A realistic full-height interactive smart mirror in a premium fashion store, showing a customer virtually trying on different outfits.

Sections:

1. Hero section.
2. How It Works — 3 simple steps.
3. Virtual Try-On Experience.
4. For Clothing Store Owners.
5. Features and Benefits.
6. Dashboard Preview.
7. Business Benefits and Analytics.
8. Pricing Plans.
9. FAQ.
10. Final CTA.
11. Premium footer.

Use beautiful product mockups and realistic fashion visuals.

## 5. Store Owner Dashboard

Build a fully functional dashboard.

Sidebar navigation:

- Overview
- Products
- Categories
- Kiosk Devices
- Analytics
- Subscription
- Settings
- Support

Dashboard overview:

Display:
- Total products
- Total virtual try-ons
- Active kiosks
- Popular products
- Customer engagement
- Monthly usage
- Recent activity

Use elegant data visualization charts.

### Product Management

Create a professional product management system.

Store owners must be able to:

- Add products.
- Edit products.
- Delete products.
- Upload multiple product images.
- Set product names.
- Set descriptions.
- Set prices.
- Select categories.
- Add sizes (XS, S, M, L, XL, XXL).
- Add available colors.
- Add SKU/product codes.
- Set stock quantity.
- Enable or disable products.
- Mark featured products.

Product images should be displayed in a beautiful fashion catalog grid.

Add search, category filters, sorting, and pagination.

### AI Try-On Product Preparation

Each product must have:

- Original product image.
- Front-facing product image.
- Product category.
- Optional garment type.
- Available sizes.
- Available colors.
- AI processing status.

Design an AI processing status indicator:
- Pending
- Processing
- Ready
- Failed

Prepare an integration layer for an external Virtual Try-On API.

Do not pretend AI processing works if no API credentials are configured.

### Kiosk Device Management

Allow store owners to:

- Register kiosk devices.
- Generate unique kiosk access codes.
- Assign kiosks to stores.
- Set kiosk names and locations.
- Monitor online/offline status.
- Enable or disable devices.
- Configure screen idle timeout.
- Configure session duration.

Show each kiosk with a device status card.

## 6. Customer Kiosk Interface

This is the MOST IMPORTANT part of the product.

Create a completely separate kiosk experience optimized for:
- Large 43–65 inch touchscreen displays.
- 1920x1080 resolution.
- Touch interaction.
- Landscape orientation.
- Large readable typography.
- Minimal navigation.
- No traditional website header.
- No complicated menus.

The interface must be extremely simple and intuitive.

### Kiosk Screen 1: Welcome

Headline:
"Your Style. Your Fit. Your Experience."

Subtitle:
"Discover how you look in your favorite outfits."

Large CTA:
"START VIRTUAL TRY-ON"

Background:
Premium fashion editorial photography.

Display store branding and logo.

### Kiosk Screen 2: Category Selection

Show large visual category cards:

- Men
- Women
- Kids
- New Arrivals
- Featured Collection

Use image-based category cards.

### Kiosk Screen 3: Product Catalog

Display the store's real uploaded products.

Each product card must show:
- Product image.
- Product name.
- Price.
- Available colors.
- Available sizes.

Use large touch-friendly product cards.

Include category filters and search.

### Kiosk Screen 4: Camera Setup

Display a clear camera permission screen.

Instructions:
1. Stand in front of the screen.
2. Make sure your full body is visible.
3. Position yourself inside the camera frame.
4. Press "START TRY-ON".

Show a camera preview with a visual body positioning guide.

### Kiosk Screen 5: Virtual Try-On

Create an immersive full-screen virtual fitting interface.

Layout:

LEFT SIDE:
- Live camera preview.
- Customer visualization.

RIGHT SIDE:
- Selected product.
- Product name.
- Price.
- Available colors.
- Available sizes.
- Previous and next product controls.

Main interactions:
- Change clothing.
- Change colors.
- Select sizes.
- Return to catalog.
- Try another product.
- View product information.

Add a prominent "FINISH SESSION" button.

IMPORTANT:
Prepare the application for integration with AnyWear Studio Virtual Try-On API.

Use a clean API service abstraction for:
- Creating virtual try-on sessions.
- Connecting camera streams.
- Sending product changes.
- Receiving processed video streams.
- Ending sessions.

Use WebRTC for real-time video streaming where supported by the provider.

If the API is not configured, show a clearly labeled demo mode with sample visuals. Never falsely represent a static image as live AI try-on.

### Kiosk Screen 6: Session Finished

Display:
"Thank you for trying FITTORA!"

Automatically return to the welcome screen after a configurable idle timeout.

Clear all temporary customer session data.

## 7. Super Admin Dashboard

Build a separate admin panel for platform administrators.

Features:
- Total registered stores.
- Active subscriptions.
- Total registered products.
- Total virtual try-on sessions.
- Revenue analytics.
- Active and inactive kiosks.
- Store management.
- User management.
- Subscription management.
- Platform-wide analytics.
- AI API usage and costs.

Allow the super admin to activate, suspend, and manage stores.

## 8. Database Structure

Prepare database tables for:

- users
- stores
- store_members
- products
- product_images
- categories
- product_variants
- kiosk_devices
- kiosk_sessions
- tryon_sessions
- subscriptions
- usage_logs
- platform_settings

Each store must only access its own products, kiosks, analytics, and settings.

Implement proper multi-tenant data isolation.

## 9. Technical Requirements

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide icons
- React Router
- TanStack Query

Backend:
Prepare a clean integration architecture compatible with Python Flask REST API.

Database:
PostgreSQL.

Authentication:
Role-based authentication for:
- Super Admin
- Store Owner
- Store Staff

Use secure environment variables.

Use reusable components and clean folder architecture.

## 10. User Experience Requirements

- Fully responsive owner dashboard.
- Dedicated landscape kiosk layout.
- Fast page transitions.
- Skeleton loading states.
- Beautiful empty states.
- Error handling.
- Confirmation dialogs.
- Toast notifications.
- Accessible contrast.
- Touch-friendly buttons.
- Clear navigation.
- Professional form validation.

The kiosk must not expose store owner or admin functionality.

The kiosk should support a full-screen browser mode.

## 11. Demo Data

Create realistic demo data for:
- 3 clothing stores.
- 30 clothing products.
- Men, women and kids categories.
- Different product colors and sizes.
- 3 kiosk devices.
- Sample analytics.
- Sample virtual try-on sessions.

Use high-quality fashion images.

## 12. Implementation Instructions

Do not build only a static landing page.

Build a functional application with working navigation, forms, product CRUD, dashboard interactions, category filters, kiosk navigation, demo try-on mode, and role-based views.

Use mock data initially if backend credentials are unavailable.

Keep API integrations modular so the backend and AnyWear API can be connected later without rebuilding the frontend.

Prioritize the Customer Kiosk and Store Owner Dashboard.

The final product should feel like a real premium international SaaS startup, ready for an MVP demonstration to clothing store owners and potential investors.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://fitting-room-mirror-magic.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9bcad180-bdc2-47e4-bdea-8dbf88c4230e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
