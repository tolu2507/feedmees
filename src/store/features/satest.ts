import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import color from '../../navigators/color';
import {RootState} from '../store';

// Define a type for the slice state
export interface AppsettingState {
  themecolor: string;
  error: boolean;
  tabmodal: boolean;
  focus: string;
  countrycode: {
    name: string;
    flag: string;
    code: string;
  };
  token: string;
  verifyType: 'email' | 'google';
}

// Define the initial state using that type
const initialState: AppsettingState = {
  themecolor: color.green,
  error: false,
  tabmodal: false,
  focus: '',
  countrycode: {
    name: '',
    flag: '',
    code: '',
  },
  token: '',
  verifyType: 'email',
};

export const appsettingSlice = createSlice({
  name: 'appsettings',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setThemecolor: (state, action: PayloadAction<string>) => {
      state.themecolor = action.payload;
      return state;
    },
    setError: (state, action: PayloadAction<boolean>) => {
      state.error = action.payload;
      return state;
    },
    setTabModal: (state, action: PayloadAction<boolean>) => {
      state.tabmodal = action.payload;
      return state;
    },
    setFocus: (state, action: PayloadAction<string>) => {
      state.focus = action.payload;
      return state;
    },
    setCountryCode: (
      state,
      action: PayloadAction<{
        name: string;
        flag: string;
        code: string;
      }>,
    ) => {
      state.countrycode = action.payload;
      return state;
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      return state;
    },
    setVerifyType: (state, action: PayloadAction<'email' | 'google'>) => {
      state.verifyType = action.payload;
      return state;
    },
  },
});

export const {
  setThemecolor,
  setError,
  setTabModal,
  setFocus,
  setCountryCode,
  setToken,
  setVerifyType,
} = appsettingSlice.actions;

export const appsettingState = (state: RootState) => state.appsettings;

export default appsettingSlice.reducer;
