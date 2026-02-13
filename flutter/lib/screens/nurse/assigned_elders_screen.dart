import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../components/bottom_nav.dart';
import '../../config/theme.dart';
import '../../config/routes.dart';

class AssignedEldersScreen extends StatelessWidget {
  const AssignedEldersScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Assigned Elders'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: ListView.builder(
            itemCount: 3,
            itemBuilder: (context, index) {
              return ListTile(
                leading: Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    color: AppTheme.blue100,
                    borderRadius: BorderRadius.circular(24),
                  ),
                  child: const Center(
                    child: Icon(Icons.person),
                  ),
                ),
                title: Text('Elder ${index + 1}'),
                subtitle: const Text('View vitals'),
                onTap: () {
                  Get.toNamed('${AppRoutes.nurseUpdateVitals}/${index + 1}');
                },
              );
            },
          ),
          bottomNavigationBar: BottomNav(
            currentRoute: Get.currentRoute,
            userRole: 'nurse',
          ),
        ),
      ),
    );
  }
}
