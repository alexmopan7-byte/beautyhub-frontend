import { useEffect, useState } from "react";
import { useAuth } from "../../auth/hooks/useAuth";

export function useClientProfile() {
    // Obtener el usuario y el estado de carga de autenticación
    const { user, isLoading: isAuthLoading } = useAuth();

    const [profileData, setProfileData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isAuthLoading) return;

        if (!user) {
            setProfileData(null);
            setError(null);
            return;
        }

        const createdAt = user.createdAt ? new Date(user.createdAt) : null;

        const joinedDate =
            createdAt && !Number.isNaN(createdAt.getTime())
                ? createdAt.toLocaleDateString("es-CO", {
                      month: "long",
                      year: "numeric",
                  })
                : "";

        setProfileData((previousProfile) => ({
            ...previousProfile,
            id: user.id,
            personalInfo: {
                ...previousProfile?.personalInfo,
                firstName: user.firstName ?? "",
                lastName: user.lastName ?? "",
                email: user.email ?? "",
                phone: user.phone ?? "",
                avatarUrl: previousProfile?.personalInfo?.avatarUrl ?? null,
                location: previousProfile?.personalInfo?.location ?? "",
                joinedDate,
            },
            reputation: previousProfile?.reputation ?? {
                averageRating: 0,
                totalReviewsReceived: 0,
                tags: [],
            },
            loyaltyProgram: previousProfile?.loyaltyProgram ?? {
                currentPoints: 0,
                pointsToNextTier: 0,
                currentTier: "Sin nivel",
                nextTier: "",
                cashEquivalent: 0,
                progressPercentage: 0,
            },
            paymentMethods: previousProfile?.paymentMethods ?? [],
            paymentReceipts: previousProfile?.paymentReceipts ?? [],
            favoriteSalons: previousProfile?.favoriteSalons ?? [],
            favoritesCount: previousProfile?.favoritesCount ?? {
                salons: 0,
                stylists: 0,
            },
            beautyProfile: previousProfile?.beautyProfile ?? {
                hairType: "",
                skinType: "",
                allergies: [],
                preferredServices: [],
            },
            settings: previousProfile?.settings ?? {
                pushNotifications: false,
                whatsappReminders: false,
                marketingEmails: false,
            },
        }));

        setError(null);
    }, [user, isAuthLoading]);

    // Mantener la carga activa mientras se prepara el perfil.
    const isLoading = isAuthLoading || (Boolean(user) && profileData === null);

    return {
        setProfileData,
        profileData,
        isLoading,
        error,
    };
}
