import React from "react";
import { useSelector } from "react-redux";
import {
  useGetTeamQuery,
  useRemovePokemonMutation,
} from "../../firebase/teamApi";
import type { RootState } from "../../app/store";
import styles from "./TeamPage.module.scss";

const TeamPage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { data: team, isLoading } = useGetTeamQuery(user?.uid!, {
    skip: !user,
  });
  const [removePokemon] = useRemovePokemonMutation();

  if (!user)
    return (
      <div className={styles.error}>Авторизуйтесь, чтобы видеть команду</div>
    );

  if (isLoading)
    return <div className={styles.loading}>Загрузка команды...</div>;

  const handleRemove = async (id: string) => {
    if (confirm("Удалить покемона из команды?")) {
      await removePokemon({ uid: user.uid, id });
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Моя команда</h2>

      {(!team || team.length === 0) && (
        <p className={styles.empty}>Пока нет покемонов 😔</p>
      )}

      <div className={styles.grid}>
        {team?.map((p) => (
          <div key={p.id} className={styles.card}>
            <img src={p.image} alt={p.name} className={styles.image} />
            <h3>{p.name}</h3>
            <div className={styles.stats}>
              <p>
                <b>Тип:</b> {p.types?.join(", ")}
              </p>
              <p>
                <b>Атака:</b> {p.stats?.attack}
              </p>
              <p>
                <b>HP:</b> {p.stats?.hp}
              </p>
            </div>
            <button
              onClick={() => handleRemove(p.id)}
              className={styles.remove}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamPage;
