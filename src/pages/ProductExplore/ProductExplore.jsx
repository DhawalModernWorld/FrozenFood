import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Grid,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import Footer from "../../components/Footer/Footer";

export default function ProductExplore() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [similarProducts, setSimilarProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/products/${id}`);
        const data = await res.json();
        setProduct(data);

        const res2 = await fetch(
          `http://localhost:5000/products?category=${data.category}`
        );
        const data2 = await res2.json();
        setSimilarProducts(data2.filter((p) => p._id !== data._id));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (!product)
    return (
      <Typography sx={{ textAlign: "center", mt: 5 }}>
        Product not found
      </Typography>
    );

  const imageUrl = process.env.PUBLIC_URL + `/images/${product.image}`;

  const tips = [
    {
      title: "Quick Breakfast Ideas",
      desc: "Healthy and delicious breakfasts in under 10 minutes.",
      image: "/images/tip1.png",
    },
    {
      title: "Easy Snacks & Bites",
      desc: "Quick recipes for snacks and treats anytime.",
      image: "/images/tip2.png",
    },
  ];

  // Framer variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const fadeScale = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Box sx={{ p: { xs: 2, md: 6 } }}>
        {/* Product Details Section */}
        <Grid container spacing={4}>
          {/* Left: Product Image */}
          <Grid item xs={12} md={5}>
            <motion.div variants={fadeScale} initial="hidden" animate="visible">
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 3,
                  boxShadow: 4,
                  width: "100%",
                  maxWidth: 450,
                  mx: "auto",
                }}
              >
                <motion.img
                  src={imageUrl}
                  alt={product.name}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    width: "100%",
                    height: "auto",
                    cursor: "zoom-in",
                  }}
                />
                <Chip
                  icon={<LocalOfferIcon />}
                  label="Best Seller"
                  color="warning"
                  sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    fontWeight: "bold",
                  }}
                />
              </Box>
            </motion.div>
          </Grid>

          {/* Right: Scrollable Product Info */}
          <Grid item xs={12} md={7}>
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <Box
                sx={{
                  maxHeight: "70vh",
                  overflowY: "auto",
                  pr: 2,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <Typography
                  variant="h4"
                  sx={{ fontWeight: "bold", color: "#FFD700" }}
                >
                  {product.name}
                </Typography>
                <Typography variant="subtitle1" sx={{ color: "#555555" }}>
                  Category: <strong>{product.category}</strong> | Type:{" "}
                  <strong>{product.type}</strong>
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", color: "#4CAF50" }}
                >
                  ₹{product.price}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "#333333", lineHeight: 1.6 }}
                >
                  {product.description}
                </Typography>
              </Box>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 3 }}>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      variant="contained"
                      startIcon={<ShoppingCartIcon />}
                      sx={{
                        background: "linear-gradient(45deg, #FFB347, #FFCC33)",
                        color: "white",
                        fontWeight: "bold",
                        px: 3,
                        "&:hover": {
                          background: "linear-gradient(45deg, #FFCC33, #FFB347)",
                          boxShadow: "0 6px 20px rgba(255,184,71,0.6)",
                        },
                      }}
                    >
                      Add to Cart
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      variant="contained"
                      sx={{
                        background: "#FF6F00",
                        color: "white",
                        fontWeight: "bold",
                        px: 3,
                        "&:hover": { background: "#FF8C00" },
                      }}
                    >
                      Buy Now
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      variant="contained"
                      component="a"
                      href={`https://www.amazon.in/s?k=${encodeURIComponent(
                        product.name
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        backgroundColor: "#FF9900",
                        color: "#111",
                        fontWeight: "bold",
                        px: 3,
                        display: "flex",
                        alignItems: "center",
                        "&:hover": { backgroundColor: "#FFB347" },
                      }}
                    >
                      <img
                        src="/images/amazon-logo.jpg"
                        alt="Amazon"
                        style={{ width: 24, height: 24, marginRight: 8 }}
                      />
                      Shop with Amazon
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      variant="contained"
                      component="a"
                      href={`https://www.bigbasket.com/ps/?q=${encodeURIComponent(
                        product.name
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        backgroundColor: "#F26522",
                        color: "white",
                        fontWeight: "bold",
                        px: 3,
                        display: "flex",
                        alignItems: "center",
                        "&:hover": { backgroundColor: "#FF7F50" },
                      }}
                    >
                      <img
                        src="/images/bigbasket-logo.jpg"
                        alt="BigBasket"
                        style={{ width: 24, height: 24, marginRight: 8 }}
                      />
                      Shop with BigBasket
                    </Button>
                  </motion.div>
                </Box>
              </motion.div>
            </motion.div>
          </Grid>
        </Grid>

        {/* Tips / Blog Row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              mt: 10,
              borderRadius: 3,
              p: 4,
              display: "flex",
              gap: 4,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                variants={fadeScale}
                initial="hidden"
                whileInView="visible"
                whileHover={{ scale: 1.03 }}
                viewport={{ once: true }}
              >
                <Box
                  sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: 4,
                    background: "#fff",
                    color: "black",
                    width: { xs: "100%", md: "45%" },
                  }}
                >
                  <Box sx={{ position: "relative" }}>
                    <img
                      src={tip.image}
                      alt={tip.title}
                      style={{ width: "100%", height: 180, objectFit: "cover" }}
                    />
                    <Chip
                      icon={<LocalOfferIcon />}
                      label="Tip"
                      color="warning"
                      sx={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        fontWeight: "bold",
                      }}
                    />
                  </Box>
                  <Box sx={{ p: 2 }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", mb: 1 }}
                    >
                      {tip.title}
                    </Typography>
                    <Typography variant="body2">{tip.desc}</Typography>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* More Similar Products */}
        {similarProducts.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true }}
          >
            <Box sx={{ mt: 10 }}>
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", mb: 4, textAlign: "center" }}
              >
                More Similar Products
              </Typography>
              <Grid container spacing={4}>
                {similarProducts.map((p, idx) => (
                  <Grid item xs={12} sm={6} md={3} key={p._id}>
                    <motion.div
                      variants={fadeScale}
                      initial="hidden"
                      whileInView="visible"
                      whileHover={{ scale: 1.05 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Box
                        sx={{
                          borderRadius: 3,
                          overflow: "hidden",
                          boxShadow: 4,
                          background: "#fff",
                          color: "black",
                        }}
                      >
                        <img
                          src={process.env.PUBLIC_URL + `/images/${p.image}`}
                          alt={p.name}
                          style={{
                            width: "100%",
                            height: 180,
                            objectFit: "cover",
                          }}
                        />
                        <Box sx={{ p: 2 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: "bold", mb: 1 }}
                          >
                            {p.name}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            ₹{p.price}
                          </Typography>
                          <Button
                            variant="contained"
                            sx={{
                              background:
                                "linear-gradient(45deg, #FFB347, #FFCC33)",
                              color: "white",
                              fontWeight: "bold",
                              px: 2,
                              py: 0.8,
                              "&:hover": {
                                background:
                                  "linear-gradient(45deg, #FFCC33, #FFB347)",
                              },
                            }}
                            component={Link}
                            to={`/products/${p._id}`}
                          >
                            View Product
                          </Button>
                        </Box>
                      </Box>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </motion.div>
        )}

        <Footer />
      </Box>
    </motion.div>
  );
}
