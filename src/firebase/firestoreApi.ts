import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { db } from "./config";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

export type UserDoc = {
  uid: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  city?: string;
  phone?: string;
  provider?: string;
  createdAt?: string;
};

export const firestoreApi = createApi({
  reducerPath: "firestoreApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getUser: builder.query<UserDoc | null, string>({
      async queryFn(uid) {
        try {
          if (!uid) {
            return { error: { status: 400, data: "No UID provided" } as any };
          }
          const ref = doc(db, "users", uid);
          const snap = await getDoc(ref);

          if (!snap.exists()) {
            return { data: null };
          }

          const data = snap.data() as Omit<UserDoc, "uid">;
          return { data: { uid: snap.id, ...data } };
        } catch (error: any) {
          console.error("Firestore API error (getUser):", error);
          return { error: { status: 500, data: error.message } as any };
        }
      },
      providesTags: (_result, _error, uid) => [{ type: "User", id: uid }],
    }),

    getAllUsers: builder.query<UserDoc[], void>({
      async queryFn() {
        try {
          const ref = collection(db, "users");
          const snapshot = await getDocs(ref);
          const data: UserDoc[] = snapshot.docs.map((d) => ({
            uid: d.id,
            ...(d.data() as Omit<UserDoc, "uid">),
          }));
          return { data };
        } catch (error: any) {
          console.error("Firestore API error (getAllUsers):", error);
          return { error: { status: 500, data: error.message } as any };
        }
      },
      providesTags: (result) =>
        result && result.length
          ? result.map((u) => ({ type: "User" as const, id: u.uid }))
          : [{ type: "User" as const, id: "LIST" }],
    }),
  }),
});

export const { useGetUserQuery, useGetAllUsersQuery } = firestoreApi;
