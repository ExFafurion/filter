import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm, clearSearch } from '../store/actions';
import { selectSearchTerm, selectFilterStats } from '../store/selectors';

const SearchBar: React.FC = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);
  const stats = useSelector(selectFilterStats);

  const [localTerm, setLocalTerm] = useState(searchTerm);
  const timerRef = useRef<number | null>(null);

  // Обработка изменения с debounce
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalTerm(value);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      dispatch(setSearchTerm(value));
    }, 300);
  };

  // Очистка поиска
  const handleClear = () => {
    setLocalTerm('');
    dispatch(clearSearch());
    // фокус остаётся на поле
    const input = document.querySelector('input[type="text"]') as HTMLInputElement;
    if (input) input.focus();
  };

  // Синхронизация localTerm при изменении searchTerm извне (например, очистка)
  useEffect(() => {
    if (searchTerm !== localTerm) {
      setLocalTerm(searchTerm);
    }
  }, [searchTerm]);

  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="text"
          placeholder="Поиск услуг..."
          value={localTerm}
          onChange={handleChange}
          style={{ flex: 1, padding: '8px 12px', fontSize: '16px' }}
        />
        {localTerm && (
          <button onClick={handleClear} style={{ padding: '8px 12px' }}>
            ✕
          </button>
        )}
      </div>
      <div style={{ marginTop: '8px', fontSize: '14px', color: '#555' }}>
        Найдено: {stats.found} из {stats.total} услуг
      </div>
    </div>
  );
};

export default SearchBar;