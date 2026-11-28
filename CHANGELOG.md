# Changelog

Versions are the Windows installer's (`Engine.Version`). The themes themselves follow the same history.

## Unreleased

- **Minimal New Tab** ([`newtab/`](newtab)): an optional add-on. A new tab keeps the field at the top, with Shortcuts, Bookmarks, Recently closed and Notes below it in panels you can drag, split and resize (built with [react-dockable](https://github.com/DanFessler/react-dockable)). The theme recognises its tab, so the field and the startup with no tab work the same. It needs Mozilla's free signing before release Firefox will keep it installed.
- **Opening Firefox:** while the window holds only one empty tab, the tab and + are hidden, leaving just the field in the middle, as Search opens. The tab appears when you press Enter; after that, new tabs show as usual.
- **Pages follow the browser's light or dark** (Website appearance: Automatic), so a new tab is never a white page in a dark window. The switcher also clears a forced dark-mode setting (`ui.systemUsesDarkTheme`) so Minimal keeps following Windows.
- **The field, as Search draws it:**
  - On an empty tab (a new tab or the home page) the address field moves to the middle of the window, a little above centre: 560px wide and 50px tall, with 14px corners, a hairline edge, and a soft shadow that breathes very slowly (off when Windows animations are off). Suggestions hang beneath it without moving it, and going anywhere puts it back at the top.
  - At the top, the address is plain text with no box around it until you point at it or click it.
  - The suggestion list has 14px corners and 9px rounded rows.
- **Minimal takes on the look of [Search](https://github.com/driceroland/Search)**, Office Commun's Mac browser, in its tabs-on-top form:
  - Light and dark, following Windows: every colour is now a token with Search's light and dark greys, across the tab row, menus, panels, the sidebar, the Library window and Firefox's own pages. The default Firefox theme is selected so light/dark follows the system.
  - The one slim row stays, in the new greys; the sidebar's icon strip stays hidden.
  - If vertical tabs are turned on in Firefox's settings, a new section lays them out as Search's column (quiet rows, pinned squares, the page as a rounded card). Not the default.
  - Renamed from "Minimal Dark" to "Minimal" in the switcher.
- **Quiet Firefox settings**, as Search is: telemetry, studies, add-on and feature recommendations, the welcome and What's New pages off; tracking parameters stripped from links; strict Tracking Protection. The switcher clears them when you switch to another theme.
- Minimal Dark: a 32px strip of empty title bar always stays free between + and ☰, so the window can be dragged however many tabs are open. In narrow windows (under about 1000px) the address field narrows first, down to 180px, instead of pushing + under ☰.
- **Licence** is now the [PolyForm Noncommercial License 1.0.0](LICENSE.md) (briefly MIT before the repository was shared): free to use, change and share for non-commercial purposes, not to sell.
- Minimal Dark: hide the purple "Synchronise your data everywhere" sign-in banner in the ☰ menu (shown to signed-out users). Signing in is still available in Settings › Sync.

## 1.1 (2 November 2026)

[Release](https://github.com/tomxander/minimal-firefox-themes/releases/tag/v1.1)

Minimal Dark:

- **One row.** The address bar sits in the tab strip, and ☰ moves to the far right next to the window buttons. Every control is 28px on one centre line, and the current tab pill matches the address field.
- **Sidebar off by default** (`sidebar.visibility` = `hide-sidebar`); Ctrl+B opens it.
- **Sidebar panels** (History, Bookmarks, Synced tabs) styled: compact 26px rows, flat muted section headings, no purple from coloured Firefox themes.
- **Library window** (Manage bookmarks, History, Downloads) styled: graphite panes, no lines, a soft white selection instead of blue.
- **Dialogs, permission prompts, tab previews, private windows, error pages, Firefox View and the Private Browsing page** brought into the same palette.
- **Address dropdown:** flat edge, exactly the field's width, one line per suggestion, compact 12px text.
- **Narrower tabs** (64–168px) and no gap between + and ☰.
- **All accents one device pixel** at any display scaling.
- **Subtle motion** on hover and open, switched off when Windows animations are off.
- **macOS variant** (section 20): ☰ at the right edge, room for the traffic lights, the system font. Not yet checked on a Mac.

Installer:

- Carries the theme above. 106 KB.
- SHA-256 `435958C3BFD8C8B7BD94AFF8C52FE0E8486516BE8562945BF37358156EA34E90`.

## 1.0

The first Windows installer: Minimal Dark in two rows (tabs, then the address bar), with the bottom bookmarks bar, the blank new tab page and pinned sites in the address dropdown. It backed up the profile, kept the person's own settings and added an Installed apps entry with a clean uninstall. 70 KB.
