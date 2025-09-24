import { createSlice } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = { value: 0 };

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => {
      state.value += 1;
    },
    decrement: state => {
      state.value -= 1;
    },
    randomValue: state => {
      state.value = Math.floor(Math.random() * 100);
    },
    reset: state => {
      state.value = 0;
    }
  }
});

export const { increment, decrement, randomValue, reset } = counterSlice.actions;
export default counterSlice.reducer;

