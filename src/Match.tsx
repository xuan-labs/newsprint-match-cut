import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { editions, stories, Story } from "./editions";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/unifrakturmaguntia/latin-400.css";
import "@fontsource/source-serif-4/latin-400.css";
import "@fontsource/source-serif-4/latin-400-italic.css";
import "@fontsource/source-serif-4/latin-600.css";
import "@fontsource/source-serif-4/latin-700.css";
import "@fontsource/source-serif-4/latin-800.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-800.css";

const smooth = (p: number) => p * p * (3 - 2 * p);
const at = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
const sans = "Inter,Arial,sans-serif",
  serif = '"Source Serif 4",serif';
const flex: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};
const lane: React.CSSProperties = {
  position: "absolute",
  width: 760,
  left: 260,
  fontFamily: sans,
};
const tickers = [
  "S&P 500    6,912.40",
  "NASDAQ    23,418.77",
  "DJIA    47,215.60",
  "US 10Y    4.21%",
  "EUR/USD    1.0922",
];
const samples = [
  "The software can review an order, check a delivery date and ask a person to step in when something changes. At first, the work was limited to a handful of small teams.",
  "A second group kept its usual process and recorded the time it took to finish each task. What mattered to managers was the number of cases they had to reopen.",
  "Technology teams have spent months rebuilding the tools that connect offices to the warehouse. The harder question is how the next decision should be checked.",
  "Executives are now testing the same approach in several regions. Running the system at a single desk is different from putting it in charge of an entire queue.",
  "One early test involved comparing invoices with purchase orders. The company asked staff to review every change, then tracked which decisions took the longest.",
];
const Banner = ({ type }: { type: number }) => {
  const [mast, , accent] = editions[type];
  const wide = [2, 4, 5].includes(type);
  return (
    <div
      style={{
        position: "absolute",
        width: "100%",
        top: 0,
        fontFamily: sans,
        opacity: 0.55,
        filter: "blur(1px)",
      }}
    >
      <div
        style={{
          background: type === 2 ? "#121212" : "transparent",
          color: type === 2 ? "white" : "#312a26",
          borderTop: type === 4 ? "4px solid #dd1421" : "0",
        }}
      >
        <div
          style={{
            width: 760,
            margin: "auto",
            height: wide ? (type === 2 ? 42 : 62) : 32,
            paddingTop: wide ? 0 : 16,
            fontSize: 10,
            ...flex,
          }}
        >
          {wide ? (
            <div
              style={{
                fontWeight: 800,
                fontSize: type === 2 ? 19 : 16,
                color: type === 4 ? "white" : "inherit",
                background: type === 4 ? accent : "",
                padding: type === 4 ? "5px 9px" : 0,
                fontFamily: type === 4 ? serif : sans,
                whiteSpace: "pre-line",
                lineHeight: 0.91,
                letterSpacing: type === 5 ? 1 : -0.65,
              }}
            >
              {type === 4 ? (
                "The\nEconomist"
              ) : (
                <>
                  {type === 5 ? (
                    <span style={{ color: accent }}>◉ </span>
                  ) : null}
                  {mast}
                </>
              )}
            </div>
          ) : (
            <span>
              {type === 1
                ? "U.S.　INTERNATIONAL　CANADA　ESPAÑOL"
                : type === 3
                  ? "English Edition　 /　Print Edition　 /　Video　 /　Audio"
                  : "☰ Menu　　 Search"}
            </span>
          )}
          {wide ? (
            <div style={{ fontSize: 10 }}>
              Markets　　 Economics　　 Industries　　 Tech　　 AI　　
              Politics　　 Wealth　　 Pursuits　　 Opinion
            </div>
          ) : null}
          <span>
            Sign in　
            <b
              style={{
                background:
                  type === 2 ? "#6651bf" : type === 1 ? "#59779a" : accent,
                color: "white",
                padding: "5px 10px",
              }}
            >
              Subscribe
            </b>
          </span>
        </div>
      </div>
      {!wide ? (
        <div
          style={{
            ...lane,
            textAlign: "center",
            top: type === 0 ? 22 : 34,
            fontWeight: type === 3 ? 800 : 400,
            fontSize: [33, 45, 0, 37][type],
            letterSpacing: type === 0 ? 1.1 : 0,
            fontFamily:
              type === 1
                ? '"UnifrakturMaguntia"'
                : type === 0
                  ? '"Playfair Display"'
                  : serif,
            transform: "scaleX(.94)",
          }}
        >
          {mast}
        </div>
      ) : null}
      <div
        style={{
          ...lane,
          top: wide ? 47 : type === 0 ? 78 : 93,
          textAlign: "center",
          fontSize: 10,
        }}
      >
        {!wide && (
          <div
            style={{
              borderTop: "1px solid",
              borderBottom: "1px solid #877e76",
              padding: "7px 0",
            }}
          >
            Home　　 World　　 U.S.　　 Companies　　 Tech　　 Markets　　
            Climate　　 Opinion　　 Lex　　 Work & Careers　　 Life & Arts　　
            HTSI
          </div>
        )}
        {type !== 4 && type !== 1 ? (
          <div style={{ display: "flex", marginTop: 6, fontSize: 9, gap: 23 }}>
            {tickers.map((v, i) => (
              <div key={v}>
                {v}　
                <span style={{ color: i === 3 ? "#a73b32" : "#206447" }}>
                  {i === 3 ? "▼ 0.21%" : "▲ 0.46%"}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <div
        style={{
          ...lane,
          top: wide ? 140 : 176,
          textAlign: "center",
          fontSize: 8,
          color: "#5b554f",
          letterSpacing: 1,
        }}
      >
        ADVERTISEMENT
        <div
          style={{
            margin: "5px auto",
            width: 646,
            height: 59,
            background: "#6661",
            display: "grid",
            placeItems: "center",
            fontSize: 11,
            letterSpacing: 0,
          }}
        >
          <span>
            <b>Cloud Summit 2027</b>　　 Build, deploy and govern enterprise
            automation at scale　　　 Register
          </span>
        </div>
      </div>
    </div>
  );
};
const Article = ({ story, idx }: { story: Story; idx: number }) => {
  const [, type, , , , , desk, beat, deck] = story;
  const [, , accent] = editions[type];
  const news = type === 1;
  const ital = type === 3 || type === 4;
  return (
    <>
      <Banner type={type} />
      <div
        style={{
          ...lane,
          top: 300,
          ...flex,
          height: 20,
          fontSize: 10,
          color: "#4e4540",
        }}
      >
        <div>
          <b
            style={{
              fontSize: type === 0 ? 13 : 10,
              letterSpacing: ".35px",
              color: accent,
            }}
          >
            {desk}
          </b>
          　 {beat}　{" "}
          {type === 0 ? (
            <span
              style={{ border: "1px solid", fontSize: 8, padding: "2px 5px" }}
            >
              + Add to myFT
            </span>
          ) : type === 2 ? (
            <span style={{ background: "#171717", color: "white", padding: 3 }}>
              NEWSLETTER
            </span>
          ) : null}
        </div>
        <span style={{ fontSize: 10 }}>◉　Listen to this article　5:12</span>
      </div>
      <div
        style={{
          ...lane,
          top: 401,
          fontSize: type === 2 ? 16 : 17.5,
          lineHeight: "23px",
          width: news ? 760 : 677,
          letterSpacing: -0.16,
          fontFamily: type === 2 || type === 5 ? sans : serif,
          fontStyle: ital ? "italic" : "normal",
          textAlign: news ? "center" : "left",
          color: "#51473e",
        }}
      >
        {deck}
      </div>
      <div
        style={{
          ...lane,
          ...flex,
          top: 456,
          paddingBottom: 9,
          fontSize: 10,
          borderBottom: "1px solid #84776880",
          opacity: 0.68,
        }}
      >
        <span>
          <b>
            {
              [
                "By Sarah Jenkins and David Chen in New York",
                "By Rachel Monroe and Thomas Whitfield",
                "By Jordan Blake",
                "By Jonathan Reyes",
                "Business  |  Weekly edition",
                "By Elena Fischer and Kenji Watanabe",
              ][type]
            }
          </b>
          　 Updated 2 hours ago　·　4 min read
        </span>
        <span>Share　　 Save　　 Gift</span>
      </div>
      <div
        style={{
          ...lane,
          top: 495,
          display: "grid",
          gap: 35,
          gridTemplateColumns: "242px 245px 1fr",
          fontFamily: serif,
          fontSize: 14,
          lineHeight: "19px",
          filter: "blur(.93px)",
          opacity: 0.62,
          maskImage: "linear-gradient(black, #000a 48%, transparent 94%)",
        }}
      >
        {[0, 1].map((k) => (
          <div key={k}>
            {type === 3 && k === 0 ? (
              <span
                style={{
                  float: "left",
                  fontSize: 42,
                  fontWeight: 700,
                  lineHeight: "35px",
                }}
              >
                {samples[idx % 5][0]}
              </span>
            ) : null}
            {samples[(idx + k) % 5].slice(type === 3 && k === 0 ? 1 : 0)}
            <p>{samples[(idx + k + 2) % 5]}</p>
          </div>
        ))}
        <div
          style={{
            borderTop: "2px solid " + accent,
            fontFamily: sans,
            fontSize: 10,
          }}
        >
          <strong>MARKETS DATA</strong>
          {tickers.map((tx, j) => (
            <div
              key={j}
              style={{
                ...flex,
                borderBottom: "1px solid #0001",
                padding: "3px 0",
              }}
            >
              {tx}
              <span style={{ color: j === 3 ? "#a73b32" : "#206447" }}>
                {j === 3 ? "−0.22%" : "+0.46%"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
export const Marker = ({ progress }: { progress: number }) => (
  <g style={{ clipPath: "inset(0 " + (100 - 100 * progress) + "% 0 0)" }}>
    <path
      fill="#ffe311"
      d="M542 339 L634 337 706 334 744 336 745 341 739 383 682 385 633 384 536 388 536 364Z"
    />
    <path
      fill="#ffec29"
      opacity=".58"
      d="M538 348 L742 337 740 352 536 363Z M536 380 L739 372 737 384 536 387Z"
    />
  </g>
);
export const Match = ({ keyword }: { keyword: string }) => {
  const f = useCurrentFrame();
  let idx = 0;
  for (let i = 1; i < stories.length; i++) if (f >= stories[i][0]) idx = i;
  const story = stories[idx];
  const [start, type, before, after, x1, x2] = story;
  const [, bg, , family, weight, size, base] = editions[type];
  const zoom = 1 - 0.052 * Math.pow(1 - at(f, 0, 44), 3);
  const exit = smooth(at(f, 145, 155));
  const p = 1 + 0.16 * exit;
  const light = at(f, 12, 25);
  const ink = light * light * (3 - 2 * light);
  const props = {
    fontSize: size,
    fontWeight: weight,
    fontFamily: family,
    fill: "#161310",
    letterSpacing: -0.8,
  };
  const dy = idx === 0 ? 0 : 3 * (1 - smooth(at(f, start, start + 3)));
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: bg }}>
      <AbsoluteFill style={{ transform: "scale(" + zoom + ")" }}>
        <AbsoluteFill
          style={{
            opacity: 1 - 0.956 * exit,
            filter: "blur(" + exit * 3.6 + "px)",
            transform: "translateY(" + dy + "px)",
          }}
        >
          <Article story={story} idx={idx} />
          <svg
            width="1280"
            height="720"
            style={{ position: "absolute", inset: 0 }}
            {...props}
          >
            <text
              x={x1}
              y={base}
              textLength={533 - x1}
              lengthAdjust="spacingAndGlyphs"
            >
              {before}
            </text>
            <text
              x={after.startsWith(".") ? 738 : 748}
              y={base}
              textLength={x2 - (after.startsWith(".") ? 738 : 748)}
              lengthAdjust="spacingAndGlyphs"
            >
              {after}
            </text>
          </svg>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at center,transparent 30%,rgba(29,23,15,.14) 109%)",
            opacity: exit,
          }}
        />
        <svg
          width="1280"
          height="720"
          style={{
            position: "absolute",
            inset: 0,
            transform: "scale(" + p + ")",
            filter: exit ? "drop-shadow(0 8px 12px #503a1524)" : "none",
          }}
          {...props}
        >
          <Marker progress={ink} />
          <text
            x="640"
            y={base}
            textAnchor="middle"
            textLength="192"
            lengthAdjust="spacingAndGlyphs"
          >
            {keyword}
          </text>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
