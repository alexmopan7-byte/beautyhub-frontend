import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
    Link,
    NavLink,
    Outlet,
    useLocation,
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    ArrowLeft,
    LayoutDashboard,
    Menu,
    X,
    Plus,
    Pencil,
    Images,
    Scissors,
} from "lucide-react";

import { useMyBusinesses } from "../hooks/useMyBusinesses";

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
    {
        to: "/profesional/negocios/nuevo",
        label: "Publicar negocio",
        icon: Plus,
        end: true,
    },
];

function getBusinessDestination(pathname, businessId) {
    const basePath = `/profesional/negocios/${businessId}`;

    if (pathname.endsWith("/editar")) {
        return `${basePath}/editar`;
    }

    if (pathname.endsWith("/galeria")) {
        return `${basePath}/galeria`;
    }

    // Las alternativas y las imágenes pertenecen a una oferta específica.
    // Al cambiar de negocio regresamos a su sección de servicios.
    if (/\/servicios\/[^/]+(?:\/imagenes)?\/?$/.test(pathname)) {
        return `${basePath}/servicios`;
    }

    if (pathname.endsWith("/servicios")) {
        return `${basePath}/servicios`;
    }

    return basePath;
}

function ProfessionalNavigation({
    businesses,
    currentBusiness,
    onBusinessChange,
    onNavigate,
}) {
    return (
        <nav
            id="professional-navigation"
            className={styles.navigation}
            aria-label="Navegación profesional"
        >
            <div className={styles.navigationHeader}>
                <p
                    id="professional-navigation-title"
                    className={styles.sectionTitle}
                >
                    ESPACIO PROFESIONAL
                </p>
            </div>

            {/* Navegación general */}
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

            {/* Navegación contextual */}
            {currentBusiness && (
                <>
                    <div className={styles.navigationDivider} />

                    <p
                        className={`${styles.sectionTitle} ${styles.contextTitle}`}
                    >
                        GESTIÓN DEL ESTABLECIMIENTO
                    </p>

                    <div className={styles.businessSelector}>
                        <label htmlFor="business-selector">
                            Establecimiento actual
                        </label>

                        <select
                            id="business-selector"
                            className={styles.businessSelect}
                            value={currentBusiness.id}
                            onChange={(event) =>
                                onBusinessChange(event.target.value)
                            }
                        >
                            {businesses.map((business) => (
                                <option key={business.id} value={business.id}>
                                    {business.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <NavLink
                        to={`/profesional/negocios/${currentBusiness.id}`}
                        end
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ""}`
                        }
                    >
                        <LayoutDashboard size={20} aria-hidden="true" />
                        <span>Resumen</span>
                    </NavLink>

                    <NavLink
                        to={`/profesional/negocios/${currentBusiness.id}/editar`}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ""}`
                        }
                    >
                        <Pencil size={20} aria-hidden="true" />
                        <span>Información</span>
                    </NavLink>

                    <NavLink
                        to={`/profesional/negocios/${currentBusiness.id}/galeria`}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ""}`
                        }
                    >
                        <Images size={20} aria-hidden="true" />
                        <span>Galería</span>
                    </NavLink>

                    <NavLink
                        to={`/profesional/negocios/${currentBusiness.id}/servicios`}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ""}`
                        }
                    >
                        <Scissors size={20} aria-hidden="true" />
                        <span>Servicios</span>
                    </NavLink>
                </>
            )}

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
    const { businessId } = useParams();

    const { businesses, isLoading, error, refreshBusinesses } =
        useMyBusinesses();

    const navigate = useNavigate();

    const { pathname } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, [pathname]);

    const currentBusiness =
        businesses.find((business) => business.id === businessId) ?? null;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuButtonRef = useRef(null);
    const navigationRef = useRef(null);
    const wasMenuOpenRef = useRef(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const handleBusinessChange = (targetBusinessId) => {
        if (!targetBusinessId || targetBusinessId === businessId) {
            return;
        }

        const destination = getBusinessDestination(pathname, targetBusinessId);

        navigate(destination);
        closeMenu();
    };

    // Bloqueo del scroll y gestión del foco al abrir el menú.
    useEffect(() => {
        if (!isMenuOpen) {
            if (wasMenuOpenRef.current) {
                menuButtonRef.current?.focus();
            }

            wasMenuOpenRef.current = false;
            return;
        }

        wasMenuOpenRef.current = true;

        const previousBodyOverflow = document.body.style.overflow;
        const previousHtmlOverflow = document.documentElement.style.overflow;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        // Lleva el foco al primer control del panel.
        const firstFocusable = navigationRef.current?.querySelector(
            'button:not([disabled]), a[href], [tabindex="0"]',
        );

        firstFocusable?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeMenu();
                return;
            }

            if (event.key !== "Tab") return;

            const focusableElements = navigationRef.current?.querySelectorAll(
                'a[href], button:not([disabled]), [tabindex="0"]',
            );

            if (!focusableElements?.length) {
                event.preventDefault();
                navigationRef.current?.focus();
                return;
            }

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousBodyOverflow;
            document.documentElement.style.overflow = previousHtmlOverflow;

            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    return (
        <div className={styles.businessLayout}>
            {/* Acceso directo al contenido */}
            <a href="#main-content" className={styles.skipLink}>
                Saltar al contenido principal
            </a>

            {/* Encabezado profesional */}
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
                        onClick={() => setIsMenuOpen((previous) => !previous)}
                    >
                        {isMenuOpen ? (
                            <X size={23} aria-hidden="true" />
                        ) : (
                            <Menu size={23} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </header>

            {/* Capa de fondo del menú móvil */}
            {isMenuOpen && (
                <div
                    className={styles.backdrop}
                    aria-hidden="true"
                    onClick={closeMenu}
                />
            )}

            {/* Estructura principal */}
            <div className={styles.body}>
                <aside
                    ref={navigationRef}
                    className={`${styles.sidebar} ${
                        isMenuOpen ? styles.sidebarOpen : ""
                    }`}
                    role={isMenuOpen ? "dialog" : undefined}
                    aria-modal={isMenuOpen ? "true" : undefined}
                    aria-labelledby={
                        isMenuOpen ? "professional-navigation-title" : undefined
                    }
                    tabIndex="-1"
                >
                    <ProfessionalNavigation
                        businesses={businesses}
                        currentBusiness={currentBusiness}
                        onBusinessChange={handleBusinessChange}
                        onNavigate={closeMenu}
                    />
                </aside>

                <main id="main-content" className={styles.main} tabIndex="-1">
                    <Outlet
                        context={{
                            businesses,
                            isLoading,
                            error,
                            currentBusiness,
                            refreshBusinesses,
                        }}
                    />
                </main>
            </div>
        </div>
    );
}
