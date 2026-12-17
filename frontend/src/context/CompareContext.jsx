import { createContext, useState, useContext, useCallback } from 'react';
import toast from 'react-hot-toast';

const CompareContext = createContext(null);

const MAX_COMPARE = 3;

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState([]);

  const addToCompare = useCallback((property) => {
    setCompareList((prev) => {
      if (prev.find((p) => p.id === property.id)) {
        toast('Already in compare list');
        return prev;
      }
      if (prev.length >= MAX_COMPARE) {
        toast.error(`You can compare up to ${MAX_COMPARE} properties`);
        return prev;
      }
      toast.success('Added to compare');
      return [...prev, property];
    });
  }, []);

  const removeFromCompare = useCallback((propertyId) => {
    setCompareList((prev) => prev.filter((p) => p.id !== propertyId));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareList([]);
  }, []);

  const isInCompare = useCallback(
    (propertyId) => compareList.some((p) => p.id === propertyId),
    [compareList]
  );

  return (
    <CompareContext.Provider
      value={{ compareList, addToCompare, removeFromCompare, clearCompare, isInCompare }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
