const ink = "#563D3B";
const ginger = "#FFBB6A";
const stripe = "#DC793C";
const cream = "#FFF9EB";

interface Pose {
  phase: number;
  sit: number;
  reach: number;
  happy: boolean;
}

// Both pairs of legs follow the same stride, half a cycle apart.
function Leg({
  phase,
  sit,
  reach,
  front,
  near,
}: Pose & { front: boolean; near: boolean }) {
  const side = front ? 1 : -1;
  const swing = phase + (near ? 0 : Math.PI) + (front ? 0 : 2.55);
  const extension = Math.cos(swing) * (1 - sit);
  const lift = Math.max(0, -Math.sin(swing)) * (1 - sit);
  const hip = side * (9 - 4 * sit);
  const foot =
    hip +
    side * 3 * (1 - sit) +
    9 * extension +
    (front && near ? (10 - 9 * extension) * reach : 0);
  const y = 13 - 5 * lift + (front && near ? reach : 0);
  const path =
    "M" + hip + " 4 Q" + (hip - side * 4) + " 10 " + foot + " " + y + " h2";
  return (
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke={ink} strokeWidth="8.5" />
      <path d={path} stroke={near ? ginger : stripe} strokeWidth="5.5" />
      <path
        d={path}
        stroke={near ? cream : "#FBD6A2"}
        strokeWidth="5.5"
        pathLength="10"
        strokeDasharray="0 8 2"
      />
    </g>
  );
}

function Face({ happy, sit }: { happy: boolean; sit: number }) {
  return (
    <>
      <path
        d="M-15 -5 Q-17 -20 -13 -18 L-5 -12 Q0 -13 6 -11 L13 -17 Q16 -18 15 -4 C22 14 5 15 -4 14 Q-22 12 -15 -5Z"
        fill={ginger}
        stroke={ink}
        strokeWidth="1.7"
      />
      <path
        d="M-13 -8 L-13 -15 L-8 -11Z M9 -10 L13 -14 L13 -7Z"
        fill="#F28B7C"
      />
      <path
        d="M-5 -11 Q-4 -3 -2 -12 M0 -12 Q2 -2 3 -11 M-15 -2 Q-7 -1 -16 1 M-16 3 Q-8 3 -15 6"
        fill={stripe}
      />
      <g transform={"translate(" + 2.6 * (1 - sit) + " 0)"}>
        <path
          d="M-11 9 C-11 5 -5 5 -3 2 Q0 -2 3 2 C6 6 13 4 11 9 C8 14 -10 15 -11 9"
          fill={cream}
        />
        <path d="M-12 5 h3 M9 5 h2" stroke="#F38C76" strokeWidth="2.6" />
        {happy ? (
          <path
            d="M-9 1 q2.5 -4 5 0 M4 1 q2.5 -4 5 0"
            fill="none"
            stroke={ink}
            strokeWidth="1.9"
          />
        ) : (
          [-6, 6].map((x) => (
            <g key={x}>
              <ellipse cx={x} rx="1.9" ry="2.6" fill={ink} />
              <circle cx={x + 0.5} cy={-1} r=".65" fill="white" />
            </g>
          ))
        )}
        <path
          d="M-1 4 L0 5 L1 4Z M0 5 Q-1 9 -4 6.5 M0 5 Q1 9 4 6.5"
          fill="none"
          stroke={ink}
          strokeWidth="1.45"
        />
      </g>
      <path
        d="M-13 5 l-7 -1 M-13 7 l-6 2 M14 5 l6 -1 M14 7 l5 2"
        stroke={ink}
        strokeWidth="1.2"
      />
    </>
  );
}

export function Kitten(pose: Pose) {
  const { phase, sit, reach, happy } = pose;
  const stride = Math.sin(phase) * (1 - sit);
  const tail =
    "M-10 3 C-31 " +
    (6 + 16 * sit) +
    " -30 " +
    (-20 + 5 * stride + 36 * sit) +
    " -35 " +
    (-15 + 30 * sit);
  const headX = 14 - 12 * sit + 2 * reach;
  const headY = -9 - 5 * sit + 3 * reach;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g fill="none">
        <path d={tail} stroke={ink} strokeWidth="10" />
        <path d={tail} stroke={ginger} strokeWidth="7" />
        <path
          d={tail}
          pathLength="100"
          stroke={stripe}
          strokeWidth="7"
          strokeLinecap="butt"
          strokeDasharray="0 45 10 13 10 25"
        />
      </g>
      <Leg {...pose} front={false} near={false} />
      <Leg {...pose} front near={false} />
      <ellipse
        rx={17 - 4 * sit}
        ry={10 + 5 * sit}
        cy={sit}
        fill={ginger}
        stroke={ink}
        strokeWidth="1.7"
      />
      <Leg {...pose} front={false} near />
      <ellipse cx={5 - sit} cy={4 + sit} rx="8" ry={5 + 4 * sit} fill={cream} />
      <path d="M-10 -7 q3 11 4 -2 M-4 -9 q3 10 4 0" fill={stripe} />
      <Leg {...pose} front near />
      <g
        transform={
          "translate(" +
          headX +
          " " +
          headY +
          ") rotate(" +
          (3 * stride + 9 * reach - 5 * sit) +
          ")"
        }
      >
        <Face happy={happy} sit={sit} />
      </g>
    </g>
  );
}
