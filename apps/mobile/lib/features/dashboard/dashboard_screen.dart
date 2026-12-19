import 'package:flutter/material.dart';
import 'package:bloompath/widgets/feature_placeholder.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const FeaturePlaceholderPage(
      title: 'Dashboard',
      subtitle: 'Your daily wellness habits and active pathway overview.',
      icon: Icons.dashboard_outlined,
    );
  }
}
