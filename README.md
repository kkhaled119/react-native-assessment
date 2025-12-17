# Assessment - React Native Posts App

A React Native application that fetches posts from an API and displays them in a scrollable list. Includes search functionality and Redux state management.

---

## Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** (>= 20) - [Download Node.js](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **React Native development environment** - Follow the [React Native Environment Setup](https://reactnative.dev/docs/environment-setup)
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)

---

## Installation

### Step 1: Navigate to the project folder

```sh
cd <project-folder-name>
```

## Step 2: Install dependencies

npm install

## Step 3: Install iOS dependencies (if using iOS)

cd ios
pod install
cd ..

## step 4 : build for ios

npx react-native run-ios

## Step 4: build for android

npx react-native run-android

## Project Structure

assessment/
├── src/
│ ├── components/
│ ├── redux/
│ │ ├── Slices/ # Redux slices
│ │ ├── thunks/ # Async thunks
│ │ └── store.ts # Redux store configuration
│ └── screens/ # Screen components (PostScreen.tsx)
├── android/ # Android native code
├── ios/ # iOS native code
├── App.tsx # Main app component
└── package.json # Dependencies and scripts
