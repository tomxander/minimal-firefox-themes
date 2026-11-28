import { useEffect, useRef, useState } from "react";

const api = globalThis.browser;

function host(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; }
}

function Mark({ url, icon, title }) {
  const [broken, setBroken] = useState(false);
  if (icon && !broken) return <img className="mark" src={icon} alt="" onError={() => setBroken(true)} />;
  const letter = ((title || "").trim()[0] || host(url || "")[0] || "·").toUpperCase();
  return <span className="mark letter" aria-hidden="true">{letter}</span>;
}

function Empty({ children }) {
  return <p className="empty">{children}</p>;
}

/* Firefox's own shortcuts: the same sites, pins included, as its usual new tab. */
export function Shortcuts() {
  const [sites, setSites] = useState(null);
  useEffect(() => {
    api.topSites.get({ newtab: true, includeFavicon: true, limit: 16 })
      .then(setSites, () => setSites([]));
  }, []);
  if (!sites) return null;
  if (!sites.length) return <Empty>Sites you visit often appear here.</Empty>;
  return (
    <div className="grid">
      {sites.map((s) => (
        <a key={s.url} className="tile" href={s.url} title={s.url}>
          <Mark url={s.url} icon={s.favicon} title={s.title} />
          <span className="label">{s.title || host(s.url)}</span>
        </a>
      ))}
    </div>
  );
}

function Folder({ node, depth }) {
  const [open, setOpen] = useState(depth === 0);
  const kids = (node.children || []).filter((c) => c.type !== "separator");
  return (
    <li>
      <button className="row folder" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="chev" aria-hidden="true">{open ? "▾" : "▸"}</span>
        <span className="label">{node.title || "Untitled folder"}</span>
      </button>
      {open && <Tree nodes={kids} depth={depth + 1} />}
    </li>
  );
}

function Tree({ nodes, depth }) {
  if (!nodes.length) return <Empty>This folder is empty.</Empty>;
  return (
    <ul className="list" style={{ "--depth": depth }}>
      {nodes.map((n) =>
        n.url ? (
          <li key={n.id}>
            <a className="row" href={n.url} title={n.url}>
              <Mark url={n.url} title={n.title} />
              <span className="label">{n.title || host(n.url)}</span>
            </a>
          </li>
        ) : (
          <Folder key={n.id} node={n} depth={depth} />
        )
      )}
    </ul>
  );
}

/* The bookmarks toolbar, then Other bookmarks, folders opening in place. */
export function Bookmarks() {
  const [roots, setRoots] = useState(null);
  useEffect(() => {
    const load = () =>
      api.bookmarks.getTree().then(([tree]) => {
        const by = Object.fromEntries((tree.children || []).map((c) => [c.id, c]));
        setRoots([by["toolbar_____"], by["unfiled_____"]].filter(Boolean));
      });
    load();
    const evs = ["onCreated", "onRemoved", "onChanged", "onMoved"];
    evs.forEach((e) => api.bookmarks[e].addListener(load));
    return () => evs.forEach((e) => api.bookmarks[e].removeListener(load));
  }, []);
  if (!roots) return null;
  const [toolbar, other] = roots;
  const items = [...(toolbar?.children || []).filter((c) => c.type !== "separator")];
  if (other?.children?.length) items.push({ ...other, title: "Other bookmarks" });
  if (!items.length) return <Empty>Bookmarks you add appear here.</Empty>;
  return <Tree nodes={items} depth={0} />;
}

/* Tabs and windows you closed; choosing one brings it back. */
export function RecentlyClosed() {
  const [items, setItems] = useState(null);
  useEffect(() => {
    const load = () => api.sessions.getRecentlyClosed({ maxResults: 20 }).then(setItems, () => setItems([]));
    load();
    api.sessions.onChanged.addListener(load);
    return () => api.sessions.onChanged.removeListener(load);
  }, []);
  if (!items) return null;
  const rows = items.filter((i) => i.tab || i.window);
  if (!rows.length) return <Empty>Tabs you close appear here, ready to reopen.</Empty>;
  return (
    <ul className="list">
      {rows.map((i) => {
        const t = i.tab;
        const id = t ? t.sessionId : i.window.sessionId;
        const n = i.window?.tabs?.length || 0;
        const title = t ? t.title || host(t.url) : `Window with ${n} tab${n === 1 ? "" : "s"}`;
        return (
          <li key={id}>
            <button className="row" title={t?.url} onClick={() => api.sessions.restore(id)}>
              <Mark url={t?.url} title={title} icon={t?.favIconUrl?.startsWith("data:") ? t.favIconUrl : undefined} />
              <span className="label">{title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* A scratch pad, kept on this computer only. */
export function Notes() {
  const [text, setText] = useState(null);
  const timer = useRef();
  useEffect(() => {
    api.storage.local.get("notes").then((r) => setText(r.notes || ""));
  }, []);
  if (text === null) return null;
  return (
    <textarea
      className="notes"
      aria-label="Notes"
      placeholder="Write anything. It stays on this computer."
      value={text}
      spellCheck="true"
      onChange={(e) => {
        const v = e.target.value;
        setText(v);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => api.storage.local.set({ notes: v }), 300);
      }}
    />
  );
}
