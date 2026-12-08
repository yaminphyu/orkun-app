# Orkun Telegram Mini App UI

A simple mobile-first Next.js App Router project based on the two supplied mobile UI references.

## Included

- Orange location/search header on Home
- Five bottom navigation tabs: Home, Booking, Favorite, Message, Profile
- Profile screen with editable profile action, settings rows, version label, and Login & Register button
- Telegram WebApp initialization (`ready()` and `expand()`)
- Displays the Telegram user's first and last name when opened inside Telegram
- Responsive layout with safe-area padding for mobile WebViews
- Placeholder interactions for UI-only screens

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this project to your Git repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Deploy and copy the HTTPS deployment URL.
5. Configure that URL as your Telegram Mini App URL with @BotFather.

## Telegram setup

The app detects `window.Telegram.WebApp` if it exists and calls `ready()` and `expand()`. For local browser preview, Telegram is not present, so the app still renders normally.

For production authentication, do not trust `initDataUnsafe` as proof of identity. Send the raw `window.Telegram.WebApp.initData` string to your backend and validate its signature server-side using your bot token. Never expose the bot token in frontend code.

## UI-only scope

This starter intentionally uses mock content and local interactions. It does not include:
- Backend API integration
- Real login or registration
- Real location permission / geocoding
- Booking, favorites, messages, notifications, or payment data
- Bot creation or BotFather configuration

Connect these features to your existing backend when its API contract is ready.

## Customize

- Brand orange: `--brand` in `src/app/globals.css`
- Main UI and navigation: `src/components/MiniApp.tsx`
- App metadata and viewport: `src/app/layout.tsx`
# orkun-app
