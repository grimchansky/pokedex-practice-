import React, { useEffect, useRef, useCallback, useState } from "react";
import { useLazyGetPokemonsQuery } from "./pokemonsApi";
import type { PokemonListItem } from "./pokemonsApi";
import { Link } from "react-router-dom";
import PokemonCard from "./PokemonCard";
import PokemonCardSkeleton from "../../components/Skeleton/PokemonCardSkeleton";
import styles from "./PokemonsList.module.scss";

const PAGE_SIZE = 20;

const PokemonsList: React.FC = () => {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);

  const [fetchPokemons, { isFetching }] = useLazyGetPokemonsQuery();
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);

  const fetchNextPage = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;

    try {
      const result = await fetchPokemons({ offset, limit: PAGE_SIZE }).unwrap();

      setPokemons((prev) => {
        const merged = [...prev, ...result];
        return merged.filter(
          (p, i, self) => i === self.findIndex((x) => x.name === p.name)
        );
      });

      setOffset((prev) => prev + result.length);
      setHasMore(result.length === PAGE_SIZE);
    } catch (err) {
      console.error("Ошибка загрузки покемонов:", err);
    } finally {
      setInitialLoading(false);
      loadingRef.current = false;
    }
  }, [fetchPokemons, offset, hasMore]);

  useEffect(() => {
    fetchNextPage();
  }, []); // eslint-disable-line

  useEffect(() => {
    if (!sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isFetching) {
          fetchNextPage();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "300px",
      }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, isFetching]);

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Pokédex</h2>

      <div className={styles.grid}>
        {initialLoading || pokemons.length === 0
          ? [...Array(12)].map((_, i) => <PokemonCardSkeleton key={i} />)
          : pokemons.map((pokemon) => (
              <Link
                key={pokemon.name}
                to={`/pokemon/${pokemon.name}`}
                className={`${styles.cardLink} ${styles.fadeIn}`}
              >
                <PokemonCard name={pokemon.name} />
              </Link>
            ))}
      </div>

      {isFetching && pokemons.length > 0 && (
        <div className={styles.loadingRow}>
          {[...Array(4)].map((_, i) => (
            <PokemonCardSkeleton key={`load-${i}`} />
          ))}
        </div>
      )}

      {hasMore && <div ref={sentinelRef} className={styles.sentinel} />}
    </div>
  );
};

export default PokemonsList;
