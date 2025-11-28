import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import Tailwind styles first
import "./index.css";

// Fix MUI style injection order
import { StyledEngineProvider } from "@mui/material/styles";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <StyledEngineProvider injectFirst>
      <App />
    </StyledEngineProvider>
  </React.StrictMode>
);
