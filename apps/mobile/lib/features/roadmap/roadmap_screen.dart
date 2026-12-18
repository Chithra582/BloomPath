import 'package:flutter/material.dart';
import 'package:bloompath/widgets/feature_placeholder.dart';

class RoadmapScreen extends StatelessWidget {
  const RoadmapScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const FeaturePlaceholderPage(
      title: 'My Pathways',
      subtitle: 'Track your active multi-week roadmaps and daily tasks.',
      icon: Icons.route_outlined,
    );
  }
}
