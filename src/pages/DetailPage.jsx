import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Paper,
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../store/savedSlice";

export default function DetailPage() {
  const { id } = useParams();
  const [food, setFood] = useState(null);

  const dispatch = useDispatch();
  const savedItems = useSelector((state) => state.saved.items);

  const isSaved = savedItems.some((item) => item.foodId === id);

  useEffect(() => {
    const fetchFood = async () => {
      const res = await fetch(
        `https://api.edamam.com/api/food-database/v2/parser?ingr=${id}`
      );
      const data = await res.json();
      setFood(data);
    };

    fetchFood();
  }, [id]);

  if (!food) return <p>Loading...</p>;

  return (
    <Container>
      <Paper sx={{ p: 3, mt: 2 }}>
        <Typography variant="h4">{id}</Typography>

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() =>
            isSaved
              ? dispatch(removeItem(id))
              : dispatch(addItem({ foodId: id, label: id }))
          }
        >
          {isSaved ? "Remove" : "Save"}
        </Button>
      </Paper>
    </Container>
  );
}