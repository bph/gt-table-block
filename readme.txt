=== GT Table Block ===
Contributors: bph
Tags: block, table, gutenberg, block-editor, block-variation
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 0.2.1
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Sticky header and styled first column for the core Table block, delivered as an opt-in block variation that leaves existing tables untouched.

== Description ==

GT Table Block extends the built-in `core/table` block with optional features that compose cleanly — each feature is an independent toggle, not a block style, so any combination can be active on the same table.

**Available in this release:**

* **Sticky header row** — the `<thead>` row pins to the top of the viewport while the table body scrolls. Sticks below the WordPress admin bar automatically when it is showing, with no gap for logged-out visitors. An optional offset control adds space for a theme's own fixed site header. Pure CSS at runtime (no frontend JavaScript). The sticky background is an opaque CSS variable with full theme.json customization support (see FAQ below).
* **Styled first column** — gives the first column the same visual weight as the header row (bold, optional themeable background) and adds `scope="row"` to those cells in the saved markup so screen readers announce them as row headers. Addresses Gutenberg core issue #1470 (open since 2017). Pure CSS for the styling; the a11y attribute is added at save time only, so the editor preview stays unchanged.

**Planned for future releases:**

* Sticky first column for wide tables with horizontal scroll — v0.3.0.
* Merge / unmerge cells via a block toolbar control — v0.4.0.

= Why a variation, not a replacement block? =

The plugin deliberately extends `core/table` rather than forking it, so existing tables stay compatible with core as it evolves. Independent boolean attributes also let any combination of features be active at once — which block styles (a mutually exclusive radio group) cannot offer.

== Installation ==

1. Upload the plugin folder to `/wp-content/plugins/` or install via the Plugins screen.
2. Activate through the **Plugins** menu.
3. Insert the **Enhanced Table** variation from the block inserter, or convert an existing Table block via the Block Settings panel.

== Frequently Asked Questions ==

= Does it replace the core Table block? =

No. It registers a variation. Existing core Table blocks are unaffected until you enable a feature toggle on them.

= Does it need frontend JavaScript? =

No. Sticky header, header column styling, and sticky first column are pure CSS. Only the editor ships JS.

= Does it work with block themes? =

Yes. It targets `core/table` and uses the `wp-block-table` class chain for specificity without `!important`.

= How do I change the sticky header background color? =

The sticky header is painted with an opaque background so body rows don't show through it. It resolves in this order:

1. `--gt-sticky-header-bg` — a per-block or local override (wins over everything).
2. `--wp--custom--gt-sticky-header-bg` — a theme.json `settings.custom` value.
3. `Canvas` — the CSS system color (browser document background, adapts to light/dark mode).

**Theme-wide via theme.json (literal color):**

`{ "settings": { "custom": { "gtStickyHeaderBg": "#f5f5f5" } } }`

**Theme-wide via theme.json (reference a theme preset):**

`{ "settings": { "custom": { "gtStickyHeaderBg": "var(--wp--preset--color--base)" } } }`

The value is emitted into the CSS variable as-is, so any WP-generated preset works — `--wp--preset--color--accent`, `--wp--preset--color--contrast-2`, or any palette slug your theme registers.

In both cases WordPress serializes `settings.custom.gtStickyHeaderBg` as the CSS variable `--wp--custom--gt-sticky-header-bg`, which the plugin reads as a fallback.

**Theme-wide via raw CSS in theme.json:**

`{ "styles": { "css": ".wp-block-table.has-sticky-header { --gt-sticky-header-bg: var(--wp--preset--color--base); } " } }`

**Per-block override:** add an inline style or Additional CSS class that sets `--gt-sticky-header-bg` on the `<figure>`.

== Source code ==

Source code, build tools, issue tracker, and development log: https://github.com/bph/gt-table-block

The plugin is built with `@wordpress/scripts` (see the repository's README for build instructions). Each tagged release on GitHub corresponds to the stable tag published here.

== Changelog ==

= 0.2.1 =
* Fixed: **Style first column** now really adds `scope="row"` to the first cell of each body/foot row when it is a `<td>`. In 0.2.0 the attribute was never written. Tables saved with 0.2.0 keep working: they load without a block validation error and pick up `scope="row"` the next time the post is saved.
* Fixed: the sticky header no longer leaves a gap above it for logged-out visitors. The admin bar height is now added automatically, only while the admin bar is showing; the offset setting is for a theme's own fixed header. If you set the offset to make room for the admin bar, set it back to 0.
* Fixed: the Live Preview demo table no longer shows a block validation notice.
* Tested up to WordPress 7.2.

= 0.2.0 =
* New feature: **Style first column**. Toggle in the Enhanced Table panel makes the first body/foot cells bold and adds `scope="row"` to them in the saved HTML for screen-reader semantics (Gutenberg #1470). Includes a colour picker for the column background, or theme-wide via the `--gt-first-column-bg` CSS variable.

= 0.1.1 =
* Documentation: shorter Short Description (Plugin Check 150-char limit), align GitHub README with readme.txt scope. No code changes.

= 0.1.0 =
* Initial release — sticky header row with optional offset control. Further features ship in subsequent releases.
