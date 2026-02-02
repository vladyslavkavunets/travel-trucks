import Navigation from '../Navigation/Navigation';
import css from './Layout.module.css';

const Layout = ({ children }) => {
  return (
    <div className={css.wrapper}>
      <Navigation />
      <main className={css.main}>{children}</main>
    </div>
  );
};

export default Layout;