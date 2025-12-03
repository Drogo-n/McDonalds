import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          McDonalds
        </Link>

        <nav aria-label="Navegação principal">
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <Link to="/" className={styles.navLink}>
                Home
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/cardapio" className={styles.navLink}>
                Cardápio
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/sobre" className={styles.navLink}>
                História
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/contato" className={styles.navLink}>
                Contato
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
