// src/features/profiles/components/clientProfile/BeautyProfileModal.jsx
import React, { useEffect } from "react";
import { X, Sparkles } from "lucide-react";
import styles from "./BeautyProfileModal.module.css";

export function BeautyProfileModal({ isOpen, onClose, beautyProfile }) {
    // CONTROL DE ACCESIBILIDAD (Bloquear el scroll del fondo cuando el modal esté abierto)
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"; // Desactiva el scroll externo
        }
        return () => {
            document.body.style.overflow = "unset"; // Reactiva el scroll al cerrarse
        };
    }, [isOpen]);

    // Si el interruptor 'isOpen' es falso, el componente devuelve NULL (no dibuja nada en pantalla)
    if (!isOpen) return null;

    return (
        // Contenedor principal oscuro. Al hacer clic fuera de la cajita, se cierra el modal
        <div className={styles.overlay} onClick={onClose}>
            {/* Caja blanca del modal. Usamos e.stopPropagation() para que al hacer clic dentro NO se cierre */}
            <div
                className={styles.modalBox}
                onClick={(e) => e.stopPropagation()}
                role="dialog" // Atributo A11y: Indica al navegador que es una ventana de diálogo interactiva
                aria-modal="true" // Atributo A11y: Avisa que el usuario debe interactuar solo con esto por ahora
            >
                {/* CABECERA DEL MODAL */}
                <header className={styles.header}>
                    <div className={styles.titleBlock}>
                        <h3 className={styles.title}>Mi Historial de Estilo</h3>
                        <p className={styles.subtitle}>
                            Preferencias de personalización IA para tu belleza
                        </p>
                    </div>
                    {/* Botón de cierre accesible */}
                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Cerrar ventana modal"
                    >
                        <X size={18} />
                    </button>
                </header>

                {/* CONTENIDO CON INFORMACIÓN DEL REQUISITO EXPERTO ✨ */}
                <div className={styles.content}>
                    <div className={styles.infoSection}>
                        <p className={styles.sectionLabel}>Tipo de Cabello</p>
                        <p className={styles.sectionValue}>
                            {beautyProfile.hairType}
                        </p>
                    </div>

                    <div className={styles.infoSection}>
                        <p className={styles.sectionLabel}>Tipo de Piel</p>
                        <p className={styles.sectionValue}>
                            {beautyProfile.skinType}
                        </p>
                    </div>

                    {/* Listado de Alergias Químicas */}
                    <div className={styles.infoSection}>
                        <p className={styles.sectionLabel}>
                            Alergias o Restricciones
                        </p>
                        <div className={styles.chipGrid}>
                            {beautyProfile.allergies.map((allergy, index) => (
                                <span
                                    key={index}
                                    className={`${styles.chip} styles.chipAlert`}
                                >
                                    {allergy}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Listado de Servicios Preferidos */}
                    <div className={styles.infoSection}>
                        <p className={styles.sectionLabel}>
                            Servicios de Interés Principal
                        </p>
                        <div className={styles.chipGrid}>
                            {beautyProfile.preferredServices.map(
                                (service, index) => (
                                    <span key={index} className={styles.chip}>
                                        {service}
                                    </span>
                                ),
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
