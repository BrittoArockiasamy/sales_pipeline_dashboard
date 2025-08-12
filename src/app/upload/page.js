



//upload/page.js


'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';

import FileUpload from './components/FileUpload';
import DashboardTable from './components/DashboardTable';
import FiltersBar from './components/FiltersBar';
import ExportButtons from './components/ExportButtons';
import PaginationControls from './components/PaginationControls';
import ChartFilters from './components/ChartFilters';
import ChartDisplay from './components/ChartDisplay';

import { useSalesData } from './context/SalesDataContext';
import { processFilteredChartData, getPieChartData } from './utils/chartUtils';

export default function UploadPage() {
  const { salesData, setSalesData } = useSalesData();
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({});
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [pendingFilters, setPendingFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [chartFilters, setChartFilters] = useState({
    month: '',
    closedWon: '',
    quarter: '',
  });
  const [chartFilteredData, setChartFilteredData] = useState([]);
  const [visibleColumns, setVisibleColumns] = useState([]);

  const router = useRouter();
  const pageSize = 20;

  const DROPDOWN_FILTER_KEYS = [
    'Opportunity Leader',
    'Split Leader',
    'Closed Month',
    'Quarter Detail',
    'Closed Won',
  ];

  useEffect(() => {
    // Load from context or localStorage
    if (salesData?.length > 0) {
      setFilteredData(salesData);
      setChartFilteredData(salesData);

      localStorage.setItem('salesData', JSON.stringify(salesData));

      const initialFilters = {};
      Object.keys(salesData[0] || {}).forEach((key) => {
        initialFilters[key] = '';
      });
      setFilters(initialFilters);
      setPendingFilters(initialFilters);
    }
  }, [salesData]);

  const handleDataUpload = (parsedData) => {
    setSalesData(parsedData);
    setFilteredData(parsedData);
    setChartFilteredData(parsedData);

    const initialFilters = {};
    Object.keys(parsedData[0] || {}).forEach((key) => {
      initialFilters[key] = '';
    });
    setFilters(initialFilters);
    setPendingFilters(initialFilters);
  };

  const handleGoToDashboard = () => {
    router.push('/upload/sales-dashboard');
  };

  const handlePendingFiltersChange = (key, value) => {
    setPendingFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyFilters = () => {
    const { search, ...restFilters } = { ...pendingFilters, search: debouncedSearch };

    const filtered = salesData.filter((row) => {
      const matchesDropdowns = Object.entries(restFilters).every(([key, val]) => {
        return val === '' || String(row[key] || '').toLowerCase().includes(val.toLowerCase());
      });

      const matchesSearch =
        !search ||
        Object.values(row).some((value) =>
          String(value || '').toLowerCase().includes(search.toLowerCase())
        );

      return matchesDropdowns && matchesSearch;
    });

    setFilters(pendingFilters);
    setFilteredData(filtered);
    setCurrentPage(0);
  };

  const handleSearchChange = (value) => {
    setPendingFilters((prev) => ({ ...prev, search: value }));
  };

  const handleClearFilters = () => {
    const emptyFilters = { search: '' };
    DROPDOWN_FILTER_KEYS.forEach((key) => {
      emptyFilters[key] = '';
    });
    setFilters(emptyFilters);
    setPendingFilters(emptyFilters);
    setFilteredData(salesData);
    setCurrentPage(0);
  };

  const handleChartFilterChange = (key, value) => {
    setChartFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleChartApply = () => {
    const filtered = salesData.filter((row) => {
      const monthMatch =
        !chartFilters.month ||
        String(row['Closed Month'] || '').toLowerCase() === chartFilters.month.toLowerCase();
      const closedWonMatch =
        !chartFilters.closedWon ||
        String(row['Closed Won'] || '').toLowerCase() === chartFilters.closedWon.toLowerCase();
      const quarterMatch =
        !chartFilters.quarter ||
        String(row['Quarter Detail'] || '').toLowerCase() === chartFilters.quarter.toLowerCase();

      return monthMatch && closedWonMatch && quarterMatch;
    });

    setChartFilteredData(filtered);
  };

  const sumCommitValueWhenNotClosedWonAndMonthIsJuly = () => {
    return filteredData.reduce((sum, row) => {
      const closedWon = String(row['Closed Won'] || '').toLowerCase();
      const month = parseInt(row['Closed Month']);
      const commitValue = parseFloat(row['Commit Value']) || 0;

      if (closedWon === 'no' && month === 7) {
        return sum + commitValue;
      }

      return sum;
    }, 0);
  };

  const uniqueOptions = useMemo(() => {
    return Object.keys(salesData?.[0] || {}).reduce((acc, key) => {
      acc[key] = [...new Set(salesData.map((item) => item[key]))];
      return acc;
    }, {});
  }, [salesData]);

  const currentData = useMemo(() => {
    return filteredData.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  }, [filteredData, currentPage]);

  const rawChartData = useMemo(() => {
    return processFilteredChartData(chartFilteredData, chartFilters);
  }, [chartFilteredData, chartFilters]);

  const chartData = useMemo(() => {
    return Object.entries(rawChartData).map(([label, value]) => ({
      label,
      commitValue: value,
    }));
  }, [rawChartData]);

  const pieData = useMemo(() => {
    if (!chartFilters.month) return [];
    return getPieChartData(chartFilteredData, chartFilters.month);
  }, [chartFilteredData, chartFilters.month]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(pendingFilters.search || '');
    }, 300);
    return () => clearTimeout(timeout);
  }, [pendingFilters.search]);

  return (
    <div className="p-4">
      <section className="flex justify-end gap-4">
        <div>
          <h1 className="text-xl font-bold mb-3">Excel Upload Dashboard</h1>
          <aside>
            <FileUpload onUploadSuccess={handleDataUpload} />
          </aside>
        </div>
      </section>

      {salesData.length > 0 && (
        <>

          <FiltersBar
            filters={pendingFilters}
            onFilterChange={handlePendingFiltersChange}
            onSearchChange={handleSearchChange}
            onApply={handleApplyFilters}
            onClearFilters={handleClearFilters}
            uniqueOptions={uniqueOptions}
          />

          <DashboardTable data={currentData} onVisibleColumnsChange={setVisibleColumns} />
          <PaginationControls
            page={currentPage}
            pageSize={pageSize}
            total={filteredData.length}
            onPageChange={setCurrentPage}
          />

          <section className='mt-4 flex justify-between items-center'>
            {/* <ExportButtons data={filteredData} /> */}

            <ExportButtons
              data={filteredData}
              visibleColumns={visibleColumns}
            />

            <div>
              <button
                onClick={handleGoToDashboard}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
                disabled={salesData.length === 0}
              >
                View Sales Dashboard
              </button>
            </div>
          </section>

        </>
      )}
    </div>
  );
}

