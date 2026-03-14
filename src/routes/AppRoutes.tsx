import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";

import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Bikes from "@/pages/Bikes";
import Rentals from "@/pages/Rentals";
import Problems from "@/pages/Problems";
import NotFound from "@/pages/NotFound";

export default function AppRoutes() {
    return (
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

            <Route
                path="/bikes"
                element={
                    <ProtectedRoute>
                        <Bikes />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/rentals"
                element={
                    <ProtectedRoute>
                        <Rentals />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/problems"
                element={
                    <ProtectedRoute>
                        <Problems />
                    </ProtectedRoute>
                }
            />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}