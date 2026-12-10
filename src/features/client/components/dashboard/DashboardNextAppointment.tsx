/*---------- TYPESCRIPT INTEGRADO CON REACT ROUTER ----------*/
import { Link } from "react-router-dom"; // 🔑 1. Importamos Link para navegación nativa sin recargas
import { Calendar, Scissors } from "lucide-react";
import styles from "./DashboardNextAppointment.module.css";
import dashboardStyles from "../../pages/ClientDashboardPage.module.css";

// Definimos la estructura exacta que DEBE tener una cita en toda la app
export interface Cita {
    servicio: string;
    fecha: string;
    profesional: string;
    urlDestino?: string;
}

interface NextAppointmentProps {
    cita: Cita | null;
}

export const DashboardNextAppointment: React.FC<NextAppointmentProps> = ({
    cita,
}) => {
    if (!cita) return null;

    const { servicio, fecha, profesional, urlDestino = "/citas" } = cita;

    return (
        <section
            className={dashboardStyles.section}
            aria-labelledby="appointment-heading"
        >
            <div className={dashboardStyles.container || "container"}>
                <article className={styles.appointment}>
                    <div className={styles.appointmentContent}>
                        <div className={styles.appointmentTextGroup}>
                            <p className={styles.appointmentLabel}>
                                Tu próxima cita
                            </p>

                            <h2
                                id="appointment-heading"
                                className={styles.appointmentTitle}
                            >
                                {servicio}
                            </h2>

                            <div className={styles.appointmentInfoRow}>
                                <Calendar
                                    className={styles.icon}
                                    size={16}
                                    aria-hidden="true"
                                />
                                <p className={styles.appointmentInfo}>
                                    {fecha}
                                </p>
                            </div>

                            <div className={styles.appointmentInfoRow}>
                                <Scissors
                                    className={styles.icon}
                                    size={16}
                                    aria-hidden="true"
                                />
                                <p className={styles.appointmentInfo}>
                                    {profesional}
                                </p>
                            </div>
                        </div>

                        {/* 🔑 2. CAMBIO COMPLETO: Reemplazamos <a> con href por <Link> con to */}
                        <Link
                            to={urlDestino}
                            className={styles.appointmentButton}
                        >
                            Ver cita
                        </Link>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default DashboardNextAppointment;
