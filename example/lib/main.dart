import 'package:material_ui/material_ui.dart';
import 'package:super_icons_plus/super_icons_plus.dart';

void main() {
  runApp(const SuperIconsExampleApp());
}

/// Minimal example demonstrating [SuperIcons] inside Flutter's [Icon] widget.
class SuperIconsExampleApp extends StatelessWidget {
  const SuperIconsExampleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        appBar: AppBar(
          title: const Text('super_icons_plus'),
          leading: const Icon(SuperIcons.home01),
        ),
        body: const Center(
          child: Wrap(
            spacing: 24,
            runSpacing: 24,
            children: [
              Icon(SuperIcons.activity, size: 32),
              Icon(SuperIcons.shield01, size: 32, color: Colors.blue),
              Icon(SuperIcons.whatsapp, size: 32, color: Colors.green),
              Icon(SuperIcons.heart, size: 32, color: Colors.red),
              Icon(SuperIcons.barChart01, size: 32, color: Colors.indigo),
              Icon(SuperIcons.settings01, size: 32),
            ],
          ),
        ),
      ),
    );
  }
}
