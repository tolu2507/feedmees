import {configureStore} from '@reduxjs/toolkit';
import LoadingReducer from './features/loading';
import ModalReducer from './features/modal';
import Appsettings from './features/satest';
import CartReducer from './features/application/cart';

export const store = configureStore({
  reducer: {
    loading: LoadingReducer,
    modal: ModalReducer,
    appsettings: Appsettings,
    carts: CartReducer,
  },
});

// Get the type of our store variable
export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore['dispatch'];
