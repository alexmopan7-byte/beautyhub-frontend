import { Calendar, Clock, User2, MapPin } from "lucide-react";
// Importamos su hoja de estilos exclusiva 🔑
import styles from "./AppointmentCard.module.css";
import shared from "../../../profiles/components/clientProfile/forms/FormStyles.module.css";

export function AppointmentCard({ apt, activeTab, sharedStyles }) {
    const getBadgeClass = (status) => {
        if (status === "confirmada") return styles.badgeConfirmada;
        if (status === "pendiente") return styles.badgePendiente;
        return styles.badgeCompletada;
    };

    return (
        <article className={styles.appointmentCard}>
            <div className={styles.cardHeader}>
                <div>
                    <h2 className={styles.salonName}>{apt.salonName}</h2>
                    <p className={styles.serviceName}>{apt.serviceName}</p>
                </div>
                <span
                    className={`${styles.statusBadge} ${getBadgeClass(apt.status)}`}
                >
                    {apt.status}
                </span>
            </div>

            <div className={styles.cardDetails}>
                <div className={styles.detailRow}>
                    <Calendar size={15} color="var(--color-primary)" />
                    <span>
                        Fecha: <strong>{apt.date}</strong>
                    </span>
                </div>
                <div className={styles.detailRow}>
                    <Clock size={15} color="var(--color-primary)" />
                    <span>
                        Hora asignada: <strong>{apt.time}</strong>
                    </span>
                </div>
                <div className={styles.detailRow}>
                    <User2 size={15} color="var(--color-primary)" />
                    <span>
                        Profesional: <strong>{apt.stylistName}</strong>
                    </span>
                </div>
                <div className={styles.detailRow}>
                    <MapPin size={15} color="var(--color-primary)" />
                    <span>{apt.salonAddress}</span>
                </div>
            </div>

            {activeTab === "proximas" && (
                <div className={styles.cardActions}>
                    <button
                        type="button"
                        className={`${shared.btn} ${shared.btnSecondary} ${styles.actionButton}`}
                        onClick={() => console.log("Reagendando:", apt.id)}
                    >
                        Reagendar
                    </button>
                    <a
                        href={
                            apt.status === "confirmada"
                                ? `https://google.com/maps/search/?api=1&query=${encodeURIComponent(apt.salonName + " " + apt.salonAddress)}`
                                : "#"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`
                            ${shared.btn} 
                            ${styles.actionButton} 
                            ${apt.status === "confirmada" ? styles.btnLocationConfirmada : styles.btnLocationPendiente}
                        `}
                    >
                        Ver Ubicación
                    </a>
                </div>
            )}
        </article>
    );
}
