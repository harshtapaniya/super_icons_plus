import 'package:flutter/widgets.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../core/super_icon_data.dart';
import '../packs/flags/flags.dart';

/// Renders a crisp, multi-color SVG country or region flag from [Flags].
///
/// Example:
/// ```dart
/// Flag(Flags.india, size: 28)
/// Flag.circle(Flags.unitedStates, size: 32)
/// Flag.fromCode('IN', size: 28)
/// ```
class Flag extends StatelessWidget {
  /// Creates a rectangular (or rounded-rectangle) flag widget.
  const Flag(
    this.flag, {
    super.key,
    this.size = 24,
    this.width,
    this.height,
    this.borderRadius,
    this.fit = BoxFit.cover,
    this.semanticLabel,
  })  : _isCircle = false,
        _fallback = null;

  /// Creates a circular flag widget (useful for phone/language pickers).
  const Flag.circle(
    this.flag, {
    super.key,
    this.size = 24,
    this.fit = BoxFit.cover,
    this.semanticLabel,
  })  : width = size,
        height = size,
        borderRadius = null,
        _isCircle = true,
        _fallback = null;

  const Flag._fallback(
    this._fallback, {
    super.key,
    this.size = 24,
    this.width,
    this.height,
  })  : flag = null,
        borderRadius = null,
        fit = BoxFit.cover,
        semanticLabel = null,
        _isCircle = false;

  /// Creates a rectangular flag by two-letter ISO/region code (case-insensitive).
  ///
  /// Falls back to [fallback] (or an empty [SizedBox]) when [code] is unknown.
  factory Flag.fromCode(
    String code, {
    Key? key,
    double size = 24,
    double? width,
    double? height,
    BorderRadiusGeometry? borderRadius,
    BoxFit fit = BoxFit.cover,
    String? semanticLabel,
    Widget? fallback,
  }) {
    final match = Flags.byCode(code);
    if (match == null) {
      return Flag._fallback(
        fallback,
        key: key,
        size: size,
        width: width,
        height: height,
      );
    }
    return Flag(
      match,
      key: key,
      size: size,
      width: width,
      height: height,
      borderRadius: borderRadius,
      fit: fit,
      semanticLabel: semanticLabel,
    );
  }

  /// Creates a circular flag by two-letter ISO/region code (case-insensitive).
  ///
  /// Falls back to [fallback] (or an empty [SizedBox]) when [code] is unknown.
  factory Flag.circleFromCode(
    String code, {
    Key? key,
    double size = 24,
    BoxFit fit = BoxFit.cover,
    String? semanticLabel,
    Widget? fallback,
  }) {
    final match = Flags.byCode(code);
    if (match == null) {
      return Flag._fallback(
        fallback,
        key: key,
        size: size,
        width: size,
        height: size,
      );
    }
    return Flag.circle(
      match,
      key: key,
      size: size,
      fit: fit,
      semanticLabel: semanticLabel,
    );
  }

  /// The [FlagData] descriptor to display.
  final FlagData? flag;

  /// Base size used to compute default 4:3 width (`size * 4 / 3`) and height (`size`),
  /// or diameter when using [Flag.circle].
  final double size;

  /// Explicit width override.
  final double? width;

  /// Explicit height override.
  final double? height;

  /// Optional corner radius for rectangular flags.
  final BorderRadiusGeometry? borderRadius;

  /// How the flag SVG is inscribed into the box. Defaults to [BoxFit.cover].
  final BoxFit fit;

  /// Optional accessibility label. Defaults to [FlagData.name].
  final String? semanticLabel;

  final bool _isCircle;
  final Widget? _fallback;

  @override
  Widget build(BuildContext context) {
    final data = flag;
    if (data == null) {
      if (_fallback != null) return _fallback;
      return SizedBox(width: width ?? (size * 4 / 3), height: height ?? size);
    }

    final resolvedHeight = height ?? size;
    final resolvedWidth = width ?? (_isCircle ? size : resolvedHeight * 4 / 3);

    final svg = SvgPicture.asset(
      data.assetPath,
      package: SuperIconsConfig.packageName,
      width: resolvedWidth,
      height: resolvedHeight,
      fit: fit,
      semanticsLabel: semanticLabel ?? data.name,
    );

    if (_isCircle) {
      return ClipOval(
        child: SizedBox(
          width: resolvedWidth,
          height: resolvedHeight,
          child: svg,
        ),
      );
    }

    if (borderRadius != null) {
      return ClipRRect(borderRadius: borderRadius!, child: svg);
    }

    return svg;
  }
}
