import 'package:material_ui/material_ui.dart';
import 'package:super_icons_plus/super_icons_plus.dart';

import 'all_icons.dart';

void main() {
  runApp(const SuperIconsExampleApp());
}

/// Example showcase app demonstrating all [SuperIcons] inside Flutter's [Icon].
class SuperIconsExampleApp extends StatelessWidget {
  const SuperIconsExampleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'super_icons_plus Example',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorSchemeSeed: Colors.deepPurple, useMaterial3: true),
      home: const IconShowcasePage(),
    );
  }
}

class IconShowcasePage extends StatefulWidget {
  const IconShowcasePage({super.key});

  @override
  State<IconShowcasePage> createState() => _IconShowcasePageState();
}

class _IconShowcasePageState extends State<IconShowcasePage> {
  String _query = '';

  @override
  Widget build(BuildContext context) {
    final filtered = allSuperIcons
        .where((item) => item.name.toLowerCase().contains(_query.toLowerCase()))
        .toList();

    return Scaffold(
      appBar: AppBar(
        title: Text('super_icons_plus (${filtered.length} icons)'),
        leading: const Icon(SuperIcons.home01),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              decoration: const InputDecoration(
                hintText: 'Search among 1,037 icons...',
                prefixIcon: Icon(SuperIcons.searchLg),
                border: OutlineInputBorder(),
              ),
              onChanged: (value) => setState(() => _query = value),
            ),
          ),
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
                maxCrossAxisExtent: 120,
                mainAxisSpacing: 12,
                crossAxisSpacing: 12,
              ),
              itemCount: filtered.length,
              itemBuilder: (context, index) {
                final item = filtered[index];
                return Card(
                  child: Padding(
                    padding: const EdgeInsets.all(8),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(item.icon, size: 28),
                        const SizedBox(height: 8),
                        Text(
                          item.name,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.labelSmall,
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
