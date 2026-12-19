import 'package:flutter/material.dart';
import 'package:bloompath/widgets/feature_placeholder.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const FeaturePlaceholderPage(
      title: 'Profile',
      subtitle: 'Manage your preferences, reminders, and app settings.',
      icon: Icons.person_outline,
    );
  }
}
