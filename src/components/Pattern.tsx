import { value, type Palette } from "../lib/palettes";

type Paint = {
  ink: string;
  paper: string;
  accent: string;
  detail: string;
  light: string;
};

function Stars({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      d="M0-10 Q1-1 8 0 Q1 1 0 10 Q-1 1-8 0 Q-1-1 0-10"
    />
  );
}

function Coffee({ ink, paper, accent, detail, light }: Paint) {
  return (
    <>
      <circle cx="344" cy="117" r="101" fill={detail} opacity=".12" />
      <g fill={light}>
        <Stars x={217} y={72} />
        <Stars x={450} y={58} size={1.2} />
        <Stars x={259} y={45} size={0.6} />
      </g>
      <path
        d="M0 175Q90 129 204 161T480 143V200H0Z"
        fill={detail}
        opacity=".25"
      />
      <ellipse cx="335" cy="170" rx="101" ry="9" fill={accent} />
      <path
        d="M392 113C452 88 441 153 386 147"
        fill="none"
        stroke={detail}
        strokeWidth="10"
      />
      <ellipse
        cx="335"
        cy="108"
        rx="67"
        ry="13"
        fill={paper}
        stroke={detail}
        strokeWidth="5"
      />
      <path
        d="M291 109 Q284 93 292 76L294 47Q296 40 318 61Q335 55 353 61Q376 39 377 49L379 77Q387 92 378 109Z"
        fill={ink}
      />
      <path d="M298 70L299 53L312 63ZM359 63L372 53L373 70Z" fill={light} />
      <g fill="none" stroke={paper} strokeWidth="3" strokeLinecap="round">
        <path d="M309 85q5 7 11 0m31 0q5 7 11 0M327 93q5 6 8 0q3 6 8 0" />
        <path d="M298 94l-19-4m19 9-16 3m91-8 19-4m-19 9 16 3" />
      </g>
      <path d="M335 93l-4-4h8Z" fill={paper} />
      <path
        d="M267 107Q335 130 403 107Q395 156 363 169H306Q274 155 267 107Z"
        fill={detail}
      />
      <path
        d="M268 112Q284 148 340 169H306Q274 155 268 112Z"
        fill={accent}
        opacity=".55"
      />
      <g fill={ink}>
        <rect x="301" y="103" width="17" height="21" rx="8" />
        <rect x="352" y="103" width="17" height="21" rx="8" />
      </g>
      <path
        d="M335 153C303 135 331 126 335 138C343 125 364 137 335 153"
        fill={paper}
      />
      <g
        fill="none"
        stroke={ink}
        strokeLinecap="round"
        strokeWidth="3"
        opacity=".55"
      >
        <path d="M247 107C223 84 262 82 244 58M417 79C399 61 434 55 417 36" />
      </g>
    </>
  );
}

function Pines({ paper, accent, detail, light }: Paint) {
  return (
    <>
      <circle cx="352" cy="67" r="35" fill={light} opacity=".8" />
      <path
        d="M0 135L145 100L210 123L307 69L363 98L440 48L480 63V200H0Z"
        fill={detail}
        opacity=".23"
      />
      <path
        d="M0 165Q115 90 245 132T480 96V200H0Z"
        fill={accent}
        opacity=".2"
      />
      {[0, 1, 2].map((layer) => (
        <g
          key={layer}
          fill={layer === 1 ? detail : accent}
          opacity={[0.32, 0.55, 0.94][layer]}
        >
          {layer === 2 && <path d="M0 173Q130 146 233 181T480 167V200H0Z" />}
          {Array.from({ length: 32 }, (_, i) => {
            const x = 16 * i + layer * 5 + 4 * Math.sin(i * 12.3);
            const base =
              143 + layer * 32 + 17 * Math.sin(i * 0.24 + layer * 1.6);
            const h =
              (27 + ((i * 17 + layer * 7) % 31) + layer * 13) *
              (x > 365 ? 1.65 : 1);
            return (
              <path
                key={i}
                transform={`translate(${x},${base}) scale(${h / 100})`}
                d="M0-100L-10-71L-4-74L-15-51L-7-54L-19-32L-10-36L-24-10L-2-16V5H2V-16L24-10L10-36L19-32L7-54L15-51L4-74L10-71Z"
              />
            );
          })}
        </g>
      ))}

      <path
        d="M0 195Q148 160 251 191T480 176V200H0Z"
        fill={paper}
        opacity=".45"
      />
    </>
  );
}

function Tide({ ink, paper, accent, detail, light }: Paint) {
  return (
    <>
      <circle cx="226" cy="87" r="28" fill={light} opacity=".8" />
      <path d="M96 161L216 102L324 161Z" fill={detail} opacity=".55" />
      <path
        d="M180 120L216 102L258 125L228 116L220 122L214 114L202 122L201 117Z"
        fill={ink}
      />
      <path
        d="M0 152Q83 124 178 147T346 134L480 121V200H0Z"
        fill={accent}
        opacity=".4"
      />
      <path
        d="M480 111C438 103 444 24 360 40C314 48 288 88 310 112C312 81 352 78 344 105C321 176 116 186 0 151V200H480Z"
        fill={accent}
      />
      <path
        d="M480 161C405 165 453 72 375 67Q423 101 366 160T0 177V200H480Z"
        fill={detail}
      />
      <g
        fill="none"
        stroke={paper}
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".75"
      >
        <path d="M366 91Q386 162 213 181M381 100Q389 159 275 183M404 116Q402 163 344 183M426 142Q424 171 396 182" />
      </g>
      <path
        d="M466 100C436 53 414 26 357 34Q282 49 301 115Q301 96 313 102Q311 83 326 86Q345 78 343 109Q366 75 339 68Q354 56 379 66L368 53Q388 46 406 65L400 52Q421 55 435 82L431 68Z"
        fill={ink}
      />
      <path
        d="M0 176Q110 142 195 179T380 186L480 149V200H0Z"
        fill={paper}
        opacity=".58"
      />
      <g fill={ink}>
        {[
          [278, 80, 3],
          [300, 54, 4],
          [322, 36, 2],
          [333, 113, 3],
          [289, 110, 2],
          [310, 128, 3],
          [375, 24, 3],
          [397, 29, 2],
          [274, 61, 2],
        ].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
    </>
  );
}

function City({ ink, paper, accent, detail, light }: Paint) {
  return (
    <>
      <circle cx="289" cy="74" r="46" fill={light} opacity=".8" />
      <g fill={ink}>
        <Stars x={204} y={54} size={0.7} />
        <Stars x={420} y={31} size={0.5} />
      </g>
      <g fill={accent} opacity=".4">
        {Array.from({ length: 29 }, (_, i) => (
          <rect
            key={i}
            x={i * 17}
            y={87 + ((i * 37) % 54)}
            width="19"
            height="120"
          />
        ))}
      </g>
      <g stroke={detail} fill="none" strokeWidth="4">
        <path d="M307 170Q356 115 356 28Q356 115 405 170M329 134L372 105H340L384 134ZM343 97L364 75H348L368 97Z" />
        <path d="M356 30V14" strokeWidth="2" />
        <path d="M336 102H376M345 71H367" stroke={ink} strokeWidth="6" />
      </g>
      <circle cx="356" cy="14" r="3" fill={light} />
      {Array.from({ length: 16 }, (_, i) => {
        const h = [
          45, 62, 72, 42, 60, 79, 63, 40, 94, 64, 55, 42, 57, 89, 125, 71,
        ][i];
        return (
          <g key={i} transform={`translate(${i * 31} ${200 - h})`}>
            <rect width="32" height={h} fill={paper} />
            <rect
              width="30"
              height={h}
              fill={accent}
              opacity={i % 2 ? 0.25 : 0.48}
            />
            {Array.from({ length: Math.floor(h / 11) - 1 }, (_, j) => (
              <path
                key={j}
                transform={`translate(5 ${8 + j * 10})`}
                d={(i + j) % 3 ? "M0 0h5m4 0h4" : "M8 0h5m3 0h5"}
                stroke={(i + j) % 4 ? ink : light}
                strokeWidth="3"
                opacity={j % 2 ? 0.42 : 0.88}
              />
            ))}
          </g>
        );
      })}
      <path
        d="M0 180H145V164H172V177H272V185H415V162H453V177H480V200H0Z"
        fill={paper}
        opacity=".8"
      />
    </>
  );
}

function Orbit({ accent, detail, ink, paper }: Paint) {
  return (
    <>
      <circle cx="335" cy="100" r="76" fill={detail} opacity=".38" />
      <circle cx="335" cy="100" r="58" fill={accent} />
      <g transform="rotate(-18 335 100)">
        <ellipse
          cx="335"
          cy="100"
          rx="149"
          ry="38"
          fill="none"
          stroke={ink}
          strokeWidth="1.5"
          opacity=".65"
        />
        <path d="M277 100a58 58 0 0 1 116 0Z" fill={accent} />
        <circle cx="205" cy="81" r="7" fill={detail} />
        <circle cx="440" cy="128" r="5" fill={ink} />
        <g fill={paper}>
          <path d="M313 107Q335 75 357 107C366 132 345 118 335 118S304 132 313 107Z" />
          {[-24, -9, 9, 24].map((x) => (
            <ellipse
              key={x}
              cx={335 + x}
              cy={Math.abs(x) > 10 ? 90 : 77}
              rx="6.3"
              ry="9"
            />
          ))}
        </g>
      </g>
      <g fill={ink}>
        <Stars x={235} y={43} />
        <Stars x={419} y={157} />
        <Stars x={176} y={147} size={0.6} />
      </g>
    </>
  );
}

function WildRose({ ink, paper, accent, detail, light }: Paint) {
  return (
    <>
      <circle cx="343" cy="114" r="103" fill={accent} opacity=".08" />
      <path d="M230 32a31 31 0 1 0 34 40 33 33 0 0 1-34-40Z" fill={light} />
      <g fill={ink}>
        <Stars x={268} y={31} size={0.7} />
        <Stars x={397} y={45} />
        <Stars x={156} y={111} size={0.6} />
      </g>
      <g fill={detail}>
        <path d="M465 210Q410 130 324 103Q401 138 449 210Z" />
        {[
          "translate(386 151) rotate(-101) scale(1.12)",
          "translate(394 152) rotate(27)",
          "translate(442 190) rotate(-76) scale(.82)",
        ].map((transform) => (
          <g key={transform} transform={transform}>
            <path d="M-3 0 0-113 3 0Z" />
            {Array.from({ length: 7 }, (_, i) => (
              <path
                key={i}
                transform={`translate(0 ${-i * 13}) scale(${1 - i * 0.095})`}
                d="M0 1Q-22 -9 -38 -41Q-14 -22 0 -7Q13 -26 33 -47Q23 -16 0 1Z"
              />
            ))}
          </g>
        ))}
      </g>
      <g transform="translate(333 95) rotate(-12)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 3C-18 -10 -50 -49 -25 -61Q-11 -68 0 -57Q14 -68 26 -59C46 -43 16 -10 0 3Z"
              fill={accent}
              stroke={paper}
              strokeWidth="2"
            />
            <path
              d="M0 0Q-23 -21 -15 -37Q-7 -35 0 -24Q7 -36 17 -39Q18 -17 0 0Z"
              fill={paper}
              opacity=".19"
            />
          </g>
        ))}
        <circle r="18" fill={paper} />
        {Array.from({ length: 10 }, (_, i) => (
          <circle
            key={i}
            transform={`rotate(${i * 36})`}
            cy="-13"
            r="2.3"
            fill={light}
          />
        ))}
        <circle r="7" fill={light} />
      </g>
      <g fill={accent}>
        <path d="M216 125Q193 134 188 114Q209 106 216 125M254 164Q246 183 222 179Q227 161 254 164" />
        <circle cx="435" cy="53" r="4" />
      </g>
    </>
  );
}

function Snow({ accent, ink, detail }: Paint) {
  return (
    <>
      <circle cx="387" cy="50" r="24" fill={ink} opacity=".55" />
      <path
        fill={detail}
        opacity=".35"
        d="M0 165L81 130 108 141 143 116 152 122 173 110 203 139 264 98 310 132 378 83 409 111 439 92 480 125V200H0Z"
      />
      <path
        fill={accent}
        opacity=".6"
        d="M0 158L51 142 83 150 103 143 161 167 238 127 267 134 312 103 330 110 387 76 398 82 414 71 419 76 430 69 480 109V200H0Z"
      />
      <path
        fill={ink}
        d="M349 98L387 76L398 82L414 71L419 76L430 69L464 96L434 84L421 94L414 86L397 101L385 91Z"
      />
      <path
        fill={detail}
        d="M0 180L92 168 135 173 180 161 233 166 306 152 341 155 395 126 410 129 480 91V200H0Z"
      />
      <path
        fill={ink}
        opacity=".75"
        d="M0 173Q91 164 160 182T341 170L422 152 480 130V200H0Z"
      />
      <path
        fill={accent}
        d="M0 190L63 183 120 190 177 186 248 192 319 180 396 175 480 146V200H0Z"
      />
    </>
  );
}

const scenes = new Map<
  string,
  [string, string, (paint: Paint) => React.ReactNode]
>([
  [
    "Rosé Pine",
    ["Wild Rose", "A rose blooms among the pine needles.", WildRose],
  ],
  ["Nord", ["First Snow", "The peaks fade into the mist.", Snow]],
  ["Everforest", ["Pine Trails", "A quiet path through the firs.", Pines]],
  ["Catppuccin", ["Café Paws", "A kitten in a cup of foam.", Coffee]],
  ["Kanagawa", ["High Tide", "A crest of foam frames Mount Fuji.", Tide]],
  ["Tokyo Night", ["Tokyo Tower", "A skyline traced in neon.", City]],
  ["SpatialPaw", ["In Orbit", "One small paw among the stars.", Orbit]],
]);

export function Pattern({
  palette,
  background,
}: {
  palette: Palette;
  background: string;
}) {
  const [title, line, Art] = scenes.get(palette.name) ?? [
    "Color Study",
    "A view in your colors.",
    Snow,
  ];
  const color = (key: string, index: number) =>
    value(
      palette.colors.find((c) => c.key === key) ??
        palette.colors[index % palette.colors.length],
    );
  return (
    <>
      <strong>{title}</strong>
      <p>{line}</p>
      <svg
        viewBox="0 0 480 200"
        preserveAspectRatio="xMaxYMax meet"
        aria-hidden="true"
      >
        <Art
          ink="currentColor"
          paper={background}
          accent={color("accent", 2)}
          detail={color("display", 3)}
          light={color("yellow", 6)}
        />
      </svg>
    </>
  );
}
