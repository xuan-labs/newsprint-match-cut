import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import "@fontsource/noto-serif-sc/700.css";
import "@fontsource/noto-sans-sc/400.css";

// Excerpts are re-typeset. Illustrations and the explanatory copy are original.
const issues = [
  [
    0,
    "人民网",
    "AI 观察",
    "成 AI 新赛道？",
    "#f6f1e3",
    "#c12d20",
    "#172535",
    "AI REVIEW",
  ],
  [
    16,
    "界面新闻",
    "",
    "成了具身智能的新风口",
    "#ebece6",
    "#005c74",
    "#111e1f",
    "ROBOTICS",
  ],
  [
    30,
    "36氪",
    "清华系“盯上”",
    "",
    "#eee9df",
    "#183aa2",
    "#111726",
    "FRONTIERS",
  ],
  [
    41,
    "21世纪经济报道",
    "机器人数据困局待解",
    "走俏",
    "#f9ddc7",
    "#9e3028",
    "#391e16",
    "ECONOMY",
  ],
  [
    51,
    "科创板日报",
    "独家！百度将披露",
    "研发进展，或先用于自动驾驶",
    "#fbfaf3",
    "#2f6552",
    "#132222",
    "MOBILITY",
  ],
  [
    60,
    "科技日报",
    "",
    "AI 通向物理现实的钥匙",
    "#e4e4dd",
    "#b72c11",
    "#20262a",
    "SCIENCE",
  ],
  [
    68,
    "36氪",
    "越来越火的",
    "到底是个啥？",
    "#f0e8d3",
    "#182b82",
    "#1a2036",
    "TECHNOLOGY",
  ],
  [
    75,
    "Seed",
    "SeedWorld",
    "发布",
    "#f8f6ee",
    "#163e67",
    "#152630",
    "RESEARCH",
  ],
] as const;
const serif = '"Noto Serif SC",serif',
  sans = '"Noto Sans SC",sans-serif';
const para = [
  "从有限的观测中推断外部环境的状态，是理解变化的第一步。画面只记录了这个时刻从一个角度看见的内容。换一个视角，物体之间的空间关系能否保持一致？",
  "当我们改变一个动作，下一刻会发生什么？从同一个起点出发，沿着不同的路径推演，可以比较行动带来的结果。判断预测的质量还要回到实际观测。",
  "在连续的交互中，新的观测会不断进入系统。已经移走的物体、视野之外的空间、前一次行动留下的变化，都会影响后面的判断。",
];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const progress = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// An original physics illustration for each page. No raster textures or external assets.
const Plate = ({ i }: { i: number }) => {
  const [, , , , paper, accent, ink] = issues[i];
  const dark = i % 3 !== 0;
  const fg = dark ? paper : ink;
  const bg = dark ? accent : paper;
  return (
    <svg
      width={936}
      height={344}
      viewBox="0 0 936 344"
      style={{
        position: "absolute",
        left: 72,
        top: 310,
        background: bg,
        borderBlock: "2px solid " + ink,
      }}
    >
      <defs>
        <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.55" fill={fg} />
        </pattern>
        <radialGradient id="ball" cx="30%" cy="24%" r="84%">
          <stop stopColor={paper} />
          <stop offset=".48" stopColor={dark ? "#c5c2ae" : accent} />
          <stop offset="1" stopColor={ink} />
        </radialGradient>
      </defs>
      <path
        d="M0 172H936 M468 0V344"
        stroke={fg}
        opacity=".48"
        strokeDasharray="4 7"
      />
      <g
        transform={
          "translate(" +
          (i % 2 ? 330 : 534) +
          " 170) rotate(" +
          (-20 + i * 6) +
          ")"
        }
        fill="none"
        stroke={dark ? fg : accent}
      >
        {i % 3 === 0 ? (
          <>
            {range(29).map((j) => (
              <ellipse
                key={j}
                ry={139}
                rx={Math.abs(14 - j) * 10}
                strokeWidth={2}
              />
            ))}
            {range(14).map((j) => (
              <ellipse
                key={j}
                rx={Math.sqrt(140 ** 2 - (j * 20 - 130) ** 2)}
                ry={14}
                cy={j * 20 - 130}
                strokeWidth={1.1}
              />
            ))}
            <ellipse rx={328} ry={45} stroke={fg} strokeWidth={3} />
            <circle cx={-283} cy={23} r={25} fill={fg} />
          </>
        ) : i % 3 === 1 ? (
          <>
            {range(24).map((j) => (
              <ellipse
                key={j}
                cx={-110 + 10 * j}
                rx={72 + j * 2}
                ry={144 - j}
                strokeWidth={2}
                transform={"rotate(" + j * 3 + ")"}
              />
            ))}
            <circle cx={174} cy={0} r={74} fill="url(#ball)" />
            <circle cx={174} cy={0} r={74} fill="url(#dots)" opacity=".5" />
          </>
        ) : (
          <>
            {range(31).map((j) => (
              <path
                key={j}
                d={
                  "M-650 " +
                  (188 - j * 6) +
                  " Q-170 " +
                  (-448 + j * 20) +
                  " 85 0 T700 " +
                  (46 - j * 6)
                }
                strokeWidth="2"
              />
            ))}
            <circle r="103" fill="url(#ball)" />
            <circle r="103" fill="url(#dots)" opacity=".45" />
          </>
        )}
      </g>
      <g fill={fg} fontFamily="Inter" fontSize="17" letterSpacing={2}>
        <text x="22" y="36">
          FIG. 0{i + 1}
        </text>
        <text x="716" y="320">
          STATE / ACTION
        </text>
      </g>
    </svg>
  );
};

export const World = () => {
  const f = useCurrentFrame();
  const i = issues.filter((v) => v[0] <= f).length - 1;
  const [start, mast, prefix, suffix, paper, accent, ink, section] = issues[i];
  const exit = progress(f, 81, 94) ** 2;
  const rule = "2px solid " + ink;

  const band = i === 2 || i === 5;
  const title = (s: string, t: number) => (
    <div
      style={{
        position: "absolute",
        left: 38,
        top: t,
        width: 1004,
        textAlign: "center",
        fontSize: Math.min(78, 934 / Math.max(s.length, 1)),
        fontFamily: serif,
        letterSpacing: 1,
        lineHeight: 1.2,
      }}
    >
      {s}
    </div>
  );
  return (
    <AbsoluteFill
      style={{
        fontFamily: sans,
        color: ink,
        background: paper,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 1 - exit * 0.91,
          transform:
            "scale(" +
            (1 + 0.024 * progress(f, start, start + 17)) +
            ") rotate(" +
            [-0.65, 1, -1.25, 0.42, -1.2, 1.3, -0.52, 0][i] +
            "deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 50,
            left: 72,
            width: 936,
            display: "flex",
            justifyContent: "space-between",
            borderBottom: rule,
            fontFamily: "Inter",
            fontSize: 21,
            letterSpacing: 3,
            paddingBottom: 10,
          }}
        >
          <span>THE INTELLIGENCE REVIEW</span>
          <span>TECHNOLOGY　/　0{i + 1}</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 106,
            width: 936,
            left: 72,
            height: 132,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            background: band ? accent : "transparent",
            color: band ? paper : accent,
            fontFamily: i === 1 || i === 6 ? sans : serif,
            fontSize: Math.min(96, 492 / mast.length),
            letterSpacing: -1,
            borderBottom: "7px solid " + accent,
          }}
        >
          <div style={{ paddingInline: band ? 20 : 0 }}>{mast}</div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 251,
            left: 72,
            width: 936,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 23,
            letterSpacing: 3,
          }}
        >
          <span>科技　/　{section}</span>
          <span>标题摘录　·　版式重排</span>
        </div>
        <Plate i={i} />
        {title(prefix || section, 698)}
        {title(suffix || "技术与产业观察", 1036)}
        <div
          style={{
            position: "absolute",
            top: 1186,
            width: 936,
            left: 72,
            borderBlock: rule,
            paddingBlock: 14,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 3,
            color: accent,
          }}
        >
          <span>
            原理笔记　/　
            {
              [
                "观测",
                "状态",
                "动作",
                "动力学",
                "推演",
                "预测",
                "交互",
                "环境",
              ][i]
            }
          </span>
          <span>RESEARCH NOTES　0{i + 1}</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 1284,
            left: 72,
            width: 936,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 29,
            textAlign: "justify",
            lineHeight: 1.57,
          }}
        >
          {[0, 1, 2].map((j) => (
            <div key={j} style={{ width: 285 }}>
              <span
                style={{
                  float: "left",
                  paddingRight: 5,
                  fontFamily: serif,
                  color: accent,
                  fontSize: 78,
                  lineHeight: 1.12,
                }}
              >
                {para[(j + i) % 3][0]}
              </span>
              {para[(j + i) % 3].slice(1)}
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            top: 1780,
            left: 72,
            width: 936,
            borderTop: rule,
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Inter",
            fontSize: 22,
            letterSpacing: 3,
          }}
        >
          <span>THE INTELLIGENCE REVIEW</span>
          <span>
            {section}　 /　0{i + 1}
          </span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center,transparent 20%,#4e2d0a24 103%),repeating-linear-gradient(1deg,#34220b05 0px,transparent 3px)",
        }}
      />
      <AbsoluteFill
        style={{
          transform: "scale(" + (1 + 0.13 * exit) + ")",
          transformOrigin: "540px 910px",
        }}
      >
        <svg width="1080" height="1920" style={{ position: "absolute" }}>
          <defs>
            <clipPath id="reveal">
              <rect
                x="213"
                y="805"
                width={670 * progress(f, -2, 10)}
                height="225"
              />
            </clipPath>
          </defs>
          <g clipPath="url(#reveal)" fill="#ffda25">
            <path d="M229 837L681 829L831 832L845 980L607 976L248 990L235 951Z" />
            <path d="M241 830L841 825L853 968L231 986Z" opacity=".61" />
          </g>
          <text
            x="540"
            y="959"
            textAnchor="middle"
            letterSpacing="4"
            fontFamily={serif}
            fontSize="137"
            fontWeight={700}
            fill="#141717"
          >
            世界模型
          </text>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
