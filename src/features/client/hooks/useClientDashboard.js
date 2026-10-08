// src/features/client/hooks/useClientDashboard.js
import { useState, useEffect } from "react";
// Importamos tus bases de datos ficticias centralizadas
import { NEGOCIOS_MOCK } from "../../../mocks/negociosMock";
import { appointmentsMock } from "../../../mocks/appointmentsMock";

export function useClientDashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [negocios, setNegocios] = useState([]);
    const [citaAdaptada, setCitaAdaptada] = useState(null);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                setIsLoading(true);
                // Simulación premium de retraso de red (700ms) 🕒
                await new Promise((resolve) => setTimeout(resolve, 700));

                // Cargamos los negocios del mock
                setNegocios(NEGOCIOS_MOCK);

                // 🔄 EL ADAPTADOR: Buscamos e hilamos la cita activa del usuario
                const activeAppointment = appointmentsMock.find(
                    (apt) =>
                        apt.status === "confirmada" ||
                        apt.status === "pendiente",
                );

                if (activeAppointment) {
                    setCitaAdaptada({
                        servicio: activeAppointment.serviceName,
                        fecha: `${activeAppointment.date} · ${activeAppointment.time}`,
                        profesional: `${activeAppointment.salonName} · ${activeAppointment.stylistName}`,
                        urlDestino: activeAppointment.urlDestino || "/citas",
                    });
                } else {
                    setCitaAdaptada(null);
                }

                setIsLoading(false);
            } catch (err) {
                setError("Hubo un problema al conectar con el servidor.");
                setIsLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    // Entregamos las herramientas listas a la vista
    return {
        negocios,
        citaAdaptada,
        isLoading,
        error,
    };
}
