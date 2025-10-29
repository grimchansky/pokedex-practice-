import React from "react";
import { useGetPokemonByNameQuery } from "./pokemonsApi";
import styles from "./PokemonCard.module.scss";

interface Props {
  name: string;
}

const PokemonCard: React.FC<Props> = ({ name }) => {
  const { data, isLoading, isError } = useGetPokemonByNameQuery(name);

  if (isLoading) {
    return <div>Loading pokemon...</div>;
  }

  if (isError || !data) {
    return <div>Error loading pokemon</div>;
  }

  return (
    <div className={styles.card}>
      <img
        src={data.sprites.front_default}
        alt={data.name}
        className={styles.image}
      />
      <h3 className={styles.name}>{data.name}</h3>
      <p>{data.weight}</p>
      <p>{data.height}</p>
    </div>
  );
};

export default PokemonCard;
