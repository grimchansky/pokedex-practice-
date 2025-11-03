import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  useGetPokemonByNameQuery,
  useGetPokemonsQuery,
} from "../../features/pokemons/pokemonsApi";
import EvolutionChain from "../../features/pokemons/EvolutionChain";
import styles from "./PokemonPage.module.scss";
import typeColors from "../../features/utils/typeColors";
import PokemonNavigation from "../../components/Navigation/PokemonNavigation";

const PokemonPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();

  const { data, isLoading, isError } = useGetPokemonByNameQuery(name || "");
  const { data: listData } = useGetPokemonsQuery({ limit: 1025 });

  if (isLoading) return <div className={styles.card}>Загрузка...</div>;
  if (isError || !data)
    return <div className={styles.card}>Ошибка загрузки покемона</div>;

  const index = listData?.findIndex((p) => p.name === data.name) ?? -1;

  const neighbors = listData?.slice(Math.max(0, index - 3), index + 4) || [];
  const extractId = (url: string) => {
    const match = url.match(/\/pokemon\/(\d+)\//);
    return match ? match[1] : "1";
  };

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        <PokemonNavigation currentId={data.id} pokemons={listData} />
        <div className={styles.card}>
          <div className={styles.header}>
            <h2 className={styles.name}>
              {data.name}{" "}
              <span className={styles.id}>
                #{data.id.toString().padStart(3, "0")}
              </span>
            </h2>
          </div>

          <div className={styles.imageWrapper}>
            <img
              src={data.sprites.front_default}
              alt={data.name}
              className={styles.image}
            />
          </div>

          <div className={styles.stats}>
            <p>
              <b>Опыт:</b> {data.base_experience}
            </p>
            <p>
              <b>Рост:</b> {data.height}
            </p>
            <p>
              <b>Вес:</b> {data.weight}
            </p>
          </div>

          <div className={styles.types}>
            <h4>Типы:</h4>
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
          <div className={styles.abilities}>
            <h4>Способности:</h4>
            <ul>
              {data.abilities.map((a) => (
                <li key={a.ability.name}>{a.ability.name}</li>
              ))}
            </ul>
          </div>

          <Link to="/" className={styles.backLink}>
            ← Назад
          </Link>
        </div>
        <EvolutionChain name={data.name} />
      </div>

      <div className={styles.sidebar}>
        <h3>Похожие покемоны</h3>
        <div className={styles.list}>
          {neighbors.map((p) => {
            const id = extractId(p.url);
            const isActive = p.name === name;
            return (
              <Link
                key={p.name}
                to={`/pokemon/${p.name}`}
                className={`${styles.listItem} ${
                  isActive ? styles.active : ""
                }`}
              >
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                  alt={p.name}
                />
                <span>{p.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PokemonPage;
