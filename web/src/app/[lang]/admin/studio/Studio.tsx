"use client";
import { useEffect, useMemo, useState } from "react";
import { getAuth, onAuthStateChanged, type User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { app, db, firebaseReady } from "@/lib/firebase";
import { Shell } from "../Admin";
import "../admin.css";
import "./studio.css";

// Studio dashboard: live view of the studio manager's data (studio/* in Firestore, admin-only).
// The PC syncs it hourly (studio-manager/sync.py); onSnapshot redraws as soon as a sync lands.

const ADMIN = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase();
const nf = new Intl.NumberFormat("en");
type Report = {
  realPlayers: number; newRealPlayers: number; minutesPerRealPlayer: number; returnDay1: number | null; returnDay7: number | null;
  rewardedAds: number; interstitials: number; levelsWon: number; levelsLost: number; uninstalls: number;
  groups: Record<string, { users: number; devices: string[] }>; countries: [string, number][]; byDay: [string, number, number][];
  levels: [number, number, number][] | null;
  admob?: { revenue: number; impressions: number; ecpm: number; byFormat: Record<string, [number, number]>; error?: string } | null;
  arpdau?: number | null; revenuePerNewPlayer?: number | null; sources?: [string, number][];
  play?: { crashRate: number | null; reviews: { stars: number; text: string; lang: string; version: string }[]; error?: string };
  date: string;
};
type Doc = { json?: string; text?: string; at?: string; syncedAt?: string };

function useDoc(id: string | null, enabled: boolean) {
  const [d, setD] = useState<Doc | null | undefined>();
  useEffect(() => {
    if (!enabled || !id || !db) return;
    return onSnapshot(doc(db, "studio", id), (s) => setD(s.exists() ? (s.data() as Doc) : null), () => setD(null));
  }, [id, enabled]);
  return d;
}
const parse = <T,>(d: Doc | null | undefined): T | null => { try { return d?.json ? JSON.parse(d.json) : null; } catch { return null; } };
const fmtDay = (s: string) => new Date((s.length === 8 ? `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6)}` : s) + "T00:00:00Z")
  .toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });

export function Studio() {
  const [user, setUser] = useState<User | null | undefined>();
  useEffect(() => (app ? onAuthStateChanged(getAuth(app), setUser) : setUser(null)), []);
  const allowed = !!user && user.email?.toLowerCase() === ADMIN;
  const [game, setGame] = useState<string | null>(null);
  const [days, setDays] = useState<7 | 30 | 90>(7);

  const meta = useDoc("meta", allowed);
  const games = parse<{ id: string; name: string }[]>(meta) ?? [];
  const gid = game ?? games[0]?.id ?? null;
  const live = useDoc(gid && `${gid}-${days}`, allowed);
  const hist = useDoc(gid && `${gid}-history`, allowed);
  const lev = useDoc(gid && `${gid}-levels`, allowed);
  const journal = useDoc("journal", allowed);
  const alerts = parse<string[]>(useDoc("alerts", allowed)) ?? [];
  const r = parse<Report>(live);
  const history = parse<Report[]>(hist) ?? [];
  const advice = parse<{ level: number; action: string; add: number }[]>(lev) ?? [];

  if (!firebaseReady) return <Shell><p>Firebase isn&apos;t configured.</p></Shell>;
  if (user === undefined) return <Shell><p>Loading…</p></Shell>;
  if (!allowed) return <Shell><h1>Studio dashboard</h1><p>Sign in on the <a href="../">admin page</a> first.</p></Shell>;

  return (
    <Shell user={user!.email ?? ""}>
      <div className="studio">
        <div className="st-head">
          <div>
            <h1>Studio</h1>
            <p className="st-sub">Synced {meta?.syncedAt ? new Date(meta.syncedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "—"} · updates by itself</p>
          </div>
          <div className="st-controls">
            <select aria-label="Game" value={gid ?? ""} onChange={(e) => setGame(e.target.value)}>
              {games.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
            <div className="st-seg" role="group" aria-label="Period">
              {([7, 30, 90] as const).map((d) => <button key={d} aria-pressed={days === d} onClick={() => setDays(d)}>{d} days</button>)}
            </div>
          </div>
        </div>

        {alerts.length > 0 && <div className="st-alerts" role="alert"><strong>Needs attention</strong><ul>{alerts.map((a) => <li key={a}>{a}</li>)}</ul></div>}
        {meta === null && <p className="msg">No data yet. Run <code>python sync.py</code> in the studio-manager folder.</p>}
        {r && <>
          <section className="st-tiles" aria-label="Key numbers">
            <Tile k="Real players" v={nf.format(r.realPlayers)} n={`${nf.format(r.newRealPlayers)} new · you, friends, test devices left out`} />
            <Tile k="Minutes per player" v={nf.format(r.minutesPerRealPlayer)} n="average play time" />
            <Tile k="Back next day" v={r.returnDay1 == null ? "—" : `${r.returnDay1}%`} n="target 35%" judge={r.returnDay1 == null ? null : r.returnDay1 >= 35 ? "ok" : r.returnDay1 >= 20 ? "warn" : "bad"} />
            <Tile k="Back after 7 days" v={r.returnDay7 == null ? "—" : `${r.returnDay7}%`} n={r.returnDay7 == null ? "needs 7+ days of data" : "target 12%"} judge={r.returnDay7 == null ? null : r.returnDay7 >= 12 ? "ok" : r.returnDay7 >= 6 ? "warn" : "bad"} />
            <Tile k="Ad revenue" v={r.admob && !r.admob.error ? "$" + r.admob.revenue.toFixed(2) : "—"} n={r.admob && !r.admob.error ? `${nf.format(r.admob.impressions)} ads · eCPM $${r.admob.ecpm}` : "AdMob not connected yet"} />
            <Tile k="Revenue per daily player" v={r.arpdau == null ? "—" : "$" + r.arpdau.toFixed(3)} n={r.revenuePerNewPlayer == null ? "ARPDAU" : `$${r.revenuePerNewPlayer.toFixed(3)} per new player so far`} />
            <Tile k="Rewarded ads" v={nf.format(r.rewardedAds)} n={`${nf.format(r.interstitials)} interstitials`} />
            <Tile k="Crash rate" v={r.play?.crashRate == null ? "—" : `${r.play.crashRate}%`} n="Play's bad line: 1.09%" judge={r.play?.crashRate == null ? null : r.play.crashRate < 1.09 ? "ok" : "bad"} />
          </section>

          <div className="st-grid">
            <Panel title="Players per day" wide>
              <Line series={[{ name: "Active", color: "var(--cyan)", values: r.byDay.map((d) => d[1]) }, { name: "New", color: "var(--pink)", values: r.byDay.map((d) => d[2]) }]} labels={r.byDay.map((d) => fmtDay(d[0]))} />
              <p className="st-legend"><i style={{ background: "var(--cyan)" }} />Active (all devices) <i style={{ background: "var(--pink)" }} />New</p>
            </Panel>
            <Panel title="Who played">
              <Bars rows={Object.entries(r.groups).map(([k, g]) => [({ players: "Real players", you: "You", friends: "Friends", test: "Test devices" } as Record<string, string>)[k] ?? k, g.users, g.devices.join(", ")])} />
            </Panel>
            <Panel title="Where new players came from">
              <Bars rows={(r.sources ?? []).map(([s, n]) => [s.replace("(direct) / (none)", "Direct / unknown").replace("google-play / organic", "Google Play search"), n])} />
              <p className="st-muted">Tagged links (studio-manager/links.py) show each post, group and ad here.</p>
            </Panel>
            <Panel title="Countries"><Bars rows={r.countries.map(([c, u]) => [c === "(not set)" ? "Unknown" : c, u])} /></Panel>
            <Panel title="Levels">
              <p>{nf.format(r.levelsWon)} wins, {nf.format(r.levelsLost)} fails.</p>
              {r.levels && r.levels.length > 0 ? (
                <table className="st-table"><thead><tr><th>Level</th><th>Won</th><th>Failed</th><th>Win rate</th></tr></thead><tbody>
                  {[...r.levels].sort((a, b) => a[1] / (a[1] + a[2]) - b[1] / (b[1] + b[2])).slice(0, 8).map(([lv, w, f]) => {
                    const rate = Math.round((100 * w) / (w + f));
                    return <tr key={lv}><td>{lv}</td><td>{w}</td><td>{f}</td><td>{rate}%{rate < 45 && <span className="st-pill bad">hard</span>}</td></tr>;
                  })}
                </tbody></table>
              ) : <p className="st-muted">No level plays by real players in this period yet.</p>}
              <p className="st-muted">{advice.length ? "Suggested: " + advice.map((a) => `level ${a.level} ${a.action} (${a.add > 0 ? "+" : ""}${a.add})`).join("; ") : "Level advisor: no change needed yet."}</p>
            </Panel>
            <Panel title="Google Play">
              {r.play?.error ? <p>Not available: {r.play.error}</p> : <>
                <p>Crash rate {r.play?.crashRate ?? "—"}%. Written reviews this week: {r.play?.reviews.length ?? 0}.</p>
                {r.play?.reviews.map((rv, i) => <div className="st-review" key={i}><span className="st-stars">{"★".repeat(rv.stars || 0)}</span> <span className="st-muted">{rv.lang} · v{rv.version}</span><p>{rv.text}</p></div>)}
              </>}
            </Panel>
            <Panel title="Week by week" wide>
              {history.length ? <>
                <Line series={[{ name: "Real players", color: "var(--red)", values: history.map((h) => h.realPlayers) }]} labels={history.map((h) => fmtDay(h.date))} />
                <div className="st-scroll"><table className="st-table"><thead><tr><th>Week of</th><th>Players</th><th>New</th><th>Min / player</th><th>Back next day</th><th>Rewarded ads</th><th>Uninstalls</th></tr></thead><tbody>
                  {[...history].reverse().map((h) => <tr key={h.date}><td>{fmtDay(h.date)}</td><td>{h.realPlayers}</td><td>{h.newRealPlayers}</td><td>{h.minutesPerRealPlayer}</td><td>{h.returnDay1 == null ? "—" : `${h.returnDay1}%`}</td><td>{h.rewardedAds}</td><td>{h.uninstalls}</td></tr>)}
                </tbody></table></div>
              </> : <p className="st-muted">The first weekly report appears after the Sunday review.</p>}
            </Panel>
            <Panel title="Manager's journal" wide><pre className="st-journal">{journal?.text ?? "—"}</pre></Panel>
          </div>
        </>}
      </div>
    </Shell>
  );
}

function Tile({ k, v, n, judge }: { k: string; v: string; n: string; judge?: "ok" | "warn" | "bad" | null }) {
  const word = { ok: "on target", warn: "below target", bad: "low" };
  return <div className="st-tile"><div className="st-k">{k}</div><div className="st-v">{v}{judge && <span className={`st-pill ${judge}`}>{word[judge]}</span>}</div><div className="st-n">{n}</div></div>;
}
function Panel({ title, wide, children }: { title: string; wide?: boolean; children: React.ReactNode }) {
  return <section className={`st-panel${wide ? " wide" : ""}`}><h2>{title}</h2>{children}</section>;
}
function Bars({ rows }: { rows: (string | number)[][] }) {
  const max = Math.max(1, ...rows.map((r) => Number(r[1])));
  if (!rows.length) return <p className="st-muted">No data.</p>;
  return <table className="st-table"><tbody>{rows.map((r) => <tr key={String(r[0])}><td>{r[0]}</td><td className="st-barcell"><div className="st-bar" style={{ width: `${Math.max(4, (100 * Number(r[1])) / max)}%` }} /></td><td>{nf.format(Number(r[1]))}</td>{r[2] != null && <td className="st-muted">{r[2]}</td>}</tr>)}</tbody></table>;
}
function Line({ series, labels }: { series: { name: string; color: string; values: number[] }[]; labels: string[] }) {
  const W = 800, H = 220, m = { t: 12, r: 28, b: 28, l: 36 };
  const top = Math.max(4, ...series.flatMap((s) => s.values));
  const step = Math.ceil(top / 4 / (top > 40 ? 10 : 1)) * (top > 40 ? 10 : 1), max = step * 4;
  const x = (i: number) => m.l + (labels.length < 2 ? (W - m.l - m.r) / 2 : (i * (W - m.l - m.r)) / (labels.length - 1));
  const y = (v: number) => H - m.b - (v / max) * (H - m.t - m.b);
  const every = Math.ceil(labels.length / 8);
  const [tip, setTip] = useState<string | null>(null);
  const aria = useMemo(() => series.map((s) => `${s.name}: ${s.values.join(", ")}`).join("; "), [series]);
  return (
    <div className="st-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><line x1={m.l} x2={W - m.r} y1={y(step * i)} y2={y(step * i)} stroke="var(--line)" /><text x={m.l - 8} y={y(step * i) + 4} textAnchor="end">{step * i}</text></g>)}
        {labels.map((l, i) => (i % every === 0 || i === labels.length - 1) && <text key={i} x={x(i)} y={H - 8} textAnchor={labels.length > 1 && i === labels.length - 1 ? "end" : labels.length > 1 && i === 0 ? "start" : "middle"}>{l}</text>)}
        {series.map((s) => <g key={s.name}>
          <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={s.color} strokeWidth={3} strokeLinejoin="round" />
          {s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={5} fill={s.color} onPointerEnter={() => setTip(`${labels[i]} · ${s.name}: ${nf.format(v)}`)} onPointerLeave={() => setTip(null)} />)}
        </g>)}
      </svg>
      <p className="st-tip" aria-live="polite">{tip ?? " "}</p>
    </div>
  );
}
