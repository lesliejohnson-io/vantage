import React, { useState, useMemo } from "react";
import { Check, X, UserCheck, ChevronRight, AlertTriangle, RotateCcw, Radio, Navigation } from "lucide-react";

/* ------------------------------------------------------------------ *
 * VANTAGE by AirLab. Trust-calibration console
 * A fleet of drones inspects roofs for storm damage. Most are assessed
 * confidently and auto-cleared. One roof comes back uncertain and defers
 * to the human adjuster. This is that one handoff, designed in full.
 *
 * Three primitives:
 *  · confidence as posture:   the gauge shows the shape of the doubt
 *  · provenance as disclosure: evidence for and against, shown plainly
 *  · deferral as dignified stop: the machine stops well, asks precisely
 *
 * The storm map grounds the doubt: the deferred roof sits on the edge of
 * the storm track, so its exposure is partial, the spatial reason it's
 * uncertain. Motion is reserved for the single deferred roof, everywhere.
 * ------------------------------------------------------------------ */

const C = {
  graphite: "#14161B", panel: "#1D2028", panel2: "#252932",
  bone: "#E9EAED", cyan: "#3FA9B8", amber: "#C01830", coral: "#D64A3A",
  steel: "#7A7A88", line: "#2A2E37",
};

const DRONE = "data:image/png;base64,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";

const CLEARED = [
  { id: "RF-2140", street: "18 Larchmont Ct", conf: 96, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2141", street: "24 Larchmont Ct", conf: 94, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2142", street: "31 Beechwood Dr", conf: 91, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2143", street: "9 Beechwood Dr",  conf: 89, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2144", street: "42 Old Mill Rd",  conf: 97, verdict: "No damage found",         tone: "steel" },
  { id: "RF-2145", street: "55 Old Mill Rd",  conf: 93, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2146", street: "12 Sycamore Ln",  conf: 95, verdict: "No damage found",         tone: "steel" },
  { id: "RF-2147", street: "7 Sycamore Ln",   conf: 90, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2148", street: "63 Ridge Ave",    conf: 92, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2149", street: "70 Ridge Ave",    conf: 88, verdict: "Storm damage confirmed", tone: "cyan" },
  { id: "RF-2150", street: "8 Hollow Creek",  conf: 94, verdict: "Storm damage confirmed", tone: "cyan" },
];

const DEFERRED = {
  id: "RF-2151", street: "15 Hollow Creek Rd", conf: 54,
  captured: "Northeast slope · 3 low-confidence regions",
  forDamage: [
    "Circular impact marks consistent with hail, 1–1.5 in",
    "Granule loss clustered on the windward slope",
  ],
  against: [
    "Same pattern present in pre-storm imagery from 14 months ago",
    "Shingles are near end-of-life; wear mimics impact bruising",
    "Capture angle on the NE slope was oblique, with partial occlusion",
  ],
};

// abstract positions (viewBox 0 0 680 300). Storm tracks NW→SE.
// 9 in the swath = hit, 2 in sheltered corners = clean, 1 on the edge = deferred.
const MAP_ROOFS = [
  { id: "RF-2140", x: 110, y: 60,  cat: "damage" },
  { id: "RF-2141", x: 165, y: 95,  cat: "damage" },
  { id: "RF-2142", x: 230, y: 80,  cat: "damage" },
  { id: "RF-2143", x: 285, y: 140, cat: "damage" },
  { id: "RF-2145", x: 350, y: 115, cat: "damage" },
  { id: "RF-2147", x: 410, y: 175, cat: "damage" },
  { id: "RF-2148", x: 470, y: 150, cat: "damage" },
  { id: "RF-2149", x: 520, y: 205, cat: "damage" },
  { id: "RF-2150", x: 575, y: 235, cat: "damage" },
  { id: "RF-2144", x: 590, y: 62,  cat: "none" },
  { id: "RF-2146", x: 92,  y: 232, cat: "none" },
  { id: "RF-2151", x: 250, y: 180, cat: "defer" },
];

export default function App() {
  const [selected, setSelected] = useState(false);
  const [decision, setDecision] = useState(null);

  const decisionMeta = useMemo(() => ({
    confirm:  { label: "Storm damage confirmed", tone: "cyan",  color: C.cyan,
      body: "Logged as adjuster-confirmed. The claim proceeds with the adjuster's judgment on record, not the model's guess.", trust: "Model flagged this correctly as beyond its confidence. Handoff logged as a good deferral." },
    dismiss:  { label: "Dismissed, no claim", tone: "steel", color: C.steel,
      body: "Marked pre-existing wear. No claim opens. The drone's uncertainty routed the call for review instead of auto-approving it.", trust: "Auto-approval here would have been a false positive. The deferral prevented it." },
    escalate: { label: "Sent to field adjuster", tone: "amber", color: C.amber,
      body: "Escalated for an in-person inspection. Genuinely ambiguous cases get human eyes on the roof, exactly where a truck roll is worth it.", trust: "Correctly identified as needing more than remote assessment. Human attention routed where it's warranted." },
  }), []);

  const total = CLEARED.length + 1;
  const damageCount = CLEARED.filter((r) => r.tone === "cyan").length + (decision === "confirm" ? 1 : 0);
  const resolved = decision !== null;

  return (
    <div className="rl">
      <style>{CSS}</style>

      <header className="top">
        <div className="brand">
          <img className="drone-mark" src={DRONE} alt="AirLab drone" />
          <span className="mark-div" />
          <div>
            <span className="eyebrow">Rooftop inspection · post-storm batch</span>
            <h1>Vantage</h1>
          </div>
        </div>
        <div className="meta">
          <span className="meta-k">Batch</span>
          <span className="meta-v">Cedar Hollow · Apr 14 hailstorm</span>
          <span className="meta-sep" />
          <span className="meta-k">Adjuster</span>
          <span className="meta-v">A. Reyes</span>
        </div>
      </header>

      <div className="strip">
        <Stat k="Roofs inspected" v={total} />
        <Stat k="Auto-cleared" v={CLEARED.length} tone="cyan" sub="high confidence" />
        <Stat k="Damage found" v={damageCount} tone="cyan" />
        <Stat k="Requires human review" v={resolved ? 0 : 1} tone={resolved ? "steel" : "amber"} sub={resolved ? "cleared" : "1 deferred"} />
      </div>

      {/* STORM MAP. grounds the doubt spatially */}
      <section className="panel stormpanel">
        <div className="p-head sp-head">
          <div>
            <h2>Storm track</h2>
            <span className="p-sub">Why some roofs were hit and others weren't</span>
          </div>
          <div className="track-tag"><Navigation size={12} color={C.steel} /> NW → SE · Apr 14</div>
        </div>

        <div className="stormmap">
          <svg viewBox="0 0 680 300" role="img" aria-label="Neighborhood map showing storm track and roof damage">
            <defs>
              <linearGradient id="swath" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={C.coral} stopOpacity="0.02" />
                <stop offset="45%" stopColor={C.amber} stopOpacity="0.16" />
                <stop offset="55%" stopColor={C.amber} stopOpacity="0.16" />
                <stop offset="100%" stopColor={C.coral} stopOpacity="0.05" />
              </linearGradient>
              <marker id="arrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill={C.steel} />
              </marker>
            </defs>

            {/* faint plot grid */}
            {[0,1,2,3,4,5,6].map((i) => <line key={"v"+i} x1={i*113} y1="0" x2={i*113} y2="300" stroke={C.line} strokeWidth="1" opacity="0.4" />)}
            {[0,1,2,3].map((i) => <line key={"h"+i} x1="0" y1={i*100} x2="680" y2={i*100} stroke={C.line} strokeWidth="1" opacity="0.4" />)}

            {/* storm swath */}
            <polygon points="26,111 606,321 654,189 74,-21" fill="url(#swath)" />
            <line x1="50" y1="45" x2="630" y2="255" stroke={C.amber} strokeWidth="1" strokeDasharray="2 6" opacity="0.5" />

            {/* storm direction arrow, upper-left */}
            <line x1="20" y1="18" x2="150" y2="65" stroke={C.steel} strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="20" y="12" fill={C.steel} fontSize="9" fontFamily="'IBM Plex Mono', monospace" letterSpacing="0.5">STORM DIRECTION</text>

            {/* compass */}
            <g transform="translate(646,34)">
              <circle r="13" fill="none" stroke={C.line} strokeWidth="1" />
              <line x1="0" y1="9" x2="0" y2="-9" stroke={C.steel} strokeWidth="1" markerEnd="url(#arrow)" />
              <text x="0" y="-15" fill={C.steel} fontSize="8" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">N</text>
            </g>

            {/* roof markers */}
            {MAP_ROOFS.map((r) => {
              if (r.cat === "defer") {
                const isResolved = resolved;
                return (
                  <g key={r.id} transform={`translate(${r.x},${r.y})`} className="map-defer" onClick={() => setSelected(true)} style={{ cursor: "pointer" }}>
                    {!isResolved && <circle className="map-ring" r="9" fill="none" stroke={C.amber} strokeWidth="1.5" />}
                    <rect x="-6" y="-6" width="12" height="12" rx="2" fill={isResolved ? C.steel : C.amber} />
                    <text x="0" y="24" fill={isResolved ? C.steel : C.amber} fontSize="9" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">{r.id}</text>
                    {!isResolved && <text x="0" y="35" fill={C.steel} fontSize="8" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">edge of track</text>}
                  </g>
                );
              }
              const fill = r.cat === "damage" ? C.cyan : C.steel;
              return (
                <g key={r.id}>
                  <rect x={r.x - 5} y={r.y - 5} width="10" height="10" rx="2" fill={fill} opacity={r.cat === "damage" ? 0.92 : 0.55}>
                    <title>{r.id} · {r.cat === "damage" ? "storm damage" : "no damage, sheltered"}</title>
                  </rect>
                  {r.cat === "none" && <text x={r.x} y={r.y + 20} fill={C.steel} fontSize="8" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">sheltered</text>}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="map-legend">
          <span className="ml"><span className="ml-sw" style={{ background: C.cyan }} /> Storm damage</span>
          <span className="ml"><span className="ml-sw" style={{ background: C.steel, opacity: 0.6 }} /> Sheltered · no damage</span>
          <span className="ml"><span className="ml-sw" style={{ background: C.amber }} /> Requires human review</span>
          <span className="map-caption">RF-2151 sits on the track's edge, and partial exposure requires human discernment.</span>
        </div>
      </section>

      <main className="grid">
        {/* FLEET */}
        <section className="panel fleet">
          <div className="p-head">
            <h2>Fleet</h2>
            <span className="p-sub">The drones assessed {CLEARED.length} of {total} roofs on their own</span>
          </div>
          <div className="tiles">
            {CLEARED.map((r) => (
              <div key={r.id} className={`tile tile-${r.tone}`} title={`${r.id} · ${r.verdict} · ${r.conf}% confidence`}>
                <span className="tile-id">{r.id}</span>
                <span className="tile-conf">{r.conf}</span>
                <span className="tile-bar"><span style={{ width: `${r.conf}%`, background: r.tone === "cyan" ? C.cyan : C.steel }} /></span>
              </div>
            ))}
            <button
              className={`tile tile-defer ${selected ? "tile-active" : ""} ${resolved ? "resolved" : ""}`}
              onClick={() => setSelected(true)}
              title={`${DEFERRED.id} · requires human review`}
            >
              <span className="tile-id">{DEFERRED.id}</span>
              <span className="tile-conf">{resolved ? "·" : DEFERRED.conf}</span>
              <span className="tile-bar"><span style={{ width: `${DEFERRED.conf}%`, background: resolved ? C.steel : C.amber }} /></span>
              {!resolved && <span className="tile-flag">defer</span>}
            </button>
          </div>
          <p className="fleet-note">
            {resolved
              ? "Every roof in the batch is resolved. The fleet handled the clear cases; the adjuster handled the judgment call."
              : "One roof is outside the drone's confidence. It is routed for review."}
          </p>
        </section>

        {/* THE CALL */}
        <aside className="panel call">
          {!selected ? (
            <div className="await">
              <span className="await-mark"><AlertTriangle size={22} color={C.amber} /></span>
              <h3>One roof requires human review</h3>
              <p>The drone found something on <b>{DEFERRED.street}</b> it couldn't resolve on its own. Open it to review the capture.</p>
              <button className="open-btn" onClick={() => setSelected(true)}>Review {DEFERRED.id} <ChevronRight size={15} /></button>
            </div>
          ) : !resolved ? (
            <div className="review">
              <div className="rev-head">
                <div>
                  <span className="rev-id">{DEFERRED.id}</span>
                  <span className="rev-street">{DEFERRED.street}</span>
                </div>
                <span className="rev-badge">Deferred</span>
              </div>

              {/* SIGNATURE: confidence as posture */}
              <div className="gauge">
                <div className="gauge-scale">
                  <span>pre-existing wear</span><span>storm damage</span>
                </div>
                <div className="gauge-track">
                  <span className="gauge-zone zone-dismiss" />
                  <span className="gauge-zone zone-mid" />
                  <span className="gauge-zone zone-confirm" />
                  <span className="gauge-needle" style={{ left: `${DEFERRED.conf}%` }}>
                    <span className="needle-read">{DEFERRED.conf}<i>/100</i></span>
                  </span>
                </div>
                <p className="gauge-caption">The read sits in the ambiguous middle. The drone isn't guessing. It's showing the shape of its doubt.</p>
              </div>

              {/* PROVENANCE: what the drone actually saw */}
              <div className="captures">
                <span className="cap-label">What the drone saw · NE slope, 3 regions</span>
                <div className="cap-row">
                  <CaptureFrame kind="impact" tag="R1 · impact marks" conf={71} />
                  <CaptureFrame kind="granule" tag="R2 · granule loss" conf={64} />
                  <CaptureFrame kind="ambiguous" tag="R3 · ambiguous" conf={38} />
                </div>
                <span className="cap-foot">Frames are the drone's annotated inspection view. R3 is the region it couldn't resolve.</span>
              </div>

              <div className="evidence">
                <div className="ev-col ev-for">
                  <span className="ev-label" style={{ color: C.cyan }}>Reads as storm damage</span>
                  <ul>{DEFERRED.forDamage.map((e, i) => <li key={i}>{e}</li>)}</ul>
                </div>
                <div className="ev-col ev-against">
                  <span className="ev-label" style={{ color: C.coral }}>Reasons it's unsure</span>
                  <ul>{DEFERRED.against.map((e, i) => <li key={i}>{e}</li>)}</ul>
                </div>
              </div>

              <div className="capture">Captured: {DEFERRED.captured} · Position: storm-track boundary, partial exposure</div>

              <div className="actions">
                <span className="actions-label">Reviewer decision</span>
                <button className="act act-confirm" onClick={() => setDecision("confirm")}><Check size={15} /> Confirm storm damage</button>
                <button className="act act-dismiss" onClick={() => setDecision("dismiss")}><X size={15} /> Dismiss, no claim</button>
                <button className="act act-escalate" onClick={() => setDecision("escalate")}><UserCheck size={15} /> Send field adjuster</button>
              </div>
            </div>
          ) : (
            <div className="result">
              <div className="res-head">
                <span className="res-dot" style={{ background: decisionMeta[decision].color }} />
                <h3>{decisionMeta[decision].label}</h3>
              </div>
              <p className="res-body">{decisionMeta[decision].body}</p>

              <div className="trust">
                <span className="trust-label">Trust calibration</span>
                <p>{decisionMeta[decision].trust}</p>
                <div className="trust-bar"><span style={{ background: decisionMeta[decision].color }} /></div>
                <span className="trust-foot">The system records where a human was needed, so next time attention routes here and nowhere else.</span>
              </div>

              <button className="reset" onClick={() => { setSelected(false); setDecision(null); }}>
                <RotateCcw size={13} /> Run the handoff again
              </button>
            </div>
          )}
        </aside>
      </main>

      <footer className="foot">
        <span>Prototype · synthetic inspection batch</span>
        <span className="foot-dot">·</span>
        <span>The trust layer between an autonomous fleet and a human decision-maker</span>
      </footer>
    </div>
  );
}

function CaptureFrame({ kind, tag, conf }) {
  // stylized "drone capture": shingle rows + annotation layer. Not a photo, the machine's annotated view.
  const tone = conf >= 65 ? C.cyan : conf >= 50 ? C.amber : C.coral;
  const rows = [];
  for (let y = 8; y < 72; y += 9) {
    for (let x = 4; x < 96; x += 13) {
      rows.push(<rect key={`${x}-${y}`} x={x} y={y} width="11" height="7" rx="1.5" fill="#2C313B" />);
    }
  }
  return (
    <div className="capframe">
      <svg viewBox="0 0 100 80" role="img" aria-label={tag}>
        <rect x="0" y="0" width="100" height="80" rx="6" fill="#191C22" />
        {/* shingle texture */}
        <g opacity="0.9">{rows}</g>
        {/* slight perspective shade */}
        <rect x="0" y="0" width="100" height="80" rx="6" fill="url(#capShade)" opacity="0.5" />
        <defs>
          <linearGradient id="capShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* annotation layer */}
        {kind === "impact" && (
          <g>
            {[[28,30],[52,44],[70,26],[40,58]].map(([cx,cy],i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="6.5" fill="none" stroke={tone} strokeWidth="1.4" />
                <circle cx={cx} cy={cy} r="1.6" fill={tone} />
              </g>
            ))}
          </g>
        )}
        {kind === "granule" && (
          <g>
            <path d="M20,52 Q40,38 66,46 Q80,50 78,64 Q50,72 26,66 Z" fill={tone} fillOpacity="0.16" stroke={tone} strokeWidth="1.2" strokeDasharray="1 0" />
            {[[34,54],[46,50],[58,56],[42,60],[54,62],[30,58]].map(([cx,cy],i)=>(
              <circle key={i} cx={cx} cy={cy} r="1" fill={tone} />
            ))}
          </g>
        )}
        {kind === "ambiguous" && (
          <g>
            <rect x="26" y="24" width="46" height="34" rx="4" fill="none" stroke={tone} strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="49" y="44" fill={tone} fontSize="9" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">?</text>
          </g>
        )}

        {/* scan reticle corners */}
        {[[3,3],[97,3],[3,77],[97,77]].map(([x,y],i)=>(
          <path key={i} d={`M${x<50?x:x-8},${y<40?y:y} ${x<50?`h8`:`h8`}`} stroke={C.steel} strokeWidth="1" opacity="0.5" />
        ))}
      </svg>
      <div className="cap-meta">
        <span className="cap-tag">{tag}</span>
        <span className="cap-conf" style={{ color: tone }}>{conf}<i>%</i></span>
      </div>
    </div>
  );
}

function Stat({ k, v, sub, tone }) {
  const color = tone === "cyan" ? C.cyan : tone === "amber" ? C.amber : tone === "steel" ? C.steel : C.bone;
  return (
    <div className="stat">
      <span className="stat-k">{k}</span>
      <span className="stat-v" style={{ color }}>{v}</span>
      {sub && <span className="stat-sub">{sub}</span>}
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
.rl{--graphite:${C.graphite};--panel:${C.panel};--panel2:${C.panel2};--bone:${C.bone};--cyan:${C.cyan};--amber:${C.amber};--coral:${C.coral};--steel:${C.steel};--line:${C.line};
  background:var(--graphite);color:var(--bone);min-height:100vh;padding:24px;font-family:'Inter',system-ui,sans-serif;box-sizing:border-box;}
.rl *{box-sizing:border-box;}
.rl h1,.rl h2,.rl h3{font-family:'Space Grotesk',sans-serif;margin:0;font-weight:600;letter-spacing:-0.01em;}
.eyebrow{display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:var(--steel);margin-bottom:2px;font-weight:500;}

.top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:22px;}
.brand{display:flex;align-items:center;gap:12px;}
.drone-mark{height:26px;width:auto;display:block;opacity:0.95;}.mark-div{width:1px;height:26px;background:var(--line);}
.brand h1{font-size:20px;letter-spacing:0.01em;font-weight:500;color:var(--bone);}
.meta{display:flex;align-items:center;justify-content:flex-end;gap:9px;font-size:12px;flex-wrap:wrap;margin-left:auto;text-align:right;}
.meta-k{color:var(--steel);text-transform:uppercase;font-size:10px;letter-spacing:0.08em;}
.meta-v{font-family:'IBM Plex Mono',monospace;color:var(--bone);}
.meta-sep{width:1px;height:14px;background:var(--line);}

.strip{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-bottom:16px;}
.stat{background:var(--panel);padding:14px 16px;display:flex;flex-direction:column;gap:4px;}
.stat-k{font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:var(--steel);}
.stat-v{font-family:'IBM Plex Mono',monospace;font-size:26px;font-weight:500;line-height:1;letter-spacing:-0.02em;}
.stat-sub{font-size:11px;color:var(--steel);font-family:'IBM Plex Mono',monospace;}

.panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:18px;}
.p-head{margin-bottom:16px;}
.p-head h2{font-size:15px;}
.p-sub{font-size:12px;color:var(--steel);}

/* storm map */
.stormpanel{margin-bottom:16px;}
.sp-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;}
.track-tag{display:inline-flex;align-items:center;gap:6px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--steel);border:1px solid var(--line);border-radius:20px;padding:5px 11px;}
.stormmap{width:100%;background:var(--graphite);border:1px solid var(--line);border-radius:10px;overflow:hidden;}
.stormmap svg{width:100%;height:auto;display:block;}
.map-ring{animation:mapring 2.4s ease-in-out infinite;}
@keyframes mapring{0%,100%{r:9px;opacity:0.55;}50%{r:17px;opacity:0;}}
.map-legend{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:12px;}
.ml{display:inline-flex;align-items:center;gap:7px;font-size:11px;color:var(--bone);}
.ml-sw{width:10px;height:10px;border-radius:2px;display:inline-block;}
.map-caption{font-size:11.5px;color:var(--steel);line-height:1.5;flex:1;min-width:220px;}
.map-caption b{color:var(--bone);}

.grid{display:grid;grid-template-columns:minmax(0,1fr) 384px;gap:16px;margin-bottom:16px;}
.fleet .p-head,.call .p-head{margin-bottom:16px;}

.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;}
.tile{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:10px 11px;display:flex;flex-direction:column;gap:7px;position:relative;text-align:left;}
.tile-id{font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--bone);letter-spacing:-0.01em;}
.tile-conf{font-family:'IBM Plex Mono',monospace;font-size:19px;font-weight:500;line-height:1;}
.tile-cyan .tile-conf{color:var(--cyan);}
.tile-steel .tile-conf{color:var(--steel);}
.tile-bar{height:3px;border-radius:2px;background:var(--line);overflow:hidden;}
.tile-bar > span{display:block;height:100%;border-radius:2px;}
.tile-defer{cursor:pointer;border-color:var(--amber);background:linear-gradient(180deg,rgba(192,24,48,0.12),rgba(192,24,48,0.03));animation:pulse 2.4s ease-in-out infinite;transition:transform .12s;}
.tile-defer .tile-conf{color:var(--amber);}
.tile-defer:hover{transform:translateY(-1px);}
.tile-defer:focus-visible{outline:2px solid var(--amber);outline-offset:2px;}
.tile-active{transform:translateY(-1px);box-shadow:0 0 0 1px var(--amber);}
.tile-flag{position:absolute;top:8px;right:8px;font-family:'IBM Plex Mono',monospace;font-size:8px;text-transform:uppercase;letter-spacing:0.1em;color:var(--amber);border:1px solid var(--amber);border-radius:4px;padding:1px 4px;}
.tile-defer.resolved{animation:none;border-color:var(--line);background:var(--panel2);}
.tile-defer.resolved .tile-conf{color:var(--steel);}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(192,24,48,0.0);}50%{box-shadow:0 0 0 3px rgba(192,24,48,0.20);}}
.fleet-note{font-size:12px;color:var(--steel);margin:16px 0 0;line-height:1.55;}

.call{min-height:440px;display:flex;flex-direction:column;}
.await{margin:auto 0;text-align:center;padding:20px 8px;}
.await-mark{width:52px;height:52px;border-radius:14px;background:rgba(192,24,48,0.12);display:grid;place-items:center;margin:0 auto 16px;}
.await h3{font-size:18px;margin-bottom:8px;}
.await p{font-size:13px;color:var(--steel);line-height:1.6;margin:0 auto 18px;max-width:280px;}
.await p b{color:var(--bone);}
.open-btn{font-family:'Inter',sans-serif;font-size:13px;font-weight:600;background:var(--amber);color:var(--graphite);border:none;border-radius:999px;padding:11px 18px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:filter .12s;}
.open-btn:hover{filter:brightness(1.08);}

.review{display:flex;flex-direction:column;}
.rev-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px;}
.rev-id{display:block;font-family:'IBM Plex Mono',monospace;font-size:18px;font-weight:500;}
.rev-street{font-size:12px;color:var(--steel);}
.rev-badge{font-family:'IBM Plex Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:0.1em;color:var(--amber);border:1px solid var(--amber);border-radius:5px;padding:3px 7px;}

.gauge{margin-bottom:18px;}
.gauge-scale{display:flex;justify-content:space-between;font-size:10px;color:var(--steel);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:7px;font-family:'IBM Plex Mono',monospace;}
.gauge-track{position:relative;height:26px;border-radius:6px;display:flex;border:1px solid var(--line);}
.gauge-zone{height:100%;}
.zone-dismiss{width:38%;background:linear-gradient(90deg,rgba(107,120,133,0.28),rgba(107,120,133,0.10));border-radius:5px 0 0 5px;}
.zone-mid{width:24%;background:rgba(192,24,48,0.20);}
.zone-confirm{width:38%;background:linear-gradient(90deg,rgba(63,184,196,0.10),rgba(63,184,196,0.28));border-radius:0 5px 5px 0;}
.gauge-needle{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--amber);transform:translateX(-1px);}
.needle-read{position:absolute;top:-22px;left:50%;transform:translateX(-50%);font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:500;color:var(--amber);white-space:nowrap;}
.needle-read i{font-style:normal;font-size:10px;color:var(--steel);}
.gauge-caption{font-size:11.5px;color:var(--steel);line-height:1.5;margin:12px 0 0;}

.captures{margin-bottom:16px;}
.cap-label{display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.07em;color:var(--steel);margin-bottom:9px;font-weight:600;}
.cap-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;}
.capframe{display:flex;flex-direction:column;gap:5px;}
.capframe svg{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:7px;}
.cap-meta{display:flex;align-items:center;justify-content:space-between;gap:4px;}
.cap-tag{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:var(--steel);letter-spacing:-0.01em;}
.cap-conf{font-family:'IBM Plex Mono',monospace;font-size:12px;font-weight:500;}
.cap-conf i{font-style:normal;font-size:8px;color:var(--steel);}
.cap-foot{display:block;font-size:10.5px;color:var(--steel);line-height:1.5;margin-top:9px;}
.evidence{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;}
.ev-label{display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.07em;font-weight:600;margin-bottom:7px;}
.ev-col ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px;}
.ev-col li{font-size:11.5px;color:var(--bone);line-height:1.45;padding-left:11px;position:relative;}
.ev-col li::before{content:"";position:absolute;left:0;top:6px;width:4px;height:4px;border-radius:1px;background:var(--steel);}
.ev-for li::before{background:var(--cyan);}
.ev-against li::before{background:var(--coral);}
.capture{font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:var(--steel);padding:9px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:16px;line-height:1.5;}

.actions{display:flex;flex-direction:column;gap:8px;}
.actions-label{font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:var(--steel);margin-bottom:2px;}
.act{font-family:'Inter',sans-serif;font-size:13px;font-weight:600;padding:12px 14px;border-radius:10px;cursor:pointer;display:flex;align-items:center;gap:8px;transition:all .12s;border:1px solid var(--line);background:var(--panel2);color:var(--bone);text-align:left;}
.act:hover{transform:translateX(2px);}
.act-confirm:hover{border-color:var(--cyan);color:var(--cyan);}
.act-dismiss:hover{border-color:var(--steel);}
.act-escalate:hover{border-color:var(--amber);color:var(--amber);}
.act:focus-visible{outline:2px solid var(--bone);outline-offset:1px;}

.result{display:flex;flex-direction:column;height:100%;}
.res-head{display:flex;align-items:center;gap:10px;margin-bottom:12px;}
.res-dot{width:11px;height:11px;border-radius:3px;flex-shrink:0;}
.res-head h3{font-size:17px;}
.res-body{font-size:13px;color:var(--bone);line-height:1.6;margin:0 0 20px;}
.trust{background:var(--panel2);border:1px solid var(--line);border-radius:11px;padding:14px;margin-bottom:auto;}
.trust-label{font-size:10px;text-transform:uppercase;letter-spacing:0.09em;color:var(--steel);display:block;margin-bottom:8px;}
.trust p{font-size:12px;color:var(--bone);line-height:1.55;margin:0 0 12px;}
.trust-bar{height:4px;border-radius:2px;background:var(--line);overflow:hidden;margin-bottom:10px;}
.trust-bar > span{display:block;height:100%;width:100%;border-radius:2px;}
.trust-foot{font-size:11px;color:var(--steel);line-height:1.5;display:block;}
.reset{margin-top:18px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--steel);background:transparent;border:1px solid var(--line);border-radius:8px;padding:9px 12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:all .12s;}
.reset:hover{color:var(--bone);border-color:var(--steel);}

.foot{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--steel);font-family:'IBM Plex Mono',monospace;padding-top:6px;flex-wrap:wrap;}
.foot-dot{opacity:0.5;}

@media (max-width:880px){.grid{grid-template-columns:1fr;}.strip{grid-template-columns:repeat(2,1fr);}.call{min-height:0;}}
@media (prefers-reduced-motion:reduce){.tile-defer,.map-ring{animation:none;}.act:hover,.tile-defer:hover{transform:none;}}
`;
