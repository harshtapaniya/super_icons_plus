import 'package:flutter_test/flutter_test.dart';
import 'package:super_icons_plus/super_icons_plus.dart';
import 'package:super_icons_plus_example/main.dart';

void main() {
  testWidgets('Example app renders SuperIcons showcase', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(const SuperIconsExampleApp());

    expect(find.text('super_icons_plus (1037 icons)'), findsOneWidget);
    expect(find.byIcon(SuperIcons.home01), findsWidgets);
    expect(find.byIcon(SuperIcons.searchLg), findsOneWidget);
  });
}
