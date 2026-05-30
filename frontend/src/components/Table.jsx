import React from 'react'

export default function Table({
  columns = [],
  data = [],
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700">
      <table className="min-w-full">
        {/* HEADER */}
        <thead className="bg-slate-800">
          <tr>
            {columns.map(column => (
              <th
                key={column.key}
                className={`px-4 py-3 text-left text-sm font-semibold text-slate-300 ${
                  column.align === 'right'
                    ? 'text-right'
                    : ''
                }`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody className="divide-y divide-slate-700">
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={row._id || index}
                className="hover:bg-slate-800/40"
              >
                {columns.map(column => (
                  <td
                    key={column.key}
                    className={`px-4 py-3 text-sm text-slate-200 ${
                      column.align === 'right'
                        ? 'text-right'
                        : ''
                    }`}
                  >
                    {column.render
                      ? column.render(row)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-8 text-center text-slate-400"
              >
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}