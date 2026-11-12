import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { ArrowLeft, LayoutDashboard, Menu, X } from "lucide-react";

import styles from "./BusinessLayout.module.css";

// =========================================================
// NAVEGACIÓN PROFESIONAL
// =========================================================

const professionalLinks = [
    {
        to: "/profesional",
        label: "Inicio",
        icon: LayoutDashboard,
        end: true,
    },
];

function ProfessionalNavigation({ onNavigate }) {
    return (
        <nav
            id="professional-navigation"
            className={styles.navigation}
            aria-label="Navegación profesional"
        >
            <p className={styles.sectionTitle}>ESPACIO PROFESIONAL</p>

            {professionalLinks.map((item) => {
                const Icon = item.icon;

                return (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ""}`
                        }
                    >
                        <Icon size={20} aria-hidden="true" />
                        <span>{item.label}</span>
                    </NavLink>
                );
            })}

            <Link to="/" className={styles.backLink} onClick={onNavigate}>
                <ArrowLeft size={18} aria-hidden="true" />
                <span>Volver al modo cliente</span>
            </Link>
        </nav>
    );
}

// =========================================================
// BUSINESS LAYOUT
// =========================================================

export function BusinessLayout() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef(null);
    const navigationRef = useRef(null);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Cierre del menú móvil mediante Escape.
    useEffect(() => {
        if (!isMenuOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
                menuButtonRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    // Evita mantener el foco dentro de la navegación al cerrarla.
    useEffect(() => {
        if (!isMenuOpen) return;

        const handleOutsideClick = (event) => {
            if (
                !navigationRef.current?.contains(event.target) &&
                !menuButtonRef.current?.contains(event.target)
            ) {
                closeMenu();
            }
        };

        document.addEventListener("pointerdown", handleOutsideClick);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
        };
    }, [isMenuOpen]);

    return (
        <div className={styles.businessLayout}>
            {/* Acceso directo al contenido */}
            <a href="#main-content" className={styles.skipLink}>
                Saltar al contenido principal
            </a>

            {/* Encabezado */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Link
                        to="/profesional"
                        className={styles.brand}
                        aria-label="BeautyHub Profesional, panel principal"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className={styles.logoIcon}
                            aria-hidden="true"
                        >
                            <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10 0-5.523-4.477-10-10-10 5.523 0 10-4.477 10-10z" />
                        </svg>

                        <span className={styles.brandName}>
                            Beauty<span>Hub</span>
                        </span>

                        <span className={styles.brandContext}>Profesional</span>
                    </Link>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        className={styles.menuButton}
                        aria-label={
                            isMenuOpen
                                ? "Cerrar navegación"
                                : "Abrir navegación"
                        }
                        aria-expanded={isMenuOpen}
                        aria-controls="professional-navigation"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                    >
                        {isMenuOpen ? (
                            <X size={23} aria-hidden="true" />
                        ) : (
                            <Menu size={23} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </header>

            {/* Estructura principal */}
            <div className={styles.body}>
                <aside
                    ref={navigationRef}
                    className={`${styles.sidebar} ${
                        isMenuOpen ? styles.sidebarOpen : ""
                    }`}
                >
                    <ProfessionalNavigation onNavigate={closeMenu} />
                </aside>

                <main id="main-content" className={styles.main} tabIndex="-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
