import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  CardActionArea,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function FoodCard({ food }) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardActionArea onClick={() => navigate(`/food/${food.foodId}`)}>
        <CardMedia
          component="img"
          height="140"
          image={food.image}
          alt={food.label}
        />

        <CardContent>
          <Typography variant="h6">{food.label}</Typography>
          <Chip label={`${food.calories} kcal`} color="primary" />
        </CardContent>
      </CardActionArea>
    </Card>
  );
}