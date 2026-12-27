# super_icons_plus

[![pub package](https://img.shields.io/pub/v/super_icons_plus.svg)](https://pub.dev/packages/super_icons_plus)
[![pub points](https://img.shields.io/pub/points/super_icons_plus)](https://pub.dev/packages/super_icons_plus/score)
[![likes](https://img.shields.io/pub/likes/super_icons_plus)](https://pub.dev/packages/super_icons_plus/score)
[![GitHub stars](https://img.shields.io/github/stars/harshtapaniya/super_icons_plus?style=social)](https://github.com/harshtapaniya/super_icons_plus)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/harshtapaniya/super_icons_plus/blob/main/LICENSE)

![super_icons_plus Banner](https://raw.githubusercontent.com/harshtapaniya/super_icons_plus/main/screenshots/banner.png)

A curated, tree-shakeable Flutter icon library with **1,037 crisp vector icons** built for effortless use inside Flutter's native `Icon(...)` widget.

## Features

- **Direct `Icon()` compatibility**: Every `SuperIcons` constant is an `IconData`, working seamlessly with `Icon`, `IconButton`, `ListTile`, `BottomNavigationBarItem`, and `IconTheme`.
- **Tree-shakeable in release builds**: All icons are declared as `static const` fields so Flutter removes unused glyphs automatically during `--tree-shake-icons`.
- **1,037 vector icons across 16 categories**: General, Arrows, Users, Files, Finance & eCommerce, Maps & Travel, Alerts, Time, Communication, Security, Layout, Images, Shapes, Charts, Media & Devices, and Editor.
- **Cross-platform ready**: Works out of the box on Android, iOS, Web, Windows, macOS, and Linux.
- **Scalable pack architecture**: Cleanly organized for adding new icon packs in future releases without breaking existing imports.

## Getting started

Install via the Flutter CLI:

```bash
flutter pub add super_icons_plus
```

Or add it directly to your `pubspec.yaml`:

```yaml
dependencies:
  super_icons_plus: ^0.0.2
```

## Usage

Import the package and pass any `SuperIcons` constant directly to `Icon`:

```dart
import 'package:material_ui/material_ui.dart';
import 'package:super_icons_plus/super_icons_plus.dart';

class MyHomePage extends StatelessWidget {
  const MyHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('super_icons_plus'),
        leading: const Icon(SuperIcons.home01),
      ),
      body: Center(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: const [
            Icon(SuperIcons.activity, size: 32),
            SizedBox(width: 16),
            Icon(SuperIcons.arrowCircleDown, size: 32, color: Colors.blue),
            SizedBox(width: 16),
            Icon(SuperIcons.shield01, size: 32, color: Colors.green),
            SizedBox(width: 16),
            Icon(SuperIcons.whatsapp, size: 32),
          ],
        ),
      ),
    );
  }
}
```

## Example App

A searchable showcase app displaying all **1,037 icons** is included in the [`example/`](https://github.com/harshtapaniya/super_icons_plus/tree/main/example) directory.

## Issues & Feedback

Found a bug or want to request a new icon pack? Open an issue on [GitHub Issues](https://github.com/harshtapaniya/super_icons_plus/issues).
