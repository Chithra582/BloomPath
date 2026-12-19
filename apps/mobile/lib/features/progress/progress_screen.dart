import 'package:flutter/material.dart';
import 'package:bloompath/widgets/feature_placeholder.dart';

class ProgressScreen extends StatelessWidget {
  const ProgressScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const FeaturePlaceholderPage(
      title: 'Progress',
      subtitle: 'View streaks, completed milestones, and weekly insights.',
      icon: Icons.insights_outlined,
    );
  }
}
