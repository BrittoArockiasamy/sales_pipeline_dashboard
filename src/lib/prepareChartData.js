export function prepareChartData(filteredData, groupByField = 'Quarter Detail') {
  const groupedData = {};

  filteredData.forEach(row => {
    const groupKey = String(row[groupByField] || '').trim().toLowerCase();
    const commitValue = parseFloat(row['Commit Value']) || 0;

    if (!groupedData[groupKey]) {
      groupedData[groupKey] = 0;
    }

    groupedData[groupKey] += commitValue;
  });

  return Object.entries(groupedData).map(([name, value]) => ({
    name: name.toUpperCase(),
    value: Number(value.toFixed(2)),
  }));
}
