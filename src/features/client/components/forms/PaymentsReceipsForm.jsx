import { Download } from "lucide-react";
// Importamos los estilos globales de formulario y los específicos del componente 🔑
import shared from "./FormStyles.module.css";
import styles from "./PaymentsReceipsForm.module.css";

export function PaymentsReceiptsForm({ receipts = [], onClose }) {
    return (
        <div className={shared.formContainer}>
            {receipts.length === 0 ? (
                <p className={styles.emptyState}>
                    No tienes recibos disponibles.
                </p>
            ) : (
                receipts.map((receipt) => (
                    <div
                        key={receipt.id}
                        className={`${shared.formGroup} ${styles.receiptCard}`}
                    >
                        {/* Contenedor de Textos Descriptivos */}
                        <div className={styles.receiptDetails}>
                            <p className={styles.serviceName}>
                                {receipt.service}
                            </p>
                            <p className={styles.metaInfo}>
                                {receipt.salon} • {receipt.date}
                            </p>
                        </div>

                        {/* Contenedor de Precio y Descarga */}
                        <div className={styles.receiptActions}>
                            <span className={styles.priceTag}>
                                \${receipt.price.toLocaleString()} COP
                            </span>
                            <button
                                type="button"
                                className={`${shared.btnSecondary} ${styles.downloadButton}`}
                                title="Descargar Recibo PDF"
                                onClick={() =>
                                    console.log(
                                        "Descargando recibo:",
                                        receipt.id,
                                    )
                                }
                            >
                                <Download size={16} />
                            </button>
                        </div>
                    </div>
                ))
            )}

            <button
                type="button"
                className={`${shared.btn} ${shared.btnSecondary} ${shared.uMarginTop}`}
                onClick={onClose}
            >
                Cerrar Ventana
            </button>
        </div>
    );
}
