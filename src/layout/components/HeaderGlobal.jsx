import { useAuth } from "../../features/auth/hooks/useAuth";
import { Link } from "react-router-dom";
import { HeaderProfileDropdown } from "./HeaderProfileDropdown";
import { NotificationButton } from "./NotificationButton";
import styles from "./HeaderGlobal.module.css";

// Recibimos "onOpenLogout" del componente padre (ClientLayout)
export default function HeaderGlobal({ onOpenLogout }) {
    const { isAuthenticated } = useAuth();
    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContent}`}>
                {/* Logo */}
                <Link
                    to="/"
                    className={styles.logo}
                    aria-label="BeautyHub inicio"
                >
                    <svg
                        xmlns="http://w3.org"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className={styles.logoIcon}
                        aria-hidden="true"
                    >
                        <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10 0-5.523-4.477-10-10-10 5.523 0 10-4.477 10-10z" />
                    </svg>
                    <span className={styles.logoName}>
                        Beauty<span>Hub</span>
                    </span>
                </Link>

                {/* Ubicación del usuario */}
                <address className={styles.location}>
                    <svg
                        xmlns="http://w3.org"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.locationIcon}
                        aria-hidden="true"
                    >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>
                        Cerca de <strong>Cali</strong>
                    </span>
                </address>

                {/* 🔑 CONTENEDOR DERECHO SIN ESTILOS EN LÍNEA */}
                {/* Consumimos la clase del módulo CSS de forma limpia y semántica */}
                <div className={styles.rightActionsBlock}>
                    {isAuthenticated && <NotificationButton />}

                    <HeaderProfileDropdown onTriggerLogout={onOpenLogout} />
                </div>
            </div>
        </header>
    );
}
