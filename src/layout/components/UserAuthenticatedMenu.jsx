import { Link, useNavigate } from "react-router-dom";
import { User, Store, Settings, LogOut, Calendar, Heart } from "lucide-react";

import styles from "./HeaderProfileDropdown.module.css";

export const UserAuthenticatedMenu = ({
    user,
    onNavigate,
    onTriggerLogout,
    onClose,
}) => {
    const navigate = useNavigate();
    // Los datos ahora vienen directamente del backend.
    const firstName = user?.firstName ?? "Usuario";
    const avatarUrl = user?.avatarUrl ?? null;

    return (
        <>
            <div className={styles.userBrief}>
                {avatarUrl ? (
                    <img
                        src={avatarUrl}
                        alt={`Foto de ${firstName}`}
                        className={styles.briefAvatar}
                    />
                ) : (
                    <div
                        className={styles.briefAvatar}
                        role="img"
                        aria-label={`Avatar de ${firstName}`}
                    >
                        {firstName.charAt(0).toUpperCase()}
                    </div>
                )}

                <div className={styles.textMeta}>
                    <span className={styles.name}>Hola, {firstName}</span>
                    <span className={styles.tierBadge}>Club inicial</span>
                </div>
            </div>

            <ul className={styles.menuList}>
                <li>
                    <button
                        type="button"
                        className={`${styles.menuItem} ${styles.switchRoleItem}`}
                        onClick={() => navigate("/profesional")}
                    >
                        <span className={styles.iconWrapper}>
                            <Store size={16} />
                        </span>
                        <span>Modo Profesional</span>
                    </button>
                </li>

                <li>
                    <Link
                        to="/perfil"
                        className={styles.menuItem}
                        onClick={onClose}
                    >
                        <span className={styles.iconWrapper}>
                            <User size={16} />
                        </span>
                        <span>Mi Perfil Completo</span>
                    </Link>
                </li>

                <li>
                    <Link
                        to="/citas"
                        className={styles.menuItem}
                        onClick={onClose}
                    >
                        <span className={styles.iconWrapper}>
                            <Calendar size={16} />
                        </span>
                        <span>Mis Citas</span>
                    </Link>
                </li>

                <li>
                    <button
                        type="button"
                        className={styles.menuItem}
                        onClick={() =>
                            onNavigate("/perfil", {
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

                <li>
                    <button
                        type="button"
                        className={styles.menuItem}
                        onClick={() =>
                            onNavigate("/perfil", {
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

                <li>
                    <button
                        type="button"
                        className={`${styles.menuItem} ${styles.logoutItem}`}
                        onClick={() => {
                            onClose();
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
        </>
    );
};
