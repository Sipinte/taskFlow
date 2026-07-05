import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TaskProvider } from "./section/task/context/TaskContext";
import "./index.css";
import AppRoutes from "./routes/index.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TaskProvider>
      <AppRoutes />
    </TaskProvider>
  </StrictMode>
);