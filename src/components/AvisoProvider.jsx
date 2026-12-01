import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import PropTypes from "prop-types";

// Avisos al usuario, en un unico lugar. Reemplaza a los alert() que antes
// vivian dentro de src/api: la capa de datos ahora solo lanza errores y es
// cada pantalla la que decide como mostrarlos.

const AvisoContext = createContext(null);

export const useAviso = () => {
  const ctx = useContext(AvisoContext);
  if (!ctx) {
    throw new Error("useAviso tiene que usarse dentro de <AvisoProvider>");
  }
  return ctx;
};

const textoDe = (valor) => {
  if (typeof valor === "string") return valor;
  return valor?.message || String(valor);
};

AvisoProvider.propTypes = {
  children: PropTypes.node,
};

export function AvisoProvider({ children }) {
  const [aviso, setAviso] = useState(null);

  const mostrar = useCallback((tipo, valor) => {
    setAviso({ tipo, texto: textoDe(valor), clave: Date.now() });
  }, []);

  const valor = useMemo(
    () => ({
      exito: (texto) => mostrar("success", texto),
      error: (texto) => mostrar("error", texto),
      info: (texto) => mostrar("info", texto),
      cerrar: () => setAviso(null),
    }),
    [mostrar]
  );

  const cerrar = (_evento, razon) => {
    if (razon !== "clickaway") setAviso(null);
  };

  return (
    <AvisoContext.Provider value={valor}>
      {children}
      <Snackbar
        key={aviso?.clave}
        open={aviso != null}
        // Los errores no se van solos: el que carga tiene que poder leerlos.
        autoHideDuration={aviso?.tipo === "error" ? null : 5000}
        onClose={cerrar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={aviso?.tipo || "info"}
          variant="filled"
          onClose={() => setAviso(null)}
          sx={{ width: "100%" }}
        >
          {aviso?.texto}
        </Alert>
      </Snackbar>
    </AvisoContext.Provider>
  );
}
