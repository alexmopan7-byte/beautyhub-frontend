import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { UserAuthenticatedMenu } from "./UserAuthenticatedMenu";
import { GuestLoginMenu } from "./GuestLoginMenu";

import shared from "./HeaderGlobal.module.css";
import styles from "./HeaderProfileDropdown.module.css";

export function HeaderProfileDropdown({ onTriggerLogout }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const { user, isAuthenticated, isLoading, login } = useAuth();

    // Cerrar el menú cuando se hace clic fuera del componente.
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleNavigation = (path, state = null) => {
        navigate(path, { state });
        setIsOpen(false);
    };

    // Conecta el formulario con el sistema de autenticación.
    const handleLogin = async (email, password) => {
        return await login(email, password);
    };

    return (
        <div className={styles.profileWidgetContainer} ref={dropdownRef}>
            {/* Botón del avatar */}
            <button
                type="button"
                className={shared.profileButton}
                aria-label="Abrir menú de cuenta"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((previous) => !previous)}
            >
                {isAuthenticated && user?.avatarUrl ? (
                    <img
                        src={user.avatarUrl}
                        alt={user.firstName ?? "Usuario"}
                        style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            objectFit: "cover",
                        }}
                    />
                ) : (
                    // Conserva aquí tu SVG actual.
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={shared.profileButtonIcon}
                        aria-hidden="true"
                    >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                )}
            </button>

            {/* Menú según el estado de autenticación */}
            {isOpen && (
                <div className={styles.dropdownMenu} role="menu">
                    {isAuthenticated && user ? (
                        <UserAuthenticatedMenu
                            user={user}
                            onNavigate={handleNavigation}
                            onTriggerLogout={onTriggerLogout}
                            onClose={() => setIsOpen(false)}
                        />
                    ) : (
                        <GuestLoginMenu
                            onLogin={handleLogin}
                            isLoading={isLoading}
                            onClose={() => setIsOpen(false)}
                        />
                    )}
                </div>
            )}
        </div>
    );
}
