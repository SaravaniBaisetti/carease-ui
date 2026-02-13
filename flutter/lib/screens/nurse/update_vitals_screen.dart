import 'package:flutter/material.dart';
import '../../components/mobile_screen.dart';
import '../../components/custom_button.dart';
import '../../config/theme.dart';

class UpdateVitalsScreen extends StatefulWidget {
  const UpdateVitalsScreen({Key? key}) : super(key: key);

  @override
  State<UpdateVitalsScreen> createState() => _UpdateVitalsScreenState();
}

class _UpdateVitalsScreenState extends State<UpdateVitalsScreen> {
  final heartRateController = TextEditingController();
  final bloodPressureController = TextEditingController();
  final temperatureController = TextEditingController();

  @override
  void dispose() {
    heartRateController.dispose();
    bloodPressureController.dispose();
    temperatureController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Update Vitals'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: SingleChildScrollView(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  TextField(
                    controller: heartRateController,
                    decoration: InputDecoration(
                      labelText: 'Heart Rate (BPM)',
                      filled: true,
                      fillColor: AppTheme.inputBackground,
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide.none,
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  TextField(
                    controller: bloodPressureController,
                    decoration: InputDecoration(
                      labelText: 'Blood Pressure (mmHg)',
                      filled: true,
                      fillColor: AppTheme.inputBackground,
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide.none,
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  TextField(
                    controller: temperatureController,
                    decoration: InputDecoration(
                      labelText: 'Temperature (°C)',
                      filled: true,
                      fillColor: AppTheme.inputBackground,
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide.none,
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  CustomButton(
                    text: 'Save Vitals',
                    onPressed: () {},
                    size: ButtonSize.extraLarge,
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
