import React from "react";
import { useGetPokemonsQuery } from "./pokemonsApi";
import PokemonCard from "./PokemonCard";
import styles from "./PokemonsList.module.scss";

const PokemonsList: React.FC = () => {
  const { data, isLoading, isError } = useGetPokemonsQuery({ limit: 20 });

  if (isLoading) {
    return <div>Pokemons loading...</div>;
  }

  if (isError || !data) {
    return <div>Error loading Pokemons</div>;
  }

  return (
    <div className={styles.wrapper}>
      <h2>Pokemons</h2>
      <div className={styles.grid}>
        {data.results.map((pokemon) => (
          <PokemonCard key={pokemon.name} name={pokemon.name} />
        ))}
      </div>
    </div>
  );
};

export default PokemonsList;
