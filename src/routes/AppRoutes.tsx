import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NotFound from "../components/NotFound";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/login";
import { ProtectedRoute } from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
