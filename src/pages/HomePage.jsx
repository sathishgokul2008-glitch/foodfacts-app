import SearchBar from "../components/SearchBar";
import FoodList from "../components/FoodList";
import useFoodSearch from "../hooks/useFoodSearch";
import ErrorMessage from "../components/ErrorMessage";

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div>
      <SearchBar onSearch={searchFood} />

      {error && <ErrorMessage message={error} />}
      {loading && <p>Loading...</p>}

      {!loading && results.length === 0 && <p>Search food above</p>}

      <FoodList products={results} />
    </div>
  );
}

export default HomePage;