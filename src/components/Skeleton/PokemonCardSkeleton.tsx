import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./PokemonCardSkeleton.module.scss";

const PokemonCardSkeleton: React.FC = () => {
  return (
    <div className={styles.card}>
      <Skeleton circle width={96} height={96} className={styles.avatar} />
      <Skeleton height={18} width="70%" className={styles.name} />
      <Skeleton height={14} width="50%" className={styles.type} />
    </div>
  );
};

export default PokemonCardSkeleton;
