

'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const SalesDataContext = createContext();

export function SalesDataProvider({ children }) {
  const [salesData, setSalesData] = useState([]);
  const [selectedAccountData, setSelectedAccountData] = useState([]);

  // Load from localStorage on initial mount
  useEffect(() => {
    const savedData = localStorage.getItem('salesData');
    if (savedData) {
      try {
        setSalesData(JSON.parse(savedData));
      } catch (err) {
        console.error('Failed to parse sales data from localStorage', err);
      }
    }
  }, []);

  // Save to localStorage on update
  useEffect(() => {
    if (salesData && salesData.length > 0) {
      localStorage.setItem('salesData', JSON.stringify(salesData));
    }
  }, [salesData]);

  return (
    <SalesDataContext.Provider
      value={{ salesData, setSalesData, selectedAccountData, setSelectedAccountData }}
    >
      {children}
    </SalesDataContext.Provider>
  );
}

export const useSalesData = () => {
  const context = useContext(SalesDataContext);


  if (!context) {
    return {
      salesData: [],
      selectedAccountData: [],
      setSelectedAccountData: () => {},
      setSalesData: () => {},
    };
  }

  return context;
};