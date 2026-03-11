import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {RootState} from '../store';

// Define a type for the slice state
export interface modalState {
  modal: boolean;
  comp: any;
}

// Define the initial state using that type
const initialState: modalState = {
  modal: false,
  comp: null,
};

export const modalSlice = createSlice({
  name: 'modal',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setmodal: (state, action: PayloadAction<boolean>) => {
      state.modal = action.payload;
    },
    setcomp: (state, action: PayloadAction<any>) => {
      state.comp = action.payload;
    },
  },
});

export const {setmodal,setcomp} = modalSlice.actions;

export const modalState = (state: RootState) => state.modal;

export default modalSlice.reducer;
