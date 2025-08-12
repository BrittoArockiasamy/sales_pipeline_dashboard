
// // upload/components/FiltersBar.js

'use client';

import React from 'react';

export default function FiltersBar({
  filters,
  onFilterChange,
  onSearchChange = () => { },
  onApply,
  onClearFilters,
  uniqueOptions,
}) {
  const dropdownKeys = [
    'English Account Name',
    'Opportunity Leader',
    'Split Leader',
    'Closed Month',
    'Quarter Detail',
    'Closed Won',
  ];

  return (
    <>
      <h1 className="text-lg font-bold font-medium mb-1">Table Filters</h1>
      <div className="flex flex-wrap gap-4 items-end mb-4 p-4 border rounded bg-blue-50 text-blue-900 max-h-64 overflow-auto">
        {/* Dropdown filters */}

        {dropdownKeys.map((key, inx) => (
          <div key={key + inx} className="flex flex-col">
            <label className="text-sm font-medium mb-1">{key}</label>
            <select
              value={filters[key] || ''}
              onChange={(e) => onFilterChange(key, e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">All</option>
              {uniqueOptions[key]?.map((opt, index) => (
                <option key={opt + index} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}

        {/* Global search input */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Search</label>
          <input
            type="text"
            placeholder="Search across all columns"
            value={filters.search || ''}
            onChange={(e) => onSearchChange(e.target.value)}
            className="border p-2 rounded"
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={onApply}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Apply
          </button>
          <button
            onClick={onClearFilters}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </>
  );
}
