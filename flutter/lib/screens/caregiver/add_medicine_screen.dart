import 'package:flutter/material.dart';
import '../../components/mobile_screen.dart';
import '../../config/theme.dart';

class AddMedicineScreen extends StatelessWidget {
  const AddMedicineScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Add Medicine'),
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              children: [
                TextField(
                  decoration: InputDecoration(
                    hintText: 'Medicine Name',
                    filled: true,
                    fillColor: AppTheme.inputBackground,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(8),
                      borderSide: BorderSide.none,
                    ),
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
