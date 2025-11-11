import React from "react";
import PokemonsList from "../../features/pokemons/PokemonsList";
import styles from "./HomePage.module.scss";

const HomePage: React.FC = () => {
  return (
    <main className={styles.container}>
      <PokemonsList />
    </main>
  );
};

export default HomePage;
