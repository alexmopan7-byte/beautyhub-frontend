import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";

export function useLogout(onCloseModal) {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = useCallback(async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        } finally {
            onCloseModal();
            navigate("/", { replace: true });
        }
    }, [logout, navigate, onCloseModal]);

    return handleLogout;
}
