/*---------------------------------------------------
            BARRA DE NAVEGACION FIRST MOBILE
------------------------------------------------------*/

import { NavLink } from "react-router-dom"; // 1. Importación obligatoria de React Router
import { Home, Compass, CalendarDays, User } from "lucide-react";
import styles from "./BottomNav.module.css";

export const BottomNav = () => {
    // 2. Añadimos la propiedad 'path' a cada pestaña para asociarla con una URL real
    const tabs = [
        { id: "inicio", label: "Inicio", path: "/", icon: Home },
        { id: "explorar", label: "Explorar", path: "/explorar", icon: Compass },
        { id: "citas", label: "Citas", path: "/citas", icon: CalendarDays },
        { id: "perfil", label: "Perfil", path: "/perfil", icon: User },
    ];

    return (
        <nav className={styles.navBar} aria-label="Navegación móvil">
            <div className={styles.navContainer}>
                {tabs.map((tab) => {
                    const Icon = tab.icon;

                    return (
                        /* 3. Cambiamos <button> por <NavLink> y le pasamos la URL de destino usando 'to' */
                        <NavLink
                            key={tab.id}
                            to={tab.path}
                            /* 
                              React Router analiza la URL del navegador y nos da la variable 'isActive' automáticamente. 
                              Si coincide, le añadimos tu estilo morado brillante.
                            */
                            className={({ isActive }) =>
                                `${styles.navButton} ${isActive ? styles.active : ""}`
                            }
                        >
                            <div className={styles.iconWrapper}>
                                <Icon className={styles.icon} size={22} />
                            </div>
                            <span className={styles.label}>{tab.label}</span>
                        </NavLink>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;
