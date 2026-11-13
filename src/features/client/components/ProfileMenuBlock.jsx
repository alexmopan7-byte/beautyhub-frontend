import { ChevronRight } from "lucide-react";
import styles from "./ProfileMenuBlock.module.css";

export function ProfileMenuBlock({ title, ariaLabel, items }) {
    return (
        <nav className={styles.sectionBlock} aria-label={ariaLabel}>
            {/* Título del bloque de opciones (Ej: Mi Cuenta, Soporte, etc) */}
            <h2 className={styles.sectionTitle}>{title}</h2>

            <ul className={styles.menuList}>
                {items.map((item, index) => (
                    <li key={index} className={styles.menuItem}>
                        {/* Si la opción tiene la propiedad "isLogout" activa, le inyectamos estilos de alerta */}
                        <button
                            type="button"
                            className={`${styles.menuButton} ${item.isLogout ? styles.logoutButton : ""}`}
                            onClick={item.onClick}
                        >
                            <div className={styles.menuButtonContent}>
                                {/* Icono de Lucide-React */}
                                <span className={styles.iconWrapper}>
                                    {item.icon}
                                </span>
                                <span>{item.label}</span>
                                {/* Badge opcional para notificaciones o contadores (Ej: Favoritos) */}
                                {item.badge !== undefined && (
                                    <span className={styles.badge}>
                                        {item.badge}
                                    </span>
                                )}
                            </div>
                            <ChevronRight
                                size={18}
                                className={styles.arrowIcon}
                            />
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
