import styles from "./ProfilePage.module.scss";

const ProfileEditModal = ({
  formData,
  setFormData,
  onSave,
  onCancel,
  saving,
}: any) => (
  <div className={styles.modalOverlay}>
    <div className={styles.modal}>
      <h3>Редактирование профиля</h3>
      <form onSubmit={onSave} className={styles.form}>
        <input
          type="text"
          placeholder="Имя"
          value={formData.displayName}
          onChange={(e) =>
            setFormData({ ...formData, displayName: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Город"
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Телефон"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />

        <div className={styles.modalButtons}>
          <button type="button" onClick={onCancel} className={styles.cancelBtn}>
            Отмена
          </button>
          <button type="submit" className={styles.saveBtn} disabled={saving}>
            {saving ? "Сохранение..." : "Сохранить"}
          </button>
        </div>
      </form>
    </div>
  </div>
);

export default ProfileEditModal;
