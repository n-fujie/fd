/* Drawn technical diagrams (SVG). These are schematic illustrations, never
 * pictures of real equipment, and each one is captioned as a diagram. */

const INK = "#111111";
const MID = "#6B7280";
const RULE = "#D4D6DB";
const BLUE = "#155EEF";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

/** Pseudo-random but deterministic. */
function rnd(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** Floor-plan style diagram of a neuromorphic core array with a pad ring. */
export function CoreArrayDiagram({ label }: { label: string }) {
  const S = 560;
  const die = { x: 70, y: 70, w: 420, h: 420 };
  const n = 4;
  const gap = 18;
  const cw = (die.w - 40 - gap * (n - 1)) / n;
  const cores = Array.from({ length: n * n }, (_, i) => ({
    i,
    x: die.x + 20 + (i % n) * (cw + gap),
    y: die.y + 20 + Math.floor(i / n) * (cw + gap),
  }));
  const pads = Array.from({ length: 14 }, (_, k) => 84 + k * 28);
  const active = new Set([1, 6, 7, 11, 14]);
  return (
    <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={label} className="fd-diag">
      <rect width={S} height={S} fill="#FAFAFB" />
      {/* fine grid */}
      {Array.from({ length: 29 }, (_, k) => (
        <g key={k}>
          <line x1={k * 20} x2={k * 20} y1="0" y2={S} stroke="#EEF0F3" strokeWidth="1" />
          <line y1={k * 20} y2={k * 20} x1="0" x2={S} stroke="#EEF0F3" strokeWidth="1" />
        </g>
      ))}
      {/* pad ring */}
      {pads.map((p) => (
        <g key={p} fill="#C9CDD4">
          <rect x={p + 2} y="34" width="10" height="16" />
          <rect x={p + 2} y={S - 50} width="10" height="16" />
          <rect x="34" y={p + 2} width="16" height="10" />
          <rect x={S - 50} y={p + 2} width="16" height="10" />
          <line x1={p + 7} x2={p + 7} y1="50" y2={die.y} stroke="#C9CDD4" />
          <line x1={p + 7} x2={p + 7} y1={S - 50} y2={die.y + die.h} stroke="#C9CDD4" />
          <line y1={p + 7} y2={p + 7} x1="50" x2={die.x} stroke="#C9CDD4" />
          <line y1={p + 7} y2={p + 7} x1={S - 50} x2={die.x + die.w} stroke="#C9CDD4" />
        </g>
      ))}
      <rect x={die.x} y={die.y} width={die.w} height={die.h} fill="#fff" stroke={INK} strokeWidth="1.6" />
      {/* routing between cores */}
      {cores.map((c) => {
        const right = c.i % n < n - 1;
        const down = c.i < n * (n - 1);
        const hot = active.has(c.i);
        return (
          <g key={`r${c.i}`} stroke={hot ? BLUE : RULE} strokeWidth={hot ? 2 : 1.4}>
            {right && <line x1={c.x + cw} x2={c.x + cw + gap} y1={c.y + cw * 0.35} y2={c.y + cw * 0.35} />}
            {down && <line x1={c.x + cw * 0.65} x2={c.x + cw * 0.65} y1={c.y + cw} y2={c.y + cw + gap} />}
          </g>
        );
      })}
      {/* cores: synapse crossbar + neuron row */}
      {cores.map((c) => {
        const hot = active.has(c.i);
        return (
          <g key={c.i}>
            <rect x={c.x} y={c.y} width={cw} height={cw} fill="#fff" stroke={hot ? BLUE : INK} strokeWidth={hot ? 1.8 : 1.1} />
            {Array.from({ length: 5 }, (_, r) => (
              <line key={`h${r}`} x1={c.x + 8} x2={c.x + cw - 8} y1={c.y + 10 + r * 9} y2={c.y + 10 + r * 9} stroke={RULE} />
            ))}
            {Array.from({ length: 6 }, (_, q) => (
              <line key={`v${q}`} y1={c.y + 8} y2={c.y + 50} x1={c.x + 12 + q * ((cw - 24) / 5)} x2={c.x + 12 + q * ((cw - 24) / 5)} stroke={RULE} />
            ))}
            {Array.from({ length: 30 }, (_, k) =>
              rnd(c.i * 31 + k) > 0.62 ? (
                <circle key={`s${k}`} cx={c.x + 12 + (k % 6) * ((cw - 24) / 5)} cy={c.y + 10 + Math.floor(k / 6) * 9} r="1.8" fill={hot ? BLUE : MID} />
              ) : null,
            )}
            {Array.from({ length: 6 }, (_, q) => (
              <rect key={`n${q}`} x={c.x + 9 + q * ((cw - 24) / 5)} y={c.y + cw - 22} width="7" height="12" fill={hot && rnd(c.i + q) > 0.4 ? BLUE : INK} />
            ))}
          </g>
        );
      })}
      <text x={die.x} y={S - 10} fontFamily={MONO} fontSize="11" fill={MID} letterSpacing="1">
        CORE ARRAY · SCHEMATIC DIAGRAM
      </text>
    </svg>
  );
}

/** A spike raster strip used as a section ornament. */
export function SpikeRaster({ rows = 6, cols = 90, seed = 3, className = "" }: { rows?: number; cols?: number; seed?: number; className?: string }) {
  const W = cols * 8;
  const H = rows * 12;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className={`fd-raster ${className}`} preserveAspectRatio="none">
      {Array.from({ length: rows * cols }, (_, k) => {
        const r = Math.floor(k / cols);
        const c = k % cols;
        const p = 0.12 + 0.5 * Math.pow(0.5 + 0.5 * Math.sin(c * 0.12 + r * 0.7 + seed), 6);
        return rnd(k + seed * 1000) < p ? (
          <line key={k} x1={c * 8 + 4} x2={c * 8 + 4} y1={r * 12 + 2} y2={r * 12 + 10} stroke={rnd(k * 7 + seed) > 0.85 ? BLUE : "currentColor"} strokeWidth="1.6" />
        ) : null;
      })}
    </svg>
  );
}

/** Tactile pad array with routed traces (Electronic Skin Research Patch). */
export function PatchDiagram({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label} className="fd-dev-diagram">
      <rect width="400" height="240" fill="#F4F5F7" />
      <rect x="40" y="40" width="210" height="150" rx="14" fill="#fff" stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: 8 }, (_, i) => {
        const x = 62 + (i % 4) * 46;
        const y = 64 + Math.floor(i / 4) * 62;
        return (
          <g key={i}>
            <rect x={x} y={y} width="30" height="30" rx="4" fill={i === 5 ? BLUE : "#E5E7EB"} stroke={INK} strokeWidth="1" />
            <path d={`M${x + 15} ${y + 30} V${y + 40 + (i % 4) * 2} H262`} fill="none" stroke={i === 5 ? BLUE : MID} strokeWidth="1.2" />
          </g>
        );
      })}
      <rect x="262" y="96" width="92" height="54" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <text x="308" y="120" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={INK}>READOUT</text>
      <text x="308" y="134" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={MID}>4–8 CH</text>
      <text x="40" y="220" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE</text>
    </svg>
  );
}

/** Signal path of the SNN research interface. */
export function SnnDiagram({ label }: { label: string }) {
  const steps = [["Tactile", "input"], ["Event", "encoding"], ["SNN", "inference"], ["Temporal", "response"]];
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label} className="fd-dev-diagram">
      <defs>
        <marker id="fd-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill={BLUE} />
        </marker>
      </defs>
      <rect width="400" height="240" fill="#F4F5F7" />
      {steps.map(([a, b], i) => (
        <g key={a} transform={`translate(${18 + i * 94} 70)`}>
          <rect width="78" height="56" fill="#fff" stroke={INK} strokeWidth="1.5" />
          <text x="39" y="25" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={INK}>{a}</text>
          <text x="39" y="39" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={INK}>{b}</text>
          {i < steps.length - 1 && <path d="M79 28 h12" stroke={BLUE} strokeWidth="2" markerEnd="url(#fd-arrow)" />}
        </g>
      ))}
      <line x1="120" x2="280" y1="172" y2="172" stroke={MID} />
      {[0, 1, 3, 4, 7, 8, 9, 12, 13, 15].map((k) => (
        <line key={k} x1={124 + k * 10} x2={124 + k * 10} y1="172" y2={k % 3 === 0 ? 152 : 160} stroke={BLUE} strokeWidth="2" />
      ))}
      <text x="200" y="200" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={MID}>SPIKE EVENTS · ILLUSTRATIVE</text>
    </svg>
  );
}

/** Exchangeable sensor modules on a common bus (Sensor Reconfiguration Test Platform). */
export function ReconfigDiagram({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label} className="fd-dev-diagram">
      <rect width="400" height="240" fill="#F4F5F7" />
      <line x1="40" x2="360" y1="150" y2="150" stroke={INK} strokeWidth="2" />
      <text x="40" y="170" fontSize="10" fontFamily={MONO} fill={MID}>SENSOR BUS</text>
      {[0, 1, 2, 3].map((i) => {
        const x = 56 + i * 80;
        const out = i === 2;
        return (
          <g key={i} transform={out ? "translate(0 -34)" : undefined}>
            <rect x={x} y="86" width="54" height="44" fill="#fff" stroke={out ? BLUE : INK} strokeWidth="1.5" strokeDasharray={out ? "4 3" : undefined} />
            <text x={x + 27} y="112" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={out ? BLUE : INK}>S{i + 1}</text>
            {!out && <line x1={x + 27} x2={x + 27} y1="130" y2="150" stroke={INK} strokeWidth="1.5" />}
          </g>
        );
      })}
      <text x="243" y="44" fontSize="10" fontFamily={MONO} fill={BLUE}>EXCHANGE</text>
      <text x="40" y="220" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE</text>
    </svg>
  );
}

/** Four independent tactile heads wired to one signal unit (FD-TOUCH 4 placeholder). */
export function TouchDiagram({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className="fd-diag">
      <rect width="480" height="320" fill="#F4F5F7" />
      <rect x="280" y="110" width="150" height="100" rx="8" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <text x="355" y="156" textAnchor="middle" fontSize="11" fontFamily={MONO} fill={INK}>SIGNAL UNIT</text>
      <text x="355" y="174" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={MID}>ADC · EVENTS</text>
      {[0, 1, 2, 3].map((i) => {
        const y = 60 + i * 66;
        return (
          <g key={i}>
            <circle cx="80" cy={y} r="22" fill={INK} />
            <circle cx="80" cy={y} r="27" fill="none" stroke={MID} strokeWidth="2" />
            <path d={`M107 ${y} C190 ${y}, 200 ${130 + i * 20}, 280 ${130 + i * 20}`} fill="none" stroke={i === 1 ? BLUE : MID} strokeWidth="2" />
            <text x="120" y={y - 8} fontSize="10" fontFamily={MONO} fill={MID}>CH{i + 1}</text>
          </g>
        );
      })}
      <text x="40" y="306" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE</text>
    </svg>
  );
}

/** Exploded layer stack of a tactile skin module (FD-SKIN 01 placeholder). */
export function SkinLayersDiagram({ label }: { label: string }) {
  const layers = ["SILICONE MEMBRANE", "ELASTIC LAYER", "4×4 PRESSURE ELEMENTS", "FLEXIBLE PCB", "MOUNTING PLATE"];
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className="fd-diag">
      <rect width="480" height="320" fill="#F4F5F7" />
      {layers.map((name, i) => {
        const y = 40 + i * 50;
        return (
          <g key={name}>
            <path d={`M60 ${y + 14} L150 ${y} L290 ${y} L200 ${y + 14} Z`} fill={i === 2 ? "#fff" : i === 0 ? INK : "#fff"} stroke={INK} strokeWidth="1.3" />
            {i === 2 &&
              Array.from({ length: 16 }, (_, k) => {
                const u = (k % 4) / 4 + 0.125;
                const v = Math.floor(k / 4) / 4 + 0.125;
                const x = 60 + u * 140 + v * 90;
                const yy = y + 14 - v * 14;
                return <rect key={k} x={x - 5} y={yy - 2} width="10" height="3" fill={BLUE} />;
              })}
            <line x1="296" x2="318" y1={y + 7} y2={y + 7} stroke={MID} />
            <text x="324" y={y + 11} fontSize="10" fontFamily={MONO} fill={i === 2 ? BLUE : INK}>{name}</text>
          </g>
        );
      })}
      <text x="40" y="306" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE</text>
    </svg>
  );
}

/** Sensor → Event Bridge → SNN Core (8×8 activity matrix) → Response Node (FD-SNN Core placeholder). */
export function SnnCoreDiagram({ label }: { label: string }) {
  const lit = new Set([3, 9, 10, 18, 21, 27, 28, 36, 42, 45, 50, 54, 59]);
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className="fd-diag">
      <rect width="480" height="320" fill="#F4F5F7" />
      <rect x="20" y="138" width="56" height="36" rx="6" fill={INK} />
      <text x="48" y="194" textAnchor="middle" fontSize="9" fontFamily={MONO} fill={INK}>SENSOR</text>
      <path d="M76 156 H104" stroke={MID} />
      <rect x="104" y="140" width="72" height="32" rx="14" fill="#fff" stroke={INK} strokeWidth="1.3" />
      <text x="140" y="194" textAnchor="middle" fontSize="9" fontFamily={MONO} fill={INK}>EVENT BRIDGE</text>
      <path d="M176 156 H198" stroke={BLUE} strokeWidth="2" />
      <rect x="198" y="76" width="160" height="160" rx="22" fill="#fff" stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: 64 }, (_, k) => (
        <circle key={k} cx={222 + (k % 8) * 16} cy={100 + Math.floor(k / 8) * 16} r="3" fill={lit.has(k) ? BLUE : "#D5D8DE"} />
      ))}
      <text x="278" y="258" textAnchor="middle" fontSize="9" fontFamily={MONO} fill={INK}>SNN CORE · LIF · 8×8 ACTIVITY</text>
      <path d="M358 156 H392" stroke={BLUE} strokeWidth="2" />
      <rect x="392" y="140" width="64" height="32" rx="6" fill="#fff" stroke={INK} strokeWidth="1.3" />
      <circle cx="424" cy="156" r="5" fill={BLUE} />
      <text x="424" y="194" textAnchor="middle" fontSize="9" fontFamily={MONO} fill={INK}>RESPONSE</text>
      <text x="20" y="306" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE</text>
    </svg>
  );
}

/** Two wearable units on a forearm band → BLE → SNN / robot / space (FD Soma placeholder). */
export function SomaDiagram({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className="fd-diag">
      <rect width="480" height="320" fill="#F4F5F7" />
      <path d="M24 196 C90 150 170 140 236 150" stroke={MID} strokeWidth="34" strokeLinecap="round" fill="none" opacity="0.25" />
      {[[70, 150], [160, 134]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="56" height="36" rx="9" fill="#fff" stroke={INK} strokeWidth="1.4" />
          <circle cx={x + 28} cy={y + 26} r="2.5" fill={BLUE} />
          {[0, 1, 2].map((e) => <circle key={e} cx={x + 10 + e * 18} cy={y + 60} r="6" fill="#fff" stroke={MID} />)}
          <text x={x + 28} y={y - 10} textAnchor="middle" fontSize="9" fontFamily={MONO} fill={INK}>{`SOMA ${i + 1}`}</text>
        </g>
      ))}
      <text x="40" y="250" fontSize="9" fontFamily={MONO} fill={MID}>sEMG ELECTRODES · 6-AXIS IMU</text>
      <path d="M250 152 C280 152 290 120 318 120" stroke={BLUE} strokeWidth="2" strokeDasharray="4 4" fill="none" />
      <text x="262" y="112" fontSize="9" fontFamily={MONO} fill={BLUE}>BLE</text>
      {["SNN · PC", "ROBOT", "SPATIAL UX"].map((n, i) => (
        <g key={n}>
          <rect x="318" y={78 + i * 48} width="132" height="32" fill="#fff" stroke={INK} strokeWidth="1.3" />
          <text x="384" y={98 + i * 48} textAnchor="middle" fontSize="10" fontFamily={MONO} fill={INK}>{n}</text>
        </g>
      ))}
      <text x="24" y="306" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE · NON-INVASIVE, MEASUREMENT ONLY</text>
    </svg>
  );
}

/** Hub + four wired nodes on a common clock, with a shared event timeline (FD Observe placeholder). */
export function ObserveDiagram({ label }: { label: string }) {
  const nodes = ["TOUCH", "SNN SPIKES", "COMMAND", "JOINT"];
  const ev = [[40, 62], [66, 92], [104, 120], [130, 156]];
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className="fd-diag">
      <rect width="480" height="320" fill="#F4F5F7" />
      {nodes.map((n, i) => {
        const y = 34 + i * 40;
        return (
          <g key={n}>
            <rect x="24" y={y} width="62" height="24" rx="12" fill="#fff" stroke={INK} strokeWidth="1.3" />
            <circle cx="55" cy={y + 12} r="2.5" fill={BLUE} />
            <text x="94" y={y + 16} fontSize="9" fontFamily={MONO} fill={INK}>{`NODE ${i + 1} · ${n}`}</text>
            <path d={`M86 ${y + 12} C170 ${y + 12} 190 112 238 112`} stroke={MID} fill="none" />
          </g>
        );
      })}
      <rect x="238" y="90" width="120" height="44" rx="10" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <text x="298" y="110" textAnchor="middle" fontSize="10" fontFamily={MONO} fill={INK}>OBSERVE HUB</text>
      <text x="298" y="124" textAnchor="middle" fontSize="8" fontFamily={MONO} fill={BLUE}>COMMON CLOCK</text>
      <path d="M358 112 H400" stroke={INK} />
      <rect x="400" y="98" width="56" height="28" fill="#fff" stroke={INK} />
      <text x="428" y="116" textAnchor="middle" fontSize="9" fontFamily={MONO} fill={INK}>PC</text>
      <text x="24" y="214" fontSize="9" fontFamily={MONO} fill={MID}>UNIFIED TIMELINE</text>
      {nodes.map((_, i) => (
        <g key={i}>
          <line x1="24" x2="456" y1={228 + i * 14} y2={228 + i * 14} stroke="#D5D8DE" />
          {[ev[i][0], ev[i][1], ev[i][0] + 180, ev[i][1] + 190].map((x, k) => (
            <line key={k} x1={x * 1.2 + 24} x2={x * 1.2 + 24} y1={222 + i * 14} y2={234 + i * 14} stroke={BLUE} strokeWidth="2" />
          ))}
        </g>
      ))}
      <text x="24" y="306" fontSize="10" fontFamily={MONO} fill={MID}>DIAGRAM · NOT A BUILT DEVICE · ORDER IN TIME IS NOT CAUSATION</text>
    </svg>
  );
}
