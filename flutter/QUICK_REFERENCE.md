# 🚀 QUICK REFERENCE CARD

## Start Here (Copy-Paste)

```bash
cd flutter
flutter pub get
flutter run
```

---

## 📍 Core Files

| File                   | Purpose                  | Location                            |
| ---------------------- | ------------------------ | ----------------------------------- |
| **main.dart**          | App entry point          | `lib/main.dart`                     |
| **theme.dart**         | Colors + typography      | `lib/config/theme.dart`             |
| **routes.dart**        | Navigation + transitions | `lib/config/routes.dart`            |
| **custom_button.dart** | Button component         | `lib/components/custom_button.dart` |
| **custom_card.dart**   | Card components          | `lib/components/custom_card.dart`   |

---

## 🎬 Screen Locations

### Featured (⭐ Fully Built)

- Elder Home: `lib/screens/elder/elder_home_screen.dart`
- Caregiver Dashboard: `lib/screens/caregiver/caregiver_dashboard_screen.dart`
- Medicine Reminder: `lib/screens/elder/medicine_reminder_screen.dart`
- SOS Active: `lib/screens/elder/sos_active_screen.dart`
- Wellness Check: `lib/screens/elder/wellbeing_check_screen.dart`

### Auth (✅ Complete)

- Splash: `lib/screens/auth/splash_screen.dart`
- Login: `lib/screens/auth/login_screen.dart`
- Role Selection: `lib/screens/auth/role_selection_screen.dart`
- Screen Directory: `lib/screens/screen_directory_screen.dart`

### Others (✅ Template Ready)

- `lib/screens/caregiver/` - 9 screens
- `lib/screens/family/` - 3 screens
- `lib/screens/nurse/` - 2 screens

---

## 🎨 Change Something

### Change Primary Color

```dart
// File: lib/config/theme.dart
// Find: static const Color primary = Color(0xFF030213);
// Change to: static const Color primary = Color(0xFFYOURCOLOR);
// Then: Press 'r' in terminal (hot reload)
```

### Add New Route

```dart
// File: lib/config/routes.dart
// Add to AppRoutes class:
static const String newScreen = '/new-screen';

// Add to appRoutes list:
GetPage(
  name: AppRoutes.newScreen,
  page: () => NewScreen(),
  transition: Transition.rightToLeft,
  transitionDuration: Duration(milliseconds: 500),
)
```

### Change Transition

```dart
// File: lib/config/routes.dart
// Change these properties in GetPage:
transition: Transition.zoom,              // zoom, fade, rightToLeft
transitionDuration: Duration(milliseconds: 400),  // milliseconds
```

---

## 📱 All Transitions

| Transition      | Duration | Used For            |
| --------------- | -------- | ------------------- |
| **rightToLeft** | 500ms    | Standard navigation |
| **zoom**        | 400ms    | Alerts, SOS, urgent |
| **fade**        | 500ms    | App launch          |

---

## 🎯 Button Variants

```dart
CustomButton(
  label: 'Click Me',
  variant: ButtonVariant.primary,        // primary, secondary, outline, destructive, ghost
  size: ButtonSize.medium,               // small, medium, large, extraLarge
  onPressed: () => print('Tapped!'),
  prefixIcon: Icons.check,              // optional
)
```

---

## 💳 Card Variants

```dart
// Regular Card
CustomCard(
  child: Text('Content here'),
  onTap: () => print('Tapped'),
  backgroundColor: AppTheme.primary,
)

// Alert Card
AlertCard(
  message: 'Alert message',
  type: AlertType.error,                 // error, warning, info, success
  time: '2 hours ago',
)
```

---

## 📊 Color Reference

```dart
// Primary
AppTheme.primary         // #030213
AppTheme.secondary       // #F3F3F9

// Semantic
AppTheme.success         // #22C55E (green)
AppTheme.warning         // #F59E0B (amber)
AppTheme.destructive     // #D4183D (red)
AppTheme.info            // #3B82F6 (blue)

// Role Colors
AppTheme.elders          // #A855F7 (purple)
AppTheme.caregiver       // #3B82F6 (blue)
AppTheme.family          // #22C55E (green)
AppTheme.nurse           // #EF4444 (red)
```

---

## 🔗 Navigation

```dart
// Simple navigation
Get.toNamed(AppRoutes.elderHome);

// With parameters
Get.toNamed(
  AppRoutes.elderProfile,
  arguments: {'userId': '123'}
);

// Back
Get.back();

// Close all and go to
Get.offNamed(AppRoutes.splash);
```

---

## 📚 Documentation Map

- **README.md** - Start here (5 min)
- **GETTING_STARTED.md** - Detailed setup (10 min)
- **COMPLETE_OVERVIEW.md** - Everything (30 min)
- **TRANSITIONS_GUIDE.md** - Animations (10 min)
- **BACKEND_INTEGRATION_GUIDE.md** - API setup (15 min)
- **ARCHITECTURE_SUMMARY.md** - Full details (20 min)
- **PROJECT_SUMMARY.md** - File inventory (10 min)

---

## 🔧 Hot Reload

During development, keep terminal open:

```bash
$ flutter run
# App starts
# Edit a file
# Press 'r' in terminal
# App updates instantly!
```

---

## 📞 Quick Checklist

- ✅ `flutter pub get` - Dependencies installed
- ✅ `flutter run` - App running
- ✅ Screen Directory visible - Can test all screens
- ✅ Transitions smooth - No jank
- ✅ Colors correct - Match design
- ✅ Buttons responsive - Tap works

---

## 🎯 Next Steps

1. Run the app
2. Explore Screen Directory
3. Customize colors if needed
4. Connect backend APIs (see BACKEND_INTEGRATION_GUIDE.md)
5. Deploy!

---

## 💡 Pro Tips

- Theme colors are in ONE file: `theme.dart`
- All routes are in ONE file: `routes.dart`
- Test any screen via Screen Directory
- Use hot reload constantly
- Components are reusable everywhere

---

**Everything is ready. Get started with:**

```bash
cd flutter && flutter run
```

**Happy coding! 🚀**
