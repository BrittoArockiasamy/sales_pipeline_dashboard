



// upload/components/ChartFilters.js
'use client';
import { useState } from 'react';

const ChartFilters = ({ filters, onFilterChange, onApply, uniqueOptions }) => {
  const { months = [], closedWon = [], quarters = [] } = uniqueOptions;

  return (
    <div className="flex gap-4 flex-wrap mb-4">
      {/* Closed Month */}
      <div>
        <label className="block mb-1 font-medium">Closed Month:</label>
        <select
          value={filters.month}
          onChange={(e) => onFilterChange('month', e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All</option>
          {months.map((month, i) => (
            <option key={month + i} value={month}>{month}</option>
          ))}
        </select>
      </div>

      {/* Closed Won */}
      <div>
        <label className="block mb-1 font-medium">Closed Won:</label>
        <select
          value={filters.closedWon}
          onChange={(e) => onFilterChange('closedWon', e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All</option>
          {closedWon.map((opt, inx) => (
            <option key={opt + inx} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Quarter */}
      <div>
        <label className="block mb-1 font-medium">Quarter:</label>
        <select
          value={filters.quarter}
          onChange={(e) => onFilterChange('quarter', e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All</option>
          {quarters.map((q, i) => (
            <option key={q + i} value={q}>{q}</option>
          ))}
        </select>
      </div>

      {/* Apply */}
      <div className="flex items-end">
        <button
          onClick={onApply}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default ChartFilters;
