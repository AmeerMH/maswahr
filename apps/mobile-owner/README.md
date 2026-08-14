# مشوار للمعارض — Owner Mobile App

Expo WebView shell that wraps the `/owner` dashboard surface of the deployed Mishwar web app.

## Quick start

```bash
# Install dependencies (from this directory)
npx expo install   # or: npm install

# Set the deployed domain
export EXPO_PUBLIC_APP_URL=https://mishwar.jo   # or your dev tunnel URL

# Launch
npx expo start
```

Press `i` for iOS Simulator, `a` for Android emulator, or scan the QR code with
the Expo Go app on a physical device.

## Environment

| Variable              | Default                  | Description                        |
|-----------------------|--------------------------|------------------------------------|
| `EXPO_PUBLIC_APP_URL` | `http://localhost:3000`  | Base URL of the deployed Next.js app |

Set this to the production domain (e.g. `https://mishwar.jo`) before building a
production binary.

## Build for stores

```bash
npx eas build --platform all
```

Requires an Expo / EAS account and `eas.json` configuration (not included here).
