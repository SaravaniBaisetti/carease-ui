import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';
import '../../config/routes.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({Key? key}) : super(key: key);

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    _navigateToDirectory();
  }

  void _navigateToDirectory() {
    Future.delayed(const Duration(seconds: 2), () {
      Get.offNamed(AppRoutes.directory);
    });
  }

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      backgroundColor: AppTheme.blue600,
      child: SafeArea(
        child: Scaffold(
          backgroundColor: AppTheme.blue600,
          body: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  padding: const EdgeInsets.all(24),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(32),
                  ),
                  child: const Icon(
                    Icons.favorite,
                    color: Colors.white,
                    size: 80,
                  ),
                ),
                const SizedBox(height: 24),
                const Text(
                  'CareEase',
                  style: TextStyle(
                    fontSize: 36,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 8),
                const Text(
                  'Caring Together',
                  style: TextStyle(
                    fontSize: 18,
                    color: Color(0xFF93C5FD),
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
