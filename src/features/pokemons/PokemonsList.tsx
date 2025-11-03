import React, { useState, useEffect, useRef, useCallback } from "react";
import { useLazyGetPokemonsQuery } from "./pokemonsApi";
import type { PokemonListItem } from "./pokemonsApi";
import { Link } from "react-router-dom";
import PokemonCard from "./PokemonCard";
import styles from "./PokemonsList.module.scss";

const PokemonsList: React.FC = () => {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [offset, setOffset] = useState(0);

  const [fetchPokemons, { isFetching }] = useLazyGetPokemonsQuery();

  const observerTarget = useRef<HTMLDivElement | null>(null);

  const fetchNextPage = useCallback(async () => {
    if (isFetching) return;
    try {
      const result = await fetchPokemons({ offset, limit: 20 }).unwrap();
      setPokemons((prev) => {
        const merged = [...prev, ...result];
        return merged.filter(
          (p, i, self) => i === self.findIndex((x) => x.name === p.name)
        );
      });
      setOffset((prev) => prev + 20);
    } catch (err) {
      console.error("Ошибка загрузки покемонов:", err);
    }
  }, [offset, fetchPokemons, isFetching]);

  useEffect(() => {
    fetchNextPage();
  }, []);

  useEffect(() => {
    if (!observerTarget.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isFetching) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 }
    );

    observer.observe(observerTarget.current);

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, isFetching]);

  return (
    <div className={styles.wrapper}>
      <h2>Pokemons</h2>

      <div className={styles.grid}>
        {pokemons.map((pokemon) => (
          <Link
            key={pokemon.name}
            to={`/pokemon/${pokemon.name}`}
            className={styles.cardLink}
          >
            <PokemonCard name={pokemon.name} />
          </Link>
        ))}
      </div>

      <div ref={observerTarget} className={styles.infiniteTrigger}>
        {isFetching && <p className={styles.loading}>Загрузка...</p>}
      </div>
    </div>
  );
};

export default PokemonsList;
