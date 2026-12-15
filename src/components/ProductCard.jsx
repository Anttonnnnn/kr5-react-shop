
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

function ProductCard({ product, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, []);

  function handleAdd(event) {
    event.stopPropagation();

    onAddToCart(product);
    setIsAdded(true);

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setIsAdded(false);
    }, 1200);
  }

  function handleCardClick() {
    navigate(`/catalog/${product.id}`);
  }

  function handleCardKeyDown(event) {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  }

  return (
    <Card
      component="article"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="link"
      tabIndex={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        backgroundColor: "#1b1b1b",
        color: "#f5f5f5",
        border: "1px solid #383838",
        borderRadius: 3,
        cursor: "pointer",
        transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-5px)",
          borderColor: "#c9a45c",
          boxShadow: "0 10px 28px rgba(0,0,0,0.3)",
        },
        "&:focus-visible": {
          outline: "2px solid #d4af37",
          outlineOffset: 3,
        },
      }}
    >
      <Box
        sx={{
          height: 230,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
          backgroundColor: "#242424",
          borderBottom: "1px solid #383838",
        }}
      >
        <Box
          component="img"
          src={product.image}
          alt={product.alt}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          p: 2.5,
          "&:last-child": {
            pb: 2,
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            mb: 1,
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          {product.title}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#bdbdbd",
            lineHeight: 1.6,
            mb: 2,
          }}
        >
          {product.description}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mt: "auto",
            pt: 1,
            color: "#e5e5e5",
            fontSize: 17,
            fontWeight: 500,
          }}
        >
          {product.price.toLocaleString("ru-RU")} ₽
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          color="primary"
          disabled={!product.inStock}
          startIcon={<ShoppingCartOutlinedIcon />}
          onClick={handleAdd}
          sx={{
            minHeight: 44,
            fontWeight: 700,
            color: "#111111",
            "&:hover": {
              backgroundColor: "#dfbd7b",
            },
            "&.Mui-disabled": {
              backgroundColor: "#555555",
              color: "#aaaaaa",
            },
          }}
        >
          {!product.inStock
            ? "Нет в наличии"
            : isAdded
              ? "Добавлено ✓"
              : "Добавить в корзину"}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
