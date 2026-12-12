// src/features/profiles/components/clientProfile/BeautyProfileModalContent.jsx
import { useState } from "react";
// Importamos los estilos compartidos de los formularios para mantener la coherencia visual
import shared from "./FormStyles.module.css";
// Importamos también los chips específicos que venían de tu diseño anterior
import styles from "./StyleHistoryForm.module.css";

// Opciones fijas para los selectores del marketplace de belleza
const HAIR_TYPES = [
    "Lacio - Hebra Fina",
    "Lacio - Hebra Gruesa",
    "Ondulado (2B) - Hebra Fina",
    "Rizado (3A) - Alto Volumen",
    "Afro (4C)",
];
const SKIN_TYPES = [
    "Seca",
    "Mixta",
    "Grasa",
    "Mixta con tendencia a sensible",
    "Normal",
];
const AVAILABLE_ALLERGIES = [
    "Amoníaco",
    "Parabenos",
    "Formol",
    "Fragancias sintéticas",
];
const AVAILABLE_SERVICES = [
    "Balayage",
    "Manicura Rusa",
    "Diseño de Cejas",
    "Corte Pixie",
    "Pedicura Spa",
];

export function StyleHistoryForm({ beautyProfile, onSave, onClose }) {
    // 1. ESTADO LOCAL: Inicializamos los datos temporales de edición
    const [editedProfile, setEditedProfile] = useState(() => ({
        ...beautyProfile,
        allergies: [...(beautyProfile?.allergies || [])],
        preferredServices: [...(beautyProfile?.preferredServices || [])],
    }));

    // Si los datos aún no se cargan en el estado local, no pintamos nada para evitar fallos de lectura
    if (!editedProfile) return null;

    // 2. MANEJADORES DE EVENTOS LOCALES
    const handleSelectChange = (field, value) => {
        setEditedProfile((prev) => ({ ...prev, [field]: value }));
    };

    const handleToggleItem = (field, item) => {
        setEditedProfile((prev) => {
            const currentList = prev[field];
            const newList = currentList.includes(item)
                ? currentList.filter((i) => i !== item)
                : [...currentList, item];
            return { ...prev, [field]: newList };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(editedProfile); // Dispara la actualización en la pantalla del padre
        onClose(); // Cierra el modal genérico
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
            {/* Selector de Cabello */}
            <div className={shared.formGroup}>
                <label className={shared.label} htmlFor="hairTypeSelect">
                    Tipo de Cabello
                </label>
                <select
                    id="hairTypeSelect"
                    className={styles.selectField}
                    value={editedProfile.hairType}
                    onChange={(e) =>
                        handleSelectChange("hairType", e.target.value)
                    }
                >
                    {HAIR_TYPES.map((type, idx) => (
                        <option key={idx} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            {/* Selector de Piel */}
            <div className={shared.formGroup}>
                <label className={shared.label} htmlFor="skinTypeSelect">
                    Tipo de Piel
                </label>
                <select
                    id="skinTypeSelect"
                    className={styles.selectField}
                    value={editedProfile.skinType}
                    onChange={(e) =>
                        handleSelectChange("skinType", e.target.value)
                    }
                >
                    {SKIN_TYPES.map((type, idx) => (
                        <option key={idx} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            {/* Selección Múltiple de Alergias */}
            <div className={shared.formGroup}>
                <span className={shared.label}>Alergias o Restricciones</span>
                <div className={styles.chipGrid}>
                    {AVAILABLE_ALLERGIES.map((allergy, index) => {
                        const isActive =
                            editedProfile.allergies.includes(allergy);
                        return (
                            <button
                                key={index}
                                type="button"
                                className={`${styles.chipSelectable} ${isActive ? styles.chipAllergyActive : ""}`}
                                onClick={() =>
                                    handleToggleItem("allergies", allergy)
                                }
                            >
                                {allergy}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Selección Múltiple de Servicios Preferidos */}
            <div className={shared.formGroup}>
                <span className={shared.label}>
                    Servicios de Interés Principal
                </span>
                <div className={styles.chipGrid}>
                    {AVAILABLE_SERVICES.map((service, index) => {
                        const isActive =
                            editedProfile.preferredServices.includes(service);
                        return (
                            <button
                                key={index}
                                type="button"
                                className={`${styles.chipSelectable} ${isActive ? styles.chipServiceActive : ""}`}
                                onClick={() =>
                                    handleToggleItem(
                                        "preferredServices",
                                        service,
                                    )
                                }
                            >
                                {service}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* BOTONES DE ACCIÓN UNIFICADOS */}
            <div className={shared.actionsRow}>
                <button
                    type="button"
                    className={`${shared.btn} ${shared.btnSecondary}`}
                    onClick={onClose}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className={`${shared.btn} ${shared.btnPrimary}`}
                >
                    Guardar Cambios
                </button>
            </div>
        </form>
    );
}
