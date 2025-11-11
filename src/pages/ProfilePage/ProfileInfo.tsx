import styles from "./ProfilePage.module.scss";

const ProfileInfo = ({ userData }: any) => (
  <div className={styles.infoSection}>
    <h3>Информация</h3>
    <div className={styles.infoGrid}>
      <div className={styles.infoItem}>
        <span>Город:</span>
        <strong>{userData.city || "Не указан"}</strong>
      </div>
      <div className={styles.infoItem}>
        <span>Телефон:</span>
        <strong>{userData.phone || "Не указан"}</strong>
      </div>
    </div>
  </div>
);

export default ProfileInfo;
