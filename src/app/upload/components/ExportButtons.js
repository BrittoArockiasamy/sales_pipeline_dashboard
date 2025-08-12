


'use client';

import React from 'react';

export default function ExportButtons({ data, visibleColumns }) {
  const handleDownload = () => {
    if (!data || data.length === 0) return;

    const headers = visibleColumns?.length > 0 ? visibleColumns : Object.keys(data[0]);

    const csv = [
      headers.join(','), // Header row
      ...data.map(row =>
        headers
          .map(key => `"${String(row[key] || '').replace(/"/g, '""')}"`) // Escape quotes
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mb-4">
      <button
        onClick={handleDownload}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Export CSV
      </button>
    </div>
  );
}
