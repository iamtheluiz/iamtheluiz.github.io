export type YearMonth = {
  year: number;
  /** Mês de 1 a 12. */
  month: number;
};

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export function periodLabel(start: YearMonth, end?: YearMonth): string {
  const from = `${MONTH_NAMES[start.month - 1]} de ${start.year}`;
  if (!end) return `${from} - Atualmente`;
  return `${from} - ${MONTH_NAMES[end.month - 1]} de ${end.year}`;
}

export function countMonths(start: YearMonth, end: YearMonth): number {
  return Math.max(0, (end.year - start.year) * 12 + (end.month - start.month));
}

export function formatTenure(totalMonths: number): string {
  if (totalMonths < 1) return "menos de 1 mês";
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [
    years > 0 ? `${years} ${years === 1 ? "ano" : "anos"}` : "",
    months > 0 ? `${months} ${months === 1 ? "mês" : "meses"}` : "",
  ].filter(Boolean);
  return parts.join(" e ");
}

export function tenureLabel(
  start: YearMonth,
  end?: YearMonth,
  today = new Date(),
): string {
  const endMonth = end ?? {
    year: today.getFullYear(),
    month: today.getMonth() + 1,
  };
  return formatTenure(countMonths(start, endMonth));
}
