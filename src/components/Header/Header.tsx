import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/config";
import type { RootState } from "../../app/store";
import logo from "../../assets/icons/pokemon-23.svg";
import styles from "./Header.module.scss";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

const Header: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/auth";
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="Pokédex" className={styles.logoIcon} />
        </Link>

        <div className={styles.rightSection}>
          <ThemeToggle />
          {user && (
            <div ref={profileRef} className={styles.profileMenuWrap}>
              <button
                className={styles.avatarBtn}
                onClick={() => setProfileOpen((p) => !p)}
              >
                <img
                  src={user.photoURL || "/default-avatar.png"}
                  alt="avatar"
                  className={styles.avatar}
                />
              </button>

              {profileOpen && (
                <div className={styles.dropdown}>
                  <Link to="/profile" onClick={() => setProfileOpen(false)}>
                    👤 Профиль
                  </Link>
                  <Link to="/team" onClick={() => setProfileOpen(false)}>
                    ⚡ Команда
                  </Link>
                  <Link to="/users" onClick={() => setProfileOpen(false)}>
                    👥 Пользователи
                  </Link>
                  <button onClick={handleLogout}>🚪 Выйти</button>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          className={`${styles.burger} ${menuOpen ? styles.active : ""}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Меню"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={`${styles.mobileNav} ${menuOpen ? styles.open : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Главная
        </Link>

        {user && (
          <>
            <Link to="/team" onClick={() => setMenuOpen(false)}>
              Команда
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Профиль
            </Link>
            <Link to="/users" onClick={() => setMenuOpen(false)}>
              Пользователи
            </Link>
            <button onClick={handleLogout}>Выйти</button>
          </>
        )}

        {!user && (
          <Link to="/auth" onClick={() => setMenuOpen(false)}>
            Войти
          </Link>
        )}

        <div className={styles.mobileTheme}>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Header;
