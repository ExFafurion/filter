import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setFormField,
  addService,
  updateService,
  cancelEditing,
  setValidationError,
} from '../store/actions';

const ServiceForm: React.FC = () => {
  const dispatch = useDispatch();
  const { name, price, editingId, errors } = useSelector(
    (state: any) => state.form
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация
    let hasError = false;
    if (name.trim().length < 2) {
      dispatch(setValidationError('name', 'Минимум 2 символа'));
      hasError = true;
    }
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      dispatch(setValidationError('price', 'Цена должна быть больше 0'));
      hasError = true;
    }

    if (hasError) return;

    if (editingId) {
      dispatch(updateService(editingId, name.trim(), priceNum));
    } else {
      dispatch(addService(name.trim(), priceNum));
    }
  };

  const handleCancel = () => {
    dispatch(cancelEditing());
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div>
        <label>Название услуги</label>
        <input
          type="text"
          value={name}
          onChange={(e) => dispatch(setFormField('name', e.target.value))}
        />
        {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
      </div>
      <div>
        <label>Цена</label>
        <input
          type="text"
          value={price}
          onChange={(e) => dispatch(setFormField('price', e.target.value))}
        />
        {errors.price && <span style={{ color: 'red' }}>{errors.price}</span>}
      </div>
      <div>
        <button type="submit">{editingId ? 'Сохранить' : 'Добавить'}</button>
        {editingId && (
          <button type="button" onClick={handleCancel}>
            Отмена
          </button>
        )}
      </div>
      {editingId && (
        <div style={{ marginTop: '5px', color: 'blue' }}>
          Редактирование услуги #{editingId}
        </div>
      )}
    </form>
  );
};

export default ServiceForm;