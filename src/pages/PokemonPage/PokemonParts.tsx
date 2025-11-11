import styles from "./PokemonPage.module.scss";
import typeColors from "../../features/utils/typeColors";

export const Header = ({ name, id }: any) => (
  <div className={styles.header}>
    <h2 className={styles.name}>
      {name}
      <span className={styles.id}>#{id.toString().padStart(3, "0")}</span>
    </h2>
  </div>
);

export const StatsBlock = ({ exp, height, weight }: any) => (
  <div className={styles.stats}>
    <p>
      <b>Опыт:</b> {exp}
    </p>
    <p>
      <b>Рост:</b> {height}
    </p>
    <p>
      <b>Вес:</b> {weight}
    </p>
  </div>
);

export const TypeBadges = ({ types }: any) => (
  <div className={styles.types}>
    <h4>Типы:</h4>
    {types.map((t: any) => (
      <span
        key={t.type.name}
        className={styles.type}
        style={{ backgroundColor: typeColors[t.type.name] }}
      >
        {t.type.name}
      </span>
    ))}
  </div>
);

export const AbilityList = ({ abilities }: any) => (
  <div className={styles.abilities}>
    <h4>Способности:</h4>
    <ul>
      {abilities.map((a: any) => (
        <li key={a.ability.name}>{a.ability.name}</li>
      ))}
    </ul>
  </div>
);

export const TeamButton = ({
  inTeam,
  team,
  addPokemon,
  removePokemon,
  refetch,
  data,
  user,
}: any) => {
  const handleAdd = async () => {
    if (!user) return alert("Войдите, чтобы добавлять покемонов");
    if (!data) return;
    if (team && team.length >= 6)
      return alert("В команде не может быть больше 6 покемонов!");

    const pokemonData = {
      id: data.id,
      name: data.name,
      image: data.sprites.front_default,
      types: data.types.map((t: any) => t.type.name),
      stats: {
        hp: data.stats[0].base_stat,
        attack: data.stats[1].base_stat,
        defense: data.stats[2].base_stat,
      },
    };

    await addPokemon({ uid: user.uid, pokemon: pokemonData });
    refetch();
  };

  const handleRemove = async () => {
    if (!user || !data) return;
    await removePokemon({ uid: user.uid, id: String(data.id) });
    refetch();
  };

  return (
    <button
      onClick={inTeam ? handleRemove : handleAdd}
      disabled={team && !inTeam && team.length >= 6}
      className={`${styles.teamButton} ${inTeam ? styles.remove : styles.add}`}
    >
      {inTeam
        ? "Удалить из команды"
        : team && team.length >= 6
        ? "Команда заполнена"
        : "Добавить в команду"}
    </button>
  );
};
