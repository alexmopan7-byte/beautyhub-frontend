// src/features/client/hooks/useAppointments.js
import { useState, useEffect } from "react";
// Importamos el mock de citas que creamos previamente
import { appointmentsMock } from "../../../mocks/appointmentsMock";

export function useAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [activeTab, setActiveTab] = useState("proximas"); // Controla la pestaña: 'proximas' o 'historial'
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            setIsLoading(true);
            // Simulamos un breve retraso de red de 600ms para probar el skeleton
            await new Promise((resolve) => setTimeout(resolve, 600));
            setAppointments(appointmentsMock);
            setIsLoading(false);
        };

        fetchAppointments();
    }, []);

    // FILTRADO INTELIGENTE: Separamos las citas según su estado de negocio
    // Próximas: Esperando confirmación o listas para asistir
    const upcomingApts = appointments.filter(
        (apt) => apt.status === "confirmada" || apt.status === "pendiente",
    );

    // Historial: Sesiones ya finalizadas o canceladas de forma segura
    const pastApts = appointments.filter(
        (apt) => apt.status === "completada" || apt.status === "cancelada",
    );

    return {
        appointments: activeTab === "proximas" ? upcomingApts : pastApts,
        activeTab,
        setActiveTab,
        isLoading,
    };
}
