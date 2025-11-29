# Beasley's Lounge & Grill Website

## Overview
A modern, inviting website for Beasley's Lounge & Grill that highlights its unique mix of Indian-inspired dishes, classic bar favorites, and cozy lounge atmosphere.

## Current State
**Status:** Frontend design prototype complete

The website features:
- Hero section with full-screen background image and call-to-action buttons
- Interactive menu with tabbed navigation for Indian Specialties, Appetizers, Bar Favorites, and Drinks
- About section telling the restaurant's story
- Photo gallery with lightbox viewing
- Location section with hours, contact info, and embedded map
- Responsive navigation with mobile hamburger menu
- Dark/light theme toggle
- Smooth scroll navigation

## Architecture

### Frontend
- React SPA with wouter routing
- Tailwind CSS for styling
- shadcn/ui component library
- Framer Motion-ready for animations

### Components
- `client/src/components/Header.tsx` - Sticky navigation with mobile menu
- `client/src/components/ThemeToggle.tsx` - Dark/light mode toggle
- `client/src/components/HeroSection.tsx` - Full-screen hero with overlay
- `client/src/components/MenuSection.tsx` - Tabbed menu with category filtering
- `client/src/components/AboutSection.tsx` - Restaurant story and stats
- `client/src/components/GallerySection.tsx` - Photo gallery with lightbox
- `client/src/components/LocationSection.tsx` - Hours, contact, and map
- `client/src/components/Footer.tsx` - Site footer with links

### Pages
- `client/src/pages/Home.tsx` - Main landing page

## Design
- **Primary Font:** Playfair Display (serif) for headlines
- **Secondary Font:** Inter for body text
- **Color Scheme:** Warm orange/amber primary colors with neutral backgrounds
- **Style:** Modern, inviting, restaurant-focused design

## Recent Changes
- November 29, 2025: Initial prototype created with all major sections
