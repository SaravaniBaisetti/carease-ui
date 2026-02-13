import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../components/mobile_screen.dart';
import '../../components/custom_button.dart';
import '../../config/theme.dart';

class WellbeingCheckScreen extends StatelessWidget {
  const WellbeingCheckScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MobileScreen(
      child: SafeArea(
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Wellness Check'),
            centerTitle: true,
            backgroundColor: Colors.white,
            foregroundColor: AppTheme.gray900,
            elevation: 0,
          ),
          body: SingleChildScrollView(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'How are you feeling today?',
                    style: TextStyle(
                      fontSize: 22,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.gray900,
                    ),
                  ),
                  const SizedBox(height: 24),
                  GridView.count(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    crossAxisCount: 2,
                    crossAxisSpacing: 12,
                    mainAxisSpacing: 12,
                    children: const [
                      _MoodCard(emoji: '😄', mood: 'Excellent'),
                      _MoodCard(emoji: '🙂', mood: 'Good'),
                      _MoodCard(emoji: '😐', mood: 'Okay'),
                      _MoodCard(emoji: '😔', mood: 'Not Good'),
                    ],
                  ),
                  const SizedBox(height: 24),
                  const Text(
                    'Any symptoms?',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.gray900,
                    ),
                  ),
                  const SizedBox(height: 12),
                  _SymptomCheckbox(label: 'Headache'),
                  _SymptomCheckbox(label: 'Dizziness'),
                  _SymptomCheckbox(label: 'Nausea'),
                  _SymptomCheckbox(label: 'Pain'),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _MoodCard extends StatelessWidget {
  final String emoji;
  final String mood;

  const _MoodCard({required this.emoji, required this.mood});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () {},
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          border: Border.all(color: AppTheme.border),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              emoji,
              style: const TextStyle(fontSize: 40),
            ),
            const SizedBox(height: 8),
            Text(
              mood,
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
            ),
          ],
        ),
      ),
    );
  }
}

class _SymptomCheckbox extends StatefulWidget {
  final String label;

  const _SymptomCheckbox({required this.label});

  @override
  State<_SymptomCheckbox> createState() => _SymptomCheckboxState();
}

class _SymptomCheckboxState extends State<_SymptomCheckbox> {
  bool checked = false;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: GestureDetector(
        onTap: () {
          setState(() {
            checked = !checked;
          });
        },
        child: Row(
          children: [
            Checkbox(
              value: checked,
              onChanged: (value) {
                setState(() {
                  checked = value ?? false;
                });
              },
            ),
            Text(
              widget.label,
              style: const TextStyle(fontSize: 16),
            ),
          ],
        ),
      ),
    );
  }
}
