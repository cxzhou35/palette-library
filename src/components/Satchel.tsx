import type { Journey } from "../lib/kittenMotion";

// The front lip covers the stone as it slips into the opening.
export function Satchel({
  scene,
  colors,
  front = false,
}: {
  scene: Journey;
  colors: string[];
  front?: boolean;
}) {
  const { catX, pocketX, pocketY, bagScale, packed, sit } = scene;
  return (
    <g
      transform={`translate(${catX + pocketX} ${pocketY})`}
      shapeRendering="crispEdges"
    >
      {!front && (
        <path
          d={`M-4 2 L5 -5 L${16 - 3 * sit} ${-5 - 6 * sit} l1 3 -9 5 -9 4Z`}
          fill="#448B70"
          stroke="#264F46"
          strokeWidth="1.3"
        />
      )}
      <g transform={`scale(${bagScale})`}>
        {front ? (
          <>
            <path
              d="M-9 1H9V5H11V14H9V17H6V19H-6V17H-9V14H-11V5H-9Z"
              fill="#18614E"
              stroke="#153F39"
              strokeWidth="1.6"
            />
            <path d="M-8 3H7V13H5V16H-6V14H-9V6H-8Z" fill="#33846A" />
            <path
              d="M-9 2H9V6H7V8H-7V6H-9Z"
              fill="#68A58B"
              stroke="#225345"
              strokeWidth="1.3"
            />
            <path d="M-2 6H2V11H-2Z" fill="#986126" />
            <path d="M-1 7H1V9H-1Z" fill="#FFDA75" />
            {packed.map((opacity, i) => (
              <path
                key={i}
                d="M-1.6 -1.6H1.6V1.6H-1.6Z"
                transform={`translate(${(i - 1) * 5} 14)`}
                fill={colors[i]}
                stroke="#153F39"
                strokeWidth=".7"
                opacity={opacity}
              />
            ))}
          </>
        ) : (
          <path
            d="M-9 2V-2H-6V-4H6V-2H9V2Z"
            stroke="#1C493E"
            strokeWidth="1.6"
            fill="#112F2B"
          />
        )}
      </g>
    </g>
  );
}
