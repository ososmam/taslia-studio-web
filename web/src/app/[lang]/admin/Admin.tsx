"use client";
import { useEffect, useState } from "react";
import { getAuth, isSignInWithEmailLink, onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailLink, signOut, type User } from "firebase/auth";
import { collection, deleteDoc, doc, getDocs, setDoc } from "firebase/firestore";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import { app, db, firebaseReady } from "@/lib/firebase";
import { seedGames, type Game } from "@/lib/games";
import "./admin.css";

const ADMIN = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase();
const blank = (): Game => ({
  slug: "", title: { en: "", ar: "" }, tagline: { en: "", ar: "" }, description: { en: "", ar: "" },
  art: "", color: "#FFD23F", privacy: { en: "", ar: "" }, terms: { en: "", ar: "" }, published: false, order: 0,
});

export function Admin() {
  const [user, setUser] = useState<User | null | undefined>();
  const [games, setGames] = useState<Game[]>([]);
  const [edit, setEdit] = useState<Game | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => (app ? onAuthStateChanged(getAuth(app), setUser) : setUser(null)), []);

  // Email-link sign-in: finish it when the user arrives from the emailed link.
  useEffect(() => {
    if (!app || !isSignInWithEmailLink(getAuth(app), location.href)) return;
    const email = localStorage.getItem("adminEmail") || prompt("Confirm your email") || "";
    signInWithEmailLink(getAuth(app), email, location.href)
      .then(() => { localStorage.removeItem("adminEmail"); history.replaceState(null, "", location.pathname); })
      .catch((e) => setMsg(`Sign-in link didn't work: ${e.message}. Request a new one.`));
  }, []);
  const sendLink = (email: string) => run(async () => {
    await sendSignInLinkToEmail(getAuth(app!), email, { url: location.origin + location.pathname, handleCodeInApp: true });
    localStorage.setItem("adminEmail", email);
  }, `Sign-in link sent to ${email}. Open it on this device.`);

  const load = async () => {
    const snap = await getDocs(collection(db!, "games"));
    setGames(snap.docs.map((d) => ({ ...(d.data() as Game), slug: d.id })).sort((a, b) => a.order - b.order));
  };
  const allowed = !!user && user.email?.toLowerCase() === ADMIN;
  useEffect(() => { if (allowed) load().catch((e) => setMsg(e.message)); }, [allowed]);

  const run = async (fn: () => Promise<void>, ok: string) => {
    setBusy(true); setMsg("");
    try { await fn(); setMsg(ok); } catch (e) { setMsg(`Couldn't save: ${(e as Error).message}`); }
    setBusy(false);
  };

  if (!firebaseReady) return <Shell><p>Firebase isn&apos;t configured yet. Fill <code>web/.env.local</code> (see <code>.env.example</code>) and rebuild.</p></Shell>;
  if (user === undefined) return <Shell><p>Loading…</p></Shell>;
  if (!user) return (
    <Shell msg={msg}>
      <h1>Sign in</h1>
      <form className="form" onSubmit={(e) => { e.preventDefault(); sendLink(String(new FormData(e.currentTarget).get("email"))); }}>
        <label>Admin email<input name="email" type="email" required autoComplete="off" /></label>
        <div><button className="btn" disabled={busy}>{busy ? "Sending…" : "Email me a sign-in link"}</button></div>
      </form>
    </Shell>
  );
  if (!allowed) return <Shell><p>{user.email} isn&apos;t allowed here.</p><button className="btn ghost" onClick={() => signOut(getAuth(app!))}>Sign out</button></Shell>;

  if (edit) {
    const set = <K extends keyof Game>(k: K, v: Game[K]) => setEdit({ ...edit, [k]: v });
    const l10n = (k: "title" | "tagline" | "description" | "privacy" | "terms", label: string, area = false) => (
      <fieldset key={k}>
        <legend>{label}</legend>
        {(["en", "ar"] as const).map((l) => {
          const props = { value: edit[k][l], dir: l === "ar" ? "rtl" : "ltr", lang: l, onChange: (e: { target: { value: string } }) => set(k, { ...edit[k], [l]: e.target.value }) };
          return <label key={l}>{l === "en" ? "English" : "Arabic"}{area ? <textarea rows={k === "description" ? 4 : 12} {...props} /> : <input {...props} />}</label>;
        })}
      </fieldset>
    );
    const upload = (f: File) => run(async () => {
      const r = ref(getStorage(app!), `games/${edit.slug || "new"}/${Date.now()}-${f.name}`);
      await uploadBytes(r, f);
      set("art", await getDownloadURL(r));
    }, "Image uploaded. Save the game to keep it.");
    const save = () => run(async () => {
      if (!/^[a-z0-9-]+$/.test(edit.slug)) throw new Error("Slug must be lowercase letters, numbers and dashes (it becomes the URL).");
      if (!edit.title.en) throw new Error("English title is required.");
      const { slug, ...data } = edit;
      await setDoc(doc(db!, "games", slug), data);
      await load(); setEdit(null);
    }, "Saved. It's live now; run npm run deploy later so search engines get the new page.");

    return (
      <Shell onBack={() => setEdit(null)} msg={msg}>
        <h1>{isNew ? "New game" : edit.title.en}</h1>
        <div className="form">
          <label>URL slug<input value={edit.slug} disabled={!isNew} onChange={(e) => set("slug", e.target.value.trim().toLowerCase())} placeholder="colorhex" /><small>/en/games/{edit.slug || "…"}/</small></label>
          {l10n("title", "Title")}
          {l10n("tagline", "One-line tagline")}
          {l10n("description", "Description", true)}
          <fieldset>
            <legend>Cover art (portrait, about 3:4)</legend>
            {edit.art && <img src={edit.art} alt="" className="thumb" />}
            <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            <label>Or image URL<input value={edit.art} onChange={(e) => set("art", e.target.value)} /></label>
          </fieldset>
          <label>Label color<input type="color" value={edit.color} onChange={(e) => set("color", e.target.value)} /></label>
          <label>Google Play URL<input type="url" value={edit.playStoreUrl ?? ""} onChange={(e) => set("playStoreUrl", e.target.value)} /></label>
          <label>App Store URL<input type="url" value={edit.appStoreUrl ?? ""} onChange={(e) => set("appStoreUrl", e.target.value)} /></label>
          {l10n("privacy", "Privacy policy (## for headings, - for lists, [text](url) for links)", true)}
          {l10n("terms", "Terms & conditions", true)}
          <label>Order (lower shows first)<input type="number" value={edit.order} onChange={(e) => set("order", Number(e.target.value))} /></label>
          <label className="check"><input type="checkbox" checked={edit.published} onChange={(e) => set("published", e.target.checked)} /> Published (visible on the site)</label>
        </div>
        <div className="bar">
          <button className="btn" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save game"}</button>
          {!isNew && <button className="btn ghost danger" disabled={busy} onClick={() => confirm(`Delete ${edit.title.en}? Its pages and legal links stop working.`) && run(async () => { await deleteDoc(doc(db!, "games", edit.slug)); await load(); setEdit(null); }, "Deleted.")}>Delete</button>}
        </div>
      </Shell>
    );
  }

  return (
    <Shell msg={msg} user={user.email ?? ""}>
      <p><a className="btn" href="studio/">Studio dashboard →</a></p>
      <h1>Games</h1>
      {games.length === 0 && (
        <div className="empty">
          <p>No games in the database yet. The site is showing the built-in Color HEX.</p>
          <button className="btn" disabled={busy} onClick={() => run(async () => { for (const { slug, ...g } of seedGames) await setDoc(doc(db!, "games", slug), g); await load(); }, "Imported Color HEX.")}>Import Color HEX</button>
        </div>
      )}
      <ul className="list">
        {games.map((g) => (
          <li key={g.slug}>
            {g.art ? <img src={g.art} alt="" /> : <span className="ph" />}
            <div><strong>{g.title.en}</strong><small>/{g.slug} · {g.published ? "Published" : "Draft"}</small></div>
            <button className="btn ghost" onClick={() => { setIsNew(false); setEdit(g); }}>Edit</button>
          </li>
        ))}
      </ul>
      <button className="btn" onClick={() => { setIsNew(true); setEdit({ ...blank(), order: games.length }); }}>Add a game</button>
    </Shell>
  );
}

export function Shell({ children, msg, user, onBack }: { children: React.ReactNode; msg?: string; user?: string; onBack?: () => void }) {
  return (
    <div className="admin on-paper">
      <header>
        <img src="/logo.png" alt="" width={40} height={40} /> <strong>Taslia admin</strong>
        {onBack && <button className="link" onClick={onBack}>← All games</button>}
        {user && <span className="who">{user} · <button className="link" onClick={() => signOut(getAuth(app!))}>Sign out</button></span>}
      </header>
      <main>
        {msg && <p className="msg" role="status">{msg}</p>}
        {children}
      </main>
    </div>
  );
}
