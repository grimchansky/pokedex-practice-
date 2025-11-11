import styles from "./AuthPage.module.scss";

interface LoggedInCardProps {
  user: any;
  onLogout: () => void;
}

const LoggedInCard: React.FC<LoggedInCardProps> = ({ user, onLogout }) => {
  const userInfo = user.displayName?.includes("|")
    ? user.displayName.split("|").map((s: string) => s.trim())
    : [];

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Вы вошли как</h2>
        <p className={styles.email}>{user.email}</p>

        {userInfo.length === 2 && (
          <div className={styles.userInfo}>
            <p>
              <strong>Город:</strong> {userInfo[0]}
            </p>
            <p>
              <strong>Телефон:</strong> {userInfo[1]}
            </p>
          </div>
        )}

        <button onClick={onLogout} className={styles.logout}>
          Выйти
        </button>
      </div>
    </div>
  );
};

export default LoggedInCard;
