import { useTheme } from '../../contexts/ThemeContext/ThemeContext';
import { ThemeName } from '../../types';

function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  return (
    <select aria-label="Tema" className="selector" value={theme} onChange={(event) => setTheme(event.target.value as ThemeName)}>
      <option value="blue">Blanco/Azul</option>
      <option value="dark">Oscuro/Gris</option>
      <option value="green">Verde/Blanco</option>
    </select>
  );
}

export default ThemeSelector;
