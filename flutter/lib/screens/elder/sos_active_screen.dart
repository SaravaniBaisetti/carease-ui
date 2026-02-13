import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../components/custom_button.dart';
import '../../config/theme.dart';

class SOSActiveScreen extends StatefulWidget {
  const SOSActiveScreen({Key? key}) : super(key: key);

  @override
  State<SOSActiveScreen> createState() => _SOSActiveScreenState();
}

class _SOSActiveScreenState extends State<SOSActiveScreen>
    with SingleTickerProviderStateMixin {
  late AnimationController _animationController;

  @override
  void initState() {
    super.initState();
    _animationController = AnimationController(
      duration: const Duration(milliseconds: 800),
      vsync: this,
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      backgroundColor: AppTheme.destructive,
      child: SafeArea(
        child: Scaffold(
          backgroundColor: AppTheme.destructive,
          body: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Pulsing SOS
              ScaleTransition(
                scale: Tween<double>(begin: 0.8, end: 1.0)
                    .animate(_animationController),
                child: Column(
                  children: [
                    Container(
                      width: 160,
                      height: 160,
                      decoration: BoxDecoration(
                        color: Colors.white.withOpacity(0.2),
                        borderRadius: BorderRadius.circular(80),
                      ),
                      child: const Center(
                        child: Icon(
                          Icons.emergency,
                          color: Colors.white,
                          size: 80,
                        ),
                      ),
                    ),
                    const SizedBox(height: 24),
                    const Text(
                      'SOS ACTIVE',
                      style: TextStyle(
                        fontSize: 32,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                        letterSpacing: 2,
                      ),
                    ),
                    const SizedBox(height: 12),
                    const Text(
                      'Help is on the way',
                      style: TextStyle(
                        fontSize: 18,
                        color: Colors.white70,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 48),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24),
                child: Text(
                  'Your emergency contacts have been notified. Help will arrive shortly.',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 16,
                    color: Colors.white.withOpacity(0.9),
                  ),
                ),
              ),
              const SizedBox(height: 48),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24),
                child: CustomButton(
                  text: 'Cancel SOS',
                  onPressed: () => Get.back(),
                  variant: ButtonVariant.outline,
                  size: ButtonSize.extraLarge,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
