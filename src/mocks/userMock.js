export const userMock = {
    id: "usr_78945621",
    personalInfo: {
        firstName: "Camila",
        lastName: "Vergara",
        email: "camila.vergara@email.com",
        phone: "+57 312 456 7890",
        avatarUrl:
            "https://plus.unsplash.com/premium_photo-1739786996040-32bde1db0610?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YXZhdGFyfGVufDB8fDB8fHww",
        location: "Cali, Colombia",
        joinedDate: "Marzo 2025",
    },
    // Sistema de reputación: Cómo ven los negocios al cliente
    reputation: {
        averageRating: 4.9,
        totalReviewsReceived: 18,
        tags: ["Puntual", "Amable", "Sigue las indicaciones"],
    },
    // Sistema de puntos, gamificación y lealtad
    loyaltyProgram: {
        currentPoints: 1250,
        pointsToNextTier: 250,
        currentTier: "Plata",
        nextTier: "Oro",
        cashEquivalent: 25000, // Valor en pesos/moneda local para descuentos
        progressPercentage: 83, // (1250 / 1500) * 100
    },
    // Métodos de pago registrados de forma segura
    paymentMethods: [
        {
            id: "pay_card_01",
            brand: "visa",
            lastFour: "4242",
            expiryDate: "12/28",
            isDefault: true,
        },
        {
            id: "pay_card_02",
            brand: "mastercard",
            lastFour: "8891",
            expiryDate: "05/27",
            isDefault: false,
        },
    ],
    // Preferencias exclusivas para personalización en el Marketplace
    beautyProfile: {
        hairType: "Ondulado (2B) - Hebra Fina",
        skinType: "Mixta con tendencia a sensible",
        allergies: ["Amoníaco", "Parabenos"],
        preferredServices: ["Balayage", "Manicura Rusa", "Diseño de Cejas"],
    },
    // Accesos directos guardados por el usuario
    favoritesCount: {
        salons: 5,
        stylists: 3,
    },
    paymentReceipts: [
        {
            id: "rec_001",
            service: "Balayage + Hidratación",
            salon: "Studio de Belleza Bloom",
            date: "15 Mar 2026",
            price: 180000,
            status: "completado",
        },
        {
            id: "rec_002",
            service: "Manicura Rusa",
            salon: "Nails & Co Cali",
            date: "02 Mar 2026",
            price: 65000,
            status: "completado",
        },
    ],
    favoriteSalons: [
        {
            id: "salon-1",
            name: "Studio de Belleza Lumina",
            category: "Peluquería & Tratamientos",
            rating: 4.9,
            img: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2Fsb24lMjBkZSUyMGJlbGxlemF8ZW58MHx8MHx8fDA%3D",
        },
        {
            id: "salon-3",
            name: "Sorella Hair & Spa",
            category: "Bienestar & Masajes",
            rating: 4.8,
            img: "https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGFpciUyMHklMjBzcGF8ZW58MHx8MHx8fDA%3D",
        },
    ],
    settings: {
        pushNotifications: true,
        whatsappReminders: true,
        marketingEmails: false,
    },
};
