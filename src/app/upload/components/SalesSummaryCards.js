


'use client';
import React, { useEffect, useMemo, useState } from 'react';

export default function SalesSummaryCards({ data }) {
  const [closedWonFilter, setClosedWonFilter] = useState('Yes');
  const [filters, setFilters] = useState({
    splitLeader: '',
    opportunityLeader: '',
  });
  const [appliedFilters, setAppliedFilters] = useState({
    splitLeader: '',
    opportunityLeader: '',
  });

  // Load saved closedWon value from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('closedWonFilter');
    if (saved) setClosedWonFilter(saved);
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem('closedWonFilter', closedWonFilter);
  }, [closedWonFilter]);

  const uniqueSplitLeaders = useMemo(() => {
    return [...new Set(data.map((d) => d['Split Leader']).filter(Boolean))];
  }, [data]);

  const uniqueOpportunityLeaders = useMemo(() => {
    return [...new Set(data.map((d) => d['Opportunity Leader']).filter(Boolean))];
  }, [data]);

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
  };

  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const closedWonMatch =
        String(row['Closed Won'] || '').toLowerCase() === closedWonFilter.toLowerCase();
      const splitLeaderMatch =
        !appliedFilters.splitLeader || row['Split Leader'] === appliedFilters.splitLeader;
      const opportunityLeaderMatch =
        !appliedFilters.opportunityLeader || row['Opportunity Leader'] === appliedFilters.opportunityLeader;

      return closedWonMatch && splitLeaderMatch && opportunityLeaderMatch;
    });
  }, [data, closedWonFilter, appliedFilters]);

  const monthSummary = useMemo(() => {
    const grouped = {};
    filteredData.forEach((row) => {
      const month = row['Closed Month'];
      const target = parseFloat(row['Target']) || 0;
      const achieved = parseFloat(row['Commit Value']) || 0;

      if (!grouped[month]) {
        grouped[month] = { target: 0, achieved: 0 };
      }
      grouped[month].target += target;
      grouped[month].achieved += achieved;
    });

    return Object.entries(grouped)
      .map(([month, { target, achieved }]) => ({
        label: `Month ${month}`,
        target,
        achieved,
        pending: Math.max(target - achieved, 0),
      }))
      .sort((a, b) => parseInt(a.label.split(' ')[1]) - parseInt(b.label.split(' ')[1]));
  }, [filteredData]);

  const quarterSummary = useMemo(() => {
    const grouped = {};
    filteredData.forEach((row) => {
      const quarter = row['Quarter Detail'];
      const target = parseFloat(row['Target']) || 0;
      const achieved = parseFloat(row['Commit Value']) || 0;

      if (!grouped[quarter]) {
        grouped[quarter] = { target: 0, achieved: 0 };
      }
      grouped[quarter].target += target;
      grouped[quarter].achieved += achieved;
    });

    return Object.entries(grouped)
      .map(([quarter, { target, achieved }]) => ({
        label: `Quarter ${quarter}`,
        target,
        achieved,
        pending: Math.max(target - achieved, 0),
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [filteredData]);

  const cardClass =
    'rounded-2xl p-4 border bg-white shadow-md hover:shadow-lg transition-all duration-200 hover:border-blue-400';

  const renderCard = ({ label, target, achieved, pending }, index) => (
    <div key={label + index} className={cardClass}>
      <h3 className="text-md font-medium text-gray-700 mb-2">{label}</h3>
      <p className="text-sm text-gray-500">
        🎯 Target: <span className="font-semibold">{target.toFixed(2)}</span>
      </p>
      <p className="text-sm text-gray-500">
        ✅ Achieved:{' '}
        <span className="font-semibold text-green-600">{achieved.toFixed(2)}</span>
      </p>
      <p className="text-sm text-gray-500">
        ⌛ Pending:{' '}
        <span className="font-semibold text-orange-500">{pending.toFixed(2)}</span>
      </p>
    </div>
  );

  return (
    <div className="p-4">
      <div className="flex flex-wrap gap-4 items-end mb-6">
        {/* Closed Won Toggle */}
        <div className="flex gap-2 items-center">
          <span className="text-sm font-medium text-gray-600">Closed Won:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setClosedWonFilter('Yes')}
              className={`px-4 py-1 rounded-full text-sm font-medium border transition-all duration-150 ${
                closedWonFilter === 'Yes'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => setClosedWonFilter('No')}
              className={`px-4 py-1 rounded-full text-sm font-medium border transition-all duration-150 ${
                closedWonFilter === 'No'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
              }`}
            >
              No
            </button>
          </div>
        </div>

        {/* Split Leader Dropdown */}
        <div>
          <label className="text-sm block text-gray-600 mb-1">Split Leader</label>
          <select
            value={filters.splitLeader}
            onChange={(e) => setFilters((prev) => ({ ...prev, splitLeader: e.target.value }))}
            className="px-3 py-1 border rounded text-sm"
          >
            <option value="">All</option>
            {uniqueSplitLeaders.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* Opportunity Leader Dropdown */}
        <div>
          <label className="text-sm block text-gray-600 mb-1">Opportunity Leader</label>
          <select
            value={filters.opportunityLeader}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, opportunityLeader: e.target.value }))
            }
            className="px-3 py-1 border rounded text-sm"
          >
            <option value="">All</option>
            {uniqueOpportunityLeaders.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* Apply Button */}
        <button
          onClick={handleApplyFilters}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition text-sm"
        >
          Apply
        </button>
      </div>

      <h2 className="text-lg font-semibold mb-2 text-gray-800">📅 Monthly Summary</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {monthSummary.map(renderCard)}
      </div>

      <h2 className="text-lg font-semibold mb-2 text-gray-800">🗓️ Quarterly Summary</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {quarterSummary.map(renderCard)}
      </div>
    </div>
  );
}
