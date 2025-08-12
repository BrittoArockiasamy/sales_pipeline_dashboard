export function createChartData(salesData) {
  // Extract monthly-wise target vs actual from the uploaded data
  return salesData.map(row => ({
    month: row['Closed Month'],
    actual: row['Closed Won'] === 'Yes' ? row['Commit Value'] : 0,
    target: row['Target'] ?? 0, // use 0 if target not present
  }));
}

export function createSummaryData(salesData) {
  // Group/aggregate or just return raw data for now
  return salesData;
}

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
