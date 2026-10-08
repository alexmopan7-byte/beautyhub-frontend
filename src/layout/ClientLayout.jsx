// src/layout/ClientLayout.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import BottomNav from "./components/BottomNav";
import HeaderGlobal from "./components/HeaderGlobal";
import { BaseModal } from "../layout/components/BaseModal"; // Ajusta esta ruta según tus carpetas
import { LogOutForm } from "../features/profiles/components/clientProfile/forms/LogOutForm"; // Ajusta esta ruta
import styles from "./ClientLayout.module.css";

export const ClientLayout = () => {
    // 🔑 ESTADO GLOBAL DE SALIDA: Controla si se abre la confirmación de Logout desde cualquier parte
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

    return (
        <div className={styles.layoutWrapper}>
            {/* 1. HEADER GLOBAL COMPARTIDO: Le pasamos la función para abrir el modal */}
            <HeaderGlobal onOpenLogout={() => setIsLogoutOpen(true)} />

            {/* 2. ÁREA DE CONTENIDO DINÁMICO (Scrollable) */}
            <div className={styles.contentArea}>
                <Outlet />
            </div>

            {/* 3. BARRA DE NAVEGACIÓN INFERIOR COMPARTIDA */}
            <BottomNav />

            {/* =========================================================
               MODAL DE CIERRE DE SESIÓN UNIFICADO PARA TODA LA APP 👑
               ========================================================= */}
            <BaseModal
                isOpen={isLogoutOpen}
                onClose={() => setIsLogoutOpen(false)}
                title="Cerrar Sesión"
            >
                <LogOutForm
                    onConfirm={() => {
                        setIsLogoutOpen(false);
                        console.log("Sesión eliminada con éxito");
                        // En producción aquí harías un: navigate("/login") o borrarías el localStorage
                    }}
                    onClose={() => setIsLogoutOpen(false)}
                />
            </BaseModal>
        </div>
    );
};
