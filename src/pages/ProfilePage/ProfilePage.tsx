import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useGetUserQuery } from "../../firebase/firestoreApi";
import { useGetTeamQuery, useClearTeamMutation } from "../../firebase/teamApi";
import { signOut } from "firebase/auth";
import { auth, db } from "../../firebase/config";
import { doc, updateDoc } from "firebase/firestore";
import type { RootState } from "../../app/store";
import type { UserDoc } from "../../firebase/firestoreApi";
import { uploadToImgBB } from "../../utils/uploadToImgBB";

import styles from "./ProfilePage.module.scss";
import ProfileHeader from "./ProfileHeader";
import ProfileInfo from "./ProfileInfo";
import ProfileTeam from "./ProfileTeam";
import ProfileEditModal from "./ProfileEditModal";

const ProfilePage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const { data, isLoading, error, refetch } = useGetUserQuery(user?.uid!, {
    skip: !user,
  });
  const { data: team, isLoading: loadingTeam } = useGetTeamQuery(user?.uid!, {
    skip: !user,
  });
  const [clearTeam] = useClearTeamMutation();

  const userData: UserDoc = data || ({} as UserDoc);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: "",
    city: "",
    phone: "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/auth";
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0] || !user?.uid) return;
    const file = e.target.files[0];

    try {
      setUploading(true);
      const imageUrl = await uploadToImgBB(file);
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { photoURL: imageUrl });
      await refetch();
    } catch {
      alert("Ошибка при загрузке аватара 😢");
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = () => {
    if (data) {
      setFormData({
        displayName: data.displayName || "",
        city: data.city || "",
        phone: data.phone || "",
      });
      setIsEditing(true);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;

    try {
      setSaving(true);
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, formData);
      await refetch();
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleClearTeam = async () => {
    if (confirm("Удалить всех покемонов из команды?")) {
      await clearTeam(user!.uid);
    }
  };

  if (!user) return null;
  if (isLoading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>Ошибка загрузки профиля</div>;

  return (
    <div className={styles.profile}>
      <ProfileHeader
        userData={userData}
        uploading={uploading}
        onAvatarChange={handleAvatarChange}
        onEdit={handleEdit}
        onLogout={handleLogout}
      />

      <ProfileInfo userData={userData} />

      <ProfileTeam
        team={team}
        loading={loadingTeam}
        onClearTeam={handleClearTeam}
      />

      {isEditing && (
        <ProfileEditModal
          formData={formData}
          setFormData={setFormData}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
          saving={saving}
        />
      )}
    </div>
  );
};

export default ProfilePage;
