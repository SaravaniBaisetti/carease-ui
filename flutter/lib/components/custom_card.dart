import 'package:flutter/material.dart';
import '../../config/theme.dart';

class CustomCard extends StatelessWidget {
  final Widget child;
  final EdgeInsets padding;
  final double borderRadius;
  final Color? backgroundColor;
  final Border? border;
  final VoidCallback? onTap;
  final List<BoxShadow>? boxShadow;

  const CustomCard({
    Key? key,
    required this.child,
    this.padding = const EdgeInsets.all(16),
    this.borderRadius = 12,
    this.backgroundColor,
    this.border,
    this.onTap,
    this.boxShadow,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final widget = Container(
      padding: padding,
      decoration: BoxDecoration(
        color: backgroundColor ?? Colors.white,
        borderRadius: BorderRadius.circular(borderRadius),
        border: border,
        boxShadow: boxShadow ??
            [
              BoxShadow(
                color: Colors.black.withOpacity(0.05),
                blurRadius: 8,
                offset: const Offset(0, 2),
              ),
            ],
      ),
      child: child,
    );

    if (onTap != null) {
      return GestureDetector(onTap: onTap, child: widget);
    }

    return widget;
  }
}

class AlertCard extends StatelessWidget {
  final String title;
  final String subtitle;
  final String time;
  final AlertType type;
  final VoidCallback? onTap;
  final Widget? trailing;

  const AlertCard({
    Key? key,
    required this.title,
    required this.subtitle,
    required this.time,
    this.type = AlertType.warning,
    this.onTap,
    this.trailing,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final colors = _getAlertColors();

    return CustomCard(
      backgroundColor: colors['backgroundColor'],
      border: Border.all(
        color: colors['borderColor'] as Color,
        width: 2,
      ),
      padding: const EdgeInsets.all(16),
      onTap: onTap,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: colors['iconBackgroundColor'],
              borderRadius: BorderRadius.circular(8),
            ),
            child: Icon(
              _getAlertIcon(),
              color: colors['iconColor'],
              size: 24,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w600,
                    color: AppTheme.gray900,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  style: const TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.normal,
                    color: AppTheme.gray600,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  time,
                  style: const TextStyle(
                    fontSize: 12,
                    color: AppTheme.gray500,
                  ),
                ),
              ],
            ),
          ),
          if (trailing != null) trailing!,
        ],
      ),
    );
  }

  IconData _getAlertIcon() {
    switch (type) {
      case AlertType.error:
        return Icons.error_outline;
      case AlertType.warning:
        return Icons.warning_outlined;
      case AlertType.info:
        return Icons.info_outline;
      case AlertType.success:
        return Icons.check_circle_outline;
    }
  }

  Map<String, Color> _getAlertColors() {
    switch (type) {
      case AlertType.error:
        return {
          'backgroundColor': AppTheme.red50,
          'borderColor': AppTheme.red200,
          'iconColor': AppTheme.red600,
          'iconBackgroundColor': AppTheme.red600.withOpacity(0.1),
        };
      case AlertType.warning:
        return {
          'backgroundColor': AppTheme.yellow50,
          'borderColor': AppTheme.yellow200,
          'iconColor': AppTheme.yellow600,
          'iconBackgroundColor': AppTheme.yellow600.withOpacity(0.1),
        };
      case AlertType.info:
        return {
          'backgroundColor': AppTheme.blue50,
          'borderColor': AppTheme.blue200,
          'iconColor': AppTheme.blue600,
          'iconBackgroundColor': AppTheme.blue600.withOpacity(0.1),
        };
      case AlertType.success:
        return {
          'backgroundColor': AppTheme.blue50,
          'borderColor': AppTheme.blue200,
          'iconColor': AppTheme.green500,
          'iconBackgroundColor': AppTheme.green500.withOpacity(0.1),
        };
    }
  }
}

enum AlertType { error, warning, info, success }
