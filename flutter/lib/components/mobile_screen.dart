import 'package:flutter/material.dart';
import '../../config/theme.dart';

class MobileScreen extends StatelessWidget {
  final Widget child;
  final Color? backgroundColor;
  final bool showStatusBar;

  const MobileScreen({
    Key? key,
    required this.child,
    this.backgroundColor,
    this.showStatusBar = true,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      color: backgroundColor ?? AppTheme.gray50,
      constraints: const BoxConstraints(maxWidth: 428),
      child: Material(
        color: backgroundColor ?? AppTheme.gray50,
        child: child,
      ),
    );
  }
}
