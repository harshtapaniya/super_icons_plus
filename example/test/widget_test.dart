import 'package:flutter_test/flutter_test.dart';
import 'package:super_icons_plus/super_icons_plus.dart';
import 'package:super_icons_plus_example/main.dart';

void main() {
  testWidgets('Example app renders SuperIcons', (WidgetTester tester) async {
    await tester.pumpWidget(const SuperIconsExampleApp());

    expect(find.text('super_icons_plus'), findsOneWidget);
    expect(find.byIcon(SuperIcons.home01), findsOneWidget);
    expect(find.byIcon(SuperIcons.activity), findsOneWidget);
    expect(find.byIcon(SuperIcons.whatsapp), findsOneWidget);
  });
}
