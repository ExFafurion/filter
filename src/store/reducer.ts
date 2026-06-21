import type { Service, FormState, FilterState } from '../types';
import {
  ADD_SERVICE,
  UPDATE_SERVICE,
  DELETE_SERVICE,
  SET_FORM_FIELD,
  START_EDITING,
  CANCEL_EDITING,
  CLEAR_FORM,
  SET_VALIDATION_ERROR,
  SET_SEARCH_TERM,
  CLEAR_SEARCH,
} from './actions';
import { nanoid } from 'nanoid';

interface RootState {
  services: { items: Service[] };
  form: FormState;
  filter: FilterState;
}

const initialServices: Service[] = [
  { id: '1', name: 'Уборка', price: 1000 },
  { id: '2', name: 'Ремонт', price: 5000 },
  { id: '3', name: 'Доставка', price: 300 },
];

const initialState: RootState = {
  services: { items: initialServices },
  form: {
    name: '',
    price: '',
    editingId: null,
    errors: {},
  },
  filter: {
    searchTerm: '',
  },
};

export const rootReducer = (state = initialState, action: any): RootState => {
  switch (action.type) {
    case ADD_SERVICE: {
      const { name, price } = action.payload;
      const newService: Service = {
        id: nanoid(),
        name,
        price,
      };
      return {
        ...state,
        services: { items: [...state.services.items, newService] },
        form: { ...initialState.form },
      };
    }

    case UPDATE_SERVICE: {
      const { id, name, price } = action.payload;
      const updatedItems = state.services.items.map((s) =>
        s.id === id ? { ...s, name, price } : s
      );
      return {
        ...state,
        services: { items: updatedItems },
        form: { ...initialState.form },
      };
    }

    case DELETE_SERVICE: {
      const { id } = action.payload;
      const newItems = state.services.items.filter((s) => s.id !== id);
      const newForm =
        state.form.editingId === id
          ? { ...initialState.form }
          : { ...state.form };
      return {
        ...state,
        services: { items: newItems },
        form: newForm,
      };
    }

    case SET_FORM_FIELD: {
      const { field, value } = action.payload;
      return {
        ...state,
        form: {
          ...state.form,
          [field]: value,
          errors: { ...state.form.errors, [field]: undefined },
        },
      };
    }

    case START_EDITING: {
      const { service } = action.payload;
      return {
        ...state,
        form: {
          name: service.name,
          price: String(service.price),
          editingId: service.id,
          errors: {},
        },
      };
    }

    case CANCEL_EDITING:
    case CLEAR_FORM:
      return {
        ...state,
        form: { ...initialState.form },
      };

    case SET_VALIDATION_ERROR: {
      const { field, error } = action.payload;
      return {
        ...state,
        form: {
          ...state.form,
          errors: { ...state.form.errors, [field]: error },
        },
      };
    }

    case SET_SEARCH_TERM: {
      return {
        ...state,
        filter: {
          searchTerm: action.payload.searchTerm,
        },
      };
    }

    case CLEAR_SEARCH: {
      return {
        ...state,
        filter: {
          searchTerm: '',
        },
      };
    }

    default:
      return state;
  }
};