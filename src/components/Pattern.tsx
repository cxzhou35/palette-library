import { useId } from "react";
import { value, type Palette } from "../lib/palettes";

type Paint = {
  palette: Palette;
  cover: boolean;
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

function Glow({
  x,
  y,
  r,
  fill,
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
}) {
  return (
    <g fill={fill}>
      <circle cx={x} cy={y} r={r * 1.8} opacity=".06" />
      <circle cx={x} cy={y} r={r * 1.35} opacity=".1" />
      <circle cx={x} cy={y} r={r} />
    </g>
  );
}

function Haze({ color, opacity = 0.42 }: { color: string; opacity?: number }) {
  const id = useId();
  return (
    <>
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity="0" />
          <stop offset="1" stopColor={color} stopOpacity={opacity} />
        </linearGradient>
      </defs>
      <rect width="480" height="200" fill={`url(#${id})`} />
    </>
  );
}

function Specks({ color }: { color: string }) {
  return (
    <path
      fill="none"
      stroke={color}
      opacity=".62"
      strokeLinecap="round"
      strokeWidth="1.6"
      d="M12 67h0 M43 19h0 M87 69h0 M106 110h0 M45 113h0 M122 35h0 M140 89h0 M172 17h0 M193 63h0 M203 100h0 M236 28h0 M263 51h0 M289 16h0 M309 64h0 M336 31h0 M351 106h0 M373 57h0 M393 23h0 M419 89h0 M435 37h0 M462 59h0 M473 9h0 M447 121h0"
    />
  );
}

function Coffee({ ink, paper, accent, detail, light, cover }: Paint) {
  return (
    <>
      {cover && (
        <>
          <Haze color={detail} />
          <Specks color={ink} />
          <path fill={light} d="M79 23a21 21 0 1 0 22 27 22 22 0 0 1-22-27" />
          <g fill={ink} opacity=".18">
            <path d="M0 70q14-8 29 14 17-8 26 4 28-5 39 6H0ZM480 54q-20-6-34 13-24-7-38 11-20-4-29 6h101Z" />
            <path d="M0 124q28-37 63-5 23-12 43 10 38-12 54 10H0ZM480 97q-17 0-30 21-37-14-52 14-20-7-35 8h117Z" />
          </g>
          <g fill={light}>
            <Stars x={38} y={54} size={0.62} />
            <Stars x={392} y={91} size={0.66} />
            <Stars x={429} y={22} size={0.48} />
          </g>
          <path
            fill={paper}
            opacity=".45"
            d="M0 153Q90 135 232 150T480 148V200H0Z"
          />
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={i ? "translate(480 0) scale(-1 1)" : undefined}
              fill={accent}
            >
              <path
                opacity=".48"
                d="M0 189Q39 151 87 150Q48 158 0 196M23 172Q-2 132 13 114Q30 129 23 172M42 163Q26 131 43 106Q57 130 42 163M58 155Q63 126 88 126Q82 148 58 155M31 168Q61 170 72 185Q48 190 31 168M72 154Q96 138 111 150Q99 162 72 154"
              />
              <path
                opacity=".64"
                d="M0 151Q23 174 30 200H0ZM4 200Q49 179 95 200Z"
              />
            </g>
          ))}
        </>
      )}
      <g transform={cover ? "translate(-95 0)" : undefined}>
        <circle cx="335" cy="106" r="94" fill={detail} opacity=".12" />
        <circle
          cx="335"
          cy="106"
          r="86"
          fill="none"
          stroke={light}
          opacity=".42"
          strokeDasharray="1 4"
        />
        <g fill={light}>
          <Stars x={217} y={72} />
          <Stars x={450} y={58} size={1.2} />
          <Stars x={259} y={45} size={0.6} />
          <Stars x={228} y={125} size={0.6} />
          <Stars x={394} y={44} size={0.5} />
        </g>
        <ellipse
          cx="335"
          cy="177"
          rx="124"
          ry="10"
          fill={paper}
          opacity=".45"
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
        <g fill={accent} opacity=".66">
          <path d="M321 58q5 35 9-1l-9 1M331 56q4 39 9 0ZM342 57q2 33 9 2ZM289 81l15 4-15 2m91-6-15 4 15 2" />
        </g>
        <g fill={light} opacity=".65">
          <ellipse cx="307" cy="96" rx="6" ry="3.3" />
          <ellipse cx="363" cy="96" rx="6" ry="3.3" />
        </g>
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
        <path
          fill="none"
          stroke={ink}
          opacity=".65"
          strokeWidth="3"
          strokeLinecap="round"
          d="M389 121Q385 137 377 143M372 148l-3 2M249 170q24 3 45 2"
        />
        <g fill={ink}>
          <rect x="301" y="103" width="17" height="21" rx="8" />
          <rect x="352" y="103" width="17" height="21" rx="8" />
        </g>
        <path
          stroke={accent}
          strokeWidth="1.5"
          d="M307 120v4m5-4v4m46-4v4m5-4v4"
        />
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
      </g>
    </>
  );
}

function Firs({ trees, color }: { trees: number[][]; color: string }) {
  return (
    <g fill={color}>
      {trees.map(([x, y, h]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${h / 100})`}
          d="M-1 0V-15L-13-10L-10-14L-25-9L-14-20L-23-17L-9-31L-20-26L-16-33L-22-30L-8-45L-17-41L-12-49L-18-46L-5-62L-13-57L-10-64L-14-61L-4-75L-8-72L0-100L8-72L4-75L14-61L10-64L13-57L5-62L18-46L12-49L17-41L8-45L22-30L16-33L20-26L9-31L23-17L14-20L25-9L10-14L13-10L1-15V0Z"
        />
      ))}
    </g>
  );
}

function Pines({ paper, accent, detail, light, ink, cover }: Paint) {
  return (
    <>
      <Haze color={light} opacity={0.34} />
      <Glow x={cover ? 285 : 348} y={62} r={28} fill={light} />
      <path
        fill={paper}
        opacity=".68"
        d="M185 56q47-2 78-1l17 2h-95M298 43l54-2 25 2ZM246 71l48-2 32 2Z"
      />
      <path
        fill={accent}
        opacity=".36"
        d="M0 58L24 66 65 54 136 85 177 77 222 97 259 76 281 83 345 56 370 59 407 35 480 51V200H0Z"
      />
      <path
        fill={detail}
        opacity=".39"
        d="M0 38Q85 53 110 72T184 99L249 115Q321 74 363 89L480 46V200H0Z"
      />
      <path
        fill={paper}
        opacity=".36"
        d="M0 72Q104 114 210 102T480 96V200H0Z"
      />
      <path
        fill={accent}
        opacity=".54"
        d="M0 62Q157 74 256 137Q398 103 480 99V200H0Z"
      />
      <path
        fill={detail}
        opacity=".48"
        d="M0 115L134 101Q247 141 306 112T480 74V200H0Z"
      />
      <g fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round">
        <path d="M172 52q6-2 10 4 2-7 10-8M202 38q4-1 7 3 2-5 7-6M210 60q3-1 6 3 2-5 7-5" />
      </g>
      {[0, 1].map((i) => (
        <g key={i} opacity={i ? 0.88 : 0.55}>
          <Firs
            color={i ? accent : detail}
            trees={Array.from({ length: 46 }, (_, j) => {
              const x = j * 11 + i * 4;
              const edge = Math.min(1, Math.abs(250 - x) / 190);
              return [
                x,
                141 + i * 31 + 9 * Math.sin(j * 0.33) - 25 * edge,
                (11 + ((j * 13) % 21) + i * 7) * (0.54 + edge),
              ];
            })}
          />
          <path
            fill={i ? accent : detail}
            d={
              i
                ? "M0 124L123 146L209 166L249 200H0ZM480 118L345 148L288 164L316 200H480Z"
                : "M0 103L172 130L213 143L0 160ZM480 101L354 118L297 138L480 162Z"
            }
          />
        </g>
      ))}
      <path
        fill={paper}
        opacity=".35"
        d="M0 127Q113 183 195 166L223 200H0ZM480 122L310 166L355 200H480Z"
      />
      <path
        fill={paper}
        opacity=".91"
        d="M303 116Q179 119 247 129C361 142 221 142 167 164S234 180 247 200H350C342 174 133 169 256 151S319 132 255 126Q202 121 303 116"
      />
      <g fill={detail}>
        <path d="M0 132Q76 142 134 169L225 200H0ZM480 115Q425 160 377 162L288 200H480Z" />
        <Firs
          color={detail}
          trees={[
            [8, 170, 108],
            [35, 160, 67],
            [49, 169, 113],
            [76, 159, 45],
            [90, 166, 63],
            [114, 176, 48],
            [135, 178, 59],
            [161, 183, 38],
            [351, 184, 54],
            [373, 179, 85],
            [398, 168, 60],
            [420, 177, 116],
            [449, 169, 80],
            [477, 179, 151],
          ]}
        />
      </g>
      <g fill={ink} opacity=".91">
        <path d="M0 148L68 170L172 200H0ZM480 146L438 164L337 200H480Z" />
        <Firs
          color={ink}
          trees={[
            [6, 187, 178],
            [33, 190, 102],
            [69, 192, 122],
            [104, 194, 56],
            [145, 197, 33],
            [377, 194, 52],
            [407, 185, 98],
            [449, 191, 169],
            [475, 189, 105],
          ]}
        />
      </g>
    </>
  );
}

function Tide({ ink, paper, accent, detail, light, cover }: Paint) {
  return (
    <>
      <Haze color={detail} opacity={0.47} />
      <g transform={cover ? "translate(-58 0)" : undefined}>
        <Glow x={217} y={85} r={37} fill={light} />
        <path
          fill={ink}
          opacity=".55"
          d="M24 78h113l33 2H55ZM109 64h63l41 2h-78ZM234 50h58l-31 2h-53ZM244 94h61l-20 2h-64Z"
        />
        <path
          fill={ink}
          d="M119 47q6-3 11 2 3-8 12-7-9 2-11 11-5-6-12-6M145 32q6-3 10 1 2-5 9-5-6 2-8 8-5-4-11-4"
        />
        <path d="M70 159Q153 141 205 96L226 95Q252 121 349 160Z" fill={paper} />
        <path
          d="M70 159Q153 141 205 96L226 95Q252 121 349 160Z"
          fill={detail}
          opacity=".52"
        />
        <path
          d="M205 96L226 95Q252 121 349 160L197 159L217 105Z"
          fill={paper}
          opacity=".5"
        />
        <path
          fill={ink}
          d="M154 130Q190 110 205 96L226 95Q242 111 270 125L237 113L243 121L222 108L229 127L212 109L197 131L201 113L177 132L185 119Z"
        />
        <path
          fill="none"
          stroke={ink}
          opacity=".55"
          d="M107 149L183 120L160 135M178 137L202 112M222 106L264 141M236 117L276 136"
        />
      </g>
      <path
        d="M0 152Q83 124 178 147T346 134L480 121V200H0Z"
        fill={accent}
        opacity=".4"
      />
      <path
        d="M0 146Q54 115 117 142T267 136L320 165H0Z"
        fill={accent}
        opacity=".4"
      />
      <path
        fill="none"
        stroke={ink}
        opacity=".56"
        d="M0 142Q42 117 96 132T205 147M0 150Q47 131 100 144T240 148M0 154Q52 139 108 151T238 151"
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
      <g fill="none" stroke={ink} strokeLinecap="round">
        <path d="M122 166Q309 176 345 111M216 166Q345 154 353 109M270 164Q374 140 362 81M312 175Q396 141 370 86M412 77Q435 127 478 132M433 80Q447 112 478 117" />
        <path
          strokeWidth="2"
          d="M312 90q-19-18-16 5M332 76q-19-20-22 2M332 54q-9-9-19-1M345 49q-4-16-15-14M368 50q-17-23-30-29M380 47q-14-18-23-17M410 54q-8-23-20-20M452 85q-3-16-14-23"
        />
      </g>
      <path
        fill={ink}
        d="M301 70q-21-18-19 1 4-11 18 11m45-12q-23-8-21 9 4-10 20 5M309 93q-25 3-14 18-4-14 16-8M400 47q-3-20-20-21 12 6 11 25"
      />
      <path
        d="M0 176Q110 142 195 179T380 186L480 149V200H0Z"
        fill={paper}
        opacity=".58"
      />
      <path
        fill={accent}
        d="M0 174Q50 133 115 175T320 185Q420 161 480 182V200H0Z"
      />
      <path
        fill={paper}
        opacity=".8"
        d="M0 189Q60 157 140 200H0ZM210 200Q305 194 409 167Q451 159 480 174V200Z"
      />
      <path
        fill="none"
        stroke={ink}
        strokeWidth="1.3"
        d="M0 172Q43 144 101 165T211 194M0 180Q39 153 108 175M0 188Q44 164 101 186M444 175Q392 172 343 192M480 187Q431 168 364 195"
      />
      <g fill={ink}>
        {[
          [265, 55, 1.5],
          [280, 43, 1],
          [290, 35, 1.8],
          [298, 74, 1.8],
          [313, 27, 1.5],
          [320, 19, 1],
          [347, 16, 1],
          [345, 29, 2],
          [283, 95, 1.7],
          [270, 102, 1],
          [320, 110, 1.2],
          [297, 117, 1.2],
          [333, 91, 2],
          [287, 126, 1],
          [390, 18, 1.2],
          [410, 30, 1.5],
          [431, 47, 1],
          [444, 58, 1.6],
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
          <circle key={x + ":" + y} cx={x} cy={y} r={r} />
        ))}
      </g>
    </>
  );
}

function City({ ink, paper, accent, detail, light, cover }: Paint) {
  return (
    <>
      <Haze color={detail} opacity={0.77} />
      <Specks color={ink} />
      <Glow x={cover ? 255 : 289} y={79} r={44} fill={light} />
      <path
        fill={ink}
        opacity=".68"
        d="M52 96h81l-17 1H44ZM142 69h80l24 2H130ZM256 83h70l-20 2h-79ZM104 53l58-36-50 35Z"
      />
      <path
        fill={detail}
        d="M0 83H78V97H142V108H179V84H189V102H221V109H259V97H310V83H351V100H381V87H420V102H480V200H0Z"
        opacity=".36"
      />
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
      <g stroke={detail} fill="none" strokeWidth="1">
        <path d="M324 149L379 125H332L389 149H324L341 111H370L389 149M337 111h38M347 78h18l-17 12h16M352 65h8l-7-16h6" />
        <path
          stroke={light}
          opacity=".35"
          strokeWidth="8"
          d="M307 170Q356 115 356 28Q356 115 405 170"
        />
      </g>
      <g stroke={detail} fill="none" strokeWidth="3">
        <path d="M307 170Q356 115 356 28Q356 115 405 170M329 134L372 105H340L384 134ZM343 97L364 75H348L368 97Z" />
        <path d="M356 30V14" strokeWidth="2" />
        <path d="M336 102H376M345 71H367" stroke={ink} strokeWidth="6" />
      </g>
      <Glow x={356} y={14} r={2.6} fill={light} />
      <path
        stroke={light}
        strokeWidth="2"
        d="M337 101h38M347 70h18M356 32v-5"
      />
      <g stroke={paper} fill={paper} strokeWidth="1.2">
        <path d="M131 124V74M134 124V82M128 107H152V126M277 142V106H292V165M442 105V54M449 105V60M466 112V84H479V119" />
      </g>
      <path
        stroke={light}
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M131 74h.1M442 54h.1M449 60h.1"
      />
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
      {cover && (
        <g fill={paper} stroke={paper}>
          <path d="M74 34h4l3 166h-9Z" />
          <path
            strokeWidth="3"
            d="M50 47H102M56 60H96M60 44v-5M91 46v-6M63 58v-5M88 58v-5"
          />
          <path
            fill="none"
            d="M-5 53L61 40Q214 183 485 87M-5 79L90 40Q214 175 485 78M-5 88L64 54Q137 127 258 132M-5 118L89 59Q184 145 259 135M90 60L75 80 54 47"
          />
          <rect x="64" y="70" width="9" height="17" rx="2" />
        </g>
      )}
      <path
        d="M0 180H145V164H172V177H272V185H415V162H453V177H480V200H0Z"
        fill={paper}
        opacity=".8"
      />
    </>
  );
}

function Orbit({ accent, detail, ink, paper, cover }: Paint) {
  return (
    <>
      {cover && (
        <>
          <Haze color={detail} />
          <Specks color={accent} />
          <g fill="none" stroke={accent} opacity=".6" strokeWidth=".75">
            <path d="M8 80L39 38L62 69L118 27L130 53M330 149L388 124L413 151L457 131L473 161" />
            <ellipse
              cx="240"
              cy="100"
              rx="198"
              ry="58"
              strokeDasharray="2 4"
              transform="rotate(-13 240 100)"
            />
            <path d="M0 167L94 119M392 56L471 15" />
          </g>
          <g fill={accent}>
            {[
              [8, 80],
              [39, 38],
              [62, 69],
              [118, 27],
              [130, 53],
              [330, 149],
              [388, 124],
              [413, 151],
              [457, 131],
              [473, 161],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="2" />
            ))}
            <Stars x={61} y={69} size={0.9} />
            <Stars x={413} y={151} size={0.8} />
          </g>
          <Glow x={118} y={151} r={12} fill={detail} />
          <path fill={accent} d="M107 147a12 12 0 0 0 22 9q-17 5-22-9" />
          <Glow x={376} y={43} r={8} fill={accent} />
        </>
      )}
      <g transform={cover ? "translate(-95 0)" : undefined}>
        <circle
          cx="335"
          cy="100"
          r="91"
          fill="none"
          stroke={accent}
          strokeDasharray="1 4"
        />
        <circle
          cx="335"
          cy="100"
          r="84"
          fill="none"
          stroke={accent}
          opacity=".48"
        />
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
          <path
            d="M291 62A58 58 0 1 1 315 154Q373 121 351 71Q326 36 291 62"
            fill={ink}
            opacity=".4"
          />
          <path
            d="M286 95Q293 58 331 51M339 51l7 1"
            fill="none"
            stroke={paper}
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".6"
          />
          <path
            fill="none"
            d="M187 99Q221 165 471 115"
            stroke={ink}
            opacity=".32"
          />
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
      </g>
    </>
  );
}

function WildRose({ ink, paper, accent, detail, light, cover }: Paint) {
  return (
    <>
      {cover && (
        <>
          <Haze color={accent} opacity={0.2} />
          <Specks color={light} />
          <g stroke={light} fill="none" strokeWidth=".85">
            <circle cx="240" cy="99" r="89" strokeDasharray="1 4" />
            <ellipse
              cx="240"
              cy="99"
              rx="148"
              ry="76"
              transform="rotate(-14 240 99)"
              opacity=".55"
            />
          </g>
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={i ? "translate(480 200) scale(-1 -1)" : undefined}
            >
              <path
                fill="none"
                stroke={detail}
                strokeWidth="1.6"
                d="M-10 196Q69 171 150 85M61 161Q55 129 26 94M104 129Q111 129 179 131"
              />
              <path
                fill={detail}
                opacity=".85"
                d="M40 169Q4 156 7 127Q38 140 40 169M67 154Q43 182 75 190Q98 173 122 157Q85 148 67 164M91 141Q101 99 70 77Q60 111 91 141M104 129Q113 103 103 87Q93 104 104 129M110 130Q142 95 168 112Q150 128 110 130M23 96Q6 77 10 56Q36 65 23 96"
              />
              <path
                fill={accent}
                d="M46 116Q23 121 13 107Q29 96 46 116M130 128Q149 112 161 128Q142 144 130 128"
              />
              <g fill={light}>
                <circle cx="40" cy="76" r="3" />
                <circle cx="46" cy="85" r="4" />
                <circle cx="49" cy="72" r="2" />
              </g>
            </g>
          ))}
        </>
      )}
      <g transform={cover ? "translate(-93 0)" : undefined}>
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
              <path
                fill="none"
                stroke={paper}
                strokeWidth=".8"
                opacity=".57"
                d="M0-13L0-45M-4-17Q-17-33-12-48M4-17Q18-36 13-47M10-10Q29-34 25-48M-10-10Q-30-33-26-46"
              />
            </g>
          ))}
          <circle
            r="25"
            fill="none"
            strokeWidth="10"
            stroke={light}
            strokeDasharray=".9 7"
            opacity=".9"
          />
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
      </g>
    </>
  );
}

function Polaris({ ink, paper, accent, detail, cover }: Paint) {
  const id = useId();
  return (
    <>
      <Haze color={detail} opacity={0.62} />
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={accent} stopOpacity="0" />
          <stop offset=".75" stopColor={accent} stopOpacity=".32" />
          <stop offset="1" stopColor={accent} stopOpacity=".92" />
        </linearGradient>
        <radialGradient id={id + "-halo"}>
          <stop stopColor={ink} stopOpacity=".54" />
          <stop offset="1" stopColor={ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path d="M-20 0H510V58C404 139 334 54 256 92S71 59-20 47Z" />
        <path
          d="M-20 0H510V29C387 54 444 110 325 107S108 124-20 66Z"
          opacity=".55"
        />
        <path d="M0 0H320Q302 63 220 104C175 114 61 62 0 117Z" opacity=".7" />
      </g>
      <path
        stroke={accent}
        opacity=".66"
        fill="none"
        d="M0 48C71 59 173 134 256 92S408 137 484 75M0 116C61 62 175 114 220 104"
      />
      <Specks color={ink} />
      <g
        transform={cover ? "translate(240 52)" : "translate(332 52)"}
        fill={ink}
      >
        <circle r="27" fill={`url(#${id}-halo)`} />
        <path d="M-9-9L0-1 9-9 1 0 9 9 0 1-9 9-1 0Z" opacity=".72" />
        <path d="M0-23C1-3 2-1 17 0C2 1 1 3 0 23C-1 3-2 1-17 0C-2-1-1-3 0-23Z" />
      </g>
      <g fill={ink}>
        <Stars x={69} y={43} size={0.56} />
        <Stars x={146} y={60} size={0.44} />
        <Stars x={403} y={60} size={0.63} />
        <Stars x={356} y={17} size={0.4} />
        <path d="M0 124H480V141H0Z" opacity=".4" />
      </g>
      <path fill={paper} d="M0 128H480V200H0Z" />
      <path
        fill={detail}
        opacity=".39"
        d="M0 129H480V162L303 153L439 164L0 178Z"
      />
      <path
        fill={accent}
        opacity=".58"
        d="M83 134H424L213 136ZM93 144L320 141L402 144ZM85 162L333 157L300 161ZM232 172L382 163L326 170Z"
      />
      <path
        transform={cover ? undefined : "translate(92)"}
        fill={ink}
        d="M219 129H261L242 131ZM203 136L257 133L282 135ZM191 142L278 140L242 144ZM220 149L264 147L238 151ZM225 155H243L218 157ZM203 169L270 164L221 169ZM242 180L261 178L245 181Z"
      />
      <path
        fill={detail}
        d="M0 97L46 106L55 120L86 117L93 136L133 132L170 138L159 146L56 154L0 145ZM480 98L451 113L427 113L419 123L387 117L373 130L338 134L335 141L480 143Z"
      />
      <path
        fill={accent}
        d="M0 108L42 114L59 143L101 142L93 149L45 154L0 145ZM391 125L412 129L430 122L447 140L375 138Z"
      />
      <path
        fill={ink}
        d="M0 95L46 106L42 114L0 108ZM50 121L86 117L69 126ZM62 143L129 131L171 138L91 146ZM480 98L451 113L427 113L412 130L452 119L480 117ZM419 123L387 117L375 124L412 130ZM338 134L375 129L410 134L340 138Z"
      />
      <path
        fill={detail}
        d="M0 159L83 160L164 169L134 185L192 193L197 200H0ZM480 151L416 154L362 171L321 176L301 188L403 200H480Z"
      />
      <path
        fill={ink}
        d="M0 155L86 157L164 169L129 177L62 166L0 173ZM0 184L133 182L192 193L145 199L58 192L0 200ZM480 148L416 151L375 162L431 161L480 157ZM480 163L386 165L321 176L410 181L480 179Z"
      />
      <path
        fill={accent}
        d="M0 173L62 166L129 177L84 170L0 182ZM480 179L410 181L321 176L306 185L396 192L480 190ZM160 155L189 153L211 155L185 158Z"
      />
    </>
  );
}

function SnowGlobe({
  ink,
  paper,
  accent,
  detail,
  light,
  cover,
  palette,
}: Paint) {
  const shades = new Map(
    [...palette.colors, ...palette.extras].map((c) => [c.key, value(c)]),
  );
  const wood = shades.get("ginger") ?? light,
    velvet = shades.get("velvet") ?? paper,
    night = shades.get("midnight") ?? accent;
  const id = useId();
  return (
    <>
      <defs>
        <radialGradient id={id} cx=".42" cy=".35" r=".67">
          <stop stopColor={ink} stopOpacity=".86" />
          <stop offset=".7" stopColor={ink} stopOpacity=".56" />
          <stop offset="1" stopColor={light} stopOpacity=".16" />
        </radialGradient>
      </defs>
      <Haze color={detail} opacity={0.43} />
      <g transform={cover ? undefined : "translate(68 0) scale(.87 1)"}>
        <g transform="translate(351 20)">
          <rect x="-5" y="-5" width="110" height="122" rx="3" fill={wood} />
          <rect width="100" height="112" fill={night} />
          <path fill={accent} d="M0 55Q38 28 100 43V112H0Z" />
          <path fill={ink} opacity=".8" d="M0 88Q67 72 100 80V112H0Z" />
          <Firs
            color={night}
            trees={[
              [10, 98, 54],
              [25, 95, 32],
              [63, 99, 45],
              [80, 101, 66],
              [94, 101, 45],
            ]}
          />
          <path fill={ink} d="M0 88Q24 87 54 97T100 96V112H0Z" />
          <path
            d="M0 11h0M5 39h0M13 22h0M28 9h0M33 35h0M21 51h0M32 65h0M9 73h0M40 79h0M46 43h0M57 29h0M61 66h0M72 53h0M84 14h0M95 29h0M92 65h0M78 85h0M37 20h0M67 7h0M47 26h0M98 47h0M89 75h0"
            fill="none"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path fill={light} d="M64 12a12 12 0 1 0 15 16Q63 30 64 12" />
          <path fill={wood} d="M48 0h4v112h-4ZM0 47h100v4H0Z" />
          <rect x="-11" y="115" width="122" height="7" rx="2" fill={wood} />
          <path stroke={light} strokeWidth="2" d="M-11 115H111" />
        </g>
        <g transform="translate(83 0)">
          <rect x="-58" y="66" width="116" height="93" fill={wood} />
          <path
            stroke={paper}
            strokeWidth="2"
            opacity=".52"
            d="M-58 87H58M-58 104H58M-58 121H58M-58 138H58M-49 87v17m0 17v17M49 87v17m0 17v17"
          />
          <path fill={velvet} d="M-42 154V113A42 29 0 0 1 42 113V154Z" />
          <path
            fill={detail}
            d="M-29 151Q-39 141-27 118Q-24 130-17 127C-22 110-4 110-7 95Q16 111 9 128Q18 125 21 112Q40 138 26 151Z"
          />
          <path
            fill={light}
            d="M-20 150Q-26 143-20 132Q-17 139-12 136Q-16 128-1 113C0 127 12 125 10 140Q17 137 19 128Q28 142 20 150Z"
          />
          <path fill={ink} d="M-10 150Q-12 144 0 131Q2 141 10 150Z" />
          <path
            stroke={wood}
            strokeWidth="6"
            strokeLinecap="round"
            d="M-26 143L23 152M26 143L-23 152"
          />
          <rect x="-66" y="60" width="132" height="11" rx="3" fill={velvet} />
          <rect x="-66" y="59" width="132" height="4" rx="2" fill={light} />
          <path
            fill="none"
            stroke={accent}
            strokeWidth="7"
            d="M-59 64Q-24 85 0 65Q25 85 59 64"
          />
          {[-44, 44].map((x) => (
            <g
              key={x}
              transform={`translate(${x} 74) scale(${Math.sign(x)} 1)`}
            >
              <path
                d="M-7 0H7V19H13A6 6 0 0 1 13 31H1Q-7 31-7 23Z"
                fill={detail}
              />
              <rect x="-9" y="-2" width="18" height="7" rx="2" fill={ink} />
              <path
                fill={ink}
                d="M14 19a6 6 0 0 1 0 12ZM-7 22q9 0 8 9-8 0-8-9"
              />
              <rect x="-8" y="-33" width="6" height="18" fill={ink} />
              <path d="M-5-44Q2-33-5-33Q-12-33-5-44" fill={light} />
            </g>
          ))}
          <circle cy="32" r="18" fill="none" stroke={accent} strokeWidth="11" />
          <circle
            cy="32"
            r="18"
            fill="none"
            stroke={light}
            strokeWidth="3.5"
            strokeDasharray="1 13"
            strokeLinecap="round"
          />
          <path
            fill={detail}
            d="M0 48Q-23 35-13 54L-3 51L-8 61L0 56L9 61L4 51L13 54Q23 35 0 48"
          />
        </g>
        <path
          fill="none"
          stroke={light}
          d="M118-3Q156 33 192-3M289-3Q326 33 362-3"
        />
        {[130, 151, 173, 303, 325, 346].map((x, i) => (
          <Glow
            key={x}
            x={x}
            y={[7, 14, 11, 9, 14, 9][i]}
            r={2.5}
            fill={light}
          />
        ))}
      </g>
      <rect y="155" width="480" height="45" fill={wood} />
      <path fill={velvet} opacity=".47" d="M0 159H480V200H0Z" />
      <path
        fill={light}
        opacity=".32"
        d="M6 174l133-2 19 2ZM348 183l58-2 69 2ZM32 190l67-1 79 1ZM326 166l71-2 73 2Z"
      />
      <g transform={cover ? "translate(240 88)" : "translate(277 88)"}>
        <ellipse cy="94" rx="107" ry="7" fill={velvet} opacity=".56" />
        <circle r="77" fill={`url(#${id})`} stroke={ink} strokeWidth="1.5" />
        <g fill={ink}>
          <path d="M-70 30Q-54 19-15 33T71 27Q64 49 42 63H-42Q-64 49-70 30" />
          <path d="M-61-26Q-47-57-17-65Q-43-62-57-45T-61-26" />
          <path
            stroke={ink}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            d="M46-51Q67-32 68-7M68 2l-1 6M-68-14l-1 7"
          />
          <Stars x={-44} y={-20} size={0.52} />
          <Stars x={36} y={-41} size={0.46} />
          <Stars x={50} y={7} size={0.62} />
          <path
            stroke={ink}
            strokeWidth="3"
            strokeLinecap="round"
            d="M-28-40h0M-24-26h0M-56 3h0M-42 19h0M-50-9h0M21-32h0M47-22h0M55-7h0M34-14h0M61 16h0M-18-52h0M17-54h0"
          />
        </g>
        <ellipse cy="49" rx="46" ry="5" fill={paper} opacity=".2" />
        <rect x="-6" y="20" width="12" height="28" fill={paper} />
        {[
          [36, 1],
          [14, 0.78],
          [-6, 0.57],
          [-23, 0.39],
        ].map(([y, k]) => (
          <g key={y} transform={`translate(0 ${y}) scale(${k})`}>
            <path
              fill={accent}
              d="M0-63Q-16-21-47-4Q-39 1-27-2Q-18 7-8 1Q0 10 10 1Q19 6 28-2Q39 1 47-4Q16-21 0-63"
            />
            <path
              fill={ink}
              opacity=".2"
              d="M0-62Q-17-23-45-5L-29-10L-31-6Q-10-15 0-62"
            />
            <path
              fill="none"
              stroke={light}
              strokeWidth="2"
              d="M-34-14Q-14 1 0-14Q14 1 34-14"
            />
            {[-26, 0, 26].map((x) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy={x ? -8 : -14}
                  r="4.8"
                  fill={x ? detail : light}
                />
                <circle cx={x - 1} cy={x ? -10 : -16} r="1.5" fill={ink} />
              </g>
            ))}
            <circle cx="-14" cy="-26" r="3.5" fill={light} />
            <circle cx="14" cy="-26" r="3.5" fill={detail} />
          </g>
        ))}
        <Glow x={0} y={-48} r={7} fill={light} />
        <path
          d="M0-62L4-53L14-52L6-45L9-35L0-41L-9-35L-6-45L-14-52L-4-53Z"
          fill={light}
          stroke={ink}
          strokeWidth="1.3"
        />
        {[-41, 33].map((x, i) => (
          <g key={x} transform={`translate(${x} 47) scale(${i ? 1 : 0.78})`}>
            <rect x="-13" y="-18" width="26" height="20" rx="1" fill={detail} />
            <path d="M-14-19H14V-14H-14Z" fill={paper} />
            <path d="M0 2V-18" stroke={light} strokeWidth="5" />
            <path
              fill="none"
              stroke={light}
              strokeWidth="2"
              d="M0-18C-19-18-9-34 0-18C10-34 19-18 0-18"
            />
          </g>
        ))}
        <path
          d="M-49 60H49L58 89H-58Z"
          fill={accent}
          stroke={light}
          strokeWidth="1.5"
        />
        <path
          d="M-50 61H50M-58 88H58"
          stroke={light}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <g fill={light}>
          {[-35, -18, 0, 18, 35].map((x) => (
            <Stars key={x} x={x} y={74} size={x ? 0.36 : 0.82} />
          ))}
        </g>
        <g fill={light}>
          <Stars x={-89} y={-23} size={0.96} />
          <Stars x={89} y={-46} size={0.66} />
          <Stars x={100} y={2} size={0.45} />
        </g>
      </g>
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
  [
    "Christmas Eve",
    ["Snow Globe", "Soft snow settles on the gifts.", SnowGlobe],
  ],
  ["Nord", ["North Star", "Auroras drift over the ice.", Polaris]],
  ["Everforest", ["Pine Trails", "A quiet path through the firs.", Pines]],
  ["Catppuccin", ["Café Paws", "A kitten in a cup of foam.", Coffee]],
  ["Kanagawa", ["High Tide", "A crest of foam frames Mount Fuji.", Tide]],
  ["Tokyo Night", ["Tokyo Tower", "A skyline traced in neon.", City]],
  ["SpatialPaw", ["In Orbit", "One small paw among the stars.", Orbit]],
]);

export function Pattern({
  palette,
  background,
  cover = false,
}: {
  cover?: boolean;
  palette: Palette;
  background: string;
}) {
  const [title, line, Art] = scenes.get(palette.name) ?? [
    "Color Study",
    "A view in your colors.",
    Polaris,
  ];
  const color = (key: string, index: number) =>
    value(
      palette.colors.find((c) => c.key === key) ??
        palette.colors[index % palette.colors.length],
    );
  return (
    <>
      {!cover && (
        <>
          <strong>{title}</strong>
          <p>{line}</p>
        </>
      )}
      <svg
        viewBox="0 0 480 200"
        preserveAspectRatio="xMaxYMax meet"
        aria-hidden="true"
      >
        <Art
          cover={cover}
          palette={palette}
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
