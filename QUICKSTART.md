# Zero Treta - Quick Start Guide

## What Was Installed

All dependencies have been successfully installed! The project is ready to run.

## Current Status

✅ Dependencies installed (1126 packages)
✅ Project structure created
✅ All components and screens implemented
✅ Theme configuration set up
⚠️ Google Maps API keys needed (see below)

## Running the App

### Option 1: Using Expo Go (Recommended for Quick Testing)

1. **Install Expo Go on your phone:**
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Scan the QR code:**
   - On Android: Use the Expo Go app to scan the QR code
   - On iOS: Use the Camera app to scan, then open in Expo Go

### Option 2: Using Android Emulator

1. **Install Android Studio** and create a virtual device

2. **Start the emulator** from Android Studio

3. **Run the app:**
   ```bash
   npx expo start --android
   ```

### Option 3: Using iOS Simulator (macOS only)

1. **Install Xcode** from the Mac App Store

2. **Run the app:**
   ```bash
   npx expo start --ios
   ```

## Important: Google Maps API Configuration

⚠️ **The app will not show maps until you configure Google Maps API keys!**

### Step 1: Get a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable these APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
4. Create credentials (API Key)
5. (Optional) Restrict the API key to your app's bundle identifier

### Step 2: Add API Keys to the Project

Edit [app.json](app.json) and replace the placeholders:

```json
{
  "expo": {
    "ios": {
      "config": {
        "googleMapsApiKey": "YOUR_ACTUAL_IOS_API_KEY_HERE"
      }
    },
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_ACTUAL_ANDROID_API_KEY_HERE"
        }
      }
    }
  }
}
```

### Step 3: Rebuild the App

After adding the API keys:
```bash
npx expo start -c
```

The `-c` flag clears the cache.

## Troubleshooting

### Issue: "Unable to find expo in this project"
**Solution:** Run `npm install --legacy-peer-deps`

### Issue: Metro bundler won't start
**Solution:**
```bash
# Clear cache and restart
npx expo start -c
```

### Issue: Maps don't show
**Solutions:**
1. Make sure you added valid Google Maps API keys
2. Enable billing on your Google Cloud project (required for Maps API)
3. Enable the correct APIs (Maps SDK for Android/iOS)
4. Check that the APIs are not restricted incorrectly

### Issue: "Network response timed out"
**Solution:** Make sure your computer and phone are on the same WiFi network

### Issue: Dependency warnings
**Solution:** These are mostly deprecation warnings and won't affect functionality. You can ignore them for now.

## Project Structure Overview

```
zerro-treta-app/
├── src/
│   ├── screens/
│   │   └── DashboardScreen.js      # Main map screen
│   ├── components/
│   │   ├── Header.js               # Search bar + profile
│   │   ├── ActionMenu.js           # 4 action buttons
│   │   ├── SOSButton.js            # Emergency button
│   │   ├── NavigationCard.js       # Route information card
│   │   ├── ReportModal.js          # Report incident modal
│   │   └── ParkingModal.js         # Parking selection modal
│   └── constants/
│       └── theme.js                # App styling constants
├── App.js                          # Root component
├── package.json                    # Dependencies
├── app.json                        # Expo configuration
└── babel.config.js                 # Babel config
```

## Available Features (Frontend Only)

The following features are **implemented in the UI** but need backend integration:

1. ✅ **Map Display** - Full-screen Google Maps
2. ✅ **Incident Reporting** - Modal with categories, description, media upload
3. ✅ **Parking Finder** - List of safe parking locations
4. ✅ **Navigation Card** - Route display with time and distance
5. ✅ **SOS Button** - Emergency alert button
6. ⏳ **Heatmap** - UI ready, needs data integration
7. ⏳ **Guardião Mode** - Button ready, needs implementation
8. ⏳ **User Profile** - Button ready, needs screen

## Next Steps for Development

### Backend Integration TODOs

See the main [README.md](README.md) for detailed backend integration tasks.

### Quick Customization

1. **Change Colors:** Edit [src/constants/theme.js](src/constants/theme.js)
2. **Modify Map Center:** Edit `FORTALEZA_COORDS` in [src/screens/DashboardScreen.js](src/screens/DashboardScreen.js)
3. **Update Parking Data:** Edit `PARKING_DATA` in [src/components/ParkingModal.js](src/components/ParkingModal.js)

## Testing Checklist

Once you have the app running, test these features:

- [ ] App loads without errors
- [ ] Map displays centered on Fortaleza
- [ ] Search bar is visible and tappable
- [ ] 4 action buttons (Guardião, Rotas, Reporte, Estacione) work
- [ ] Tapping "Reporte" opens the bottom sheet modal
- [ ] Can select incident categories in the report modal
- [ ] Tapping "Estacione" opens the parking modal
- [ ] Parking list displays with security badges
- [ ] SOS button is visible in bottom-right corner
- [ ] All icons display correctly

## Getting Help

If you run into issues:

1. Check this guide first
2. Read the main [README.md](README.md)
3. Check Expo documentation: https://docs.expo.dev/
4. Check React Native Maps docs: https://github.com/react-native-maps/react-native-maps

## Performance Tips

- The app uses React Native Reanimated for smooth animations
- Bottom sheets are lazy-loaded for better performance
- Maps render on demand
- All components use React hooks for optimal performance

Enjoy building Zero Treta! 🚀
