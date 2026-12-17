import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./pages.css";
import "./welcome/stage.css";
import "./showcase.css";
import "./collaboration.css";

const logo = import.meta.env.BASE_URL + "aporiax-logo-clean.png";
document.documentElement.style.setProperty("--ax-logo-mask", 'url("' + logo + '")');
createRoot(document.getElementById("root")).render(<React.StrictMode><App logo={logo} /></React.StrictMode>);
