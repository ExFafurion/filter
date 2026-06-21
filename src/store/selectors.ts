import { createSelector } from 'reselect';

// Базовые селекторы (без типов)
export const selectServices = (state: any) => state.services.items;
export const selectSearchTerm = (state: any) => state.filter.searchTerm;

// Отфильтрованный список
export const selectFilteredServices = createSelector(
  [selectServices, selectSearchTerm],
  (services, searchTerm) => {
    if (!searchTerm.trim()) {
      return services;
    }
    const lowerSearch = searchTerm.toLowerCase();
    return services.filter((service: any) =>
      service.name.toLowerCase().includes(lowerSearch)
    );
  }
);

// Статистика фильтрации
export const selectFilterStats = createSelector(
  [selectFilteredServices, selectServices],
  (filtered, all) => ({
    found: filtered.length,
    total: all.length,
  })
);