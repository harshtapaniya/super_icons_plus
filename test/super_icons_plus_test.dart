import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:super_icons_plus/super_icons_plus.dart';

void main() {
  group('super_icons_plus master package', () {
    test('preserves core SuperIcons icons', () {
      expect(SuperIcons.activityHeart.fontFamily, 'SuperIcons');
      expect(SuperIcons.activityHeart.fontPackage, 'super_icons_plus');
      expect(SuperIcons.activityHeart.codePoint, 0xe001);
      expect(SuperIcons.home01.fontPackage, 'super_icons_plus');
    });

    test('exposes all 21 icon font packs via dedicated classes', () {
      const samples = <IconData>[
        CupertinoIconsPlus.heart,
        MaterialSymbols.home,
        MaterialSymbols.homeRounded,
        MaterialSymbols.homeStorageSharp,
        BootstrapIcons.github,
        BoxIcons.apple,
        ClarityIcons.cameraLine,
        EvaIcons.flash,
        HeroIcons.printer,
        Iconsax.home,
        IonIcons.airplane,
        MingCuteIcons.airplaneLine,
        LucideIcons.activity,
        FontAwesomeIcons.rocket,
        TablerIcons.home,
        RemixIcons.homeLine,
        PhosphorIcons.heart,
        LineAwesomeIcons.android,
        OctIcons.markGithub,
        FeatherIcons.camera,
        AntDesignIcons.home,
        BrandIcons.flutter,
      ];

      for (final icon in samples) {
        expect(icon.fontPackage, 'super_icons_plus');
        expect(icon.codePoint, greaterThan(0));
      }
    });

    test('provides 278 multi-color Country Flags with ISO lookup', () {
      expect(Flags.values.length, 278);
      expect(Flags.india.code, 'in');
      expect(Flags.india.assetPath, 'assets/flags/in.svg');
      expect(Flags.byCode('IN'), Flags.india);
      expect(Flags.byCode('us'), Flags.unitedStates);
      expect(Flags.byCode('unknown_xx'), isNull);
    });

    testWidgets('renders icons and Flag widgets cleanly', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(
        Directionality(
          textDirection: TextDirection.ltr,
          child: Wrap(
            children: [
              const Icon(SuperIcons.home01),
              const Icon(CupertinoIconsPlus.heart),
              const Icon(MaterialSymbols.home),
              const Icon(BootstrapIcons.github),
              const Icon(BrandIcons.flutter),
              const Flag(Flags.india, size: 24),
              const Flag.circle(Flags.unitedStates, size: 24),
              Flag.fromCode('GB', size: 24),
              Flag.fromCode('INVALID', fallback: const Text('N/A')),
            ],
          ),
        ),
      );

      expect(find.byIcon(SuperIcons.home01), findsOneWidget);
      expect(find.byIcon(CupertinoIconsPlus.heart), findsOneWidget);
      expect(find.byIcon(MaterialSymbols.home), findsOneWidget);
      expect(find.byIcon(BootstrapIcons.github), findsOneWidget);
      expect(find.byIcon(BrandIcons.flutter), findsOneWidget);
      expect(find.byType(Flag), findsNWidgets(4));
      expect(find.text('N/A'), findsOneWidget);
    });
  });
}
