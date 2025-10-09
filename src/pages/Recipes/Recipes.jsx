import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Card,
  Button,
  Avatar,
  TextField,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { Fullscreen, ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";

export default function Recipes({ user }) {
  const [recipes, setRecipes] = useState([]);
  const [reviews, setReviews] = useState([
    { name: "Ananya K.", review: "The frozen snacks section is a lifesaver for busy days!" },
    { name: "Rohit S.", review: "Tried the crispy fries and nuggets — tasted like restaurant!" },
    { name: "Priya M.", review: "Loved the frozen momos — quick, tasty, and hygienic!" },
  ]);
  const [comment, setComment] = useState("");

  // 🧊 Reels Data + Refs
  const [reels] = useState([
    { id: 1, video: "/videos/reel1.mp4", title: "Quick Paneer Wrap in 2 mins" },
    { id: 2, video: "/videos/reel2.mp4", title: "Crispy Chicken Nuggets Bowl" },
    { id: 3, video: "/videos/reel3.mp4", title: "Loaded Fries Cheese Mix" },
    { id: 4, video: "/videos/reel4.mp4", title: "Momo Chilli Fusion Blast" },
  ]);

  const reelContainerRef = useRef(null);
  const videoRefs = useRef([]); // ✅ store all video refs

  const scrollReels = (direction) => {
    if (reelContainerRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      reelContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const toggleFullscreen = (videoElement) => {
    if (!videoElement) return;
    if (videoElement.requestFullscreen) {
      videoElement.requestFullscreen();
    } else if (videoElement.webkitRequestFullscreen) {
      videoElement.webkitRequestFullscreen();
    } else if (videoElement.msRequestFullscreen) {
      videoElement.msRequestFullscreen();
    }
  };

  useEffect(() => {
    setRecipes([
      {
        id: 1,
        title: "Cheesy Frozen Paneer Wrap",
        image: "/images/paneerwrap.png",
        ingredients: [
          "Frozen Paneer cubes – 150g",
          "Tortilla or roti – 2",
          "Cheese slice – 1",
          "Onion, lettuce & mayo",
        ],
        method:
          "Heat frozen paneer in butter for 5 mins. Wrap with veggies, cheese & toast both sides till golden.",
      },
      {
        id: 2,
        title: "Crispy Frozen Chicken Nuggets Bowl",
        image: "/images/chicknuggets.png",
        ingredients: [
          "Frozen chicken nuggets – 6 pieces",
          "Steamed rice – 1 cup",
          "Teriyaki or BBQ sauce – 2 tbsp",
          "Spring onion & sesame",
        ],
        method:
          "Air fry nuggets 8 mins. Serve on rice with sauce & garnish. Quick, filling & protein-rich!",
      },
      {
        id: 3,
        title: "Veg Momo Chilli Fusion",
        image: "/images/momchi.png",
        ingredients: [
          "Frozen veg momos – 8 pcs",
          "Chopped onion, capsicum – ½ cup",
          "Chilli garlic sauce – 2 tbsp",
          "Soy sauce – 1 tsp",
        ],
        method:
          "Steam momos for 5 mins. Toss with veggies & sauces for spicy Indo-Chinese flavor!",
      },
      {
        id: 4,
        title: "Loaded Frozen Fries Mix",
        image: "/images/frozff.png",
        ingredients: [
          "Frozen French fries – 1 cup",
          "Cheese sauce – 2 tbsp",
          "Olives & jalapeños",
          "Chilli flakes & herbs",
        ],
        method:
          "Bake fries till golden. Add cheese, olives & herbs for café-style indulgence!",
      },
      {
        id: 5,
        title: "Frozen Soya Tikki Burger",
        image: "/images/soytikki.png",
        ingredients: [
          "Frozen soya patties – 2",
          "Burger buns – 2",
          "Lettuce, tomato, and cheese",
          "Sauce of your choice",
        ],
        method:
          "Grill patties & assemble with veggies, sauces & cheese. Serve hot with fries.",
      },
      {
        id: 6,
        title: "Spicy Frozen Veggie Pasta",
        image: "/images/recipes/veggiepasta.jpg",
        ingredients: [
          "Boiled pasta – 1 cup",
          "Frozen mixed veggies – 1 cup",
          "Olive oil, garlic & herbs",
          "Chilli flakes, cheese",
        ],
        method:
          "Sauté frozen veggies with garlic, add pasta & toss in olive oil. Sprinkle cheese to finish.",
      },
    ]);
  }, []);

  const handlePostReview = () => {
    if (!user) {
      alert("Please log in to post a review!");
      return;
    }
    if (!comment.trim()) return;
    setReviews([{ name: user.name, review: comment }, ...reviews]);
    setComment("");
  };

  return (
    <Box sx={{ p: { xs: 2, md: 6 } }}>
      {/* HERO SECTION */}
      <Box
        sx={{
          backgroundImage: "url('/images/hero-section.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: 3,
          position: "relative",
          overflow: "hidden",
          mb: 8,
          height: { xs: "40vh", md: "55vh" },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.3))",
          }}
        />
        <Box sx={{ position: "relative", zIndex: 2, p: { xs: 4, md: 10 } }}>
          <Typography variant="h3" sx={{ fontWeight: "bold", color: "#FFD54F" }}>
            Frozen Food Fusion Recipes 🍔
          </Typography>
          <Typography sx={{ color: "#fff", mt: 2, fontSize: 18 }}>
            Quick, creative & delicious recipes using frozen ingredients!
          </Typography>
        </Box>
      </Box>

      {/* 🧊 REELS SECTION */}
      <Box sx={{ position: "relative", mb: 8 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 3, color: "#FF6F00", textAlign: "center" }}
        >
          Frozen Food Reels 🎥
        </Typography>

        {/* Left scroll button */}
        <IconButton
          onClick={() => scrollReels("left")}
          sx={{
            position: "absolute",
            left: 10,
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.7)",
            "&:hover": { background: "#FFE082" },
            zIndex: 2,
          }}
        >
          <ArrowBackIos />
        </IconButton>

        {/* Reels container */}
        <Box
          ref={reelContainerRef}
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            scrollBehavior: "smooth",
            pb: 2,
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {reels.map((reel, i) => (
            <Card
              key={reel.id}
              sx={{
                flex: "0 0 250px",
                borderRadius: 4,
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              }}
            >
              <video
                ref={(el) => (videoRefs.current[i] = el)}
                src={reel.video}
                style={{ width: "100%", height: "400px", objectFit: "cover" }}
                controls
                muted
                loop
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  width: "100%",
                  background: "rgba(0,0,0,0.5)",
                  color: "white",
                  p: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography sx={{ fontWeight: "bold", fontSize: "0.9rem" }}>
                  {reel.title}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => toggleFullscreen(videoRefs.current[i])}
                  sx={{ color: "white" }}
                >
                  <Fullscreen fontSize="small" />
                </IconButton>
              </Box>
            </Card>
          ))}
        </Box>

        {/* Right scroll button */}
        <IconButton
          onClick={() => scrollReels("right")}
          sx={{
            position: "absolute",
            right: 10,
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.7)",
            "&:hover": { background: "#FFE082" },
            zIndex: 2,
          }}
        >
          <ArrowForwardIos />
        </IconButton>
      </Box>

      {/* FEATURED RECIPES */}
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", mb: 4, color: "#FF6F00", textAlign: "center" }}
      >
        Trending Frozen Recipes ❄️
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 3,
          overflowX: "auto",
          scrollBehavior: "smooth",
          pb: 2,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {recipes.map((recipe, index) => (
          <Card
            key={index}
            sx={{
              flex: "0 0 340px",
              height: "340px",
              borderRadius: 4,
              position: "relative",
              overflow: "hidden",
              transition: "transform 0.4s ease",
              backgroundImage: `url(${recipe.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              "&:hover": {
                transform: "translateY(-5px)",
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                height: "50%",
                background: "linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.85))",
                color: "white",
                p: 2,
                backdropFilter: "blur(2px)",
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
                {recipe.title}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                Ingredients:
              </Typography>
              <ul style={{ paddingLeft: "1em", fontSize: "0.75rem", margin: "4px 0" }}>
                {recipe.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
              <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                How to Cook:
              </Typography>
              <Typography variant="body2" sx={{ fontSize: "0.75rem" }}>
                {recipe.method}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {/* REVIEWS SECTION */}
      <Box sx={{ mt: 10 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 3, color: "#FF6F00", textAlign: "center" }}
        >
          Community Reviews 💬
        </Typography>

        {user ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              mb: 6,
              maxWidth: 600,
              mx: "auto",
            }}
          >
            <TextField
              label="Write your review..."
              multiline
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              variant="outlined"
            />
            <Button
              onClick={handlePostReview}
              sx={{
                alignSelf: "flex-start",
                px: 3,
                background: "linear-gradient(45deg,#FFB347,#FF6F00)",
                color: "white",
                fontWeight: "bold",
                borderRadius: 3,
                "&:hover": {
                  background: "linear-gradient(45deg,#FFCC33,#FF6F00)",
                },
              }}
            >
              Post Review
            </Button>
          </Box>
        ) : (
          <Typography textAlign="center">
            <Link to="/login" className="text-orange-500 font-bold">
              Sign in
            </Link>{" "}
            to post a review.
          </Typography>
        )}

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
            mt: 4,
          }}
        >
          {reviews.map((r, i) => (
            <Card
              key={i}
              sx={{
                borderRadius: 4,
                p: 2,
                width: 260,
                textAlign: "center",
                boxShadow: "0 4px 15px rgba(255,111,0,0.2)",
                background: "#FFF8E1",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Avatar sx={{ bgcolor: "#FFB347", mb: 1 }}>{r.name[0]}</Avatar>
              <Typography sx={{ fontWeight: "bold", color: "#FF6F00" }}>{r.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {r.review}
              </Typography>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}
