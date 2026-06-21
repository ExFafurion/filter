import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteService, startEditing } from '../store/actions';
import { selectFilteredServices } from '../store/selectors';

const ServiceList: React.FC = () => {
  const dispatch = useDispatch();
  const services = useSelector(selectFilteredServices);

  const handleDelete = (id: string) => {
    if (window.confirm('Удалить услугу?')) {
      dispatch(deleteService(id));
    }
  };

  const handleEdit = (id: string) => {
    const service = services.find((s) => s.id === id);
    if (service) {
      dispatch(startEditing(service));
    }
  };

  if (services.length === 0) {
    return <p>Услуги не найдены</p>;
  }

  return (
    <div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {services.map((s) => (
          <li
            key={s.id}
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              borderBottom: '1px solid #ccc',
              padding: '8px 0',
            }}
          >
            <span>
              {s.name} — {s.price} ₽
            </span>
            <button onClick={() => handleEdit(s.id)}>Редактировать</button>
            <button onClick={() => handleDelete(s.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceList;