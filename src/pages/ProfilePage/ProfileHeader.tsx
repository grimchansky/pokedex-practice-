import styles from "./ProfilePage.module.scss";

const ProfileHeader = ({
  userData,
  uploading,
  onAvatarChange,
  onEdit,
  onLogout,
}: any) => (
  <div className={styles.header}>
    <div className={styles.avatarWrap}>
      <label htmlFor="avatarUpload" className={styles.avatarLabel}>
        <img
          src={userData.photoURL?.trim() || "/default-avatar.png"}
          alt="avatar"
          className={`${styles.avatar} ${
            uploading ? styles.avatarUploading : ""
          }`}
        />
        {uploading && <div className={styles.loader}>⏳</div>}
        <input
          id="avatarUpload"
          type="file"
          accept="image/*"
          onChange={onAvatarChange}
          style={{ display: "none" }}
        />
      </label>
    </div>

    <div className={styles.userMain}>
      <h2>{userData.displayName || "Без имени"}</h2>
      <p className={styles.email}>{userData.email}</p>
    </div>

    <div className={styles.headerButtons}>
      <button onClick={onEdit} className={styles.editBtn}>
        ✏️ Редактировать
      </button>
      <button onClick={onLogout} className={styles.logout}>
        Выйти
      </button>
    </div>
  </div>
);

export default ProfileHeader;
