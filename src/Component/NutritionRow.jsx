import { Box, Typography } from "@mui/material";

export default function NutritionRow({ label, value }) {
  if (!value) return null;

  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", my: 1 }}>
      <Typography>{label}</Typography>
      <Typography fontWeight="bold">{value}</Typography>
    </Box>
  );
}