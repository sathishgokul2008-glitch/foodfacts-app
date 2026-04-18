import { useSelector } from "react-redux";
import { Container, Grid, Typography } from "@mui/material";
import FoodCard from "../components/FoodCard";

export default function SavedPage() {
  const savedItems = useSelector((state) => state.saved.items);

  return (
    <Container>
      <Typography variant="h4" sx={{ my: 2 }}>
        Saved Items
      </Typography>

      <Grid container spacing={2}>
        {savedItems.map((food) => (
          <Grid item xs={12} sm={6} md={4} key={food.foodId}>
            <FoodCard food={food} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}