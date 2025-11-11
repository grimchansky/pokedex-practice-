import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetUserQuery } from "../../firebase/firestoreApi";
import { useGetTeamQuery } from "../../firebase/teamApi";
import styles from "./UserProfilePage.module.scss";

const UserProfilePage: React.FC = () => {
  const { uid } = useParams<{ uid: string }>();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    error,
  } = useGetUserQuery(uid!, { skip: !uid });
  const { data: team, isLoading: loadingTeam } = useGetTeamQuery(uid!, {
    skip: !uid,
  });

  if (isLoading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>Ошибка загрузки профиля</div>;
  if (!user) return <div className={styles.empty}>Пользователь не найден</div>;

  return (
    <div className={styles.userProfile}>
      <button onClick={() => navigate("/users")} className={styles.backBtn}>
        ⬅ Назад к пользователям
      </button>

      <div className={styles.header}>
        <img
          src={user.photoURL || "/default-avatar.png"}
          alt={user.displayName}
          className={styles.avatar}
        />
        <div className={styles.info}>
          <h2>{user.displayName || "Без имени"}</h2>
          <p className={styles.email}>{user.email}</p>
          <p>
            <strong>Город:</strong> {user.city || "Не указан"}
          </p>
          <p>
            <strong>Телефон:</strong> {user.phone || "Не указан"}
          </p>
        </div>
      </div>

      <div className={styles.teamSection}>
        <h3>Команда покемонов</h3>

        {loadingTeam ? (
          <p className={styles.loading}>Загрузка команды...</p>
        ) : !team || team.length === 0 ? (
          <p className={styles.empty}>У пользователя пока нет покемонов</p>
        ) : (
          <div className={styles.teamGrid}>
            {team.map((p) => (
              <div key={p.id} className={styles.teamCard}>
                <img src={p.image} alt={p.name} />
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfilePage;
