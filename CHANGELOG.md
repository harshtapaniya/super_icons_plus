## 1.0.4

* Formatted all Dart source files (`dart format .`) for clean static analysis (160/160 pub points).

## 1.0.3

* Lowered minimum Dart SDK constraint from `^3.14.4` to `^3.5.0` (`>=3.5.0 <4.0.0`, matching `flutter: ">=3.24.0"`) for broader backward compatibility across stable Flutter & Dart releases.

## 1.0.2

* Added Dartdoc API documentation across all 22 icon and flag packs (`public_member_api_docs` enabled).

## 1.0.1

* Fixed Live Web Icon Explorer Markdown link in `README.md`.

## 1.0.0

* **Master Icon Package Upgrade (57,301+ Icons & Flags across 22 Dedicated Packs)**:
  * Added **Material Symbols** (`MaterialSymbols`, Outlined/Rounded/Sharp) — 16,542 icons
  * Added **Cupertino Icons** (`CupertinoIconsPlus`) — 1,322 iOS-style icons
  * Added **278 Multi-Color Country & Region Flags** (`Flag`, `Flag.circle`, `Flag.fromCode`, `Flags`)
  * Added 18 popular icon packs, each accessible via its own clean dedicated class:
    * `BootstrapIcons` (2,078), `BoxIcons` (1,634), `ClarityIcons` (1,105), `EvaIcons` (490), `HeroIcons` (648), `Iconsax` (2,298), `IonIcons` (1,357), `MingCuteIcons` (3,322), `LucideIcons` (2,537), `FontAwesomeIcons` (2,883), `TablerIcons` (7,129), `RemixIcons` (3,229), `PhosphorIcons` (3,024), `LineAwesomeIcons` (1,555), `OctIcons` (368), `FeatherIcons` (287), `AntDesignIcons` (698), and `BrandIcons` / Simple Icons (3,480)
  * Preserved all 1,037 core `SuperIcons` constants (`SuperIcons.home01`, `SuperIcons.activity`, etc.) for full backwards compatibility.
  * Added `THIRD_PARTY_LICENSES.md` with full attributions.
  * Launched **Live Web Icon Search Explorer** at https://harshtapaniya.github.io/super_icons_plus/ with category filters, dark mode, and one-click code copy.

## 0.0.3

* Upgraded README preview banner to 4K (`3840x1920`) resolution.
* Simplified `example/lib/main.dart` for cleaner code display on `pub.dev`.

## 0.0.2

* Added visual showcase banner and updated `README.md` documentation for `pub.dev`.

## 0.0.1

* Initial release of `super_icons_plus` with 1,037 crisp vector icons in `SuperIcons`.
* Added `SuperIconData` extending Flutter's `IconData` for seamless `Icon()` compatibility and release-mode icon tree-shaking.
* Structured multi-pack architecture (`lib/src/packs/`) ready for upcoming packs such as EvaIcons and brand logos.
