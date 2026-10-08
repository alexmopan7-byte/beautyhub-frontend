// src/mocks/appointmentsMock.js

export const appointmentsMock = [
    {
        id: "apt-1",
        salonName: "Barbería Alexander",
        serviceName: "Corte + Barba Premium",
        stylistName: "Andrés",
        date: "Viernes, 13 de septiembre",
        time: "4:30 PM",
        salonAddress: "Calle 15 # 4-22, San Fernando, Cali",
        status: "confirmada", // 'confirmada' o 'pendiente' para aparecer en próximas citas
        urlDestino: "/citas",
    },
    {
        id: "apt-2",
        salonName: "Studio de Belleza Lumina",
        serviceName: "Balayage + Hidratación",
        stylistName: "Alejandra Gómez",
        date: "Sábado, 24 de Octubre",
        time: "2:00 PM",
        salonAddress: "Avenida 6N # 12-40, Granada, Cali",
        status: "pendiente", // 'confirmada' o 'pendiente' para aparecer en próximas citas
        urlDestino: "/citas",
    },
    {
        id: "apt-3",
        salonName: "Sorella Hair & Spa",
        serviceName: "Manicura Rusa",
        stylistName: "Camila Buendía",
        date: "Agosto 12, 2026",
        time: "10:00 AM",
        salonAddress: "Ciudad Jardín, Cali",
        status: "completada", // Esta cita irá directo a la pestaña de historial de AppointmentPage
        urlDestino: "/citas",
    },
];
