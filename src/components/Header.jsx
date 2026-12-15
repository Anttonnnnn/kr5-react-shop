import { AppBar, Badge, Box, Button, Toolbar, Typography } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Link, NavLink } from "react-router-dom";

function Header({ cartCount = 0 }) {
  const navButtonStyles = {
    color: "#f5f5f5",
    fontWeight: 600,
    borderRadius: 2,
    px: 2,
    "&:hover": {
      backgroundColor: "rgba(212, 175, 55, 0.12)",
      color: "primary.main",
    },
    "&.active": {
      color: "primary.main",
      backgroundColor: "rgba(212, 175, 55, 0.12)",
    },
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar
        sx={{
          minHeight: 76,
          px: { xs: 2, md: 5 },
          py: 1.5,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            component={Link}
            to="/"
            variant="h5"
            sx={{
              color: "primary.main",
              fontWeight: 900,
              letterSpacing: 2,
              textDecoration: "none",
              display: "block",
            }}
          >
            SBD STORE
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              letterSpacing: 0.5,
            }}
          >
            Экипировка для силовых тренировок
          </Typography>
        </Box>

        <Box
          component="nav"
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 0.5,
          }}
        >
          <Button
            component={NavLink}
            to="/"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
            sx={navButtonStyles}
          >
            Главная
          </Button>

          <Button
            component={NavLink}
            to="/catalog"
            className={({ isActive }) => (isActive ? "active" : "")}
            sx={navButtonStyles}
          >
            Каталог
          </Button>

          <Button
            component={NavLink}
            to="/cart"
            className={({ isActive }) => (isActive ? "active" : "")}
            sx={navButtonStyles}
            startIcon={
              <Badge
                badgeContent={cartCount}
                color="primary"
                max={99}
                sx={{
                  "& .MuiBadge-badge": {
                    color: "#111111",
                    fontWeight: 800,
                  },
                }}
              >
                <ShoppingCartOutlinedIcon />
              </Badge>
            }
          >
            Корзина
          </Button>

          <Button
            component={NavLink}
            to="/order"
            className={({ isActive }) => (isActive ? "active" : "")}
            sx={navButtonStyles}
          >
            Оформить заявку
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;