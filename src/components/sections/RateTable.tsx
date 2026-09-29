import { cn } from "@/lib/utils";

/** Rate card table. Senior-citizen columns and rows are highlighted in crimson. */
export default function RateTable({ cols, rows }: { cols: string[]; rows: string[][] }) {
  const seniorCol = cols.findIndex((c) => /senior|ज्येष्ठ/i.test(c));

  return (
    <div className="card overflow-x-auto">
      <table className="tnum w-full border-collapse text-left">
        <thead>
          <tr>
            {cols.map((c) => (
              <th
                key={c}
                scope="col"
                className="border-b border-line bg-cream px-4 py-[18px] text-[11px] font-bold uppercase tracking-[0.08em] text-muted sm:px-6 sm:text-[12px] sm:tracking-[0.1em]"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const seniorRow = /senior|ज्येष्ठ/i.test(r[0]);
            return (
              <tr key={r.join()} className="transition-colors hover:bg-cream/70 [&:last-child>td]:border-b-0">
                {r.map((cell, i) => {
                  const isRate = i > 0 && /%|₹/.test(cell) && cell.length < 14;
                  return (
                    <td
                      key={i}
                      className={cn(
                        "border-b border-line px-4 py-[18px] text-[14.5px] font-semibold text-ink sm:px-6 sm:text-[15.5px]",
                        isRate && "text-[1.15rem] font-bold tracking-[-0.02em] sm:text-[1.3rem]",
                        isRate && (i === seniorCol || seniorRow) && "text-crimson"
                      )}
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
