import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {RootState} from '../store';

// Define a type for the slice state
export interface LoadingState {
  loading: boolean;
}

// Define the initial state using that type
const initialState: LoadingState = {
  loading: false,
};

export const loadingSlice = createSlice({
  name: 'loading',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {setLoading} = loadingSlice.actions;

export const loadingState = (state: RootState) => state.loading.loading;

export default loadingSlice.reducer;
