'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSalesData } from '../context/SalesDataContext';

import GlobalSalesChart from '../components/GlobalSalesChart';
import SalesSummaryTable from '../components/SalesSummaryTable';
import SalesSummaryCards from '../components/SalesSummaryCards';

export const summaryTableColumns = [
  {
    header: 'Quarter',
    accessorKey: 'Quarter Detail',
  },
  {
    header: 'Month',
    accessorKey: 'Closed Month',
  },
  {
    header: 'Target',
    accessorKey: 'Target',
  },
  {
    header: 'Achieved',
    accessorKey: 'Commit Value',
  },
  {
    header: 'Closed Won',
    accessorKey: 'Closed Won',
  },
];

export default function SalesDashboardPage() {
  const { salesData } = useSalesData();
  const router = useRouter();

  useEffect(() => {
    if (!salesData || salesData.length === 0) {
      router.push('/upload');
    }
  }, [salesData]);

  if (!salesData || salesData.length === 0) {
    return null; // Or loading indicator
  }

  return (
    <div className="p-4">
      {/* <h2 className="text-2xl font-bold mb-4">Sales Pipeline Dashboard</h2> */}
      {/* <GlobalSalesChart data={salesData} /> */}
      {/* <SalesSummaryTable data={salesData} columns={summaryTableColumns} />  */}

      <SalesSummaryCards data={salesData} />
    </div>
  );
}
