# Quiet Room + Bymax MVP

Mobile-first web app MVP for the layer around the quiet room experience: identity, baseline preferences, booking, QR access, and visit history.

## What This MVP Includes

- Welcome, Login, Register, and Forgot Password screens with mock auth
- Multi-step onboarding for identity, calming preferences, optional aroma, ambience taste, and review
- Personal Home dashboard with readiness status, preferences summary, ambience likes, recent activity, and quick access
- Booking flow with location, date, slot selection, review, confirmation, and upcoming booking
- Dedicated My QR screen for booth entry with loading, error, and incomplete-onboarding states
- Session History, Session Detail, and Favorites with save and rename behavior
- Profile / Preferences editing after onboarding
- Minimal Settings for language, notifications, privacy, and logout
- Indonesian as the default language, with English support for key navigation and main screen copy

## Main Screens

- `/`
- `/login`
- `/register`
- `/forgot-password`
- `/onboarding`
- `/home`
- `/book`
- `/qr`
- `/history`
- `/favorites`
- `/profile`
- `/settings`

## What Is Mocked

These parts are currently mock or local-only:

- Authentication flow
- User profile and preference persistence
- QR booth token generation
- Ambience content and likes
- Session history and favorites
- Booking locations, slot availability, and booking confirmation

App state is persisted locally in the browser so the demo remains usable without a backend.

## What Is Real

- Next.js app routing and screen structure
- Client-side validation and UI state handling
- Responsive mobile-first layouts
- QR image rendering in the browser

The guided relaxation experience itself is intentionally not implemented here because it happens later inside the physical Bymax booth.

## Run the Project

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open `http://localhost:3000`

Useful checks:

```bash
npm run lint
npm run build
```
