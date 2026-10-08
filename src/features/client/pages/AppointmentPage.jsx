import { useAppointments } from "../hooks/useAppointments";
import { ProfileSkeleton } from "../../../layout/components/ProfileSkeleton";

// 🔑 Importamos el nuevo fragmento atómico de la tarjeta
import { AppointmentTabs } from "../components/appointment/AppointmentTabs";
import { AppointmentCard } from "../components/appointment/AppointmentCard";

import styles from "./AppointmentPage.module.css";

export default function AppointmentPage() {
    const { appointments, activeTab, setActiveTab, isLoading } =
        useAppointments();

    if (isLoading) return <ProfileSkeleton />;

    return (
        <div className="container">
            <main className={styles.appointmentsContainer}>
                {/* 🔑 SISTEMA DE PESTAÑAS COMPONENTIZADO */}
                <AppointmentTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
                {/* LISTADO DINÁMICO REFACTORIZADO 👑 */}
                <div className={styles.listWrapper}>
                    {appointments.length === 0 ? (
                        <p className={styles.emptyState}>
                            No tienes citas registradas en esta sección
                            actualmente.
                        </p>
                    ) : (
                        appointments.map((apt) => (
                            /* 🔑 Invocamos el fragmento atómico pasándole las dependencias y estilos necesarios */
                            <AppointmentCard
                                key={apt.id}
                                apt={apt}
                                activeTab={activeTab}
                            />
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}
