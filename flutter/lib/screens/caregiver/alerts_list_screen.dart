import 'package:flutter/material.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';

class AlertsListScreen extends StatelessWidget {
  const AlertsListScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Alerts'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: ListView.builder(
            itemCount: 5,
            itemBuilder: (context, index) {
              return ListTile(
                leading: const Icon(Icons.warning_amber_outlined),
                title: Text('Alert ${index + 1}'),
                subtitle: const Text('Details about the alert'),
              );
            },
          ),
        ),
      ),
    );
  }
}
