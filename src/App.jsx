import { useState, useCallback } from "react";
import { pageWrapper, gridOverlay, glowOrb, container, footer } from "./data/styles";
import { buildSearchQueries } from "./utils/query_builder";
import Header from "./components/Header";
import CategorySelector from "./components/CategorySelector";
import SearchInput from "./components/SearchInput";
import ResultsList from "./components/ResultsList";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [results, setResults] = useState(null);

  const handleSearch = useCallback(() => {
    if (!searchInput.trim() || !selectedCategory) return;
    setResults(buildSearchQueries(selectedCategory, searchInput.trim()));
  }, [searchInput, selectedCategory]);

  const handleBack = useCallback(() => {
    setSelectedCategory(null);
    setSearchInput("");
    setResults(null);
  }, []);

  return (
    <div style={pageWrapper}>
      <div style={gridOverlay} />
      <div style={glowOrb} />
      <div style={container}>
        <Header />
        {!selectedCategory && <CategorySelector onSelect={setSelectedCategory} />}
        {selectedCategory && !results && (
          <SearchInput category={selectedCategory} value={searchInput} onChange={setSearchInput} onSearch={handleSearch} onBack={handleBack} />
        )}
        {results && (
          <ResultsList results={results} searchInput={searchInput} category={selectedCategory} onBack={handleBack} />
        )}
        <div style={footer}>
          FOR AUTHORIZED SECURITY RESEARCH & LEGITIMATE INVESTIGATIONS ONLY<br />
          ALWAYS COMPLY WITH APPLICABLE LAWS AND REGULATIONS
        </div>
      </div>
    </div>
  );
}