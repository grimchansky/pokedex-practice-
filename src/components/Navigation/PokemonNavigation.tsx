import React from "react";
import { Link } from "react-router-dom";
import styles from "./PokemonNavigation.module.scss";
import type { PokemonListItem } from "../../features/pokemons/pokemonsApi";

interface Props {
  currentId: number;
  pokemons: PokemonListItem[] | undefined;
}

const extractId = (url: string) => {
  const match = url.match(/\/pokemon\/(\d+)\//);
  return match ? parseInt(match[1], 10) : 1;
};

const PokemonNavigation: React.FC<Props> = ({ currentId, pokemons }) => {
  if (!pokemons || pokemons.length === 0) return null;

  const total = pokemons.length;
  const prevId = currentId === 1 ? total : currentId - 1;
  const nextId = currentId === total ? 1 : currentId + 1;

  const prevPokemon = pokemons.find((p) => extractId(p.url) === prevId);
  const nextPokemon = pokemons.find((p) => extractId(p.url) === nextId);

  return (
    <div className={styles.navbar}>
      {prevPokemon && (
        <Link to={`/pokemon/${prevPokemon.name}`} className={styles.navButton}>
          <span className={styles.arrow}>←</span>
          <span className={styles.id}>#{String(prevId).padStart(3, "0")}</span>
          <span className={styles.name}>{prevPokemon.name}</span>
        </Link>
      )}

      {nextPokemon && (
        <Link to={`/pokemon/${nextPokemon.name}`} className={styles.navButton}>
          <span className={styles.name}>{nextPokemon.name}</span>
          <span className={styles.id}>#{String(nextId).padStart(3, "0")}</span>
          <span className={styles.arrow}>→</span>
        </Link>
      )}
    </div>
  );
};

export default PokemonNavigation;
