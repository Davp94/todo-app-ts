import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { Link } from "react-router-dom";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className={`header header--${theme}`}>
        <div className="header__container">
          <button className="header__logo">Todo App</button>
          <nav className="header__nav">
            <Link to="/" className="header__link">Inicio</Link>
            <Link to="/about" className="header__link">Acerca de</Link>
            <button onClick={toggleTheme} className="header__theme-toogle">
              {theme === "light" ? <Moon /> : <Sun />}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
