import 'package:flutter_test/flutter_test.dart';
import 'package:super_icons_plus/super_icons_plus.dart';
import 'package:super_icons_plus_example/main.dart';

void main() {
  testWidgets('Example app renders all 22 packs cleanly', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(const SuperIconsExampleApp());

    expect(find.text('super_icons_plus · All 22 Packs'), findsOneWidget);
    expect(find.byIcon(SuperIcons.home01), findsOneWidget);
    expect(find.byIcon(SuperIcons.rocket02), findsOneWidget);
    expect(find.byIcon(CupertinoIconsPlus.heartFill), findsOneWidget);
    expect(find.byIcon(MaterialSymbols.rocketLaunch), findsOneWidget);

    await tester.scrollUntilVisible(
      find.text('22. Flags (Rounded Rectangle)'),
      300,
    );
    await tester.pumpAndSettle();

    expect(find.byIcon(BrandIcons.flutter), findsOneWidget);
    expect(find.byType(Flag), findsWidgets);
  });
}
