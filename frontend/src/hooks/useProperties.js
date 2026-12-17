import { useState, useEffect } from 'react';
import { getProperties } from '../services/propertyService';
export default function useProperties(params) {
  const [properties, setProperties] = useState([]);
  useEffect(() => {
    getProperties(params).then(res => setProperties(res.data)).catch(console.error);
  }, [params]);
  return { properties };
}
