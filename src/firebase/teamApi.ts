import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./config";

export const teamApi = createApi({
  reducerPath: "teamApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Team"],

  endpoints: (builder) => ({
    getTeam: builder.query<any[], string>({
      async queryFn(uid) {
        try {
          const ref = collection(db, "users", uid, "team");
          const snapshot = await getDocs(ref);
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          return { data };
        } catch (e) {
          return { error: e };
        }
      },
      providesTags: ["Team"],
    }),

    addPokemon: builder.mutation<void, { uid: string; pokemon: any }>({
      async queryFn({ uid, pokemon }) {
        try {
          const ref = doc(db, "users", uid, "team", String(pokemon.id));
          await setDoc(ref, { ...pokemon, id: String(pokemon.id) });
          return { data: undefined };
        } catch (e) {
          return { error: e };
        }
      },
      invalidatesTags: ["Team"],
    }),

    removePokemon: builder.mutation<void, { uid: string; id: string | number }>(
      {
        async queryFn({ uid, id }) {
          try {
            const ref = doc(db, "users", uid, "team", String(id));
            await deleteDoc(ref);
            return { data: undefined };
          } catch (e) {
            return { error: e };
          }
        },
        invalidatesTags: ["Team"],
      }
    ),
    clearTeam: builder.mutation<void, string>({
      async queryFn(uid) {
        try {
          const ref = collection(db, "users", uid, "team");
          const snapshot = await getDocs(ref);
          const deletions = snapshot.docs.map((docSnap) =>
            deleteDoc(docSnap.ref)
          );
          await Promise.all(deletions);
          return { data: undefined };
        } catch (e) {
          return { error: e };
        }
      },
      invalidatesTags: ["Team"],
    }),
  }),
});

export const {
  useGetTeamQuery,
  useAddPokemonMutation,
  useRemovePokemonMutation,
  useClearTeamMutation,
} = teamApi;
