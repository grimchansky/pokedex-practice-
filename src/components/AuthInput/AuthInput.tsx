import React from "react";
import styles from "./AuthInput.module.scss";

interface AuthInputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  autoComplete?: string;
  mode?: "login" | "register";
  pattern?: string;
}

const AuthInput: React.FC<AuthInputProps> = ({
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoComplete = "off",
  mode = "login",
}) => {
  return (
    <div className={styles.wrapper}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${styles.input} ${
          mode === "register" ? styles.registerInput : styles.loginInput
        } ${error ? styles.errorInput : ""}`}
        autoComplete={autoComplete}
        required
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};

export default AuthInput;
