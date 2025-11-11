import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import {
  useGetPokemonByNameQuery,
  useGetPokemonsQuery,
} from "../../features/pokemons/pokemonsApi";
import {
  useAddPokemonMutation,
  useRemovePokemonMutation,
  useGetTeamQuery,
} from "../../firebase/teamApi";
import EvolutionChain from "../../features/pokemons/EvolutionChain";
import PokemonNavigation from "../../components/Navigation/PokemonNavigation";
import PokemonInfo from "./PokemonInfo";
import PokemonSidebar from "./PokemonSidebar";
import styles from "./PokemonPage.module.scss";

const PokemonPage = () => {
  const { name } = useParams<{ name: string }>();
  const { user } = useSelector((state: RootState) => state.auth);

  const { data, isLoading, isError } = useGetPokemonByNameQuery(name || "");
  const { data: listData } = useGetPokemonsQuery({ limit: 1025 });
  const { data: team, refetch } = useGetTeamQuery(user?.uid!, { skip: !user });
  const [addPokemon] = useAddPokemonMutation();
  const [removePokemon] = useRemovePokemonMutation();
  const [inTeam, setInTeam] = useState(false);

  useEffect(() => {
    if (team && data)
      setInTeam(team.some((p) => String(p.id) === String(data.id)));
  }, [team, data]);

  if (isLoading) return <div className={styles.card}>Загрузка...</div>;
  if (isError || !data)
    return <div className={styles.card}>Ошибка загрузки покемона</div>;

  const index = listData?.findIndex((p) => p.name === data.name) ?? -1;
  const neighbors = listData?.slice(Math.max(0, index - 3), index + 4) || [];

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        <PokemonNavigation currentId={data.id} pokemons={listData} />
        <PokemonInfo
          data={data}
          user={user}
          team={team}
          inTeam={inTeam}
          addPokemon={addPokemon}
          removePokemon={removePokemon}
          refetch={refetch}
        />
        <EvolutionChain name={data.name} />
      </div>
      <PokemonSidebar neighbors={neighbors} currentName={name} />
    </div>
  );
};

export default PokemonPage;
