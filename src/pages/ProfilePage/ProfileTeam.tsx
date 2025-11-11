import styles from "./ProfilePage.module.scss";

const ProfileTeam = ({ team, loading, onClearTeam }: any) => (
  <div className={styles.section}>
    <div className={styles.teamHeader}>
      <h3>Моя команда</h3>
      {team?.length ? (
        <button
          onClick={onClearTeam}
          className={styles.clearTeam}
          disabled={loading}
        >
          🗑 Очистить
        </button>
      ) : null}
    </div>

    {loading ? (
      <p>Загрузка команды...</p>
    ) : !team || team.length === 0 ? (
      <p className={styles.empty}>Пока нет покемонов</p>
    ) : (
      <div className={styles.teamGrid}>
        {team.map((p: any) => (
          <div key={p.id} className={styles.teamCard}>
            <img src={p.image} alt={p.name} />
            <span>{p.name}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default ProfileTeam;
