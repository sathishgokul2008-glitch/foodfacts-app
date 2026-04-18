import { useState } from "react";
import axios from "axios";

export default function useFoodSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchFood = async (query) => {
    if (!query || query.length < 2) {
      setError("Enter at least 2 characters");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        "https://world.openfoodfacts.org/cgi/search.pl",
        {
          params: {
            search_terms: query,
            json: true,
          },
        }
      );

      const filtered = res.data.products.filter(
        (p) => p.product_name
      );

      setResults(filtered);
    } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, searchFood };
}