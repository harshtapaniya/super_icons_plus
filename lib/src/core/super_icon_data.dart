import 'package:flutter/widgets.dart';

/// Alias for [IconData] used across all font-based packs in `super_icons_plus`.
///
/// Using [IconData] directly ensures full compatibility with Flutter 3.50+
/// (where [IconData] is `final`) and preserves `--tree-shake-icons` in release
/// builds.
typedef SuperIconData = IconData;

/// Shared package constants for `super_icons_plus` icon packs.
abstract final class SuperIconsConfig {
  /// The pub package name passed as `fontPackage` to every [IconData].
  static const String packageName = 'super_icons_plus';
}
