import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonDetails {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  abilities: { ability: { name: string } }[];
  sprites: { front_default: string };
  types: { type: { name: string } }[];
}

export const pokemonsApi = createApi({
  reducerPath: "pokemonsApi",
  tagTypes: ["Pokemon", "PokemonList"],
  baseQuery: fetchBaseQuery({
    baseUrl: "https://pokeapi.co/api/v2/",
  }),
  refetchOnFocus: true,
  refetchOnReconnect: true,
  keepUnusedDataFor: 300,
  endpoints: (build) => ({
    getPokemons: build.query<
      PokemonListItem[],
      { offset?: number; limit?: number }
    >({
      query: ({ offset = 0, limit = 20 }) =>
        `pokemon?offset=${offset}&limit=${limit}`,
      transformResponse: (response: PokemonListResponse) => response.results,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ name }) => ({
                type: "Pokemon" as const,
                id: name,
              })),
              { type: "PokemonList", id: "LIST" },
            ]
          : [{ type: "PokemonList", id: "LIST" }],
    }),

    getPokemonByName: build.query<PokemonDetails, string>({
      query: (name) => `pokemon/${name}`,
      providesTags: (result, error, name) => [{ type: "Pokemon", id: name }],
    }),
    getPokemonSpecies: build.query<
      { evolution_chain: { url: string } },
      string
    >({
      query: (name) => `pokemon-species/${name}`,
    }),

    getEvolutionChain: build.query<any, string>({
      query: (url) => url.replace("https://pokeapi.co/api/v2/", ""),
    }),
  }),
});

export const {
  useGetPokemonsQuery,
  useGetPokemonByNameQuery,
  useLazyGetPokemonsQuery,
  useGetPokemonSpeciesQuery,
  useGetEvolutionChainQuery,
} = pokemonsApi;
