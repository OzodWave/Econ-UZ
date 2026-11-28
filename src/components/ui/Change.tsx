/** Signed percentage in mono, coloured by direction. */
export default function Change({ value, className = "" }: { value: number; className?: string }) {
  const up = value >= 0;
  return (
    <span className={`font-mono tabular-nums ${up ? "text-up" : "text-down"} ${className}`}>
      {up ? "▲" : "▼"} {Math.abs(value).toFixed(1)}%
    </span>
  );
}
