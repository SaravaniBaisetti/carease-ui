import 'package:flutter/material.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';

class CaregiverOnboardingScreen extends StatelessWidget {
  const CaregiverOnboardingScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          body: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(
                  Icons.person_add,
                  size: 64,
                  color: AppTheme.blue500,
                ),
                const SizedBox(height: 24),
                const Text(
                  'Caregiver Onboarding',
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                    color: AppTheme.gray900,
                  ),
                ),
                const SizedBox(height: 12),
                const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 24),
                  child: Text(
                    'Complete your caregiver profile setup',
                    style: TextStyle(
                      fontSize: 16,
                      color: AppTheme.gray600,
                    ),
                    textAlign: TextAlign.center,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
