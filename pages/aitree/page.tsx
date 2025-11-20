// frontend/pages/aitree/index.tsx
import React from "react";
import { Provider } from "react-redux";
import App from "./index";
import { store } from "@/store/roadmap";

const AiTreePage: React.FC = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

export default AiTreePage;