import { Routes, Route } from "react-router-dom";
import LoginPage from "../features/auth/LoginPage";
import BoardPage from "../features/board/BoardPage";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import { BoardProvider } from "../features/board/BoardContext";

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <BoardProvider>
                            <BoardPage />
                        </BoardProvider>
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}
