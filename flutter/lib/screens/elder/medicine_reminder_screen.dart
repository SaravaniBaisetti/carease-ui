import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../components/custom_button.dart';
import '../../config/theme.dart';

class MedicineReminderScreen extends StatelessWidget {
  const MedicineReminderScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          body: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  width: 120,
                  height: 120,
                  decoration: BoxDecoration(
                    color: AppTheme.blue100,
                    borderRadius: BorderRadius.circular(60),
                  ),
                  child: const Icon(
                    Icons.medication,
                    size: 64,
                    color: AppTheme.blue600,
                  ),
                ),
                const SizedBox(height: 24),
                const Text(
                  'Time for Your Medicine',
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                    color: AppTheme.gray900,
                  ),
                ),
                const SizedBox(height: 8),
                const Text(
                  'Blood Pressure Pill',
                  style: TextStyle(
                    fontSize: 18,
                    color: AppTheme.gray600,
                  ),
                ),
                const SizedBox(height: 48),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 24),
                  child: CustomButton(
                    text: 'I\'ve Taken It',
                    onPressed: () => Get.back(),
                    size: ButtonSize.extraLarge,
                  ),
                ),
                const SizedBox(height: 12),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 24),
                  child: CustomButton(
                    text: 'Skip For Now',
                    onPressed: () => Get.back(),
                    variant: ButtonVariant.outline,
                    size: ButtonSize.extraLarge,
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
