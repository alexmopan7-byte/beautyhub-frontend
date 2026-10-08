// src/mocks/notificationsMock.js

export const notificationsMock = [
    {
        id: "not_001",
        type: "cita_confirmada", // Ayuda a elegir el icono visual en la interfaz
        title: "¡Cita Confirmada! 🟢",
        description:
            "Studio de Belleza Bloom confirmó tu Balayage para este sábado.",
        date: "Hace 5 min",
        redirectTo: "/citas", // 🚀 Destino dinámico
        isRead: false,
    },
    {
        id: "not_002",
        type: "puntos_acumulados",
        title: "¡Ganaste Puntos! 💎",
        description: "Recibiste 150 puntos por tu última Manicura Rusa.",
        date: "Hace 2 horas",
        redirectTo: "/perfil", // 🚀 Lo envía al perfil a ver su acumulado
        isRead: false,
    },
    {
        id: "not_003",
        type: "promocion_favorito",
        title: "Descuento en uno de tus favoritos! 🎉",
        description:
            "20% OFF solo por hoy en Spa de Pedicura para clientes plata.",
        redirectTo: "/explorar?salon=salon-3", // 🚀 Lo envía al salón específico en explorar
        date: "Ayer",
        isRead: true,
    },
];
