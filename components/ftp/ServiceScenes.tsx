/**
 * Live scenes for the ten service cards on the homepage.
 * Drawn in SVG and animated with the shared "pc-" keyframes in globals.css.
 * Each scene has a back and a front layer so the card can tilt it in 3D.
 */

const INK = "#070B1E";
const COBALT = "#1254EC";
const SKY = "#5B8CFF";

type V = { w: number; h: number };
const SMALL: V = { w: 400, h: 250 };
const WIDE: V = { w: 800, h: 250 };
const BIG: V = { w: 800, h: 560 };

function Layer({ v, z, children }: { v: V; z: number; children: React.ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${v.w} ${v.h}`}
      aria-hidden
      className="pc-layer absolute inset-0 h-full w-full"
      style={{ transform: `translateZ(${z}px)` }}
    >
      {children}
    </svg>
  );
}

const d = (s: number, origin?: string) =>
  ({ animationDelay: `${s}s`, ...(origin ? { transformOrigin: origin } : {}) }) as React.CSSProperties;

function Chip({ x, y, label, dark = false, delay = 0, pop = false }: { x: number; y: number; label: string; dark?: boolean; delay?: number; pop?: boolean }) {
  const w = label.length * 8.6 + 40;
  return (
    <g className={pop ? "pc-pop" : "pc-float"} style={d(delay, pop ? `${x}px ${y}px` : undefined)}>
      <rect x={x - w / 2} y={y - 18} width={w} height={36} rx={18} fill={dark ? INK : "#fff"} />
      <circle cx={x - w / 2 + 18} cy={y} r={4.5} fill={dark ? "#3DDC84" : COBALT} />
      <text x={x - w / 2 + 30} y={y + 5} fontSize={13.5} fontWeight={700} fill={dark ? "#fff" : INK}>
        {label}
      </text>
    </g>
  );
}

/* 01 AC funnels: leads dropping through a funnel into a booked call */
function AcScene() {
  const tiers = [
    { y: 40, w: 260, label: "Interest" },
    { y: 92, w: 200, label: "Application" },
    { y: 144, w: 140, label: "Booked call" },
  ];
  return (
    <>
      <Layer v={SMALL} z={-10}>
        {tiers.map((t, i) => (
          <g key={t.label}>
            <path
              d={`M${200 - t.w / 2} ${t.y} H${200 + t.w / 2} L${200 + t.w / 2 - 22} ${t.y + 44} H${200 - t.w / 2 + 22} Z`}
              fill={i === 2 ? INK : "#fff"}
            />
            <text x={200} y={t.y + 27} fontSize={13} fontWeight={700} fill={i === 2 ? "#fff" : INK} textAnchor="middle" letterSpacing="0.06em">
              {t.label.toUpperCase()}
            </text>
          </g>
        ))}
      </Layer>
      <Layer v={SMALL} z={30}>
        {[0, 1.2, 2.4].map((b, i) => (
          <circle key={b} cx={160 + i * 40} cy={30} r={6} fill={COBALT} stroke="#fff" strokeWidth={2.5} className="pc-drop" style={d(b)} />
        ))}
        <Chip x={200} y={222} label="Call booked, Thu 14:30" dark pop delay={0.6} />
      </Layer>
    </>
  );
}

/* 02 Landing pages: a single-offer page assembling, cursor converts */
function LandingScene() {
  return (
    <>
      <Layer v={BIG} z={-20}>
        <rect x={70} y={50} width={660} height={460} rx={24} fill="#fff" />
        <rect x={70} y={50} width={660} height={46} rx={24} fill="#F4F7FC" />
        <rect x={70} y={76} width={660} height={20} fill="#F4F7FC" />
        {["#FF6B6B", "#FFC14D", "#3DDC84"].map((c, i) => (
          <circle key={c} cx={98 + i * 20} cy={73} r={6} fill={c} />
        ))}
        <rect x={290} y={60} width={220} height={26} rx={13} fill="#fff" />
        <text x={400} y={78} fontSize={12.5} fontWeight={600} fill="#64748B" textAnchor="middle">
          yourbrand.com/offer
        </text>
        <g transform="translate(110 130)">
          <rect className="pc-build" style={d(0)} width={84} height={22} rx={11} fill="#EEF3FF" />
          <rect className="pc-build" style={d(0.2)} y={40} width={330} height={26} rx={8} fill={INK} />
          <rect className="pc-build" style={d(0.35)} y={78} width={260} height={26} rx={8} fill={INK} />
          <rect className="pc-build" style={d(0.55)} y={122} width={300} height={10} rx={5} fill="#CBD5E1" />
          <rect className="pc-build" style={d(0.65)} y={142} width={240} height={10} rx={5} fill="#CBD5E1" />
          <g className="pc-build" style={d(0.9)}>
            <rect y={176} width={170} height={46} rx={23} fill={COBALT} />
            <text x={85} y={205} fontSize={15} fontWeight={700} fill="#fff" textAnchor="middle">
              Book a call
            </text>
          </g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} className="pc-build" style={d(1.2 + i * 0.1)} x={i * 82} y={262} width={70} height={22} rx={6} fill="#F1F5F9" />
          ))}
          <g className="pc-build" style={d(1.5)}>
            <rect x={380} y={36} width={200} height={250} rx={18} fill="#E8EFFE" />
            <circle cx={480} cy={130} r={34} fill="#fff" />
            <circle cx={480} cy={130} r={20} fill={COBALT} />
            <rect x={410} y={190} width={140} height={10} rx={5} fill="#fff" />
            <rect x={430} y={210} width={100} height={10} rx={5} fill="#fff" />
            <path d="M424 244 l8 8 l16 -16" stroke={COBALT} strokeWidth={4} fill="none" strokeLinecap="round" />
            <rect x={456} y={240} width={80} height={10} rx={5} fill="#fff" />
          </g>
        </g>
      </Layer>
      <Layer v={BIG} z={50}>
        <Chip x={640} y={110} label="One offer. One action." delay={0.3} />
        <Chip x={190} y={470} label="Lead captured" dark pop delay={2.2} />
        <g className="pc-cursor-lp">
          <path d="M0 0 L0 30 L8 23 L14 36 L20 33 L14 21 L25 21 Z" fill={INK} stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      </Layer>
    </>
  );
}

/* 03 VSL funnels: video plays, attention tracked */
function VslScene() {
  return (
    <>
      <Layer v={SMALL} z={-10}>
        <rect x={40} y={26} width={320} height={176} rx={18} fill={INK} />
        <rect x={40} y={26} width={320} height={176} rx={18} fill="url(#vsl-g)" />
        <defs>
          <linearGradient id="vsl-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={COBALT} stopOpacity={0.5} />
            <stop offset="1" stopColor={INK} stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect x={60} y={176} width={280} height={6} rx={3} fill="#fff" fillOpacity={0.2} />
        <rect x={60} y={176} width={280} height={6} rx={3} fill={SKY} className="pc-fill" />
        <g transform="translate(236 70)">
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={i * 11} y={0} width={6} height={60} rx={3} fill="#fff" fillOpacity={0.7} className="pc-eq" style={d(-i * 0.13)} />
          ))}
        </g>
      </Layer>
      <Layer v={SMALL} z={40}>
        <circle cx={140} cy={104} r={30} fill="#fff" />
        <circle cx={140} cy={104} r={30} fill="none" stroke="#fff" strokeWidth={2} className="pc-ping" style={d(0, "140px 104px")} />
        <path d="M131 90 L154 104 L131 118 Z" fill={COBALT} />
        <Chip x={200} y={228} label="Educated before the ask" pop delay={1.4} />
      </Layer>
    </>
  );
}

/* 04 Low-ticket funnels: the order stacks up */
function LowTicketScene() {
  const items = [
    { t: "Front-end offer", p: "$47" },
    { t: "Order bump", p: "+$19" },
    { t: "Upsell", p: "+$197" },
  ];
  return (
    <>
      <Layer v={WIDE} z={-10}>
        <path d="M140 125 H660" stroke={INK} strokeOpacity={0.1} strokeWidth={10} strokeLinecap="round" />
        <path d="M140 125 H660" pathLength={1} stroke={COBALT} strokeWidth={4} strokeLinecap="round" className="pc-draw" />
      </Layer>
      <Layer v={WIDE} z={40}>
        {items.map((it, i) => (
          <g key={it.t} className="pc-pop" style={d(i * 0.7, `${150 + i * 200}px 125px`)}>
            <rect x={60 + i * 200} y={70} width={180} height={110} rx={18} fill={i === 0 ? INK : "#fff"} />
            <text x={80 + i * 200} y={104} fontSize={13} fontWeight={700} fill={i === 0 ? "#9DB7FF" : "#64748B"}>
              {it.t}
            </text>
            <text x={80 + i * 200} y={150} fontSize={34} fontWeight={800} fill={i === 0 ? "#fff" : INK}>
              {it.p}
            </text>
          </g>
        ))}
        <Chip x={700} y={210} label="Buyer" dark pop delay={2.2} />
      </Layer>
    </>
  );
}

/* 05 Bridge funnels: cold click, pre-frame, warm arrival */
function BridgeScene() {
  const nodes = [
    { x: 120, t: "AD", s: "Cold click" },
    { x: 400, t: "BRIDGE", s: "Pre-frame" },
    { x: 680, t: "OFFER", s: "Warm arrival" },
  ];
  const path = "M120 110 C260 30 260 190 400 110 S540 30 680 110";
  return (
    <>
      <Layer v={WIDE} z={-10}>
        <path d={path} fill="none" stroke={INK} strokeOpacity={0.1} strokeWidth={10} strokeLinecap="round" />
        <path d={path} pathLength={1} fill="none" stroke={COBALT} strokeWidth={4} strokeLinecap="round" className="pc-draw" />
        <path id="svc-bridge" d={path} fill="none" stroke="none" />
        {[0, 1.5].map((b) => (
          <circle key={b} r={8} fill="#FF7A3D" stroke="#fff" strokeWidth={3}>
            <animateMotion dur="3s" begin={`${b}s`} repeatCount="indefinite">
              <mpath href="#svc-bridge" />
            </animateMotion>
          </circle>
        ))}
      </Layer>
      <Layer v={WIDE} z={40}>
        {nodes.map((n, i) => {
          const w = n.t.length * 11 + 36;
          return (
            <g key={n.t}>
              <rect x={n.x - w / 2} y={88} width={w} height={44} rx={22} fill={i === 1 ? COBALT : i === 2 ? INK : "#fff"} />
              <text x={n.x} y={115} fontSize={14} fontWeight={800} fill={i === 0 ? INK : "#fff"} textAnchor="middle" letterSpacing="0.08em">
                {n.t}
              </text>
              <text x={n.x} y={170} fontSize={13} fontWeight={600} fill="#475569" textAnchor="middle">
                {n.s}
              </text>
            </g>
          );
        })}
        <Chip x={400} y={222} label="Trust built before the pitch" pop delay={1.8} />
      </Layer>
    </>
  );
}

/* 06 Application funnels: questions answered, prospect qualified */
function ApplicationScene() {
  const fields = ["What do you sell?", "Monthly revenue", "Main traffic source", "Start date"];
  return (
    <>
      <Layer v={WIDE} z={-10}>
        <rect x={60} y={20} width={460} height={210} rx={20} fill="#fff" />
        {fields.map((f, i) => (
          <g key={f} transform={`translate(${84 + (i % 2) * 218} ${44 + Math.floor(i / 2) * 76})`}>
            <text x={0} y={12} fontSize={12} fontWeight={700} fill="#64748B">
              {f}
            </text>
            <rect y={22} width={196} height={34} rx={10} fill="#F4F7FC" />
            <rect x={12} y={34} width={[110, 70, 130, 90][i]} height={10} rx={5} fill={INK} className="pc-build" style={d(i * 0.6)} />
          </g>
        ))}
        <rect x={84} y={202} width={412} height={8} rx={4} fill="#E2E8F0" />
        <rect x={84} y={202} width={412} height={8} rx={4} fill={COBALT} className="pc-fill" />
      </Layer>
      <Layer v={WIDE} z={45}>
        <g className="pc-pop" style={d(2.4, "660px 125px")}>
          <rect x={560} y={70} width={200} height={110} rx={20} fill={INK} />
          <circle cx={596} cy={106} r={16} fill="#3DDC84" />
          <path d="M588 106 l6 6 l11 -11" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={622} y={111} fontSize={16} fontWeight={800} fill="#fff">
            Qualified
          </text>
          <text x={580} y={152} fontSize={12.5} fontWeight={600} fill="#9DB7FF">
            Routed to sales
          </text>
        </g>
      </Layer>
    </>
  );
}

/* 07 Email & SMS workflows: the sequence fires over a week */
function SequenceScene() {
  const msgs = [
    { day: "Day 0", ch: "Email", t: "Welcome. Here is what happens next." },
    { day: "Day 1", ch: "SMS", t: "Reminder: your call is tomorrow." },
    { day: "Day 4", ch: "Email", t: "Still thinking it over? Reply." },
    { day: "Day 7", ch: "SMS", t: "Your spot is open until Friday." },
  ];
  return (
    <>
      <Layer v={WIDE} z={-10}>
        <line x1={60} x2={740} y1={60} y2={60} stroke={INK} strokeOpacity={0.12} strokeWidth={4} strokeLinecap="round" />
        <line x1={60} x2={740} y1={60} y2={60} pathLength={1} stroke={COBALT} strokeWidth={4} strokeLinecap="round" className="pc-draw" />
        {msgs.map((m, i) => (
          <g key={m.day}>
            <circle cx={100 + i * 200} cy={60} r={10} fill="#fff" stroke={COBALT} strokeWidth={4} />
            <text x={100 + i * 200} y={34} fontSize={13} fontWeight={800} fill={INK} textAnchor="middle">
              {m.day}
            </text>
          </g>
        ))}
      </Layer>
      <Layer v={WIDE} z={40}>
        {msgs.map((m, i) => {
          const sms = m.ch === "SMS";
          return (
            <g key={m.t} className="pc-bubble" style={d(i * 0.9)}>
              <rect x={20 + i * 200} y={92} width={168} height={110} rx={18} fill={sms ? COBALT : "#fff"} />
              <text x={38 + i * 200} y={120} fontSize={11.5} fontWeight={800} fill={sms ? "#C9D8FF" : COBALT} letterSpacing="0.1em">
                {m.ch.toUpperCase()}
              </text>
              {wrap(m.t, 22).map((line, k) => (
                <text key={k} x={38 + i * 200} y={146 + k * 19} fontSize={13.5} fontWeight={600} fill={sms ? "#fff" : INK}>
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </Layer>
    </>
  );
}

function wrap(t: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of t.split(" ")) {
    if ((line + " " + w).trim().length > max) {
      out.push(line.trim());
      line = w;
    } else line += " " + w;
  }
  if (line.trim()) out.push(line.trim());
  return out;
}

/* 08 CRM automation: a lead moves through the pipeline on its own */
function CrmScene() {
  const cols = ["NEW", "QUALIFIED", "BOOKED"];
  return (
    <>
      <Layer v={SMALL} z={-10}>
        {cols.map((c, i) => (
          <g key={c} transform={`translate(${42 + i * 106} 18)`}>
            <rect width={96} height={188} rx={14} fill="#fff" fillOpacity={0.7} />
            <text x={48} y={24} fontSize={11} fontWeight={800} fill="#64748B" textAnchor="middle" letterSpacing="0.08em">
              {c}
            </text>
            {Array.from({ length: [2, 1, 3][i] }).map((_, k) => (
              <rect key={k} x={10} y={96 + k * 30} width={76} height={22} rx={7} fill="#fff" />
            ))}
          </g>
        ))}
      </Layer>
      <Layer v={SMALL} z={45}>
        <g className="pc-move">
          <rect x={48} y={50} width={84} height={36} rx={10} fill={COBALT} />
          <circle cx={64} cy={68} r={8} fill="#fff" fillOpacity={0.9} />
          <rect x={78} y={63} width={44} height={10} rx={5} fill="#fff" />
        </g>
        <Chip x={200} y={228} label="Stage updated automatically" pop delay={1.6} />
      </Layer>
    </>
  );
}

/* 09 Appointment workflows: confirmed, reminded, shown up */
function AppointmentScene() {
  return (
    <>
      <Layer v={SMALL} z={-10}>
        <rect x={40} y={20} width={230} height={190} rx={18} fill="#fff" />
        <rect x={40} y={20} width={230} height={38} rx={18} fill={INK} />
        <rect x={40} y={44} width={230} height={14} fill={INK} />
        <text x={60} y={45} fontSize={13} fontWeight={800} fill="#fff">
          This week
        </text>
        {Array.from({ length: 15 }).map((_, i) => {
          const x = 56 + (i % 5) * 42;
          const y = 72 + Math.floor(i / 5) * 44;
          return (
            <g key={i}>
              <rect x={x} y={y} width={34} height={34} rx={8} fill="#F4F7FC" />
              {i === 11 && (
                <g className="pc-pop" style={d(0.4, `${x + 17}px ${y + 17}px`)}>
                  <rect x={x} y={y} width={34} height={34} rx={8} fill={COBALT} />
                  <path d={`M${x + 10} ${y + 17} l5 5 l10 -10`} stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </g>
          );
        })}
      </Layer>
      <Layer v={SMALL} z={50}>
        <g className="pc-ring" style={d(0, "318px 90px")}>
          <circle cx={318} cy={90} r={30} fill={COBALT} />
          <path d="M306 98 V88 a12 12 0 0 1 24 0 V98 l4 4 H302 Z M314 106 a4 4 0 0 0 8 0" fill="#fff" />
        </g>
        <Chip x={260} y={228} label="Reminder sent, 24h before" pop delay={1.2} />
      </Layer>
    </>
  );
}

/* 10 AI calling agent: rings, talks, qualifies, books */
function AgentScene() {
  const lines = [
    { me: false, t: "Hi, this is the assistant from MDF. Got two minutes?" },
    { me: true, t: "Sure." },
    { me: false, t: "What are you selling, and what budget?" },
    { me: true, t: "Coaching, about 5k." },
  ];
  return (
    <>
      <Layer v={WIDE} z={-10}>
        <g transform="translate(120 125)">
          {[0, 0.8, 1.6].map((b) => (
            <circle key={b} r={44} fill="none" stroke={SKY} strokeWidth={2} className="pc-ping" style={d(b, "0px 0px")} />
          ))}
          <circle r={44} fill={COBALT} />
          <path
            transform="translate(-14 -14) scale(1.15)"
            d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"
            fill="#fff"
          />
        </g>
        <g transform="translate(70 200)">
          {Array.from({ length: 11 }).map((_, i) => (
            <rect key={i} x={i * 10} y={0} width={5} height={24} rx={2.5} fill={SKY} className="pc-eq" style={d(-i * 0.09)} />
          ))}
        </g>
      </Layer>
      <Layer v={WIDE} z={45}>
        {lines.map((l, i) => {
          const w = l.t.length * 7.4 + 32;
          const x = l.me ? 750 - w : 260;
          return (
            <g key={i} className="pc-bubble" style={d(i * 0.8)}>
              <rect x={x} y={24 + i * 52} width={w} height={40} rx={16} fill={l.me ? "#fff" : "#1A2140"} />
              <text x={x + 16} y={49 + i * 52} fontSize={13} fontWeight={600} fill={l.me ? INK : "#fff"}>
                {l.t}
              </text>
            </g>
          );
        })}
      </Layer>
    </>
  );
}

export const SERVICE_SCENES = [AcScene, LandingScene, VslScene, LowTicketScene, BridgeScene, ApplicationScene, SequenceScene, CrmScene, AppointmentScene, AgentScene];
