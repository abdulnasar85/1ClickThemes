const A = 'currentColor';
const B = 'var(--accent-2)';
const S = 'var(--surface)';
const S2 = 'var(--surface-2)';
const T = 'var(--text)';
const BG = 'var(--bg)';
const L = 'var(--line)';

const seq = (n) => Array.from({ length: n }, (_, i) => i);

function makeRandom(seed) {
  let state = (seed * 2654435761) % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const Halo = ({ cx = 360, cy = 260, r = 214 }) => (
  <>
    <circle cx={cx} cy={cy} r={r} fill={A} opacity="0.07" />
    <circle cx={cx} cy={cy} r={r * 0.72} fill={B} opacity="0.07" />
    <circle cx={cx} cy={cy} r={r * 0.46} fill="none" stroke={A} strokeWidth="1.5" strokeDasharray="3 10" opacity="0.4" />
  </>
);

/* ── Architecture ─────────────────────────────────────────────────────────── */

function arches(seed) {
  const r = makeRandom(seed);
  const count = 5;
  const gap = 612 / count;
  const base = 408;
  return (
    <>
      <Halo cx={360} cy={250} r={224} />
      <circle cx={590} cy={108} r={38} fill={B} opacity="0.75" />
      <circle cx={80} cy={94} r={3} fill={T} opacity="0.5" />
      <circle cx={136} cy={62} r={2} fill={T} opacity="0.4" />
      {seq(count).map((i) => {
        const x = 54 + i * gap;
        const w = gap - 16;
        const h = 170 + r() * 82;
        const y = base - h;
        const mid = x + w / 2;
        const fill = i % 2 === 0 ? A : B;
        return (
          <g key={i}>
            <path
              d={`M ${x} ${base} L ${x} ${y + 14} Q ${mid} ${y - h * 0.52} ${x + w} ${y + 14} L ${x + w} ${base} Z`}
              fill={fill}
              opacity="0.86"
            />
            <path
              d={`M ${x + 11} ${base} L ${x + 11} ${y + 26} Q ${mid} ${y - h * 0.52 + 28} ${x + w - 11} ${y + 26} L ${x + w - 11} ${base} Z`}
              fill={S}
              opacity="0.93"
            />
            <path
              d={`M ${x + 24} ${base} L ${x + 24} ${y + 52} Q ${mid} ${y - h * 0.52 + 54} ${x + w - 24} ${y + 52} L ${x + w - 24} ${base} Z`}
              fill={BG}
              opacity="0.75"
            />
            <circle cx={mid} cy={y + 68} r={Math.min(11, w * 0.14)} fill={fill} opacity="0.9" />
            <rect x={x - 5} y={base - 14} width={w + 10} height="12" rx="2" fill={fill} opacity="0.55" />
          </g>
        );
      })}
      <rect x="34" y={base} width="652" height="9" fill={A} opacity="0.5" />
      <rect x="58" y={base + 9} width="604" height="4" fill={B} opacity="0.35" />
      <path d="M 54 452 Q 360 438 666 452" fill="none" stroke={A} strokeWidth="1.5" opacity="0.35" />
    </>
  );
}

function skyline(seed) {
  const r = makeRandom(seed);
  const buildings = [];
  let x = 18;
  while (x < 684) {
    const w = 30 + r() * 44;
    const h = 70 + r() * 230;
    buildings.push({ x, w, h, tone: r() > 0.42 ? A : B, roof: r() > 0.62 });
    x += w + 4 + r() * 8;
  }
  return (
    <>
      <Halo cx={360} cy={260} r={218} />
      <circle cx={560} cy={112} r={46} fill={B} opacity="0.8" />
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={438 - b.h} width={b.w} height={b.h} fill={b.tone} opacity={i % 3 === 0 ? 0.55 : 0.82} />
          {b.roof && <rect x={b.x + b.w * 0.34} y={438 - b.h - 17} width={b.w * 0.32} height="17" fill={b.tone} opacity="0.75" />}
          {seq(Math.max(2, Math.floor(b.h / 42))).map((row) =>
            seq(Math.max(1, Math.floor(b.w / 17))).map((col) => (
              <rect
                key={`${row}-${col}`}
                x={b.x + 7 + col * 15}
                y={438 - b.h + 15 + row * 31}
                width="7"
                height="12"
                fill={BG}
                opacity={row % 2 === 0 ? 0.65 : 0.4}
              />
            )),
          )}
        </g>
      ))}
      <rect x="0" y="438" width="720" height="12" fill={A} opacity="0.5" />
      <path d="M 0 476 Q 180 462 360 474 T 720 470" fill="none" stroke={B} strokeWidth="2" opacity="0.35" />
    </>
  );
}

function grid(seed) {
  const r = makeRandom(seed);
  const spots = [86, 224, 362, 500, 636];
  return (
    <>
      <Halo cx={360} cy={260} r={218} />
      <circle cx={560} cy={116} r={42} fill={B} opacity="0.75" />
      {spots.map((x, i) => {
        const h = 220 + r() * 58;
        const top = 430 - h;
        const radius = 38 + r() * 12;
        return (
          <g key={i}>
            <rect x={x - 5} y={top} width="10" height={h} fill={A} opacity="0.8" />
            {seq(6).map((k) => (
              <path
                key={k}
                d={`M ${x} ${top + 12 + k * 27} L ${x - 24 - r() * 10} ${top + 58 + k * 27} M ${x} ${top + 12 + k * 27} L ${x + 24 + r() * 10} ${top + 58 + k * 27}`}
                fill="none"
                stroke={A}
                strokeWidth="2.5"
                opacity="0.55"
              />
            ))}
            <circle cx={x} cy={top - radius * 0.25} r={radius} fill={i % 2 ? B : A} opacity="0.72" />
            <circle cx={x - radius * 0.3} cy={top - radius * 0.55} r={radius * 0.46} fill={S} opacity="0.32" />
          </g>
        );
      })}
      <rect x="0" y="430" width="720" height="12" fill={A} opacity="0.55" />
      <path d="M 30 466 H 690 M 30 482 H 690" stroke={B} strokeWidth="1.5" strokeDasharray="8 12" opacity="0.45" />
    </>
  );
}

function ruins(seed) {
  const r = makeRandom(seed);
  const tiers = 4;
  return (
    <>
      <Halo cx={360} cy={264} r={220} />
      <circle cx={580} cy={112} r={44} fill={B} opacity="0.8" />
      {seq(tiers).map((i) => {
        const w = 360 - i * 62;
        const x = 360 - w / 2;
        const y = 420 - i * 58;
        return (
          <g key={i}>
            <rect x={x} y={y - 58} width={w} height="58" fill={i % 2 ? B : A} opacity={0.82} />
            <rect x={x} y={y - 58} width={w} height="7" fill={S} opacity="0.35" />
            {seq(Math.floor(w / 34)).map((k) => (
              <rect key={k} x={x + 12 + k * 34} y={y - 42} width="5" height="18" fill={BG} opacity="0.45" />
            ))}
          </g>
        );
      })}
      <rect x={336} y={222} width="48" height="198" fill={BG} opacity="0.82" />
      <path d="M 336 420 L 336 244 Q 360 210 384 244 L 384 420 Z" fill={S} opacity="0.3" />
      {seq(7).map((i) => (
        <rect key={i} x={334} y={252 + i * 24} width="52" height="6" fill={A} opacity="0.55" />
      ))}
      <path d="M 58 444 Q 200 418 360 438 T 662 440" fill="none" stroke={A} strokeWidth="2" opacity="0.4" />
      {seq(6).map((i) => (
        <circle key={i} cx={92 + r() * 540} cy={62 + r() * 40} r={1.8} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function stage(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={250} r={220} />
      <path d="M 90 80 L 630 80 L 596 150 Q 360 124 124 150 Z" fill={A} opacity="0.85" />
      <path d="M 70 92 Q 118 240 96 440 L 188 440 Q 160 270 192 112 Z" fill={B} opacity="0.8" />
      <path d="M 650 92 Q 602 240 624 440 L 532 440 Q 560 270 528 112 Z" fill={B} opacity="0.8" />
      <path d="M 142 112 Q 160 280 142 440 M 578 112 Q 560 280 578 440" fill="none" stroke={S} strokeWidth="2" opacity="0.35" />
      <circle cx="238" cy="152" r="40" fill={S} opacity="0.25" />
      <circle cx="482" cy="152" r="40" fill={S} opacity="0.25" />
      <path d="M 206 152 L 246 430 L 330 430 L 270 152 Z" fill={S} opacity="0.09" />
      <path d="M 514 152 L 474 430 L 390 430 L 450 152 Z" fill={S} opacity="0.09" />
      <path d="M 270 302 Q 360 250 450 302" fill="none" stroke={A} strokeWidth="3" opacity="0.7" />
      <g fill={A}>
        <ellipse cx="322" cy="224" rx="15" ry="11" transform="rotate(-24 322 224)" />
        <path d="M 333 224 L 333 174 L 360 166 L 360 182 L 341 188 L 341 224 Z" />
        <ellipse cx="410" cy="292" rx="15" ry="11" transform="rotate(-24 410 292)" />
        <path d="M 421 292 L 421 242 L 448 234 L 448 250 L 429 256 L 429 292 Z" />
      </g>
      {seq(5).map((i) => (
        <circle key={i} cx={244 + r() * 232} cy={110 + r() * 50} r={2.5} fill={T} opacity="0.55" />
      ))}
      <rect x="96" y="438" width="528" height="10" fill={A} opacity="0.6" />
    </>
  );
}

function canal(seed) {
  const r = makeRandom(seed);
  const colors = [A, B, A, B, A];
  return (
    <>
      <Halo cx={360} cy={260} r={218} />
      <circle cx={560} cy={108} r={36} fill={B} opacity="0.7" />
      {colors.map((color, i) => {
        const w = 92 + r() * 26;
        const x = 38 + i * 134;
        const h = 160 + r() * 70;
        const top = 330 - h;
        return (
          <g key={i}>
            <rect x={x} y={top} width={w} height={h} fill={color} opacity={i % 2 === 0 ? 0.9 : 0.72} />
            <path d={`M ${x - 8} ${top} L ${x + w / 2} ${top - 44} L ${x + w + 8} ${top} Z`} fill={i % 2 === 0 ? B : A} opacity="0.9" />
            <rect x={x + w * 0.36} y={top + 26} width={w * 0.28} height="30" fill={S} opacity="0.8" />
            <rect x={x + w * 0.14} y={top + 78} width={w * 0.26} height="36" fill={BG} opacity="0.45" />
            <rect x={x + w * 0.6} y={top + 78} width={w * 0.26} height="36" fill={BG} opacity="0.45" />
            <rect x={x + w * 0.38} y={top + h - 60} width={w * 0.24} height="60" fill={BG} opacity="0.55" />
          </g>
        );
      })}
      <rect x="30" y="330" width="660" height="7" fill={A} opacity="0.6" />
      <path d="M 30 388 Q 180 368 360 386 T 690 384 L 690 470 L 30 470 Z" fill={B} opacity="0.28" />
      {seq(6).map((i) => (
        <path
          key={i}
          d={`M ${90 + i * 96} 404 v 26 M ${104 + i * 96} 404 v 34 M ${118 + i * 96} 404 v 20`}
          stroke={S}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.32"
        />
      ))}
      <path d="M 292 392 L 428 392 L 414 408 L 306 408 Z" fill={A} opacity="0.9" />
      <rect x="352" y="360" width="5" height="32" fill={A} opacity="0.9" />
      <path d="M 360 362 L 392 386 L 360 386 Z" fill={B} opacity="0.8" />
    </>
  );
}

function spires(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={560} cy={110} r={40} fill={B} opacity="0.75" />
      {[170, 550].map((x, i) => (
        <g key={i}>
          <rect x={x - 34} y="252" width="68" height="188" fill={A} opacity="0.88" />
          <path d={`M ${x - 42} 252 L ${x} 160 L ${x + 42} 252 Z`} fill={A} opacity="0.92" />
          <path d={`M ${x - 24} 220 L ${x} 118 L ${x + 24} 220 Z`} fill={B} opacity="0.9" />
          <path d={`M ${x} 118 L ${x} 70`} stroke={A} strokeWidth="4" />
          <circle cx={x} cy={68} r="6" fill={A} />
          {seq(3).map((k) => (
            <g key={k}>
              <rect x={x - 16} y={292 + k * 46} width="10" height="22" fill={BG} opacity="0.65" />
              <rect x={x + 6} y={292 + k * 46} width="10" height="22" fill={BG} opacity="0.65" />
              <circle cx={x} cy={300 + k * 46} r="5" fill={BG} opacity="0.55" />
            </g>
          ))}
        </g>
      ))}
      <path d="M 204 440 L 204 360 Q 300 330 360 334 Q 420 330 516 360 L 516 440 Z" fill={B} opacity="0.55" />
      <path d="M 228 440 L 228 374 Q 300 350 360 354 Q 420 350 492 374 L 492 440 Z" fill={S} opacity="0.92" />
      <path d="M 204 440 Q 210 400 238 392 L 300 440 Z" fill={BG} opacity="0.82" />
      <path d="M 516 440 Q 510 400 482 392 L 420 440 Z" fill={BG} opacity="0.82" />
      <path d="M 300 440 L 300 392 Q 360 368 420 392 L 420 440 Z" fill={A} opacity="0.85" />
      <path d="M 86 440 Q 130 422 170 440 M 560 440 Q 610 420 654 440" fill="none" stroke={A} strokeWidth="3" opacity="0.55" />
      {seq(6).map((i) => (
        <circle key={i} cx={70 + r() * 580} cy={70 + r() * 52} r={1.7} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function domes(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={560} cy={104} r={42} fill={B} opacity="0.75" />
      {[126, 594].map((x, i) => (
        <g key={i}>
          <rect x={x - 8} y={168 + i * 14} width="16" height="280" fill={A} opacity="0.88" />
          <path d={`M ${x - 14} 168 L ${x} 106 L ${x + 14} 168 Z`} fill={A} opacity="0.9" />
          <rect x={x - 16} y={256} width="32" height="8" fill={B} opacity="0.9" />
          <rect x={x - 12} y={316} width="24" height="7" fill={B} opacity="0.9" />
          <path d={`M ${x} 106 L ${x} 82`} stroke={A} strokeWidth="3" />
          <circle cx={x} cy={80} r="4" fill={B} />
        </g>
      ))}
      <rect x="190" y="332" width="340" height="102" fill={A} opacity="0.9" />
      <path d="M 228 332 Q 228 238 360 222 Q 492 238 492 332 Z" fill={A} opacity="0.95" />
      <path d="M 280 332 Q 280 262 360 244 Q 440 262 440 332 Z" fill={B} opacity="0.72" />
      <path d="M 360 222 L 360 186" stroke={A} strokeWidth="5" />
      <circle cx="360" cy={180} r="8" fill={B} />
      <path d="M 360 168 L 360 148 M 350 156 L 370 156" stroke={A} strokeWidth="3" />
      {seq(5).map((i) => (
        <g key={i}>
          <path
            d={`M ${238 + i * 42} 434 L ${238 + i * 42} 348 Q ${258 + i * 42} 320 ${278 + i * 42} 348 L ${278 + i * 42} 434 Z`}
            fill={BG}
            opacity="0.72"
          />
        </g>
      ))}
      <rect x="168" y="434" width="384" height="10" fill={A} opacity="0.55" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 540} cy={70 + r() * 36} r={2} fill={T} opacity="0.45" />
      ))}
    </>
  );
}

function columns(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={570} cy={112} r={44} fill={B} opacity="0.78" />
      <path d="M 96 444 L 96 396 L 170 396 L 170 372 L 238 372 L 238 396 L 482 396 L 482 372 L 550 372 L 550 396 L 624 396 L 624 444 Z" fill={A} opacity="0.5" />
      <rect x="170" y="360" width="380" height="18" fill={A} opacity="0.8" />
      <rect x="186" y="378" width="348" height="12" fill={A} opacity="0.65" />
      <path d="M 176 346 L 360 228 L 544 346 Z" fill={A} opacity="0.9" />
      <path d="M 218 338 L 360 254 L 502 338 Z" fill={S} opacity="0.2" />
      <circle cx="360" cy="304" r="16" fill={B} opacity="0.85" />
      {seq(6).map((i) => {
        const x = 218 + i * 52;
        return (
          <g key={i}>
            <rect x={x} y="360" width="34" height="12" rx="2" fill={A} opacity="0.9" />
            <rect x={x + 4} y="372" width="26" height="66" fill={A} opacity="0.82" />
            <path d={`M ${x + 11} 374 V 436 M ${x + 17} 374 V 436 M ${x + 23} 374 V 436`} stroke={S} strokeWidth="2" opacity="0.3" />
            <rect x={x} y="438" width="34" height="9" rx="2" fill={A} opacity="0.9" />
          </g>
        );
      })}
      <rect x="154" y="447" width="412" height="12" fill={A} opacity="0.6" />
      <rect x="136" y="459" width="448" height="10" fill={A} opacity="0.4" />
      {seq(4).map((i) => (
        <circle key={i} cx={100 + r() * 530} cy={72 + r() * 40} r={2} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function castle(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={572} cy={116} r={44} fill={B} opacity="0.78" />
      <path d="M 44 448 Q 180 384 300 408 Q 360 372 430 408 Q 560 380 676 448 Z" fill={B} opacity="0.32" />
      <path d="M 64 460 Q 190 412 300 430 Q 380 398 446 426 Q 566 406 660 460 Z" fill={A} opacity="0.5" />
      {[188, 360, 532].map((x, i) => {
        const top = 252 - (i === 1 ? 58 : 10);
        const w = i === 1 ? 96 : 74;
        return (
          <g key={i}>
            <rect x={x - w / 2} y={top} width={w} height="210" fill={A} opacity={i === 1 ? 0.92 : 0.8} />
            {seq(i === 1 ? 5 : 3).map((k) => (
              <rect key={k} x={x - w / 2 + k * (w / (i === 1 ? 5 : 3))} y={top - 16} width={w / (i === 1 ? 10 : 6)} height="16" fill={A} opacity="0.88" />
            ))}
            <path d={`M ${x - w / 2 - 4} ${top - 6} L ${x} ${top - 54} L ${x + w / 2 + 4} ${top - 6} Z`} fill={B} opacity="0.9" />
            <path d={`M ${x} ${top - 54} L ${x} ${top - 84}`} stroke={A} strokeWidth="3" />
            <path d={`M ${x} ${top - 84} L ${x + 22} ${top - 76} L ${x} ${top - 68} Z`} fill={B} opacity="0.9" />
            <rect x={x - 10} y={top + 44} width="20" height="32" rx="10" fill={BG} opacity="0.65" />
            <rect x={x - 10} y={top + 112} width="20" height="42" fill={BG} opacity="0.55" />
          </g>
        );
      })}
      <rect x="208" y="322" width="304" height="140" fill={A} opacity="0.68" />
      {seq(6).map((i) => (
        <rect key={i} x={216 + i * 50} y="306" width="28" height="18" fill={A} opacity="0.78" />
      ))}
      <path d="M 300 462 Q 360 424 420 462" fill="none" stroke={B} strokeWidth="4" opacity="0.65" />
      {seq(5).map((i) => (
        <circle key={i} cx={84 + r() * 560} cy={76 + r() * 52} r={1.8} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function hanok(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={580} cy={112} r={42} fill={B} opacity="0.78" />
      {[0, 1, 2].map((i) => {
        const x = 90 + i * 208;
        const y = 318 + (i === 1 ? 20 : 0);
        const w = 164;
        const roof = 86;
        return (
          <g key={i}>
            <rect x={x + 26} y={y + 34} width={w - 52} height="118" fill={S} opacity="0.88" />
            <rect x={x + 10} y={y + 46} width="12" height="106" fill={A} opacity="0.86" />
            <rect x={x + w - 22} y={y + 46} width="12" height="106" fill={A} opacity="0.86" />
            <rect x={x + 60} y={y + 70} width="44" height="54" fill={BG} opacity="0.55" />
            <path d={`M ${x - 16} ${y + 40} Q ${x + 30} ${y + 16} ${x + w / 2} ${y - roof * 0.25} Q ${x + w - 30} ${y + 16} ${x + w + 16} ${y + 40} L ${x + w + 2} ${y + 50} Q ${x + w - 34} ${y + 26} ${x + w / 2} ${y + 8} Q ${x + 34} ${y + 26} ${x - 2} ${y + 50} Z`} fill={i === 1 ? B : A} opacity="0.92" />
            <path d={`M ${x + 4} ${y + 38} Q ${x + w / 2} ${y + 2} ${x + w - 4} ${y + 38}`} fill="none" stroke={S} strokeWidth="3" opacity="0.28" />
            <circle cx={x + w / 2} cy={y - 16} r={7} fill={B} opacity="0.9" />
          </g>
        );
      })}
      <path d="M 48 470 Q 360 448 672 470" fill="none" stroke={A} strokeWidth="3" opacity="0.4" />
      {seq(5).map((i) => (
        <circle key={i} cx={120 + r() * 480} cy={90 + r() * 54} r={2} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function pagoda(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={576} cy={112} r={42} fill={B} opacity="0.8" />
      {seq(4).map((i) => {
        const w = 270 - i * 50;
        const y = 386 - i * 64;
        return (
          <g key={i}>
            <rect x={360 - w * 0.28} y={y - 44} width={w * 0.56} height="44" fill={A} opacity="0.84" />
            <path d={`M ${360 - w / 2 - 12} ${y - 40} Q ${360 - w * 0.28} ${y - 60} 360 ${y - 92} Q ${360 + w * 0.28} ${y - 60} ${360 + w / 2 + 12} ${y - 40} L ${360 + w / 2} ${y - 30} Q ${360 + w * 0.3} ${y - 50} 360 ${y - 76} Q ${360 - w * 0.3} ${y - 50} ${360 - w / 2} ${y - 30} Z`} fill={i % 2 ? B : A} opacity="0.94" />
            <rect x={360 - w * 0.18} y={y - 34} width={w * 0.12} height="28" fill={BG} opacity="0.5" />
            <rect x={360 + w * 0.06} y={y - 34} width={w * 0.12} height="28" fill={BG} opacity="0.5" />
          </g>
        );
      })}
      <path d="M 360 126 L 360 68" stroke={A} strokeWidth="5" />
      <circle cx="360" cy="64" r="8" fill={B} />
      <path d="M 360 48 L 360 32 M 348 42 L 372 42" stroke={A} strokeWidth="3" />
      <rect x="274" y="386" width="172" height="48" fill={A} opacity="0.72" />
      <rect x="240" y="434" width="240" height="12" fill={A} opacity="0.6" />
      {seq(6).map((i) => (
        <circle key={i} cx={80 + r() * 560} cy={72 + r() * 44} r={2.2} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function treasury(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <path d="M 20 470 L 70 120 L 156 74 L 220 170 L 262 118 L 300 190 L 420 190 L 458 118 L 500 170 L 564 74 L 650 120 L 700 470 Z" fill={A} opacity="0.42" />
      <path d="M 130 470 L 170 214 L 250 214 L 280 470 Z M 590 470 L 550 214 L 470 214 L 440 470 Z" fill={B} opacity="0.25" />
      <rect x="236" y="232" width="248" height="214" fill={A} opacity="0.9" />
      <path d="M 228 232 L 360 168 L 492 232 Z" fill={A} opacity="0.95" />
      <path d="M 264 228 L 360 186 L 456 228 Z" fill={S} opacity="0.2" />
      <circle cx="360" cy="208" r="18" fill={B} opacity="0.9" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={256 + i * 44} y="256" width="28" height="164" fill={S} opacity={i === 2 ? 0 : 0.25} />
          <rect x={252 + i * 44} y="244" width="36" height="12" fill={B} opacity="0.8" />
          <rect x={252 + i * 44} y="420" width="36" height="12" fill={B} opacity="0.8" />
        </g>
      ))}
      <path d="M 286 420 L 286 330 Q 340 296 360 286 Q 380 296 434 330 L 434 420 Z" fill={BG} opacity="0.86" />
      <rect x="220" y="446" width="280" height="14" fill={A} opacity="0.7" />
      <rect x="196" y="460" width="328" height="12" fill={A} opacity="0.5" />
      {seq(6).map((i) => (
        <circle key={i} cx={70 + r() * 580} cy={70 + r() * 50} r={1.8} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

/* ── Landscape ────────────────────────────────────────────────────────────── */

function peaks(seed) {
  const r = makeRandom(seed);
  const p1 = 142 + r() * 44;
  const p2 = 336 + r() * 52;
  const p3 = 540 + r() * 38;
  const sunX = 180 + r() * 360;
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={sunX} cy="126" r="56" fill={B} opacity="0.82" />
      <path d={`M 0 448 L ${p1 - 64} 270 L ${p1} 214 L ${p1 + 48} 292 L ${p2} 110 L ${p2 + 86} 298 L ${p3} 202 L ${p3 + 76} 308 L 720 448 Z`} fill={A} opacity="0.32" />
      <path d={`M 0 448 L ${p1} 170 L ${p1 + 72} 312 L ${p2} 92 L ${p2 + 118} 340 L ${p3} 178 L 720 448 Z`} fill={A} opacity="0.86" />
      <path d={`M ${p2} 92 L ${p2 - 32} 156 L ${p2 - 10} 146 L ${p2 + 8} 168 L ${p2 + 28} 142 Z`} fill={S} opacity="0.86" />
      <path d={`M ${p1} 170 L ${p1 - 22} 220 L ${p1 - 4} 212 L ${p1 + 10} 230 L ${p1 + 22} 208 Z`} fill={S} opacity="0.75" />
      <path d={`M ${p3} 178 L ${p3 - 22} 228 L ${p3 - 4} 220 L ${p3 + 10} 238 L ${p3 + 22} 216 Z`} fill={S} opacity="0.75" />
      <path d="M 0 448 Q 180 420 360 446 T 720 438 L 720 500 L 0 500 Z" fill={B} opacity="0.34" />
      <path d="M 0 474 Q 150 450 330 470 T 720 462" fill="none" stroke={A} strokeWidth="3" opacity="0.5" />
      {seq(4).map((i) => (
        <path key={i} d={`M ${120 + i * 130} ${76 + (i % 2) * 14} q 10 -8 20 0 q 10 -8 20 0`} fill="none" stroke={T} strokeWidth="2" opacity="0.4" />
      ))}
    </>
  );
}

function mesa(seed) {
  const r = makeRandom(seed);
  const x1 = 80 + r() * 30;
  const x2 = 360 + r() * 50;
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={560} cy={128} r={62} fill={B} opacity="0.8" />
      <path d={`M 20 456 L ${x1} 456 L ${x1 + 34} 284 L ${x1 + 72} 262 L ${x1 + 190} 262 L ${x1 + 220} 294 L ${x1 + 240} 456 Z`} fill={A} opacity="0.86" />
      <path d={`M ${x1 + 72} 262 L ${x1 + 104} 262 L ${x1 + 118} 300 L ${x1 + 98} 456 L ${x1 + 40} 456 Z`} fill={BG} opacity="0.22" />
      <path d={`M ${x2} 456 L ${x2 + 28} 320 L ${x2 + 56} 302 L ${x2 + 176} 302 L ${x2 + 198} 332 L ${x2 + 220} 456 Z`} fill={B} opacity="0.72" />
      <path d={`M ${x2 + 56} 302 L ${x2 + 80} 302 L ${x2 + 92} 332 L ${x2 + 82} 456 L ${x2 + 34} 456 Z`} fill={BG} opacity="0.18" />
      <path d="M 0 456 Q 140 432 280 452 T 720 446 L 720 500 L 0 500 Z" fill={A} opacity="0.42" />
      <path d="M 40 452 Q 70 430 96 452 M 606 450 Q 640 424 674 450" fill="none" stroke={A} strokeWidth="3" opacity="0.6" />
      {seq(6).map((i) => (
        <circle key={i} cx={70 + r() * 580} cy={62 + r() * 46} r={2} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function dunes(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={566} cy={128} r={54} fill={B} opacity="0.82" />
      <path d="M 70 438 L 230 190 L 390 438 Z" fill={A} opacity="0.88" />
      <path d="M 230 190 L 390 438 L 322 438 Z" fill={BG} opacity="0.28" />
      <path d="M 280 438 L 438 236 L 596 438 Z" fill={B} opacity="0.76" />
      <path d="M 438 236 L 596 438 L 520 438 Z" fill={BG} opacity="0.22" />
      <path d="M 500 438 L 604 292 L 708 438 Z" fill={A} opacity="0.62" />
      <path d="M 0 438 Q 180 410 360 436 T 720 430 L 720 500 L 0 500 Z" fill={A} opacity="0.42" />
      <path d="M 40 430 Q 170 402 300 424 M 400 432 Q 520 408 650 428" fill="none" stroke={S} strokeWidth="2" opacity="0.3" />
      {seq(5).map((i) => (
        <circle key={i} cx={80 + r() * 560} cy={78 + r() * 40} r={2} fill={T} opacity="0.45" />
      ))}
    </>
  );
}

function terraces(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={560} cy={112} r={46} fill={B} opacity="0.8" />
      <path d="M 0 300 L 140 138 L 260 274 L 380 118 L 520 288 L 610 188 L 720 282 L 720 500 L 0 500 Z" fill={A} opacity="0.28" />
      {seq(6).map((i) => {
        const y = 300 + i * 30;
        return (
          <g key={i}>
            <path
              d={`M 0 ${y + 26} Q 130 ${y - 8 + r() * 18} 280 ${y + 18} T 560 ${y + 14} T 720 ${y + 26} L 720 ${y + 60} L 0 ${y + 60} Z`}
              fill={i % 2 === 0 ? A : B}
              opacity={0.78 - i * 0.06}
            />
            <path d={`M 0 ${y + 26} Q 130 ${y - 8} 280 ${y + 18} T 560 ${y + 14} T 720 ${y + 26}`} fill="none" stroke={S} strokeWidth="2" opacity="0.35" />
          </g>
        );
      })}
      <rect x="468" y="282" width="42" height="30" fill={S} opacity="0.86" />
      <path d="M 456 284 L 489 252 L 522 284 Z" fill={B} opacity="0.92" />
      <rect x="484" y="298" width="10" height="14" fill={BG} opacity="0.55" />
      <path d="M 64 468 Q 100 438 138 468 M 572 470 Q 610 436 650 470" fill="none" stroke={A} strokeWidth="3" opacity="0.65" />
    </>
  );
}

function volcano(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={566} cy={116} r={50} fill={B} opacity="0.8" />
      <path d="M 60 432 Q 180 386 300 402 L 352 206 Q 380 176 410 206 L 462 402 Q 580 386 660 432 Z" fill={A} opacity="0.88" />
      <path d="M 352 206 Q 380 176 410 206 L 398 238 Q 382 218 366 238 Z" fill={B} opacity="0.86" />
      <path d="M 380 180 Q 360 118 408 74 Q 384 128 400 180 Z" fill={S} opacity="0.22" />
      <path d="M 386 184 Q 412 112 462 94 Q 420 140 408 188 Z" fill={S} opacity="0.16" />
      <path d="M 0 432 Q 140 410 300 430 T 720 426 L 720 500 L 0 500 Z" fill={B} opacity="0.34" />
      <path d="M 296 432 L 320 320 L 324 432 Z" fill={A} opacity="0.9" />
      <path d="M 334 432 L 340 356 L 380 432 Z" fill={S} opacity="0.8" />
      <path d="M 404 432 L 420 386 L 480 432 Z" fill={A} opacity="0.8" />
      {seq(4).map((i) => (
        <path key={i} d={`M ${100 + i * 140} ${442 + (i % 2) * 12} q 18 -8 36 0`} fill="none" stroke={S} strokeWidth="2" opacity="0.35" />
      ))}
      {seq(5).map((i) => (
        <circle key={i} cx={80 + r() * 560} cy={70 + r() * 34} r={2} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function fjord(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={560} cy={110} r={40} fill={B} opacity="0.72" />
      <path d="M 0 448 L 118 100 L 228 286 L 330 70 L 438 300 L 548 128 L 720 448 Z" fill={A} opacity="0.82" />
      <path d="M 118 100 L 84 188 L 112 174 L 130 202 L 152 168 Z" fill={S} opacity="0.82" />
      <path d="M 330 70 L 292 164 L 320 148 L 342 180 L 368 144 Z" fill={S} opacity="0.85" />
      <path d="M 548 128 L 516 204 L 540 192 L 558 216 L 580 188 Z" fill={S} opacity="0.8" />
      <path d="M 252 164 Q 246 270 264 348" fill="none" stroke={S} strokeWidth="7" strokeLinecap="round" opacity="0.62" />
      <path d="M 236 178 Q 230 270 246 336" fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" opacity="0.58" />
      <path d="M 0 400 Q 180 378 360 398 T 720 394 L 720 500 L 0 500 Z" fill={B} opacity="0.34" />
      {seq(5).map((i) => (
        <path key={i} d={`M ${70 + i * 140} ${426 + (i % 2) * 14} q 24 -10 48 0`} fill="none" stroke={S} strokeWidth="2" opacity="0.3" />
      ))}
      <path d="M 330 444 L 402 444 L 388 458 L 344 458 Z" fill={A} opacity="0.92" />
      <path d="M 366 444 L 366 408 L 396 436 L 366 436 Z" fill={S} opacity="0.8" />
      <path d="M 372 408 L 372 438 L 344 438 Z" fill={A} opacity="0.82" />
      {seq(4).map((i) => (
        <path key={i} d={`M ${420 + i * 56} ${80 + i * 22} q 28 -10 56 0`} fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" opacity="0.12" />
      ))}
    </>
  );
}

function aurora(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <path d="M 0 286 Q 140 78 300 144 T 640 102 Q 690 92 720 142" fill="none" stroke={A} strokeWidth="44" strokeLinecap="round" opacity="0.22" />
      <path d="M 20 242 Q 170 96 320 170 T 700 124" fill="none" stroke={B} strokeWidth="22" strokeLinecap="round" opacity="0.38" />
      <path d="M 0 340 Q 160 152 332 214 T 720 176" fill="none" stroke={A} strokeWidth="14" strokeLinecap="round" opacity="0.34" />
      <path d="M 0 452 L 120 284 L 236 386 L 366 220 L 476 380 L 586 270 L 720 452 Z" fill={A} opacity="0.82" />
      <path d="M 366 220 L 330 282 L 352 272 L 370 294 L 394 266 Z" fill={S} opacity="0.78" />
      <path d="M 120 284 L 96 334 L 116 324 L 132 342 L 148 318 Z" fill={S} opacity="0.7" />
      <path d="M 0 444 Q 180 410 360 438 T 720 430 L 720 500 L 0 500 Z" fill={B} opacity="0.26" />
      {seq(18).map((i) => (
        <circle key={i} cx={40 + r() * 640} cy={36 + r() * 170} r={1.2 + r() * 1.6} fill={T} opacity={0.3 + r() * 0.5} />
      ))}
      <path d="M 440 456 Q 480 428 520 456 Z" fill={A} opacity="0.5" />
    </>
  );
}

function acacia(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={512} cy={174} r={88} fill={B} opacity="0.75" />
      <path d="M 0 448 Q 200 424 360 446 T 720 440 L 720 500 L 0 500 Z" fill={A} opacity="0.46" />
      <path d="M 0 478 Q 200 456 420 476 T 720 468 L 720 500 L 0 500 Z" fill={BG} opacity="0.35" />
      <g fill={A} opacity="0.94">
        <path d="M 192 446 Q 208 364 226 316 L 242 316 Q 228 372 224 446 Z" />
        <path d="M 228 344 Q 180 296 124 300 Q 164 280 206 302 Q 240 318 238 344 Z" />
        <path d="M 232 328 Q 280 282 344 300 Q 300 284 262 306 Q 240 318 230 340 Z" />
        <ellipse cx="174" cy="292" rx="70" ry="18" />
        <ellipse cx="294" cy="286" rx="66" ry="18" />
        <ellipse cx="234" cy="270" rx="54" ry="20" />
      </g>
      <path d="M 250 292 Q 244 322 238 340 M 320 292 Q 286 306 256 324" fill="none" stroke={A} strokeWidth="4" opacity="0.7" />
      <g fill={A} opacity="0.55">
        <path d="M 560 446 Q 566 386 580 350 L 588 350 Q 578 392 576 446 Z" />
        <path d="M 578 370 Q 540 330 504 336 Q 538 320 570 342 Q 586 352 584 372 Z" />
        <ellipse cx="532" cy="328" rx="42" ry="11" />
      </g>
      {seq(10).map((i) => (
        <path key={i} d={`M ${56 + i * 62} 454 q 10 -24 18 0 m 8 0 q 8 -18 14 0`} fill="none" stroke={A} strokeWidth="2" opacity="0.5" />
      ))}
      {seq(4).map((i) => (
        <path key={i} d={`M ${360 + i * 34} ${88 + i * 16} q 9 -7 18 0 q 9 -7 18 0`} fill="none" stroke={T} strokeWidth="2" opacity="0.4" />
      ))}
      {seq(6).map((i) => (
        <circle key={i} cx={70 + r() * 580} cy={54 + r() * 36} r={1.8} fill={T} opacity="0.45" />
      ))}
    </>
  );
}

/* ── Water & tropics ──────────────────────────────────────────────────────── */

function waves(seed) {
  const r = makeRandom(seed);
  const layers = [
    { y: 330, amp: 26, tone: B, op: 0.28 },
    { y: 370, amp: 22, tone: A, op: 0.38 },
    { y: 410, amp: 18, tone: B, op: 0.48 },
    { y: 448, amp: 14, tone: A, op: 0.62 },
  ];
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={532 + r() * 40} cy={138} r={54} fill={B} opacity="0.82" />
      <path d="M 0 300 Q 180 286 360 298 T 720 292" fill="none" stroke={A} strokeWidth="2" opacity="0.4" />
      <g>
        <path d="M 296 294 L 354 294 L 344 316 L 306 316 Z" fill={A} opacity="0.9" />
        <rect x="322" y="246" width="5" height="48" fill={A} opacity="0.9" />
        <path d="M 327 250 L 366 288 L 327 288 Z" fill={S} opacity="0.8" />
        <path d="M 322 258 L 292 288 L 322 288 Z" fill={B} opacity="0.8" />
      </g>
      {layers.map((layer, i) => (
        <path
          key={i}
          d={`M 0 ${layer.y} Q 90 ${layer.y - layer.amp} 180 ${layer.y} T 360 ${layer.y} T 540 ${layer.y} T 720 ${layer.y} L 720 500 L 0 500 Z`}
          fill={layer.tone}
          opacity={layer.op}
        />
      ))}
      {seq(4).map((i) => (
        <path key={i} d={`M ${70 + i * 170} ${334 + i * 34} q 26 -10 52 0`} fill="none" stroke={S} strokeWidth="2" opacity="0.28" />
      ))}
      {seq(3).map((i) => (
        <path key={i} d={`M ${390 + i * 36} ${104 + (i % 2) * 18} q 11 -8 22 0 q 11 -8 22 0`} fill="none" stroke={T} strokeWidth="2" opacity="0.45" />
      ))}
    </>
  );
}

function palm(seed) {
  const r = makeRandom(seed);
  const lean = -18 + r() * 36;
  const topX = 360 + lean;
  const topY = 188;
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={552} cy={132} r={64} fill={B} opacity="0.82" />
      <path d="M 70 432 Q 220 388 360 414 Q 500 388 650 432 Z" fill={A} opacity="0.5" />
      <path d="M 0 438 Q 160 412 360 434 T 720 430 L 720 500 L 0 500 Z" fill={B} opacity="0.3" />
      <path d={`M 344 430 Q ${344 + lean * 0.2} 330 ${topX} ${topY}`} fill="none" stroke={A} strokeWidth="14" strokeLinecap="round" opacity="0.9" />
      <g fill={A} opacity="0.9">
        {seq(7).map((i) => (
          <path
            key={i}
            d="M 0 0 Q 74 -38 148 12 Q 82 -4 0 14 Z"
            transform={`translate(${topX} ${topY}) rotate(${-160 + i * 54 + r() * 12})`}
          />
        ))}
      </g>
      <g fill={B} opacity="0.72">
        {seq(5).map((i) => (
          <path
            key={i}
            d="M 0 0 Q 58 -28 110 8 Q 58 -4 0 11 Z"
            transform={`translate(${topX} ${topY}) rotate(${-145 + i * 74 + r() * 16}) scale(.8)`}
          />
        ))}
      </g>
      <circle cx={topX - 14} cy={topY + 12} r="10" fill={A} opacity="0.86" />
      <circle cx={topX + 16} cy={topY + 16} r="9" fill={A} opacity="0.78" />
      <path d="M 60 468 Q 150 448 250 464 M 470 462 Q 560 444 660 462" fill="none" stroke={S} strokeWidth="2" opacity="0.3" />
      {seq(3).map((i) => (
        <path key={i} d={`M ${120 + i * 46} ${92 + (i % 2) * 18} q 12 -8 24 0 q 12 -8 24 0`} fill="none" stroke={T} strokeWidth="2" opacity="0.4" />
      ))}
    </>
  );
}

function sails(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={552} cy={126} r={58} fill={B} opacity="0.8" />
      <path d="M 0 400 Q 180 374 360 396 T 720 390 L 720 500 L 0 500 Z" fill={B} opacity="0.34" />
      <path d="M 0 438 Q 180 414 360 436 T 720 430 L 720 500 L 0 500 Z" fill={A} opacity="0.34" />
      {[
        { x: 224, s: 1.15, tone: A },
        { x: 430, s: 0.9, tone: B },
        { x: 556, s: 0.66, tone: A },
      ].map((boat, i) => (
        <g key={i} transform={`translate(${boat.x} 252) scale(${boat.s})`}>
          <path d="M -62 108 Q 0 126 68 106 L 52 136 L -46 136 Z" fill={boat.tone} opacity="0.92" />
          <path d="M -4 108 L -4 -34" stroke={boat.tone} strokeWidth="4" />
          <path d="M 2 -28 Q 62 28 58 88 L 2 96 Z" fill={S} opacity="0.88" />
          <path d="M -8 -12 Q -54 36 -48 86 L -8 96 Z" fill={boat.tone} opacity="0.78" />
          <path d="M -12 -28 Q 30 14 24 78" fill="none" stroke={boat.tone} strokeWidth="2" opacity="0.55" />
        </g>
      ))}
      {seq(5).map((i) => (
        <path key={i} d={`M ${70 + i * 132} ${420 + (i % 2) * 20} q 28 -10 56 0`} fill="none" stroke={S} strokeWidth="2" opacity="0.32" />
      ))}
      {seq(3).map((i) => (
        <path key={i} d={`M ${120 + i * 42} ${104 + (i % 2) * 18} q 11 -8 22 0 q 11 -8 22 0`} fill="none" stroke={T} strokeWidth="2" opacity="0.45" />
      ))}
    </>
  );
}

function coral(seed) {
  const r = makeRandom(seed);
  const branches = [
    'M 170 450 Q 180 340 150 250 M 170 380 Q 210 340 220 290 M 166 330 Q 120 300 110 250',
    'M 300 452 Q 290 360 330 280 M 316 370 Q 360 342 368 292 M 300 400 Q 252 370 244 318',
    'M 456 452 Q 470 370 438 300 M 462 386 Q 508 356 512 306 M 450 350 Q 420 322 414 278',
    'M 588 452 Q 580 382 610 324 M 592 396 Q 630 376 638 340',
  ];
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {branches.map((d, i) => (
          <g key={i}>
            <path d={d} stroke={i % 2 === 0 ? A : B} strokeWidth={16 - i * 1.5} opacity="0.84" />
            <path d={d} stroke={S} strokeWidth="3" opacity="0.22" />
          </g>
        ))}
      </g>
      <g fill={A} opacity="0.86">
        <circle cx="150" cy="250" r="14" />
        <circle cx="220" cy="290" r="12" />
        <circle cx="110" cy="250" r="10" />
        <circle cx="330" cy="280" r="14" />
        <circle cx="368" cy="292" r="11" />
        <circle cx="244" cy="318" r="10" />
        <circle cx="438" cy="300" r="13" />
        <circle cx="512" cy="306" r="11" />
        <circle cx="610" cy="324" r="12" />
      </g>
      <path d="M 452 194 Q 492 172 536 190 Q 500 184 466 206 Z" fill={B} opacity="0.9" />
      <path d="M 536 190 L 556 176 L 548 200 Z" fill={B} opacity="0.9" />
      <circle cx="488" cy="190" r="3" fill={BG} />
      <path d="M 270 180 Q 306 160 344 178 Q 312 172 282 194 Z" fill={A} opacity="0.78" />
      <path d="M 344 178 L 364 164 L 356 188 Z" fill={A} opacity="0.78" />
      {seq(9).map((i) => (
        <circle key={i} cx={100 + r() * 520} cy={80 + r() * 230} r={3 + r() * 6} fill="none" stroke={S} strokeWidth="1.5" opacity="0.28" />
      ))}
      <path d="M 0 456 Q 180 432 360 452 T 720 446 L 720 500 L 0 500 Z" fill={B} opacity="0.28" />
    </>
  );
}

function stilt(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={560} cy={112} r={44} fill={B} opacity="0.78" />
      <path d="M 250 300 L 350 148 L 442 260 L 520 184 L 600 300 Z" fill={A} opacity="0.38" />
      <path d="M 0 350 Q 180 334 360 348 T 720 342 L 720 500 L 0 500 Z" fill={B} opacity="0.32" />
      <path d="M 0 412 Q 180 390 360 408 T 720 402 L 720 500 L 0 500 Z" fill={A} opacity="0.34" />
      {[150, 300, 462, 600].map((x, i) => (
        <g key={i}>
          <rect x={x - 58} y={270 + (i % 2) * 18} width="116" height="64" fill={S} opacity="0.88" />
          <path d={`M ${x - 74} ${274 + (i % 2) * 18} L ${x} ${216 + (i % 2) * 18} L ${x + 74} ${274 + (i % 2) * 18} Z`} fill={i % 2 ? B : A} opacity="0.9" />
          <rect x={x - 28} y={292 + (i % 2) * 18} width="22" height="24" fill={BG} opacity="0.5" />
          <rect x={x + 8} y={292 + (i % 2) * 18} width="22" height="24" fill={BG} opacity="0.5" />
          <path d={`M ${x - 48} 334 v 70 M ${x + 48} 334 v 70 M ${x - 30} 334 v 54 M ${x + 30} 334 v 54`} stroke={A} strokeWidth="5" opacity="0.86" />
        </g>
      ))}
      <path d="M 110 418 Q 360 398 620 420" fill="none" stroke={A} strokeWidth="5" opacity="0.72" />
      <path d="M 110 418 L 220 386 M 300 406 L 410 372 M 492 414 L 606 380" stroke={A} strokeWidth="4" opacity="0.6" />
      {seq(5).map((i) => (
        <path key={i} d={`M ${70 + i * 134} ${458 + (i % 2) * 14} q 28 -10 56 0`} fill="none" stroke={S} strokeWidth="2" opacity="0.32" />
      ))}
    </>
  );
}

/* ── Decorative & cultural ────────────────────────────────────────────────── */

function stars(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={222} />
      <circle cx={536} cy={142} r={72} fill={B} opacity="0.88" />
      <circle cx={536} cy={142} r={92} fill="none" stroke={B} strokeWidth="1.5" opacity="0.35" />
      <path d="M 0 388 Q 140 350 280 380 T 720 368 L 720 500 L 0 500 Z" fill={A} opacity="0.42" />
      <path d="M 0 430 Q 180 398 360 426 T 720 416 L 720 500 L 0 500 Z" fill={A} opacity="0.56" />
      {seq(34).map((i) => {
        const x = 36 + r() * 648;
        const y = 34 + r() * 280;
        const size = 1.4 + r() * 2.8;
        const diamond = i % 6 === 0;
        return diamond ? (
          <path key={i} d={`M ${x} ${y - size * 3} L ${x + size} ${y} L ${x} ${y + size * 3} L ${x - size} ${y} Z`} fill={T} opacity={0.55 + r() * 0.35} />
        ) : (
          <circle key={i} cx={x} cy={y} r={size} fill={T} opacity={0.35 + r() * 0.5} />
        );
      })}
      <g fill={A} opacity="0.9">
        <path d="M 134 428 Q 142 360 150 330 L 158 330 Q 150 370 154 428 Z" />
        <path d="M 152 348 Q 120 316 92 330 Q 118 310 146 328 Q 158 336 154 352 Z" />
        <path d="M 154 340 Q 188 310 214 326 Q 186 312 159 332 Z" />
      </g>
      <path d="M 60 462 Q 140 442 210 458 M 470 458 Q 560 440 650 460" fill="none" stroke={A} strokeWidth="2" opacity="0.55" />
    </>
  );
}

function bloom(seed) {
  const r = makeRandom(seed);
  const flowers = [
    { x: 204, y: 274, s: 1.1, tone: A },
    { x: 360, y: 206, s: 1.36, tone: B },
    { x: 520, y: 288, s: 0.98, tone: A },
    { x: 288, y: 382, s: 0.72, tone: B },
    { x: 450, y: 392, s: 0.8, tone: A },
  ];
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <g fill="none" stroke={A} strokeWidth="5" strokeLinecap="round" opacity="0.58">
        <path d="M 360 458 Q 348 360 360 250" />
        <path d="M 280 458 Q 260 390 220 310" />
        <path d="M 440 458 Q 470 400 506 322" />
        <path d="M 320 458 Q 296 420 282 402" />
        <path d="M 400 458 Q 430 430 452 416" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <ellipse cx={i % 2 ? 300 : 420} cy={360 + i * 16} rx="30" ry="11" fill={A} opacity="0.3" transform={`rotate(${i % 2 ? -32 : 32} ${i % 2 ? 300 : 420} ${360 + i * 16})`} />
        </g>
      ))}
      {flowers.map((f, fi) => (
        <g key={fi} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {seq(7).map((i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-34"
              rx="15"
              ry="30"
              fill={f.tone}
              opacity={0.78}
              transform={`rotate(${i * (360 / 7) + fi * 9})`}
            />
          ))}
          <circle cx="0" cy="0" r="17" fill={B} opacity="0.95" />
          <circle cx="0" cy="0" r="7" fill={S} opacity="0.65" />
        </g>
      ))}
      {seq(14).map((i) => (
        <circle key={i} cx={70 + r() * 580} cy={50 + r() * 90} r={1.8 + r() * 2.2} fill={B} opacity="0.5" />
      ))}
      <path d="M 80 468 Q 360 444 640 468" fill="none" stroke={A} strokeWidth="2" opacity="0.4" />
    </>
  );
}

function tiles(seed) {
  const r = makeRandom(seed);
  const cells = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      cells.push({ row, col, flip: r() > 0.5 });
    }
  }
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      {cells.map((cell, i) => {
        const x = 96 + cell.col * 132;
        const y = 86 + cell.row * 122;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="0" y="0" width="122" height="112" rx="4" fill={S} opacity="0.72" />
            <rect x="5" y="5" width="112" height="102" rx="2" fill="none" stroke={A} strokeWidth="2" opacity="0.65" />
            <g transform={`translate(61 56) rotate(${cell.flip ? 45 : 0})`}>
              <rect x="-34" y="-34" width="68" height="68" fill={i % 2 === 0 ? A : B} opacity="0.84" />
              <rect x="-22" y="-22" width="44" height="44" fill={S} opacity="0.82" />
              <rect x="-12" y="-12" width="24" height="24" fill={i % 3 === 0 ? B : A} opacity="0.9" />
              <circle cx="0" cy="0" r="5" fill={S} />
            </g>
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={k % 2 === 0 ? 14 : 108} cy={k < 2 ? 14 : 98} r="4.5" fill={A} opacity="0.72" />
            ))}
          </g>
        );
      })}
      <rect x="60" y="470" width="600" height="6" rx="3" fill={A} opacity="0.45" />
    </>
  );
}

function mosaic(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <path d="M 60 396 Q 170 268 310 330 Q 410 238 530 312 Q 606 288 666 382 L 666 440 L 60 440 Z" fill={A} opacity="0.88" />
      <path d="M 94 398 Q 182 312 292 358 Q 404 288 512 346 Q 580 330 632 396 Z" fill={S} opacity="0.16" />
      {seq(26).map((i) => {
        const x = 90 + r() * 540;
        const y = 292 + r() * 112;
        const size = 10 + r() * 20;
        return (
          <circle key={i} cx={x} cy={y} r={size} fill={i % 3 === 0 ? B : i % 3 === 1 ? A : S} opacity={i % 3 === 0 ? 0.82 : 0.55} />
        );
      })}
      {seq(20).map((i) => {
        const x = 104 + r() * 512;
        const y = 300 + r() * 92;
        const size = 5 + r() * 8;
        return <rect key={i} x={x} y={y} width={size} height={size} fill={S} opacity="0.55" transform={`rotate(${r() * 90} ${x} ${y})`} />;
      })}
      <path d="M 92 254 Q 188 136 312 210 Q 410 138 526 214 Q 592 186 640 252" fill="none" stroke={A} strokeWidth="9" strokeLinecap="round" opacity="0.75" />
      <circle cx="512" cy="168" r="44" fill={B} opacity="0.78" />
      <circle cx="512" cy="168" r="61" fill="none" stroke={B} strokeWidth="2" strokeDasharray="4 12" opacity="0.5" />
      {seq(12).map((i) => (
        <circle key={i} cx={86 + r() * 560} cy={48 + r() * 62} r={2 + r() * 2} fill={B} opacity="0.5" />
      ))}
      <path d="M 60 456 Q 360 436 660 456" fill="none" stroke={A} strokeWidth="2" opacity="0.4" />
    </>
  );
}

function lanterns(seed) {
  const r = makeRandom(seed);
  const lanterns = [
    { x: 118, y: 162, s: 0.82, tone: A },
    { x: 226, y: 212, s: 1.06, tone: B },
    { x: 360, y: 144, s: 0.92, tone: A },
    { x: 494, y: 210, s: 1.12, tone: B },
    { x: 604, y: 166, s: 0.84, tone: A },
  ];
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={572} cy={104} r={40} fill={B} opacity="0.72" />
      <path d="M 20 64 Q 190 128 360 76 Q 530 128 700 64" fill="none" stroke={A} strokeWidth="3" opacity="0.7" />
      <path d="M 46 94 Q 200 156 360 106 Q 520 156 674 94" fill="none" stroke={B} strokeWidth="2" opacity="0.45" />
      {lanterns.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) scale(${l.s})`}>
          <path d="M 0 -34 L 0 -14" stroke={A} strokeWidth="2.5" opacity="0.8" />
          <rect x="-18" y="-14" width="36" height="8" rx="2" fill={A} />
          <path d="M -32 8 Q -32 -8 0 -8 Q 32 -8 32 8 L 26 58 Q 0 68 -26 58 Z" fill={l.tone} opacity="0.9" />
          <path d="M -12 -6 Q -20 28 0 62 M 12 -6 Q 20 28 0 62" fill="none" stroke={S} strokeWidth="2" opacity="0.35" />
          <rect x="-12" y="64" width="24" height="7" rx="2" fill={A} />
          <path d="M -5 71 L -5 98 M 0 71 L 0 106 M 5 71 L 5 98" stroke={A} strokeWidth="2" opacity="0.7" />
        </g>
      ))}
      <path d="M 0 402 Q 180 380 360 398 T 720 392 L 720 500 L 0 500 Z" fill={B} opacity="0.28" />
      {lanterns.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y + 286}) scale(${l.s} .32)`} opacity="0.24">
          <path d="M -32 8 Q -32 -8 0 -8 Q 32 -8 32 8 L 26 58 Q 0 68 -26 58 Z" fill={l.tone} />
        </g>
      ))}
      <path d="M 80 456 Q 150 440 220 454 M 480 456 Q 560 438 640 454" fill="none" stroke={S} strokeWidth="2" opacity="0.28" />
    </>
  );
}

function pattern(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <rect x="70" y="96" width="580" height="338" rx="8" fill={S} opacity="0.7" />
      <rect x="70" y="96" width="580" height="338" rx="8" fill="none" stroke={A} strokeWidth="2" opacity="0.5" />
      {seq(7).map((i) => (
        <path
          key={i}
          d={`M ${94 + i * 78} 128 l 26 -28 l 26 28 l -26 28 Z`}
          fill={i % 2 === 0 ? A : B}
          opacity="0.86"
        />
      ))}
      <path d="M 92 184 H 628 M 92 190 H 628" stroke={B} strokeWidth="4" opacity="0.8" />
      {seq(6).map((i) => (
        <circle key={i} cx={118 + i * 96} cy={246} r={30} fill={i % 2 === 0 ? A : B} opacity="0.86" />
      ))}
      {seq(6).map((i) => (
        <circle key={i} cx={118 + i * 96} cy={246} r={13} fill={S} opacity="0.78" />
      ))}
      {seq(17).map((i) => (
        <path
          key={i}
          d={`M ${94 + i * 32} 306 l 16 -22 l 16 22 l -16 22 Z`}
          fill={i % 3 === 0 ? A : i % 3 === 1 ? B : S}
          opacity="0.78"
        />
      ))}
      {seq(3).map((i) => (
        <path key={i} d={`M 94 ${356 + i * 24} H 628`} stroke={i % 2 === 0 ? A : B} strokeWidth={i % 2 === 0 ? 7 : 2} opacity="0.72" />
      ))}
      {seq(6).map((i) => (
        <circle key={i} cx={70 + r() * 580} cy={60 + r() * 18} r={2} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function torii(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={540} cy={150} r={70} fill={B} opacity="0.8" />
      <path d="M 0 430 Q 170 372 330 410 Q 480 370 720 430 L 720 500 L 0 500 Z" fill={A} opacity="0.28" />
      {[0, 1].map((i) => {
        const x = 228 + i * 118;
        const y = 222 + i * 34;
        const s = 1 - i * 0.18;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M -98 -88 Q 0 -118 98 -88 L 94 -70 Q 0 -96 -94 -70 Z" fill={A} opacity="0.92" />
            <rect x="-78" y="-52" width="156" height="14" rx="2" fill={A} opacity="0.88" />
            <rect x="-58" y="-52" width="20" height="244" fill={A} opacity="0.9" />
            <rect x="38" y="-52" width="20" height="244" fill={A} opacity="0.9" />
            <rect x="-10" y="-42" width="20" height="30" fill={A} opacity="0.9" />
            <rect x="-76" y="182" width="56" height="14" rx="2" fill={A} opacity="0.76" />
            <rect x="20" y="182" width="56" height="14" rx="2" fill={A} opacity="0.76" />
          </g>
        );
      })}
      {seq(7).map((i) => (
        <path
          key={i}
          d="M 0 0 Q 13 -9 23 2 Q 13 14 0 8 Z"
          fill={i % 2 ? A : B}
          opacity="0.8"
          transform={`translate(${94 + r() * 520} ${72 + r() * 190}) rotate(${r() * 360}) scale(${0.8 + r() * 0.7})`}
        />
      ))}
      <path d="M 70 464 Q 360 440 650 464" fill="none" stroke={A} strokeWidth="2" opacity="0.45" />
    </>
  );
}

function neon(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      {[70, 176, 292, 414, 530, 628].map((x, i) => {
        const h = 150 + r() * 150;
        return (
          <g key={i}>
            <rect x={x} y={430 - h} width={90 + (i % 2) * 14} height={h} fill={i % 2 ? S : S2} opacity="0.9" />
            <rect x={x} y={430 - h} width={90 + (i % 2) * 14} height={h} fill="none" stroke={A} strokeWidth="1.5" opacity="0.4" />
            {seq(Math.floor(h / 52)).map((k) => (
              <rect key={k} x={x + 14} y={430 - h + 26 + k * 46} width="24" height="22" fill={i % 3 === 0 ? B : A} opacity={0.5 + r() * 0.3} />
            ))}
          </g>
        );
      })}
      <rect x="196" y="120" width="58" height="214" rx="5" fill={BG} opacity="0.92" />
      <rect x="202" y="126" width="46" height="202" rx="3" fill="none" stroke={B} strokeWidth="4" />
      {seq(5).map((i) => (
        <rect key={i} x="212" y={144 + i * 34} width="26" height="18" rx="3" fill={B} opacity="0.9" />
      ))}
      <circle cx="488" cy="176" r="62" fill="none" stroke={A} strokeWidth="8" opacity="0.9" />
      <circle cx="488" cy="176" r="42" fill="none" stroke={B} strokeWidth="4" opacity="0.8" />
      <path d="M 430 286 H 548 M 424 300 H 540" stroke={A} strokeWidth="8" strokeLinecap="round" opacity="0.85" />
      <path d="M 330 104 l 40 -22 l 40 22" fill="none" stroke={B} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      <circle cx="352" cy="240" r="8" fill={A} opacity="0.95" />
      <circle cx="598" cy="276" r="8" fill={B} opacity="0.95" />
      <rect x="0" y="430" width="720" height="10" fill={A} opacity="0.55" />
      {seq(6).map((i) => (
        <path key={i} d={`M ${86 + i * 100} 470 h 36`} stroke={i % 2 ? B : A} strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      ))}
    </>
  );
}

function trees(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={558} cy={122} r={44} fill={B} opacity="0.72" />
      <path d="M 0 432 Q 170 390 340 420 Q 520 392 720 432 L 720 500 L 0 500 Z" fill={A} opacity="0.34" />
      {seq(7).map((i) => {
        const x = 88 + i * 92 + r() * 20;
        const h = 190 + r() * 150;
        const top = 424 - h;
        const w = 54 + r() * 26;
        return (
          <g key={i}>
            <rect x={x - 7} y={top + 40} width="14" height={h - 34} fill={A} opacity="0.78" />
            {seq(4).map((k) => (
              <path
                key={k}
                d={`M ${x - w + k * 8} ${top + 86 + k * (h * 0.17)} L ${x} ${top + k * (h * 0.16)} L ${x + w - k * 8} ${top + 86 + k * (h * 0.17)} Z`}
                fill={k % 2 === 0 ? A : B}
                opacity={0.86}
              />
            ))}
          </g>
        );
      })}
      {seq(5).map((i) => (
        <path key={i} d={`M ${88 + i * 138} ${462 + (i % 2) * 12} q 26 -14 52 0`} fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" opacity="0.16" />
      ))}
      <path d="M 52 474 Q 360 450 668 474" fill="none" stroke={A} strokeWidth="2" opacity="0.4" />
    </>
  );
}

function tram(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={260} r={220} />
      <circle cx={572} cy={112} r={40} fill={B} opacity="0.74" />
      {[58, 176, 508, 626].map((x, i) => (
        <g key={i}>
          <rect x={x} y={190 + (i % 2) * 36} width="98" height={252 - (i % 2) * 36} fill={i % 2 ? B : A} opacity="0.38" />
          {seq(3).map((k) => (
            <rect key={k} x={x + 20} y={224 + k * 52} width="26" height="32" fill={S} opacity="0.3" />
          ))}
        </g>
      ))}
      <path d="M 60 152 H 660 M 120 152 L 170 112 M 600 152 L 550 112" fill="none" stroke={A} strokeWidth="3" opacity="0.62" />
      <path d="M 360 152 V 190" stroke={A} strokeWidth="4" opacity="0.72" />
      <rect x="218" y="218" width="284" height="230" rx="28" fill={A} opacity="0.94" />
      <rect x="238" y="242" width="244" height="84" rx="12" fill={BG} opacity="0.78" />
      <rect x="248" y="252" width="108" height="64" rx="7" fill={S} opacity="0.34" />
      <rect x="364" y="252" width="108" height="64" rx="7" fill={S} opacity="0.34" />
      <rect x="238" y="346" width="244" height="16" rx="6" fill={BG} opacity="0.5" />
      <circle cx="280" cy="448" r="26" fill={BG} opacity="0.9" />
      <circle cx="440" cy="448" r="26" fill={BG} opacity="0.9" />
      <circle cx="280" cy="448" r="10" fill={B} />
      <circle cx="440" cy="448" r="10" fill={B} />
      <path d="M 48 486 H 672" stroke={A} strokeWidth="4" strokeLinecap="round" opacity="0.62" />
      {seq(5).map((i) => (
        <path key={i} d={`M ${90 + i * 132} 478 h 38`} stroke={S} strokeWidth="3" opacity="0.35" />
      ))}
    </>
  );
}

function gopuram(seed) {
  const r = makeRandom(seed);
  const tiers = 5;
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={590} cy={104} r={36} fill={B} opacity="0.75" />
      <path d="M 0 446 Q 180 424 360 438 Q 540 424 720 446 L 720 500 L 0 500 Z" fill={A} opacity="0.24" />
      <rect x="140" y="404" width="440" height="40" fill={A} opacity="0.86" />
      <rect x="160" y="444" width="400" height="10" fill={B} opacity="0.55" />
      {seq(tiers).map((i) => {
        const w = 306 - i * 48;
        const y = 404 - i * 48;
        return (
          <g key={i}>
            <path d={`M ${360 - w / 2} ${y} L ${360 + w / 2} ${y} L ${360 + w / 2 - 16} ${y - 40} L ${360 - w / 2 + 16} ${y - 40} Z`} fill={i % 2 ? B : A} opacity="0.88" />
            {seq(5).map((k) => (
              <rect key={k} x={360 - w / 2 + 22 + k * ((w - 44) / 5)} y={y - 32} width="10" height="20" rx="3" fill={S} opacity="0.4" />
            ))}
          </g>
        );
      })}
      <path d="M 292 164 Q 360 136 428 164 L 416 196 Q 360 174 304 196 Z" fill={A} opacity="0.95" />
      {[316, 360, 404].map((x, i) => (
        <g key={i}>
          <path d={`M ${x} 148 L ${x} 112`} stroke={A} strokeWidth="4" />
          <circle cx={x} cy="108" r="6" fill={B} />
        </g>
      ))}
      <path d="M 312 404 L 312 340 Q 360 296 408 340 L 408 404 Z" fill={BG} opacity="0.84" />
      <path d="M 328 404 L 328 350 Q 360 322 392 350 L 392 404 Z" fill={A} opacity="0.5" />
      {seq(4).map((i) => (
        <circle key={i} cx={104 + r() * 512} cy={68 + r() * 46} r={2} fill={T} opacity="0.45" />
      ))}
    </>
  );
}

function gateway(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={574} cy={108} r={42} fill={B} opacity="0.76" />
      <path d="M 0 410 Q 180 394 360 404 Q 540 394 720 410 L 720 500 L 0 500 Z" fill={B} opacity="0.3" />
      <rect x="196" y="250" width="328" height="164" fill={A} opacity="0.9" />
      <path d="M 196 250 L 360 184 L 524 250 Z" fill={A} opacity="0.95" />
      <path d="M 236 250 L 360 206 L 484 250 Z" fill={S} opacity="0.28" />
      {[150, 510].map((x, i) => (
        <g key={i}>
          <rect x={x} y="210" width="60" height="204" fill={A} opacity="0.88" />
          <path d={`M ${x - 8} 210 L ${x + 30} 162 L ${x + 68} 210 Z`} fill={A} opacity="0.95" />
          <rect x={x + 14} y="240" width="32" height="8" fill={B} opacity="0.8" />
          <rect x={x + 14} y="292" width="32" height="8" fill={B} opacity="0.8" />
          <path d={`M ${x + 30} 162 L ${x + 30} 138`} stroke={A} strokeWidth="3" />
          <circle cx={x + 30} cy="136" r="4" fill={B} />
        </g>
      ))}
      <path d="M 250 414 L 250 318 Q 360 220 470 318 L 470 414 Z" fill={BG} opacity="0.86" />
      <path d="M 286 414 L 286 330 Q 360 262 434 330 L 434 414 Z" fill={A} opacity="0.45" />
      <rect x="192" y="414" width="336" height="10" fill={A} opacity="0.6" />
      <rect x="176" y="424" width="368" height="8" fill={A} opacity="0.42" />
      <path d="M 60 452 Q 360 434 660 452" fill="none" stroke={S} strokeWidth="3" opacity="0.3" />
      {seq(4).map((i) => (
        <circle key={i} cx={92 + r() * 536} cy={66 + r() * 44} r={1.8} fill={T} opacity="0.45" />
      ))}
    </>
  );
}

function ghats(seed) {
  const r = makeRandom(seed);
  const temples = [
    { x: 168, h: 166, w: 66 },
    { x: 360, h: 224, w: 82 },
    { x: 552, h: 166, w: 66 },
  ];
  const base = 356;
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={578} cy={108} r={44} fill={B} opacity="0.8" />
      {seq(4).map((i) => (
        <rect
          key={i}
          x={120 - i * 30}
          y={base + 4 + i * 18}
          width={480 + i * 60}
          height="18"
          rx="2"
          fill={i % 2 ? B : A}
          opacity={0.28 + i * 0.09}
        />
      ))}
      <path d="M 0 430 Q 180 418 360 428 Q 540 418 720 430 L 720 500 L 0 500 Z" fill={B} opacity="0.42" />
      {temples.map((t, i) => {
        const shoulder = base - 58 - t.h * 0.36;
        const top = base - 58 - t.h;
        return (
          <g key={i}>
            <rect x={t.x - t.w * 0.7} y={base - 12} width={t.w * 1.4} height="12" rx="2" fill={A} opacity="0.62" />
            <rect x={t.x - t.w / 2} y={shoulder} width={t.w} height={base - 12 - shoulder} fill={A} opacity="0.86" />
            <path d={`M ${t.x - t.w / 2 + 15} ${shoulder} L ${t.x - t.w / 2 + 15} ${shoulder + 26} Q ${t.x} ${shoulder - 8} ${t.x + t.w / 2 - 15} ${shoulder + 26} L ${t.x + t.w / 2 - 15} ${shoulder} Z`} fill={BG} opacity="0.72" />
            <path d={`M ${t.x - t.w * 0.56} ${shoulder} Q ${t.x - t.w * 0.34} ${top + t.h * 0.42} ${t.x} ${top} Q ${t.x + t.w * 0.34} ${top + t.h * 0.42} ${t.x + t.w * 0.56} ${shoulder} Z`} fill={A} opacity="0.92" />
            {seq(5).map((k) => {
              const frac = 0.12 + k * 0.17;
              const y = shoulder - (shoulder - top) * frac;
              const half = t.w * 0.5 * (1 - frac * 0.82);
              return <rect key={k} x={t.x - half} y={y} width={half * 2} height="3" fill={S} opacity="0.42" />;
            })}
            <ellipse cx={t.x} cy={top + 4} rx={t.w * 0.15} ry="5" fill={A} opacity="0.94" />
            <path d={`M ${t.x} ${top + 2} L ${t.x} ${top - 28}`} stroke={A} strokeWidth="3" />
            <circle cx={t.x} cy={top - 8} r="5" fill={B} />
            <path d={`M ${t.x} ${top - 28} l 18 6 l -18 6 Z`} fill={B} opacity="0.86" />
          </g>
        );
      })}
      <path d="M 300 430 Q 340 414 384 422 Q 428 412 468 430 L 448 452 L 322 452 Z" fill={A} opacity="0.9" />
      <rect x="352" y="392" width="38" height="30" rx="4" fill={B} opacity="0.75" />
      <path d="M 366 392 L 366 372" stroke={A} strokeWidth="3" />
      {seq(7).map((i) => {
        const cx = 130 + i * 76 + r() * 18;
        const cy = 448 + r() * 26;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="5" fill={B} opacity="0.9" />
            <circle cx={cx} cy={cy} r="11" fill="none" stroke={B} strokeWidth="1.5" opacity="0.45" />
          </g>
        );
      })}
      {seq(4).map((i) => (
        <path key={i} d={`M ${90 + i * 170} ${472 + (i % 2) * 8} q 34 -10 68 0`} fill="none" stroke={A} strokeWidth="2" opacity="0.32" />
      ))}
    </>
  );
}

function stupa(seed) {
  const r = makeRandom(seed);
  const flagY = [0, 50, -8, 50, -8, 50, -8, 50, 0];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={574} cy={108} r={40} fill={B} opacity="0.76" />
      <path d="M 20 100 L 200 150 L 360 92 L 520 150 L 700 100" fill="none" stroke={A} strokeWidth="2" opacity="0.55" />
      {seq(9).map((i) => (
        <path key={i} d={`M ${28 + i * 78} ${100 + flagY[i]} l 14 22 l 14 -22 Z`} fill={i % 3 === 0 ? B : i % 3 === 1 ? A : S} opacity="0.8" />
      ))}
      <rect x="154" y="394" width="412" height="54" fill={A} opacity="0.82" />
      <rect x="178" y="382" width="364" height="14" fill={B} opacity="0.7" />
      <path d="M 198 382 Q 198 262 360 248 Q 522 262 522 382 Z" fill={S} opacity="0.94" />
      <path d="M 198 382 Q 198 262 360 248 Q 522 262 522 382 Z" fill="none" stroke={A} strokeWidth="3" opacity="0.5" />
      <rect x="322" y="188" width="76" height="64" fill={A} opacity="0.88" />
      <path d="M 304 188 L 360 128 L 416 188 Z" fill={A} opacity="0.94" />
      {seq(4).map((i) => (
        <rect key={i} x="338" y={198 + i * 12} width="44" height="5" fill={B} opacity="0.8" />
      ))}
      <path d="M 360 128 L 360 70" stroke={A} strokeWidth="4" />
      <circle cx="360" cy="64" r="8" fill={B} />
      <path d="M 360 54 L 360 36 M 348 46 L 372 46" stroke={A} strokeWidth="3" />
      {seq(6).map((i) => (
        <path key={i} d={`M ${248 + i * 18} 374 L ${248 + i * 18} 398`} stroke={A} strokeWidth="3" opacity="0.5" />
      ))}
      <rect x="126" y="448" width="468" height="10" fill={A} opacity="0.5" />
      {seq(4).map((i) => (
        <circle key={i} cx={100 + r() * 520} cy={60 + r() * 34} r={2} fill={T} opacity="0.45" />
      ))}
    </>
  );
}

function dzong(seed) {
  const r = makeRandom(seed);
  const flagYs = [0, 34, -6, 34, -6, 34, -6, 34, 0];
  const windows = [
    { x: 236, y: 362 },
    { x: 298, y: 362 },
    { x: 422, y: 362 },
    { x: 484, y: 362 },
    { x: 236, y: 404 },
    { x: 484, y: 404 },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={576} cy={104} r={38} fill={B} opacity="0.75" />
      <path d="M 0 332 L 120 234 L 230 300 L 360 206 L 500 300 L 600 228 L 720 322 L 720 448 L 0 448 Z" fill={B} opacity="0.32" />
      <path d="M 24 108 L 196 152 L 360 112 L 524 152 L 696 108" fill="none" stroke={A} strokeWidth="2" opacity="0.5" />
      {seq(9).map((i) => (
        <path key={i} d={`M ${32 + i * 78} ${110 + flagYs[i]} l 22 6 l -22 8 Z`} fill={i % 3 === 0 ? B : i % 3 === 1 ? A : S} opacity="0.82" />
      ))}
      <path d="M 200 302 L 520 302 L 570 448 L 150 448 Z" fill={S} opacity="0.96" />
      <path d="M 200 302 L 520 302 L 530 348 L 190 348 Z" fill={A} opacity="0.92" />
      <rect x="190" y="348" width="340" height="6" fill={B} opacity="0.72" />
      <path d="M 160 302 L 210 258 L 510 258 L 560 302 Z" fill={A} opacity="0.95" />
      <path d="M 204 258 L 244 228 L 476 228 L 516 258 Z" fill={A} opacity="0.88" />
      <path d="M 244 228 L 266 212 L 454 212 L 476 228 Z" fill={B} opacity="0.62" />
      <rect x="320" y="166" width="80" height="58" fill={S} opacity="0.96" />
      <rect x="320" y="166" width="80" height="17" fill={A} opacity="0.92" />
      <path d="M 308 166 L 360 128 L 412 166 Z" fill={A} opacity="0.96" />
      <path d="M 320 166 L 360 140 L 400 166 Z" fill={B} opacity="0.42" />
      <path d="M 360 128 L 360 102" stroke={A} strokeWidth="4" />
      <circle cx="360" cy="98" r="6" fill={B} />
      {seq(3).map((k) => (
        <rect key={k} x="342" y={186 + k * 13} width="36" height="4" fill={B} opacity="0.7" />
      ))}
      {windows.map((w, i) => (
        <path key={i} d={`M ${w.x - 7} ${w.y} L ${w.x + 7} ${w.y} L ${w.x + 10} ${w.y + 24} L ${w.x - 10} ${w.y + 24} Z`} fill={A} opacity="0.42" />
      ))}
      <path d="M 336 448 L 336 414 Q 360 392 384 414 L 384 448 Z" fill={A} opacity="0.62" />
      <path d="M 348 448 L 348 420 Q 360 406 372 420 L 372 448 Z" fill={BG} opacity="0.62" />
      <rect x="132" y="448" width="456" height="12" rx="2" fill={A} opacity="0.58" />
      <rect x="150" y="460" width="420" height="6" fill={B} opacity="0.35" />
      {seq(3).map((i) => (
        <circle key={i} cx={100 + r() * 520} cy={60 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function burj(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={560} cy={112} r={46} fill={B} opacity="0.7" />
      <path d="M 0 430 Q 180 396 360 418 Q 540 392 720 430 L 720 500 L 0 500 Z" fill={A} opacity="0.26" />
      <path d="M 0 454 Q 200 430 360 446 Q 540 430 720 454 L 720 500 L 0 500 Z" fill={B} opacity="0.22" />
      <path d="M 318 438 L 330 230 L 346 168 L 360 74 L 374 168 L 390 230 L 402 438 Z" fill={A} opacity="0.9" />
      <path d="M 342 168 L 360 74 L 378 168 Z" fill={B} opacity="0.75" />
      <path d="M 360 74 L 360 30" stroke={A} strokeWidth="3" />
      {seq(7).map((i) => (
        <rect key={i} x={342 + (i % 2) * 10} y={200 + i * 32} width="26" height="12" fill={BG} opacity="0.55" />
      ))}
      <path d="M 240 438 L 248 310 L 266 260 L 284 310 L 292 438 Z" fill={B} opacity="0.62" />
      <path d="M 436 438 L 444 330 L 462 286 L 480 330 L 488 438 Z" fill={B} opacity="0.55" />
      <path d="M 520 438 L 526 372 L 542 340 L 558 372 L 564 438 Z" fill={A} opacity="0.55" />
      <rect x="160" y="438" width="400" height="10" fill={A} opacity="0.5" />
      <path d="M 96 476 Q 360 456 624 476" fill="none" stroke={B} strokeWidth="2" opacity="0.4" />
      {seq(5).map((i) => (
        <circle key={i} cx={80 + r() * 560} cy={56 + r() * 90} r={1.8} fill={T} opacity="0.5" />
      ))}
    </>
  );
}

function mudbrick(seed) {
  const r = makeRandom(seed);
  const towers = [
    { x: 96, w: 92, h: 190 },
    { x: 210, w: 112, h: 250 },
    { x: 344, w: 104, h: 210 },
    { x: 470, w: 124, h: 268 },
    { x: 614, w: 84, h: 176 },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={570} cy={112} r={44} fill={B} opacity="0.76" />
      {towers.map((t, i) => {
        const top = 438 - t.h;
        const wTop = t.w * 0.8;
        const inset = (t.w - wTop) / 2;
        const tone = i % 2 ? B : A;
        const rows = Math.floor(t.h / 62);
        return (
          <g key={i}>
            <path d={`M ${t.x} 438 L ${t.x + inset} ${top} L ${t.x + inset + wTop} ${top} L ${t.x + t.w} 438 Z`} fill={tone} opacity="0.84" />
            <rect x={t.x + inset - 4} y={top - 8} width={wTop + 8} height="10" rx="2" fill={tone} opacity="0.95" />
            <rect x={t.x - 2} y="422" width={t.w + 4} height="16" fill={A} opacity="0.5" />
            {seq(rows).map((row) => {
              const y = top + 36 + row * 58;
              const shrink = 1 - ((y - top) / t.h) * 0.16;
              return (
                <g key={row}>
                  {seq(3).map((col) => {
                    const wx = t.x + t.w * 0.5 + (col - 1) * (wTop * 0.27);
                    return (
                      <path key={col} d={`M ${wx - 7} ${y} L ${wx} ${y - 14 * shrink} L ${wx + 7} ${y} Z`} fill={BG} opacity="0.74" />
                    );
                  })}
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x="40" y="438" width="640" height="10" fill={A} opacity="0.5" />
      <path d="M 62 470 Q 360 452 658 470" fill="none" stroke={B} strokeWidth="2" opacity="0.35" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 540} cy={60 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function mosque(seed) {
  const r = makeRandom(seed);
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={568} cy={110} r={42} fill={B} opacity="0.76" />
      <path d="M 0 420 Q 180 404 360 414 Q 540 404 720 420 L 720 500 L 0 500 Z" fill={B} opacity="0.34" />
      <rect x="160" y="316" width="400" height="104" fill={A} opacity="0.9" />
      <path d="M 240 316 Q 240 228 360 212 Q 480 228 480 316 Z" fill={A} opacity="0.95" />
      <path d="M 286 316 Q 286 252 360 236 Q 434 252 434 316 Z" fill={B} opacity="0.62" />
      <path d="M 360 212 L 360 178" stroke={A} strokeWidth="4" />
      <circle cx="360" cy="174" r="6" fill={B} />
      <rect x="510" y="176" width="54" height="244" fill={A} opacity="0.94" />
      <path d="M 508 176 L 537 110 L 566 176 Z" fill={A} opacity="0.96" />
      <path d="M 537 110 L 537 84" stroke={A} strokeWidth="4" />
      <circle cx="537" cy="80" r="6" fill={B} />
      {seq(3).map((i) => (
        <rect key={i} x="522" y={200 + i * 56} width="30" height="40" fill={BG} opacity="0.5" />
      ))}
      {seq(5).map((i) => (
        <path key={i} d={`M ${188 + i * 68} 420 L ${188 + i * 68} 348 Q ${214 + i * 68} 316 ${240 + i * 68} 348 L ${240 + i * 68} 420 Z`} fill={BG} opacity="0.74" />
      ))}
      <rect x="150" y="420" width="420" height="10" fill={A} opacity="0.54" />
      <path d="M 90 456 Q 360 438 630 456" fill="none" stroke={S} strokeWidth="2" opacity="0.3" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={64 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function cedar(seed) {
  const r = makeRandom(seed);
  const trees = [200, 360, 530];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={566} cy={106} r={44} fill={B} opacity="0.78" />
      <path d="M 0 402 Q 160 388 360 398 Q 560 388 720 402 L 720 500 L 0 500 Z" fill={B} opacity="0.3" />
      {trees.map((x, i) => {
        const s = 1 - i * 0.16;
        return (
          <g key={i} transform={`translate(${x} 402) scale(${s})`}>
            <rect x="-16" y="-150" width="32" height="150" fill={A} opacity="0.85" />
            {[0, 1, 2, 3].map((k) => (
              <path
                key={k}
                d={`M ${-120 + k * 14} ${-120 - k * 52} Q 0 ${-150 - k * 52} ${120 - k * 14} ${-120 - k * 52} Q 60 ${-128 - k * 52} 0 ${-110 - k * 52} Q -60 ${-128 - k * 52} ${-120 + k * 14} ${-120 - k * 52} Z`}
                fill={k % 2 ? B : A}
                opacity="0.88"
              />
            ))}
          </g>
        );
      })}
      <path d="M 60 452 Q 360 434 660 452" fill="none" stroke={A} strokeWidth="2" opacity="0.4" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 540} cy={60 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function greatwall(seed) {
  const r = makeRandom(seed);
  const towers = [
    { x: 230, y: 300 },
    { x: 468, y: 274 },
    { x: 660, y: 292 },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={566} cy={112} r={46} fill={B} opacity="0.8" />
      <path d="M 0 380 L 130 250 L 240 330 L 360 210 L 500 328 L 610 244 L 720 358 L 720 500 L 0 500 Z" fill={B} opacity="0.34" />
      <path d="M 0 430 L 150 314 L 280 386 L 420 268 L 560 380 L 720 300 L 720 500 L 0 500 Z" fill={A} opacity="0.6" />
      <path d="M 0 414 Q 130 330 250 372 Q 370 300 480 356 Q 600 300 720 372" fill="none" stroke={S} strokeWidth="12" opacity="0.95" />
      <path d="M 0 402 Q 130 318 250 360 Q 370 288 480 344 Q 600 288 720 360" fill="none" stroke={A} strokeWidth="4" opacity="0.8" />
      {seq(13).map((i) => {
        const x = 20 + i * 56;
        const y = 400 - Math.sin(i * 0.55) * 36 - Math.sin(i * 0.23) * 10;
        return <rect key={i} x={x} y={y - 12} width="18" height="18" fill={S} opacity="0.95" />;
      })}
      {towers.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={t.y} width="58" height="74" fill={A} opacity="0.96" />
          <path d={`M ${t.x - 8} ${t.y} L ${t.x + 29} ${t.y - 26} L ${t.x + 66} ${t.y} Z`} fill={A} opacity="0.98" />
          <rect x={t.x + 16} y={t.y + 24} width="12" height="18" fill={BG} opacity="0.7" />
          <rect x={t.x + 34} y={t.y + 24} width="12" height="18" fill={BG} opacity="0.7" />
          {seq(3).map((k) => (
            <rect key={k} x={t.x + k * 22} y={t.y - 8} width="10" height="10" fill={A} opacity="0.95" />
          ))}
        </g>
      ))}
      <path d="M 40 474 Q 360 452 680 474" fill="none" stroke={S} strokeWidth="2" opacity="0.3" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={58 + r() * 42} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function bamboo(seed) {
  const r = makeRandom(seed);
  const stalks = [
    [120, 0.9, 0],
    [190, 1.1, 40],
    [260, 0.8, 10],
    [470, 1.05, 30],
    [550, 0.85, 0],
    [620, 1.0, 50],
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={566} cy={110} r={40} fill={B} opacity="0.75" />
      <path d="M 0 436 Q 180 420 360 430 Q 540 420 720 436 L 720 500 L 0 500 Z" fill={A} opacity="0.26" />
      {stalks.map(([x, s, off], i) => (
        <g key={i} transform={`translate(${x} 436) scale(${s})`}>
          <rect x="-7" y={-360 + off} width="14" height={360 - off} fill={i % 2 ? B : A} opacity="0.72" />
          {seq(7).map((k) => (
            <rect key={k} x="-10" y={-330 + off + k * 46} width="20" height="4" rx="2" fill={S} opacity="0.55" />
          ))}
          {seq(4).map((k) => (
            <path
              key={k}
              d={`M 7 ${-280 + k * 52} Q 50 ${-296 + k * 52} 64 ${-246 + k * 52} Q 34 ${-258 + k * 52} 7 ${-280 + k * 52} Z`}
              fill={k % 2 ? A : B}
              opacity="0.72"
            />
          ))}
        </g>
      ))}
      <rect x="292" y="344" width="136" height="86" fill={A} opacity="0.88" />
      <path d="M 272 344 Q 360 292 448 344 Z" fill={B} opacity="0.82" />
      <rect x="322" y="374" width="34" height="56" fill={BG} opacity="0.72" />
      <rect x="366" y="374" width="34" height="56" fill={BG} opacity="0.72" />
      <rect x="266" y="430" width="188" height="10" fill={A} opacity="0.6" />
      <path d="M 70 466 Q 360 448 650 466" fill="none" stroke={B} strokeWidth="2" opacity="0.35" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={58 + r() * 42} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function angkor(seed) {
  const r = makeRandom(seed);
  const towers = [
    { x: 180, w: 52, h: 150 },
    { x: 264, w: 56, h: 190 },
    { x: 360, w: 64, h: 236 },
    { x: 456, w: 56, h: 190 },
    { x: 540, w: 52, h: 150 },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={566} cy={112} r={44} fill={B} opacity="0.78" />
      <rect x="140" y="344" width="440" height="100" fill={A} opacity="0.88" />
      <rect x="120" y="392" width="480" height="52" fill={A} opacity="0.72" />
      {towers.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={444 - t.h} width={t.w} height={t.h} fill={A} opacity="0.92" />
          <path d={`M ${t.x - 8} ${444 - t.h} Q ${t.x + t.w / 2} ${444 - t.h - 34} ${t.x + t.w + 8} ${444 - t.h} Z`} fill={A} opacity="0.95" />
          <path d={`M ${t.x + t.w * 0.34} ${444 - t.h + 2} Q ${t.x + t.w / 2} ${444 - t.h - 18} ${t.x + t.w * 0.66} ${444 - t.h + 2} Z`} fill={B} opacity="0.7" />
          {seq(Math.floor(t.h / 44)).map((k) => (
            <rect key={k} x={t.x + t.w * 0.36} y={444 - t.h + 28 + k * 40} width={t.w * 0.28} height="18" fill={BG} opacity="0.62" />
          ))}
        </g>
      ))}
      {seq(5).map((i) => (
        <path key={i} d={`M ${200 + i * 64} 444 L ${200 + i * 64} 380 Q ${232 + i * 64} 344 ${264 + i * 64} 380 L ${264 + i * 64} 444 Z`} fill={BG} opacity="0.72" />
      ))}
      <path d="M 0 462 Q 180 450 360 458 Q 540 450 720 462" fill="none" stroke={B} strokeWidth="3" opacity="0.4" />
      {seq(4).map((i) => (
        <path key={i} d={`M ${110 + i * 150} 476 h 80`} stroke={B} strokeWidth="2" opacity="0.2" />
      ))}
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={58 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function registan(seed) {
  const r = makeRandom(seed);
  const portals = [
    { x: 88, w: 128, h: 190 },
    { x: 282, w: 156, h: 236 },
    { x: 500, w: 132, h: 196 },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={574} cy={108} r={42} fill={B} opacity="0.78" />
      <rect x="56" y="396" width="608" height="46" fill={A} opacity="0.72" />
      {portals.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={396 - p.h} width={p.w} height={p.h} fill={A} opacity="0.88" />
          <rect x={p.x - 8} y={396 - p.h - 14} width={p.w + 16} height="18" fill={A} opacity="0.94" />
          <path d={`M ${p.x + p.w * 0.2} 396 L ${p.x + p.w * 0.2} ${396 - p.h * 0.42} Q ${p.x + p.w / 2} ${396 - p.h * 0.86} ${p.x + p.w * 0.8} ${396 - p.h * 0.42} L ${p.x + p.w * 0.8} 396 Z`} fill={BG} opacity="0.76" />
          <path d={`M ${p.x + p.w * 0.28} 396 L ${p.x + p.w * 0.28} ${396 - p.h * 0.36} Q ${p.x + p.w / 2} ${396 - p.h * 0.72} ${p.x + p.w * 0.72} ${396 - p.h * 0.36} L ${p.x + p.w * 0.72} 396 Z`} fill={B} opacity="0.4" />
          {i === 1 && (
            <g>
              <path d={`M ${p.x + p.w * 0.22} ${396 - p.h} Q ${p.x + p.w / 2} ${396 - p.h - 94} ${p.x + p.w * 0.78} ${396 - p.h} Z`} fill={B} opacity="0.82" />
              <path d={`M ${p.x + p.w / 2} ${396 - p.h - 68} L ${p.x + p.w / 2} ${396 - p.h - 96}`} stroke={A} strokeWidth="4" />
              <circle cx={p.x + p.w / 2} cy={396 - p.h - 100} r="6" fill={B} />
            </g>
          )}
        </g>
      ))}
      {seq(11).map((i) => (
        <rect key={i} x={92 + i * 52} y="428" width="12" height="12" fill={i % 2 ? B : S} opacity="0.42" />
      ))}
      <rect x="36" y="442" width="648" height="10" fill={A} opacity="0.5" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={56 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function baobab(seed) {
  const r = makeRandom(seed);
  const trees = [
    { x: 190, s: 1 },
    { x: 360, s: 1.25 },
    { x: 540, s: 0.9 },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={566} cy={112} r={50} fill={B} opacity="0.8" />
      <path d="M 0 448 Q 180 430 360 440 Q 540 430 720 448 L 720 500 L 0 500 Z" fill={A} opacity="0.3" />
      {trees.map((t, i) => (
        <g key={i} transform={`translate(${t.x} 448) scale(${t.s})`}>
          <path d="M -30 0 Q -26 -80 -18 -168 Q -10 -230 0 -260 Q 10 -230 18 -168 Q 26 -80 30 0 Z" fill={A} opacity="0.88" />
          <path d="M -18 -150 Q -50 -178 -76 -214 M -12 -170 Q 0 -214 6 -248 M 16 -150 Q 44 -180 72 -208 M 0 -210 Q 24 -240 40 -250 M -10 -120 Q -40 -140 -64 -150" fill="none" stroke={A} strokeWidth="12" strokeLinecap="round" opacity="0.86" />
          {seq(3).map((k) => (
            <path key={k} d={`M ${-66 + k * 54} ${-204 - (k % 2) * 14} q 16 -14 32 0`} fill="none" stroke={B} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          ))}
        </g>
      ))}
      {seq(5).map((i) => (
        <path key={i} d={`M ${70 + i * 138} 474 q 26 -12 52 0`} fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      ))}
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={56 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

function balconies(seed) {
  const r = makeRandom(seed);
  const houses = [
    { x: 70, w: 130, h: 190, tone: A },
    { x: 210, w: 140, h: 230, tone: B },
    { x: 360, w: 150, h: 200, tone: A },
    { x: 520, w: 130, h: 240, tone: B },
  ];
  return (
    <>
      <Halo cx={360} cy={250} r={222} />
      <circle cx={568} cy={108} r={42} fill={B} opacity="0.76" />
      <path d="M 0 356 L 150 236 L 280 320 L 420 214 L 560 306 L 720 226 L 720 448 L 0 448 Z" fill={B} opacity="0.3" />
      {houses.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={448 - h.h} width={h.w} height={h.h} fill={h.tone} opacity="0.78" />
          <path d={`M ${h.x - 10} ${448 - h.h} L ${h.x + h.w * 0.25} ${448 - h.h - 34} L ${h.x + h.w * 0.75} ${448 - h.h - 34} L ${h.x + h.w + 10} ${448 - h.h} Z`} fill={A} opacity="0.9" />
          {seq(3).map((k) => (
            <g key={k}>
              <rect x={h.x + 18 + k * (h.w * 0.3)} y={448 - h.h + 26 + k * 52} width="18" height="24" fill={BG} opacity="0.55" />
              <rect x={h.x + 12} y={448 - h.h + 48 + k * 52} width={h.w - 24} height="10" fill={A} opacity="0.55" />
              {seq(5).map((b) => (
                <rect key={b} x={h.x + 18 + b * ((h.w - 36) / 5)} y={448 - h.h + 58 + k * 52} width="7" height="20" fill={A} opacity="0.5" />
              ))}
            </g>
          ))}
        </g>
      ))}
      <path d="M 360 330 L 360 288" stroke={A} strokeWidth="4" />
      <circle cx="360" cy="284" r="7" fill={B} />
      <rect x="0" y="448" width="720" height="10" fill={A} opacity="0.5" />
      {seq(4).map((i) => (
        <circle key={i} cx={90 + r() * 520} cy={58 + r() * 34} r={1.8} fill={T} opacity="0.4" />
      ))}
    </>
  );
}

const RENDERERS = {
  arches,
  peaks,
  skyline,
  grid,
  ruins,
  stars,
  stage,
  waves,
  palm,
  mesa,
  bloom,
  terraces,
  tiles,
  mosaic,
  canal,
  aurora,
  castle,
  spires,
  domes,
  columns,
  dunes,
  sails,
  acacia,
  pattern,
  torii,
  neon,
  hanok,
  pagoda,
  lanterns,
  coral,
  trees,
  tram,
  volcano,
  stilt,
  fjord,
  treasury,
  gopuram,
  gateway,
  ghats,
  stupa,
  dzong,
  burj,
  mudbrick,
  mosque,
  cedar,
  greatwall,
  bamboo,
  angkor,
  registan,
  baobab,
  balconies,
};

export default function Motif({ theme }) {
  const render = RENDERERS[theme.motif] || arches;
  const label = `${theme.name} motif: ${theme.motifLabel}`;
  return (
    <svg viewBox="0 0 720 520" role="img" aria-label={label}>
      <title>{label}</title>
      {render(theme.seed)}
    </svg>
  );
}
