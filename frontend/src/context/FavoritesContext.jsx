import { createContext, useState, useContext, useCallback, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchFavorites();
    } else {
      setFavoriteIds(new Set());
    }
  }, [isAuthenticated]);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const res = await api.get('/favorites/');
      const ids = new Set((res.data.results || res.data).map((f) => f.property));
      setFavoriteIds(ids);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = useCallback(async (propertyId) => {
    if (!isAuthenticated) {
      return false; // caller should redirect to login
    }
    if (favoriteIds.has(propertyId)) {
      try {
        // find the favorite by property id and delete
        const res = await api.get('/favorites/');
        const favorites = res.data.results || res.data;
        const fav = favorites.find((f) => f.property === propertyId);
        if (fav) await api.delete(`/favorites/${fav.id}/`);
        setFavoriteIds((prev) => {
          const next = new Set(prev);
          next.delete(propertyId);
          return next;
        });
        return false;
      } catch {
        return favoriteIds.has(propertyId);
      }
    } else {
      try {
        await api.post('/favorites/', { property: propertyId });
        setFavoriteIds((prev) => new Set([...prev, propertyId]));
        return true;
      } catch {
        return favoriteIds.has(propertyId);
      }
    }
  }, [isAuthenticated, favoriteIds]);

  const isFavorite = useCallback(
    (propertyId) => favoriteIds.has(propertyId),
    [favoriteIds]
  );

  return (
    <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite, isFavorite, loading, fetchFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
