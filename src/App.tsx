import "./App.css";
import { Route, Routes } from "react-router-dom";
import { useAuthListener } from "./hooks/useAuthListener";

import Header from "./components/Header/Header";
import HomePage from "./pages/Home/HomePage";
import PokemonPage from "./pages/PokemonPage/PokemonPage";
import AuthPage from "./pages/AuthPage/AuthPage";

import "./styles/global.scss";
const App: React.FC = () => {
  useAuthListener();
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:name" element={<PokemonPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </>
  );
};

export default App;
