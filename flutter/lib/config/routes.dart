import 'package:get/get.dart';
import '../screens/auth/splash_screen.dart';
import '../screens/screen_directory_screen.dart';
import '../screens/auth/role_selection_screen.dart';
import '../screens/auth/login_screen.dart';
import '../screens/auth/link_elder_screen.dart';

// Elder screens
import '../screens/elder/elder_home_screen.dart';
import '../screens/elder/elder_onboarding_screen.dart';
import '../screens/elder/medicine_reminder_screen.dart';
import '../screens/elder/wellbeing_check_screen.dart';
import '../screens/elder/sos_active_screen.dart';

// Caregiver screens
import '../screens/caregiver/caregiver_dashboard_screen.dart';
import '../screens/caregiver/caregiver_onboarding_screen.dart';
import '../screens/caregiver/alerts_list_screen.dart';
import '../screens/caregiver/sos_detail_screen.dart';
import '../screens/caregiver/medicines_list_screen.dart';
import '../screens/caregiver/add_medicine_screen.dart';
import '../screens/caregiver/tasks_list_screen.dart';
import '../screens/caregiver/reports_summary_screen.dart';
import '../screens/caregiver/elder_profile_screen.dart';

// Family screens
import '../screens/family/family_dashboard_screen.dart';
import '../screens/family/alerts_history_screen.dart';
import '../screens/family/medical_records_screen.dart';

// Nurse screens
import '../screens/nurse/assigned_elders_screen.dart';
import '../screens/nurse/update_vitals_screen.dart';

class PageTransitions {
  /// Slide transition from right
  static Transition slideRightTransition() => Transition.rightToLeft;

  /// Slide transition from left
  static Transition slideLeftTransition() => Transition.leftToRight;

  /// Fade transition
  static Transition fadeTransition() => Transition.fade;

  /// Zoom transition (scale)
  static Transition zoomTransition() => Transition.zoom;

  /// Bounce transition
  static Transition bounceTransition() => Transition.cupertino;
}

class AppRoutes {
  static const String splash = '/';
  static const String directory = '/directory';
  static const String roleSelection = '/role-selection';
  static const String login = '/login';
  static const String linkElder = '/link-elder';

  // Elder routes
  static const String elderHome = '/elder/home';
  static const String elderOnboarding = '/elder/onboarding';
  static const String elderMedicineReminder = '/elder/medicine-reminder';
  static const String elderWellbeingCheck = '/elder/wellbeing-check';
  static const String elderWellness = '/elder/wellness'; // alias
  static const String elderSOSActive = '/elder/sos-active';
  static const String elderSOS = '/elder/sos'; // alias

  // Caregiver routes
  static const String caregiverDashboard = '/caregiver/dashboard';
  static const String caregiverOnboarding = '/caregiver/onboarding';
  static const String caregiverAlerts = '/caregiver/alerts';
  static const String caregiverSOSDetail = '/caregiver/sos-detail';
  static const String caregiverMedicines = '/caregiver/medicines';
  static const String caregiverMedicinesAdd = '/caregiver/medicines/add';
  static const String caregiverMedicinesEdit = '/caregiver/medicines/edit/:id';
  static const String caregiverTasks = '/caregiver/tasks';
  static const String caregiverReports = '/caregiver/reports';
  static const String caregiverElderProfile = '/caregiver/elder-profile';

  // Family routes
  static const String familyDashboard = '/family/dashboard';
  static const String familyAlertsHistory = '/family/alerts-history';
  static const String familyAlerts = '/family/alerts'; // alias
  static const String familyMedicalRecords = '/family/medical-records';
  static const String familyRecords = '/family/records'; // alias

  // Nurse routes
  static const String nurseAssignedElders = '/nurse/assigned-elders';
  static const String nurseScreen = '/nurse/screen'; // alias
  static const String nurseUpdateVitals = '/nurse/update-vitals/:id';
  static const String nurseVitals = '/nurse/vitals'; // alias

  static final List<GetPage> routes = [
    GetPage(
      name: splash,
      page: () => const SplashScreen(),
      transition: Transition.fade,
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: directory,
      page: () => const ScreenDirectoryScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: roleSelection,
      page: () => const RoleSelectionScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: login,
      page: () => const LoginScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: linkElder,
      page: () => const LinkElderScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),

    // Elder routes
    GetPage(
      name: elderHome,
      page: () => const ElderHomeScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: elderOnboarding,
      page: () => const ElderOnboardingScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: elderMedicineReminder,
      page: () => const MedicineReminderScreen(),
      transition: PageTransitions.zoomTransition(),
      transitionDuration: const Duration(milliseconds: 400),
    ),
    GetPage(
      name: elderWellbeingCheck,
      page: () => const WellbeingCheckScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: elderSOSActive,
      page: () => const SOSActiveScreen(),
      transition: PageTransitions.zoomTransition(),
      transitionDuration: const Duration(milliseconds: 400),
    ),

    // Caregiver routes
    GetPage(
      name: caregiverDashboard,
      page: () => const CaregiverDashboardScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverOnboarding,
      page: () => const CaregiverOnboardingScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverAlerts,
      page: () => const AlertsListScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverSOSDetail,
      page: () => const SOSDetailScreen(),
      transition: PageTransitions.zoomTransition(),
      transitionDuration: const Duration(milliseconds: 400),
    ),
    GetPage(
      name: caregiverMedicines,
      page: () => const MedicinesListScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverMedicinesAdd,
      page: () => const AddMedicineScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverMedicinesEdit,
      page: () => const AddMedicineScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverTasks,
      page: () => const TasksListScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverReports,
      page: () => const ReportsSummaryScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: caregiverElderProfile,
      page: () => const ElderProfileScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),

    // Family routes
    GetPage(
      name: familyDashboard,
      page: () => const FamilyDashboardScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: familyAlertsHistory,
      page: () => const AlertsHistoryScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: familyMedicalRecords,
      page: () => const MedicalRecordsScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),

    // Nurse routes
    GetPage(
      name: nurseAssignedElders,
      page: () => const AssignedEldersScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
    GetPage(
      name: nurseUpdateVitals,
      page: () => const UpdateVitalsScreen(),
      transition: PageTransitions.slideRightTransition(),
      transitionDuration: const Duration(milliseconds: 500),
    ),
  ];
}
