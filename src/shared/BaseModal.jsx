/*---------------------------------------
            VENTANA MODAL DE MENUS          
---------------------------------------------*/

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import styles from "./BaseModal.module.css";

export function BaseModal({
    isOpen,
    onClose,
    title,
    subtitle,
    size = "default",
    children,
}) {
    // Control de scroll en el fondo
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={`${styles.modalBox} ${size === "large" ? styles.large : ""}`}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
            >
                <header className={styles.header}>
                    <div className={styles.titleBlock}>
                        <h3 className={styles.title}>{title}</h3>
                        {subtitle && (
                            <p className={styles.subtitle}>{subtitle}</p>
                        )}
                    </div>
                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Cerrar modal"
                    >
                        <X size={18} />
                    </button>
                </header>

                {/* Aquí se inyectará dinámicamente cualquier subformulario o contenido */}
                <div className={styles.content}>{children}</div>
            </div>
        </div>,
        document.body,
    );
}
