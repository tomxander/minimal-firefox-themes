# Minimal New Tab

An optional Firefox add-on for the Minimal theme. A new tab keeps Minimal's field at the top, and under it sit four panels you can arrange yourself:

- **Shortcuts**: the sites Firefox's own new tab shows, including ones you've pinned.
- **Bookmarks**: the bookmarks toolbar, then Other bookmarks. Folders open in place.
- **Recently closed**: tabs and windows you closed. Choose one to bring it back.
- **Notes**: a scratch pad, saved on this computer only.

Drag a panel's tab to move it, to put it beside another panel, or to stack it with one. Drag the gaps between panels to resize them. The layout is remembered.

It uses the theme's greys, light and dark. The theme recognises the add-on's tab (by its icon), keeps the field at the top over the page and hides the tab when Firefox opens, as it does for the usual new tab.

The add-on sends nothing anywhere. It reads your top sites, bookmarks and recently closed tabs only to show them on the page.

## Build

Needs Node.js 20 or newer.

```
cd newtab
npm install
npm run build
```

This writes `minimal-new-tab.xpi`. `npm run build` runs Vite, then `pack.mjs`, which zips `dist/`.

## Install

Release Firefox only installs add-ons signed by Mozilla. Signing is free, and an add-on you share yourself is signed automatically:

1. Sign in at [addons.mozilla.org/developers](https://addons.mozilla.org/developers/).
2. Choose **Submit a New Add-on**, then **On your own**, and upload `minimal-new-tab.xpi`.
3. Download the signed `.xpi` it gives back and open it in Firefox.

To try it without signing, open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on…** and pick the `.xpi`. It stays until Firefox restarts.

The first time a new tab opens, Firefox asks whether to keep the change the add-on made to it. Choose **Keep changes**.

## Credits

The panels are [react-dockable](https://github.com/DanFessler/react-dockable) by Dan Fessler, used under its non-commercial licence. See [CREDITS.md](../CREDITS.md).
