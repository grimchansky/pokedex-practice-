import React from "react";
import PokemonsList from "../../features/pokemons/PokemonsList";

const HomePage: React.FC = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Pokédex</h1>
      <PokemonsList />
    </div>
  );
};

export default HomePage;
