import 'package:flutter/material.dart';
import 'dart:math';

/// Example animations for reference
/// These are NOT part of the main app but show animation patterns

// ============================================================================
// SMOOTH TRANSITION EXAMPLES - Copy & adapt as needed
// ============================================================================

/// Example 1: Custom Slide Transition (if you want to customize further)
class CustomSlideTransition extends Page<void> {
  final Widget child;
  final int durationMs;

  const CustomSlideTransition({
    required this.child,
    this.durationMs = 500,
    LocalKey? key,
  }) : super(key: key);

  @override
  Route<void> createRoute(BuildContext context) {
    return PageRouteBuilder<void>(
      settings: this,
      pageBuilder: (context, animation, secondaryAnimation) => child,
      transitionsBuilder: (context, animation, secondaryAnimation, child) {
        const begin = Offset(1.0, 0.0);
        const end = Offset.zero;
        const curve = Curves.easeInOut;

        final tween = Tween(begin: begin, end: end).chain(
          CurveTween(curve: curve),
        );

        return SlideTransition(
          position: animation.drive(tween),
          child: child,
        );
      },
      transitionDuration: Duration(milliseconds: durationMs),
    );
  }
}

// ============================================================================
// CUSTOM ANIMATION CONTROLLER EXAMPLE
// ============================================================================

/// Example of creating a custom animated widget
class PulsingWidget extends StatefulWidget {
  final Widget child;
  final Duration duration;
  final double minScale;
  final double maxScale;

  const PulsingWidget({
    Key? key,
    required this.child,
    this.duration = const Duration(milliseconds: 800),
    this.minScale = 0.8,
    this.maxScale = 1.0,
  }) : super(key: key);

  @override
  State<PulsingWidget> createState() => _PulsingWidgetState();
}

class _PulsingWidgetState extends State<PulsingWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: widget.duration,
      vsync: this,
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ScaleTransition(
      scale: Tween<double>(begin: widget.minScale, end: widget.maxScale)
          .animate(_controller),
      child: widget.child,
    );
  }
}

// ============================================================================
// STAGGERED ANIMATION EXAMPLE
// ============================================================================

/// For animating a list of items with delays
class StaggeredListAnimation extends StatefulWidget {
  final List<Widget> items;
  final Duration delayBetweenItems;
  final Duration itemAnimationDuration;

  const StaggeredListAnimation({
    Key? key,
    required this.items,
    this.delayBetweenItems = const Duration(milliseconds: 100),
    this.itemAnimationDuration = const Duration(milliseconds: 500),
  }) : super(key: key);

  @override
  State<StaggeredListAnimation> createState() => _StaggeredListAnimationState();
}

class _StaggeredListAnimationState extends State<StaggeredListAnimation>
    with TickerProviderStateMixin {
  late List<AnimationController> _controllers;

  @override
  void initState() {
    super.initState();
    _controllers = List.generate(
      widget.items.length,
      (index) => AnimationController(
        duration: widget.itemAnimationDuration,
        vsync: this,
      ),
    );

    for (int i = 0; i < _controllers.length; i++) {
      Future.delayed(
        widget.delayBetweenItems * i,
        () => _controllers[i].forward(),
      );
    }
  }

  @override
  void dispose() {
    for (var controller in _controllers) {
      controller.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      itemCount: widget.items.length,
      itemBuilder: (context, index) {
        return SlideTransition(
          position: _controllers[index].drive(
            Tween(begin: const Offset(0.5, 0), end: Offset.zero),
          ),
          child: FadeTransition(
            opacity: _controllers[index],
            child: widget.items[index],
          ),
        );
      },
    );
  }
}

// ============================================================================
// BOUNCE ANIMATION EXAMPLE
// ============================================================================

/// BounceTransition - Use with GetX: Get.toNamed(route, transition: bounceTransition)
/// Alternative: Wrap your page with this page transition
BounceTransitionPage createBounceTransitionPage({
  required Widget child,
  Duration duration = const Duration(milliseconds: 600),
}) {
  return BounceTransitionPage(child: child, duration: duration);
}

class BounceTransitionPage extends PageRouteBuilder {
  final Widget child;
  final Duration duration;

  BounceTransitionPage({
    required this.child,
    this.duration = const Duration(milliseconds: 600),
  }) : super(
          pageBuilder: (context, animation, secondaryAnimation) => child,
          transitionsBuilder: (context, animation, secondaryAnimation, child) {
            final bounceAnimation = Tween<double>(begin: 0, end: 1).animate(
              CurvedAnimation(parent: animation, curve: Curves.bounceOut),
            );

            return FadeTransition(
              opacity: animation,
              child: ScaleTransition(
                scale: bounceAnimation,
                child: child,
              ),
            );
          },
          transitionDuration: duration,
        );
}

// ============================================================================
// GRADIENT SLIDE ANIMATION EXAMPLE
// ============================================================================

class GradientSlideAnimation extends StatefulWidget {
  final Widget child;
  final Duration duration;

  const GradientSlideAnimation({
    Key? key,
    required this.child,
    this.duration = const Duration(milliseconds: 500),
  }) : super(key: key);

  @override
  State<GradientSlideAnimation> createState() => _GradientSlideAnimationState();
}

class _GradientSlideAnimationState extends State<GradientSlideAnimation>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: widget.duration,
      vsync: this,
    )..forward();

    _animation = Tween<double>(begin: -1, end: 0).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeInOut),
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _animation,
      builder: (context, child) {
        return Transform.translate(
          offset: Offset(_animation.value * 400, 0),
          child: child,
        );
      },
      child: widget.child,
    );
  }
}

// ============================================================================
// FLIP ANIMATION EXAMPLE
// ============================================================================

class FlipTransition extends StatefulWidget {
  final Widget frontWidget;
  final Widget backWidget;
  final Duration duration;

  const FlipTransition({
    Key? key,
    required this.frontWidget,
    required this.backWidget,
    this.duration = const Duration(milliseconds: 600),
  }) : super(key: key);

  @override
  State<FlipTransition> createState() => _FlipTransitionState();
}

class _FlipTransitionState extends State<FlipTransition>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: widget.duration,
      vsync: this,
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () {
        if (_controller.isCompleted) {
          _controller.reverse();
        } else {
          _controller.forward();
        }
      },
      child: AnimatedBuilder(
        animation: _controller,
        builder: (context, child) {
          final angle = _controller.value * 3.14159;
          final transform = Matrix4.identity()
            ..setEntry(3, 2, 0.001)
            ..rotateY(angle);

          return Transform(
            alignment: Alignment.center,
            transform: transform,
            child: angle <= 1.5707
                ? widget.frontWidget
                : Transform(
                    alignment: Alignment.center,
                    transform: Matrix4.identity()..rotateY(3.14159),
                    child: widget.backWidget,
                  ),
          );
        },
      ),
    );
  }
}

// ============================================================================
// SHAKE ANIMATION EXAMPLE (for error states)
// ============================================================================

class ShakeAnimation extends StatefulWidget {
  final Widget child;
  final Duration duration;
  final double distance;

  const ShakeAnimation({
    Key? key,
    required this.child,
    this.duration = const Duration(milliseconds: 500),
    this.distance = 10,
  }) : super(key: key);

  @override
  State<ShakeAnimation> createState() => _ShakeAnimationState();
}

class _ShakeAnimationState extends State<ShakeAnimation>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: widget.duration,
      vsync: this,
    )..forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, child) {
        final value =
            0.5 + 0.5 * sin(_controller.value * 2 * 3.14159); // Sine wave
        return Transform.translate(
          offset: Offset(
              (_controller.value * widget.distance * 2 - widget.distance),
              0), // Move back and forth
          child: child,
        );
      },
      child: widget.child,
    );
  }
}

// ============================================================================
// USAGE EXAMPLES IN CODE
// ============================================================================

/*
// Example 1: Using in a screen
class ExampleScreen extends StatelessWidget {
  const ExampleScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return GradientSlideAnimation(
      duration: Duration(milliseconds: 600),
      child: Scaffold(
        body: Center(
          child: Text('Animated Screen'),
        ),
      ),
    );
  }
}

// Example 2: Using PulsingWidget
class ExamplePulsing extends StatelessWidget {
  const ExamplePulsing({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return PulsingWidget(
      duration: Duration(milliseconds: 800),
      minScale: 0.8,
      maxScale: 1.1,
      child: Container(
        width: 100,
        height: 100,
        color: Colors.red,
      ),
    );
  }
}

// Example 3: Navigating with custom transition
Get.to(() => YourScreen(), transition: Transition.zoom);

// Example 4: Using ShakeAnimation for errors
class ErrorIndicator extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ShakeAnimation(
      distance: 15,
      child: Container(
        padding: EdgeInsets.all(16),
        color: Colors.red,
        child: Text('Error occurred!'),
      ),
    );
  }
}
*/

// ============================================================================
// REFERENCE: Available GetX Transitions
// ============================================================================

/*
Transition.fade          - Fade in/out
Transition.fadeIn        - Fade in only
Transition.fadeOut       - Fade out only
Transition.rightToLeft   - Slide from right
Transition.leftToRight   - Slide from left
Transition.upToDown      - Slide from top
Transition.downToUp      - Slide from bottom
Transition.scale         - Scale/zoom effect
Transition.rotate        - Rotation effect
Transition.size          - Size change
Transition.cupertino     - iOS bounce style
Transition.circularReveal - Circular reveal
Transition.zoom          - Zoom effect (used in app)
Transition.noTransition  - No animation
*/
