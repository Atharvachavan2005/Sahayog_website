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
                className="border-b border-line bg-tint px-4 py-3.5 text-[15px] font-bold text-indigo sm:px-6 sm:text-[16px]"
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
              <tr key={r.join()} className="even:bg-cream [&:last-child>td]:border-b-0">
                {r.map((cell, i) => {
                  const isRate = i > 0 && /%|₹/.test(cell) && cell.length < 14;
                  return (
                    <td
                      key={i}
                      className={cn(
                        "border-b border-line px-4 py-4 text-[16px] font-semibold text-ink sm:px-6 sm:text-[17px]",
                        isRate && "text-[1.2rem] font-extrabold sm:text-[1.35rem]",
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
