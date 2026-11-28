import { useEffect, useState } from "react";
import { Dockable, useDockableLocalStorage } from "@danfessler/react-dockable";
import { Shortcuts, Bookmarks, RecentlyClosed, Notes } from "./panels.jsx";

// Bump when the default layout or the set of panels changes: the library
// throws away a saved layout that names a panel which no longer exists.
const LAYOUT_VERSION = 1;

function useDark() {
  const q = matchMedia("(prefers-color-scheme: dark)");
  const [dark, setDark] = useState(q.matches);
  useEffect(() => {
    const on = (e) => setDark(e.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return dark;
}

export default function App() {
  const dark = useDark();
  const { layout, setLayout } = useDockableLocalStorage(LAYOUT_VERSION);

  return (
    <main className="page">
      {/* The address field sits here: the theme centres Firefox's own field
          over this space, so typing on a new tab works as it always has. */}
      <div className="field-space" aria-hidden="true" />
      <div className="dock">
        <Dockable.Root orientation="column" layout={layout} onChange={setLayout} gap={8} radius={10} theme={dark ? "darker" : "light"}>
          <Dockable.Window size={2}>
            <Dockable.Tab id="shortcuts" name="Shortcuts">
              <Shortcuts />
            </Dockable.Tab>
          </Dockable.Window>
          <Dockable.Panel size={3}>
            <Dockable.Window>
              <Dockable.Tab id="bookmarks" name="Bookmarks">
                <Bookmarks />
              </Dockable.Tab>
            </Dockable.Window>
            <Dockable.Window>
              <Dockable.Tab id="closed" name="Recently closed">
                <RecentlyClosed />
              </Dockable.Tab>
            </Dockable.Window>
            <Dockable.Window>
              <Dockable.Tab id="notes" name="Notes">
                <Notes />
              </Dockable.Tab>
            </Dockable.Window>
          </Dockable.Panel>
        </Dockable.Root>
      </div>
    </main>
  );
}
