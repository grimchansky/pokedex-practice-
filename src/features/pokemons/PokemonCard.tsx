import React from "react";
import { useGetPokemonByNameQuery } from "./pokemonsApi";
import styles from "./PokemonCard.module.scss";
import typeColors from "../utils/typeColors";

interface Props {
  name: string;
}

const PokemonCard: React.FC<Props> = ({ name }) => {
  const { data, isLoading, isError } = useGetPokemonByNameQuery(name);

  if (isLoading) return <div className={styles.skeleton}>Loading...</div>;
  if (isError || !data)
    return <div className={styles.error}>Error loading {name}</div>;

  const paddedId = `#${data.id.toString().padStart(4, "0")}`;

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={data.sprites.front_default}
          alt={data.name}
          className={styles.image}
        />
      </div>

      <p className={styles.id}>{paddedId}</p>
      <h3 className={styles.name}>{data.name}</h3>

      <div className={styles.types}>
        {data.types.map((t) => (
          <span
            key={t.type.name}
            className={styles.type}
            style={{ backgroundColor: typeColors[t.type.name] }}
          >
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCard;
