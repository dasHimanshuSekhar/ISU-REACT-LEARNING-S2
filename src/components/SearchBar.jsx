import { useState } from 'react';

function SearchBar() {

  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div>
      <h1>Search Bar</h1>

      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search here..."
      />
      
      <label>Result: {query.toUpperCase()}</label>
    </div>
  );
}

export default SearchBar;