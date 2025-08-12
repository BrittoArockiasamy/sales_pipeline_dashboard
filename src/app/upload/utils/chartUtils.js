// upload/utils/chartUtils.js
export const processFilteredChartData = (rawData, filters) => {
  return rawData.reduce((acc, row) => {
    const commitValue = parseFloat(row['Commit Value']) || 0;
    const salesStage = String(row['Sales Stage'] || '').toLowerCase();
    const closedMonth = String(row['Closed Month'] || '').toLowerCase();
    const quarter = String(row['Quarter Detail'] || '').toLowerCase();

    const filterStage = filters.closedWon ? filters.closedWon.toLowerCase() : null;
    const filterMonth = filters.month ? filters.month.toLowerCase() : null;
    const filterQuarter = filters.quarter ? filters.quarter.toLowerCase() : null;

    const stageMatches = !filterStage || salesStage === filterStage;
    const monthMatches = !filterMonth || closedMonth === filterMonth;
    const quarterMatches = !filterQuarter || quarter === filterQuarter;

    if (stageMatches && monthMatches && quarterMatches) {
      // Grouping by closedMonth
      acc[closedMonth] = (acc[closedMonth] || 0) + commitValue;
    }

    return acc;
  }, {});
};



export const getPieChartData = (rawData, selectedMonth) => {
  const yesTotal = rawData
    .filter(row => row["Closed Won"] === "Yes" && row["Closed Month"] === selectedMonth)
    .reduce((sum, row) => sum + Number(row["Commit Value"] || 0), 0);

  const noTotal = rawData
    .filter(row => row["Closed Won"] === "No" && row["Closed Month"] === selectedMonth)
    .reduce((sum, row) => sum + Number(row["Commit Value"] || 0), 0);

  return [
    { name: "Closed Won - Yes", value: yesTotal },
    { name: "Closed Won - No", value: noTotal },
  ];
};


