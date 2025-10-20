import "./index.css";
import App from "./App.tsx";
import type { RouteObject } from "react-router";

const routes: RouteObject[] = [
  {
    id: "/app3",
    path: "/app3",
    element: <App />,
    hydrateFallbackElement: <div>Loading...</div>,
  },
];

export default routes;
