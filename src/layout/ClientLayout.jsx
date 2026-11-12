import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useLogout } from "../features/profiles/hooks/useLogout";

import BottomNav from "./components/BottomNav";
import HeaderGlobal from "./components/HeaderGlobal";
import { BaseModal } from "./components/BaseModal";
import { LogOutForm } from "../features/profiles/components/clientProfile/forms/LogOutForm";

export const ClientLayout = () => {
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

    const handleLogout = useLogout(() => setIsLogoutOpen(false));

    return (
        <div>
            {/* Encabezado global */}
            <HeaderGlobal onOpenLogout={() => setIsLogoutOpen(true)} />

            {/* Contenido de la página */}
            <div>
                <Outlet />
            </div>

            {/* Navegación inferior */}
            <BottomNav />

            {/* Modal global de cierre de sesión */}
            <BaseModal
                isOpen={isLogoutOpen}
                onClose={() => setIsLogoutOpen(false)}
                title="Cerrar Sesión"
            >
                <LogOutForm
                    onConfirm={handleLogout}
                    onClose={() => setIsLogoutOpen(false)}
                />
            </BaseModal>
        </div>
    );
};
