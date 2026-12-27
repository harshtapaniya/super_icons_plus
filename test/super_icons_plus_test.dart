import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:super_icons_plus/super_icons_plus.dart';

void main() {
  group('SuperIcons', () {
    test('icons expose valid IconData bound to super_icons_plus', () {
      expect(SuperIcons.activityHeart, isA<IconData>());
      expect(SuperIcons.activityHeart.fontFamily, 'SuperIcons');
      expect(SuperIcons.activityHeart.fontPackage, 'super_icons_plus');
      expect(SuperIcons.activityHeart.codePoint, 0xe001);
      expect(SuperIcons.activity.codePoint, 0xe002);
      expect(SuperIcons.arrowCircleDown.codePoint, greaterThan(0xe000));
      expect(SuperIcons.flower.fontFamily, 'SuperIcons');
      expect(SuperIcons.whatsapp.fontFamily, 'SuperIcons');
    });

    testWidgets('renders SuperIcons inside Flutter Icon widget', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(
        const Directionality(
          textDirection: TextDirection.ltr,
          child: Column(
            children: [
              Icon(SuperIcons.activity),
              Icon(
                SuperIcons.arrowCircleDown,
                size: 32,
                color: Color(0xFF2196F3),
              ),
              Icon(SuperIcons.batteryCharging01),
              Icon(SuperIcons.home01),
              Icon(SuperIcons.flower),
              Icon(SuperIcons.whatsapp),
              Icon(SuperIcons.shield01),
            ],
          ),
        ),
      );

      expect(find.byIcon(SuperIcons.activity), findsOneWidget);
      expect(find.byIcon(SuperIcons.arrowCircleDown), findsOneWidget);
      expect(find.byIcon(SuperIcons.batteryCharging01), findsOneWidget);
      expect(find.byIcon(SuperIcons.home01), findsOneWidget);
      expect(find.byIcon(SuperIcons.flower), findsOneWidget);
      expect(find.byIcon(SuperIcons.whatsapp), findsOneWidget);
      expect(find.byIcon(SuperIcons.shield01), findsOneWidget);
    });
  });
}
