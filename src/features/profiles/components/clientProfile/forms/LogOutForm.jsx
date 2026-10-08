import { LogOut } from "lucide-react";
// Importamos los estilos compartidos de los botones y los específicos premium de esta modal 🔑
import shared from "./FormStyles.module.css";
import styles from "./LogOutForm.module.css";

export function LogOutForm({ onConfirm, onClose }) {
    return (
        <div className={styles.logoutContainer}>
            {/* Icono central de advertencia premium */}
            <div className={styles.alertIconWrapper}>
                <LogOut size={28} />
            </div>

            {/* Texto descriptivo limpio sin estilos en línea */}
            <p className={styles.descriptionText}>
                ¿Estás seguro de que deseas cerrar tu sesión en el marketplace?
                Tendrás que ingresar tus datos de acceso nuevamente para
                programar tus citas.
            </p>

            {/* Fila de acciones compartida de tus estilos globales de formularios */}
            <div className={shared.actionsRow} style={{ width: "100%" }}>
                <button
                    type="button"
                    className={`${shared.btn} ${shared.btnSecondary}`}
                    onClick={onClose}
                >
                    Mantener mi sesión
                </button>
                <button
                    type="button"
                    className={`${shared.btn} ${styles.btnDanger}`} // <-- Reemplazamos la clase primaria por la destructiva
                    onClick={onConfirm}
                >
                    Sí, Cerrar Sesión
                </button>
            </div>
        </div>
    );
}
