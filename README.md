# super_icons_plus

[![pub package](https://img.shields.io/pub/v/super_icons_plus.svg)](https://pub.dev/packages/super_icons_plus)
[![pub points](https://img.shields.io/pub/points/super_icons_plus)](https://pub.dev/packages/super_icons_plus/score)
[![likes](https://img.shields.io/pub/likes/super_icons_plus)](https://pub.dev/packages/super_icons_plus/score)
[![Web Explorer](https://img.shields.io/badge/Icon%20Explorer-57%2C297%2B%20Icons-0071E3)](https://harshtapaniya.github.io/super_icons_plus/)
[![GitHub stars](https://img.shields.io/github/stars/harshtapaniya/super_icons_plus?style=social)](https://github.com/harshtapaniya/super_icons_plus)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/harshtapaniya/super_icons_plus/blob/main/LICENSE)

![super_icons_plus Banner](https://raw.githubusercontent.com/harshtapaniya/super_icons_plus/main/screenshots/banner.png)

An **all-in-one Flutter icon master package** bundling **57,301+ crisp vector icons & multi-color country flags across 22 dedicated packs** into a single dependency — ready for Flutter's native `Icon(...)` widget and `Flag(...)` widget.

## Live Web Icon Search Explorer

Find any icon or country flag in seconds before writing a single line of code:

👉 **[Explore all 57,297+ Icons & Flags Live → https://harshtapaniya.github.io/super_icons_plus/](https://harshtapaniya.github.io/super_icons_plus/)**

- **Search & Filter by 14 Categories or 22 Packs** (`UI & Controls`, `Finance & Commerce`, `Brands & Logos`, `Country Flags`, etc.)
- **Live Preview Controls:** Switch Light/Dark theme, adjust icon size (`20–44px`), and test custom hex colors
- **One-Click Copy:** Click any icon or flag to copy ready-to-paste `Icon(...)` / `Flag(...)` Dart code instantly

## Features

- **One package, everything included**: UI icons, iOS Cupertino, Material 3 Symbols, Brand Logos, and 278 multi-color Country Flags.
- **Dedicated pack classes**: Clean autocomplete per pack (`SuperIcons.*`, `CupertinoIconsPlus.*`, `MaterialSymbols.*`, `BootstrapIcons.*`, `BrandIcons.*`, `Flags.*`, etc.) with zero name collisions.
- **Direct `Icon()` compatibility**: All 57,023 font icons are `const IconData`, working natively inside `Icon`, `IconButton`, `ListTile`, and `NavigationBar`.
- **Easy Country Flags**: Rectangular, rounded, circular (`Flag.circle`), and ISO country-code lookup (`Flag.fromCode('IN')`).
- **Tree-shakeable in release builds**: Unused glyphs and font files are stripped automatically by Flutter during `--tree-shake-icons`.

## Getting Started

Install via the Flutter CLI:

```bash
flutter pub add super_icons_plus
```

Or add it to your `pubspec.yaml`:

```yaml
dependencies:
  super_icons_plus: ^1.0.0
```

Import once anywhere in your Dart/Flutter code:

```dart
import 'package:super_icons_plus/super_icons_plus.dart';
```

## Included Packs & Quick Usage (22 Packs · 57,301+ Assets)

Every pack is accessed directly through its own dedicated class:

| # | Pack | Class | Count | Example |
|---|---|---|---|---|
| 1 | **SuperIcons (Core)** | `SuperIcons` | 1,037 | `Icon(SuperIcons.home01)` |
| 2 | **Cupertino Icons (iOS)** | `CupertinoIconsPlus` | 1,322 | `Icon(CupertinoIconsPlus.heartFill)` |
| 3 | **Material Symbols (M3)** | `MaterialSymbols` | 16,542 | `Icon(MaterialSymbols.rocketLaunch)` |
| 4 | **Country & Region Flags** | `Flag` / `Flags` | 278 | `Flag(Flags.india)` |
| 5 | **Bootstrap Icons** | `BootstrapIcons` | 2,078 | `Icon(BootstrapIcons.github)` |
| 6 | **BoxIcons** | `BoxIcons` | 1,634 | `Icon(BoxIcons.home)` |
| 7 | **Clarity Icons** | `ClarityIcons` | 1,105 | `Icon(ClarityIcons.homeSolid)` |
| 8 | **Eva Icons** | `EvaIcons` | 490 | `Icon(EvaIcons.flash)` |
| 9 | **HeroIcons** | `HeroIcons` | 648 | `Icon(HeroIcons.sparkles)` |
| 10 | **Iconsax** | `Iconsax` | 2,298 | `Icon(Iconsax.shieldTick)` |
| 11 | **IonIcons** | `IonIcons` | 1,357 | `Icon(IonIcons.rocket)` |
| 12 | **MingCute Icons** | `MingCuteIcons` | 3,322 | `Icon(MingCuteIcons.home1Line)` |
| 13 | **Lucide Icons** | `LucideIcons` | 2,537 | `Icon(LucideIcons.sparkles)` |
| 14 | **Font Awesome Free** | `FontAwesomeIcons` | 2,883 | `Icon(FontAwesomeIcons.rocket)` |
| 15 | **Tabler Icons** | `TablerIcons` | 7,129 | `Icon(TablerIcons.brandFlutter)` |
| 16 | **Remix Icon** | `RemixIcons` | 3,229 | `Icon(RemixIcons.rocketLine)` |
| 17 | **Phosphor Icons** | `PhosphorIcons` | 3,024 | `Icon(PhosphorIcons.rocket)` |
| 18 | **Line Awesome** | `LineAwesomeIcons` | 1,555 | `Icon(LineAwesomeIcons.heart)` |
| 19 | **GitHub Octicons** | `OctIcons` | 368 | `Icon(OctIcons.markGithub)` |
| 20 | **Feather Icons** | `FeatherIcons` | 287 | `Icon(FeatherIcons.feather)` |
| 21 | **Ant Design Icons** | `AntDesignIcons` | 698 | `Icon(AntDesignIcons.rocket)` |
| 22 | **Brand Logos (Simple Icons)** | `BrandIcons` | 3,480 | `Icon(BrandIcons.flutter)` |

## Quick Example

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
        child: Wrap(
          spacing: 20,
          runSpacing: 20,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            // UI & Platform Icons (works inside any native Icon widget)
            const Icon(SuperIcons.rocket02, size: 32),
            const Icon(CupertinoIconsPlus.heartFill, size: 32, color: Colors.pink),
            const Icon(MaterialSymbols.rocketLaunch, size: 32),
            const Icon(MaterialSymbols.homeRounded, size: 32),
            const Icon(BootstrapIcons.github, size: 32),
            const Icon(BoxIcons.home, size: 32),
            const Icon(ClarityIcons.homeSolid, size: 32),
            const Icon(EvaIcons.flash, size: 32, color: Colors.amber),
            const Icon(HeroIcons.sparkles, size: 32),
            const Icon(Iconsax.shieldTick, size: 32, color: Colors.green),
            const Icon(IonIcons.rocket, size: 32),
            const Icon(MingCuteIcons.home1Line, size: 32),
            const Icon(LucideIcons.sparkles, size: 32),
            const Icon(FontAwesomeIcons.rocket, size: 32),
            const Icon(TablerIcons.brandFlutter, size: 32),
            const Icon(RemixIcons.rocketLine, size: 32),
            const Icon(PhosphorIcons.rocket, size: 32),
            const Icon(LineAwesomeIcons.heart, size: 32),
            const Icon(OctIcons.markGithub, size: 32),
            const Icon(FeatherIcons.feather, size: 32),
            const Icon(AntDesignIcons.rocket, size: 32),
            const Icon(BrandIcons.flutter, size: 32, color: Colors.blue),

            // Multi-Color Country Flags
            Flag(Flags.india, size: 28, borderRadius: BorderRadius.circular(4)),
            const Flag.circle(Flags.unitedStates, size: 32),
            Flag.fromCode('GB', size: 28),
          ],
        ),
      ),
    );
  }
}
```

## Country Flags (`Flag` & `Flags`)

Render crisp, multi-color vector flags (`4:3` rectangle, rounded corners, or circle) using either `Flags.*` constants or dynamic ISO 3166-1 alpha-2 codes:

```dart
// Named flag constant (with optional rounded corners)
Flag(Flags.india, size: 32, borderRadius: BorderRadius.circular(6))

// Circular flag avatar
const Flag.circle(Flags.usa, size: 32)

// Lookup dynamically by ISO country code (case-insensitive)
Flag.fromCode('GB', size: 28)
Flag.circleFromCode('JP', size: 32)

// Access FlagData directly (returns null if unknown)
final FlagData? flag = Flags.byCode('DE');
```

## Example App

See [`example/lib/main.dart`](https://github.com/harshtapaniya/super_icons_plus/blob/main/example/lib/main.dart) for a clean, ready-to-run demo displaying all **22 icon & flag packs** with their exact class and property names.

## Licenses & Attributions

`super_icons_plus` is released under the [MIT License](https://github.com/harshtapaniya/super_icons_plus/blob/main/LICENSE). Each bundled icon & flag pack retains its original open-source license:

| # | Pack | Version | License | Source |
|---|---|---|---|---|
| 1 | SuperIcons (Core) | 1.0.0 | MIT | [super_icons_plus](https://github.com/harshtapaniya/super_icons_plus) |
| 2 | Cupertino Icons | 2.0.0 | MIT | [cupertino_icons](https://pub.dev/packages/cupertino_icons) |
| 3 | Material Symbols | 0.51.0 | Apache-2.0 | [fonts.google.com/icons](https://fonts.google.com/icons) |
| 4 | Flag Icons (`Flags`) | 7.10.0 | MIT | [flagicons.lipis.dev](https://flagicons.lipis.dev/) |
| 5 | Bootstrap Icons | 1.13.2 | MIT | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| 6 | BoxIcons | 2.1.4 | MIT / SIL OFL-1.1 / CC-BY-4.0 | [boxicons.com](https://boxicons.com/) |
| 7 | Clarity Icons | 1.2.4 | MIT | [clarity.design](https://clarity.design/) |
| 8 | Eva Icons | 1.1.3 | MIT | [akveo.github.io/eva-icons](https://akveo.github.io/eva-icons/) |
| 9 | Heroicons | 2.2.0 | MIT | [heroicons.com](https://heroicons.com/) |
| 10 | Iconsax | 0.1.1 | MIT | [iconsax.io](https://iconsax.io/) |
| 11 | Ionicons | 8.1.1 | MIT | [ionic.io/ionicons](https://ionic.io/ionicons) |
| 12 | MingCute Icons | 2.9.72 | Apache-2.0 | [mingcute.com](https://www.mingcute.com/) |
| 13 | Lucide Icons | 1.96.0 | ISC | [lucide.dev](https://lucide.dev/) |
| 14 | Font Awesome Free | 7.3.1 | MIT / SIL OFL-1.1 / CC-BY-4.0 | [fontawesome.com](https://fontawesome.com/) |
| 15 | Tabler Icons | 3.62.0 | MIT | [tabler.io/icons](https://tabler.io/icons) |
| 16 | Remix Icon | 4.9.1 | Apache-2.0 | [remixicon.com](https://remixicon.com/) |
| 17 | Phosphor Icons | 2.1.2 | MIT | [phosphoricons.com](https://phosphoricons.com/) |
| 18 | Line Awesome | 2.1.0 | MIT | [icons8.com/line-awesome](https://icons8.com/line-awesome) |
| 19 | GitHub Octicons | 19.44.0 | MIT | [primer.style/octicons](https://primer.style/octicons/) |
| 20 | Feather Icons | 4.29.2 | MIT | [feathericons.com](https://feathericons.com/) |
| 21 | Ant Design Icons | 4.6.0 | MIT | [ant-design-icons](https://github.com/ant-design/ant-design-icons) |
| 22 | Brand Logos (Simple Icons) | 16.42.0 | CC0-1.0 | [simpleicons.org](https://simpleicons.org/) |

Full license list is also included in `THIRD_PARTY_LICENSES.md` inside the package.

## Issues & Feedback

Found a bug or want to request another icon pack? Open an issue on [GitHub Issues](https://github.com/harshtapaniya/super_icons_plus/issues).
