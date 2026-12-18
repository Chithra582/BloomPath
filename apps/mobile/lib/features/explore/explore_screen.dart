import 'package:flutter/material.dart';
import 'package:bloompath/widgets/feature_placeholder.dart';

class ExploreScreen extends StatelessWidget {
  const ExploreScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const FeaturePlaceholderPage(
      title: 'Explore',
      subtitle: 'Browse curated wellness pathways and starter templates.',
      icon: Icons.explore_outlined,
    );
  }
}
