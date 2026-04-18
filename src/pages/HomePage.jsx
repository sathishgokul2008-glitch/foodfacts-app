import { useState } from "react";
import { Container, TextField, Button } from "@mui/material";
import FoodList from "../components/FoodList";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [foods, setFoods] = useState([]);

  const searchFood = async () => {
    const res = await fetch(
      `https://api.edamam.com/api/food-database/v2/parser?ingr=${query}`
    );
    const data = await res.json();

    setFoods(
      data.hints.map((item) => ({
        foodId: item.food.foodId,
        label: item.food.label,
        image: item.food.image,
        calories: item.food.nutrients.ENERC_KCAL,
      }))
    );
  };

  return (
    <Container sx={{ mt: 2 }}>
      <TextField
        fullWidth
        label="Search Food"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <Button sx={{ mt: 2 }} variant="contained" onClick={searchFood}>
        Search
      </Button>

      <FoodList foods={foods} />
    </Container>
  );
}