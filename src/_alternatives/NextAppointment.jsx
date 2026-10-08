/*---------- JAVASCRIPT IMPORTANDO TYPESCRIPT ----------*/

import { Calendar, Scissors } from "lucide-react";
import styles from "./NextAppointment.module.css";
import dashboardStyles from "../pages/ClientDashboard.module.css";

export const NextAppointment = ({ cita }) => {
    // Red de seguridad de JS puro
    if (!cita) return null;

    // Forzamos el autocompletado en tu editor escribiendo este comentario técnico (JSDoc)
    /** @type {import('./NextAppointment').Cita} */
    const { servicio, fecha, profesional, urlDestino = "#" } = cita;

    return (
        <section
            className={dashboardStyles.section || "section"}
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

                        <a
                            href={urlDestino}
                            className={styles.appointmentButton}
                        >
                            Ver cita
                        </a>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default NextAppointment;
