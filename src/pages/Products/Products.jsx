import React, { useState, useEffect } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import {
  Grid,
  Typography,
  Box,
  CircularProgress,
  TextField,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import Footer from "../../components/Footer/Footer";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Veg", "Non-Veg"];

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();

        const updatedData = data.map((product) => ({
          ...product,
          type: product.type || "Veg",
          category: product.category || "Snacks",
          image: product.image?.includes("/")
            ? product.image.split("/").pop()
            : product.image,
        }));

        setProducts(updatedData);
        setFilteredProducts(updatedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  useEffect(() => {
    let filtered = products;

    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (p) =>
          p.category?.toLowerCase() === activeCategory.toLowerCase() ||
          p.type?.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [searchTerm, activeCategory, products]);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" sx={{ textAlign: "center", mt: 5 }}>
        {error}
      </Typography>
    );

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
      {/* Title Animation */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 3,
            color: "#FF6F00",
            textShadow: "1px 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          Products
        </Typography>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            mb: 4,
            alignItems: "center",
          }}
        >
          <TextField
            label="Search Products..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              flex: 1,
              minWidth: 150,
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
              },
            }}
          />

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              mt: { xs: 1, sm: 0 },
            }}
          >
            {categories.map((cat, index) => (
              <motion.div
                key={cat}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={activeCategory === cat ? "contained" : "outlined"}
                  onClick={() => setActiveCategory(cat)}
                  size="small"
                  sx={{
                    background:
                      activeCategory === cat
                        ? "linear-gradient(45deg, #FFB347, #FFCC33)"
                        : "white",
                    color: activeCategory === cat ? "white" : "#FF6F00",
                    borderColor: "#FFB347",
                    fontWeight: "bold",
                    borderRadius: 3,
                    "&:hover": {
                      background:
                        activeCategory === cat
                          ? "linear-gradient(45deg, #FFCC33, #FFB347)"
                          : "#FFF3E0",
                    },
                  }}
                >
                  {cat}
                </Button>
              </motion.div>
            ))}
          </Box>
        </Box>
      </motion.div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <Typography>No products found</Typography>
      ) : (
        <motion.div
          layout
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <Grid container spacing={2}>
            {filteredProducts.map((product, index) => (
              <Grid item xs={12} sm={6} md={3} key={product._id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Footer />
      </motion.div>
    </Box>
  );
}
