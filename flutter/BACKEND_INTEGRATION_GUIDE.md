# Backend Integration Guide

## 🔌 Connecting to Your Backend API

This guide shows how to integrate your Flutter app with a backend API for authentication, data fetching, and real-time updates.

---

## 1. Create API Service Layer

Create `lib/services/api_service.dart`:

```dart
import 'package:dio/dio.dart';
import 'package:get/get.dart';

class ApiService {
  static const String baseUrl = 'https://api.carease.com/v1';
  static const String apiKey = 'your-api-key';

  late Dio _dio;

  ApiService() {
    _dio = Dio(
      BaseOptions(
        baseUrl: baseUrl,
        connectTimeout: const Duration(seconds: 10),
        receiveTimeout: const Duration(seconds: 10),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-API-Key': apiKey,
        },
      ),
    );

    // Add interceptors for logging and error handling
    _dio.interceptors.add(LogInterceptor(responseBody: true));
    _dio.interceptors.add(_AuthInterceptor());
  }

  // Authentication Endpoints
  Future<LoginResponse> login(String email, String password) async {
    try {
      final response = await _dio.post(
        '/auth/login',
        data: {
          'email': email,
          'password': password,
        },
      );
      return LoginResponse.fromJson(response.data);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<void> logout() async {
    try {
      await _dio.post('/auth/logout');
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  // Elder Endpoints
  Future<List<Medicine>> fetchMedicines() async {
    try {
      final response = await _dio.get('/elder/medicines');
      return List.from(response.data)
          .map((m) => Medicine.fromJson(m))
          .toList();
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<void> markMedicineTaken(String medicineId) async {
    try {
      await _dio.post('/elder/medicines/$medicineId/taken');
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  // Caregiver Endpoints
  Future<List<Alert>> fetchAlerts() async {
    try {
      final response = await _dio.get('/caregiver/alerts');
      return List.from(response.data)
          .map((a) => Alert.fromJson(a))
          .toList();
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<void> triggerSOS() async {
    try {
      await _dio.post('/elder/sos/trigger');
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  String _handleError(DioException error) {
    switch (error.type) {
      case DioExceptionType.connectionTimeout:
        return 'Connection timeout';
      case DioExceptionType.receiveTimeout:
        return 'Receive timeout';
      case DioExceptionType.badResponse:
        return error.response?.data['message'] ?? 'Error occurred';
      case DioExceptionType.cancel:
        return 'Request cancelled';
      default:
        return 'Unknown error occurred';
    }
  }
}

class _AuthInterceptor extends Interceptor {
  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    // Add auth token if available
    final token = GetStorage().read('auth_token');
    if (token != null) {
      options.headers['Authorization'] = 'Bearer $token';
    }
    handler.next(options);
  }

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    if (err.response?.statusCode == 401) {
      // Handle unauthorized - logout and navigate to login
      GetStorage().remove('auth_token');
      Get.offAllNamed('/login');
    }
    handler.next(err);
  }
}

// Models
class LoginResponse {
  final String token;
  final User user;

  LoginResponse({required this.token, required this.user});

  factory LoginResponse.fromJson(Map<String, dynamic> json) {
    return LoginResponse(
      token: json['token'],
      user: User.fromJson(json['user']),
    );
  }
}

class User {
  final String id;
  final String name;
  final String email;
  final String role;

  User({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      name: json['name'],
      email: json['email'],
      role: json['role'],
    );
  }
}

class Medicine {
  final String id;
  final String name;
  final String dosage;
  final String frequency;
  final String? nextDue;

  Medicine({
    required this.id,
    required this.name,
    required this.dosage,
    required this.frequency,
    this.nextDue,
  });

  factory Medicine.fromJson(Map<String, dynamic> json) {
    return Medicine(
      id: json['id'],
      name: json['name'],
      dosage: json['dosage'],
      frequency: json['frequency'],
      nextDue: json['nextDue'],
    );
  }
}

class Alert {
  final String id;
  final String message;
  final String type;
  final String timestamp;

  Alert({
    required this.id,
    required this.message,
    required this.type,
    required this.timestamp,
  });

  factory Alert.fromJson(Map<String, dynamic> json) {
    return Alert(
      id: json['id'],
      message: json['message'],
      type: json['type'],
      timestamp: json['timestamp'],
    );
  }
}
```

---

## 2. Create State Controllers

Create `lib/controllers/auth_controller.dart`:

```dart
import 'package:get/get.dart';
import 'package:get_storage/get_storage.dart';
import '../services/api_service.dart';
import '../config/routes.dart';

class AuthController extends GetxController {
  final ApiService _apiService = ApiService();
  final _storage = GetStorage();

  var isLoading = false.obs;
  var isLoggedIn = false.obs;
  Rx<User?> currentUser = Rx(null);

  @override
  void onInit() {
    super.onInit();
    _checkLoginStatus();
  }

  void _checkLoginStatus() {
    final token = _storage.read('auth_token');
    if (token != null) {
      isLoggedIn.value = true;
      // Restore user data if cached
      final userData = _storage.read('user_data');
      if (userData != null) {
        currentUser.value = User(
          id: userData['id'],
          name: userData['name'],
          email: userData['email'],
          role: userData['role'],
        );
      }
    }
  }

  Future<void> login(String email, String password) async {
    try {
      isLoading.value = true;

      final response = await _apiService.login(email, password);

      // Save token and user data
      await _storage.write('auth_token', response.token);
      await _storage.write('user_data', {
        'id': response.user.id,
        'name': response.user.name,
        'email': response.user.email,
        'role': response.user.role,
      });

      currentUser.value = response.user;
      isLoggedIn.value = true;

      // Navigate based on role
      _navigateByRole(response.user.role);
    } catch (e) {
      Get.snackbar('Error', e.toString());
    } finally {
      isLoading.value = false;
    }
  }

  void _navigateByRole(String role) {
    switch (role.toLowerCase()) {
      case 'elder':
        Get.offAllNamed(AppRoutes.elderHome);
        break;
      case 'caregiver':
        Get.offAllNamed(AppRoutes.caregiverDashboard);
        break;
      case 'family':
        Get.offAllNamed(AppRoutes.familyDashboard);
        break;
      case 'nurse':
        Get.offAllNamed(AppRoutes.nurseAssignedElders);
        break;
      default:
        Get.offAllNamed(AppRoutes.roleSelection);
    }
  }

  Future<void> logout() async {
    try {
      isLoading.value = true;
      await _apiService.logout();

      await _storage.remove('auth_token');
      await _storage.remove('user_data');

      isLoggedIn.value = false;
      currentUser.value = null;

      Get.offAllNamed(AppRoutes.roleSelection);
    } catch (e) {
      Get.snackbar('Error', e.toString());
    } finally {
      isLoading.value = false;
    }
  }
}
```

---

## 3. Update pubspec.yaml

Add dependencies:

```yaml
dependencies:
  # ... existing dependencies
  dio: ^5.3.0 # HTTP requests
  get_storage: ^2.1.0 # Local storage
  connectivity_plus: ^5.0.0 # Check network
```

Run: `flutter pub get`

---

## 4. Update Login Screen

Modify `lib/screens/auth/login_screen.dart`:

```dart
import 'package:get/get.dart';
import '../controllers/auth_controller.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final authController = Get.find<AuthController>();  // Access controller
  final emailController = TextEditingController();
  final passwordController = TextEditingController();
  bool obscurePassword = true;

  @override
  void dispose() {
    emailController.dispose();
    passwordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      backgroundColor: Colors.white,
      child: SafeArea(
        child: Scaffold(
          backgroundColor: Colors.white,
          body: SingleChildScrollView(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // ... existing UI code ...

                  // Sign In button - now connects to API
                  Obx(
                    () => CustomButton(
                      text: authController.isLoading.value ? 'Signing in...' : 'Sign In',
                      onPressed: authController.isLoading.value
                          ? null
                          : () => authController.login(
                                emailController.text,
                                passwordController.text,
                              ),
                      size: ButtonSize.extraLarge,
                      isLoading: authController.isLoading.value,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
```

---

## 5. Initialize Controllers in main.dart

```dart
import 'package:get_storage/get_storage.dart';
import 'lib/controllers/auth_controller.dart';

void main() async {
  // Initialize GetStorage for local storage
  await GetStorage.init();

  // Initialize controllers
  Get.put(AuthController());

  runApp(const MyApp());
}
```

---

## 6. Fetch Real Data

Example for Elder Home Screen:

```dart
class MedicinesController extends GetxController {
  final ApiService _apiService = ApiService();
  var medicines = <Medicine>[].obs;
  var isLoading = false.obs;

  @override
  void onInit() {
    super.onInit();
    fetchMedicines();
  }

  Future<void> fetchMedicines() async {
    try {
      isLoading.value = true;
      final data = await _apiService.fetchMedicines();
      medicines.assignAll(data);
    } catch (e) {
      Get.snackbar('Error', 'Failed to fetch medicines');
    } finally {
      isLoading.value = false;
    }
  }

  Future<void> markTaken(String medicineId) async {
    try {
      await _apiService.markMedicineTaken(medicineId);
      await fetchMedicines(); // Refresh list
      Get.snackbar('Success', 'Medicine marked as taken');
    } catch (e) {
      Get.snackbar('Error', e.toString());
    }
  }
}
```

---

## 7. Backend API Structure (Example)

Your backend should provide these endpoints:

```
POST   /auth/login              # Login user
POST   /auth/logout             # Logout user
GET    /auth/verify             # Verify token

GET    /elder/medicines         # Get medicines
POST   /elder/medicines/:id/taken
POST   /elder/sos/trigger       # Trigger SOS
GET    /elder/wellbeing         # Get wellness data
POST   /elder/wellbeing         # Save wellness data

GET    /caregiver/alerts        # Get alerts
GET    /caregiver/alerts/:id    # Get alert details
GET    /caregiver/medicines     # Get medicines list
POST   /caregiver/medicines     # Add medicine
PUT    /caregiver/medicines/:id # Edit medicine
GET    /caregiver/tasks         # Get tasks
POST   /caregiver/tasks         # Create task

GET    /family/alerts-history   # Get alerts history
GET    /family/medical-records  # Get records

GET    /nurse/assigned-elders   # Get assigned elders
POST   /nurse/vitals/:id        # Update vitals
```

---

## 8. Environment Configuration

Create `.env` file:

```
API_BASE_URL=https://api.carease.com/v1
API_KEY=your-api-key-here
ENVIRONMENT=production
```

Load with `flutter_dotenv`:

```dart
import 'package:flutter_dotenv/flutter_dotenv.dart';

void main() async {
  await dotenv.load();
  runApp(const MyApp());
}

// Use in API service:
String baseUrl = dotenv.env['API_BASE_URL'] ?? '';
```

---

## 9. Error Handling

Comprehensive error handling pattern:

```dart
try {
  final response = await _apiService.doSomething();
} on DioException catch (e) {
  if (e.response?.statusCode == 401) {
    // Unauthorized - logout
    Get.offAllNamed('/login');
  } else if (e.response?.statusCode == 500) {
    // Server error
    Get.snackbar('Error', 'Server error occurred');
  } else {
    // Network or other error
    Get.snackbar('Error', 'Connection failed');
  }
} catch (e) {
  Get.snackbar('Error', 'Unknown error: $e');
}
```

---

## 10. Push Notifications

Set up Firebase Cloud Messaging:

```dart
import 'package:firebase_messaging/firebase_messaging.dart';

class NotificationService {
  final FirebaseMessaging _messaging = FirebaseMessaging.instance;

  Future<void> initializeNotifications() async {
    // Request permission
    await _messaging.requestPermission();

    // Get FCM token
    String? token = await _messaging.getToken();
    print('FCM Token: $token');

    // Handle notification when app is opened from notification
    FirebaseMessaging.onMessageOpenedApp.listen((event) {
      // Handle notification tap
      _handleNotification(event);
    });

    // Handle notification in foreground
    FirebaseMessaging.onMessage.listen((event) {
      // Show notification
      _showNotification(event);
    });
  }

  void _handleNotification(RemoteMessage message) {
    // Navigate to appropriate screen based on notification
    if (message.data['type'] == 'medicine') {
      Get.toNamed('/elder/medicine-reminder');
    } else if (message.data['type'] == 'sos') {
      Get.toNamed('/caregiver/sos-detail');
    }
  }
}
```

---

## Testing API Integration

Test your endpoints:

```bash
# Using curl or Postman
POST https://api.carease.com/v1/auth/login
Headers:
  Content-Type: application/json
Body:
  {
    "email": "user@example.com",
    "password": "password123"
  }
```

---

## Security Best Practices

✅ **DO:**

- Store JWT tokens securely (decrypt before storage)
- Use HTTPS only
- Validate input before sending
- Refresh tokens when expired
- Never log sensitive data
- Use API keys environment variables

❌ **DON'T:**

- Store passwords in app
- Hardcode API keys
- Log API responses
- Send sensitive data in URLs
- Ignore SSL certificate errors

---

## Deployment Checklist

- [ ] Test all API endpoints
- [ ] Update API_BASE_URL for production
- [ ] Enable HTTPS for all endpoints
- [ ] Set up proper authentication
- [ ] Configure CORS if needed
- [ ] Add API rate limiting
- [ ] Set up error logging
- [ ] Test on real devices
- [ ] Verify update mechanisms
- [ ] Monitor performance

---

**Your app is now ready for backend integration!** 🚀
