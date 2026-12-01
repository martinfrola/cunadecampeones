import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { ThemeProvider } from "@mui/system";
import { theme } from "./assests/theme";
import { AvisoProvider } from "./components/AvisoProvider";
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <AvisoProvider>
        <RouterProvider router={router} />
      </AvisoProvider>
    </ThemeProvider>
  </React.StrictMode>
);
