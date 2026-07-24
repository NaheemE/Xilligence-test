# Acme Dashboard & Users Directory App 👋

A premium, state-of-the-art React Native / Expo application featuring a user directory, stat dashboard, custom drawers, responsive layouts, and dynamic light/dark mode toggling.

---

## 🚀 Key Features

1. **Dashboard & Metrics**:
   - Dynamic stat cards illustrating metrics like total sales, revenue, orders, and customer trends.
   - Clean, grid-based card layout.
2. **Users Directory**:
   - Dynamic list rendering (`FlatList`) with real-time text filter (first name, last name, email).
   - Clean profile avatars and navigation to details.
3. **User Details**:
   - Curved header arc implemented natively for 60fps performance on low-end devices.
   - Counter-scaled details card layout displaying user information.
4. **Authentication & Persistence**:
   - Form validation powered by **Formik** & **Yup**.
   - "Remember Me" credential preservation via high-speed **MMKV** storage.
5. **Interactive Sidebar Drawer**:
   - Animated Settings/Menu drawer.
   - **Dark Mode** toggle switch and a **Log Out** button.
   - Safe-area layout to clear notches, punch-holes, and system navigation bars.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Expo (v57.0.0)](https://docs.expo.dev/) & React Native.
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based navigation: Tabs + Stack).
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) (Super-lightweight state stores).
- **Storage**: [react-native-mmkv](https://github.com/mrousavy/react-native-mmkv) (Fastest persistent key-value store).
- **Forms & Validation**: Formik + Yup.
- **Icons**: Expo Vector Icons (Feather).

---

## 📁 Project Structure

```bash
src/
├── app/                  # Expo Router file-based pages & layouts
│   ├── (tabs)/           # Tab Bar Screens (Dashboard, Users, Favourites, Profile)
│   ├── login/            # Authentication Screen
│   ├── userDetail/       # Detailed User Profile Card Screen
│   └── _layout.tsx       # Root Navigation Stack Layout
├── components/           # Reusable UI Components
│   ├── CustomInput/      # Form TextInputs with icons and error support
│   ├── SafeAreaWrapper/  # Theme & Notch aware safety wrapper
│   ├── SideDrawer/       # Custom Settings Modal drawer
│   ├── StatCard/         # Metric cards
│   ├── TouchableIcon/    # Hit-slop enhanced Feather icon button
│   └── UserListItem/     # User list row item
├── constants/            # Constants (Dynamic Themes)
├── data/                 # Mock database JSONs (login, users, stats)
├── store/                # Zustand stores (themeStore, userStore)
├── styles/               # Theme-aware stylesheet hooks
├── types/                # TypeScript type mappings
└── utils/                # Utility helpers (storage client, search filters)
```

---

## ⚙️ Setup & Installation Instructions

> [!IMPORTANT]
> This project uses **`react-native-mmkv`** for fast key-value persistence. Because it relies on custom native C++ modules, **it cannot run inside the default Expo Go app**. You must run a **Development Build** on a simulator or physical device.

### Prerequisites
- Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or above recommended).
- Set up your native environment for iOS (Xcode) or Android (Android Studio) following the [Expo Native Directory Guide](https://docs.expo.dev/workflow/prebuild/).

### 1. Install Dependencies
In the root directory, install the project dependencies:
```bash
npm install
```

### 2. Generate Native Directories (Prebuild)
Generate the `ios` and `android` platform folders:
```bash
npx expo prebuild
```

### 3. Build and Run the App (Development Build)
Compile and launch the app in your simulator or connected device:

- **For Android Emulator / Device**:
  ```bash
  npx expo run:android
  ```

- **For iOS Simulator / Device**:
  ```bash
  npx expo run:ios
  ```

---

## 🧹 Quality Assurance & Checks

### Run Linter
To verify code formatting and identify syntax errors:
```bash
npm run lint
```

### Run TypeScript Compilation Check
To verify type safety across the entire application:
```bash
npx tsc --noEmit
```
