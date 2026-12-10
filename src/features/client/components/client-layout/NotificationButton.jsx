// src/layout/components/NotificationButton.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { notificationsMock } from "../../../../mocks/notificationsMock"; // Importamos el mock dinámico

import shared from "./headerGlobal.module.css"; // Reutilizamos los estilos del botón de perfil
import styles from "./NotificationButton.module.css";

export function NotificationButton() {
    const [isOpen, setIsOpen] = useState(false);
    // Inicializamos las alertas con los datos del archivo de pruebas
    const [notifications, setNotifications] = useState(notificationsMock);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    // Calcular automáticamente cuántas notificaciones están sin leer (isRead === false) 🧠
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    // Cerrar el panel automáticamente si se hace clic afuera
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

    // Manejador al hacer clic en una notificación específica
    const handleItemClick = (notification) => {
        // 1. Marcamos la notificación como leída localmente en el estado
        setNotifications((prev) =>
            prev.map((n) =>
                n.id === notification.id ? { ...n, isRead: true } : n,
            ),
        );

        // 2. Cerramos el panel desplegable
        setIsOpen(false);

        // 3. 🚀 DIRECCIONAMIENTO DINÁMICO INTELIGENTE: Viaja a donde dicte el objeto de la alerta [1]
        navigate(notification.redirectTo);
    };

    return (
        <div className={styles.notificationContainer} ref={dropdownRef}>
            {/* Botón de la Campana */}
            <button
                type="button"
                className={styles.bellButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label={`Notificaciones. Tienes ${unreadCount} alertas sin leer`}
            >
                <Bell size={18} strokeWidth={2.2} />
            </button>

            {/* Contador rojo reactivo */}
            {unreadCount > 0 && (
                <span className={styles.badge} aria-hidden="true">
                    {unreadCount}
                </span>
            )}

            {/* PANEL DESPLEGABLE CON LA LISTA DE ALERTAS DINÁMICAS */}
            {isOpen && (
                <div className={styles.dropdownMenu} role="menu">
                    <div className={styles.panelHeader}>
                        Notificaciones recientes
                    </div>

                    <ul className={styles.notificationList}>
                        {notifications.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    // Si no está leída, le inyectamos un fondo morado clarito de tu marca
                                    className={`${styles.notificationItem} ${!item.isRead ? styles.unreadItem : ""}`}
                                    onClick={() => handleItemClick(item)}
                                >
                                    <span className={styles.itemTitle}>
                                        {item.title}
                                    </span>
                                    <p className={styles.itemDesc}>
                                        {item.description}
                                    </p>
                                    <span className={styles.itemTime}>
                                        {item.date}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
