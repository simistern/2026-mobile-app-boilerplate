# Mobile Stack

Production-grade React Native (Expo SDK 52+) boilerplate with authentication, local database, subscriptions, and AI-powered food tracking.

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Expo SDK 52+ with Expo Router |
| Language | TypeScript (strict mode) |
| UI | React Native Paper (Material Design 3) |
| State | Zustand |
| Server State | TanStack Query v5 |
| Local Database | Drizzle ORM + expo-sqlite |
| Auth | Supabase (Magic Link) |
| Subscriptions | RevenueCat |
| OTA Updates | EAS Updates |

---

## Quick Start

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`
- iOS Simulator (Xcode) or Android Emulator

### Installation

```bash
# Clone and install
cd mobile-stack
npm install

# Copy environment template
cp .env.example .env
```

### Configure Environment Variables

Edit `.env` with your credentials:

```bash
# Supabase (required)
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# RevenueCat (optional - for subscriptions)
EXPO_PUBLIC_REVENUECAT_IOS_KEY=appl_xxxxx
EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=goog_xxxxx
```

### Add Assets

Create placeholder images in `/assets`:

| File | Size | Purpose |
|------|------|---------|
| `icon.png` | 1024×1024 | App icon |
| `splash-icon.png` | 512×512 | Splash screen |
| `adaptive-icon.png` | 1024×1024 | Android adaptive icon |
| `favicon.png` | 48×48 | Web favicon |
| `notification-icon.png` | 96×96 | Push notification icon |

### Run on Simulator

```bash
# Start Metro bundler
npm start

# Press 'i' for iOS Simulator
# Press 'a' for Android Emulator
```

### Run with Development Build

```bash
# Create development build (first time only)
eas build --profile development --platform ios

# Start with dev client
npx expo start --dev-client
```

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `EXPO_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key |
| `EXPO_PUBLIC_REVENUECAT_IOS_KEY` | No | RevenueCat iOS API key |
| `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` | No | RevenueCat Android API key |

---

## Project Structure

```
mobile-stack/
├── app/                          # Expo Router screens
│   ├── _layout.tsx               # Root layout (providers, auth guard)
│   ├── index.tsx                 # Entry point redirect
│   ├── (auth)/                   # Auth flow
│   │   ├── login.tsx             # Magic link login
│   │   └── callback.tsx          # Deep link handler
│   ├── (onboarding)/             # Onboarding wizard
│   │   └── index.tsx
│   └── (tabs)/                   # Main tab navigation
│       ├── _layout.tsx           # Floating tab bar
│       ├── index.tsx             # Home (calorie summary)
│       ├── camera.tsx            # Food scanner
│       └── profile.tsx           # Settings & subscription
├── src/
│   ├── components/               # Atomic design components
│   │   └── atoms/
│   ├── db/                       # Drizzle ORM
│   │   ├── schema.ts             # Table definitions
│   │   └── index.ts              # DB client + migrations
│   ├── features/                 # Feature modules
│   │   ├── onboarding/           # Wizard + steps
│   │   ├── calorie-cam/          # Camera + AI analysis
│   │   └── subscription/         # Paywall
│   ├── hooks/                    # Custom hooks
│   ├── services/                 # External services
│   │   ├── supabase.ts
│   │   ├── revenuecat.ts
│   │   └── ai.ts
│   └── theme/                    # Paper theme config
├── ios/
│   └── PrivacyInfo.xcprivacy     # Apple Privacy Manifest
├── eas.json                      # EAS Build config
└── drizzle.config.ts             # Drizzle Kit config
```

---

## EAS Updates (OTA)

EAS Updates allows you to push JavaScript updates without going through app store review.

### Setup

1. Link your project:
```bash
eas init
```

2. Replace `YOUR_PROJECT_ID` in `app.json`:
```json
{
  "updates": {
    "url": "https://u.expo.dev/YOUR_PROJECT_ID"
  },
  "extra": {
    "eas": {
      "projectId": "YOUR_PROJECT_ID"
    }
  }
}
```

3. Push an update:
```bash
# Push to production channel
eas update --branch production --message "Bug fix"
```

### Channels

| Channel | eas.json Profile | Use Case |
|---------|------------------|----------|
| `development` | development | Dev testing |
| `preview` | preview | Internal QA |
| `production` | production | App Store users |

---

## Database Migrations

Generate Drizzle migrations after schema changes:

```bash
npm run db:generate
```

Migrations run automatically on app launch via `runMigrations()` in `_layout.tsx`.

---

## App Store Guide

### The Placeholder Strategy

Before you're ready to launch, submit a minimal build to reserve your app name and bundle ID:

1. **Create App Store Connect listing** with placeholder metadata
2. **Submit a "coming soon" build** - just the onboarding screen is enough
3. **Set release to "Manual"** so it doesn't go live
4. **Benefits**:
   - Reserves your app name globally
   - Gets you through the initial Apple review (often stricter)
   - Lets you test TestFlight distribution
   - Gives you an App Store URL to share early

```bash
# Build and submit placeholder
eas build --platform ios --profile production
eas submit --platform ios
```

### Screenshots

Create App Store screenshots efficiently:

| Tool | Best For | Link |
|------|----------|------|
| **AppScreens** | Quick device frames | appscreens.com |
| **Figma** | Custom designs | figma.com |
| **Rotato** | 3D mockups | rotato.app |
| **Screenshots.pro** | AI-generated | screenshots.pro |

**Required sizes:**
- iPhone 6.7" (1290×2796) - iPhone 15 Pro Max
- iPhone 6.5" (1284×2778) - iPhone 14 Plus  
- iPhone 5.5" (1242×2208) - iPhone 8 Plus
- iPad Pro 12.9" (2048×2732)

### App Review Tips

1. **Provide demo credentials** in App Review notes if login required
2. **Include Privacy Policy URL** (required for auth)
3. **Add camera usage description** explaining the food scanning feature
4. **If using AI**: Mention it's for analysis, not generation

---

## Marketing

See [MARKETING.md](./MARKETING.md) for TikTok UGC scripts and launch strategies.

---

## Supabase Setup

### Required Tables

The app expects a Supabase project with Auth enabled. For account deletion, create this RPC function:

```sql
-- Enable account deletion
CREATE OR REPLACE FUNCTION delete_user()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
AS $$
  DELETE FROM auth.users WHERE id = auth.uid();
$$;
```

### Magic Link Configuration

1. Go to Authentication → URL Configuration
2. Add your app's deep link: `myapp://auth/callback`
3. Set Site URL to your production domain

---

## RevenueCat Setup

1. Create a project at [RevenueCat Dashboard](https://app.revenuecat.com)
2. Add iOS/Android apps and configure App Store Connect / Play Console
3. Create an entitlement called `pro_access`
4. Create products and add them to an Offering
5. Copy API keys to `.env`

---

## Commands Reference

```bash
# Development
npm start                          # Start Metro bundler
npm run lint                       # Run ESLint

# Database
npm run db:generate                # Generate Drizzle migrations

# Building
eas build --platform ios           # Build iOS
eas build --platform android       # Build Android
eas build --platform all           # Build both

# Submitting
eas submit --platform ios          # Submit to App Store
eas submit --platform android      # Submit to Play Store

# Updates (OTA)
eas update --branch production     # Push JS update
```

---

## License

MIT
