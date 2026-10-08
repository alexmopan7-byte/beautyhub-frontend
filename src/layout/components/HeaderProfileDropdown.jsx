import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { userMock } from "../../mocks/userMock"; // Ajusta la ruta según tus carpetas
import { User, Store, Settings, LogOut, Calendar, Heart } from "lucide-react";
import shared from "./HeaderGlobal.module.css";
import styles from "./HeaderProfileDropdown.module.css";

export function HeaderProfileDropdown({ onTriggerLogout }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const { personalInfo, loyaltyProgram, favoritesCount } = userMock;

    // Cierra el dropdown si el usuario hace clic afuera de la tarjeta
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Función centralizada para navegar y cerrar el dropdown
    const handleNavigation = (path, state = null) => {
        navigate(path, { state }); // Pasamos el estado opcional (para abrir modales en el destino)
        setIsOpen(false);
    };

    return (
        <div className={styles.profileWidgetContainer} ref={dropdownRef}>
            {/* Botón de Avatar original */}
            <button
                type="button"
                className={shared.profileButton}
                aria-label="Abrir menú de cuenta"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
            >
                <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={shared.profileButtonIcon}
                    aria-hidden="true"
                >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </button>

            {/* TARJETA FLOTANTE */}
            {isOpen && (
                <div className={styles.dropdownMenu} role="menu">
                    <div className={styles.userBrief}>
                        <img
                            src={personalInfo.avatarUrl}
                            alt=""
                            className={styles.briefAvatar}
                        />
                        <div className={styles.textMeta}>
                            <span className={styles.name}>
                                Hola, {personalInfo.firstName}
                            </span>
                            <span className={styles.tierBadge}>
                                Club {loyaltyProgram.currentTier}
                            </span>
                        </div>
                    </div>

                    <ul className={styles.menuList}>
                        {/* 🔄 MODO PROFESIONAL */}
                        <li>
                            <button
                                type="button"
                                className={`${styles.menuItem} ${styles.switchRoleItem}`}
                                onClick={() =>
                                    console.log("Cambiando a BusinessLayout...")
                                }
                            >
                                <span className={styles.iconWrapper}>
                                    <Store size={16} />
                                </span>
                                <span>Modo Profesional</span>
                            </button>
                        </li>

                        {/* MI PERFIL COMPLETO */}
                        <li>
                            <Link to="/perfil" className={styles.menuItem}>
                                <span className={styles.iconWrapper}>
                                    <User size={16} />
                                </span>

                                <span>Mi Perfil Completo</span>
                            </Link>
                        </li>

                        {/* MIS CITAS / RESERVAS */}
                        <li>
                            <Link to="/citas" className={styles.menuItem}>
                                <span className={styles.iconWrapper}>
                                    <Calendar size={16} />
                                </span>

                                <span>Mis Citas</span>
                            </Link>
                        </li>

                        {/* MIS FAVORITOS (Usa el estado para avisarle a la otra página que abra el modal) 🔑 */}
                        <li>
                            <button
                                type="button"
                                className={styles.menuItem}
                                onClick={() =>
                                    handleNavigation("/perfil", {
                                        openModal: "favoritos",
                                    })
                                }
                            >
                                <span className={styles.iconWrapper}>
                                    <Heart size={16} />
                                </span>
                                <span>Mis Favoritos</span>
                            </button>
                        </li>

                        {/* CONFIGURACIÓN / AJUSTES RÁPIDOS 🔑 */}
                        <li>
                            <button
                                type="button"
                                className={styles.menuItem}
                                onClick={() =>
                                    handleNavigation("/perfil", {
                                        openModal: "configuracion",
                                    })
                                }
                            >
                                <span className={styles.iconWrapper}>
                                    <Settings size={16} />
                                </span>
                                <span>Configuración</span>
                            </button>
                        </li>

                        {/* CERRAR SESIÓN */}
                        <li>
                            <button
                                type="button"
                                className={`${styles.menuItem} ${styles.logoutItem}`}
                                onClick={() => {
                                    setIsOpen(false);
                                    onTriggerLogout();
                                }}
                            >
                                <span className={styles.iconWrapper}>
                                    <LogOut size={16} />
                                </span>
                                <span>Cerrar Sesión</span>
                            </button>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
}
