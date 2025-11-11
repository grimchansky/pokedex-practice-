import { Link } from "react-router-dom";
import styles from "./PokemonPage.module.scss";

const PokemonSidebar = ({ neighbors, currentName }: any) => {
  const extractId = (url: string) =>
    url.match(/\/pokemon\/(\d+)\//)?.[1] || "1";

  return (
    <aside className={styles.sidebar}>
      <h3>Похожие покемоны</h3>
      <div className={styles.list}>
        {neighbors.map((p: any) => {
          const id = extractId(p.url);
          const active = p.name === currentName;
          return (
            <Link
              key={p.name}
              to={`/pokemon/${p.name}`}
              className={`${styles.listItem} ${active ? styles.active : ""}`}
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
    </aside>
  );
};

export default PokemonSidebar;
