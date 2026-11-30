const traces = [
  "M0 60 H120 V140 H260 V90 H400",
  "M800 40 H680 V120 H540 V200 H420",
  "M0 300 H90 V240 H210 V320 H360 V280 H520",
  "M800 340 H700 V260 H600 V380 H480",
  "M0 480 H160 V420 H300 V500 H460 V440 H620",
  "M800 520 H660 V460 H560 V540 H400",
  "M240 0 V60 H340 V160",
  "M560 0 V80 H460 V180",
  "M120 600 V520 H240 V440",
  "M680 600 V500 H580 V420",
];

const nodes = [
  [120, 60],
  [260, 140],
  [400, 90],
  [680, 40],
  [540, 120],
  [420, 200],
  [90, 300],
  [210, 240],
  [360, 320],
  [520, 280],
  [700, 340],
  [600, 260],
  [480, 380],
  [160, 480],
  [300, 420],
  [460, 500],
  [620, 440],
  [660, 520],
  [560, 460],
  [400, 540],
  [340, 160],
  [460, 180],
  [240, 440],
  [580, 420],
];

const pulses = [
  "M0 60 H120 V140 H260 V90 H400",
  "M800 340 H700 V260 H600 V380 H480",
  "M0 480 H160 V420 H300 V500 H460 V440 H620",
];

function CircuitBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g fill="none" stroke="#8b5cf6" strokeOpacity="0.14" strokeWidth="1.2">
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g fill="#a78bfa" fillOpacity="0.3">
        {nodes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />
        ))}
      </g>

      <g fill="none" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.4">
        {pulses.map((d, index) => (
          <path
            key={d}
            d={d}
            className="animate-dash-flow"
            style={{ animationDelay: `${index * 1.3}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

export default CircuitBackground;