import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { Link } from "react-router-dom";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className={`header header--${theme}`}>
        <div className="header__container">
          <button >Todo App</button>
        </div>
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/about">Acerca de</Link>
          <button onClick={toggleTheme}>{theme === 'light' ? <Moon/> : <Sun/>}</button>
        </nav>
      </header>
    </>
  );
}

export default Header;
