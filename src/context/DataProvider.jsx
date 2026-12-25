import React, { useState, useEffect } from "react";
import { DataContext } from "./DataContext";

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({ categories: [], products: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch data (simulate fetching from `db.json`)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/db.json"); // Adjust path as needed
        if (!response.ok) throw new Error("Failed to load products");
        setData(await response.json());
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <DataContext.Provider value={{ ...data, loading, error }}>
      {children}
    </DataContext.Provider>
  );
};
