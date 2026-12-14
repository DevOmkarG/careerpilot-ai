export default function Table({ columns = [], children, className = "" }) {
  return (
    <div
      className={`overflow-x-auto rounded-[18px] border border-line bg-surface ${className}`}
    >
      <table className="w-full border-collapse text-left text-[14px]">
        {columns.length > 0 && (
          <thead>
            <tr className="border-b border-line bg-paper/70">
              {columns.map((col, idx) => (
                <th
                  key={col.key || idx}
                  className={`px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted ${
                    col.align === "right" ? "text-right" : ""
                  } ${col.className || ""}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-line text-ink-2">{children}</tbody>
      </table>
    </div>
  );
}
