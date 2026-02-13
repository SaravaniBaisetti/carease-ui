import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../config/theme.dart';
import '../config/routes.dart';

class BottomNav extends StatelessWidget {
  final String currentRoute;
  final String userRole; // 'elder', 'caregiver', 'family', 'nurse'

  const BottomNav({
    Key? key,
    required this.currentRoute,
    required this.userRole,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    switch (userRole.toLowerCase()) {
      case 'elder':
        return _buildElderNav();
      case 'caregiver':
        return _buildCaregiverNav();
      case 'family':
        return _buildFamilyNav();
      case 'nurse':
        return _buildNurseNav();
      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildElderNav() {
    return Container(
      decoration: const BoxDecoration(
        border: Border(
          top: BorderSide(
            color: AppTheme.border,
            width: 1,
          ),
        ),
        color: Colors.white,
      ),
      child: BottomNavigationBar(
        backgroundColor: Colors.white,
        selectedItemColor: AppTheme.primary,
        unselectedItemColor: AppTheme.gray400,
        showUnselectedLabels: true,
        type: BottomNavigationBarType.fixed,
        currentIndex: _getElderNavIndex(),
        onTap: (index) => _handleElderNavTap(index),
        items: [
          BottomNavigationBarItem(
            icon: const Icon(Icons.home_outlined),
            activeIcon: const Icon(Icons.home),
            label: 'Home',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.favorite_outline),
            activeIcon: const Icon(Icons.favorite),
            label: 'Wellness',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.emergency_outlined),
            activeIcon: const Icon(Icons.emergency),
            label: 'SOS',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.person_outline),
            activeIcon: const Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  Widget _buildCaregiverNav() {
    return Container(
      decoration: const BoxDecoration(
        border: Border(
          top: BorderSide(
            color: AppTheme.border,
            width: 1,
          ),
        ),
        color: Colors.white,
      ),
      child: BottomNavigationBar(
        backgroundColor: Colors.white,
        selectedItemColor: AppTheme.primary,
        unselectedItemColor: AppTheme.gray400,
        showUnselectedLabels: true,
        type: BottomNavigationBarType.fixed,
        currentIndex: _getCaregiverNavIndex(),
        onTap: (index) => _handleCaregiverNavTap(index),
        items: [
          BottomNavigationBarItem(
            icon: const Icon(Icons.dashboard_outlined),
            activeIcon: const Icon(Icons.dashboard),
            label: 'Dashboard',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.warning_outlined),
            activeIcon: const Icon(Icons.warning),
            label: 'Alerts',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.medical_services_outlined),
            activeIcon: const Icon(Icons.medical_services),
            label: 'Medicines',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.person_outline),
            activeIcon: const Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  Widget _buildFamilyNav() {
    return Container(
      decoration: const BoxDecoration(
        border: Border(
          top: BorderSide(
            color: AppTheme.border,
            width: 1,
          ),
        ),
        color: Colors.white,
      ),
      child: BottomNavigationBar(
        backgroundColor: Colors.white,
        selectedItemColor: AppTheme.primary,
        unselectedItemColor: AppTheme.gray400,
        showUnselectedLabels: true,
        type: BottomNavigationBarType.fixed,
        currentIndex: _getFamilyNavIndex(),
        onTap: (index) => _handleFamilyNavTap(index),
        items: [
          BottomNavigationBarItem(
            icon: const Icon(Icons.dashboard_outlined),
            activeIcon: const Icon(Icons.dashboard),
            label: 'Dashboard',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.history_outlined),
            activeIcon: const Icon(Icons.history),
            label: 'Alerts',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.description_outlined),
            activeIcon: const Icon(Icons.description),
            label: 'Records',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.person_outline),
            activeIcon: const Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  Widget _buildNurseNav() {
    return Container(
      decoration: const BoxDecoration(
        border: Border(
          top: BorderSide(
            color: AppTheme.border,
            width: 1,
          ),
        ),
        color: Colors.white,
      ),
      child: BottomNavigationBar(
        backgroundColor: Colors.white,
        selectedItemColor: AppTheme.primary,
        unselectedItemColor: AppTheme.gray400,
        showUnselectedLabels: true,
        type: BottomNavigationBarType.fixed,
        currentIndex: _getNurseNavIndex(),
        onTap: (index) => _handleNurseNavTap(index),
        items: [
          BottomNavigationBarItem(
            icon: const Icon(Icons.people_outline),
            activeIcon: const Icon(Icons.people),
            label: 'Patients',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.favorite_outline),
            activeIcon: const Icon(Icons.favorite),
            label: 'Vitals',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.description_outlined),
            activeIcon: const Icon(Icons.description),
            label: 'Records',
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.person_outline),
            activeIcon: const Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  int _getElderNavIndex() {
    if (currentRoute.contains('elder')) {
      if (currentRoute.contains('wellness')) return 1;
      if (currentRoute.contains('sos')) return 2;
      if (currentRoute.contains('profile')) return 3;
      return 0; // home
    }
    return 0;
  }

  int _getCaregiverNavIndex() {
    if (currentRoute.contains('caregiver')) {
      if (currentRoute.contains('alerts')) return 1;
      if (currentRoute.contains('medicines')) return 2;
      if (currentRoute.contains('profile')) return 3;
      return 0; // dashboard
    }
    return 0;
  }

  int _getFamilyNavIndex() {
    if (currentRoute.contains('family')) {
      if (currentRoute.contains('alerts')) return 1;
      if (currentRoute.contains('records')) return 2;
      if (currentRoute.contains('profile')) return 3;
      return 0; // dashboard
    }
    return 0;
  }

  int _getNurseNavIndex() {
    if (currentRoute.contains('nurse')) {
      if (currentRoute.contains('vitals')) return 1;
      if (currentRoute.contains('records')) return 2;
      if (currentRoute.contains('profile')) return 3;
      return 0; // patients
    }
    return 0;
  }

  void _handleElderNavTap(int index) {
    switch (index) {
      case 0:
        Get.offNamed(AppRoutes.elderHome);
        break;
      case 1:
        Get.offNamed(AppRoutes.elderWellness);
        break;
      case 2:
        Get.offNamed(AppRoutes.elderSOS);
        break;
      case 3:
        // Profile - can navigate when implemented
        break;
    }
  }

  void _handleCaregiverNavTap(int index) {
    switch (index) {
      case 0:
        Get.offNamed(AppRoutes.caregiverDashboard);
        break;
      case 1:
        Get.offNamed(AppRoutes.caregiverAlerts);
        break;
      case 2:
        Get.offNamed(AppRoutes.caregiverMedicines);
        break;
      case 3:
        // Profile - can navigate when implemented
        break;
    }
  }

  void _handleFamilyNavTap(int index) {
    switch (index) {
      case 0:
        Get.offNamed(AppRoutes.familyDashboard);
        break;
      case 1:
        Get.offNamed(AppRoutes.familyAlerts);
        break;
      case 2:
        Get.offNamed(AppRoutes.familyRecords);
        break;
      case 3:
        // Profile - can navigate when implemented
        break;
    }
  }

  void _handleNurseNavTap(int index) {
    switch (index) {
      case 0:
        Get.offNamed(AppRoutes.nurseScreen);
        break;
      case 1:
        Get.offNamed(AppRoutes.nurseVitals);
        break;
      case 2:
        // Records - can navigate when implemented
        break;
      case 3:
        // Profile - can navigate when implemented
        break;
    }
  }
}
