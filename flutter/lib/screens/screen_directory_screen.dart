import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../components/mobile_screen.dart';
import '../config/theme.dart';
import '../config/routes.dart';

class ScreenDirectoryScreen extends StatelessWidget {
  const ScreenDirectoryScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final screens = [
      _ScreenItem(
        title: 'Role Selection',
        route: AppRoutes.roleSelection,
        color: AppTheme.blue500,
      ),
      _ScreenItem(
        title: 'Login',
        route: AppRoutes.login,
        color: AppTheme.blue600,
      ),
      _ScreenItem(
        title: 'Elder Home',
        route: AppRoutes.elderHome,
        color: AppTheme.purple500,
      ),
      _ScreenItem(
        title: 'Caregiver Dashboard',
        route: AppRoutes.caregiverDashboard,
        color: AppTheme.blue500,
      ),
      _ScreenItem(
        title: 'Family Dashboard',
        route: AppRoutes.familyDashboard,
        color: AppTheme.green500,
      ),
      _ScreenItem(
        title: 'Nurse Dashboard',
        route: AppRoutes.nurseAssignedElders,
        color: AppTheme.red500,
      ),
    ];

    return MobileScreen(
      backgroundColor: Colors.white,
      child: SafeArea(
        child: Scaffold(
          backgroundColor: Colors.white,
          appBar: AppBar(
            title: const Text('Screen Directory'),
            backgroundColor: Colors.white,
            elevation: 0,
            foregroundColor: AppTheme.gray900,
          ),
          body: ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: screens.length,
            itemBuilder: (context, index) {
              final screen = screens[index];
              return Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: GestureDetector(
                  onTap: () => Get.toNamed(screen.route),
                  child: Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      border: Border.all(
                        color: AppTheme.border,
                      ),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      children: [
                        Container(
                          width: 12,
                          height: 12,
                          decoration: BoxDecoration(
                            color: screen.color,
                            borderRadius: BorderRadius.circular(6),
                          ),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Text(
                            screen.title,
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                              color: AppTheme.gray900,
                            ),
                          ),
                        ),
                        const Icon(
                          Icons.arrow_forward_ios,
                          size: 16,
                          color: AppTheme.gray400,
                        ),
                      ],
                    ),
                  ),
                ),
              );
            },
          ),
        ),
      ),
    );
  }
}

class _ScreenItem {
  final String title;
  final String route;
  final Color color;

  _ScreenItem({
    required this.title,
    required this.route,
    required this.color,
  });
}
