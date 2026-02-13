import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../components/bottom_nav.dart';
import '../../config/theme.dart';
import '../../config/routes.dart';

class CaregiverDashboardScreen extends StatelessWidget {
  const CaregiverDashboardScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final alerts = [
      {
        'type': 'sos',
        'message': 'Margaret triggered SOS',
        'time': '2 min ago',
        'urgent': true,
      },
      {
        'type': 'medicine',
        'message': 'Medicine reminder missed',
        'time': '1 hour ago',
        'urgent': false,
      },
    ];

    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          body: SingleChildScrollView(
            child: Column(
              children: [
                // Header
                Container(
                  padding: const EdgeInsets.all(24),
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    border: Border(
                      bottom: BorderSide(
                        color: AppTheme.border,
                        width: 1,
                      ),
                    ),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text(
                            'Caregiver Dashboard',
                            style: TextStyle(
                              fontSize: 14,
                              color: AppTheme.gray600,
                            ),
                          ),
                          const SizedBox(height: 4),
                          const Text(
                            'Welcome, Sarah',
                            style: TextStyle(
                              fontSize: 20,
                              fontWeight: FontWeight.bold,
                              color: AppTheme.gray900,
                            ),
                          ),
                        ],
                      ),
                      GestureDetector(
                        onTap: () {
                          Get.toNamed(AppRoutes.caregiverElderProfile);
                        },
                        child: Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            color: AppTheme.purple200,
                            borderRadius: BorderRadius.circular(24),
                          ),
                          child: const Center(
                            child: Text(
                              'MT',
                              style: TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.bold,
                                color: AppTheme.purple700,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                // Alerts Section
                Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text(
                            'Active Alerts',
                            style: TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.bold,
                              color: AppTheme.gray900,
                            ),
                          ),
                          GestureDetector(
                            onTap: () {
                              Get.toNamed(AppRoutes.caregiverAlerts);
                            },
                            child: const Text(
                              'View All',
                              style: TextStyle(
                                fontSize: 14,
                                color: AppTheme.blue600,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      ...alerts.map((alert) {
                        final urgent = alert['urgent'] as bool;
                        return Padding(
                          padding: const EdgeInsets.only(bottom: 12),
                          child: GestureDetector(
                            onTap: () {
                              if (alert['type'] == 'sos') {
                                Get.toNamed(AppRoutes.caregiverSOSDetail);
                              } else {
                                Get.toNamed(AppRoutes.caregiverAlerts);
                              }
                            },
                            child: Container(
                              padding: const EdgeInsets.all(16),
                              decoration: BoxDecoration(
                                color:
                                    urgent ? AppTheme.red50 : AppTheme.yellow50,
                                border: Border.all(
                                  color: urgent
                                      ? AppTheme.red200
                                      : AppTheme.yellow200,
                                  width: 2,
                                ),
                                borderRadius: BorderRadius.circular(16),
                              ),
                              child: Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Icon(
                                    Icons.warning_outlined,
                                    color: urgent
                                        ? AppTheme.red600
                                        : AppTheme.yellow600,
                                    size: 24,
                                  ),
                                  const SizedBox(width: 12),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          alert['message'].toString(),
                                          style: const TextStyle(
                                            fontSize: 16,
                                            fontWeight: FontWeight.w600,
                                            color: AppTheme.gray900,
                                          ),
                                        ),
                                        const SizedBox(height: 4),
                                        Text(
                                          alert['time'].toString(),
                                          style: const TextStyle(
                                            fontSize: 14,
                                            color: AppTheme.gray600,
                                          ),
                                        ),
                                      ],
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
                      }).toList(),
                      const SizedBox(height: 24),
                      // Quick Actions
                      const Align(
                        alignment: Alignment.centerLeft,
                        child: Text(
                          'Quick Actions',
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: AppTheme.gray900,
                          ),
                        ),
                      ),
                      const SizedBox(height: 12),
                      GridView.count(
                        shrinkWrap: true,
                        physics: const NeverScrollableScrollPhysics(),
                        crossAxisCount: 2,
                        crossAxisSpacing: 12,
                        mainAxisSpacing: 12,
                        children: [
                          _QuickActionCard(
                            icon: Icons.medication,
                            label: 'Medicines',
                            color: AppTheme.blue500,
                            onTap: () {
                              Get.toNamed(AppRoutes.caregiverMedicines);
                            },
                          ),
                          _QuickActionCard(
                            icon: Icons.check_circle,
                            label: 'Tasks',
                            color: AppTheme.green500,
                            onTap: () {
                              Get.toNamed(AppRoutes.caregiverTasks);
                            },
                          ),
                          _QuickActionCard(
                            icon: Icons.assessment_outlined,
                            label: 'Reports',
                            color: AppTheme.purple500,
                            onTap: () {
                              Get.toNamed(AppRoutes.caregiverReports);
                            },
                          ),
                          _QuickActionCard(
                            icon: Icons.add,
                            label: 'Add Task',
                            color: AppTheme.orange500,
                            onTap: () {
                              Get.toNamed(AppRoutes.caregiverTasks);
                            },
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          bottomNavigationBar: BottomNav(
            currentRoute: Get.currentRoute,
            userRole: 'caregiver',
          ),
        ),
      ),
    );
  }
}

class _QuickActionCard extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback onTap;

  const _QuickActionCard({
    required this.icon,
    required this.label,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              icon,
              color: Colors.white,
              size: 32,
            ),
            const SizedBox(height: 12),
            Text(
              label,
              style: const TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w600,
                color: Colors.white,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}
