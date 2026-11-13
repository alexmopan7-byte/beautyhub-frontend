import {
    User,
    CreditCard,
    Clock,
    Sparkles,
    Heart,
    Settings,
    LogOut,
} from "lucide-react";

export function useProfileMenu({ setActiveModal, profileData }) {
    const accountMenu = [
        {
            label: "Datos Personales",
            icon: <User size={20} />,
            onClick: () => setActiveModal("datos"),
        },
        {
            label: "Métodos de Pago",
            icon: <CreditCard size={20} />,
            onClick: () => setActiveModal("pagos"),
        },
        {
            label: "Historial de Pagos y Recibos",
            icon: <Clock size={20} />,
            onClick: () => setActiveModal("historial"),
        },
    ];

    const experienceMenu = [
        {
            label: "Mi Historial de Estilo (Cabello y Piel)",
            icon: <Sparkles size={20} />,
            onClick: () => setActiveModal("estilo"),
        },
        {
            label: "Mis Favoritos",
            icon: <Heart size={20} />,
            badge:
                (profileData?.favoritesCount?.salons || 0) +
                (profileData?.favoritesCount?.stylists || 0),
            onClick: () => setActiveModal("favoritos"),
        },
    ];

    const supportMenu = [
        {
            label: "Configuración y Privacidad",
            icon: <Settings size={20} />,
            onClick: () => setActiveModal("configuracion"),
        },
        {
            label: "Cerrar Sesión",
            icon: <LogOut size={20} />,
            isLogout: true,
            onClick: () => setActiveModal("salir"),
        },
    ];

    return {
        accountMenu,
        experienceMenu,
        supportMenu,
    };
}
