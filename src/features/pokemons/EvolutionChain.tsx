import React, { useEffect, useState } from "react";
import {
  useGetPokemonSpeciesQuery,
  useGetEvolutionChainQuery,
  useGetPokemonByNameQuery,
} from "./pokemonsApi";
import { Link } from "react-router-dom";
import styles from "./EvolutionChain.module.scss";
import typeColors from "../utils/typeColors";

interface ChainNode {
  species: { name: string };
  evolves_to: ChainNode[];
}

interface Props {
  name: string;
}

const EvolutionChain: React.FC<Props> = ({ name }) => {
  const { data: speciesData, isSuccess: speciesOk } =
    useGetPokemonSpeciesQuery(name);

  const { data: chainData } = useGetEvolutionChainQuery(
    speciesData?.evolution_chain?.url ?? "",
    { skip: !speciesOk }
  );

  const [chainList, setChainList] = useState<string[]>([]);

  useEffect(() => {
    if (!chainData?.chain) return;
    const names: string[] = [];
    const traverse = (node: ChainNode) => {
      names.push(node.species.name);
      node.evolves_to.forEach(traverse);
    };
    traverse(chainData.chain);
    setChainList(names);
  }, [chainData]);

  if (!chainList.length) return null;

  return (
    <div className={styles.wrapper}>
      <h3>Эволюция</h3>
      <div className={styles.chain}>
        {chainList.map((pokemon, index) => (
          <React.Fragment key={pokemon}>
            <EvolutionStage name={pokemon} />
            {index < chainList.length - 1 && (
              <span className={styles.arrow}>➜</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// --- карточка эволюции ---
const EvolutionStage: React.FC<{ name: string }> = ({ name }) => {
  const { data } = useGetPokemonByNameQuery(name);

  if (!data) return null;

  const paddedId = `#${data.id.toString().padStart(4, "0")}`;

  return (
    <Link to={`/pokemon/${data.name}`} className={styles.stage}>
      <div className={styles.circle}>
        <img
          src={data.sprites.front_default}
          alt={data.name}
          className={styles.image}
        />
      </div>
      <div className={styles.meta}>
        <p className={styles.name}>
          {data.name} <span className={styles.id}>{paddedId}</span>
        </p>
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
    </Link>
  );
};

export default EvolutionChain;
