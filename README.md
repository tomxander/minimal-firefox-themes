<div align="center">

# Minimal for Firefox

**A quieter Firefox.** One slim row of tabs, plain greys in light or dark, and nothing else asking for attention.

[![Download for Windows](https://img.shields.io/badge/Download_for_Windows-v1.1-E8E6E1?style=for-the-badge&labelColor=1C1C1B&logo=windows11&logoColor=E8E6E1)](https://github.com/tomxander/minimal-firefox-themes/releases/latest)
&nbsp;
[![Project page](https://img.shields.io/badge/Project_page-thomasalex.in-8F8C86?style=for-the-badge&labelColor=1C1C1B)](https://thomasalex.in/minimal)

![Firefox](https://img.shields.io/badge/Firefox-159-262624?style=flat-square&logo=firefoxbrowser&logoColor=E8E6E1)
![Windows 11](https://img.shields.io/badge/Windows-11-262624?style=flat-square&logo=windows11&logoColor=E8E6E1)
![macOS](https://img.shields.io/badge/macOS-untested-5E5C58?style=flat-square&logo=apple&logoColor=E8E6E1)
![No admin rights](https://img.shields.io/badge/admin_rights-not_needed-262624?style=flat-square)
[![Licence: PolyForm Noncommercial](https://img.shields.io/badge/licence-PolyForm_Noncommercial-262624?style=flat-square)](LICENSE.md)

<br>

<img src="screenshots/row-dark.webp" alt="Minimal in dark mode: one slim row with the address field, pinned sites, four tabs, + and the menu button above a Wikipedia article" width="100%">

<img src="screenshots/row-light.webp" alt="Minimal in light mode: the same slim row in light greys above Hacker News" width="100%">

<sub>Windows 11, Firefox 159. The design follows <a href="https://github.com/driceroland/Search">Search</a>, Office Commun's browser for the Mac.</sub>

<br><br>

[What it changes](#what-it-changes) ·
[Gallery](#gallery) ·
[Install](#install) ·
[The other themes](#the-other-themes) ·
[How it's built](#how-its-built) ·
[Installer](#the-installer) ·
[Known gaps](#known-gaps) ·
[Licence](#licence)

</div>

<br>

## What it changes

<table>
<tr>
<td width="33%" valign="top">

### One slim row
The address field moves into the tab strip, and ☰ sits at the far right next to the window buttons, with a free strip before it to drag the window by. No menu bar (hold <kbd>Alt</kbd>), no extension or account icons, no divider lines, no sidebar strip.

</td>
<td width="33%" valign="top">

### Light, dark, or Windows'
Every colour is a light/dark pair of plain greys taken from Search's palette, and Minimal follows Windows' light or dark mode. Menus, panels, the sidebar, the Library window and Firefox's own pages switch with it. There is no colour anywhere; a single 1px soft line marks the current tab.

</td>
<td width="33%" valign="top">

### Out of the way
New tabs open blank, with the address field waiting in the middle of the window, as in Search; at the top, the address is plain text with no box until you use it. Bookmarks wait below the bottom edge. Pinned sites drop down from the empty address bar. And, as in Search, nothing phones home: telemetry, studies and recommendations are off, tracking parameters come off links, and trackers are blocked.

</td>
</tr>
</table>

Every surface gets the same treatment: menus, the address dropdown, the ☰ panel, the sidebar, the Library window, permission prompts, the find bar and Firefox's own pages. Hovering and opening things have subtle motion, which switches off when Windows animation effects are off.

<br>

## Gallery

<sub>These show the 1.1 look, before the column and the light mode; the menus and panels are the same shapes in the new greys.</sub>

<table>
<tr>
<td width="50%">
<img src="screenshots/address-dropdown.webp" alt="Clicking into the empty address bar drops down pinned sites">
<p align="center"><b>Pinned sites</b><br><sub>Click into the empty address bar.</sub></p>
</td>
<td width="50%">
<img src="screenshots/address-suggestions.webp" alt="Address suggestions while typing, on one line each">
<p align="center"><b>Suggestions</b><br><sub>One line per result, flat, exactly as wide as the field.</sub></p>
</td>
</tr>
<tr>
<td width="50%">
<img src="screenshots/main-menu.webp" alt="The ☰ menu as a compact graphite panel">
<p align="center"><b>☰ menu</b><br><sub>Compact rows, no sign-in banner, no lines.</sub></p>
</td>
<td width="50%">
<img src="screenshots/bookmarks-bar.webp" alt="The bookmarks bar floating at the bottom of the window">
<p align="center"><b>Bookmarks bar</b><br><sub>Slides up when the mouse touches the bottom edge.</sub></p>
</td>
</tr>
<tr>
<td width="50%">
<img src="screenshots/sidebar.webp" alt="The bookmarks sidebar in graphite">
<p align="center"><b>Sidebar</b><br><sub>Off by default; <kbd>Ctrl</kbd>+<kbd>B</kbd> brings it back, styled to match.</sub></p>
</td>
<td width="50%">
<img src="screenshots/permission-prompt.webp" alt="A location permission prompt with flat graphite buttons">
<p align="center"><b>Permission prompts</b><br><sub>Flat buttons; the main one is a faint white tint.</sub></p>
</td>
</tr>
<tr>
<td width="50%">
<img src="screenshots/settings.webp" alt="Firefox Settings in graphite with a muted side menu">
<p align="center"><b>Settings and Firefox's own pages</b><br><sub>Same tokens, one type size, a soft marker for the current section.</sub></p>
</td>
<td width="50%">
<img src="screenshots/library.webp" alt="The Library window (Manage bookmarks) in graphite">
<p align="center"><b>Library window</b><br><sub>Manage bookmarks, History and Downloads: no blue, no lines.</sub></p>
</td>
</tr>
</table>

<details>
<summary><b>The installer</b> (click to expand)</summary>
<br>
<table>
<tr>
<td><img src="screenshots/installer/1-welcome.png" alt="Installer welcome screen: A quieter Firefox"></td>
<td><img src="screenshots/installer/4-installed.png" alt="Installer: done"></td>
</tr>
<tr>
<td><img src="screenshots/installer/2-needs-close.png" alt="Installer: Firefox needs to close"></td>
<td><img src="screenshots/installer/5-already-installed.png" alt="Installer: already installed, reinstall or remove"></td>
</tr>
<tr>
<td><img src="screenshots/installer/6-confirm-remove.png" alt="Installer: confirm removal"></td>
<td><img src="screenshots/installer/7-removed.png" alt="Installer: removed, Firefox restored"></td>
</tr>
</table>
<sub>The installer's window uses the theme's own colours and type, so it previews what it installs.</sub>
</details>

<br>

## Install

### Windows: the installer

1. Download **`Minimal Firefox Theme Setup.exe`** from the [latest release](https://github.com/tomxander/minimal-firefox-themes/releases/latest).
2. Windows may say *"Windows protected your PC"* because the installer isn't code-signed. Click **More info**, then **Run anyway**.
3. Click **Install**. If Firefox is open it closes for a moment and reopens with your tabs.

To remove it: **Settings › Apps › Installed apps › Minimal theme for Firefox › Uninstall**. That puts Firefox back exactly as it was.

> [!NOTE]
> The installer backs up your current Firefox customisation first and keeps your own `user.js` settings. It's safe to run again after a Firefox update to refresh the theme, and it needs no admin rights because it installs only for you.

<details>
<summary><b>Tips once it's installed</b></summary>
<br>

| To | Do this |
|---|---|
| Show the menu bar | Hold <kbd>Alt</kbd> |
| Open a bookmark | Touch the bottom edge of the window |
| Open a pinned site | Click into the empty address bar |
| Open the sidebar | <kbd>Ctrl</kbd>+<kbd>B</kbd> |
| Get the Firefox menu | ☰ at the top right |

</details>

### Windows: all four themes, with a switcher

```powershell
powershell -ExecutionPolicy Bypass -File scripts\install-windows.ps1
```

This copies all four themes and the switcher into your Firefox profile and opens the switcher window. To switch later, run `chrome\themes\Switch-Theme.ps1` from the profile folder (a desktop shortcut to it works well). The switcher closes Firefox the way the X button does, so your session comes back. It copies the theme's files, clears the settings that themes manage so the next one starts clean, sets the menu bar and reopens Firefox.

```powershell
Switch-Theme.ps1 -List                     # list themes, * marks the current one
Switch-Theme.ps1 -Theme minimal            # apply a theme
Switch-Theme.ps1 -Theme luna-2026 -DryRun  # show what would change
```

### macOS and Linux

```bash
bash scripts/install-mac.sh minimal
```

Quit Firefox first. This copies one theme into your default profile; add `--profile <path>` for another one (Firefox lists them at `about:profiles`). To switch, run it again with another theme name.

> [!IMPORTANT]
> The macOS variant (section 20 of `themes/minimal/userChrome.css`) puts ☰ at the right edge, leaves room for the traffic lights and uses the system font. It hasn't been checked on a Mac yet ([#1](https://github.com/tomxander/minimal-firefox-themes/issues/1)).

<br>

## Minimal New Tab

An optional add-on in [`newtab/`](newtab). A new tab keeps the field at the top, and under it sit **Shortcuts**, **Bookmarks**, **Recently closed** and **Notes** in panels you can drag, split, stack and resize. It uses the same light and dark greys, and the theme treats its tab like the usual new tab. Release Firefox needs Mozilla's free signing before it will keep the add-on installed; [newtab/README.md](newtab/README.md) explains how.

<br>

## The other themes

The switcher also carries three earlier looks. They show the menu bar and keep Firefox's two-row layout.

| Folder | Name | The idea |
|---|---|---|
| [`themes/minimal`](themes/minimal) | **Minimal** | One slim row of tabs in plain greys, light or dark, after Search. The main theme. |
| [`themes/xp-classic`](themes/xp-classic) | XP Classic | Windows XP Luna: blue title bar, beige menu bar, a Bliss new tab page, XP icons and a status bar. |
| [`themes/luna-2026`](themes/luna-2026) | Luna 2026 | XP redesigned for 2026: smooth blue, rounded corners, flat icons, a frosted-glass new tab page. |
| [`themes/luna-mac`](themes/luna-mac) | Luna 2026 + Mac | Luna 2026 with traffic-light buttons, a centred title, a Safari-style address bar and Mac menus. |

<br>

## How it's built

There are no extensions and no scripts inside Firefox. Each theme is three files Firefox reads at startup from your profile folder:

```
themes/<name>/
├── userChrome.css    the browser itself: tabs, address bar and dropdown, menus, panels,
│                     sidebar, Library window, dialogs, prompts, tab previews
├── userContent.css   pages Firefox draws: new tab, Settings, Add-ons, error pages,
│                     Firefox View, Private Browsing
├── user.js           the preferences the theme needs, starting with
│                     toolkit.legacyUserProfileCustomizations.stylesheets
└── theme.json        name, description, menu bar and sort order for the switcher
```

### Design tokens

Everything in Minimal comes from a handful of tokens at the top of [`themes/minimal/userChrome.css`](themes/minimal/userChrome.css), each a light/dark pair. The greys are Search's own, from its `Design.swift` (MIT licence, © Office Commun).

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--m-ground` | ![](https://img.shields.io/badge/-%20%20%20%20-FFFFFF?style=flat-square) `#FFFFFF` | ![](https://img.shields.io/badge/-%20%20%20%20-1C1C1C?style=flat-square) `#1C1C1C` | menus, panels, Firefox's own pages |
| `--m-frame` | ![](https://img.shields.io/badge/-%20%20%20%20-F3F3F3?style=flat-square) `#F3F3F3` | ![](https://img.shields.io/badge/-%20%20%20%20-131313?style=flat-square) `#131313` | the tab row |
| `--m-raised` | ![](https://img.shields.io/badge/-%20%20%20%20-E4E4E4?style=flat-square) `#E4E4E4` | ![](https://img.shields.io/badge/-%20%20%20%20-252525?style=flat-square) `#252525` | live tab, address field |
| `--m-text` | ![](https://img.shields.io/badge/-%20%20%20%20-171717?style=flat-square) `#171717` | ![](https://img.shields.io/badge/-%20%20%20%20-EDEDED?style=flat-square) `#EDEDED` | text |
| `--m-muted` | ![](https://img.shields.io/badge/-%20%20%20%20-8C8C8C?style=flat-square) `#8C8C8C` | ![](https://img.shields.io/badge/-%20%20%20%20-949494?style=flat-square) `#949494` | tabs that aren't live, icons |
| `--m-faint` | ![](https://img.shields.io/badge/-%20%20%20%20-C4C4C4?style=flat-square) `#C4C4C4` | ![](https://img.shields.io/badge/-%20%20%20%20-525252?style=flat-square) `#525252` | New Tab, disabled |
| `--m-tint` | black | white | hover and press overlays, and the 1px focus accent, at low strength |

**Type:** Segoe UI Variable Text, 11.5px in the browser and 13px on Firefox's pages. Hierarchy comes from weight, not size.
**Shape:** radii of 4, 8 and 12. Controls are 28px tall in a 36px row; tabs are 64–168px wide.

If you turn on vertical tabs in Firefox's settings, section 21 of `userChrome.css` lays them out as Search's column instead (quiet rows, pinned squares, the page as a rounded card). It's not the default.

### What it depends on in Firefox

It was written against Firefox 159 on Windows 11. A major Firefox update can move things, and these are the parts most likely to need attention:

- **The Nova address bar** (`browser.nova.enabled`) and its `--urlbar-*` variables.
- **`moz-*` web components** (cards, page navigation, buttons). Their shadow DOM can only be reached through CSS custom properties.
- **Separate documents** for the sidebar panels (`chrome://browser/content/sidebar/`) and the Library window (`places.xhtml`), each styled with `@-moz-document`.
- **Windows 11 menus**, forced to solid edge-to-edge popups to avoid the Mica dark box.
- **The window buttons**, which draw their glyphs with the Segoe Fluent Icons font. The theme pins that font so its own doesn't replace it.
- **☰ placement**, using `position: fixed`, measured from the window buttons' fixed 40px width.

`userChrome.css` is split into 20 numbered sections, so a change after a Firefox update can usually be found by section name.

<br>

## The installer

[`installer/`](installer) holds the sources for `Minimal Firefox Theme Setup.exe`. It's a small WinForms app (C# 5, .NET Framework 4) with the theme's three files embedded in it. To build it:

```powershell
powershell -ExecutionPolicy Bypass -File installer\build.ps1
```

This uses the `csc.exe` that ships with Windows, so there's nothing to install. The result goes to `installer\dist\`, and the script prints its size and SHA-256. A GitHub Action builds it on every push too (see the **Actions** tab). The version is `Engine.Version` in `Engine.cs` plus the assembly version in `Program.cs`.

<details>
<summary><b>Command-line switches</b> (for testing against a scratch profile)</summary>
<br>

| Switch | Effect |
|---|---|
| `/silent` | No window; exit code 0 means success |
| `/uninstall` | Remove instead of install |
| `/profile "<path>"` | Use this Firefox profile instead of the default one |
| `/nolaunch` | Don't reopen Firefox afterwards |
| `/noregister` | Don't add or remove the Installed apps entry |

</details>

<br>

## Known gaps

These are tracked as [issues](https://github.com/tomxander/minimal-firefox-themes/issues):

- **macOS** variant not yet checked on a Mac ([#1](https://github.com/tomxander/minimal-firefox-themes/issues/1)).
- **Error pages** still show Firefox's colour illustration, which lives inside a shadow DOM that `userContent.css` can't reach ([#2](https://github.com/tomxander/minimal-firefox-themes/issues/2)).
- **Add-ons page** recommendations show a colour illustration ([#3](https://github.com/tomxander/minimal-firefox-themes/issues/3)).
- **The switcher** is Windows only ([#7](https://github.com/tomxander/minimal-firefox-themes/issues/7)), and reopens Firefox with an extra blank tab ([#4](https://github.com/tomxander/minimal-firefox-themes/issues/4)).
- Holding <kbd>Alt</kbd> can make the menu bar cover ☰ ([#5](https://github.com/tomxander/minimal-firefox-themes/issues/5)).

See [CHANGELOG.md](CHANGELOG.md) for what changed in each version and [CONTRIBUTING.md](CONTRIBUTING.md) for how to work on the themes.

<br>

## Licence

Minimal and the other themes, the switcher, the scripts and the installer are released under the [PolyForm Noncommercial License 1.0.0](LICENSE.md).

- **You can** use them, change them, and share them or your changed versions for free, for any non-commercial purpose. Personal use counts, and so do charities, schools and similar organisations.
- **You can't** sell them or a modified version, or use them in a commercial product or service, without permission.
- **When you share them**, include the licence and this line: `Required Notice: Copyright Thomas Alex (https://thomasalex.in)`

For commercial use, get in touch through <https://thomasalex.in>.

The design follows Office Commun's [Search](https://github.com/driceroland/Search) browser; see [CREDITS.md](CREDITS.md).

<br>

<div align="center">
<sub>Made by <a href="https://thomasalex.in">Thomas Alex</a>. Free for non-commercial use under the <a href="LICENSE.md">PolyForm Noncommercial licence</a>.</sub>
</div>
