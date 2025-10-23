# Troubleshooting Guide - Zero Treta

## Common Issues and Solutions

### 1. Dependencies Installation Issues

#### Issue: `ERESOLVE unable to resolve dependency tree`
**Solution:**
```bash
npm install --legacy-peer-deps
```

**Why this happens:** React Native and its ecosystem sometimes have peer dependency conflicts between packages. The `--legacy-peer-deps` flag tells npm to use the old dependency resolution algorithm.

---

### 2. Metro Bundler Issues

#### Issue: Metro won't start or is stuck
**Solutions:**

**Option A - Clear cache:**
```bash
npx expo start --clear
# or
npx expo start -c
```

**Option B - Reset everything:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install --legacy-peer-deps

# Clear all caches
npx expo start --clear
```

**Option C - Port already in use:**
```bash
# Windows - Find and kill process on port 8081
netstat -ano | findstr :8081
taskkill //PID <PID_NUMBER> //F

# Then restart
npx expo start
```

---

### 3. Google Maps Not Showing

#### Issue: Map appears blank or shows "Google Maps Platform rejected your request"

**Solution 1 - Add API Keys:**

Edit `app.json` and add your Google Maps API keys:

```json
{
  "expo": {
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_ACTUAL_ANDROID_API_KEY"
        }
      }
    },
    "ios": {
      "config": {
        "googleMapsApiKey": "YOUR_ACTUAL_IOS_API_KEY"
      }
    }
  }
}
```

**Solution 2 - Enable Required APIs:**

Go to [Google Cloud Console](https://console.cloud.google.com/):
1. Select your project
2. Go to "APIs & Services" → "Library"
3. Enable these APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Maps JavaScript API (for web)

**Solution 3 - Enable Billing:**

Google Maps requires billing to be enabled (they provide $200 free credits per month):
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Go to "Billing"
3. Link a billing account

**Solution 4 - Check API Key Restrictions:**

Make sure your API key isn't too restricted:
1. Go to "APIs & Services" → "Credentials"
2. Click on your API key
3. Under "Application restrictions", select "None" (for development)
4. Under "API restrictions", select "Don't restrict key" (for development)

---

### 4. Expo Go Connection Issues

#### Issue: "Unable to connect to Metro bundler"

**Solutions:**

1. **Make sure phone and computer are on the same WiFi network**

2. **Restart Expo:**
   ```bash
   # Press Ctrl+C to stop
   npx expo start
   ```

3. **Use tunnel mode (slower but more reliable):**
   ```bash
   npx expo start --tunnel
   ```

4. **Try localhost connection:**
   - In Expo Go app, go to "Enter URL manually"
   - Enter: `exp://YOUR_COMPUTER_IP:8081`
   - Find your IP with: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)

---

### 5. React Native Vector Icons Not Showing

#### Issue: Icons appear as "?" or boxes

**Solution for Expo (Recommended):**

Expo handles fonts automatically. If icons don't show:

1. Make sure you're using supported icon sets
2. Restart the Metro bundler
3. Try clearing cache: `npx expo start -c`

**Solution for bare React Native:**

```bash
npx react-native-asset
```

---

### 6. Bottom Sheet Modal Not Working

#### Issue: Modal doesn't open or crashes

**Checklist:**

1. **GestureHandlerRootView wraps the app:**
   ```javascript
   // In App.js
   import { GestureHandlerRootView } from 'react-native-gesture-handler';

   <GestureHandlerRootView style={{ flex: 1 }}>
     {/* Your app */}
   </GestureHandlerRootView>
   ```

2. **BottomSheetModalProvider wraps navigation:**
   ```javascript
   import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

   <BottomSheetModalProvider>
     <NavigationContainer>
       {/* Your screens */}
     </NavigationContainer>
   </BottomSheetModalProvider>
   ```

3. **Reanimated plugin in babel.config.js:**
   ```javascript
   module.exports = {
     presets: ['babel-preset-expo'],
     plugins: ['react-native-reanimated/plugin'], // Must be last
   };
   ```

---

### 7. Package Version Warnings

#### Issue: "expo-image-picker@15.0.7 - expected version: ~15.1.0"

**Solution:**

These warnings are usually safe to ignore during development. To fix:

```bash
npx expo install --fix
```

This will update all packages to compatible versions for your Expo SDK.

---

### 8. Build Errors

#### Issue: "Execution failed for task ':app:processDebugManifest'"

**Solution:**

1. **Check Google Maps API key is added to app.json**

2. **For native builds, rebuild:**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npx expo run:android
   ```

3. **Make sure you have Android SDK installed:**
   - Open Android Studio
   - Go to Tools → SDK Manager
   - Install Android SDK Platform 33 (or latest)

---

### 9. iOS Specific Issues

#### Issue: "CocoaPods could not find compatible versions for pod"

**Solution:**

```bash
cd ios
pod deintegrate
pod install
cd ..
npx expo run:ios
```

#### Issue: "The operation couldn't be completed"

**Solution:**

```bash
# Clean build folder
rm -rf ios/build

# Reinstall pods
cd ios
rm -rf Pods
pod install --repo-update
cd ..
```

---

### 10. Performance Issues

#### Issue: App is slow or laggy

**Solutions:**

1. **Enable Hermes (JavaScript engine):**
   Already enabled in Expo by default

2. **Use development build instead of Expo Go:**
   ```bash
   npx expo run:android
   # or
   npx expo run:ios
   ```

3. **Disable remote debugging:**
   - In the app, shake device
   - Disable "Remote JS Debugging"

4. **Profile with Flipper:**
   - Install Flipper: https://fbflipper.com/
   - Enable Flipper in your app

---

### 11. Network Errors

#### Issue: "Network request failed" when calling APIs

**Solutions:**

1. **Android - Allow cleartext traffic:**

   For development, modify `android/app/src/main/AndroidManifest.xml`:
   ```xml
   <application
     android:usesCleartextTraffic="true"
     ...
   ```

2. **iOS - Allow arbitrary loads:**

   For development, modify `ios/YourApp/Info.plist`:
   ```xml
   <key>NSAppTransportSecurity</key>
   <dict>
     <key>NSAllowsArbitraryLoads</key>
     <true/>
   </dict>
   ```

3. **Check your API endpoint is accessible:**
   ```bash
   curl YOUR_API_URL
   ```

---

### 12. TypeScript Errors (If you add TypeScript)

#### Issue: "Cannot find module" or type errors

**Solution:**

```bash
# Install TypeScript types
npm install --save-dev @types/react @types/react-native

# Generate tsconfig.json
npx tsc --init
```

---

## Debug Mode Commands

### Useful Commands During Development

```bash
# Start with cache cleared
npx expo start -c

# Start in tunnel mode (for connection issues)
npx expo start --tunnel

# Start on specific platform
npx expo start --android
npx expo start --ios
npx expo start --web

# Run on physical device without Expo Go
npx expo run:android
npx expo run:ios

# Check for outdated packages
npx expo install --check

# Fix package versions
npx expo install --fix

# Doctor - check your environment
npx expo-doctor
```

---

## Environment Setup Issues

### Android

**Issue: "ANDROID_HOME is not set"**

**Solution:**

1. Install Android Studio
2. Set environment variables:

**Windows:**
```bash
ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools
```

**Mac/Linux:**
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
```

### iOS (macOS only)

**Issue: "Xcode not found"**

**Solution:**

1. Install Xcode from Mac App Store
2. Install command line tools:
   ```bash
   xcode-select --install
   ```
3. Accept license:
   ```bash
   sudo xcodebuild -license accept
   ```

---

## Getting More Help

### Resources

1. **Expo Documentation:** https://docs.expo.dev/
2. **React Native Documentation:** https://reactnative.dev/
3. **Stack Overflow:** https://stackoverflow.com/questions/tagged/expo
4. **Expo Forums:** https://forums.expo.dev/

### Debug Information to Include When Asking for Help

When seeking help, provide:

1. **Error message** (full stack trace)
2. **Operating system** (Windows, macOS, Linux)
3. **Node version:** `node --version`
4. **npm version:** `npm --version`
5. **Expo version:** Check `package.json`
6. **Steps to reproduce** the issue
7. **What you've already tried**

### Collect Debug Info

```bash
# Get system info
npx expo-doctor

# Get environment info
npx react-native info

# Check Node version
node --version

# Check npm version
npm --version
```

---

## Still Having Issues?

If none of these solutions work:

1. **Start fresh:**
   ```bash
   # Backup your src/ folder first!
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps
   npx expo start -c
   ```

2. **Check the project documentation:**
   - [README.md](README.md)
   - [QUICKSTART.md](QUICKSTART.md)
   - [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

3. **Create a minimal reproduction:**
   - Comment out components one by one
   - Find which component causes the issue
   - Debug that specific component

4. **Check GitHub issues:**
   - Search the library's GitHub issues
   - Someone may have already solved your problem

Good luck! 🚀
