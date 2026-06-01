const chordStringX = [20, 36, 52, 68, 84, 100];
const chordFretY = [72, 98, 124, 150];

function renderChordCard({
  x,
  y,
  name,
  accent,
  width = 120,
  height = 198,
  subtitle = "",
  stroke = "rgba(255,255,255,0.14)",
  positions = [],
  openStrings = [],
  mutedStrings = [],
  fretCount = 4
}) {
  const gridLeft = 10;
  const gridTop = 34;
  const gridWidth = width - 20;
  const gridHeight = 124;
  const stringGap = gridWidth / 5;
  const fretGap = gridHeight / fretCount;

  const stringLines = Array.from({ length: 6 }, (_, index) => {
    const lineX = gridLeft + index * stringGap;
    return `<line x1="${lineX}" y1="${gridTop}" x2="${lineX}" y2="${gridTop + gridHeight}" stroke="#f8fafc" stroke-opacity="${index === 0 ? "0.65" : "0.42"}" stroke-width="${index === 0 ? "3" : "2"}"/>`;
  }).join("");

  const fretLines = Array.from({ length: fretCount + 1 }, (_, index) => {
    const lineY = gridTop + index * fretGap;
    return `<line x1="${gridLeft}" y1="${lineY}" x2="${gridLeft + gridWidth}" y2="${lineY}" stroke="#f8fafc" stroke-opacity="${index === 0 ? "0.7" : "0.34"}" stroke-width="${index === 0 ? "3" : "2"}"/>`;
  }).join("");

  const stringLabels = Array.from({ length: 6 }, (_, index) => {
    const lineX = gridLeft + index * stringGap;
    return `<text x="${lineX}" y="24" text-anchor="middle" fill="#94a3b8" font-size="11">${6 - index}</text>`;
  }).join("");

  const openMarks = openStrings.map((stringNumber) => {
    const lineX = gridLeft + (6 - stringNumber) * stringGap;
    return `<circle cx="${lineX}" cy="18" r="6" fill="none" stroke="#f8fafc" stroke-width="2"/>`;
  }).join("");

  const mutedMarks = mutedStrings.map((stringNumber) => {
    const lineX = gridLeft + (6 - stringNumber) * stringGap;
    return `
      <line x1="${lineX - 5}" y1="13" x2="${lineX + 5}" y2="23" stroke="#fca5a5" stroke-width="2"/>
      <line x1="${lineX + 5}" y1="13" x2="${lineX - 5}" y2="23" stroke="#fca5a5" stroke-width="2"/>
    `;
  }).join("");

  const fingerDots = positions.map(({ string, fret, finger, fill = accent }) => {
    const lineX = gridLeft + (6 - string) * stringGap;
    const dotY = gridTop + (fret - 0.5) * fretGap;
    return `
      <circle cx="${lineX}" cy="${dotY}" r="9" fill="${fill}" stroke="#0e1320" stroke-width="2"/>
      <text x="${lineX}" y="${dotY + 4}" text-anchor="middle" fill="#0e1320" font-size="11" font-weight="700">${finger}</text>
    `;
  }).join("");

  return `
    <g transform="translate(${x} ${y})">
      <rect x="0" y="0" width="${width}" height="${height}" rx="20" fill="rgba(255,255,255,0.04)" stroke="${stroke}" stroke-width="2"/>
      <text x="${width / 2}" y="182" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">${name}</text>
      ${subtitle ? `<text x="${width / 2}" y="198" text-anchor="middle" fill="#94a3b8" font-size="11">${subtitle}</text>` : ""}
      ${stringLabels}
      ${openMarks}
      ${mutedMarks}
      ${stringLines}
      ${fretLines}
      ${fingerDots}
    </g>
  `;
}

const visualMap = {
  "guitar-map": (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="吉他结构示意图">
      <defs>
        <linearGradient id="guitarGlow" x1="0%" x2="100%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#f8fafc" stop-opacity="0.9" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <ellipse cx="170" cy="180" rx="80" ry="110" fill="rgba(255,255,255,0.04)" stroke="url(#guitarGlow)" stroke-width="2"/>
      <ellipse cx="240" cy="180" rx="66" ry="92" fill="rgba(255,255,255,0.04)" stroke="url(#guitarGlow)" stroke-width="2"/>
      <circle cx="212" cy="180" r="24" fill="none" stroke="#f8fafc" stroke-opacity="0.7" stroke-width="2"/>
      <rect x="245" y="151" width="178" height="58" rx="18" fill="rgba(255,255,255,0.03)" stroke="#f8fafc" stroke-opacity="0.24"/>
      <rect x="423" y="142" width="78" height="76" rx="18" fill="rgba(255,255,255,0.03)" stroke="${accent}" stroke-width="2"/>
      ${[160, 170, 180, 190, 200, 210].map((y) => `<line x1="255" y1="${y}" x2="500" y2="${y}" stroke="#f8fafc" stroke-opacity="0.55"/>`).join("")}
      ${[280, 310, 340, 370, 400, 430, 460].map((x) => `<line x1="${x}" y1="151" x2="${x}" y2="209" stroke="#f8fafc" stroke-opacity="0.18"/>`).join("")}
      <line x1="415" y1="104" x2="456" y2="142" stroke="${accent}" stroke-width="2"/>
      <line x1="268" y1="230" x2="340" y2="230" stroke="#f8fafc" stroke-opacity="0.35" stroke-dasharray="4 6"/>
      <text x="452" y="130" fill="#f8fafc" font-size="14">琴头 / 弦钮</text>
      <text x="286" y="245" fill="#f8fafc" font-size="14">指板 / 品丝</text>
      <text x="184" y="183" fill="#f8fafc" font-size="14">音孔</text>
      <text x="120" y="285" fill="#f8fafc" font-size="14">面板 / 琴体</text>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">结构识别</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">先知道手放在哪里，再谈按弦与看谱</text>
    </svg>
  `,
  posture: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="持琴姿势示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <rect x="90" y="260" width="160" height="18" rx="9" fill="rgba(255,255,255,0.12)"/>
      <rect x="118" y="196" width="22" height="64" rx="11" fill="#f8fafc"/>
      <rect x="200" y="196" width="22" height="64" rx="11" fill="#f8fafc"/>
      <circle cx="184" cy="120" r="28" fill="#f8fafc"/>
      <path d="M175 150 C150 188, 150 230, 176 260" fill="none" stroke="#f8fafc" stroke-width="20" stroke-linecap="round"/>
      <path d="M196 150 C225 182, 252 192, 282 196" fill="none" stroke="#f8fafc" stroke-width="16" stroke-linecap="round"/>
      <path d="M176 185 C223 190, 274 195, 320 188" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      <path d="M280 168 C340 150, 392 140, 442 130" fill="none" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
      <rect x="290" y="144" width="110" height="66" rx="28" fill="rgba(255,255,255,0.04)" stroke="${accent}" stroke-width="2"/>
      <line x1="432" y1="132" x2="470" y2="108" stroke="${accent}" stroke-width="2"/>
      <text x="474" y="106" fill="#f8fafc" font-size="14">肩膀放松</text>
      <line x1="324" y1="212" x2="378" y2="256" stroke="#f8fafc" stroke-opacity="0.4" stroke-dasharray="5 6"/>
      <text x="386" y="266" fill="#f8fafc" font-size="14">右手自然摆动</text>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">持琴与手部分工</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">自然、稳定、可持续，比姿势“好看”更重要</text>
    </svg>
  `,
  theory: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="乐理与拍子示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="42" fill="#f8fafc" font-size="22" font-weight="700">音名 · 唱名 · 4/4</text>
      <text x="40" y="70" fill="#94a3b8" font-size="14">用最少理论，解决最常遇到的实际问题</text>
      ${["C","D","E","F","G","A","B"].map((note, index) => `
        <g transform="translate(${52 + index * 68} 126)">
          <circle cx="24" cy="24" r="24" fill="${index % 2 ? "rgba(255,255,255,0.06)" : accent}" fill-opacity="${index % 2 ? "1" : "0.82"}"/>
          <text x="24" y="30" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="700">${note}</text>
        </g>
      `).join("")}
      <rect x="52" y="214" width="456" height="84" rx="20" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      ${[0,1,2,3].map((beat) => `
        <g transform="translate(${86 + beat * 110} 230)">
          <circle cx="26" cy="20" r="18" fill="${beat === 0 ? accent : "rgba(255,255,255,0.08)"}"/>
          <text x="26" y="26" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="700">${beat + 1}</text>
          <text x="26" y="58" text-anchor="middle" fill="#94a3b8" font-size="12">${beat === 0 ? "强拍" : "拍点"}</text>
        </g>
      `).join("")}
      <text x="390" y="258" fill="#f8fafc" font-size="30" font-weight="700">4/4</text>
      <text x="390" y="282" fill="#94a3b8" font-size="14">每小节四拍</text>
    </svg>
  `,
  tab: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="和弦图与六线谱示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="42" y="40" fill="#f8fafc" font-size="22" font-weight="700">和弦图 + 六线谱</text>
      <text x="42" y="68" fill="#94a3b8" font-size="14">读图能力建立起来，学习就不再只能依赖口传</text>
      ${renderChordCard({
        x: 56,
        y: 104,
        name: "C",
        accent,
        stroke: accent,
        positions: [
          { string: 5, fret: 3, finger: 3 },
          { string: 4, fret: 2, finger: 2, fill: "#f8fafc" },
          { string: 2, fret: 1, finger: 1, fill: "#f8fafc" }
        ],
        openStrings: [3, 1],
        mutedStrings: [6]
      })}
      <text x="96" y="120" fill="#94a3b8" font-size="12">和弦图（6 弦）</text>
      <rect x="248" y="104" width="260" height="190" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      ${[144, 164, 184, 204, 224, 244].map((y) => `<line x1="278" y1="${y}" x2="478" y2="${y}" stroke="#f8fafc" stroke-opacity="0.42"/>`).join("")}
      ${[0,1,2,3,4,5].map((index) => `<text x="${304 + index * 28}" y="${135 + (index % 2) * 8}" fill="${index % 2 ? accent : "#f8fafc"}" font-size="18" font-weight="700">${index % 3}</text>`).join("")}
      <text x="278" y="120" fill="#94a3b8" font-size="12">六线谱</text>
      <text x="360" y="316" fill="#94a3b8" font-size="14">数字表示品位，线表示弦</text>
    </svg>
  `,
  "open-chords": (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="开放和弦示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="38" y="40" fill="#f8fafc" font-size="22" font-weight="700">C · G · D · Em</text>
      <text x="38" y="68" fill="#94a3b8" font-size="14">6 根弦完整和弦图，圆点数字表示左手指法 1-4</text>
      ${renderChordCard({
        x: 34,
        y: 98,
        name: "C",
        accent,
        stroke: accent,
        positions: [
          { string: 5, fret: 3, finger: 3 },
          { string: 4, fret: 2, finger: 2, fill: "#f8fafc" },
          { string: 2, fret: 1, finger: 1, fill: "#f8fafc" }
        ],
        openStrings: [3, 1],
        mutedStrings: [6]
      })}
      ${renderChordCard({
        x: 166,
        y: 98,
        name: "G",
        accent,
        positions: [
          { string: 6, fret: 3, finger: 2 },
          { string: 5, fret: 2, finger: 1, fill: "#f8fafc" },
          { string: 2, fret: 3, finger: 3, fill: "#f8fafc" },
          { string: 1, fret: 3, finger: 4, fill: "#f8fafc" }
        ],
        openStrings: [4, 3]
      })}
      ${renderChordCard({
        x: 298,
        y: 98,
        name: "D",
        accent,
        positions: [
          { string: 3, fret: 2, finger: 1 },
          { string: 1, fret: 2, finger: 2, fill: "#f8fafc" },
          { string: 2, fret: 3, finger: 3, fill: "#f8fafc" }
        ],
        openStrings: [4],
        mutedStrings: [6, 5]
      })}
      ${renderChordCard({
        x: 430,
        y: 98,
        name: "Em",
        accent,
        positions: [
          { string: 5, fret: 2, finger: 2 },
          { string: 4, fret: 2, finger: 3, fill: "#f8fafc" }
        ],
        openStrings: [6, 3, 2, 1]
      })}
    </svg>
  `,
  "advanced-chords": (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="进阶开放和弦示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">Am · Dm · F</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">F 先用简化按法，圆点数字直接对应左手手指</text>
      ${renderChordCard({
        x: 46,
        y: 102,
        name: "Am",
        accent,
        stroke: "rgba(255,255,255,0.18)",
        subtitle: "开放和弦",
        positions: [
          { string: 4, fret: 2, finger: 2, fill: "#f8fafc" },
          { string: 3, fret: 2, finger: 3 },
          { string: 2, fret: 1, finger: 1, fill: "#f8fafc" }
        ],
        openStrings: [5, 1],
        mutedStrings: [6]
      })}
      ${renderChordCard({
        x: 220,
        y: 102,
        name: "Dm",
        accent,
        stroke: "rgba(255,255,255,0.18)",
        subtitle: "开放和弦",
        positions: [
          { string: 1, fret: 1, finger: 1, fill: "#f8fafc" },
          { string: 3, fret: 2, finger: 2 },
          { string: 2, fret: 3, finger: 3, fill: "#f8fafc" }
        ],
        openStrings: [4],
        mutedStrings: [6, 5]
      })}
      ${renderChordCard({
        x: 394,
        y: 102,
        name: "F",
        accent,
        stroke: accent,
        subtitle: "简化版 F",
        positions: [
          { string: 4, fret: 3, finger: 3, fill: "#f8fafc" },
          { string: 3, fret: 2, finger: 2 },
          { string: 2, fret: 1, finger: 1, fill: "#f8fafc" },
          { string: 1, fret: 1, finger: 1, fill: "#f8fafc" }
        ],
        mutedStrings: [6, 5]
      })}
    </svg>
  `,
  progression: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="和弦进行示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">1 - 5 - 6 - 4</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">把和弦看成回路，而不是孤立动作</text>
      ${["C","G","Am","F"].map((name, index) => `
        <g transform="translate(${64 + index * 118} 168)">
          <circle cx="40" cy="0" r="34" fill="${index === 0 ? accent : "rgba(255,255,255,0.08)"}"/>
          <text x="40" y="8" text-anchor="middle" fill="#f8fafc" font-size="22" font-weight="700">${name}</text>
          <text x="40" y="56" text-anchor="middle" fill="#94a3b8" font-size="12">${index + 1 === 1 ? "1" : index + 1 === 2 ? "5" : index + 1 === 3 ? "6" : "4"}</text>
        </g>
      `).join("")}
      <path d="M104 168 C132 126, 172 126, 222 168" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="8 10"/>
      <path d="M222 168 C250 212, 292 212, 340 168" fill="none" stroke="#f8fafc" stroke-opacity="0.4" stroke-width="3" stroke-dasharray="8 10"/>
      <path d="M340 168 C378 126, 420 126, 458 168" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="8 10"/>
      <path d="M458 206 C398 264, 166 264, 104 206" fill="none" stroke="#f8fafc" stroke-opacity="0.26" stroke-width="3" stroke-dasharray="8 10"/>
    </svg>
  `,
  switch: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="和弦转换与预按示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">预按与慢练</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">动作越小，路径越清楚，切换越稳定</text>
      ${renderChordCard({
        x: 70,
        y: 96,
        name: "C",
        accent,
        stroke: "rgba(255,255,255,0.16)",
        subtitle: "当前和弦",
        positions: [
          { string: 5, fret: 3, finger: 3 },
          { string: 4, fret: 2, finger: 2, fill: "#f8fafc" },
          { string: 2, fret: 1, finger: 1, fill: "#f8fafc" }
        ],
        openStrings: [3, 1],
        mutedStrings: [6]
      })}
      ${renderChordCard({
        x: 370,
        y: 96,
        name: "G",
        accent,
        stroke: accent,
        subtitle: "下一和弦",
        positions: [
          { string: 6, fret: 3, finger: 2 },
          { string: 5, fret: 2, finger: 1, fill: "#f8fafc" },
          { string: 2, fret: 3, finger: 3, fill: "#f8fafc" },
          { string: 1, fret: 3, finger: 4, fill: "#f8fafc" }
        ],
        openStrings: [4, 3]
      })}
      <path d="M244 184 C280 150, 300 150, 318 184" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <polygon points="314,170 318,184 304,182" fill="${accent}"/>
      <text x="244" y="154" fill="#94a3b8" font-size="14">先让共同手指找到目标位置</text>
      <text x="244" y="248" fill="#94a3b8" font-size="14">数字是手指编号：1 食指，2 中指，3 无名指，4 小指</text>
    </svg>
  `,
  fingerstyle: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="单弦拨奏示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">单弦拨奏</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">右手精度来自小动作和稳定支点</text>
      ${[124, 148, 172, 196, 220, 244].map((y) => `<line x1="90" y1="${y}" x2="490" y2="${y}" stroke="#f8fafc" stroke-opacity="0.48"/>`).join("")}
      <path d="M170 100 C220 150, 230 192, 230 240" fill="none" stroke="#f8fafc" stroke-width="18" stroke-linecap="round"/>
      <path d="M230 170 C270 160, 298 154, 328 152" fill="none" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="346" cy="148" r="12" fill="${accent}"/>
      <text x="366" y="154" fill="#f8fafc" font-size="14">触弦点</text>
      <text x="106" y="286" fill="#94a3b8" font-size="14">6</text>
      <text x="106" y="132" fill="#94a3b8" font-size="14">1</text>
    </svg>
  `,
  strum: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="基础扫弦示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">下扫 / 上扫</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">右手像钟摆一样持续摆动，再决定何时命中弦</text>
      ${[120, 144, 168, 192, 216, 240].map((y) => `<line x1="130" y1="${y}" x2="430" y2="${y}" stroke="#f8fafc" stroke-opacity="0.44"/>`).join("")}
      <path d="M210 96 C274 150, 310 210, 340 256" fill="none" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>
      <path d="M352 256 C320 212, 284 164, 240 116" fill="none" stroke="#f8fafc" stroke-opacity="0.8" stroke-width="8" stroke-linecap="round"/>
      <polygon points="336,246 344,260 328,258" fill="${accent}"/>
      <polygon points="246,120 238,106 254,108" fill="#f8fafc"/>
      <text x="362" y="262" fill="#f8fafc" font-size="14">下扫</text>
      <text x="214" y="100" fill="#f8fafc" font-size="14">上扫</text>
    </svg>
  `,
  metronome: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="节拍器示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">节拍器训练</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">先让身体跟上节拍，再让和弦与扫弦进入拍点</text>
      <path d="M190 268 L250 104 L310 268 Z" fill="rgba(255,255,255,0.06)" stroke="${accent}" stroke-width="2"/>
      <line x1="250" y1="126" x2="282" y2="228" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
      <circle cx="282" cy="228" r="10" fill="#f8fafc"/>
      ${[340, 382, 424, 466].map((x, index) => `<rect x="${x}" y="${202 - index * 24}" width="22" height="${74 + index * 24}" rx="10" fill="${index === 0 ? accent : "rgba(255,255,255,0.12)"}"/>`).join("")}
      <text x="190" y="300" fill="#94a3b8" font-size="14">60 BPM 起步</text>
    </svg>
  `,
  pattern: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="节奏型示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">万能节奏型</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">理解拍点落位，比死背口令更重要</text>
      ${["下","下上","上","下上"].map((label, index) => `
        <g transform="translate(${70 + index * 116} 136)">
          <rect x="0" y="0" width="92" height="116" rx="20" fill="${index % 2 ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.04)"}" stroke="${index === 1 ? accent : "rgba(255,255,255,0.12)"}" stroke-width="2"/>
          <text x="46" y="58" text-anchor="middle" fill="#f8fafc" font-size="26" font-weight="700">${label}</text>
          <text x="46" y="88" text-anchor="middle" fill="#94a3b8" font-size="12">${index + 1} 拍段</text>
        </g>
      `).join("")}
      <path d="M98 280 C172 300, 388 300, 462 280" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="6 10"/>
    </svg>
  `,
  melody: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="第一首歌示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">《小星星》</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">先完成一首完整的小曲，再慢慢追求更复杂</text>
      <path d="M88 230 C132 208, 174 164, 220 176 C258 186, 292 236, 332 210 C370 186, 406 130, 472 146" fill="none" stroke="${accent}" stroke-width="4"/>
      ${[[88,230],[160,184],[220,176],[304,220],[376,174],[472,146]].map(([x,y], index) => `
        <g transform="translate(${x} ${y})">
          <circle cx="0" cy="0" r="10" fill="${index % 2 ? "#f8fafc" : accent}"/>
          <rect x="8" y="-44" width="4" height="46" rx="2" fill="#f8fafc"/>
        </g>
      `).join("")}
    </svg>
  `,
  "song-verse": (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="歌曲段落示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">主歌 / 副歌</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">熟悉歌曲结构，伴奏才会有方向感</text>
      <rect x="70" y="112" width="180" height="152" rx="24" fill="rgba(255,255,255,0.04)" stroke="${accent}" stroke-width="2"/>
      <rect x="310" y="112" width="180" height="152" rx="24" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <text x="160" y="164" text-anchor="middle" fill="#f8fafc" font-size="24" font-weight="700">主歌</text>
      <text x="160" y="196" text-anchor="middle" fill="#94a3b8" font-size="14">铺陈、稳定、进入</text>
      <text x="400" y="164" text-anchor="middle" fill="#f8fafc" font-size="24" font-weight="700">副歌</text>
      <text x="400" y="196" text-anchor="middle" fill="#94a3b8" font-size="14">更满、更强、记忆点</text>
      <path d="M250 188 C276 188, 286 188, 310 188" fill="none" stroke="${accent}" stroke-width="4" stroke-dasharray="8 10"/>
    </svg>
  `,
  "pop-song": (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="流行歌曲模板示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">流行歌伴奏模板</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">和弦进行、节奏型、段落三者一起工作</text>
      ${["C","G","Am","F","C","G","Am","F"].map((name, index) => `
        <g transform="translate(${40 + index * 62} 126)">
          <rect x="0" y="0" width="50" height="72" rx="16" fill="${index % 4 === 0 ? accent : "rgba(255,255,255,0.06)"}"/>
          <text x="25" y="42" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">${name}</text>
        </g>
      `).join("")}
      <path d="M68 250 C170 290, 310 290, 486 250" fill="none" stroke="#f8fafc" stroke-opacity="0.26" stroke-width="3" stroke-dasharray="6 10"/>
      <text x="216" y="300" fill="#94a3b8" font-size="14">8 小节基础伴奏模板</text>
    </svg>
  `,
  chart: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="谱面筛选示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">谱面体检</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">先看和弦难度，再看调性和节奏说明</text>
      <rect x="80" y="96" width="190" height="212" rx="20" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <rect x="300" y="96" width="180" height="212" rx="20" fill="rgba(255,255,255,0.04)" stroke="${accent}" stroke-width="2"/>
      ${[128, 156, 184, 212, 240].map((y) => `<line x1="106" y1="${y}" x2="244" y2="${y}" stroke="#f8fafc" stroke-opacity="0.18"/>`).join("")}
      <text x="112" y="126" fill="#f8fafc" font-size="14">和弦是否超纲？</text>
      <text x="112" y="154" fill="#f8fafc" font-size="14">是否需要 Capo？</text>
      <text x="112" y="182" fill="#f8fafc" font-size="14">节奏说明清楚吗？</text>
      <text x="112" y="210" fill="#f8fafc" font-size="14">能否先做简化版？</text>
      <text x="334" y="144" fill="#f8fafc" font-size="18" font-weight="700">适配结果</text>
      <text x="334" y="182" fill="${accent}" font-size="16">当前可练</text>
      <text x="334" y="214" fill="#f8fafc" font-size="16">需要简化</text>
      <text x="334" y="246" fill="#94a3b8" font-size="16">暂时超纲</text>
    </svg>
  `,
  practice: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="练习计划示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">25 分钟练习闭环</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">热身 → 难点 → 慢循环 → 复盘</text>
      ${["热身","难点拆解","慢速循环","复盘"].map((name, index) => `
        <g transform="translate(${56 + index * 120} 132)">
          <rect x="0" y="0" width="96" height="120" rx="22" fill="${index === 1 ? accent : "rgba(255,255,255,0.06)"}" fill-opacity="${index === 1 ? "0.82" : "1"}"/>
          <text x="48" y="56" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">${name}</text>
          <text x="48" y="86" text-anchor="middle" fill="#cbd5e1" font-size="12">${index === 0 ? "5 分钟" : index === 1 ? "8 分钟" : index === 2 ? "7 分钟" : "5 分钟"}</text>
        </g>
      `).join("")}
      <path d="M152 192 C176 192, 186 192, 206 192" fill="none" stroke="#f8fafc" stroke-opacity="0.24" stroke-width="4" stroke-dasharray="8 10"/>
      <path d="M272 192 C296 192, 306 192, 326 192" fill="none" stroke="#f8fafc" stroke-opacity="0.24" stroke-width="4" stroke-dasharray="8 10"/>
      <path d="M392 192 C416 192, 426 192, 446 192" fill="none" stroke="#f8fafc" stroke-opacity="0.24" stroke-width="4" stroke-dasharray="8 10"/>
    </svg>
  `,
  capo: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="Capo 使用示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">Capo 与变调</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">保留熟悉和弦手型，同时把整体音高推上去</text>
      <rect x="74" y="146" width="404" height="68" rx="24" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
      ${[116, 156, 196, 236, 276, 316, 356, 396, 436].map((x) => `<line x1="${x}" y1="146" x2="${x}" y2="214" stroke="#f8fafc" stroke-opacity="0.18"/>`).join("")}
      ${[162, 172, 182, 192, 202, 212].map((y) => `<line x1="88" y1="${y}" x2="464" y2="${y}" stroke="#f8fafc" stroke-opacity="0.5"/>`).join("")}
      <rect x="194" y="136" width="18" height="88" rx="9" fill="${accent}"/>
      <rect x="170" y="126" width="70" height="18" rx="9" fill="${accent}" fill-opacity="0.75"/>
      <text x="176" y="120" fill="#f8fafc" font-size="14">Capo 夹位</text>
    </svg>
  `,
  resources: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="学习资源与社群示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">资源筛选与反馈</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">固定主线、少量优质资源、明确问题反馈</text>
      <rect x="72" y="120" width="118" height="148" rx="22" fill="rgba(255,255,255,0.04)" stroke="${accent}" stroke-width="2"/>
      <rect x="220" y="120" width="118" height="148" rx="22" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <rect x="368" y="120" width="118" height="148" rx="22" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <text x="131" y="190" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">主教程</text>
      <text x="279" y="190" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">曲库</text>
      <text x="427" y="190" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">社群</text>
      <circle cx="280" cy="94" r="10" fill="${accent}"/>
      <line x1="280" y1="104" x2="280" y2="120" stroke="${accent}" stroke-width="3"/>
    </svg>
  `,
  creative: (accent) => `
    <svg viewBox="0 0 560 360" role="img" aria-label="乐感与原创示意图">
      <rect x="0" y="0" width="560" height="360" rx="28" fill="#0e1320"/>
      <text x="40" y="40" fill="#f8fafc" font-size="22" font-weight="700">乐感与原创</text>
      <text x="40" y="68" fill="#94a3b8" font-size="14">从模仿开始做微小变化，表达就会慢慢出现</text>
      <path d="M66 242 C132 160, 190 160, 250 230 C316 300, 380 298, 476 144" fill="none" stroke="${accent}" stroke-width="4"/>
      ${[[80,240],[154,184],[250,230],[336,264],[476,144]].map(([x,y], index) => `
        <g transform="translate(${x} ${y})">
          <circle cx="0" cy="0" r="11" fill="${index % 2 ? "#f8fafc" : accent}"/>
          <rect x="8" y="-42" width="4" height="42" rx="2" fill="#f8fafc"/>
        </g>
      `).join("")}
      <rect x="356" y="206" width="130" height="74" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <text x="372" y="234" fill="#f8fafc" font-size="14">尝试改变：</text>
      <text x="372" y="256" fill="#94a3b8" font-size="13">节奏、顺序、和弦感觉</text>
    </svg>
  `
};

export default visualMap;
