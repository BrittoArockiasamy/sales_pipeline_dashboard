'use client';

import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';

/**
 * SalesSummaryTable - Displays summarized sales data in a tabular format.
 *
 * @param {Array} columns - Column definitions using tanstack/react-table.
 * @param {Array} data - Summary data to be rendered.
 */
export default function SalesSummaryTable({ columns, data }) {
  // Initialize the table instance
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // Show fallback if no data is available
  if (!data || data.length === 0) {
    return <p className="text-center text-gray-600 py-4">No summary data available</p>;
  }

  return (
    <div className="w-full overflow-x-auto p-4 shadow-lg rounded-xl bg-white border border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Sales Summary</h2>
      <table className="min-w-full text-sm text-left text-gray-700 border border-gray-300">
        <thead className="bg-gray-100 text-gray-900">
          {table.getHeaderGroups().map((headerGroup, i) => (
            <tr key={headerGroup.id + i}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  className="px-4 py-2 border border-gray-300 font-medium"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row, index) => (
            <tr key={row.id + index} className="even:bg-gray-50 hover:bg-gray-100">
              {row.getVisibleCells().map((cell, inx) => (
                <td
                  key={cell.id + inx}
                  className="px-4 py-2 border border-gray-300"
                >
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
