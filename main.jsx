import React from "react";
import ReactDOM from "react-dom/client";
import LifeRPGMamba from "./LifeRPG_Mamba.jsx";

// Polyfill window.storage (le composant utilise window.storage.get/set pour persister)
// On le redirige vers localStorage pour fonctionner dans un navigateur normal.
if (!window.storage) {
  window.storage = {
    async get(key) {
      const v = localStorage.getItem(key);
      return v === null ? null : { value: v };
    },
    async set(key, value) {
      localStorage.setItem(key, value);
      return { ok: true };
    },
  };
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LifeRPGMamba />
  </React.StrictMode>
);
