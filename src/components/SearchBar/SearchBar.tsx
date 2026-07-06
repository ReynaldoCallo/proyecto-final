import { FaSearch } from 'react-icons/fa';

function SearchBar({ value, placeholder, onChange }: { value: string; placeholder: string; onChange: (value: string) => void }) {
  return (
    <label className="search-bar">
      <FaSearch />
      <input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export default SearchBar;
