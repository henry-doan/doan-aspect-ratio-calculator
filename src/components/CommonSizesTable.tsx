interface CommonSize {
  w: number;
  h: number;
}

interface CommonSizesTableProps {
  sizes: CommonSize[];
  simplified: string | null;
}

const CommonSizesTable = ({ sizes, simplified }: CommonSizesTableProps) => (
  <div>
    <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-3 py-1.5">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
        Common Widths at {simplified ?? "—"} ratio
      </span>
    </div>
    {sizes.length === 0 ? (
      <div className="p-5 text-center text-sm text-gray-400 dark:text-gray-600">
        Enter dimensions to see scaled sizes
      </div>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {(["Width", "Height", "Megapixels"] as const).map((h) => (
                <th
                  key={h}
                  className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 text-left text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizes.map((s, i) => (
              <tr
                key={s.w}
                className={
                  i % 2 === 0
                    ? "bg-white dark:bg-gray-800"
                    : "bg-gray-50 dark:bg-gray-900"
                }
              >
                <td className="px-3 py-2 text-sm border-b border-gray-100 dark:border-gray-700">
                  <span className="font-bold text-blue-600 dark:text-blue-400">{s.w}</span>
                </td>
                <td className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                  {s.h}
                </td>
                <td className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                  {((s.w * s.h) / 1_000_000).toFixed(2)} MP
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

export default CommonSizesTable;
