import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// URL da API Back-end
const API_URL = 'http://localhost:3001/contacts';

// Interface do Contato
export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
}

// Interface do Estado
export interface ContactsState {
  items: Contact[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// === AÇÕES ASSÍNCRONAS ===

export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<Contact[]>(API_URL);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addContact = createAsyncThunk(
  'contacts/add',
  async (newContact: Omit<Contact, 'id'>, { rejectWithValue }) => {
    try {
      const response = await axios.post<Contact>(API_URL, newContact);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const editContact = createAsyncThunk(
  'contacts/edit',
  async ({ id, data }: { id: number;  data: Omit<Contact, 'id'> }, { rejectWithValue }) => {
    try {
      const response = await axios.put<Contact>(`${API_URL}/${id}`, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeContact = createAsyncThunk(
  'contacts/remove',
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// === SLICE ===
const initialState: ContactsState = {
  items: [],
  status: 'idle',
  error: null,
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchContacts.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      // ADD
      .addCase(addContact.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // EDIT
      .addCase(editContact.fulfilled, (state, action) => {
        const index = state.items.findIndex(c => c.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      // REMOVE
      .addCase(removeContact.fulfilled, (state, action) => {
        state.items = state.items.filter(c => c.id !== action.payload);
      });
  },
});

export const { clearError } = contactsSlice.actions;
export default contactsSlice.reducer;