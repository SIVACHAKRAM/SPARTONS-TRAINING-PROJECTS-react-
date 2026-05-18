type searchBarProps = {
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
}

function SearchBar({ placeholder, value, onChange }: searchBarProps) {
    return (
        <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        />
    );
}
export default SearchBar;