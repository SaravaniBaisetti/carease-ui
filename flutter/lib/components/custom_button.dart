import 'package:flutter/material.dart';
import '../../config/theme.dart';

class CustomButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;
  final ButtonVariant variant;
  final ButtonSize size;
  final bool isLoading;
  final Widget? prefix;
  final Widget? suffix;
  final double? width;

  const CustomButton({
    Key? key,
    required this.text,
    required this.onPressed,
    this.variant = ButtonVariant.primary,
    this.size = ButtonSize.large,
    this.isLoading = false,
    this.prefix,
    this.suffix,
    this.width,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final container = _buildButtonStyle();

    return SizedBox(
      width: width ?? double.infinity,
      height: _getHeight(),
      child: ElevatedButton(
        onPressed: isLoading ? null : onPressed,
        style: ElevatedButton.styleFrom(
          backgroundColor: container['backgroundColor'],
          foregroundColor: container['foregroundColor'],
          elevation: 0,
          side: container['borderSide'],
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
          ),
          disabledBackgroundColor: AppTheme.muted,
        ),
        child: isLoading
            ? SizedBox(
                height: _getHeight() * 0.5,
                width: _getHeight() * 0.5,
                child: CircularProgressIndicator(
                  strokeWidth: 2,
                  valueColor: AlwaysStoppedAnimation<Color>(
                    container['foregroundColor'],
                  ),
                ),
              )
            : Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (prefix != null) ...[
                    prefix!,
                    const SizedBox(width: 8),
                  ],
                  Text(
                    text,
                    style: TextStyle(
                      fontSize: _getTextSize(),
                      fontWeight: FontWeight.w600,
                      color: container['foregroundColor'],
                    ),
                  ),
                  if (suffix != null) ...[
                    const SizedBox(width: 8),
                    suffix!,
                  ],
                ],
              ),
      ),
    );
  }

  Map<String, dynamic> _buildButtonStyle() {
    switch (variant) {
      case ButtonVariant.primary:
        return {
          'backgroundColor': AppTheme.primary,
          'foregroundColor': AppTheme.primaryForeground,
          'borderSide': BorderSide.none,
        };
      case ButtonVariant.secondary:
        return {
          'backgroundColor': AppTheme.secondary,
          'foregroundColor': AppTheme.secondaryForeground,
          'borderSide': BorderSide.none,
        };
      case ButtonVariant.outline:
        return {
          'backgroundColor': Colors.transparent,
          'foregroundColor': AppTheme.primary,
          'borderSide': const BorderSide(color: AppTheme.border, width: 1),
        };
      case ButtonVariant.destructive:
        return {
          'backgroundColor': AppTheme.destructive,
          'foregroundColor': AppTheme.destructiveForeground,
          'borderSide': BorderSide.none,
        };
      case ButtonVariant.ghost:
        return {
          'backgroundColor': Colors.transparent,
          'foregroundColor': AppTheme.primary,
          'borderSide': BorderSide.none,
        };
    }
  }

  double _getHeight() {
    switch (size) {
      case ButtonSize.small:
        return 32;
      case ButtonSize.medium:
        return 40;
      case ButtonSize.large:
        return 48;
      case ButtonSize.extraLarge:
        return 56;
    }
  }

  double _getTextSize() {
    switch (size) {
      case ButtonSize.small:
        return 12;
      case ButtonSize.medium:
        return 14;
      case ButtonSize.large:
        return 16;
      case ButtonSize.extraLarge:
        return 18;
    }
  }
}

enum ButtonVariant { primary, secondary, outline, destructive, ghost }

enum ButtonSize { small, medium, large, extraLarge }
