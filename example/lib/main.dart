import 'package:material_ui/material_ui.dart';
import 'package:super_icons_plus/super_icons_plus.dart';

void main() {
  runApp(const SuperIconsExampleApp());
}

/// Clean, easy-to-follow example showing how to use all 22 packs
/// in `super_icons_plus` (21 vector icon packs + multi-color Country Flags).
class SuperIconsExampleApp extends StatelessWidget {
  const SuperIconsExampleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'super_icons_plus Example',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('super_icons_plus · All 22 Packs'),
          leading: const Icon(SuperIcons.home01),
        ),
        body: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            // 1–21: All Icon Packs (native Icon() widget)
            const _IconSample(
              '1. SuperIcons',
              'Icon(SuperIcons.rocket02)',
              SuperIcons.rocket02,
            ),
            const _IconSample(
              '2. CupertinoIconsPlus',
              'Icon(CupertinoIconsPlus.heartFill)',
              CupertinoIconsPlus.heartFill,
              color: Colors.pink,
            ),
            const _IconSample(
              '3. MaterialSymbols',
              'Icon(MaterialSymbols.rocketLaunch)',
              MaterialSymbols.rocketLaunch,
            ),
            const _IconSample(
              '4. BootstrapIcons',
              'Icon(BootstrapIcons.github)',
              BootstrapIcons.github,
            ),
            const _IconSample(
              '5. BoxIcons',
              'Icon(BoxIcons.home)',
              BoxIcons.home,
            ),
            const _IconSample(
              '6. ClarityIcons',
              'Icon(ClarityIcons.homeSolid)',
              ClarityIcons.homeSolid,
            ),
            const _IconSample(
              '7. EvaIcons',
              'Icon(EvaIcons.flash)',
              EvaIcons.flash,
              color: Colors.amber,
            ),
            const _IconSample(
              '8. HeroIcons',
              'Icon(HeroIcons.sparkles)',
              HeroIcons.sparkles,
            ),
            const _IconSample(
              '9. Iconsax',
              'Icon(Iconsax.shieldTick)',
              Iconsax.shieldTick,
              color: Colors.green,
            ),
            const _IconSample(
              '10. IonIcons',
              'Icon(IonIcons.rocket)',
              IonIcons.rocket,
            ),
            const _IconSample(
              '11. MingCuteIcons',
              'Icon(MingCuteIcons.home1Line)',
              MingCuteIcons.home1Line,
            ),
            const _IconSample(
              '12. LucideIcons',
              'Icon(LucideIcons.sparkles)',
              LucideIcons.sparkles,
            ),
            const _IconSample(
              '13. FontAwesomeIcons',
              'Icon(FontAwesomeIcons.rocket)',
              FontAwesomeIcons.rocket,
            ),
            const _IconSample(
              '14. TablerIcons',
              'Icon(TablerIcons.brandFlutter)',
              TablerIcons.brandFlutter,
              color: Colors.blue,
            ),
            const _IconSample(
              '15. RemixIcons',
              'Icon(RemixIcons.rocketLine)',
              RemixIcons.rocketLine,
            ),
            const _IconSample(
              '16. PhosphorIcons',
              'Icon(PhosphorIcons.rocket)',
              PhosphorIcons.rocket,
            ),
            const _IconSample(
              '17. LineAwesomeIcons',
              'Icon(LineAwesomeIcons.heart)',
              LineAwesomeIcons.heart,
            ),
            const _IconSample(
              '18. OctIcons',
              'Icon(OctIcons.markGithub)',
              OctIcons.markGithub,
            ),
            const _IconSample(
              '19. FeatherIcons',
              'Icon(FeatherIcons.feather)',
              FeatherIcons.feather,
            ),
            const _IconSample(
              '20. AntDesignIcons',
              'Icon(AntDesignIcons.rocket)',
              AntDesignIcons.rocket,
            ),
            const _IconSample(
              '21. BrandIcons',
              'Icon(BrandIcons.flutter)',
              BrandIcons.flutter,
              color: Colors.blue,
            ),

            const Divider(height: 32),

            // 22: Country & Region Flags (Flag widget + Flags constants)
            ListTile(
              leading: Flag(
                Flags.india,
                size: 28,
                borderRadius: BorderRadius.circular(4),
              ),
              title: const Text('22. Flags (Rounded Rectangle)'),
              subtitle: const Text('Flag(Flags.india, size: 28)'),
            ),
            const ListTile(
              leading: Flag.circle(Flags.unitedStates, size: 28),
              title: Text('Flags (Circle Avatar)'),
              subtitle: Text('Flag.circle(Flags.unitedStates, size: 28)'),
            ),
            ListTile(
              leading: Flag.fromCode('GB', size: 28),
              title: const Text('Flags (Dynamic ISO Code)'),
              subtitle: const Text("Flag.fromCode('GB', size: 28)"),
            ),
          ],
        ),
      ),
    );
  }
}

class _IconSample extends StatelessWidget {
  const _IconSample(this.title, this.usage, this.icon, {this.color});

  final String title;
  final String usage;
  final IconData icon;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(icon, size: 28, color: color),
      title: Text(title),
      subtitle: Text(usage),
    );
  }
}
