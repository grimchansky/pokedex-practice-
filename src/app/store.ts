import { configureStore } from "@reduxjs/toolkit";
import { pokemonsApi } from "../features/pokemons/pokemonsApi";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/es/storage";
import authReducer from "../features/auth/authSlice";

const persistConfig = {
  key: "pokemonsApiCache",
  storage,
  whitelist: [pokemonsApi.reducerPath],
};

const persistedReducer = persistReducer(persistConfig, pokemonsApi.reducer);

export const store = configureStore({
  reducer: {
    [pokemonsApi.reducerPath]: persistedReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(pokemonsApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
