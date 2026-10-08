/*------- PROPTYPES -------*/

import PropTypes from "prop-types"; // Requiere: npm install prop-types
import { Calendar, Scissors } from "lucide-react";
import styles from "./NextAppointment.module.css";
import dashboardStyles from "../pages/ClientDashboard.module.css";

export const NextAppointment = ({ cita }) => {
    if (!cita) return null;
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

// Validamos detalladamente la estructura del objeto que entra como prop
NextAppointment.propTypes = {
    cita: PropTypes.shape({
        servicio: PropTypes.string.isRequired, // Obligatorio y debe ser texto
        fecha: PropTypes.string.isRequired, // Obligatorio y debe ser texto
        profesional: PropTypes.string.isRequired, // Obligatorio y debe ser texto
        urlDestino: PropTypes.string, // Opcional
    }),
};

export default NextAppointment;
