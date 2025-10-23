# Component Hierarchy & Data Flow

## Component Tree

```
App.js (Root)
├── NavigationContainer
    └── StackNavigator
        └── DashboardScreen
            ├── MapView (react-native-maps)
            │   └── [Heatmap Layer - TODO]
            │
            ├── Header (Floating Top)
            │   ├── SearchBar (TextInput)
            │   └── ProfileButton (TouchableOpacity)
            │
            ├── ActionMenu (Floating Below Header)
            │   ├── GuardiãoButton
            │   ├── RotasButton
            │   ├── ReporteButton
            │   └── EstacioneButton
            │
            ├── NavigationCard (Conditional - Floating Bottom)
            │   ├── RouteInfo
            │   │   ├── TimeDisplay
            │   │   └── DistanceDisplay
            │   └── ActionButtons
            │       ├── StartNavigationButton
            │       └── ReportButton
            │
            ├── SOSButton (Floating Bottom-Right)
            │
            └── BottomSheetModals
                ├── ReportModal
                │   ├── Header
                │   ├── CategoryGrid
                │   │   ├── AssaultButton
                │   │   ├── SuspiciousButton
                │   │   ├── VandalismButton
                │   │   └── LightingButton
                │   ├── DescriptionInput
                │   ├── MediaUploadButton
                │   └── SubmitButton
                │
                └── ParkingModal
                    ├── Header
                    └── ParkingList (FlatList)
                        └── ParkingItem (x4+ items)
                            ├── ParkingHeader
                            │   ├── Name & Icon
                            │   └── SecurityBadge
                            ├── Details (Distance, Price)
                            ├── Features (Tags)
                            └── SelectButton
```

## Component Props & State

### DashboardScreen
**State:**
```javascript
rotaDefinida: boolean          // Shows/hides NavigationCard
searchQuery: string            // Search input value
```

**Refs:**
```javascript
reportModalRef                 // Controls ReportModal
parkingModalRef                // Controls ParkingModal
```

**Callbacks:**
```javascript
handleOpenReport()             // Opens report modal
handleOpenParking()            // Opens parking modal
handleGuardiao()               // Guardião feature
handleRotas()                  // Route selection
handleSOS()                    // Emergency alert
handleProfile()                // Navigate to profile
handleSearch(text)             // Location search
handleStartNavigation()        // Begin navigation
```

---

### Header
**Props:**
```javascript
searchQuery: string            // Current search text
onSearchChange: (text) => {}   // Search handler
onProfilePress: () => {}       // Profile button handler
```

---

### ActionMenu
**Props:**
```javascript
onGuardiaoPress: () => {}      // Guardião handler
onRotasPress: () => {}         // Routes handler
onReportePress: () => {}       // Report handler
onEstacionePress: () => {}     // Parking handler
```

---

### SOSButton
**Props:**
```javascript
onPress: () => {}              // SOS alert handler
```

---

### NavigationCard
**Props:**
```javascript
route: {
  time: string                 // "15:00"
  distance: string             // "5.2 Km"
}
onStartNavigation: () => {}    // Start navigation handler
onReport: () => {}             // Report during navigation
```

---

### ReportModal
**Props:**
```javascript
ref: RefObject                 // For open/close control
```

**Internal State:**
```javascript
selectedCategory: string       // 'assault', 'suspicious', etc.
description: string            // User's description text
```

**Methods:**
```javascript
handleSubmit()                 // Submit report to API
handleAddMedia()               // Open image picker
```

---

### ParkingModal
**Props:**
```javascript
ref: RefObject                 // For open/close control
```

**Data:**
```javascript
PARKING_DATA: Array<{
  id: string
  name: string
  securityLevel: 'high' | 'medium' | 'low'
  distance: string
  features: string[]
  price: string
}>
```

**Methods:**
```javascript
handleSelectParking(parking)   // Select and navigate to parking
```

---

## Data Flow Diagram

```
User Interaction
      ↓
Component Handler
      ↓
State Update / Callback
      ↓
UI Re-render / Modal Open
      ↓
[API Call - TODO]
      ↓
Response Processing
      ↓
State Update
      ↓
UI Update
```

## Event Flow Examples

### Example 1: Opening Report Modal
```
User taps "Reporte" button
      ↓
ActionMenu fires onReportePress()
      ↓
DashboardScreen.handleOpenReport()
      ↓
reportModalRef.current.present()
      ↓
ReportModal slides up from bottom
```

### Example 2: Submitting Incident Report
```
User selects category in ReportModal
      ↓
setSelectedCategory('assault')
      ↓
User types description
      ↓
setDescription(text)
      ↓
User taps "Enviar Relato"
      ↓
ReportModal.handleSubmit()
      ↓
[API POST /reports - TODO]
      ↓
Reset form state
      ↓
reportModalRef.current.dismiss()
      ↓
Modal slides down
```

### Example 3: Starting Navigation
```
User taps "Rotas" button
      ↓
DashboardScreen.handleRotas()
      ↓
setRotaDefinida(true)
      ↓
NavigationCard appears
      ↓
User taps "Iniciar Navegação"
      ↓
NavigationCard.onStartNavigation()
      ↓
DashboardScreen.handleStartNavigation()
      ↓
[Start navigation service - TODO]
```

## State Management

Currently using **local component state** with `useState`.

### For Production, Consider:
- **Context API** - For user auth, theme
- **Redux** - For complex state (incidents, routes)
- **React Query** - For server state
- **Zustand** - Lightweight alternative to Redux

## Styling Architecture

```
theme.js (Single source of truth)
    ↓
COLORS ──────→ Component styles
SIZES ───────→ Component styles
SPACING ─────→ Component styles
SHADOWS ─────→ Component styles
```

### Example Usage:
```javascript
import { COLORS, SIZES, SPACING } from '../constants/theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    padding: SPACING.md,
  }
});
```

## Navigation Flow

```
App Launch
    ↓
App.js initializes
    ↓
NavigationContainer wraps app
    ↓
BottomSheetModalProvider wraps navigation
    ↓
StackNavigator loads
    ↓
DashboardScreen renders (initial route)
    ↓
[Future: Add more screens]
```

## Modal Management Pattern

Using `@gorhom/bottom-sheet` with refs:

```javascript
// 1. Create ref
const modalRef = useRef(null);

// 2. Open modal
const handleOpen = () => {
  modalRef.current?.present();
};

// 3. Close modal
const handleClose = () => {
  modalRef.current?.dismiss();
};

// 4. Attach ref to modal
<BottomSheetModal ref={modalRef}>
  {/* Content */}
</BottomSheetModal>
```

## Performance Optimizations

### Current
1. **useCallback** - Prevents unnecessary re-renders
   ```javascript
   const handlePress = useCallback(() => {
     // handler
   }, [dependencies]);
   ```

2. **useMemo** - Memoizes expensive calculations
   ```javascript
   const snapPoints = useMemo(() => ['50%', '90%'], []);
   ```

3. **Conditional Rendering** - Only show NavigationCard when needed
   ```javascript
   {rotaDefinida && <NavigationCard />}
   ```

### Future Optimizations
- React.memo for pure components
- FlatList virtualization for large lists
- Image lazy loading
- Code splitting with React.lazy

## Error Boundaries

**TODO:** Add error boundaries around:
- MapView (graceful fallback if maps fail)
- Modals (prevent crashes from form errors)
- API calls (network error handling)

Example:
```javascript
<ErrorBoundary fallback={<ErrorScreen />}>
  <DashboardScreen />
</ErrorBoundary>
```

## Accessibility Tree

```
DashboardScreen
├─ MapView [accessible={true}]
├─ Header
│  ├─ TextInput [accessibilityLabel="Buscar localização"]
│  └─ TouchableOpacity [accessibilityLabel="Perfil"]
├─ ActionMenu
│  ├─ ActionButton [accessibilityLabel="Guardião"]
│  ├─ ActionButton [accessibilityLabel="Rotas"]
│  ├─ ActionButton [accessibilityLabel="Reporte"]
│  └─ ActionButton [accessibilityLabel="Estacione"]
└─ SOSButton [accessibilityLabel="Emergência SOS" accessibilityRole="button"]
```

**TODO:** Add proper accessibility labels to all interactive elements.

## Component Responsibilities

| Component | Responsibility | Pure/Stateful |
|-----------|---------------|---------------|
| App | App initialization, providers | Stateful |
| DashboardScreen | Main screen logic, state management | Stateful |
| Header | Display search/profile UI | Pure |
| ActionMenu | Display action buttons | Pure |
| SOSButton | Display SOS button | Pure |
| NavigationCard | Display route info | Pure |
| ReportModal | Incident reporting form | Stateful |
| ParkingModal | Parking selection list | Stateful |

## Import Dependencies Graph

```
DashboardScreen
    ↓ imports
    ├── Header
    ├── ActionMenu
    ├── SOSButton
    ├── NavigationCard
    ├── ReportModal
    ├── ParkingModal
    └── theme

All Components
    ↓ import
    └── theme (COLORS, SIZES, SPACING, SHADOWS)

Modals
    ↓ import
    └── @gorhom/bottom-sheet
```

## File Dependencies

```
App.js
├── depends on: react-navigation, bottom-sheet
└── imports: DashboardScreen

DashboardScreen.js
├── depends on: react-native-maps
├── imports: All 6 components
└── imports: theme

Components/*.js
├── depends on: react-native, vector-icons
└── imports: theme

theme.js
└── depends on: (none - pure constants)
```

This creates a clean, unidirectional dependency flow with `theme.js` at the foundation.

---

**Use this diagram to:**
- Understand component relationships
- Plan new features
- Debug data flow issues
- Onboard new developers
