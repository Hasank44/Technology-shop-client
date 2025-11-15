import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
    persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import userSlice from './userSlice';
import productSlice from './productSlice';
import cartSlice from './cartSlice';

const persistConfig = {
  key: 'Technology Shop',
  version: 1,
  storage,
}
const rootReducer = combineReducers({
  user: userSlice,
  products: productSlice,
  carts: cartSlice,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})
export default store;