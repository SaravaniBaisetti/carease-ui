import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';
import '../../config/routes.dart';

class RoleSelectionScreen extends StatelessWidget {
  const RoleSelectionScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final roles = [
      {
        'icon': Icons.person,
        'label': 'Elder',
        'description': 'I need care support',
        'path': AppRoutes.login,
        'color': AppTheme.purple500,
      },
      {
        'icon': Icons.favorite,
        'label': 'Caregiver',
        'description': 'I provide care',
        'path': AppRoutes.login,
        'color': AppTheme.blue500,
      },
      {
        'icon': Icons.group,
        'label': 'Family Member',
        'description': 'I\'m a family member',
        'path': AppRoutes.login,
        'color': AppTheme.green500,
      },
      {
        'icon': Icons.medical_services,
        'label': 'Nurse',
        'description': 'Healthcare professional',
        'path': AppRoutes.login,
        'color': AppTheme.red500,
      },
    ];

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
                  const SizedBox(height: 16),
                  const Text(
                    'Welcome to CareEase',
                    style: TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.gray900,
                    ),
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    'Select your role to continue',
                    style: TextStyle(
                      fontSize: 16,
                      color: AppTheme.gray600,
                    ),
                  ),
                  const SizedBox(height: 32),
                  ...roles.map((role) {
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 16),
                      child: GestureDetector(
                        onTap: () {
                          Get.toNamed(
                            '${role['path']}?role=${(role['label'] as String).toLowerCase()}',
                          );
                        },
                        child: Container(
                          padding: const EdgeInsets.all(20),
                          decoration: BoxDecoration(
                            color: Colors.white,
                            border: Border.all(
                              color: AppTheme.border,
                              width: 1,
                            ),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: Row(
                            children: [
                              Container(
                                padding: const EdgeInsets.all(12),
                                decoration: BoxDecoration(
                                  color:
                                      (role['color'] as Color).withOpacity(0.1),
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                child: Icon(
                                  role['icon'] as IconData,
                                  color: role['color'] as Color,
                                  size: 28,
                                ),
                              ),
                              const SizedBox(width: 16),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      role['label'].toString(),
                                      style: const TextStyle(
                                        fontSize: 18,
                                        fontWeight: FontWeight.w600,
                                        color: AppTheme.gray900,
                                      ),
                                    ),
                                    const SizedBox(height: 4),
                                    Text(
                                      role['description'].toString(),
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
                                color: AppTheme.gray400,
                                size: 16,
                              ),
                            ],
                          ),
                        ),
                      ),
                    );
                  }).toList(),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
