import React, { useState } from "react";
import shared from "./FormStyles.module.css";
import styles from "./SettingsPrivacyForm.module.css";

export function SettingsPrivacyForm({ settings, onSave, onClose }) {
    const [localSettings, setLocalSettings] = useState({
        pushNotifications: settings?.pushNotifications ?? true,
        whatsappReminders: settings?.whatsappReminders ?? true,
        marketingEmails: settings?.marketingEmails ?? false,
    });

    const handleToggle = (key) => {
        setLocalSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSave) onSave(localSettings);
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className={shared.formContainer}>
            <div className={`${shared.formGroup} ${styles.toggleRow}`}>
                <div className={styles.toggleLabel}>
                    <span className={styles.title}>Notificaciones Push</span>
                    <span className={styles.desc}>
                        Alertas de confirmación de citas en tu celular
                    </span>
                </div>
                <label className={styles.switch}>
                    <input
                        type="checkbox"
                        checked={localSettings.pushNotifications}
                        onChange={() => handleToggle("pushNotifications")}
                    />
                    <span className={styles.slider}></span>
                </label>
            </div>

            <div className={`${shared.formGroup} ${styles.toggleRow}`}>
                <div className={styles.toggleLabel}>
                    <span className={styles.title}>
                        Recordatorios por WhatsApp
                    </span>
                    <span className={styles.desc}>
                        Recibe un mensaje automático 2 horas antes de tu cita
                    </span>
                </div>
                <label className={styles.switch}>
                    <input
                        type="checkbox"
                        checked={localSettings.whatsappReminders}
                        onChange={() => handleToggle("whatsappReminders")}
                    />
                    <span className={styles.slider}></span>
                </label>
            </div>

            <div className={`${shared.formGroup} ${styles.toggleRow}`}>
                <div className={styles.toggleLabel}>
                    <span className={styles.title}>Correos de Marketing</span>
                    <span className={styles.desc}>
                        Promociones de salones y cupones de descuentos
                        acumulados
                    </span>
                </div>
                <label className={styles.switch}>
                    <input
                        type="checkbox"
                        checked={localSettings.marketingEmails}
                        onChange={() => handleToggle("marketingEmails")}
                    />
                    <span className={styles.slider}></span>
                </label>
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
                    Guardar Preferencias
                </button>
            </div>
        </form>
    );
}
