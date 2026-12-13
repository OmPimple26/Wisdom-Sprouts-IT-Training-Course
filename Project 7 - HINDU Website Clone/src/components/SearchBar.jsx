import { useState } from "react";
import { useNews } from "../context/NewsContext";

const SearchBar = () => {
  const [query, setQuery] = useState("");

  const { searchNews } = useNews();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    searchNews(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    searchNews("");
  };

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for news, topics and headlines..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query && (
        <button
          type="button"
          className="clear-search"
          onClick={handleClear}
        >
          Clear
        </button>
      )}

      <button type="submit" className="search-btn">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
