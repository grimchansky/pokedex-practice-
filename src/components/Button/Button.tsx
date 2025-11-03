import React from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, fullWidth, ...props }) => {
  return (
    <button
      className={`${styles.button} ${fullWidth ? styles.fullWidth : ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
