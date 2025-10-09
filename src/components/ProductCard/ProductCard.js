import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ExploreIcon from "@mui/icons-material/Explore";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  // Correct path to public images
  const imageUrl = process.env.PUBLIC_URL + `/images/${product.image}`;

  return (
    <Card
      sx={{
        width: 220,
        borderRadius: 3,
        boxShadow: 5,
        m: 1,
        transition: "0.3s",
        "&:hover": { transform: "scale(1.05)" },
      }}
    >
      <CardMedia
        component="img"
        height="150"
        image={imageUrl}
        alt={product.name}
        sx={{ objectFit: "cover", borderRadius: 3 }}
      />
      <CardContent>
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.category}
          </Typography>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mt: 1 }}>
            ₹{product.price}
          </Typography>
          <Button
            variant="contained"
            endIcon={<ExploreIcon />}
            sx={{
              mt: 2,
              background: "linear-gradient(45deg, #FFB347, #FFCC33)",
              color: "white",
              fontWeight: "bold",
              borderRadius: 3,
              "&:hover": {
                background: "linear-gradient(45deg, #FFCC33, #FFB347)",
              },
            }}
            onClick={() => navigate(`/products/${product._id}`)}
          >
            Explore
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
