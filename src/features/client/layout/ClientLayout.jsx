import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useLogout } from "../hooks/useLogout";

import BottomNav from "../components/client-layout/BottomNav";
import HeaderGlobal from "../components/client-layout/HeaderGlobal";
import { BaseModal } from "../../../shared/BaseModal";
import { LogOutForm } from "../components/forms/LogOutForm";

import styles from "./ClientLayout.module.css";

export const ClientLayout = () => {
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

    const handleLogout = useLogout(() => setIsLogoutOpen(false));

    return (
        <div className={styles.layout}>
            {/* Encabezado global */}
            <HeaderGlobal onOpenLogout={() => setIsLogoutOpen(true)} />

            {/* Contenido de la página */}
            <main className={styles.mainContent}>
                <Outlet />
            </main>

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
