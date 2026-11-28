// Lets Firefox load chrome\userChrome.css and chrome\userContent.css (the "Minimal" look).
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// Firefox's compact sizing for toolbars and tabs.
user_pref("browser.uidensity", 1);
user_pref("browser.compactmode.show", true);

// Slim scrollbars that appear on hover.
user_pref("widget.non-native-theme.scrollbar.style", 5);
user_pref("ui.useOverlayScrollbars", 1);

// Bookmarks bar on: userChrome.css turns it into the hidden bottom bar that
// slides up when the mouse touches the bottom edge of the window.
user_pref("browser.toolbars.bookmarks.visibility", "always");

// New tab page: a blank sheet (the cursor waits in the address bar).
user_pref("browser.newtabpage.activity-stream.showSearch", false);
// Shortcuts stay on: they also power the pinned/top-site buttons that drop
// down from the address bar when you click into it. (The new tab page itself
// is kept blank by userContent.css.)
user_pref("browser.newtabpage.activity-stream.feeds.topsites", true);
user_pref("browser.urlbar.suggest.topsites", true);
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.showWeather", false);
user_pref("browser.newtabpage.activity-stream.widgets.enabled", false);
user_pref("browser.newtabpage.activity-stream.logowordmark.alwaysVisible", false);

// The column: tabs down the left, always shown and expanded (not on hover).
// Settings › General › Browser layout switches back to tabs across the top,
// where userChrome.css uses the one-row layout instead.
user_pref("sidebar.revamp", true);
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.visibility", "always-show");
user_pref("sidebar.expandOnHover", false);
user_pref("sidebar.new-sidebar.has-used", true);
user_pref("sidebar.verticalTabs.dragToPinPromo.dismissed", true);

// Light or dark with Windows: the default Firefox theme follows the system,
// and userChrome.css follows Firefox. (A colourful Firefox theme is replaced.)
user_pref("extensions.activeThemeID", "default-theme@mozilla.org");

// Quiet Firefox, as Search is: nothing phones home, nothing asks for
// attention, tracking parameters come off links, trackers are blocked.
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("toolkit.telemetry.enabled", false);
user_pref("toolkit.telemetry.unified", false);
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("browser.discovery.enabled", false);
user_pref("browser.newtabpage.activity-stream.feeds.telemetry", false);
user_pref("browser.newtabpage.activity-stream.telemetry", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
user_pref("browser.aboutwelcome.enabled", false);
user_pref("browser.startup.homepage_override.mstone", "ignore");
user_pref("privacy.query_stripping.enabled", true);
user_pref("privacy.query_stripping.enabled.pbmode", true);
user_pref("browser.contentblocking.category", "strict");
