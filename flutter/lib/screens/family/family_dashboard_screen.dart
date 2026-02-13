import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../components/bottom_nav.dart';
import '../../config/theme.dart';

class FamilyDashboardScreen extends StatelessWidget {
  const FamilyDashboardScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Family Dashboard'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Welcome to Family Dashboard',
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 24),
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: AppTheme.green500,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Row(
                    children: [
                      Icon(
                        Icons.check_circle,
                        color: Colors.white,
                      ),
                      SizedBox(width: 12),
                      Text(
                        'All family members are safe',
                        style: TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          bottomNavigationBar: BottomNav(
            currentRoute: Get.currentRoute,
            userRole: 'family',
          ),
        ),
      ),
    );
  }
}
