# FreshKeep <picture><source media="(prefers-color-scheme: dark)" srcset="assets/images/notification-icon.png"><source media="(prefers-color-scheme: light)" srcset="assets/images/android-icon-monochrome.png"><img alt="FreshKeep icon" src="assets/images/android-icon-monochrome.png" width="32"></picture>

**Know what is expiring before it does.**

FreshKeep is a cross-platform mobile pantry and expiration-tracking application built with **React Native**, **Expo Router**, **TypeScript**, and **Firebase**. It helps users log groceries and household items, monitor upcoming expiry dates at a glance, receive timely reminder notifications, and track consumed versus wasted items to reduce food waste.

---

## Features

- **Private User Accounts:** Secure email/password registration, login, password reset, and persistent user sessions backed by Firebase Authentication and AsyncStorage.
- **Smart Expiry Dashboard:** Hero summary card highlighting items expiring within your configured window alongside categorized **Use soon** and **Later** lists.
- **Full CRUD Item Management:** Create, view, edit, and delete pantry items with real-time synchronization in Cloud Firestore.
- **Consumption & Waste History:** Automatically tracks **Consumed** and **Expired** items with summary statistics (e.g., eaten vs. wasted) so you can see your household habits over time.
- **Custom Reminder Notifications:** Choose your preferred daily reminder time and lead-time window (`1 day`, `2 days`, `3 days`, or `7 days` before expiry) using `expo-notifications`.
- **Clean State & Navigation Architecture:** Built with Expo Router file-based navigation (Auth Stack + Bottom Tabs) and dedicated React Context providers (`AuthContext`, `ItemContext`, `SettingsContext`).

---

## Screenshots

|                                   Login                                    |                                    Create Account                                    |                                   Home Dashboard                                   |                                    History                                     |                               Settings & Reminders                               |
| :------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------: | :----------------------------------------------------------------------------: | :------------------------------------------------------------------------------: |
| <img src="assets/screenshots/login.jpeg" alt="Login Screen" width="180" /> | <img src="assets/screenshots/signup.jpeg" alt="Create Account Screen" width="180" /> | <img src="assets/screenshots/home.jpeg" alt="Home Dashboard Screen" width="180" /> | <img src="assets/screenshots/history.jpeg" alt="History Screen" width="180" /> | <img src="assets/screenshots/settings.jpeg" alt="Settings Screen" width="180" /> |

---

## How It Works

1. **Authenticate Your Account:** Create an account or log in via Firebase Authentication. Your session persists locally via AsyncStorage while your pantry data stays isolated to your user UID in Cloud Firestore.
2. **Add & Manage Pantry Items:** Tap **+ Add item** on the Home screen to record an item's name, notes/brand, category icon, and expiration date. Tap any item card to view, update, mark as consumed, or delete it.
3. **Smart Sorting & Scheduled Reminders:** FreshKeep calculates remaining days automatically—grouping urgent items under **Use soon** and upcoming items under **Later**—while scheduling local push notifications based on the reminder time and day window set in **Settings**.
4. **Review History:** Monitor your consumption habits in the **History** tab, where eaten items appear under **Consumed** and past-due items are logged under **Expired**.

---

## Tech Stack

- **Frontend:** React Native, Expo, Expo Router, TypeScript
- **Backend & Database:** Firebase Authentication, Cloud Firestore
- **Local Storage & Device APIs:** `@react-native-async-storage/async-storage`, `expo-notifications`
- **Validation & Icons:** Zod, `@expo/vector-icons` (Ionicons & MaterialIcons)
- **Build & Distribution:** Expo Application Services (EAS Build — Android APK)

---

## Project Structure

```text
freshkeep-app/
├── assets/
│   ├── images/               # App icons, splash screen, and static assets
│   └── screenshots/          # App UI screenshots displayed in README
├── src/
│   ├── app/                  # Expo Router file-based navigation & screens
│   │   ├── (auth)/           # Authentication flow (login.tsx, signup.tsx)
│   │   ├── (tabs)/           # Main bottom tab screens (home.tsx, history.tsx, settings.tsx)
│   │   ├── [id].tsx          # Item detail, edit, consume, and delete screen
│   │   ├── newitem.tsx       # Create new pantry item screen
│   │   ├── _layout.tsx       # Root layout and global context providers
│   │   └── index.tsx         # Entry auth redirect screen
│   ├── components/           # Reusable UI components (HeroCard.tsx, ItemCard.tsx)
│   ├── constants/            # Theme palette, typography/tone, and category icons
│   ├── context/              # Global state (AuthContext, ItemContext, SettingsContext)
│   ├── hooks/                # Custom hooks (useAuth, useItems, useSettings)
│   ├── services/             # Firebase config, Auth, Firestore CRUD, Notifications & Settings
│   ├── types/                # TypeScript interfaces (item.ts, settings.ts)
│   └── utils/                # Date calculations, item status helpers, and Zod schemas
├── app.json                  # Expo configuration
├── eas.json                  # EAS Build profiles
└── package.json              # Dependencies and scripts
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/)
- [Expo Go](https://expo.dev/go) on Android/iOS, or an Android Studio Emulator
-  [Firebase](https://firebase.google.com/) project (Authentication + Firestore)

---

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kalpanath-selvaraja/freshkeep-app.git
   cd freshkeep-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Open the [Firebase Console](https://console.firebase.google.com/) and select or create your Firebase project.
   - Enable **Email/Password Authentication** and **Cloud Firestore**.
   - Verify your Firebase configuration credentials in `src/services/firebase.tsx`.

4. **Start the development server**
   ```bash
   npx expo start
   ```
   - Scan the QR code with **Expo Go** on your mobile device, or press `a` in the terminal to launch on an Android Emulator.

---

## Android APK Build

A standalone Android `.apk` compiled via **EAS Build** (`preview` profile) is available for direct installation without Expo Go:

- **Download APK:** [GitHub Releases](https://github.com/kalpanath-selvaraja/freshkeep-app/releases)

To build a new `.apk` locally with EAS CLI:
```bash
eas build --platform android --profile preview
```

---

## Coursework Details

- **Module:** ITS 2127 – Advanced Mobile Developer (IJSE)
- **Author:** Kalpanath Selvaraja
