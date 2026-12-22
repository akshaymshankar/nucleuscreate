// Number formatting for view and subscriber counts. Everything rounds down, so a number never overstates.

// 2770487 -> "2.7M", 462877 -> "462K", 79544 -> "79.5K", 8680 -> "8.6K", 950 -> "950"
export function compact(n: number): string {
  if (n >= 1_000_000) return `${oneDecimal(n / 1_000_000)}M`;
  if (n >= 100_000) return `${Math.floor(n / 1_000)}K`;
  if (n >= 1_000) return `${oneDecimal(n / 1_000)}K`;
  return String(n);
}

// For totals: 9060000 -> "9M+", 2131980 -> "2.1M+", 640000 -> "640K+"
export function floorPlus(n: number): string {
  if (n >= 10_000_000) return `${Math.floor(n / 1_000_000)}M+`;
  if (n >= 1_000_000) return `${oneDecimal(n / 1_000_000)}M+`;
  if (n >= 1_000) return `${Math.floor(n / 1_000)}K+`;
  return `${n}+`;
}

const oneDecimal = (x: number) => String(Math.floor(x * 10) / 10);
