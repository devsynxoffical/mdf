/**
 * Animated, layered scenes for the five process steps.
 * Every scene is drawn in code (SVG + CSS keyframes in globals.css, prefix "pc-"),
 * split into depth layers so the parent can tilt it in 3D.
 * All layers share one viewBox so they line up at any size.
 */

const VB = "0 0 800 560";
const INK = "#070B1E";
const COBALT = "#1254EC";

type LayerProps = { z: number; children: React.ReactNode; className?: string };

function Layer({ z, children, className = "" }: LayerProps) {
  return (
    <svg
      viewBox={VB}
      aria-hidden
      className={`pc-layer absolute inset-0 h-full w-full ${className}`}
      style={{ transform: `translateZ(${z}px)` }}
    >
      {children}
    </svg>
  );
}

const d = (s: number) => ({ animationDelay: `${s}s` }) as React.CSSProperties;

function Chip({ x, y, label, dark = false, delay = 0 }: { x: number; y: number; label: string; dark?: boolean; delay?: number }) {
  const w = label.length * 9.4 + 46;
  return (
    <g className="pc-float" style={d(delay)}>
      <g transform={`translate(${x - w / 2} ${y - 20})`}>
        <rect width={w} height={40} rx={20} fill={dark ? INK : "#fff"} className="pc-shadow" />
        <circle cx={22} cy={20} r={5} fill={dark ? "#5B8CFF" : COBALT} />
        <text x={36} y={25.5} fontSize={15} fontWeight={700} fill={dark ? "#fff" : INK}>
          {label}
        </text>
      </g>
    </g>
  );
}

/* 01 Map the offer: an offer sheet that checks itself off inside a target. */
function OfferScene() {
  const rows = ["Who it is for", "The core promise", "Price and guarantee", "Proof that it works"];
  return (
    <>
      <Layer z={-40}>
        {[230, 170, 110].map((r) => (
          <circle key={r} cx={400} cy={280} r={r} fill="none" stroke={INK} strokeOpacity={0.08} strokeWidth={2} />
        ))}
        <g className="pc-spin" style={{ transformOrigin: "400px 280px" }}>
          <circle cx={400} cy={280} r={200} fill="none" stroke={COBALT} strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="6 14" />
          <circle cx={600} cy={280} r={7} fill={COBALT} />
        </g>
      </Layer>
      <Layer z={20}>
        <rect x={240} y={120} width={320} height={320} rx={26} fill="#fff" className="pc-shadow" />
        <text x={272} y={170} fontSize={22} fontWeight={800} fill={INK}>
          The offer
        </text>
        <rect x={452} y={150} width={78} height={26} rx={13} fill="#EEF3FF" />
        <text x={491} y={168} fontSize={12} fontWeight={700} fill={COBALT} textAnchor="middle">
          Mapped
        </text>
        {rows.map((r, i) => (
          <g key={r} transform={`translate(272 ${212 + i * 56})`}>
            <rect x={0} y={-22} width={256} height={44} rx={12} fill="#F4F7FC" />
            <g className="pc-pop" style={{ ...d(i * 0.55), transformOrigin: "22px 0px" }}>
              <circle cx={22} cy={0} r={12} fill={COBALT} />
              <path d="M16 0 l4.5 4.5 l8 -9" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x={46} y={5.5} fontSize={15} fontWeight={600} fill={INK}>
              {r}
            </text>
          </g>
        ))}
      </Layer>
      <Layer z={70}>
        <Chip x={150} y={120} label="Audience" delay={0} />
        <Chip x={660} y={100} label="Promise" dark delay={0.8} />
        <Chip x={665} y={450} label="Pricing" delay={1.6} />
        <Chip x={140} y={440} label="Proof" dark delay={2.4} />
      </Layer>
    </>
  );
}

/* 02 Architect the path: a journey line that draws itself, with leads travelling along it. */
const PATH_D = "M110 410 C190 410 200 260 270 260 S360 340 420 340 S510 190 570 190 S650 130 700 130";
const NODES = [
  { x: 110, y: 410, label: "Ad" },
  { x: 270, y: 260, label: "Opt-in" },
  { x: 420, y: 340, label: "VSL" },
  { x: 570, y: 190, label: "Booking" },
  { x: 700, y: 130, label: "Close" },
];

function PathScene() {
  return (
    <>
      <Layer z={-40}>
        {Array.from({ length: 9 }).map((_, r) =>
          Array.from({ length: 13 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={40 + c * 60} cy={40 + r * 60} r={2} fill={INK} fillOpacity={0.12} />
          )),
        )}
      </Layer>
      <Layer z={10}>
        <path d={PATH_D} fill="none" stroke={INK} strokeOpacity={0.12} strokeWidth={14} strokeLinecap="round" />
        <path d={PATH_D} pathLength={1} fill="none" stroke={COBALT} strokeWidth={5} strokeLinecap="round" className="pc-draw" />
        <path id="pc-journey" d={PATH_D} fill="none" stroke="none" />
        {[0, 1.3, 2.6].map((b) => (
          <circle key={b} r={9} fill={INK} stroke="#fff" strokeWidth={3}>
            <animateMotion dur="4s" begin={`${b}s`} repeatCount="indefinite" rotate="auto">
              <mpath href="#pc-journey" />
            </animateMotion>
          </circle>
        ))}
      </Layer>
      <Layer z={60}>
        {NODES.map((n, i) => {
          const w = n.label.length * 10 + 52;
          const above = i % 2 === 1 || i === 4;
          const ty = above ? n.y - 74 : n.y + 26;
          return (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r={16} fill="#fff" stroke={COBALT} strokeWidth={4} />
              <circle cx={n.x} cy={n.y} r={16} fill="none" stroke={COBALT} strokeWidth={2} className="pc-ping" style={{ ...d(i * 0.8), transformOrigin: `${n.x}px ${n.y}px` }} />
              <g className="pc-float" style={d(i * 0.5)}>
                <rect x={n.x - w / 2} y={ty} width={w} height={44} rx={14} fill={i === 4 ? INK : "#fff"} className="pc-shadow" />
                <text x={n.x - w / 2 + 16} y={ty + 28} fontSize={13} fontWeight={800} fill={i === 4 ? "#5B8CFF" : COBALT}>
                  {String(i + 1).padStart(2, "0")}
                </text>
                <text x={n.x - w / 2 + 40} y={ty + 28} fontSize={15} fontWeight={700} fill={i === 4 ? "#fff" : INK}>
                  {n.label}
                </text>
              </g>
            </g>
          );
        })}
      </Layer>
    </>
  );
}

/* 03 Build the pages: a landing page and its mobile version assembling block by block. */
function BuildScene() {
  return (
    <>
      <Layer z={-20}>
        <rect x={60} y={70} width={520} height={410} rx={22} fill="#fff" className="pc-shadow" />
        <rect x={60} y={70} width={520} height={44} rx={22} fill="#F4F7FC" />
        <rect x={60} y={96} width={520} height={18} fill="#F4F7FC" />
        {[86, 106, 126].map((cx, i) => (
          <circle key={cx} cx={cx} cy={92} r={6} fill={["#1254EC", "#5B8CFF", "#C9D8FF"][i]} />
        ))}
        <rect x={200} y={80} width={240} height={24} rx={12} fill="#fff" />
        <text x={320} y={97} fontSize={12} fontWeight={600} fill="#64748B" textAnchor="middle">
          yourbrand.com
        </text>
        <g transform="translate(92 140)">
          <rect className="pc-build" style={d(0)} width={300} height={22} rx={8} fill={INK} />
          <rect className="pc-build" style={d(0.25)} y={34} width={230} height={22} rx={8} fill={INK} />
          <rect className="pc-build" style={d(0.5)} y={74} width={260} height={10} rx={5} fill="#CBD5E1" />
          <rect className="pc-build" style={d(0.6)} y={92} width={200} height={10} rx={5} fill="#CBD5E1" />
          <g className="pc-build" style={d(0.85)}>
            <rect y={120} width={150} height={40} rx={20} fill={COBALT} />
            <text x={75} y={145} fontSize={14} fontWeight={700} fill="#fff" textAnchor="middle">
              Book a call
            </text>
          </g>
          <g className="pc-build" style={d(1.1)}>
            <rect y={186} width={476} height={130} rx={16} fill="#E8EFFE" />
            <circle cx={238} cy={251} r={28} fill={COBALT} />
            <path d="M230 238 L252 251 L230 264 Z" fill="#fff" />
          </g>
        </g>
      </Layer>
      <Layer z={50}>
        <g className="pc-float" style={d(0.6)}>
          <rect x={560} y={140} width={180} height={340} rx={30} fill={INK} className="pc-shadow" />
          <rect x={570} y={150} width={160} height={320} rx={22} fill="#fff" />
          <rect x={625} y={158} width={50} height={8} rx={4} fill={INK} />
          <g transform="translate(586 186)">
            <rect className="pc-build" style={d(0.3)} width={110} height={14} rx={5} fill={INK} />
            <rect className="pc-build" style={d(0.5)} y={22} width={86} height={14} rx={5} fill={INK} />
            <rect className="pc-build" style={d(0.7)} y={48} width={128} height={7} rx={3.5} fill="#CBD5E1" />
            <rect className="pc-build" style={d(0.8)} y={62} width={100} height={7} rx={3.5} fill="#CBD5E1" />
            <rect className="pc-build" style={d(1.0)} y={84} width={128} height={84} rx={12} fill="#E8EFFE" />
            <rect className="pc-build" style={d(1.3)} y={184} width={128} height={34} rx={17} fill={COBALT} />
            <rect className="pc-build" style={d(1.5)} y={232} width={60} height={40} rx={10} fill="#F4F7FC" />
            <rect className="pc-build" style={d(1.6)} x={68} y={232} width={60} height={40} rx={10} fill="#F4F7FC" />
          </g>
        </g>
      </Layer>
      <Layer z={90}>
        <g className="pc-cursor">
          <path d="M0 0 L0 30 L8 23 L14 36 L20 33 L14 21 L25 21 Z" fill={INK} stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      </Layer>
    </>
  );
}

/* 04 Wire the follow-up: messages going out, a lead moving through the CRM. */
function FollowScene() {
  const cols = ["New", "Contacted", "Booked"];
  return (
    <>
      <Layer z={-10}>
        <rect x={410} y={90} width={340} height={380} rx={22} fill="#fff" className="pc-shadow" />
        <text x={434} y={128} fontSize={16} fontWeight={800} fill={INK}>
          Pipeline
        </text>
        {cols.map((c, i) => (
          <g key={c} transform={`translate(${430 + i * 106} 146)`}>
            <rect width={94} height={300} rx={14} fill="#F4F7FC" />
            <text x={47} y={26} fontSize={12} fontWeight={700} fill="#64748B" textAnchor="middle">
              {c}
            </text>
            {[0, 1].map((k) => (
              <rect key={k} x={8} y={150 + k * 58} width={78} height={46} rx={10} fill="#fff" stroke="#E2E8F0" />
            ))}
          </g>
        ))}
        <g className="pc-move">
          <rect x={438} y={186} width={78} height={52} rx={10} fill={COBALT} />
          <rect x={448} y={199} width={44} height={8} rx={4} fill="#fff" />
          <rect x={448} y={215} width={30} height={7} rx={3.5} fill="#fff" fillOpacity={0.6} />
        </g>
      </Layer>
      <Layer z={40}>
        <rect x={50} y={60} width={320} height={440} rx={26} fill="#fff" className="pc-shadow" />
        <circle cx={86} cy={100} r={16} fill="#E8EFFE" />
        <text x={86} y={105} fontSize={13} fontWeight={800} fill={COBALT} textAnchor="middle">
          L
        </text>
        <text x={112} y={97} fontSize={15} fontWeight={800} fill={INK}>
          New lead
        </text>
        <text x={112} y={114} fontSize={11.5} fontWeight={600} fill="#22A55A">
          Replied in seconds
        </text>
        <line x1={70} y1={134} x2={350} y2={134} stroke="#E2E8F0" />
        <g className="pc-bubble" style={d(0)}>
          <rect x={120} y={152} width={226} height={58} rx={18} fill={COBALT} />
          <text x={136} y={177} fontSize={13} fontWeight={600} fill="#fff">
            Thanks for reaching out.
          </text>
          <text x={136} y={196} fontSize={13} fontWeight={600} fill="#fff">
            Pick a time that suits you.
          </text>
        </g>
        <g className="pc-bubble" style={d(0.9)}>
          <rect x={72} y={226} width={180} height={40} rx={18} fill="#F1F5F9" />
          <text x={88} y={251} fontSize={13} fontWeight={600} fill={INK}>
            Tomorrow at 10 works
          </text>
        </g>
        <g className="pc-bubble" style={d(1.8)}>
          <rect x={150} y={282} width={196} height={40} rx={18} fill={COBALT} />
          <text x={166} y={307} fontSize={13} fontWeight={600} fill="#fff">
            Booked. Reminder sent.
          </text>
        </g>
        <g className="pc-bubble" style={d(2.6)}>
          <rect x={72} y={342} width={274} height={62} rx={16} fill="#F4F7FC" stroke="#E2E8F0" />
          <rect x={88} y={358} width={30} height={22} rx={4} fill="none" stroke={COBALT} strokeWidth={2.5} />
          <path d="M88 360 L103 371 L118 360" fill="none" stroke={COBALT} strokeWidth={2.5} />
          <text x={132} y={368} fontSize={13} fontWeight={700} fill={INK}>
            Confirmation email
          </text>
          <text x={132} y={386} fontSize={11.5} fontWeight={600} fill="#64748B">
            Sent with calendar invite
          </text>
        </g>
        <rect x={72} y={430} width={274} height={44} rx={22} fill="#F4F7FC" />
        <rect x={88} y={448} width={120} height={8} rx={4} fill="#CBD5E1" />
      </Layer>
      <Layer z={90}>
        <Chip x={620} y={60} label="SMS" dark delay={0.4} />
        <Chip x={720} y={500} label="CRM" delay={1.4} />
      </Layer>
    </>
  );
}

/* 05 Launch & compound: a trend line climbing and a calendar filling with calls. */
function LaunchScene() {
  const bars = [60, 78, 70, 96, 112, 130, 150, 176];
  return (
    <>
      <Layer z={-20}>
        <rect x={50} y={60} width={470} height={420} rx={24} fill="#fff" className="pc-shadow" />
        <text x={80} y={104} fontSize={18} fontWeight={800} fill={INK}>
          Booked calls
        </text>
        <g transform="translate(212 86)">
          <rect width={58} height={26} rx={13} fill="#E7F8EE" />
          <path d="M14 17 L22 9 L30 17" fill="none" stroke="#22A55A" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          <text x={36} y={18} fontSize={12} fontWeight={800} fill="#22A55A">
            Up
          </text>
        </g>
        {[180, 250, 320, 390].map((y) => (
          <line key={y} x1={80} x2={490} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="4 6" />
        ))}
        {bars.map((h, i) => (
          <rect key={i} className="pc-bar" style={{ ...d(i * 0.15), transformOrigin: `0 450px` }} x={92 + i * 50} y={450 - h} width={28} height={h} rx={7} fill="#E8EFFE" />
        ))}
        <path
          d="M90 400 C150 390 170 360 220 350 S300 330 340 290 S420 230 490 150"
          pathLength={1}
          fill="none"
          stroke={COBALT}
          strokeWidth={5}
          strokeLinecap="round"
          className="pc-draw"
        />
        <circle cx={490} cy={150} r={9} fill={COBALT} className="pc-pop" style={{ ...d(1.6), transformOrigin: "490px 150px" }} />
      </Layer>
      <Layer z={60}>
        <g className="pc-float" style={d(0.5)}>
          <rect x={470} y={210} width={280} height={270} rx={24} fill="#fff" className="pc-shadow" />
          <text x={496} y={250} fontSize={16} fontWeight={800} fill={INK}>
            This week
          </text>
          {Array.from({ length: 12 }).map((_, i) => {
            const cx = 496 + (i % 4) * 60;
            const cy = 272 + Math.floor(i / 4) * 62;
            return (
              <g key={i}>
                <rect x={cx} y={cy} width={48} height={50} rx={10} fill="#F4F7FC" />
                <g className="pc-pop" style={{ ...d(0.3 + i * 0.22), transformOrigin: `${cx + 24}px ${cy + 25}px` }}>
                  <rect x={cx} y={cy} width={48} height={50} rx={10} fill={i % 5 === 3 ? INK : COBALT} />
                  <path d={`M${cx + 15} ${cy + 25} l6 6 l12 -12`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            );
          })}
        </g>
      </Layer>
      <Layer z={100}>
        <g transform="translate(600 120)">
          <rect x={-50} y={-20} width={100} height={40} rx={20} fill={INK} className="pc-shadow" />
          <circle cx={-26} cy={0} r={6} fill="#3DDC84" />
          <circle cx={-26} cy={0} r={6} fill="none" stroke="#3DDC84" strokeWidth={2} className="pc-ping" style={{ transformOrigin: "-26px 0px" }} />
          <text x={-12} y={5.5} fontSize={15} fontWeight={800} fill="#fff">
            Live
          </text>
        </g>
      </Layer>
    </>
  );
}

export const SCENES = [OfferScene, PathScene, BuildScene, FollowScene, LaunchScene];
