import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider, db } from "../../firebase/config";
import { doc, setDoc, getDoc } from "firebase/firestore";
import AuthInput from "../../components/AuthInput/AuthInput";
import GoogleButton from "./GoogleButton";
import styles from "./AuthPage.module.scss";

interface AuthFormProps {
  mode: "login" | "register";
  onModeToggle: (mode: "login" | "register") => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, onModeToggle }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || "Без имени",
          city,
          phone,
          photoURL: user.photoURL || "/default-avatar.png",
          createdAt: new Date().toISOString(),
        });
      }
      navigate("/profile");
    } catch (err: any) {
      console.error("Auth error:", err);
      setError(err.message || "Ошибка авторизации");
    }
  };

  return (
    <div className={styles.formBlock}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <AuthInput
          type="email"
          placeholder="Введите email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          mode={mode}
        />

        <AuthInput
          type="password"
          placeholder="Введите пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          mode={mode}
        />

        {mode === "register" && (
          <>
            <AuthInput
              type="text"
              placeholder="Введите город"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              autoComplete="address-level2"
              mode={mode}
            />
            <AuthInput
              type="tel"
              placeholder="Введите номер телефона"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="^\\+?[0-9\\s\\-()]{7,}$"
              autoComplete="tel"
              mode={mode}
            />
          </>
        )}

        {error && <div className={styles.error}>{error}</div>}

        <button type="submit" className={styles.submit}>
          {mode === "login" ? "Войти" : "Зарегистрироваться"}
        </button>

        <GoogleButton />
      </form>

      <button
        onClick={() => onModeToggle(mode === "login" ? "register" : "login")}
        className={styles.toggle}
      >
        {mode === "login"
          ? "Нет аккаунта? Зарегистрируйтесь"
          : "Уже есть аккаунт? Войти"}
      </button>
    </div>
  );
};

export default AuthForm;
