import 'package:flutter/material.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';

class AlertsHistoryScreen extends StatelessWidget {
  const AlertsHistoryScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Alerts History'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: ListView.builder(
            itemCount: 10,
            itemBuilder: (context, index) {
              return ListTile(
                leading: const Icon(Icons.history),
                title: Text('Alert ${index + 1}'),
                subtitle: Text(
                    '${DateTime.now().subtract(Duration(hours: index)).toString().split('.')[0]}'),
              );
            },
          ),
        ),
      ),
    );
  }
}
