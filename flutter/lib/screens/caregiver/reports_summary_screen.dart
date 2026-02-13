import 'package:flutter/material.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';

class ReportsSummaryScreen extends StatelessWidget {
  const ReportsSummaryScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Reports'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: const Center(
            child: Text('Reports Summary'),
          ),
        ),
      ),
    );
  }
}
