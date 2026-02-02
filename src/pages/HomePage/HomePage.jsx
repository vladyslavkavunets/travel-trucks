import { Link } from 'react-router-dom';
import css from './HomePage.module.css';

const HomePage = () => {
  return (
    <div className={css.hero}>
      <h1 className={css.title}>Campers of your dreams</h1>
      <p className={css.subtitle}>You can find everything you want in our catalog</p>
      <Link to="/catalog" className={css.button}>
        View Now
      </Link>
    </div>
  );
};

export default HomePage;