interface Props {
  size?: number;
  className?: string;
}

const LIVED = [
  [4, 4],
  [12, 4],
  [20, 4],
  [4, 12],
];
const FUTURE = [
  [20, 12],
  [4, 20],
  [12, 20],
  [20, 20],
];

/** Brand mark: lived dots, the present one in indigo, and the ones to come. */
export function Logo({ size = 24, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      {LIVED.map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={2.9}
          className="fill-zinc-900 dark:fill-white"
        />
      ))}
      {FUTURE.map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={2.9}
          className="fill-zinc-300 dark:fill-zinc-600"
        />
      ))}
      <circle
        cx={12}
        cy={12}
        r={3.7}
        className="fill-indigo-500 dark:fill-[#7c83ff]"
      />
    </svg>
  );
}
