import { useFont } from '../../contexts/FontContext/FontContext';
import { FontSize } from '../../types';

function FontSizeSelector() {
  const { fontSize, setFontSize } = useFont();
  return (
    <select aria-label="Tamaño de letra" className="selector" value={fontSize} onChange={(event) => setFontSize(event.target.value as FontSize)}>
      <option value="small">Pequeño</option>
      <option value="medium">Medio</option>
      <option value="normal">Normal</option>
      <option value="large">Grande</option>
      <option value="xlarge">Extragrande</option>
    </select>
  );
}

export default FontSizeSelector;
