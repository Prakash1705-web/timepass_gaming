
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import { AuthProvider } from "./lib/auth";
import { ProfileProvider } from "./context/ProfileContext";

import AppRoutes from "./routes";
import "./index.css";
import { ToasterProvider } from "./components/Toaster";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <ProfileProvider>
            <ToasterProvider>
              <AppRoutes />
            </ToasterProvider>      
          </ProfileProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
);


