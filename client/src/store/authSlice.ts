import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: number;
  userName: string;
  email: string;
  password: string;
}

interface AuthState {
  users: User[];
  currentUser: User | null;
}

const initialState: AuthState = {
  users: [
    { id: 1, userName: 'admin', email: 'admin@gmail.com', password: '123456' },
    { id: 2, userName: 'test', email: 'test@gmail.com', password: '654321' }
  ],
  currentUser: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const user = state.users.find(u => u.email === action.payload.email && u.password === action.payload.password);
      if (user) {
        state.currentUser = user;
      } else {
        state.currentUser = null;
      }
    },
    logout: state => {
      state.currentUser = null;
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
