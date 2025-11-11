import { configureStore } from "@reduxjs/toolkit";
import { pokemonsApi } from "../features/pokemons/pokemonsApi";
import { firestoreApi } from "../firebase/firestoreApi";
import { teamApi } from "../firebase/teamApi";
import authReducer from "../features/auth/authSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "auth",
  storage,
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    [pokemonsApi.reducerPath]: pokemonsApi.reducer,
    [firestoreApi.reducerPath]: firestoreApi.reducer,
    [teamApi.reducerPath]: teamApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    })
      .concat(pokemonsApi.middleware)
      .concat(firestoreApi.middleware)
      .concat(teamApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
