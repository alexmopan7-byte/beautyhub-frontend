// src/constants/categoriesConstant.js
import {
    Scissors,
    Sparkles,
    MopSparkles,
    PocketKnife,
    EyeClosed,
    Smile,
    Heart,
    Mouth,
    Palette,
    Brush,
    PenTool,
} from "lucide-react";

// Fuente de verdad única y centralizada para todo el Marketplace 👑
export const MARKETPLACE_CATEGORIES = [
    { id: "todos", label: "Todos", icon: Sparkles },
    { id: "peluqueria", label: "Peluquería & Tratamientos", icon: Scissors },
    { id: "colorimetria", label: "Colorimetria", icon: Palette },
    { id: "unas", label: "Estética de Uñas", icon: MopSparkles },
    { id: "barberia", label: "Barbería", icon: PocketKnife },
    { id: "cejas", label: "Cejas & Pestañas", icon: EyeClosed },
    { id: "bienestar", label: "Bienestar & Masajes", icon: Heart },
    { id: "labios", label: "Estética de labios", icon: Mouth },
    { id: "facial", label: "Estética facial", icon: Smile },
    { id: "maquillaje", label: "Maquillaje profesional", icon: Brush },
    { id: "tatuajes", label: "Tatuajes & Piercing", icon: PenTool }, // Puedes cambiar al icono que gustes
];
