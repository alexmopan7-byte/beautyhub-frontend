import { useState } from "react";
import shared from "./FormStyles.module.css";

export function PersonalDataForm({ data, onSave, onClose }) {
    const [formData, setFormData] = useState({
        firstName: data.firstName ?? "",
        lastName: data.lastName ?? "",
        phone: data.phone ?? "",
        email: data.email ?? "",
    });

    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        // Quitar el mensaje de error al corregir los datos.
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSaving) return;

        setIsSaving(true);
        setError("");

        try {
            // Esperar a que el backend confirme el guardado.
            await onSave({
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
            });

            // Cerrar solo si la operación fue exitosa.
            onClose();
        } catch (err) {
            setError(
                err.message ||
                    "No se pudieron guardar los datos. Inténtalo de nuevo.",
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={shared.formContainer}>
            <div className={shared.formGroup}>
                <label className={shared.label} htmlFor="firstName">
                    Nombre
                </label>

                <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    className={shared.input}
                    value={formData.firstName}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                    disabled={isSaving}
                />
            </div>

            <div className={shared.formGroup}>
                <label className={shared.label} htmlFor="lastName">
                    Apellido
                </label>

                <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    className={shared.input}
                    value={formData.lastName}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                    disabled={isSaving}
                />
            </div>

            <div className={shared.formGroup}>
                <label className={shared.label} htmlFor="phone">
                    Teléfono móvil
                </label>

                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={shared.input}
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                    disabled={isSaving}
                />
            </div>

            <div className={shared.formGroup}>
                <label className={shared.label} htmlFor="email">
                    Correo electrónico
                </label>

                <input
                    id="email"
                    name="email"
                    type="email"
                    className={shared.input}
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    disabled={isSaving}
                />
            </div>

            {error && (
                <p role="alert" aria-live="polite">
                    {error}
                </p>
            )}

            <div className={shared.actionsRow}>
                <button
                    type="button"
                    className={`${shared.btn} ${shared.btnSecondary}`}
                    onClick={onClose}
                    disabled={isSaving}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className={`${shared.btn} ${shared.btnPrimary}`}
                    disabled={isSaving}
                >
                    {isSaving ? "Guardando..." : "Guardar Cambios"}
                </button>
            </div>
        </form>
    );
}
