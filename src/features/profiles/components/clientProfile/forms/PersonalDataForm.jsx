import React, { useState } from "react";
import shared from "./FormStyles.module.css";

export function PersonalDataForm({ data, onSave, onClose }) {
    const [formData, setFormData] = useState({
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        email: data.email,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className={shared.formContainer}>
            <div className={shared.formGroup}>
                <label className={shared.label}>Nombre completo</label>
                <div className={shared.rowFields}>
                    <input
                        type="text"
                        className={shared.input}
                        value={formData.firstName}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                firstName: e.target.value,
                            })
                        }
                        required
                    />
                    <input
                        type="text"
                        className={shared.input}
                        value={formData.lastName}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                lastName: e.target.value,
                            })
                        }
                        required
                    />
                </div>
            </div>

            <div className={shared.formGroup}>
                <label className={shared.label}>Teléfono Móvil</label>
                <input
                    type="tel"
                    className={shared.input}
                    value={formData.phone}
                    onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                />
            </div>

            <div className={shared.formGroup}>
                <label className={shared.label}>Correo Electrónico</label>
                <input
                    type="email"
                    className={shared.input}
                    value={formData.email}
                    onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                    }
                    required
                />
            </div>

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
