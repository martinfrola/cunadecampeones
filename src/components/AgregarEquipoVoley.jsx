import React, { useState, useEffect } from "react";
import {
  Typography,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  Button,
  Box,
  Grid
} from "@mui/material";
import { columns } from "../dataTableConfig/equiposVoley";
import { addEquipo, deleteEquipo, getAllEquipos } from "../api/equiposVoley";
import DataTable from "./DataTable";
import { useAviso } from "./AvisoProvider";
import { categories } from "../data/categoriesVoley";
export default function AgregarEquipoVoley() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    getAllEquipos().then((res) => {
      setRows(res);
    });
  }, []);

  const [dataEquipo, setDataEquipo] = useState({
    id: null,
    name: "",
    category: "",
    puntos: 0,
    partidos_ganados: 0,
    partidos_perdidos: 0,
    sets_ganados: 0,
    sets_perdidos: 0,
    puntos_favor: 0,
    puntos_contra: 0,
    zona: null,
  });

  const { exito, error } = useAviso();

  const handleChange = (e) => {
    setDataEquipo({
      ...dataEquipo,
      [e.target.name]: e.target.value,
      id: dataEquipo.id != null ? dataEquipo.id : Math.random(),
    });
  };

  const handleSubmit = async() => {
    dataEquipo.puntos= parseInt(dataEquipo.puntos)
    dataEquipo.partidos_ganados= parseInt(dataEquipo.partidos_ganados)
    dataEquipo.partidos_perdidos= parseInt(dataEquipo.partidos_perdidos)
    dataEquipo.sets_ganados= parseInt(dataEquipo.sets_ganados)
    dataEquipo.sets_perdidos= parseInt(dataEquipo.sets_perdidos)
    dataEquipo.puntos_favor= parseInt(dataEquipo.puntos_favor)
    dataEquipo.puntos_contra= parseInt(dataEquipo.puntos_contra)
    try {
      await addEquipo(dataEquipo)
    } catch (e) {
      error(e)
      return
    }
    exito("Equipo guardado.")
    setDataEquipo({
      id: null,
      name: "",
      category: "",
      puntos: 0,
      partidos_ganados: 0,
      partidos_perdidos: 0,
      sets_ganados: 0,
      sets_perdidos: 0,
      puntos_favor: 0,
      puntos_contra: 0,
      zona: null,
    })
    const existingIndex = rows.findIndex(row => row.id === dataEquipo.id);

    if (existingIndex !== -1) {
      // Si el objeto ya existe, reemplazarlo en su posición actual
      const updatedRows = [...rows];
      updatedRows[existingIndex] = dataEquipo;
      setRows(updatedRows);
    } else {
      // Si el objeto no existe, agregarlo al inicio del array
      setRows(oldRows => [dataEquipo, ...oldRows]);
    }
  };

  const handleEdit = (data) => {
    console.log("llegó:", data)
    setDataEquipo(data)
  }

  const handleDelete = async(data) => {
    try {
      await deleteEquipo(data.id)
    } catch (e) {
      error(e)
      return
    }
    exito("Equipo eliminado.")
    const nuevosEquipos = rows.filter(row => row.id != data.id)
    setRows(nuevosEquipos)
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <Typography variant="h5" sx={{ textAlign: "center", marginBottom: 5 }}>
        Agregar equipo Voley
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <InputLabel id="demo-simple-select-label">Nombre Equipo</InputLabel>
          <TextField
            id="outlined-basic"
            name="name"
            variant="outlined"
            value={dataEquipo.name}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel>Categoría</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            name="category"
            label="Categoría"
            value={dataEquipo.category || ""}
            onChange={(e) => handleChange(e)}
            fullWidth
          >
            <MenuItem disabled value="">
              Seleccionar
            </MenuItem>
            {categories.map(category => (
              <MenuItem key={category.name} value={category.name}>{category.name}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel>Zona</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            name="zona"
            label="Zona"
            value={dataEquipo.zona || ""}
            onChange={(e) => handleChange(e)}
            fullWidth
          >
            <MenuItem disabled value="">
              Seleccionar
            </MenuItem>
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
            <MenuItem value="3">3</MenuItem>
            <MenuItem value="4">4</MenuItem>
            <MenuItem value="5">5</MenuItem>
            <MenuItem value="6">6</MenuItem>
            <MenuItem value="7">7</MenuItem>
            <MenuItem value="8">8</MenuItem>
            <MenuItem value="9">9</MenuItem>
            <MenuItem value="10">10</MenuItem>
          </Select>
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="puntos-label">Puntos</InputLabel>
          <TextField
            id="puntos"
            name="puntos"
            type="number"
            variant="outlined"
            value={dataEquipo.puntos}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="partidos_ganados-label">Partidos ganados</InputLabel>
          <TextField
            id="partidos_ganados"
            name="partidos_ganados"
            type="number"
            variant="outlined"
            value={dataEquipo.partidos_ganados}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="partidos_perdidos-label">Partidos perdidos</InputLabel>
          <TextField
            id="partidos_perdidos"
            name="partidos_perdidos"
            type="number"
            variant="outlined"
            value={dataEquipo.partidos_perdidos}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="partidos_perdidos-label">Sets Ganados</InputLabel>
          <TextField
            id="sets_ganados"
            name="sets_ganados"
            type="number"
            variant="outlined"
            value={dataEquipo.sets_ganados}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="partidos_perdidos-label">Sets Perdidos</InputLabel>
          <TextField
            id="sets_perdidos"
            name="sets_perdidos"
            type="number"
            variant="outlined"
            value={dataEquipo.sets_perdidos}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="puntos_favor-label">Puntos a favor</InputLabel>
          <TextField
            id="puntos_favor"
            name="puntos_favor"
            type="number"
            variant="outlined"
            value={dataEquipo.puntos_favor}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InputLabel id="puntos_contra-label">Puntos en contra</InputLabel>
          <TextField
            id="puntos_contra"
            name="puntos_contra"
            type="number"
            variant="outlined"
            value={dataEquipo.puntos_contra}
            onChange={(e) => handleChange(e)}
            fullWidth
          />
        </Grid>
      </Grid>
      <Box mt={3} textAlign="center" width="100%" display="flex" justifyContent="center" gap={2}>
        <Button
          sx={{ width: "200px" }}
          variant="contained"
          onClick={() => handleSubmit()}
        >
          Guardar Equipo
        </Button>
        <Button
          sx={{ width: "200px" }}
          variant="outlined"
          onClick={() => setDataEquipo({
            id: null,
            name: "",
            category: "",
            puntos: 0,
            partidos_ganados: 0,
            partidos_perdidos: 0,
            puntos_favor: 0,
            puntos_contra: 0,
            zona: null,
          })}
        >
          Crear Nuevo
        </Button>
      </Box>

      <DataTable columns={columns} rows={rows} setData={(data) => handleEdit(data)} onDelete={(data) => handleDelete(data)}/>
    </Box>
  );
}
