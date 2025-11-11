import { useState } from "react";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/config";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../app/store";
import styles from "./AuthPage.module.scss";
import AuthForm from "./AuthForm";
import LoggedInCard from "./LoggedInCard";

const AuthPage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [mode, setMode] = useState<"login" | "register">("login");
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/auth", { replace: true });
  };

  if (user) return <LoggedInCard user={user} onLogout={handleLogout} />;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>
          {mode === "login" ? "Вход" : "Регистрация"}
        </h2>

        <AuthForm mode={mode} onModeToggle={setMode} />
      </div>
    </div>
  );
};

export default AuthPage;
