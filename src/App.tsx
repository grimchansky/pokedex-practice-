import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuthListener } from "./hooks/useAuthListener";
import type { RootState } from "./app/store";

import Header from "./components/Header/Header";
import HomePage from "./pages/Home/HomePage";
import PokemonPage from "./pages/PokemonPage/PokemonPage";
import AuthPage from "./pages/AuthPage/AuthPage";
import PageNotFound from "./pages/PageNotFound/PageNotFound";
import ProfilePage from "./pages/ProfilePage/ProfilePage";

import "./styles/global.scss";
import type { JSX } from "react";
import TeamPage from "./pages/TeamPage/TeamPage";
import UsersPage from "./pages/UsersPage/UsersPage";
import UserProfilePage from "./pages/UserProfilePage/UserProfilePage";

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const { user } = useSelector((state: RootState) => state.auth);
  return user ? children : <Navigate to="/auth" />;
};

const App: React.FC = () => {
  useAuthListener();
  const { user, loading } = useSelector((state: RootState) => state.auth);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "4rem" }}>Загрузка...</div>
    );
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:name" element={<PokemonPage />} />
        <Route
          path="/auth"
          element={user ? <Navigate to="/profile" replace /> : <AuthPage />}
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/:uid" element={<UserProfilePage />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
};

export default App;
