import { Link, NavLink } from 'react-router-dom';
import css from './Navigation.module.css';

const Navigation = () => {
  const buildLinkClass = ({ isActive }) => {
    return `${css.link} ${isActive ? css.active : ''}`;
  };

  return (
    <header className={css.header}>
      <div className={css.container}>
        
        <Link to="/" className={css.logo}>
          TravelTrucks
        </Link>

        <nav className={css.nav}>
          <NavLink to="/" className={buildLinkClass}>
            Home
          </NavLink>
          
          <NavLink to="/catalog" className={buildLinkClass}>
            Catalog
          </NavLink>

          <NavLink to="/favorites" className={buildLinkClass}>
            Favorites
          </NavLink>
        </nav>
        
      </div>
    </header>
  );
};

export default Navigation;