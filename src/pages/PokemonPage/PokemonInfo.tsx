import { Link } from "react-router-dom";
import {
  Header,
  StatsBlock,
  TypeBadges,
  AbilityList,
  TeamButton,
} from "./PokemonParts";
import styles from "./PokemonPage.module.scss";

const PokemonInfo = ({
  data,
  user,
  team,
  inTeam,
  addPokemon,
  removePokemon,
  refetch,
}: any) => {
  return (
    <div className={styles.card}>
      <Header name={data.name} id={data.id} />

      <div className={styles.imageWrapper}>
        <img
          src={data.sprites.front_default}
          alt={data.name}
          className={styles.image}
        />
      </div>

      {user && (
        <TeamButton
          inTeam={inTeam}
          team={team}
          addPokemon={addPokemon}
          removePokemon={removePokemon}
          refetch={refetch}
          data={data}
          user={user}
        />
      )}

      <StatsBlock
        exp={data.base_experience}
        height={data.height}
        weight={data.weight}
      />
      <TypeBadges types={data.types} />
      <AbilityList abilities={data.abilities} />

      <Link to="/" className={styles.backLink}>
        ← Назад
      </Link>
    </div>
  );
};

export default PokemonInfo;
