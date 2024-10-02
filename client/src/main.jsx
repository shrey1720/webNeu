import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./config/store";
import { HelmetProvider } from 'react-helmet-async';

// hydration of root element goes from here
const rootElement = document.getElementById("root");

if (rootElement.hasChildNodes()) {
  // If the root element has child nodes, we are hydrating a pre-rendered HTML
  hydrateRoot(
    rootElement,
    <HelmetProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </HelmetProvider>
  );
} else {
  // Otherwise, we are doing the initial render
  createRoot(rootElement).render(
    <HelmetProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </HelmetProvider>
  );
}

