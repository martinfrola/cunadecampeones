import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AgregarEquipo from "../components/AgregarEquipoVoley";
import AgregarPartido from "../components/AgregarPartidoVoley";
import AgregarResultado from "../components/AgregarResultadoVoley";
import { AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Box } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import Logo from '../assests/images/logo_suenos_voley_sin_fondo.png'; // Importar la imagen
import Configuracion from "../components/ConfiguracionVoley";
const AdminVoley = () => {
  const [pageSelected, setPageSelected] = useState("agregarResultado");
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (page) => {
    setPageSelected(page);
    handleClose();
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };

  return (
    <Box sx={{ m: 0 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={handleClick}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Sueños Dorados Voley
          </Typography>
          <img src={Logo} alt="logo Sueños Dorados Vóley" style={{ height: 64, marginRight: 10 }} /> {/* Agregar la imagen en el borde derecho */}
        </Toolbar>
      </AppBar>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => handleMenuItemClick("agregarEquipo")}
          selected={pageSelected === "agregarEquipo"}
        >
          Agregar Equipo
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuItemClick("agregarPartido")}
          selected={pageSelected === "agregarPartido"}
        >
          Agregar Partido
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuItemClick("agregarResultado")}
          selected={pageSelected === "agregarResultado"}
        >
          Agregar Resultado
        </MenuItem>
        <hr style={{ width: "100%", borderColor: "#ddd" }} />
                <MenuItem onClick={() => handleNavigate("/admin-basquet")}>Ir a Basquet</MenuItem>
        
                {/* 🔹 Menú original */}
        <MenuItem
          onClick={() => handleMenuItemClick("configuracion")}
          selected={pageSelected === "configuracion"}
        >
          Configuracion
        </MenuItem>
      </Menu>
      {pageSelected === "agregarEquipo" && <AgregarEquipo />}
      {pageSelected === "agregarPartido" && <AgregarPartido />}
      {pageSelected === "agregarResultado" && <AgregarResultado />}
      {pageSelected === "configuracion" && <Configuracion />}
      
    </Box>
  );
};

export default AdminVoley;
