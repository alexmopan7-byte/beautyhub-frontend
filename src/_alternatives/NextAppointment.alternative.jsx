/*----- JAVASCRIPT PURO -----*/

import { Calendar, Scissors } from "lucide-react";
import styles from "./NextAppointment.module.css";
import dashboardStyles from "../pages/ClientDashboard.module.css";

export const NextAppointment = ({ cita }) => {
    // 1. Red de seguridad: si no hay cita, protegemos la app devolviendo null
    if (!cita) return null;

    // 2. Desestructuración limpia
    const { servicio, fecha, profesional, urlDestino = "#" } = cita;

    return (
        <section
            className={dashboardStyles.section}
            aria-labelledby="appointment-heading"
        >
            <div className="container">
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
