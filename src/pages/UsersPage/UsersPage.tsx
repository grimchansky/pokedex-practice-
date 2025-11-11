import React from "react";
import { useGetAllUsersQuery } from "../../firebase/firestoreApi";
import { Link } from "react-router-dom";
import styles from "./UsersPage.module.scss";

const UsersPage: React.FC = () => {
  const { data: users, isLoading, error } = useGetAllUsersQuery();

  if (isLoading)
    return <div className={styles.loading}>Загрузка пользователей...</div>;
  if (error) return <div className={styles.error}>Ошибка загрузки данных</div>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Пользователи</h2>

      {!users?.length ? (
        <p className={styles.empty}>
          Пока нет зарегистрированных пользователей 😔
        </p>
      ) : (
        <div className={styles.grid}>
          {users.map((u) => (
            <Link to={`/users/${u.uid}`} key={u.uid} className={styles.card}>
              <img
                src={u.photoURL || "/default-avatar.png"}
                alt={u.displayName || "Пользователь"}
                className={styles.avatar}
              />
              <div className={styles.info}>
                <h3>{u.displayName || "Без имени"}</h3>
                <p>{u.email}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default UsersPage;
