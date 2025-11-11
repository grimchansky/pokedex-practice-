import { Link } from "react-router-dom";
import sad from "../../assets/sad-emoji-svgrepo-com.svg";
import styles from "./PageNotFound.module.scss";

const PageNotFound: React.FC = () => {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <img src={sad} alt="Not Found" className={styles.image} />
        <h1>404</h1>
        <p>Ой! Кажется, вы потерялись в tall grass 🌿</p>
        <Link to="/" className={styles.homeButton}>
          Вернуться на главную
        </Link>
      </section>
    </main>
  );
};

export default PageNotFound;
